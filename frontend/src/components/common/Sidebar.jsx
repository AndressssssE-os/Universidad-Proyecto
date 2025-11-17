import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getUser } from '../../utils/auth';

const Sidebar = () => {
  const user = getUser();
  const location = useLocation();

  const adminMenu = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/estadisticas', label: 'Estadísticas', icon: '📈' },
    { path: '/admin/carreras', label: 'Carreras', icon: '🎓' },
    { path: '/admin/materias', label: 'Materias', icon: '📚' },
    { path: '/admin/usuarios', label: 'Usuarios', icon: '👥' }
  ];

  const docenteMenu = [
    { path: '/docente', label: 'Dashboard', icon: '📊' },
    { path: '/docente/materias', label: 'Mis Materias', icon: '📚' },
    { path: '/docente/tareas', label: 'Tareas', icon: '📝' },
    { path: '/docente/estudiantes', label: 'Estudiantes', icon: '👨‍🎓' }
  ];

  const estudianteMenu = [
    { path: '/estudiante', label: 'Dashboard', icon: '📊' },
    { path: '/estudiante/materias', label: 'Mis Materias', icon: '📚' },
    { path: '/estudiante/tareas', label: 'Tareas', icon: '📝' },
    { path: '/estudiante/perfil', label: 'Mi Perfil', icon: '👤' }
  ];

  const getMenu = () => {
    switch (user?.role) {
      case 'admin': return adminMenu;
      case 'docente': return docenteMenu;
      case 'estudiante': return estudianteMenu;
      default: return [];
    }
  };

  const menuItems = getMenu();

  return (
    <div className="sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link 
              to={item.path} 
              className={location.pathname === item.path ? 'active' : ''}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;