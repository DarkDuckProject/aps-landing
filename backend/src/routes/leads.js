const express = require('express');
const router = express.Router();
const { createLead, getLeads } = require('../controllers/leadsController');
const { validateLead } = require('../middleware/validation');

// POST /api/leads — создать заявку
router.post('/', validateLead, createLead);

// GET /api/leads — получить все заявки (в продакшне защитить токеном!)
router.get('/', getLeads);

module.exports = router;