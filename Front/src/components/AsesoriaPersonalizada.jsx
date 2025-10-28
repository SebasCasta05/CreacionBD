import React, { useState } from 'react';
import SidebarUsuario from './SideBards/SidebarUsuario';
import '../css/AsesoriaPersonalizada.css';

const AsesoriaPersonalizada = () => {
  const [activeSection, setActiveSection] = useState('asesoria');
  const [formData, setFormData] = useState({
    tema: '',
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
    // Lógica para enviar la asesoría
    console.log('Datos de asesoría:', formData);
    alert('Asesoría enviada correctamente. Nos pondremos en contacto contigo pronto.');
    
    // Limpiar formulario
    setFormData({
      tema: '',
      mensaje: ''
    });
  };

  return (
    <div className="asesoria-personalizada">
      <SidebarUsuario 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="asesoria-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Asesoría Personalizada</h1>
            <p>Recibe orientación especializada para tus trámites y consultas</p>
          </div>
        </header>
        
        <div className="main-content">
          <div className="asesoria-container">
            <div className="info-section">
              <div className="info-card">
                <h3>¿Cómo funciona?</h3>
                <ul className="info-list">
                  <li>📝 Describe tu consulta de manera detallada</li>
                  <li>⏱️ Recibe respuesta en menos de 24 horas</li>
                  <li>👥 Serás atendido por especialistas calificados</li>
                  <li>💬 Puedes elegir el medio de comunicación preferido</li>
                </ul>
              </div>
              
              <div className="tip-card">
                <h4>💡 Tip para una mejor asesoría</h4>
                <p>
                  Incluye información específica como: tipo de trámite, documentos que posees, 
                  fechas importantes y cualquier detalle relevante para brindarte la mejor orientación.
                </p>
              </div>
            </div>

            <div className="form-section">
              <div className="form-container">
                <div className="form-header">
                  <h2>Solicitar Asesoría</h2>
                  <span className="form-subtitle">Completa el formulario para recibir atención personalizada</span>
                </div>
                
                <form onSubmit={handleSubmit} className="asesoria-form">
                  <div className="form-group">
                    <label htmlFor="tema" className="form-label">Tema de la consulta *</label>
                    <select
                      id="tema"
                      name="tema"
                      value={formData.tema}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    >
                      <option value="">Selecciona el tema de tu consulta</option>
                      <option value="licencias">Licencias de conducción</option>
                      <option value="matriculas">Matrículas y placas</option>
                      <option value="multas">Multas de tránsito</option>
                      <option value="traslados">Traslado de cuenta</option>
                      <option value="cambio-propietario">Cambio de propietario</option>
                      <option value="documentos">Documentación requerida</option>
                      <option value="otros">Otros trámites</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="mensaje" className="form-label">Mensaje *</label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleInputChange}
                      className="form-textarea"
                      placeholder="Describe detalladamente tu consulta, incluyendo cualquier información relevante que nos ayude a brindarte la mejor asesoría..."
                      rows="8"
                      required
                    />
                    <div className="char-count">
                      {formData.mensaje.length}/1000 caracteres
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="enviar-button">
                      Enviar Solicitud
                    </button>
                    <button type="button" className="limpiar-button" onClick={() => setFormData({ tema: '', mensaje: '' })}>
                      Limpiar Formulario
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Historial de asesorías (opcional) */}
          <div className="historial-section">
            <div className="historial-container">
              <div className="historial-header">
                <h3>Tus Solicitudes Recientes</h3>
                <span className="historial-subtitle">Seguimiento de tus consultas anteriores</span>
              </div>
              
              <div className="solicitudes-list">
                <div className="solicitud-item">
                  <div className="solicitud-info">
                    <span className="solicitud-tema">Licencias de conducción</span>
                    <span className="solicitud-fecha">15 Ene 2024</span>
                  </div>
                  <div className="solicitud-estado estado-pendiente">
                    En revisión
                  </div>
                </div>
                
                <div className="solicitud-item">
                  <div className="solicitud-info">
                    <span className="solicitud-tema">Multa de tránsito</span>
                    <span className="solicitud-fecha">12 Ene 2024</span>
                  </div>
                  <div className="solicitud-estado estado-respondido">
                    Respondido
                  </div>
                </div>
                
                <div className="solicitud-item">
                  <div className="solicitud-info">
                    <span className="solicitud-tema">Trámite de placas</span>
                    <span className="solicitud-fecha">10 Ene 2024</span>
                  </div>
                  <div className="solicitud-estado estado-completado">
                    Completado
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AsesoriaPersonalizada;