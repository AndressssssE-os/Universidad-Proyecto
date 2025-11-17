import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated, getUser } from './utils/auth';
import ProtectedRoute from './components/common/ProtectedRoute';

// Auth Components
import Login from './components/auth/Login';
import Register from './components/auth/register';

// Admin Components
import AdminDashboard from './components/admin/Dashboard';

// Placeholder for other roles (you can expand these)
const DocenteDashboard = () => <div className="container">Panel Docente - En desarrollo</div>;
const EstudianteDashboard = () => <div className="container">Panel Estudiante - En desarrollo</div>;

function App() {
  const user = getUser();

  const getDefaultRoute = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin': return '/admin';
      case 'docente': return '/docente';
      case 'estudiante': return '/estudiante';
      default: return '/login';
    }
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={!isAuthenticated() ? <Login /> : <Navigate to={getDefaultRoute()} />} 
          />
          <Route 
            path="/register" 
            element={!isAuthenticated() ? <Register /> : <Navigate to={getDefaultRoute()} />} 
          />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Protected Docente Routes */}
          <Route 
            path="/docente/*" 
            element={
              <ProtectedRoute allowedRoles={['docente']}>
                <DocenteDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Protected Estudiante Routes */}
          <Route 
            path="/estudiante/*" 
            element={
              <ProtectedRoute allowedRoles={['estudiante']}>
                <EstudianteDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to={getDefaultRoute()} />} />
          
          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;