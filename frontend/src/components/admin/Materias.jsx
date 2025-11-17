import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import Loading from '../common/Loading';

const Materias = () => {
  const [materias, setMaterias] = useState([]);
  const [carreras, setCarreras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre_materia: '',
    semestre: '',
    id_carrera: ''
  });

  useEffect(() => {
    fetchMaterias();
    fetchCarreras();
  }, []);

  const fetchMaterias = async () => {
    try {
      const response = await adminAPI.getMaterias();
      setMaterias(response.data);
    } catch (error) {
      console.error('Error fetching materias:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCarreras = async () => {
    try {
      const response = await adminAPI.getCarreras();
      setCarreras(response.data);
    } catch (error) {
      console.error('Error fetching carreras:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addMateria(formData);
      setFormData({ nombre_materia: '', semestre: '', id_carrera: '' });
      setShowForm(false);
      fetchMaterias();
      alert('✅ Materia agregada exitosamente');
    } catch (error) {
      alert('❌ Error al agregar materia');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <Loading message="Cargando materias..." />;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ marginBottom: '5px', color: '#2d3748' }}>📚 Gestión de Materias</h1>
          <p style={{ color: '#6c757d' }}>Administra las materias por carrera</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '❌ Cancelar' : '➕ Agregar Materia'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>✨ Nueva Materia</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nombre de la Materia</label>
              <input
                type="text"
                name="nombre_materia"
                className="form-control"
                placeholder="Ej: Base de Datos I"
                value={formData.nombre_materia}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Semestre</label>
              <input
                type="number"
                name="semestre"
                className="form-control"
                placeholder="Ej: 1, 2, 3..."
                value={formData.semestre}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Carrera</label>
              <select
                name="id_carrera"
                className="form-control"
                value={formData.id_carrera}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona una carrera</option>
                {carreras.map((carrera) => (
                  <option key={carrera.id_carrera} value={carrera.id_carrera}>
                    {carrera.nombre_carrera}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-success">
              💾 Guardar Materia
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <h2>📋 Lista de Materias</h2>
        {materias.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
            <p>No hay materias registradas</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Semestre</th>
                  <th>Carrera</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {materias.map((materia) => (
                  <tr key={materia.id_materia}>
                    <td>#{materia.id_materia}</td>
                    <td>
                      <strong>{materia.nombre_materia}</strong>
                    </td>
                    <td>{materia.semestre}°</td>
                    <td>{materia.nombre_carrera || 'Sin asignar'}</td>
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

export default Materias;