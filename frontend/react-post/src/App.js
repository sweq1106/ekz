import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import HomePage from './components/Home/HomePage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ApplicationList from './components/Applications/ApplicationList';
import CreateApplication from './components/Applications/CreateApplication';
import AdminPanel from './components/Admin/AdminPanel';
import ProtectedRoute from './components/Common/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            
            {/* Защищенные маршруты для пользователей */}
            <Route path="applications" element={
              <ProtectedRoute>
                <ApplicationList />
              </ProtectedRoute>
            } />
            <Route path="applications/create" element={
              <ProtectedRoute>
                <CreateApplication />
              </ProtectedRoute>
            } />
            
            {/* Защищенный маршрут для админа */}
            <Route path="admin" element={
              <ProtectedRoute adminOnly={true}>
                <AdminPanel />
              </ProtectedRoute>
            } />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;