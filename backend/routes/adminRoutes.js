const Router = require('express');
const router = new Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

// Получение всех заявок
router.get('/applications', authMiddleware, adminController.getAllApplications);

// Изменение статуса заявки
router.put('/applications/:id/status', authMiddleware, adminController.updateApplicationStatus);

module.exports = router;