import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import Loading from '../common/Loading';

const Estadisticas = () => {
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
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ marginBottom: '5px', color: '#2d3748' }}>📈 Estadísticas del Sistema</h1>
        <p style={{ color: '#6c757d' }}>Métricas y reportes generales</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Estudiantes</h3>
          <div className="number">👨‍🎓 {stats.totalEstudiantes}</div>
          <p style={{ color: '#718096', marginTop: '10px', fontSize: '14px' }}>
            Estudiantes registrados
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Docentes</h3>
          <div className="number">👨‍🏫 {stats.totalDocentes}</div>
          <p style={{ color: '#718096', marginTop: '10px', fontSize: '14px' }}>
            Docentes activos
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Carreras</h3>
          <div className="number">🎓 {stats.totalCarreras}</div>
          <p style={{ color: '#718096', marginTop: '10px', fontSize: '14px' }}>
            Programas académicos
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Materias</h3>
          <div className="number">📚 {stats.totalMaterias}</div>
          <p style={{ color: '#718096', marginTop: '10px', fontSize: '14px' }}>
            Asignaturas registradas
          </p>
        </div>
      </div>

      <div className="card">
        <h2>📊 Resumen General</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#4a5568' }}>👥 Total Usuarios</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2d3748', margin: '10px 0' }}>
              {stats.totalEstudiantes + stats.totalDocentes + 1}
            </p>
            <p style={{ color: '#718096', fontSize: '14px' }}>
              (Estudiantes + Docentes + Admin)
            </p>
          </div>
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#4a5568' }}>📚 Promedio Materias/Carrera</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2d3748', margin: '10px 0' }}>
              {stats.totalCarreras > 0 ? (stats.totalMaterias / stats.totalCarreras).toFixed(1) : 0}
            </p>
            <p style={{ color: '#718096', fontSize: '14px' }}>
              Materias por programa
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🎯 Próximas Funcionalidades</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
          <div style={{ padding: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '12px', color: 'white' }}>
            <h3>📅 Calendario Académico</h3>
            <p>Gestión de períodos académicos y eventos</p>
          </div>
          <div style={{ padding: '20px', background: 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)', borderRadius: '12px', color: 'white' }}>
            <h3>📝 Sistema de Notas</h3>
            <p>Registro y seguimiento de calificaciones</p>
          </div>
          <div style={{ padding: '20px', background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)', borderRadius: '12px', color: 'white' }}>
            <h3>📊 Reportes Avanzados</h3>
            <p>Estadísticas detalladas y gráficos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Estadisticas;