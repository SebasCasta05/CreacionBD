import React, { useState } from 'react';
import SidebarAsesor from '../SideBards/SidebarAsesor';
import '../../css/AsesorDashboard.css';

const AsesorDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const userName = "María González";
  const asesorId = "ASE-001";

  const renderContent = () => {
    switch(activeSection) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <h2 className="content-title">Dashboard Asesor</h2>
            <p className="welcome-message">
              Bienvenida asesora, <strong>{userName}</strong>.
            </p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <h3>Clientes Asignados</h3>
                <p className="stat-number">45</p>
                <span className="stat-trend">↑ 12% este mes</span>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <h3>Citas Hoy</h3>
                <p className="stat-number">8</p>
                <span className="stat-trend">3 pendientes</span>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <h3>Trámites Completados</h3>
                <p className="stat-number">127</p>
                <span className="stat-trend">↑ 8% esta semana</span>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">⏱️</div>
                <h3>Tiempo Promedio</h3>
                <p className="stat-number">2.3 días</p>
                <span className="stat-trend">↓ 0.5 días</span>
              </div>
            </div>

            {/* Próximas citas */}
            <div className="upcoming-section">
              <h3>Próximas Citas</h3>
              <div className="upcoming-list">
                <div className="appointment-card">
                  <div className="appointment-time">
                    <span className="time">10:00 AM</span>
                    <span className="date">Hoy</span>
                  </div>
                  <div className="appointment-info">
                    <h4>Carlos Rodríguez</h4>
                    <p>Renovación de licencia</p>
                  </div>
                  <button className="status-btn pending">Pendiente</button>
                </div>
                
                <div className="appointment-card">
                  <div className="appointment-time">
                    <span className="time">11:30 AM</span>
                    <span className="date">Hoy</span>
                  </div>
                  <div className="appointment-info">
                    <h4>Ana Martínez</h4>
                    <p>Trámite de placas</p>
                  </div>
                  <button className="status-btn confirmed">Confirmada</button>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'citas':
        return (
          <div className="content-section">
            <div className="section-header">
              <h2 className="content-title">Citas Programadas</h2>
              <button className="primary-btn">+ Nueva Cita</button>
            </div>
            <p>Gestiona tu agenda de citas y atiende a los clientes.</p>
            {/* Aquí iría el componente completo de citas */}
            <div className="placeholder-content">
              <div className="placeholder-icon">📅</div>
              <h3>Módulo de Citas</h3>
              <p>Aquí podrás ver y gestionar todas tus citas programadas</p>
            </div>
          </div>
        );
      
      case 'consultas':
        return (
          <div className="content-section">
            <h2 className="content-title">Consultas</h2>
            <p>Realiza consultas sobre trámites y estados de clientes.</p>
            {/* Aquí iría el componente de consultas */}
            <div className="placeholder-content">
              <div className="placeholder-icon">🔍</div>
              <h3>Módulo de Consultas</h3>
              <p>Busca información específica de trámites y clientes</p>
            </div>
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
    <div className="asesor-dashboard">
      <SidebarAsesor 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="asesor-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Panel de Asesor</h1>
            <p>ID: {asesorId} | Bienvenida, {userName}</p>
          </div>
          <div className="user-actions">
            <button className="notification-btn">🔔</button>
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

export default AsesorDashboard;