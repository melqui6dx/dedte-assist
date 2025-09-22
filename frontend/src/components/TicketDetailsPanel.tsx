import React, { useState } from 'react'
import { ProcessedTicket } from '@shared/index'

interface TicketDetailsPanelProps {
  ticket: ProcessedTicket | null
  onAssign: (ticketId: string, userId: string) => void
  onUpdateStatus: (ticketId: string, status: ProcessedTicket['status']) => void
  onAddComment: (ticketId: string, comment: string) => void
  onResolve: (ticketId: string, resolution: string) => void
  onClose: () => void
}

export const TicketDetailsPanel: React.FC<TicketDetailsPanelProps> = ({
  ticket,
  onAssign,
  onUpdateStatus,
  onAddComment,
  onResolve,
  onClose
}) => {
  const [newComment, setNewComment] = useState('')
  const [resolution, setResolution] = useState('')
  const [activeTab, setActiveTab] = useState<'details' | 'comments' | 'history'>('details')

  if (!ticket) {
    return (
      <div className="w-full lg:w-96 bg-gray-50 border-l border-gray-200 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>Selecciona un ticket para ver los detalles</p>
        </div>
      </div>
    )
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      onAddComment(ticket._id, newComment)
      setNewComment('')
    }
  }

  const handleResolve = () => {
    if (resolution.trim()) {
      onResolve(ticket._id, resolution)
      setResolution('')
    }
  }

  const getStatusColor = (status: ProcessedTicket['status']) => {
    const colors = {
      pending: 'text-yellow-700 bg-yellow-100',
      processing: 'text-blue-700 bg-blue-100',
      assigned: 'text-purple-700 bg-purple-100',
      resolved: 'text-green-700 bg-green-100',
      closed: 'text-gray-700 bg-gray-100'
    }
    return colors[status]
  }

  const getPriorityColor = (priority: ProcessedTicket['priority']) => {
    const colors = {
      low: 'text-gray-700 bg-gray-100',
      medium: 'text-yellow-700 bg-yellow-100',
      high: 'text-orange-700 bg-orange-100',
      urgent: 'text-red-700 bg-red-100'
    }
    return colors[priority]
  }

  const statusLabels = {
    pending: 'Pendiente',
    processing: 'Procesando',
    assigned: 'Asignado',
    resolved: 'Resuelto',
    closed: 'Cerrado'
  }

  const priorityLabels = {
    low: 'Baja',
    medium: 'Media',
    high: 'Alta',
    urgent: 'Urgente'
  }

  return (
    <div className="w-full lg:w-96 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">Detalles del Ticket</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="text-sm font-medium text-blue-600">{ticket.ticketNumber}</div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex">
          {[
            { id: 'details', label: 'Detalles', count: null },
            { id: 'comments', label: 'Comentarios', count: ticket.comments.length },
            { id: 'history', label: 'Historial', count: null }
          ].map((tab) => (
            <button
              key={tab.id}
              className={`py-2 px-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab(tab.id as any)}
            >
              {tab.label}
              {tab.count !== null && (
                <span className={`ml-1 px-2 py-0.5 text-xs rounded-full ${
                  activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'details' && (
          <div className="space-y-6">
            {/* Title and Status */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">{ticket.title}</h4>
              <div className="flex space-x-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.status)}`}>
                  {statusLabels[ticket.status]}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(ticket.priority)}`}>
                  {priorityLabels[ticket.priority]}
                </span>
              </div>
            </div>

            {/* Student Information */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-3">Información del Estudiante</h5>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Nombre:</span>
                  <span className="ml-2 text-gray-900">{ticket.studentInfo.fullName}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Registro:</span>
                  <span className="ml-2 text-gray-900">{ticket.studentInfo.registrationNumber}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <span className="ml-2 text-gray-900">{ticket.studentInfo.contactEmail}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Teléfono:</span>
                  <span className="ml-2 text-gray-900">{ticket.studentInfo.phoneNumber}</span>
                </div>
              </div>
            </div>

            {/* Request Details */}
            <div>
              <h5 className="font-medium text-gray-900 mb-3">Detalles de la Solicitud</h5>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Tipo:</span>
                  <span className="ml-2 text-gray-900">{ticket.requestDetails.type}</span>
                </div>
                {ticket.requestDetails.subjectCode && (
                  <div>
                    <span className="font-medium text-gray-700">Materia:</span>
                    <span className="ml-2 text-gray-900">{ticket.requestDetails.subjectCode}</span>
                  </div>
                )}
                <div>
                  <span className="font-medium text-gray-700">Descripción:</span>
                  <div className="mt-1 text-gray-900 whitespace-pre-wrap">{ticket.description}</div>
                </div>
              </div>
            </div>

            {/* Documents */}
            {ticket.requestDetails.documents.length > 0 && (
              <div>
                <h5 className="font-medium text-gray-900 mb-3">Documentos Adjuntos</h5>
                <div className="space-y-2">
                  {ticket.requestDetails.documents.map((doc, index) => (
                    <a
                      key={index}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                      </svg>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">{doc.name}</div>
                        <div className="text-xs text-gray-500 capitalize">{doc.type.replace('_', ' ')}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Updates */}
            {ticket.contactUpdates && (
              <div>
                <h5 className="font-medium text-gray-900 mb-3">Actualizaciones de Contacto</h5>
                <div className="bg-blue-50 p-4 rounded-lg space-y-2 text-sm">
                  {ticket.contactUpdates.newEmail && (
                    <div>
                      <span className="font-medium text-blue-700">Nuevo Email:</span>
                      <span className="ml-2 text-blue-900">{ticket.contactUpdates.newEmail}</span>
                    </div>
                  )}
                  {ticket.contactUpdates.newPhone && (
                    <div>
                      <span className="font-medium text-blue-700">Nuevo Teléfono:</span>
                      <span className="ml-2 text-blue-900">{ticket.contactUpdates.newPhone}</span>
                    </div>
                  )}
                  {ticket.contactUpdates.newAddress && (
                    <div>
                      <span className="font-medium text-blue-700">Nueva Dirección:</span>
                      <span className="ml-2 text-blue-900">{ticket.contactUpdates.newAddress}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Dates */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-3">Fechas</h5>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Creado:</span>
                  <span className="ml-2 text-gray-900">
                    {new Date(ticket.createdAt).toLocaleString('es-ES')}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Actualizado:</span>
                  <span className="ml-2 text-gray-900">
                    {new Date(ticket.updatedAt).toLocaleString('es-ES')}
                  </span>
                </div>
                {ticket.resolvedAt && (
                  <div>
                    <span className="font-medium text-gray-700">Resuelto:</span>
                    <span className="ml-2 text-gray-900">
                      {new Date(ticket.resolvedAt).toLocaleString('es-ES')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'comments' && (
          <div className="space-y-4">
            {/* Comments List */}
            <div className="space-y-3">
              {ticket.comments.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <svg className="mx-auto h-8 w-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <p>No hay comentarios aún</p>
                </div>
              ) : (
                ticket.comments.map((comment, index) => (
                  <div key={comment._id} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-gray-900">Usuario</span>
                      <span className="text-xs text-gray-500">
                        {new Date(comment.createdAt).toLocaleString('es-ES')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{comment.content}</p>
                  </div>
                ))
              )}
            </div>

            {/* Add Comment */}
            <div className="border-t pt-4">
              <h6 className="font-medium text-gray-900 mb-2">Agregar Comentario</h6>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Escribe tu comentario..."
              />
              <button
                className="mt-2 w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                onClick={handleAddComment}
                disabled={!newComment.trim()}
              >
                Agregar Comentario
              </button>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                <div className="flex-1">
                  <span className="font-medium">Ticket creado</span>
                  <div className="text-gray-500 text-xs">
                    {new Date(ticket.createdAt).toLocaleString('es-ES')}
                  </div>
                </div>
              </div>
            </div>
            {ticket.resolvedAt && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <div className="flex-1">
                    <span className="font-medium">Ticket resuelto</span>
                    <div className="text-gray-500 text-xs">
                      {new Date(ticket.resolvedAt).toLocaleString('es-ES')}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="border-t border-gray-200 p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={ticket.status}
            onChange={(e) => onUpdateStatus(ticket._id, e.target.value as ProcessedTicket['status'])}
          >
            <option value="pending">Pendiente</option>
            <option value="processing">Procesando</option>
            <option value="assigned">Asignado</option>
            <option value="resolved">Resuelto</option>
            <option value="closed">Cerrado</option>
          </select>
        </div>

        {ticket.status !== 'resolved' && ticket.status !== 'closed' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Resolver Ticket</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              placeholder="Describe la resolución..."
            />
            <button
              className="mt-2 w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
              onClick={handleResolve}
              disabled={!resolution.trim()}
            >
              Resolver Ticket
            </button>
          </div>
        )}
      </div>
    </div>
  )
}