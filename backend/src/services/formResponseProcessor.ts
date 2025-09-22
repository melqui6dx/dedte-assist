import { FormResponse } from '../models/FormResponse'
import { Ticket } from '../models/Ticket'
import { Student } from '../models/Student'
import { Category } from '../models/Category'
import { ProcessedTicket, FormResponse as IFormResponse } from '@shared/index'

export class FormResponseProcessor {

  static async processFormResponse(formData: Partial<IFormResponse>): Promise<ProcessedTicket> {
    try {
      const formResponse = new FormResponse(formData)
      await formResponse.save()

      let student = await Student.findOne({ carnet: formData.registrationNumber })

      if (!student) {
        student = new Student({
          userId: null,
          studentId: formData.registrationNumber,
          carnet: formData.registrationNumber,
          career: 'No especificada',
          semester: 1,
          phone: formData.phoneNumber,
          enrollmentDate: new Date(),
          isActive: true,
        })
        await student.save()
      }

      let category = await Category.findOne({ name: formData.requestType })

      if (!category) {
        category = new Category({
          name: formData.requestType || 'General',
          description: `Categoría para: ${formData.requestType}`,
          color: '#3B82F6',
          isActive: true,
        })
        await category.save()
      }

      const ticketNumber = await this.generateTicketNumber()

      const priority = this.determinePriority(formData.requestType || '')

      const documents = this.extractDocuments(formData)

      const ticket = new Ticket({
        ticketNumber,
        studentId: student._id,
        categoryId: category._id,
        title: formData.requestType || 'Solicitud General',
        description: this.buildDescription(formData),
        priority,
        status: 'open',
        platform: this.determinePlatform(formData.requestType || ''),
        attachments: [],
        comments: [],
        formResponseId: formResponse._id,
      })

      await ticket.save()

      const processedTicket: ProcessedTicket = {
        _id: ticket._id.toString(),
        ticketNumber: ticket.ticketNumber,
        studentId: ticket.studentId.toString(),
        categoryId: ticket.categoryId.toString(),
        title: ticket.title,
        description: ticket.description,
        priority: ticket.priority,
        status: ticket.status,
        platform: ticket.platform,
        ...(ticket.assignedTo && { assignedTo: ticket.assignedTo.toString() }),
        attachments: ticket.attachments,
        comments: ticket.comments,
        resolution: ticket.resolution,
        createdAt: new Date(ticket.createdAt).toISOString(),
        updatedAt: new Date(ticket.updatedAt).toISOString(),
        resolvedAt: ticket.resolvedAt ? new Date(ticket.resolvedAt).toISOString() : undefined,
        formResponseId: formResponse._id.toString(),
        studentInfo: {
          fullName: formData.fullName || '',
          registrationNumber: formData.registrationNumber || '',
          contactEmail: formData.contactEmail || '',
          phoneNumber: formData.phoneNumber || '',
        },
        requestDetails: {
          type: formData.requestType || 'General',
          ...(formData.subjectCode && { subjectCode: formData.subjectCode }),
          documents,
        },
        contactUpdates: this.extractContactUpdates(formData),
      }

      await FormResponse.findByIdAndUpdate(formResponse._id, { status: 'processing' })

      return processedTicket

    } catch (error) {
      console.error('Error processing form response:', error)
      throw new Error('Error al procesar la respuesta del formulario')
    }
  }

  static async generateTicketNumber(): Promise<string> {
    const year = new Date().getFullYear()
    const count = await Ticket.countDocuments({
      createdAt: { $gte: new Date(`${year}-01-01`) }
    })
    return `DEDTE-${year}-${String(count + 1).padStart(3, '0')}`
  }

  private static determinePriority(requestType: string): 'low' | 'medium' | 'high' | 'urgent' {
    const urgentKeywords = ['urgente', 'urgent', 'crítico', 'critical']
    const highKeywords = ['materia no visible', 'moodle', 'examen', 'inscripción']
    const lowKeywords = ['faq', 'preguntas frecuentes', 'información']

    const type = requestType.toLowerCase()

    if (urgentKeywords.some(keyword => type.includes(keyword))) {
      return 'urgent'
    }
    if (highKeywords.some(keyword => type.includes(keyword))) {
      return 'high'
    }
    if (lowKeywords.some(keyword => type.includes(keyword))) {
      return 'low'
    }

    return 'medium'
  }

