import express from 'express';
import { 
  getCarreras, 
  addCarrera, 
  getMaterias, 
  addMateria, 
  getUsuarios,
  getEstadisticas 
} from '../controllers/adminController.js';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';

const router = express.Router();

// Todas las rutas requieren autenticación y rol de admin
router.use(auth);
router.use(role(['admin']));

router.get('/carreras', getCarreras);
router.post('/carreras', addCarrera);
router.get('/materias', getMaterias);
router.post('/materias', addMateria);
router.get('/usuarios', getUsuarios);
router.get('/estadisticas', getEstadisticas);

export default router;