import { Schema, model, Document } from 'mongoose'
import type { Category as ICategory } from '@shared/index'

export interface CategoryDocument extends Omit<ICategory, '_id'>, Document {
  _id: string
}

const categorySchema = new Schema<CategoryDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    color: {
      type: String,
      required: true,
      match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please enter a valid hex color'],
    },
    icon: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    parentId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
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

categorySchema.index({ name: 1 })
categorySchema.index({ parentId: 1 })
categorySchema.index({ isActive: 1 })

export const Category = model<CategoryDocument>('Category', categorySchema)