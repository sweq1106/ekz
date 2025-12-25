const { Application } = require('../models/Application');
const { User } = require('../models/User');

class AdminController {
    async getAllApplications(req, res) {
        try {
            if (!req.user.is_admin) {
                return res.status(403).json({ message: 'Доступ запрещен' });
            }
            
            const { status, page = 1, limit = 10, search } = req.query;
            const offset = (page - 1) * limit;
            
            let whereCondition = {};
            let userWhereCondition = {};

            if (status && status !== 'Все') {
                whereCondition.status = status;
            }
            
            if (search) {
                userWhereCondition = {
                    [Op.or]: [
                        { full_name: { [Op.iLike]: `%${search}%` } },
                        { email: { [Op.iLike]: `%${search}%` } },
                        { login: { [Op.iLike]: `%${search}%` } }
                    ]
                };
            }
            
            const { count, rows: applications } = await Application.findAndCountAll({
                where: whereCondition,
                include: [{
                    model: User,
                    where: userWhereCondition,
                    attributes: ['id', 'login', 'full_name', 'email', 'phone']
                }],
                order: [['createdAt', 'DESC']],
                limit: parseInt(limit),
                offset: parseInt(offset)
            });
            
            return res.json({
                applications,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    pages: Math.ceil(count / limit)
                }
            });
        } catch (error) {
            console.error('Ошибка получения заявок:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
    
    async updateApplicationStatus(req, res) {
        try {
            if (!req.user.is_admin) {
                return res.status(403).json({ message: 'Доступ запрещен' });
            }
            
            const { id } = req.params;
            const { status, admin_comment } = req.body;
            
            const validStatuses = ['Новая', 'Идет обучение', 'Обучение завершено', 'Отклонена'];
            if (!validStatuses.includes(status)) {
                return res.status(400).json({ message: 'Недопустимый статус' });
            }
            
            const application = await Application.findByPk(id, {
                include: [User]
            });
            
            if (!application) {
                return res.status(404).json({ message: 'Заявка не найдена' });
            }
            
            const oldStatus = application.status;
            
            application.status = status;
            if (admin_comment) {
                application.admin_comment = admin_comment;
            }
            application.processed_at = new Date();
            application.processed_by = req.user.id;
            
            await application.save();
            
            return res.json({ 
                message: 'Статус заявки обновлен',
                application,
                changes: {
                    oldStatus,
                    newStatus: status
                }
            });
        } catch (error) {
            console.error('Ошибка обновления статуса:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
    
    async getStats(req, res) {
        try {
            if (!req.user.is_admin) {
                return res.status(403).json({ message: 'Доступ запрещен' });
            }
            
            const totalApplications = await Application.count();
            const newApplications = await Application.count({ where: { status: 'Новая' } });
            const inProgressApplications = await Application.count({ where: { status: 'Идет обучение' } });
            const completedApplications = await Application.count({ where: { status: 'Обучение завершено' } });
            const rejectedApplications = await Application.count({ where: { status: 'Отклонена' } });
            
            const monthlyStats = await Application.findAll({
                attributes: [
                    [sequelize.fn('DATE_TRUNC', 'month', sequelize.col('createdAt')), 'month'],
                    [sequelize.fn('COUNT', sequelize.col('id')), 'count']
                ],
                group: [sequelize.fn('DATE_TRUNC', 'month', sequelize.col('createdAt'))],
                order: [[sequelize.fn('DATE_TRUNC', 'month', sequelize.col('createdAt')), 'DESC']],
                limit: 6
            });
            
            return res.json({
                stats: {
                    total: totalApplications,
                    new: newApplications,
                    inProgress: inProgressApplications,
                    completed: completedApplications,
                    rejected: rejectedApplications
                },
                monthlyStats
            });
        } catch (error) {
            console.error('Ошибка получения статистики:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
}

module.exports = new AdminController();