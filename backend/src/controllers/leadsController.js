const LeadModel = require('../models/Lead');

const createLead = (req, res) => {
  try {
    const db = req.app.locals.db;
    const leadModel = new LeadModel(db);
    const { name, phone, message } = req.body;

    const lead = leadModel.create({ name, phone, message });

    console.log(`📥 Новая заявка #${lead.id} от ${name} (${phone})`);

    return res.status(201).json({
      success: true,
      message: 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.',
      data: { id: lead.id, created_at: lead.created_at }
    });
  } catch (error) {
    console.error('Ошибка создания заявки:', error);
    return res.status(500).json({
      success: false,
      message: 'Внутренняя ошибка сервера. Попробуйте позже.'
    });
  }
};

const getLeads = (req, res) => {
  try {
    const db = req.app.locals.db;
    const leadModel = new LeadModel(db);

    const leads = leadModel.findAll();
    const stats = leadModel.countByStatus();
    const total = leadModel.count();

    return res.json({
      success: true,
      data: {
        leads,
        stats,
        total: total.count
      }
    });
  } catch (error) {
    console.error('Ошибка получения заявок:', error);
    return res.status(500).json({
      success: false,
      message: 'Ошибка получения данных'
    });
  }
};

module.exports = { createLead, getLeads };