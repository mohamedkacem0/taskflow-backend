const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user.model');

const Project = sequelize.define('Project', {
  name: { type: DataTypes.STRING, allowNull: false },
});

Project.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Project, { foreignKey: 'userId' });

module.exports = Project;