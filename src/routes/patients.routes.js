const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const { createPatient, getAllPatients, getPatient, updatePatient, deletePatient } = require('../controllers/patient.controller');
const { patientValidator } = require('../utils/validators');

router.post('/', auth, patientValidator, createPatient);
router.get('/', auth, getAllPatients);
router.get('/:id', auth, getPatient);
router.put('/:id', auth, updatePatient);
router.delete('/:id', auth, deletePatient);

module.exports = router;
