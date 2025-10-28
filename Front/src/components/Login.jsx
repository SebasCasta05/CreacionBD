import React from 'react';
import '../css/Login.css';

const Login = () => {
  return (
    <div className="login-container">
      {/* Botón Volver */}
      <button className="back-button">
        <span className="back-arrow">←</span>
        Volver
      </button>

      {/* Contenido principal */}
      <div className="login-content">
        {/* Logo y eslogan */}
        <div className="brand-section">
          <h1 className="logo">MPETrackSystem</h1>
          <p className="slogan">Tramitaciones rápidas, resultados seguros.</p>
        </div>

        {/* Formulario de login */}
        <div className="login-form-section">
          <div className="form-header">
            <h2 className="form-title">Inicio Sesión</h2>
            <button className="register-button">
              Registro
            </button>
          </div>

          {/* Línea divisoria */}
          <div className="divider"></div>

          {/* Campo de email */}
          <div className="input-group">
            <label htmlFor="email" className="input-label">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              className="email-input"
              placeholder="roberto@gmail.com"
            />
          </div>

          {/* Campo de contraseña */}
          <div className="input-group">
            <label htmlFor="password" className="input-label">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              className="email-input"
              placeholder="Ingresa tu contraseña"
            />
          </div>

          {/* Botón de entrar */}
          <button className="login-button">
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;