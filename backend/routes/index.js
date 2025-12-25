const Router = require('express');
const router = new Router();

const authRoutes = require('./authRoutes');
const applicationRoutes = require('./applicationRoutes');
const adminRoutes = require('./adminRoutes');

// Подключаем все роуты
router.use('/auth', authRoutes);
router.use('/applications', applicationRoutes);
router.use('/admin', adminRoutes);

module.exports = router;