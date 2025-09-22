import React, { useState, useMemo } from 'react'
import { ProcessedTicket, SecondPhaseInterface } from '@shared/index'

interface TicketManagementProps {
  tickets: ProcessedTicket[]
  onAssign: (ticketId: string, userId: string) => void
  onUpdateStatus: (ticketId: string, status: ProcessedTicket['status']) => void
  onAddComment: (ticketId: string, comment: string) => void
  onResolve: (ticketId: string, resolution: string) => void
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  assigned: 'bg-purple-100 text-purple-800',
  resolved: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-800'
}

const priorityColors = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800'
}

export const TicketManagement: React.FC<TicketManagementProps> = ({
  tickets,
  onAssign,
  onUpdateStatus,
  onAddComment,
  onResolve
}) => {
  const [selectedTicket, setSelectedTicket] = useState<ProcessedTicket | null>(null)
  const [filters, setFilters] = useState({
    status: [] as string[],
    requestType: [] as string[],
    priority: [] as string[],
    search: ''
  })

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const matchesStatus = filters.status.length === 0 || filters.status.includes(ticket.status)
      const matchesType = filters.requestType.length === 0 || filters.requestType.includes(ticket.requestDetails.type)
      const matchesPriority = filters.priority.length === 0 || filters.priority.includes(ticket.priority)
      const matchesSearch = filters.search === '' ||
        ticket.studentInfo.fullName.toLowerCase().includes(filters.search.toLowerCase()) ||
        ticket.studentInfo.registrationNumber.includes(filters.search) ||
        ticket.title.toLowerCase().includes(filters.search.toLowerCase())

      return matchesStatus && matchesType && matchesPriority && matchesSearch
    })
  }, [tickets, filters])

  const uniqueRequestTypes = [...new Set(tickets.map(t => t.requestDetails.type))]

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Gestión de Tickets</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Buscar por nombre, registro o título..."
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />

          <select
            multiple
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: Array.from(e.target.selectedOptions, option => option.value) })}
          >
            <option value="">Todos los estados</option>
            <option value="pending">Pendiente</option>
            <option value="processing">Procesando</option>
            <option value="assigned">Asignado</option>
            <option value="resolved">Resuelto</option>
            <option value="closed">Cerrado</option>
          </select>

          <select
            multiple
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filters.requestType}
            onChange={(e) => setFilters({ ...filters, requestType: Array.from(e.target.selectedOptions, option => option.value) })}
          >
            <option value="">Todos los tipos</option>
            {uniqueRequestTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <select
            multiple
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: Array.from(e.target.selectedOptions, option => option.value) })}
          >
            <option value="">Todas las prioridades</option>
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
            <option value="urgent">Urgente</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Tickets ({filteredTickets.length})
          </h3>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredTickets.map(ticket => (
              <div
                key={ticket._id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedTicket?._id === ticket._id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedTicket(ticket)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-medium text-gray-900">{ticket.title}</h4>
                    <p className="text-sm text-gray-600">{ticket.studentInfo.fullName}</p>
                    <p className="text-xs text-gray-500">Registro: {ticket.studentInfo.registrationNumber}</p>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[ticket.status]}`}>
                      {ticket.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}>
                      {ticket.priority}
                    </span>
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  <p><strong>Tipo:</strong> {ticket.requestDetails.type}</p>
                  {ticket.requestDetails.subjectCode && (
                    <p><strong>Materia:</strong> {ticket.requestDetails.subjectCode}</p>
                  )}
                  <p><strong>Creado:</strong> {new Date(ticket.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          {selectedTicket ? (
            <TicketDetails
              ticket={selectedTicket}
              onAssign={onAssign}
              onUpdateStatus={onUpdateStatus}
              onAddComment={onAddComment}
              onResolve={onResolve}
            />
          ) : (
            <div className="flex items-center justify-center h-96 text-gray-500">
              Selecciona un ticket para ver los detalles
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface TicketDetailsProps {
  ticket: ProcessedTicket
  onAssign: (ticketId: string, userId: string) => void
  onUpdateStatus: (ticketId: string, status: ProcessedTicket['status']) => void
  onAddComment: (ticketId: string, comment: string) => void
  onResolve: (ticketId: string, resolution: string) => void
}

const TicketDetails: React.FC<TicketDetailsProps> = ({
  ticket,
  onAssign,
  onUpdateStatus,
  onAddComment,
  onResolve
}) => {
  const [newComment, setNewComment] = useState('')
  const [resolution, setResolution] = useState('')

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

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{ticket.title}</h3>
        <div className="flex space-x-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[ticket.status]}`}>
            {ticket.status}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[ticket.priority]}`}>
            {ticket.priority}
          </span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Información del Estudiante</h4>
          <div className="text-sm space-y-1">
            <p><strong>Nombre:</strong> {ticket.studentInfo.fullName}</p>
            <p><strong>Registro:</strong> {ticket.studentInfo.registrationNumber}</p>
            <p><strong>Email:</strong> {ticket.studentInfo.contactEmail}</p>
            <p><strong>Teléfono:</strong> {ticket.studentInfo.phoneNumber}</p>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Detalles de la Solicitud</h4>
          <div className="text-sm space-y-1">
            <p><strong>Tipo:</strong> {ticket.requestDetails.type}</p>
            {ticket.requestDetails.subjectCode && (
              <p><strong>Materia:</strong> {ticket.requestDetails.subjectCode}</p>
            )}
            <p><strong>Descripción:</strong> {ticket.description}</p>
          </div>
        </div>

        {ticket.requestDetails.documents.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Documentos Adjuntos</h4>
            <div className="space-y-2">
              {ticket.requestDetails.documents.map((doc, index) => (
                <a
                  key={index}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm"
                >
                  📎 {doc.name} ({doc.type})
                </a>
              ))}
            </div>
          </div>
        )}

        {ticket.contactUpdates && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Actualizaciones de Contacto</h4>
            <div className="text-sm space-y-1">
              {ticket.contactUpdates.newEmail && (
                <p><strong>Nuevo Email:</strong> {ticket.contactUpdates.newEmail}</p>
              )}
              {ticket.contactUpdates.newPhone && (
                <p><strong>Nuevo Teléfono:</strong> {ticket.contactUpdates.newPhone}</p>
              )}
              {ticket.contactUpdates.newAddress && (
                <p><strong>Nueva Dirección:</strong> {ticket.contactUpdates.newAddress}</p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cambiar Estado
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Agregar Comentario
          </label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Escribe un comentario..."
          />
          <button
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={handleAddComment}
          >
            Agregar Comentario
          </button>
        </div>

        {ticket.status !== 'resolved' && ticket.status !== 'closed' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resolver Ticket
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              placeholder="Describe la resolución..."
            />
            <button
              className="mt-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
              onClick={handleResolve}
            >
              Resolver Ticket
            </button>
          </div>
        )}
      </div>
    </div>
  )
}