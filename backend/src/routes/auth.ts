import { Router } from 'express'
import { login, register } from '../controllers/authController'
import { validateLogin, validateCreateUser, handleValidationErrors } from '../middleware/validation'

const router: Router = Router()

router.post('/login', validateLogin(), handleValidationErrors, login)
router.post('/register', validateCreateUser(), handleValidationErrors, register)

export default router