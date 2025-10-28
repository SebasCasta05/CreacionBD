import React from 'react';
import '../../css/SidebarAsesor.css';

const SidebarAsesor = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'citas', label: 'Citas Programadas', icon: '📅' },
    { id: 'consultas', label: 'Consultas', icon: '🔍' }
  ];

  return (
    <div className="sidebar-asesor">
      <div className="sidebar-header">
        <h2 className="sidebar-title">MPETrackSystem</h2>
        <p className="sidebar-subtitle">Panel Asesor</p>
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

export default SidebarAsesor;