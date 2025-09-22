import { Router, Request, Response } from 'express'
import {
  createFormResponse,
  getFormResponses,
  getFormResponseById,
  updateFormResponseStatus,
  getProcessedTickets,
  getFormResponseAnalytics
} from '../controllers/formResponseController'
import { authenticate } from '../middleware/auth'
import { validateFormResponse } from '../middleware/validation'

const router: Router = Router()

router.post('/', validateFormResponse, createFormResponse)

router.get('/', authenticate, getFormResponses)

router.get('/analytics', authenticate, getFormResponseAnalytics)

router.get('/processed-tickets', authenticate, getProcessedTickets)

router.get('/:id', authenticate, getFormResponseById)

router.patch('/:id/status', authenticate, updateFormResponseStatus)

export default router