  private static determinePlatform(requestType: string): 'presencial' | 'virtual' | 'both' {
    const virtualKeywords = ['moodle', 'online', 'virtual', 'en línea']
    const presencialKeywords = ['presencial', 'oficina', 'ventanilla']

    const type = requestType.toLowerCase()

    if (virtualKeywords.some(keyword => type.includes(keyword))) {
      return 'virtual'
    }
    if (presencialKeywords.some(keyword => type.includes(keyword))) {
      return 'presencial'
    }

    return 'both'
  }

  private static buildDescription(formData: Partial<IFormResponse>): string {
    let description = `Solicitud: ${formData.requestType}\n\n`

    if (formData.faqSection) {
      description += `Sección FAQ: ${formData.faqSection}\n`
    }

    if (formData.subjectCode) {
      description += `Sigla de Materia: ${formData.subjectCode}\n`
    }

    if (formData.onlineRequests) {
      description += `Tipo de Solicitud: ${formData.onlineRequests}\n`
    }

    if (formData.additionalComments) {
      description += `\nComentarios Adicionales:\n${formData.additionalComments}`
    }

    return description.trim()
  }

  private static extractDocuments(formData: Partial<IFormResponse>) {
    const documents: Array<{
      type: 'id_photo' | 'enrollment_form' | 'other'
      url: string
      name: string
    }> = []

    if (formData.idPhoto) {
      documents.push({
        type: 'id_photo',
        url: formData.idPhoto,
        name: 'Fotografía del C.I.'
      })
    }

    if (formData.enrollmentForm) {
      documents.push({
        type: 'enrollment_form',
        url: formData.enrollmentForm,
        name: 'Boleta de Inscripción'
      })
    }

    return documents
  }

  private static extractContactUpdates(formData: Partial<IFormResponse>) {
    if (formData.newEmail || formData.newPhone || formData.newAddress) {
      return {
        ...(formData.newEmail && { newEmail: formData.newEmail }),
        ...(formData.newPhone && { newPhone: formData.newPhone }),
        ...(formData.newAddress && { newAddress: formData.newAddress }),
      }
    }
    return undefined
  }

  static async getProcessedTickets(): Promise<ProcessedTicket[]> {
    try {
      const tickets = await Ticket.find()
        .populate('studentId')
        .populate('categoryId')
        .sort({ createdAt: -1 })

      const processedTickets = await Promise.all(
        tickets.map(async (ticket) => {
          const formResponse = await FormResponse.findById(ticket.formResponseId)
          const student = ticket.studentId as any

          return {
            _id: ticket._id.toString(),
            ticketNumber: ticket.ticketNumber,
            studentId: ticket.studentId.toString(),
            categoryId: ticket.categoryId.toString(),
            title: ticket.title,
            description: ticket.description,
            priority: ticket.priority,
            status: ticket.status,
            platform: ticket.platform,
            ...(ticket.assignedTo && { assignedTo: ticket.assignedTo.toString() }),
            attachments: ticket.attachments,
            comments: ticket.comments,
            resolution: ticket.resolution,
            createdAt: new Date(ticket.createdAt).toISOString(),
            updatedAt: new Date(ticket.updatedAt).toISOString(),
            resolvedAt: ticket.resolvedAt ? new Date(ticket.resolvedAt).toISOString() : undefined,
            formResponseId: formResponse?._id.toString(),
            studentInfo: {
              fullName: formResponse?.fullName || student?.firstName + ' ' + student?.lastName || '',
              registrationNumber: formResponse?.registrationNumber || student?.carnet || '',
              contactEmail: formResponse?.contactEmail || student?.email || '',
              phoneNumber: formResponse?.phoneNumber || student?.phone || '',
            },
            requestDetails: {
              type: formResponse?.requestType || 'General',
              subjectCode: formResponse?.subjectCode,
              documents: this.extractDocuments(formResponse || {}),
            },
            contactUpdates: this.extractContactUpdates(formResponse || {}),
          } as ProcessedTicket
        })
      )

      return processedTickets
    } catch (error) {
      console.error('Error getting processed tickets:', error)
      throw new Error('Error al obtener los tickets procesados')
    }
  }
}