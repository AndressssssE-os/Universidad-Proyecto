import express from 'express';
import {
  getMateriasInscritas,
  getCalificaciones,
  getPromedioGeneral,
  getPerfilEstudiante
} from '../controllers/estudianteController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Todas las rutas requieren autenticación y rol estudiante
router.use(auth);

// GET /api/estudiante/materias - Obtener materias inscritas
router.get('/materias', getMateriasInscritas);

// GET /api/estudiante/calificaciones - Obtener calificaciones
router.get('/calificaciones', getCalificaciones);

// GET /api/estudiante/promedio - Obtener promedio general
router.get('/promedio', getPromedioGeneral);

// GET /api/estudiante/perfil - Obtener perfil del estudiante
router.get('/perfil', getPerfilEstudiante);

export default router;