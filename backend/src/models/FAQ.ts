import { Schema, model, Document } from 'mongoose'
import type { FAQ as IFAQ, MultimediaContent } from '@shared/index'

export interface FAQDocument extends Omit<IFAQ, '_id'>, Document {
  _id: string
}

const multimediaContentSchema = new Schema<MultimediaContent>(
  {
    type: {
      type: String,
      enum: ['image', 'video', 'document', 'audio'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    url: {
      type: String,
      required: true,
    },
    thumbnail: {
      type: String,
    },
    mimeType: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number,
    },
    createdAt: {
      type: Date as any,
      default: Date.now,
    },
  },
  { _id: true }
)

const faqSchema = new Schema<FAQDocument>(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId as any,
      ref: 'Category',
      required: true,
    },
    tags: [{
      type: String,
      trim: true,
      lowercase: true,
    }],
    isPublished: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    helpful: {
      type: Number,
      default: 0,
    },
    notHelpful: {
      type: Number,
      default: 0,
    },
    multimedia: [multimediaContentSchema],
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

faqSchema.index({ question: 'text', answer: 'text', tags: 'text' })
faqSchema.index({ categoryId: 1 })
faqSchema.index({ isPublished: 1 })
faqSchema.index({ views: -1 })

export const FAQ = model<FAQDocument>('FAQ', faqSchema)