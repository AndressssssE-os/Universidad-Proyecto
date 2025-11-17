import pool from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Registrar usuario
export const register = async (req, res) => {
  const { nombre, apellido, email, password, role, id_carrera } = req.body;

  try {
    // Verificar si el usuario ya existe
    const userExists = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ message: 'El usuario ya existe' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insertar usuario
    const newUser = await pool.query(
      `INSERT INTO usuarios (nombre, apellido, email, password, role, id_carrera) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, nombre, apellido, email, role, id_carrera, created_at`,
      [nombre, apellido, email, hashedPassword, role, id_carrera]
    );

    // Crear token
    const token = jwt.sign(
      { 
        id: newUser.rows[0].id, 
        role: newUser.rows[0].role,
        email: newUser.rows[0].email 
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      token,
      user: newUser.rows[0],
      message: 'Usuario registrado exitosamente'
    });
  } catch (err) {
    console.error('Error en registro:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Login usuario
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Verificar si el usuario existe
    const user = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
    if (user.rows.length === 0) {
      return res.status(400).json({ message: 'Credenciales inválidas' });
    }

    // Verificar password
    const isMatch = await bcrypt.compare(password, user.rows[0].password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Credenciales inválidas' });
    }

    // Crear token
    const token = jwt.sign(
      { 
        id: user.rows[0].id, 
        role: user.rows[0].role,
        email: user.rows[0].email 
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.rows[0].id,
        nombre: user.rows[0].nombre,
        apellido: user.rows[0].apellido,
        email: user.rows[0].email,
        role: user.rows[0].role,
        id_carrera: user.rows[0].id_carrera,
        created_at: user.rows[0].created_at
      }
    });
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener perfil de usuario
export const getProfile = async (req, res) => {
  try {
    const user = await pool.query(
      `SELECT id, nombre, apellido, email, role, id_carrera, created_at 
       FROM usuarios WHERE id = $1`,
      [req.user.id]
    );
    
    if (user.rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    
    res.json(user.rows[0]);
  } catch (err) {
    console.error('Error obteniendo perfil:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};