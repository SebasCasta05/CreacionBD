import React from 'react';
import '../../css/SidebarUsuario.css';

const SidebarUsuario = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'agendar', label: 'Agendar Cita', icon: '📅' },
    { id: 'asesoria', label: 'Asesoría Personalizada', icon: '💬' },
    { id: 'configuracion', label: 'Configuración', icon: '⚙️' }
  ];

  return (
    <div className="sidebar-usuario">
      <div className="sidebar-header">
        <h2 className="sidebar-title">MPETrackSystem</h2>
        <p className="sidebar-subtitle">Panel Usuario</p>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSectionChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <button className="logout-btn">
          <span className="logout-icon">🚪</span>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default SidebarUsuario;