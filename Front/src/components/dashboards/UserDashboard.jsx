import React, { useState } from 'react';
import SidebarUsuario from '../SideBards/SidebarUsuario';
import '../../css/UserDashboard.css';

const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const userName = "Carlos Rodríguez";

  const renderContent = () => {
    switch(activeSection) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <h2 className="content-title">Mi Panel</h2>
            <p className="welcome-message">
              Bienvenido, <strong>{userName}</strong>.
            </p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📋</div>
                <h3>Trámites Activos</h3>
                <p className="stat-number">3</p>
                <span className="stat-trend">En proceso</span>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <h3>Trámites Completados</h3>
                <p className="stat-number">7</p>
                <span className="stat-trend">Historial</span>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <h3>Próxima Cita</h3>
                <p className="stat-number">15 Oct</p>
                <span className="stat-trend">10:00 AM</span>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">⏰</div>
                <h3>Tiempo Estimado</h3>
                <p className="stat-number">2 días</p>
                <span className="stat-trend">Para completar</span>
              </div>
            </div>

            {/* Trámites recientes */}
            <div className="recent-section">
              <h3>Trámites Recientes</h3>
              <div className="tramites-list">
                <div className="tramite-card">
                  <div className="tramite-icon">🚗</div>
                  <div className="tramite-info">
                    <h4>Renovación de Licencia</h4>
                    <p>En revisión - Estimado: 2 días</p>
                  </div>
                  <button className="status-btn process">En Proceso</button>
                </div>
                
                <div className="tramite-card">
                  <div className="tramite-icon">🔢</div>
                  <div className="tramite-info">
                    <h4>Trámite de Placas</h4>
                    <p>Completado - 05 Oct 2024</p>
                  </div>
                  <button className="status-btn completed">Completado</button>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'agendar':
        return (
          <div className="content-section">
            <div className="section-header">
              <h2 className="content-title">Agendar Cita</h2>
              <button className="primary-btn">Ver Disponibilidad</button>
            </div>
            <p>Selecciona fecha y hora para tu cita de trámites.</p>
            <div className="placeholder-content">
              <div className="placeholder-icon">📅</div>
              <h3>Agenda tu Cita</h3>
              <p>Aquí podrás seleccionar fecha y hora para tus trámites</p>
            </div>
          </div>
        );
      
      case 'asesoria':
        return (
          <div className="content-section">
            <h2 className="content-title">Asesoría Personalizada</h2>
            <p>Obtén ayuda especializada para tus trámites de tránsito.</p>
            <div className="placeholder-content">
              <div className="placeholder-icon">💬</div>
              <h3>Asesoría en Línea</h3>
              <p>Chatea con nuestros asesores para resolver tus dudas</p>
            </div>
          </div>
        );
      
      case 'configuracion':
        return (
          <div className="content-section">
            <h2 className="content-title">Configuración</h2>
            <p>Gestiona tu perfil y preferencias de cuenta.</p>
            <div className="placeholder-content">
              <div className="placeholder-icon">⚙️</div>
              <h3>Configuración de Cuenta</h3>
              <p>Actualiza tu información personal y preferencias</p>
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
    <div className="user-dashboard">
      <SidebarUsuario 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="user-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Mi Cuenta</h1>
            <p>Bienvenido, {userName}</p>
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

export default UserDashboard;