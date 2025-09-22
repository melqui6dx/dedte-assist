import { Schema, model, Document } from 'mongoose'
import type { Student as IStudent } from '@shared/index'

export interface StudentDocument extends Omit<IStudent, '_id'>, Document {
  _id: string
}

const studentSchema = new Schema<StudentDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId as any,
      ref: 'User',
      required: true,
      unique: true,
    },
    studentId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    carnet: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    career: {
      type: String,
      required: true,
      trim: true,
    },
    semester: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number'],
    },
    emergencyContact: {
      type: String,
      trim: true,
    },
    enrollmentDate: {
      type: Date as any,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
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

studentSchema.index({ userId: 1 })
studentSchema.index({ studentId: 1 })
studentSchema.index({ carnet: 1 })
studentSchema.index({ career: 1 })

export const Student = model<StudentDocument>('Student', studentSchema)