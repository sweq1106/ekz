const { User } = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

class AuthController {
    // Регистрация пользователя
    async register(req, res) {
        try {
            const { login, password, full_name, phone, email } = req.body;
            
            // Проверка на существующего пользователя
            const existingUser = await User.findOne({ where: { login } });
            if (existingUser) {
                return res.status(400).json({ message: 'Пользователь с таким логином уже существует' });
            }
            
            const existingEmail = await User.findOne({ where: { email } });
            if (existingEmail) {
                return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
            }
            
            // Создание пользователя (админ по умолчанию)
            const user = await User.create({ 
                login, 
                password, 
                full_name, 
                phone, 
                email,
                is_admin: (login === 'Admin' && password === 'KorokNET') ? true : false
            });
            
            // Создание JWT токена
            const token = jwt.sign(
                { id: user.id, login: user.login, is_admin: user.is_admin },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );
            
            return res.json({ 
                message: 'Пользователь успешно зарегистрирован',
                token,
                user: {
                    id: user.id,
                    login: user.login,
                    full_name: user.full_name,
                    email: user.email,
                    is_admin: user.is_admin
                }
            });
        } catch (error) {
            console.error('Ошибка регистрации:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
    
    // Авторизация пользователя
    async login(req, res) {
        try {
            const { login, password } = req.body;
            
            // Поиск пользователя
            const user = await User.findOne({ where: { login } });
            if (!user) {
                return res.status(400).json({ message: 'Неверный логин или пароль' });
            }
            
            // Проверка пароля
            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                return res.status(400).json({ message: 'Неверный логин или пароль' });
            }
            
            // Создание JWT токена
            const token = jwt.sign(
                { id: user.id, login: user.login, is_admin: user.is_admin },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );
            
            return res.json({ 
                message: 'Авторизация успешна',
                token,
                user: {
                    id: user.id,
                    login: user.login,
                    full_name: user.full_name,
                    email: user.email,
                    is_admin: user.is_admin
                }
            });
        } catch (error) {
            console.error('Ошибка авторизации:', error);
            return res.status(500).json({ message: 'Ошибка сервера' });
        }
    }
    
    // Проверка токена
    async checkAuth(req, res) {
        try {
            const token = req.headers.authorization?.split(' ')[1];
            if (!token) {
                return res.status(401).json({ message: 'Не авторизован' });
            }
            
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findByPk(decoded.id);
            
            if (!user) {
                return res.status(401).json({ message: 'Пользователь не найден' });
            }
            
            return res.json({
                user: {
                    id: user.id,
                    login: user.login,
                    full_name: user.full_name,
                    email: user.email,
                    is_admin: user.is_admin
                }
            });
        } catch (error) {
            return res.status(401).json({ message: 'Не авторизован' });
        }
    }
}

module.exports = new AuthController();