import jwt from 'jsonwebtoken'
import type { UserDocument } from '@/models'

export interface JWTPayload {
  userId: string
  email: string
  role: string
}

export const generateToken = (user: UserDocument): string => {
  const jwtSecret = process.env.JWT_SECRET
  if (!jwtSecret) {
    throw new Error('JWT_SECRET environment variable is not defined')
  }

  const payload: JWTPayload = {
    userId: user._id,
    email: user.email,
    role: user.role,
  }

  const expiresIn = process.env.JWT_EXPIRES_IN ?? '7d'

  return jwt.sign(payload, jwtSecret, { expiresIn })
}

export const verifyToken = (token: string): JWTPayload => {
  const jwtSecret = process.env.JWT_SECRET
  if (!jwtSecret) {
    throw new Error('JWT_SECRET environment variable is not defined')
  }

  try {
    const decoded = jwt.verify(token, jwtSecret) as JWTPayload
    return decoded
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('Invalid token')
    }
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('Token expired')
    }
    throw new Error('Token verification failed')
  }
}