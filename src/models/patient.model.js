const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Patient = sequelize.define('Patient', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    age: { type: DataTypes.INTEGER },
    gender: { type: DataTypes.STRING },
    address: { type: DataTypes.TEXT },
    createdBy: { type: DataTypes.INTEGER, allowNull: false } // FK to User
  }, {
    tableName: 'patients',
    timestamps: true
  });

  return Patient;
};
    