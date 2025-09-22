import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { connectDB } from './config/database'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'
import authRoutes from './routes/auth'
import formResponseRoutes from './routes/formResponse'

dotenv.config()

const app = express()
const PORT = process.env.PORT ?? 3000

app.use(helmet())
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? process.env.FRONTEND_URL
    : ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
}))
app.use(morgan('combined'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

app.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/form-responses', formResponseRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

const startServer = async (): Promise<void> => {
  try {
    // Try to connect to MongoDB, but don't fail if it's not available
    try {
      await connectDB()
      console.log('Connected to MongoDB')
    } catch (error) {
      console.warn('MongoDB not available, running with in-memory data:', error instanceof Error ? error.message : error)
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
      console.log(`📊 Environment: ${process.env.NODE_ENV ?? 'development'}`)
      console.log(`🔗 Health check: http://localhost:${PORT}/health`)
      console.log(`📋 API: http://localhost:${PORT}/api`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer().catch(console.error)