const { body, validationResult } = require('express-validator');

const validateLead = [
  body('name')
    .trim()
    .notEmpty().withMessage('Имя обязательно')
    .isLength({ min: 2, max: 100 }).withMessage('Имя должно быть от 2 до 100 символов'),

  body('phone')
    .trim()
    .notEmpty().withMessage('Телефон обязателен')
    .matches(/^[\+]?[0-9\s\-\(\)]{7,20}$/).withMessage('Некорректный номер телефона'),

  body('message')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Сообщение не более 1000 символов'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
      });
    }
    next();
  }
];

module.exports = { validateLead };