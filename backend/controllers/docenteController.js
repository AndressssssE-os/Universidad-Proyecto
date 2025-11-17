import pool from '../config/database.js';

// Obtener materias asignadas al docente
export const getMateriasAsignadas = async (req, res) => {
  try {
    const docenteId = req.user.id;
    const materias = await pool.query(`
      SELECT m.*, c.nombre_carrera
      FROM materias m
      LEFT JOIN carreras c ON m.id_carrera = c.id_carrera
      WHERE m.id_docente = $1
      ORDER BY m.semestre, m.nombre_materia
    `, [docenteId]);
    res.json(materias.rows);
  } catch (err) {
    console.error('Error obteniendo materias asignadas:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener estudiantes de una materia específica
export const getEstudiantesMateria = async (req, res) => {
  const { id_materia } = req.params;

  try {
    // Verificar que el docente está asignado a esta materia
    const materiaCheck = await pool.query(
      'SELECT * FROM materias WHERE id_materia = $1 AND id_docente = $2',
      [id_materia, req.user.id]
    );

    if (materiaCheck.rows.length === 0) {
      return res.status(403).json({ message: 'No tienes acceso a esta materia' });
    }

    const estudiantes = await pool.query(`
      SELECT u.id, u.nombre, u.apellido, u.email, c.nombre_carrera
      FROM usuarios u
      LEFT JOIN carreras c ON u.id_carrera = c.id_carrera
      WHERE u.role = 'estudiante'
      ORDER BY u.apellido, u.nombre
    `);
    res.json(estudiantes.rows);
  } catch (err) {
    console.error('Error obteniendo estudiantes:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener calificaciones de una materia
export const getCalificacionesMateria = async (req, res) => {
  const { id_materia } = req.params;

  try {
    // Verificar que el docente está asignado a esta materia
    const materiaCheck = await pool.query(
      'SELECT * FROM materias WHERE id_materia = $1 AND id_docente = $2',
      [id_materia, req.user.id]
    );

    if (materiaCheck.rows.length === 0) {
      return res.status(403).json({ message: 'No tienes acceso a esta materia' });
    }

    const calificaciones = await pool.query(`
      SELECT c.*, u.nombre, u.apellido, m.nombre_materia
      FROM calificaciones c
      JOIN usuarios u ON c.id_estudiante = u.id
      JOIN materias m ON c.id_materia = m.id_materia
      WHERE c.id_materia = $1
      ORDER BY u.apellido, u.nombre
    `, [id_materia]);
    res.json(calificaciones.rows);
  } catch (err) {
    console.error('Error obteniendo calificaciones:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Actualizar calificación
export const actualizarCalificacion = async (req, res) => {
  const { id_materia, id_estudiante } = req.params;
  const { calificacion, observaciones } = req.body;

  try {
    // Verificar que el docente está asignado a esta materia
    const materiaCheck = await pool.query(
      'SELECT * FROM materias WHERE id_materia = $1 AND id_docente = $2',
      [id_materia, req.user.id]
    );

    if (materiaCheck.rows.length === 0) {
      return res.status(403).json({ message: 'No tienes acceso a esta materia' });
    }

    // Verificar si ya existe una calificación
    const existingCalif = await pool.query(
      'SELECT * FROM calificaciones WHERE id_materia = $1 AND id_estudiante = $2',
      [id_materia, id_estudiante]
    );

    if (existingCalif.rows.length > 0) {
      // Actualizar
      const updatedCalif = await pool.query(
        'UPDATE calificaciones SET calificacion = $1, observaciones = $2, fecha_actualizacion = CURRENT_TIMESTAMP WHERE id_materia = $3 AND id_estudiante = $4 RETURNING *',
        [calificacion, observaciones, id_materia, id_estudiante]
      );
      res.json(updatedCalif.rows[0]);
    } else {
      // Insertar nueva
      const newCalif = await pool.query(
        'INSERT INTO calificaciones (id_materia, id_estudiante, calificacion, observaciones) VALUES ($1, $2, $3, $4) RETURNING *',
        [id_materia, id_estudiante, calificacion, observaciones]
      );
      res.json(newCalif.rows[0]);
    }
  } catch (err) {
    console.error('Error actualizando calificación:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};