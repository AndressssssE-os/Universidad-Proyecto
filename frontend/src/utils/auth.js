// Auth utilities
export const getToken = () => localStorage.getItem('token');
export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
};
export const setAuth = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};
export const removeAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
export const isAuthenticated = () => {
  const token = getToken();
  return !!token;
};

// Role utilities
export const getRoleDisplay = (role) => {
  const roles = {
    admin: 'Administrador',
    docente: 'Docente',
    estudiante: 'Estudiante'
  };
  return roles[role] || role;
};

// Route protection
export const hasRole = (allowedRoles) => {
  const user = getUser();
  return user && allowedRoles.includes(user.role);
};