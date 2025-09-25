const express = require('express');
const router = express.Router();
const citasController = require('../controllers/citasController');

// Rutas para las citas
router.get('/usuarios', citasController.getAllUsuarios); // Nueva ruta para obtener usuarios
router.get('/', citasController.getAllCitas);          // Obtener todas las citas
router.get('/:id', citasController.getCitaById);       // Obtener una cita por ID
router.post('/', citasController.createCita);          // Crear una nueva cita
router.put('/:id', citasController.updateCita);        // Actualizar una cita por ID
router.delete('/:id', citasController.deleteCita);     // Eliminar una cita por ID

module.exports = router;
