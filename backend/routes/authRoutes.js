const Router = require('express');
const router = new Router();
const authController = require('../controllers/authController');

// Регистрация
router.post('/register', authController.register);

// Авторизация
router.post('/login', authController.login);

// Проверка авторизации
router.get('/check', authController.checkAuth);

module.exports = router;