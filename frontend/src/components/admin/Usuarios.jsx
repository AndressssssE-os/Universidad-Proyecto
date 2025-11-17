import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import Loading from '../common/Loading';

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const response = await adminAPI.getUsuarios();
      setUsuarios(response.data);
    } catch (error) {
      console.error('Error fetching usuarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRoleBadge = (role) => {
    const roles = {
      admin: { label: 'Administrador', color: '#e74c3c' },
      docente: { label: 'Docente', color: '#3498db' },
      estudiante: { label: 'Estudiante', color: '#2ecc71' }
    };
    
    const roleInfo = roles[role] || { label: role, color: '#95a5a6' };
    
    return (
      <span
        style={{
          background: roleInfo.color,
          color: 'white',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600'
        }}
      >
        {roleInfo.label}
      </span>
    );
  };

  if (loading) {
    return <Loading message="Cargando usuarios..." />;
  }

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ marginBottom: '5px', color: '#2d3748' }}>👥 Gestión de Usuarios</h1>
        <p style={{ color: '#6c757d' }}>Administra los usuarios del sistema</p>
      </div>

      <div className="card">
        <h2>📋 Lista de Usuarios</h2>
        {usuarios.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
            <p>No hay usuarios registrados</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Carrera</th>
                  <th>Fecha Registro</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id}>
                    <td>#{usuario.id}</td>
                    <td>
                      <strong>{usuario.nombre} {usuario.apellido}</strong>
                    </td>
                    <td>{usuario.email}</td>
                    <td>{getRoleBadge(usuario.role)}</td>
                    <td>{usuario.nombre_carrera || 'No asignada'}</td>
                    <td>
                      {new Date(usuario.created_at).toLocaleDateString('es-ES')}
                    </td>
                    <td>
                      <button className="btn btn-secondary" style={{ marginRight: '10px' }}>
                        ✏️ Editar
                      </button>
                      <button className="btn btn-danger">
                        🗑️ Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Usuarios;