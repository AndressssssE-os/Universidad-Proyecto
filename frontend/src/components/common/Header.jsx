import React from 'react';
import { getUser, logout } from '../../utils/auth';

const Header = () => {
  const user = getUser();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const getRoleDisplayName = (role) => {
    switch (role) {
      case 'admin': return 'Administrador';
      case 'docente': return 'Docente';
      case 'estudiante': return 'Estudiante';
      default: return role;
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1>🏛️ Universidad App</h1>
        {user && (
          <div className="user-info">
            <div className="user-details">
              <span className="user-name">{user.nombre || user.username}</span>
              <span className="role-badge">{getRoleDisplayName(user.role)}</span>
            </div>
            <button
              onClick={handleLogout}
              className="btn btn-secondary"
              style={{ marginLeft: '20px' }}
            >
              🚪 Cerrar Sesión
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;