import axios from 'axios';

const API = axios.create({ 
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API methods
export const authAPI = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
  getProfile: () => API.get('/auth/profile'),
};

export const adminAPI = {
  getCarreras: () => API.get('/admin/carreras'),
  addCarrera: (data) => API.post('/admin/carreras', data),
  getMaterias: () => API.get('/admin/materias'),
  addMateria: (data) => API.post('/admin/materias', data),
  getUsuarios: () => API.get('/admin/usuarios'),
  getEstadisticas: () => API.get('/admin/estadisticas'),
};

export const docenteAPI = {
  getMaterias: () => API.get('/docente/materias'),
  getTareas: () => API.get('/docente/tareas'),
  addTarea: (data) => API.post('/docente/tareas', data),
};

export const estudianteAPI = {
  getInfo: () => API.get('/estudiante/info'),
  getMaterias: () => API.get('/estudiante/materias'),
  getTareas: () => API.get('/estudiante/tareas'),
  completarTarea: (id) => API.post('/estudiante/tareas/completar', { id_tarea: id }),
};

export default API;