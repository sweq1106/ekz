const Router = require('express');
const router = new Router();
const applicationController = require('../controllers/applicationController');
const authMiddleware = require('../middleware/authMiddleware');

// Создание заявки
router.post('/', authMiddleware, applicationController.createApplication);

// Получение заявок пользователя
router.get('/my', authMiddleware, applicationController.getUserApplications);

// Добавление отзыва
router.put('/:id/feedback', authMiddleware, applicationController.addFeedback);

module.exports = router;