import React, { useState } from 'react';
import SidebarAdmin from '../SideBards/SidebarAdmin';
import '../../css/AdminDashboard.css';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const userName = "Roberto";

  const renderContent = () => {
    switch(activeSection) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <h2 className="content-title">Dashboard</h2>
            <p className="welcome-message">
              Bienvenido administrador, <strong>{userName}</strong>.
            </p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Usuarios Totales</h3>
                <p className="stat-number">1,247</p>
              </div>
              <div className="stat-card">
                <h3>Citas Hoy</h3>
                <p className="stat-number">23</p>
              </div>
              <div className="stat-card">
                <h3>Trámites Activos</h3>
                <p className="stat-number">156</p>
              </div>
            </div>
          </div>
        );
      
      case 'citas':
        return (
          <div className="content-section">
            <h2 className="content-title">Citas Programadas</h2>
            <p>Gestiona las citas programadas y apoya a los usuarios en sus solicitudes de tránsito.</p>
            {/* Aquí iría el componente de citas */}
          </div>
        );
      
      case 'registrar':
        return (
          <div className="content-section">
            <h2 className="content-title">Registrar Usuario</h2>
            <p>Formulario para registrar nuevos usuarios en el sistema.</p>
            {/* Aquí iría el formulario de registro */}
          </div>
        );
      
      case 'actualizar':
        return (
          <div className="content-section">
            <h2 className="content-title">Actualizar Usuario</h2>
            <p>Busca y actualiza información de usuarios existentes.</p>
            {/* Aquí iría el formulario de actualización */}
          </div>
        );
      
      default:
        return (
          <div className="content-section">
            <h2 className="content-title">{activeSection}</h2>
            <p>Contenido en desarrollo...</p>
          </div>
        );
    }
  };

  return (
    <div className="admin-dashboard">
      <SidebarAdmin 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="admin-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Panel de Administración</h1>
            <p>Bienvenido administrador, {userName}</p>
          </div>
          <div className="user-actions">
            <button className="profile-btn">👤</button>
          </div>
        </header>
        
        <div className="main-content">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;