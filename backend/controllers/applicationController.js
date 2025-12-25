const { Application } = require('../models/Application');
const { User } = require('../models/User');

class ApplicationController {
    // Создание новой заявки
    async createApplication(req, res) {
        try {
            const { course_name, start_date, payment_method } = req.body;
            const user_id = req.user.id;
            
            const application = await Application.create({
                course_name,
                start_date,
                payment_method,
                user_id,
                status: 'Новая'
            });
            
            return res.json({ 
                message: 'Заявка успешно создана',
                application 
            });
        } catch (error) {
            console.error('Ошибка создания заявки:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
    
    // Получение заявок пользователя
    async getUserApplications(req, res) {
        try {
            const user_id = req.user.id;
            
            const applications = await Application.findAll({
                where: { user_id },
                order: [['createdAt', 'DESC']]
            });
            
            return res.json(applications);
        } catch (error) {
            console.error('Ошибка получения заявок:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
    
    // Добавление отзыва к заявке
    async addFeedback(req, res) {
        try {
            const { id } = req.params;
            const { feedback } = req.body;
            const user_id = req.user.id;
            
            const application = await Application.findOne({
                where: { id, user_id }
            });
            
            if (!application) {
                return res.status(404).json({ message: 'Заявка не найдена' });
            }
            
            // Можно оставлять отзыв только для завершенных курсов
            if (application.status !== 'Обучение завершено') {
                return res.status(400).json({ 
                    message: 'Отзыв можно оставить только для завершенных курсов' 
                });
            }
            
            application.feedback = feedback;
            await application.save();
            
            return res.json({ 
                message: 'Отзыв успешно добавлен',
                application 
            });
        } catch (error) {
            console.error('Ошибка добавления отзыва:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
}

module.exports = new ApplicationController();