import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../common/Header';
import Sidebar from '../common/Sidebar';
import AdminMain from './AdminMain';
import Carreras from './Carreras';
import Materias from './Materias';
import Usuarios from './Usuarios';
import Estadisticas from './Estadisticas';

const Dashboard = () => {
  return (
    <div className="admin-dashboard">
      <Header />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main className="main-content">
          <div className="content-area">
            <Routes>
              <Route path="/" element={<AdminMain />} />
              <Route path="/estadisticas" element={<Estadisticas />} />
              <Route path="/carreras" element={<Carreras />} />
              <Route path="/materias" element={<Materias />} />
              <Route path="/usuarios" element={<Usuarios />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;