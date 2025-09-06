const sequelize = require('../config/database');

const defineUser = require('./user.model');
const definePatient = require('./patient.model');
const defineDoctor = require('./doctor.model');
const defineMapping = require('./mapping.model');

const User = defineUser(sequelize);
const Patient = definePatient(sequelize);
const Doctor = defineDoctor(sequelize);
const Mapping = defineMapping(sequelize);

// Associations
User.hasMany(Patient, { foreignKey: 'createdBy', as: 'patients' });
Patient.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

Patient.belongsToMany(Doctor, {
  through: Mapping,
  foreignKey: 'patientId',
  otherKey: 'doctorId',
  as: 'doctors'
});
Doctor.belongsToMany(Patient, {
  through: Mapping,
  foreignKey: 'doctorId',
  otherKey: 'patientId',
  as: 'patients'
});

module.exports = {
  sequelize,
  User,
  Patient,
  Doctor,
  Mapping
};
