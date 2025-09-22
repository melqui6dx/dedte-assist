import { Request, Response, NextFunction } from 'express'
import { verifyToken, type JWTPayload } from '../utils/jwt'
import { User, type UserDocument } from '../models'

export interface AuthenticatedRequest extends Request {
  user?: UserDocument
}

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.',
      })
      return
    }

    const token = authHeader.substring(7)
    const payload: JWTPayload = verifyToken(token)

    const user = await User.findById(payload.userId).select('-password')
    if (!user || !user.isActive) {
      res.status(401).json({
        success: false,
        message: 'Invalid token or user not found.',
      })
      return
    }

    req.user = user
    next()
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error instanceof Error ? error.message : 'Token verification failed',
    })
  }
}

export const authorize = (...roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Access denied. User not authenticated.',
      })
      return
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.',
      })
      return
    }

    next()
  }
}