import { Request, Response } from 'express'
import { User } from '../models'
import { generateToken } from '../utils/jwt'
import type { LoginRequest, LoginResponse, CreateUserRequest } from '@shared/index'

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password }: LoginRequest = req.body

    const user = await User.findOne({ email, isActive: true })
    if (!user) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      })
      return
    }

    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      })
      return
    }

    const token = generateToken(user)
    const expiresIn = process.env.JWT_EXPIRES_IN ?? '7d'

    const response: LoginResponse = {
      token,
      user: user.toJSON(),
      expiresIn,
    }

    res.json({
      success: true,
      data: response,
      message: 'Login successful',
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    })
  }
}

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, username, password, role, firstName, lastName }: CreateUserRequest = req.body

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    })

    if (existingUser) {
      res.status(400).json({
        success: false,
        message: 'User with this email or username already exists',
      })
      return
    }

    const user = new User({
      email,
      username,
      password,
      role,
      firstName,
      lastName,
    })

    await user.save()

    const token = generateToken(user)
    const expiresIn = process.env.JWT_EXPIRES_IN ?? '7d'

    const response: LoginResponse = {
      token,
      user: user.toJSON(),
      expiresIn,
    }

    res.status(201).json({
      success: true,
      data: response,
      message: 'User created successfully',
    })
  } catch (error) {
    console.error('Register error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    })
  }
}