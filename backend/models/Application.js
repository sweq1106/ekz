const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const { User } = require('./User');

const Application = sequelize.define('application', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    course_name: { 
        type: DataTypes.STRING(200), 
        allowNull: false 
    },
    start_date: { 
        type: DataTypes.DATEONLY, 
        allowNull: false 
    },
    payment_method: { 
        type: DataTypes.ENUM('cash', 'phone'),
        allowNull: false 
    },
    status: { 
        type: DataTypes.ENUM('Новая', 'Идет обучение', 'Обучение завершено', 'Отклонена'),
        defaultValue: 'Новая'
    },
    feedback: { type: DataTypes.TEXT }
});

// Связи
User.hasMany(Application, { foreignKey: 'user_id' });
Application.belongsTo(User, { foreignKey: 'user_id' });

module.exports = { Application };