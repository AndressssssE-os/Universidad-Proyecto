import pool from '../config/database.js';

// Obtener todas las carreras
export const getCarreras = async (req, res) => {
  try {
    const carreras = await pool.query('SELECT * FROM carreras ORDER BY id_carrera');
    res.json(carreras.rows);
  } catch (err) {
    console.error('Error obteniendo carreras:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Agregar nueva carrera
export const addCarrera = async (req, res) => {
  const { nombre_carrera } = req.body;
  
  if (!nombre_carrera) {
    return res.status(400).json({ message: 'El nombre de la carrera es requerido' });
  }

  try {
    const nuevaCarrera = await pool.query(
      'INSERT INTO carreras (nombre_carrera) VALUES ($1) RETURNING *',
      [nombre_carrera]
    );
    res.status(201).json(nuevaCarrera.rows[0]);
  } catch (err) {
    console.error('Error agregando carrera:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener todas las materias
export const getMaterias = async (req, res) => {
  try {
    const materias = await pool.query(`
      SELECT m.*, c.nombre_carrera 
      FROM materias m 
      LEFT JOIN carreras c ON m.id_carrera = c.id_carrera 
      ORDER BY m.id_materia
    `);
    res.json(materias.rows);
  } catch (err) {
    console.error('Error obteniendo materias:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Agregar nueva materia
export const addMateria = async (req, res) => {
  const { nombre_materia, semestre, id_carrera } = req.body;

  if (!nombre_materia || !semestre || !id_carrera) {
    return res.status(400).json({ 
      message: 'Nombre, semestre y ID de carrera son requeridos' 
    });
  }

  try {
    const nuevaMateria = await pool.query(
      'INSERT INTO materias (nombre_materia, semestre, id_carrera) VALUES ($1, $2, $3) RETURNING *',
      [nombre_materia, semestre, id_carrera]
    );
    res.status(201).json(nuevaMateria.rows[0]);
  } catch (err) {
    console.error('Error agregando materia:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener todos los usuarios
export const getUsuarios = async (req, res) => {
  try {
    const usuarios = await pool.query(`
      SELECT u.*, c.nombre_carrera 
      FROM usuarios u 
      LEFT JOIN carreras c ON u.id_carrera = c.id_carrera 
      ORDER BY u.id
    `);
    res.json(usuarios.rows);
  } catch (err) {
    console.error('Error obteniendo usuarios:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener estadísticas
export const getEstadisticas = async (req, res) => {
  try {
    const [
      totalEstudiantes,
      totalDocentes,
      totalCarreras,
      totalMaterias
    ] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM usuarios WHERE role = $1', ['estudiante']),
      pool.query('SELECT COUNT(*) FROM usuarios WHERE role = $1', ['docente']),
      pool.query('SELECT COUNT(*) FROM carreras'),
      pool.query('SELECT COUNT(*) FROM materias')
    ]);

    res.json({
      totalEstudiantes: parseInt(totalEstudiantes.rows[0].count),
      totalDocentes: parseInt(totalDocentes.rows[0].count),
      totalCarreras: parseInt(totalCarreras.rows[0].count),
      totalMaterias: parseInt(totalMaterias.rows[0].count)
    });
  } catch (err) {
    console.error('Error obteniendo estadísticas:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};