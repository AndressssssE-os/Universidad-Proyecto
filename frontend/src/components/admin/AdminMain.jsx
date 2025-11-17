import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import Loading from '../common/Loading';

const AdminMain = () => {
  const [stats, setStats] = useState({
    totalEstudiantes: 0,
    totalDocentes: 0,
    totalCarreras: 0,
    totalMaterias: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getEstadisticas();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading message="Cargando estadísticas..." />;
  }

  return (
    <div>
      <div className="card">
        <h1 style={{ marginBottom: '10px', color: '#2d3748' }}>
          🎯 Panel de Administración
        </h1>
        <p style={{ color: '#6c757d', fontSize: '16px' }}>
          Gestiona todos los aspectos del sistema universitario
        </p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Estudiantes</h3>
          <div className="number">👨‍🎓 {stats.totalEstudiantes}</div>
        </div>
        <div className="stat-card">
          <h3>Total Docentes</h3>
          <div className="number">👨‍🏫 {stats.totalDocentes}</div>
        </div>
        <div className="stat-card">
          <h3>Total Carreras</h3>
          <div className="number">🎓 {stats.totalCarreras}</div>
        </div>
        <div className="stat-card">
          <h3>Total Materias</h3>
          <div className="number">📚 {stats.totalMaterias}</div>
        </div>
      </div>

      <div className="card">
        <h2>🚀 Acciones Rápidas</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '20px' }}>
          <button 
            className="btn btn-primary" 
            onClick={() => window.location.href = '/admin/carreras'}
          >
            ➕ Agregar Carrera
          </button>
          <button 
            className="btn btn-success" 
            onClick={() => window.location.href = '/admin/materias'}
          >
            📖 Gestionar Materias
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={() => window.location.href = '/admin/usuarios'}
          >
            👥 Ver Usuarios
          </button>
        </div>
      </div>

      <div className="card">
        <h2>📋 Funcionalidades Disponibles</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>🎓 Gestión de Carreras</h3>
            <p>Crear, editar y eliminar carreras universitarias</p>
          </div>
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>📚 Gestión de Materias</h3>
            <p>Administrar materias por carrera y semestre</p>
          </div>
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>👥 Gestión de Usuarios</h3>
            <p>Administrar estudiantes, docentes y administradores</p>
          </div>
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>📈 Reportes y Estadísticas</h3>
            <p>Ver métricas y reportes del sistema</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminMain;