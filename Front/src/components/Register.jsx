import React from 'react';
import '../css/Register.css';

const Register = () => {
  return (
    <div className="register-container">
      {/* Botón Volver */}
      <button className="back-button">
        <span className="back-arrow">←</span>
        Volver
      </button>

      {/* Contenido principal */}
      <div className="register-content">
        {/* Logo y eslogan */}
        <div className="brand-section">
          <h1 className="logo">MPETrackSystem</h1>
          <p className="slogan">Tramitaciones rápidas, resultados seguros.</p>
        </div>

        {/* Formulario de registro */}
        <div className="register-form-section">
          <div className="form-header">
            <h2 className="form-title">Crear Cuenta</h2>
            <button className="login-button-header">
              Inicio Sesión
            </button>
          </div>

          {/* Línea divisoria */}
          <div className="divider"></div>

          {/* Campos del formulario */}
          <div className="form-grid">
            {/* Nombre */}
            <div className="input-group">
              <label htmlFor="nombre" className="input-label">
                Nombre
              </label>
              <input
                type="text"
                id="nombre"
                className="form-input"
                placeholder="Ingresa tu nombre"
              />
            </div>

            {/* Apellidos */}
            <div className="input-group">
              <label htmlFor="apellidos" className="input-label">
                Apellidos
              </label>
              <input
                type="text"
                id="apellidos"
                className="form-input"
                placeholder="Ingresa tus apellidos"
              />
            </div>

            {/* Tipo de documento y número */}
            <div className="document-group">
              <div className="input-group half-width">
                <label htmlFor="tipoDocumento" className="input-label">
                  Tipo de documento
                </label>
                <select id="tipoDocumento" className="form-input">
                  <option value="">Selecciona tipo</option>
                  <option value="dni">DNI</option>
                  <option value="cedula">Cédula</option>
                  <option value="pasaporte">Pasaporte</option>
                  <option value="carnet">Carnet de extranjería</option>
                </select>
              </div>

              <div className="input-group half-width">
                <label htmlFor="numeroDocumento" className="input-label">
                  Número de documento
                </label>
                <input
                  type="text"
                  id="numeroDocumento"
                  className="form-input"
                  placeholder="Número"
                />
              </div>
            </div>

            {/* Celular */}
            <div className="input-group">
              <label htmlFor="celular" className="input-label">
                Celular
              </label>
              <input
                type="tel"
                id="celular"
                className="form-input"
                placeholder="Ingresa tu celular"
              />
            </div>

            {/* Email */}
            <div className="input-group">
              <label htmlFor="email" className="input-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="form-input"
                placeholder="correo@ejemplo.com"
              />
            </div>

            {/* Contraseña */}
            <div className="input-group">
              <label htmlFor="password" className="input-label">
                Contraseña
              </label>
              <input
                type="password"
                id="password"
                className="form-input"
                placeholder="Crea una contraseña segura"
              />
            </div>
          </div>

          {/* Botón de registrar */}
          <button className="register-submit-button">
            Registrar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;