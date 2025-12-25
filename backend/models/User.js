const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const bcrypt = require('bcryptjs');

const User = sequelize.define('user', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    login: { 
        type: DataTypes.STRING(50), 
        unique: true, 
        allowNull: false,
        validate: {
            len: {
                args: [6, 50],
                msg: 'Логин должен содержать от 6 до 50 символов'
            },
            is: {
                args: /^[a-zA-Z0-9]+$/,
                msg: 'Только латинские буквы и цифры'
            }
        }
    },
    password: { 
        type: DataTypes.STRING, 
        allowNull: false,
        validate: {
            len: {
                args: [8, 100],
                msg: 'Пароль должен содержать минимум 8 символов'
            }
        }
    },
    full_name: { 
        type: DataTypes.STRING(100), 
        allowNull: false,
        validate: {
            is: {
                args: /^[а-яА-ЯёЁ\s]+$/,
                msg: 'Только кириллические буквы и пробелы'
            }
        }
    },
    phone: { 
        type: DataTypes.STRING(20), 
        allowNull: false,
        validate: {
            is: {
                args: /^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/,
                msg: 'Формат: 8(XXX)XXX-XX-XX'
            }
        }
    },
    email: { 
        type: DataTypes.STRING(100), 
        unique: true, 
        allowNull: false,
        validate: {
            isEmail: {
                msg: 'Некорректный email'
            }
        }
    },
    is_admin: { type: DataTypes.BOOLEAN, defaultValue: false }
}, {
    hooks: {
        beforeCreate: async (user) => {
            user.password = await bcrypt.hash(user.password, 10);
        }
    }
});

module.exports = { User };