import React, { useState } from 'react';
import SidebarAdmin from './SideBards/SidebarAdmin';
import '../css/RegistroAdmin.css';

const RegistroAdmin = () => {
  const [activeSection, setActiveSection] = useState('registrar');
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    tipoDocumento: '',
    numeroDocumento: '',
    celular: '',
    email: '',
    password: '',
    tipoUsuario: '2' // 2 = Asesor por defecto
  });

  const tiposDocumento = ['DNI', 'Cédula', 'Pasaporte', 'Carnet de extranjería'];
  const tiposUsuario = [
    { value: '1', label: 'Administrador' },
    { value: '2', label: 'Asesor' },
    { value: '3', label: 'Usuario' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Datos del usuario:', formData);
    // Aquí iría la lógica para registrar el usuario
    alert('Usuario registrado exitosamente');
    // Limpiar formulario después del registro
    setFormData({
      nombre: '',
      apellidos: '',
      tipoDocumento: '',
      numeroDocumento: '',
      celular: '',
      email: '',
      password: '',
      tipoUsuario: '2'
    });
  };

  return (
    <div className="registro-admin">
      <SidebarAdmin 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="admin-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Registrar Usuario</h1>
            <p>Crear nueva cuenta en el sistema</p>
          </div>
        </header>
        
        <div className="main-content">
          <div className="form-container">
            <form onSubmit={handleSubmit} className="registro-form">
              <h2 className="form-title">Registro de Usuario</h2>
              
              <div className="form-grid">
                {/* Nombre */}
                <div className="input-group">
                  <label htmlFor="nombre" className="input-label">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Ingresa el nombre"
                    required
                  />
                </div>

                {/* Apellidos */}
                <div className="input-group">
                  <label htmlFor="apellidos" className="input-label">
                    Apellidos *
                  </label>
                  <input
                    type="text"
                    id="apellidos"
                    name="apellidos"
                    value={formData.apellidos}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Ingresa los apellidos"
                    required
                  />
                </div>

                {/* Tipo de documento y número */}
                <div className="input-group full-width">
                  <label className="input-label">
                    Documento de Identidad
                  </label>
                  <div className="documento-group">
                    <select
                      name="tipoDocumento"
                      value={formData.tipoDocumento}
                      onChange={handleInputChange}
                      className="form-input documento-tipo"
                      required
                    >
                      <option value="">Tipo</option>
                      {tiposDocumento.map(tipo => (
                        <option key={tipo} value={tipo}>{tipo}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      name="numeroDocumento"
                      value={formData.numeroDocumento}
                      onChange={handleInputChange}
                      className="form-input documento-numero"
                      placeholder="Número de documento"
                      required
                    />
                  </div>
                </div>

                {/* Celular */}
                <div className="input-group">
                  <label htmlFor="celular" className="input-label">
                    Celular *
                  </label>
                  <input
                    type="tel"
                    id="celular"
                    name="celular"
                    value={formData.celular}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Ingresa el celular"
                    required
                  />
                </div>

                {/* Email */}
                <div className="input-group">
                  <label htmlFor="email" className="input-label">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="correo@ejemplo.com"
                    required
                  />
                </div>

                {/* Contraseña */}
                <div className="input-group">
                  <label htmlFor="password" className="input-label">
                    Contraseña *
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Crea una contraseña segura"
                    required
                  />
                </div>

                {/* Tipo de Usuario */}
                <div className="input-group full-width">
                  <label htmlFor="tipoUsuario" className="input-label">
                    Tipo de Usuario *
                  </label>
                  <select
                    id="tipoUsuario"
                    name="tipoUsuario"
                    value={formData.tipoUsuario}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    {tiposUsuario.map(tipo => (
                      <option key={tipo.value} value={tipo.value}>
                        {tipo.label}
                      </option>
                    ))}
                  </select>
                  <div className="tipo-usuario-info">
                    <small>
                      <strong>1 - Administrador:</strong> Acceso completo al sistema<br/>
                      <strong>2 - Asesor:</strong> Gestión de citas y clientes<br/>
                      <strong>3 - Usuario:</strong> Acceso básico a trámites
                    </small>
                  </div>
                </div>
              </div>

              {/* Botón de registrar */}
              <div className="form-actions">
                <button type="submit" className="registrar-btn">
                  Registrar Usuario
                </button>
                <button type="button" className="limpiar-btn" onClick={() => setFormData({
                  nombre: '',
                  apellidos: '',
                  tipoDocumento: '',
                  numeroDocumento: '',
                  celular: '',
                  email: '',
                  password: '',
                  tipoUsuario: '2'
                })}>
                  Limpiar Formulario
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RegistroAdmin;