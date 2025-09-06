const { body } = require('express-validator');

const registerValidator = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')
];

const loginValidator = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

const patientValidator = [
  body('name').notEmpty().withMessage('Patient name is required'),
  body('age').optional().isInt({min:0}).withMessage('Age must be an integer')
];

const doctorValidator = [
  body('name').notEmpty().withMessage('Doctor name is required')
];

module.exports = {
  registerValidator,
  loginValidator,
  patientValidator,
  doctorValidator
};
