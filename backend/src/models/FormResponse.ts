import { Schema, model, Document } from 'mongoose'
import type { FormResponse as IFormResponse } from '@shared/index'

export interface FormResponseDocument extends Omit<IFormResponse, '_id'>, Document {
  _id: string
}

const formResponseSchema = new Schema<FormResponseDocument>(
  {
    timestamp: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    registrationNumber: {
      type: String,
      required: true,
      trim: true,
    },
    contactEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    requestType: {
      type: String,
      required: true,
      trim: true,
    },
    faqSection: {
      type: String,
      trim: true,
    },
    enrollmentForm: {
      type: String,
      trim: true,
    },
    idPhoto: {
      type: String,
      trim: true,
    },
    onlineRequests: {
      type: String,
      trim: true,
    },
    subjectCode: {
      type: String,
      trim: true,
    },
    newEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    newPhone: {
      type: String,
      trim: true,
    },
    newAddress: {
      type: String,
      trim: true,
    },
    additionalComments: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'assigned', 'resolved', 'closed'],
      default: 'pending',
      required: true,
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

formResponseSchema.index({ email: 1 })
formResponseSchema.index({ registrationNumber: 1 })
formResponseSchema.index({ status: 1 })
formResponseSchema.index({ requestType: 1 })
formResponseSchema.index({ createdAt: -1 })
formResponseSchema.index({ timestamp: 1 })

export const FormResponse = model<FormResponseDocument>('FormResponse', formResponseSchema)