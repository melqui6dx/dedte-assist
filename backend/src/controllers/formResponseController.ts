import { Request, Response } from 'express'
import { FormResponseProcessor } from '../services/formResponseProcessor'
import { FormResponse } from '../models/FormResponse'
import { ApiResponse } from '@shared/index'

export const createFormResponse = async (req: Request, res: Response) => {
  try {
    const processedTicket = await FormResponseProcessor.processFormResponse(req.body)

    const response: ApiResponse = {
      success: true,
      data: processedTicket,
      message: 'Formulario procesado exitosamente y ticket creado'
    }

    res.status(201).json(response)
    return
  } catch (error) {
    console.error('Error creating form response:', error)

    const response: ApiResponse = {
      success: false,
      message: 'Error al procesar el formulario',
      errors: [error instanceof Error ? error.message : 'Error desconocido']
    }

    return res.status(500).json(response)
  }
}

export const getFormResponses = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, status, requestType } = req.query

    const filter: any = {}

    if (status) {
      filter.status = status
    }

    if (requestType) {
      filter.requestType = { $regex: requestType, $options: 'i' }
    }

    const formResponses = await FormResponse.find(filter)
      .sort({ createdAt: -1 })
      .limit(Number(limit) * Number(page))
      .skip((Number(page) - 1) * Number(limit))

    const total = await FormResponse.countDocuments(filter)

    const response: ApiResponse = {
      success: true,
      data: {
        data: formResponses,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
          hasNext: Number(page) < Math.ceil(total / Number(limit)),
          hasPrev: Number(page) > 1,
        }
      }
    }

    res.json(response)
    return
  } catch (error) {
    console.error('Error getting form responses:', error)

    const response: ApiResponse = {
      success: false,
      message: 'Error al obtener las respuestas del formulario',
      errors: [error instanceof Error ? error.message : 'Error desconocido']
    }

    return res.status(500).json(response)
  }
}

export const getFormResponseById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const formResponse = await FormResponse.findById(id)

    if (!formResponse) {
      const response: ApiResponse = {
        success: false,
        message: 'Respuesta del formulario no encontrada'
      }
      return res.status(404).json(response)
    }

    const response: ApiResponse = {
      success: true,
      data: formResponse
    }

    res.json(response)
    return
  } catch (error) {
    console.error('Error getting form response by id:', error)

    const response: ApiResponse = {
      success: false,
      message: 'Error al obtener la respuesta del formulario',
      errors: [error instanceof Error ? error.message : 'Error desconocido']
    }

    return res.status(500).json(response)
  }
}

export const updateFormResponseStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const validStatuses = ['pending', 'processing', 'assigned', 'resolved', 'closed']

    if (!validStatuses.includes(status)) {
      const response: ApiResponse = {
        success: false,
        message: 'Estado inválido',
        errors: [`Estado debe ser uno de: ${validStatuses.join(', ')}`]
      }
      return res.status(400).json(response)
    }

    const formResponse = await FormResponse.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )

    if (!formResponse) {
      const response: ApiResponse = {
        success: false,
        message: 'Respuesta del formulario no encontrada'
      }
      return res.status(404).json(response)
    }

    const response: ApiResponse = {
      success: true,
      data: formResponse,
      message: 'Estado actualizado exitosamente'
    }

    res.json(response)
    return
  } catch (error) {
    console.error('Error updating form response status:', error)

    const response: ApiResponse = {
      success: false,
      message: 'Error al actualizar el estado',
      errors: [error instanceof Error ? error.message : 'Error desconocido']
    }

    return res.status(500).json(response)
  }
}

export const getProcessedTickets = async (req: Request, res: Response) => {
  try {
    const processedTickets = await FormResponseProcessor.getProcessedTickets()

    const response: ApiResponse = {
      success: true,
      data: processedTickets
    }

    res.json(response)
    return
  } catch (error) {
    console.error('Error getting processed tickets:', error)

    const response: ApiResponse = {
      success: false,
      message: 'Error al obtener los tickets procesados',
      errors: [error instanceof Error ? error.message : 'Error desconocido']
    }

    res.status(500).json(response)
  }
}

export const getFormResponseAnalytics = async (req: Request, res: Response) => {
  try {
    const totalResponses = await FormResponse.countDocuments()

    const statusDistribution = await FormResponse.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ])

    const requestTypeDistribution = await FormResponse.aggregate([
      {
        $group: {
          _id: '$requestType',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ])

    const recentResponses = await FormResponse.find()
      .sort({ createdAt: -1 })
      .limit(10)

    const analytics = {
      totalResponses,
      statusDistribution: statusDistribution.map(item => ({
        status: item._id,
        count: item.count,
        percentage: totalResponses > 0 ? Math.round((item.count / totalResponses) * 100) : 0
      })),
      requestTypeDistribution: requestTypeDistribution.map(item => ({
        type: item._id,
        count: item.count,
        percentage: totalResponses > 0 ? Math.round((item.count / totalResponses) * 100) : 0
      })),
      recentResponses
    }

    const response: ApiResponse = {
      success: true,
      data: analytics
    }

    res.json(response)
    return
  } catch (error) {
    console.error('Error getting form response analytics:', error)

    const response: ApiResponse = {
      success: false,
      message: 'Error al obtener análisis',
      errors: [error instanceof Error ? error.message : 'Error desconocido']
    }

    res.status(500).json(response)
  }
}