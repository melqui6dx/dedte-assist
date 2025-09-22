import React, { useState, useEffect } from 'react'
import { ProcessedTicket, FormResponse } from '@shared/index'
import { TicketTable } from './TicketTable'
import { TicketDetailsPanel } from './TicketDetailsPanel'
import { SecondPhaseAnalytics } from './SecondPhaseAnalytics'

interface SecondPhaseDashboardProps {
  formResponses?: FormResponse[]
}

export const SecondPhaseDashboard: React.FC<SecondPhaseDashboardProps> = ({
  formResponses = []
}) => {
  const [activeTab, setActiveTab] = useState<'management' | 'analytics'>('management')
  const [processedTickets, setProcessedTickets] = useState<ProcessedTicket[]>([])
  const [selectedTicket, setSelectedTicket] = useState<ProcessedTicket | null>(null)

  useEffect(() => {
    const mockTickets: ProcessedTicket[] = [
      {
        _id: '1',
        ticketNumber: 'DEDTE-2025-001',
        studentId: '507f1f77bcf86cd799439011',
        categoryId: '507f1f77bcf86cd799439012',
        title: 'Soporte en línea (Moodle UAGRM)',
        description: 'Materia No Visible en Moodle - MAT202',
        priority: 'medium',
        status: 'assigned',
        platform: 'virtual',
        assignedTo: '507f1f77bcf86cd799439013',
        attachments: [],
        comments: [],
        createdAt: '2025-05-19T12:23:14.000Z',
        updatedAt: '2025-05-19T12:23:14.000Z',
        formResponseId: 'form_1',
        studentInfo: {
          fullName: 'prueba1',
          registrationNumber: '2210',
          contactEmail: 'melquicedec125@gmail.com',
          phoneNumber: 'https://wa.me/59169203835'
        },
        requestDetails: {
          type: 'Soporte en línea (Moodle UAGRM)',
          subjectCode: 'MAT202',
          documents: [
            {
              type: 'id_photo',
              url: 'https://drive.google.com/open?id=1cl6S5PWkTlsvHoy8SXXMy0V-OmigsErl',
              name: 'Boleta de Inscripción'
            },
            {
              type: 'enrollment_form',
              url: 'https://drive.google.com/open?id=1rr4Tm8rzPyKwKl8Txs2xb6SsqmLc_3_8',
              name: 'Fotografía del C.I.'
            }
          ]
        }
      },
      {
        _id: '2',
        ticketNumber: 'DEDTE-2025-002',
        studentId: '507f1f77bcf86cd799439014',
        categoryId: '507f1f77bcf86cd799439015',
        title: 'FAQ: Preguntas Frecuentes',
        description: 'Cómo Registrar Asistencia',
        priority: 'low',
        status: 'resolved',
        platform: 'both',
        assignedTo: '507f1f77bcf86cd799439016',
        attachments: [],
        comments: [],
        createdAt: '2025-05-19T12:20:38.000Z',
        updatedAt: '2025-05-19T12:20:38.000Z',
        resolvedAt: '2025-05-20T10:30:00.000Z',
        formResponseId: 'form_2',
        studentInfo: {
          fullName: 'Andrés Melquisedec Carrasco Ugarteche',
          registrationNumber: '221044019',
          contactEmail: 'melquicedec125@gmail.com',
          phoneNumber: 'https://wa.me/59169203835'
        },
        requestDetails: {
          type: 'FAQ: Preguntas Frecuentes',
          documents: []
        }
      }
    ]

    const additionalMockTickets: ProcessedTicket[] = [
      {
        _id: '3',
        ticketNumber: 'DEDTE-2025-003',
        studentId: '507f1f77bcf86cd799439017',
        categoryId: '507f1f77bcf86cd799439018',
        title: 'Boleta de Inscripción - Problema de Acceso',
        description: 'No puedo acceder a mi boleta de inscripción del semestre actual',
        priority: 'high',
        status: 'processing',
        platform: 'presencial',
        assignedTo: '507f1f77bcf86cd799439019',
        attachments: [],
        comments: [],
        createdAt: '2025-05-18T14:15:22.000Z',
        updatedAt: '2025-05-19T09:30:00.000Z',
        formResponseId: 'form_3',
        studentInfo: {
          fullName: 'María Elena Sánchez López',
          registrationNumber: '221033027',
          contactEmail: 'maria.sanchez@gmail.com',
          phoneNumber: '+591 70123456'
        },
        requestDetails: {
          type: 'Boleta de Inscripción',
          documents: [
            {
              type: 'id_photo',
              url: 'https://drive.google.com/file/d/example1',
              name: 'Cedula_de_Identidad.pdf'
            }
          ]
        }
      },
      {
        _id: '4',
        ticketNumber: 'DEDTE-2025-004',
        studentId: '507f1f77bcf86cd799439020',
        categoryId: '507f1f77bcf86cd799439021',
        title: 'Solicitudes en línea - Cambio de Datos',
        description: 'Necesito actualizar mi información de contacto en el sistema',
        priority: 'medium',
        status: 'pending',
        platform: 'virtual',
        attachments: [],
        comments: [],
        createdAt: '2025-05-20T08:45:30.000Z',
        updatedAt: '2025-05-20T08:45:30.000Z',
        formResponseId: 'form_4',
        studentInfo: {
          fullName: 'Carlos Roberto Mendoza Paz',
          registrationNumber: '221055089',
          contactEmail: 'carlos.mendoza@uagrm.edu.bo',
          phoneNumber: '+591 75987654'
        },
        requestDetails: {
          type: 'Solicitudes en línea',
          documents: []
        },
        contactUpdates: {
          newEmail: 'carlos.nuevo@gmail.com',
          newPhone: '+591 76543210',
          newAddress: 'Av. Nuevas Flores #456, 3er Anillo'
        }
      },
      {
        _id: '5',
        ticketNumber: 'DEDTE-2025-005',
        studentId: '507f1f77bcf86cd799439022',
        categoryId: '507f1f77bcf86cd799439023',
        title: 'Problema con Materia - FIS301',
        description: 'La materia FIS301 no aparece en mi lista de materias disponibles para inscripción',
        priority: 'urgent',
        status: 'open',
        platform: 'both',
        attachments: [],
        comments: [],
        createdAt: '2025-05-20T16:20:15.000Z',
        updatedAt: '2025-05-20T16:20:15.000Z',
        formResponseId: 'form_5',
        studentInfo: {
          fullName: 'Ana Lucía Rojas Medina',
          registrationNumber: '221067123',
          contactEmail: 'ana.rojas@estudiante.uagrm.edu.bo',
          phoneNumber: '+591 69876543'
        },
        requestDetails: {
          type: 'Materia No Visible en Moodle',
          subjectCode: 'FIS301',
          documents: [
            {
              type: 'enrollment_form',
              url: 'https://drive.google.com/file/d/example2',
              name: 'Comprobante_Inscripcion.pdf'
            }
          ]
        }
      }
    ]

    setProcessedTickets([...mockTickets, ...additionalMockTickets])
  }, [])

  const handleAssign = (ticketId: string, userId: string) => {
    setProcessedTickets(prev => prev.map(ticket =>
      ticket._id === ticketId
        ? { ...ticket, assignedTo: userId, status: 'assigned' as const }
        : ticket
    ))
    console.log(`Asignado ticket ${ticketId} al usuario ${userId}`)
  }

  const handleUpdateStatus = (ticketId: string, status: ProcessedTicket['status']) => {
    setProcessedTickets(prev => prev.map(ticket => {
      if (ticket._id === ticketId) {
        const updatedTicket = { ...ticket, status }
        if (status === 'resolved' || status === 'closed') {
          updatedTicket.resolvedAt = new Date().toISOString()
        }
        return updatedTicket
      }
      return ticket
    }))
    console.log(`Actualizado estado del ticket ${ticketId} a ${status}`)
  }

  const handleAddComment = (ticketId: string, comment: string) => {
    setProcessedTickets(prev => prev.map(ticket =>
      ticket._id === ticketId
        ? {
            ...ticket,
            comments: [
              ...ticket.comments,
              {
                _id: `comment_${Date.now()}`,
                userId: 'current_user_id',
                content: comment,
                isInternal: false,
                attachments: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              }
            ]
          }
        : ticket
    ))
    console.log(`Agregado comentario al ticket ${ticketId}: ${comment}`)
  }

  const handleResolve = (ticketId: string, resolution: string) => {
    setProcessedTickets(prev => prev.map(ticket =>
      ticket._id === ticketId
        ? {
            ...ticket,
            status: 'resolved' as const,
            resolution,
            resolvedAt: new Date().toISOString()
          }
        : ticket
    ))
    console.log(`Resuelto ticket ${ticketId} con resolución: ${resolution}`)
  }

  const tabs = [
    { id: 'management', label: 'Gestión de Tickets', count: processedTickets.length },
    { id: 'analytics', label: 'Análisis', count: null }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Segunda Fase - Gestión de Tickets DEDTE
          </h1>
          <p className="text-gray-600">
            Procesamiento y gestión de solicitudes del formulario de soporte
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveTab(tab.id as 'management' | 'analytics')}
                >
                  {tab.label}
                  {tab.count !== null && (
                    <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className={activeTab === 'management' ? 'flex h-[calc(100vh-200px)]' : 'p-6'}>
            {activeTab === 'management' && (
              <>
                <div className="flex-1 overflow-hidden">
                  <TicketTable
                    tickets={processedTickets}
                    onSelectTicket={setSelectedTicket}
                    selectedTicketId={selectedTicket?._id}
                  />
                </div>
                <TicketDetailsPanel
                  ticket={selectedTicket}
                  onAssign={handleAssign}
                  onUpdateStatus={handleUpdateStatus}
                  onAddComment={handleAddComment}
                  onResolve={handleResolve}
                  onClose={() => setSelectedTicket(null)}
                />
              </>
            )}

            {activeTab === 'analytics' && (
              <SecondPhaseAnalytics tickets={processedTickets} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}