import React, { useState } from 'react';
import Header from './Header';
import '../css/Contacto.css';

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    mensaje: ''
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
    console.log('Datos del formulario:', formData);
    // Aquí iría la lógica para enviar el mensaje
    alert('Mensaje enviado exitosamente');
    setFormData({
      nombre: '',
      correo: '',
      mensaje: ''
    });
  };

  return (
    <div className="contacto">
      {/* Header con navegación */}
      <Header />
      
      {/* Contenido principal */}
      <div className="contacto-content">
        <div className="container">
          {/* Título principal */}
          <section className="hero-section">
            <h1 className="main-title">CONTACTO</h1>
          </section>

          <div className="contacto-grid">
            {/* Formulario de contacto */}
            <div className="form-section">
              <form onSubmit={handleSubmit} className="contacto-form">
                <div className="input-group">
                  <label htmlFor="correo" className="input-label">
                    Correo *
                  </label>
                  <input
                    type="email"
                    id="correo"
                    name="correo"
                    value={formData.correo}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="tu@correo.com"
                    required
                  />
                </div>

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
                    placeholder="Tu nombre completo"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="mensaje" className="input-label">
                    Mensaje *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Escribe tu mensaje aquí..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="enviar-btn">
                  Enviar
                </button>
              </form>
            </div>

            {/* Información de contacto */}
            <div className="info-section">
              <div className="contacto-info">
                <h3>Información de Contacto</h3>
                
                <div className="contacto-item">
                  <div className="contacto-icon">📧</div>
                  <div className="contacto-details">
                    <strong>Correo Electrónico</strong>
                    <p>asesoriasmpe@gmail.com</p>
                  </div>
                </div>

                <div className="contacto-item">
                  <div className="contacto-icon">📞</div>
                  <div className="contacto-details">
                    <strong>Teléfono</strong>
                    <p>(+57) 310 209 3365</p>
                  </div>
                </div>

                <div className="contacto-item">
                  <div className="contacto-icon">📍</div>
                  <div className="contacto-details">
                    <strong>Ubicación</strong>
                    <p>Villavicencio, Meta</p>
                  </div>
                </div>

                <div className="horario-atencion">
                  <h4>Horario de Atención</h4>
                  <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
                  <p>Sábados: 9:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacto;