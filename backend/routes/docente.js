import express from 'express';
import {
  getMateriasAsignadas,
  getEstudiantesMateria,
  getCalificacionesMateria,
  actualizarCalificacion
} from '../controllers/docenteController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Todas las rutas requieren autenticación y rol docente
router.use(auth);

// GET /api/docente/materias - Obtener materias asignadas
router.get('/materias', getMateriasAsignadas);

// GET /api/docente/materias/:id_materia/estudiantes - Obtener estudiantes de una materia
router.get('/materias/:id_materia/estudiantes', getEstudiantesMateria);

// GET /api/docente/materias/:id_materia/calificaciones - Obtener calificaciones de una materia
router.get('/materias/:id_materia/calificaciones', getCalificacionesMateria);

// PUT /api/docente/materias/:id_materia/estudiantes/:id_estudiante/calificacion - Actualizar calificación
router.put('/materias/:id_materia/estudiantes/:id_estudiante/calificacion', actualizarCalificacion);

export default router;