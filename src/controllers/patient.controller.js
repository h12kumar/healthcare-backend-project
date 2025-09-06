const { validationResult } = require('express-validator');
const { Patient, Mapping, Doctor } = require('../models');

const createPatient = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { name, age, gender, address } = req.body;
    const patient = await Patient.create({ name, age, gender, address, createdBy: req.user.id });
    res.status(201).json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({ where: { createdBy: req.user.id } });
    res.json(patients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getPatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({ where: { id: req.params.id, createdBy: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({ where: { id: req.params.id, createdBy: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({ where: { id: req.params.id, createdBy: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await Mapping.destroy({ where: { patientId: patient.id } }); // remove mappings
    await patient.destroy();
    res.json({ message: 'Patient deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createPatient,
  getAllPatients,
  getPatient,
  updatePatient,
  deletePatient
};
    