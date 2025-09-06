const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const { assignDoctor, getAllMappings, getDoctorsForPatient, removeMapping } = require('../controllers/mapping.controller');

router.post('/', auth, assignDoctor);           // assign doctor to patient
router.get('/', auth, getAllMappings);          // all mappings
router.get('/:patientId', auth, getDoctorsForPatient); // doctors of a patient
router.delete('/:id', auth, removeMapping);     // remove mapping by id

module.exports = router;
