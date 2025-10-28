import React from 'react';
import '../../css/SidebarAdmin.css';

const SidebarAdmin = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'citas', label: 'Citas Programadas', icon: '📅' },
    { id: 'registrar', label: 'Registrar Usuario', icon: '👥' },
    { id: 'actualizar', label: 'Actualizar Usuario', icon: '⚡' },
    { id: 'reportes', label: 'Reportes', icon: '📈' },
    { id: 'configuracion', label: 'Configuración', icon: '⚙️' }
  ];

  return (
    <div className="sidebar-admin">
      <div className="sidebar-header">
        <h2 className="sidebar-title">MPETrackSystem</h2>
        <p className="sidebar-subtitle">Panel Admin</p>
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

export default SidebarAdmin;