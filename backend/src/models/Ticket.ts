import { Schema, model, Document } from 'mongoose'
import type { Ticket as ITicket, Attachment, Comment } from '@shared/index'

export interface TicketDocument extends Omit<ITicket, '_id'>, Document {
  _id: string
}

const attachmentSchema = new Schema<Attachment>(
  {
    filename: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    uploadedBy: {
      type: Schema.Types.ObjectId as any,
      ref: 'User',
      required: true,
    },
    uploadedAt: {
      type: Date as any,
      default: Date.now,
    },
  },
  { _id: true }
)

const commentSchema = new Schema<Comment>(
  {
    userId: {
      type: Schema.Types.ObjectId as any,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    isInternal: {
      type: Boolean,
      default: false,
    },
    attachments: [attachmentSchema],
  },
  {
    timestamps: true,
    _id: true,
  }
)

const ticketSchema = new Schema<TicketDocument>(
  {
    ticketNumber: {
      type: String,
      required: true,
      unique: true,
    },
    studentId: {
      type: Schema.Types.ObjectId as any,
      ref: 'Student',
      required: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId as any,
      ref: 'Category',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium',
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'pending', 'resolved', 'closed'],
      default: 'open',
      required: true,
    },
    platform: {
      type: String,
      enum: ['presencial', 'virtual', 'both'],
      required: true,
    },
    assignedTo: {
      type: Schema.Types.ObjectId as any,
      ref: 'User',
      default: null,
    },
    attachments: [attachmentSchema],
    comments: [commentSchema],
    resolution: {
      type: String,
      trim: true,
    },
    resolvedAt: {
      type: Date as any,
    },
    formResponseId: {
      type: Schema.Types.ObjectId as any,
      ref: 'FormResponse',
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.__v
        return ret
      },
    },
  }
)

ticketSchema.pre('save', function (next) {
  const doc = this as any
  if (doc.isModified('status') && (doc.status === 'resolved' || doc.status === 'closed')) {
    if (!doc.resolvedAt) {
      doc.resolvedAt = new Date()
    }
  }
  next()
})

ticketSchema.index({ ticketNumber: 1 })
ticketSchema.index({ studentId: 1 })
ticketSchema.index({ categoryId: 1 })
ticketSchema.index({ status: 1 })
ticketSchema.index({ priority: 1 })
ticketSchema.index({ platform: 1 })
ticketSchema.index({ assignedTo: 1 })
ticketSchema.index({ createdAt: -1 })

export const Ticket = model<TicketDocument>('Ticket', ticketSchema)