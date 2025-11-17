import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import Loading from '../common/Loading';

const Carreras = () => {
  const [carreras, setCarreras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre_carrera: ''
  });

  useEffect(() => {
    fetchCarreras();
  }, []);

  const fetchCarreras = async () => {
    try {
      const response = await adminAPI.getCarreras();
      setCarreras(response.data);
    } catch (error) {
      console.error('Error fetching carreras:', error);
      alert('Error al cargar las carreras');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addCarrera(formData);
      setFormData({ nombre_carrera: '' });
      setShowForm(false);
      fetchCarreras();
      alert('✅ Carrera agregada exitosamente');
    } catch (error) {
      alert('❌ Error al agregar carrera');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <Loading message="Cargando carreras..." />;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ marginBottom: '5px', color: '#2d3748' }}>🎓 Gestión de Carreras</h1>
          <p style={{ color: '#6c757d' }}>Administra las carreras universitarias</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '❌ Cancelar' : '➕ Agregar Carrera'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>✨ Nueva Carrera</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nombre de la Carrera</label>
              <input
                type="text"
                name="nombre_carrera"
                className="form-control"
                placeholder="Ej: Ingeniería de Sistemas"
                value={formData.nombre_carrera}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-success">
              💾 Guardar Carrera
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <h2>📋 Lista de Carreras</h2>
        {carreras.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
            <p>No hay carreras registradas</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre de la Carrera</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {carreras.map((carrera) => (
                  <tr key={carrera.id_carrera}>
                    <td>#{carrera.id_carrera}</td>
                    <td>
                      <strong>{carrera.nombre_carrera}</strong>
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

export default Carreras;