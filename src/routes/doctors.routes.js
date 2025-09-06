const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const { createDoctor, getAllDoctors, getDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctor.controller');
const { doctorValidator } = require('../utils/validators');

router.post('/', auth, doctorValidator, createDoctor);
router.get('/', auth, getAllDoctors);
router.get('/:id', auth, getDoctor);
router.put('/:id', auth, updateDoctor);
router.delete('/:id', auth, deleteDoctor);

module.exports = router;
