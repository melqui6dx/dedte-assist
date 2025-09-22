import React from 'react'
import { ProcessedTicket } from '@shared/index'

interface SecondPhaseAnalyticsProps {
  tickets: ProcessedTicket[]
}

interface AnalyticsCard {
  title: string
  value: number | string
  change?: {
    value: number
    trend: 'up' | 'down' | 'stable'
  }
  color: string
}

export const SecondPhaseAnalytics: React.FC<SecondPhaseAnalyticsProps> = ({ tickets }) => {
  const totalTickets = tickets.length
  const pendingTickets = tickets.filter(t => t.status === 'pending').length
  const processingTickets = tickets.filter(t => t.status === 'processing').length
  const resolvedTickets = tickets.filter(t => t.status === 'resolved').length

  const requestTypeDistribution = tickets.reduce((acc, ticket) => {
    const type = ticket.requestDetails.type
    acc[type] = (acc[type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const requestTypeArray = Object.entries(requestTypeDistribution).map(([type, count]) => ({
    type,
    count,
    percentage: totalTickets > 0 ? Math.round((count / totalTickets) * 100) : 0
  }))

  const statusDistribution = tickets.reduce((acc, ticket) => {
    acc[ticket.status] = (acc[ticket.status] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const statusArray = Object.entries(statusDistribution).map(([status, count]) => ({
    status,
    count,
    percentage: totalTickets > 0 ? Math.round((count / totalTickets) * 100) : 0
  }))

  const resolvedTicketsWithTime = tickets.filter(t => t.resolvedAt && t.createdAt)
  const avgResolutionTime = resolvedTicketsWithTime.length > 0
    ? resolvedTicketsWithTime.reduce((acc, ticket) => {
        const created = new Date(ticket.createdAt)
        const resolved = new Date(ticket.resolvedAt!)
        return acc + (resolved.getTime() - created.getTime())
      }, 0) / resolvedTicketsWithTime.length / (1000 * 60 * 60 * 24) // Convert to days
    : 0

  const cards: AnalyticsCard[] = [
    {
      title: 'Total de Tickets',
      value: totalTickets,
      color: 'bg-blue-500'
    },
    {
      title: 'Tickets Pendientes',
      value: pendingTickets,
      color: 'bg-yellow-500'
    },
    {
      title: 'En Procesamiento',
      value: processingTickets,
      color: 'bg-purple-500'
    },
    {
      title: 'Resueltos',
      value: resolvedTickets,
      color: 'bg-green-500'
    },
    {
      title: 'Tiempo Promedio de Resolución',
      value: avgResolutionTime > 0 ? `${avgResolutionTime.toFixed(1)} días` : 'N/A',
      color: 'bg-indigo-500'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Análisis de Segunda Fase</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((card, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className={`p-2 rounded-md ${card.color} text-white mr-4`}>
                <div className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                <p className="text-sm text-gray-600">{card.title}</p>
              </div>
            </div>
            {card.change && (
              <div className={`mt-2 text-sm ${
                card.change.trend === 'up' ? 'text-green-600' :
                card.change.trend === 'down' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {card.change.trend === 'up' && '↗'}
                {card.change.trend === 'down' && '↘'}
                {card.change.trend === 'stable' && '→'}
                {card.change.value > 0 ? '+' : ''}{card.change.value}%
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución por Tipo de Solicitud</h3>
          <div className="space-y-3">
            {requestTypeArray.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.type}</span>
                    <span className="text-sm text-gray-500">{item.count} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución por Estado</h3>
          <div className="space-y-3">
            {statusArray.map((item, index) => {
              const statusColors = {
                pending: 'bg-yellow-500',
                processing: 'bg-blue-500',
                assigned: 'bg-purple-500',
                resolved: 'bg-green-500',
                closed: 'bg-gray-500'
              }
              const colorClass = statusColors[item.status as keyof typeof statusColors] || 'bg-gray-500'

              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 capitalize">{item.status}</span>
                      <span className="text-sm text-gray-500">{item.count} ({item.percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${colorClass} h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tipos de Solicitud Más Comunes</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {requestTypeArray.slice(0, 3).map((item, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 mb-2">{item.count}</div>
              <div className="text-sm font-medium text-gray-700">{item.type}</div>
              <div className="text-xs text-gray-500">{item.percentage}% del total</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen de Rendimiento</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Eficiencia de Resolución</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Tasa de Resolución:</span>
                <span className="text-sm font-medium">
                  {totalTickets > 0 ? Math.round((resolvedTickets / totalTickets) * 100) : 0}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Tickets Activos:</span>
                <span className="text-sm font-medium">
                  {totalTickets - resolvedTickets - tickets.filter(t => t.status === 'closed').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Tiempo Promedio:</span>
                <span className="text-sm font-medium">
                  {avgResolutionTime > 0 ? `${avgResolutionTime.toFixed(1)} días` : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Carga de Trabajo</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Tickets por Día:</span>
                <span className="text-sm font-medium">
                  {totalTickets > 0 ? (totalTickets / 30).toFixed(1) : 0}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Backlog:</span>
                <span className="text-sm font-medium">{pendingTickets + processingTickets}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Productividad:</span>
                <span className="text-sm font-medium">
                  {resolvedTickets > 0 && totalTickets > 0 ? 'Alta' : 'Baja'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}