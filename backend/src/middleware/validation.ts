import { Request, Response, NextFunction } from 'express'
import { body, validationResult, ValidationChain } from 'express-validator'

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(error => error.msg),
    })
    return
  }
  next()
}

export const validateLogin = (): ValidationChain[] => [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
]

export const validateCreateUser = (): ValidationChain[] => [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('username')
    .isLength({ min: 3, max: 50 })
    .trim()
    .withMessage('Username must be between 3 and 50 characters'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .isIn(['admin', 'support', 'student'])
    .withMessage('Role must be admin, support, or student'),
  body('firstName')
    .isLength({ min: 1, max: 50 })
    .trim()
    .withMessage('First name is required and must be less than 50 characters'),
  body('lastName')
    .isLength({ min: 1, max: 50 })
    .trim()
    .withMessage('Last name is required and must be less than 50 characters'),
]

export const validateCreateStudent = (): ValidationChain[] => [
  body('studentId')
    .isLength({ min: 1 })
    .trim()
    .withMessage('Student ID is required'),
  body('carnet')
    .isLength({ min: 1 })
    .trim()
    .withMessage('Carnet is required'),
  body('career')
    .isLength({ min: 1 })
    .trim()
    .withMessage('Career is required'),
  body('semester')
    .isInt({ min: 1, max: 12 })
    .withMessage('Semester must be between 1 and 12'),
  body('enrollmentDate')
    .isISO8601()
    .withMessage('Enrollment date must be a valid date'),
  body('phone')
    .optional()
    .matches(/^\+?[\d\s\-\(\)]+$/)
    .withMessage('Please provide a valid phone number'),
]

export const validateCreateTicket = (): ValidationChain[] => [
  body('title')
    .isLength({ min: 1, max: 200 })
    .trim()
    .withMessage('Title is required and must be less than 200 characters'),
  body('description')
    .isLength({ min: 1 })
    .trim()
    .withMessage('Description is required'),
  body('priority')
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Priority must be low, medium, high, or urgent'),
  body('platform')
    .isIn(['presencial', 'virtual', 'both'])
    .withMessage('Platform must be presencial, virtual, or both'),
  body('categoryId')
    .isMongoId()
    .withMessage('Please provide a valid category ID'),
]

export const validateCreateCategory = (): ValidationChain[] => [
  body('name')
    .isLength({ min: 1, max: 100 })
    .trim()
    .withMessage('Name is required and must be less than 100 characters'),
  body('description')
    .isLength({ min: 1, max: 500 })
    .trim()
    .withMessage('Description is required and must be less than 500 characters'),
  body('color')
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .withMessage('Please provide a valid hex color'),
  body('parentId')
    .optional()
    .isMongoId()
    .withMessage('Parent ID must be a valid MongoDB ObjectId'),
]

export const validateCreateFAQ = (): ValidationChain[] => [
  body('question')
    .isLength({ min: 1, max: 500 })
    .trim()
    .withMessage('Question is required and must be less than 500 characters'),
  body('answer')
    .isLength({ min: 1 })
    .trim()
    .withMessage('Answer is required'),
  body('categoryId')
    .isMongoId()
    .withMessage('Please provide a valid category ID'),
  body('tags')
    .isArray()
    .withMessage('Tags must be an array'),
  body('tags.*')
    .isString()
    .trim()
    .withMessage('Each tag must be a string'),
]

export const validateFormResponse = [
  body('timestamp')
    .notEmpty()
    .withMessage('Timestamp is required'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('fullName')
    .isLength({ min: 1, max: 100 })
    .trim()
    .withMessage('Full name is required and must be less than 100 characters'),
  body('registrationNumber')
    .isLength({ min: 1, max: 50 })
    .trim()
    .withMessage('Registration number is required'),
  body('contactEmail')
    .isEmail()
    .normalizeEmail()
    .withMessage('Contact email must be valid'),
  body('phoneNumber')
    .notEmpty()
    .trim()
    .withMessage('Phone number is required'),
  body('requestType')
    .isLength({ min: 1, max: 200 })
    .trim()
    .withMessage('Request type is required'),
  handleValidationErrors,
]