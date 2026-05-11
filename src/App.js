import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles.css';

import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import Agendamentos from './pages/Agendamentos';
import Relatorios from './pages/Relatorios';
import Configuracoes from './pages/Configuracoes';

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
      
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/clientes"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Layout>
              <Clientes />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/agendamentos"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Layout>
              <Agendamentos />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/relatorios"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Layout>
              <Relatorios />
            </Layout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/configuracoes"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Layout>
              <Configuracoes />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}