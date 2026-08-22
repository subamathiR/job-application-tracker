const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Application = sequelize.define(
  'Application',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: 'id'
      }
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Company name is required' }
      }
    },
    jobRole: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Job role is required' }
      }
    },
    location: {
      type: DataTypes.STRING,
      defaultValue: 'Remote'
    },
    jobType: {
      type: DataTypes.ENUM('Full Time', 'Part Time', 'Internship', 'Contract'),
      defaultValue: 'Full Time'
    },
    jobUrl: {
      type: DataTypes.STRING
    },
    applicationDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    status: {
      type: DataTypes.ENUM('Applied', 'Test', 'Interview', 'Selected', 'Rejected'),
      defaultValue: 'Applied'
    },
    interviewDate: {
      type: DataTypes.DATE
    },
    salary: {
      type: DataTypes.STRING
    },
    notes: {
      type: DataTypes.TEXT
    }
  },
  {
    timestamps: true
  }
);

// Define associations
User.hasMany(Application, { foreignKey: 'userId', onDelete: 'CASCADE' });
Application.belongsTo(User, { foreignKey: 'userId' });

module.exports = Application;
