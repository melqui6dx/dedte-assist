export interface User {
  _id: string
  email: string
  username: string
  role: 'admin' | 'support' | 'student'
  firstName: string
  lastName: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Student {
  _id: string
  userId: string
  studentId: string
  carnet: string
  career: string
  semester: number
  phone?: string
  emergencyContact?: string
  enrollmentDate: Date
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  _id: string
  name: string
  description: string
  color: string
  icon?: string
  isActive: boolean
  parentId?: string
  createdAt: string
  updatedAt: string
}

export interface Ticket {
  _id: string
  ticketNumber: string
  studentId: string
  categoryId: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'open' | 'in_progress' | 'pending' | 'resolved' | 'closed'
  platform: 'presencial' | 'virtual' | 'both'
  assignedTo?: string | undefined
  attachments: Attachment[]
  comments: Comment[]
  resolution?: string | undefined
  createdAt: string
  updatedAt: string
  resolvedAt?: string | undefined
  formResponseId?: string
}

export interface Attachment {
  _id: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  url: string
  uploadedBy: string
  uploadedAt: string
}

export interface Comment {
  _id: string
  userId: string
  content: string
  isInternal: boolean
  attachments: Attachment[]
  createdAt: string
  updatedAt: string
}

export interface FAQ {
  _id: string
  question: string
  answer: string
  categoryId: string
  tags: string[]
  isPublished: boolean
  views: number
  helpful: number
  notHelpful: number
  multimedia?: MultimediaContent[]
  createdAt: string
  updatedAt: string
}

export interface MultimediaContent {
  _id: string
  type: 'image' | 'video' | 'document' | 'audio'
  title: string
  description?: string
  url: string
  thumbnail?: string
  mimeType: string
  size: number
  duration?: number
  createdAt: string
}

export interface Tutorial {
  _id: string
  title: string
  description: string
  content: string
  categoryId: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedTime: number
  tags: string[]
  isPublished: boolean
  views: number
  rating: number
  multimedia: MultimediaContent[]
  createdAt: string
  updatedAt: string
}

export interface Analytics {
  totalTickets: number
  ticketsByStatus: Record<Ticket['status'], number>
  ticketsByCategory: Array<{
    categoryId: string
    categoryName: string
    count: number
    percentage: number
  }>
  ticketsByPriority: Record<Ticket['priority'], number>
  ticketsByPlatform: Record<Ticket['platform'], number>
  resolutionTime: {
    average: number
    median: number
    min: number
    max: number
  }
  topCategories: Array<{
    categoryId: string
    categoryName: string
    count: number
    trend: 'up' | 'down' | 'stable'
  }>
  timeline: Array<{
    date: string
    tickets: number
    resolved: number
  }>
}

export interface CreateUserRequest {
  email: string
  username: string
  password: string
  role: User['role']
  firstName: string
  lastName: string
}

export interface CreateStudentRequest {
  userId: string
  studentId: string
  carnet: string
  career: string
  semester: number
  phone?: string
  emergencyContact?: string
  enrollmentDate: string
}

export interface CreateTicketRequest {
  studentId: string
  categoryId: string
  title: string
  description: string
  priority: Ticket['priority']
  platform: Ticket['platform']
  attachments?: Express.Multer.File[]
}

export interface CreateCategoryRequest {
  name: string
  description: string
  color: string
  icon?: string
  parentId?: string
}

export interface CreateFAQRequest {
  question: string
  answer: string
  categoryId: string
  tags: string[]
  multimedia?: Express.Multer.File[]
}

export interface CreateCommentRequest {
  ticketId: string
  content: string
  isInternal: boolean
  attachments?: Express.Multer.File[]
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
  expiresIn: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  errors?: string[]
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface SearchParams {
  q?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  filters?: Record<string, unknown>
}

export interface TicketSearchParams extends SearchParams {
  status?: Ticket['status'][]
  priority?: Ticket['priority'][]
  categoryId?: string[]
  platform?: Ticket['platform'][]
  assignedTo?: string | undefined
  studentId?: string
  dateFrom?: string
  dateTo?: string
}

export interface DashboardStats {
  totalStudents: number
  totalTickets: number
  openTickets: number
  resolvedTickets: number
  avgResolutionTime: number
  topCategories: Array<{
    name: string
    count: number
  }>
  recentTickets: Ticket[]
}

export interface FormResponse {
  _id: string
  timestamp: string
  email: string
  fullName: string
  registrationNumber: string
  contactEmail: string
  phoneNumber: string
  requestType: string
  faqSection?: string
  enrollmentForm?: string
  idPhoto?: string
  onlineRequests?: string
  subjectCode?: string
  newEmail?: string
  newPhone?: string
  newAddress?: string
  additionalComments?: string
  status: 'pending' | 'processing' | 'assigned' | 'resolved' | 'closed'
  createdAt: string
  updatedAt: string
}

export interface ProcessedTicket extends Ticket {
  formResponseId?: string
  studentInfo: {
    fullName: string
    registrationNumber: string
    contactEmail: string
    phoneNumber: string
  }
  requestDetails: {
    type: string
    subjectCode?: string
    documents: Array<{
      type: 'id_photo' | 'enrollment_form' | 'other'
      url: string
      name: string
    }>
  }
  contactUpdates?: {
    newEmail?: string
    newPhone?: string
    newAddress?: string
  } | undefined
}

export interface SecondPhaseInterface {
  ticketManagement: {
    list: ProcessedTicket[]
    filters: {
      status: ProcessedTicket['status'][]
      requestType: string[]
      priority: ProcessedTicket['priority'][]
      dateRange: {
        from?: string
        to?: string
      }
    }
    actions: {
      assign: (ticketId: string, userId: string) => void
      updateStatus: (ticketId: string, status: ProcessedTicket['status']) => void
      addComment: (ticketId: string, comment: string) => void
      resolve: (ticketId: string, resolution: string) => void
    }
  }
  analytics: {
    requestTypeDistribution: Array<{
      type: string
      count: number
      percentage: number
    }>
    statusDistribution: Array<{
      status: string
      count: number
      percentage: number
    }>
    resolutionMetrics: {
      averageTime: number
      byRequestType: Array<{
        type: string
        avgTime: number
      }>
    }
  }
}