const { Mapping, Patient, Doctor } = require('../models');

const assignDoctor = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;
    // Basic exist check
    const patient = await Patient.findByPk(patientId);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    // prevent duplicate
    const [map, created] = await Mapping.findOrCreate({
      where: { patientId, doctorId },
      defaults: { patientId, doctorId }
    });
    return res.status(created ? 201 : 200).json(map);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllMappings = async (req, res) => {
  try {
    const mappings = await Mapping.findAll();
    res.json(mappings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getDoctorsForPatient = async (req, res) => {
  try {
    const patientId = req.params.patientId;
    const patient = await Patient.findByPk(patientId, { include: [{ model: Doctor, as: 'doctors', through: { attributes: [] } }] });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient.doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const removeMapping = async (req, res) => {
  try {
    const mapping = await Mapping.findByPk(req.params.id);
    if (!mapping) return res.status(404).json({ message: 'Mapping not found' });
    await mapping.destroy();
    res.json({ message: 'Mapping removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  assignDoctor,
  getAllMappings,
  getDoctorsForPatient,
  removeMapping
};
