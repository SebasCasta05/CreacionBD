import React, { useState } from 'react';
import SidebarUsuario from './SideBards/SidebarUsuario';
import '../css/ConfiguracionUser.css';

const ConfiguracionUser = () => {
  const [activeSection, setActiveSection] = useState('configuracion');
  const [formData, setFormData] = useState({
    email: '',
    celular: '',
    currentPassword: '',
    newPassword: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica para actualizar los datos
    console.log('Datos enviados:', formData);
    alert('Datos actualizados correctamente');
  };

  return (
    <div className="configuracion-container">
      <SidebarUsuario 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <div className="configuracion-content">
        <div className="configuracion-header">
          <h1>Configuración</h1>
          <p>Gestiona tu información personal y preferencias</p>
        </div>

        <div className="configuracion-form-container">
          <form onSubmit={handleSubmit} className="configuracion-form">
            {/* Sección de datos personales */}
            <div className="form-section">
              <h2 className="section-title">Actualizar datos personales</h2>
              
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="tu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="celular" className="form-label">Celular</label>
                <input
                  type="tel"
                  id="celular"
                  name="celular"
                  value={formData.celular}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="+57 300 123 4567"
                />
              </div>
            </div>

            {/* Sección de cambio de contraseña */}
            <div className="form-section">
              <h2 className="section-title">Cambiar Contraseña</h2>
              
              <div className="form-group">
                <label htmlFor="currentPassword" className="form-label">Contraseña actual</label>
                <input
                  type="password"
                  id="currentPassword"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="••••••••"
                />
              </div>

              <div className="form-group">
                <label htmlFor="newPassword" className="form-label">Contraseña nueva</label>
                <input
                  type="password"
                  id="newPassword"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button type="submit" className="update-button">
              Actualizar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConfiguracionUser;