import pool from '../config/database.js';

// Obtener materias inscritas del estudiante
export const getMateriasInscritas = async (req, res) => {
  try {
    const estudianteId = req.user.id;
    const materias = await pool.query(`
      SELECT m.*, c.nombre_carrera, d.nombre as docente_nombre, d.apellido as docente_apellido
      FROM materias m
      LEFT JOIN carreras c ON m.id_carrera = c.id_carrera
      LEFT JOIN usuarios d ON m.id_docente = d.id
      WHERE m.id_carrera = (SELECT id_carrera FROM usuarios WHERE id = $1)
      ORDER BY m.semestre, m.nombre_materia
    `, [estudianteId]);
    res.json(materias.rows);
  } catch (err) {
    console.error('Error obteniendo materias inscritas:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener calificaciones del estudiante
export const getCalificaciones = async (req, res) => {
  try {
    const estudianteId = req.user.id;
    const calificaciones = await pool.query(`
      SELECT c.*, m.nombre_materia, m.semestre, d.nombre as docente_nombre, d.apellido as docente_apellido
      FROM calificaciones c
      JOIN materias m ON c.id_materia = m.id_materia
      LEFT JOIN usuarios d ON m.id_docente = d.id
      WHERE c.id_estudiante = $1
      ORDER BY m.semestre, m.nombre_materia
    `, [estudianteId]);
    res.json(calificaciones.rows);
  } catch (err) {
    console.error('Error obteniendo calificaciones:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener promedio general del estudiante
export const getPromedioGeneral = async (req, res) => {
  try {
    const estudianteId = req.user.id;
    const result = await pool.query(`
      SELECT AVG(calificacion) as promedio
      FROM calificaciones
      WHERE id_estudiante = $1 AND calificacion IS NOT NULL
    `, [estudianteId]);

    const promedio = result.rows[0].promedio ? parseFloat(result.rows[0].promedio).toFixed(2) : null;
    res.json({ promedio });
  } catch (err) {
    console.error('Error obteniendo promedio:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener información del estudiante
export const getPerfilEstudiante = async (req, res) => {
  try {
    const estudianteId = req.user.id;
    const estudiante = await pool.query(`
      SELECT u.id, u.nombre, u.apellido, u.email, u.created_at, c.nombre_carrera
      FROM usuarios u
      LEFT JOIN carreras c ON u.id_carrera = c.id_carrera
      WHERE u.id = $1
    `, [estudianteId]);

    if (estudiante.rows.length === 0) {
      return res.status(404).json({ message: 'Estudiante no encontrado' });
    }

    res.json(estudiante.rows[0]);
  } catch (err) {
    console.error('Error obteniendo perfil del estudiante:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};