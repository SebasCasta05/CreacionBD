import React from 'react';
import Header from './Header';
import '../css/Servicios.css';

const Servicios = () => {
  const servicios = [
    {
      id: 1,
      nombre: 'Matrícula/Registro Vehicular',
      descripcion: 'Gestión completa del proceso de matrícula y registro de vehículos nuevos y usados.',
      icono: '📋'
    },
    {
      id: 2,
      nombre: 'Traspaso de Propiedad',
      descripcion: 'Asesoría especializada en transferencia de vehículos entre propietarios.',
      icono: '🔄'
    },
    {
      id: 3,
      nombre: 'Duplicado de Licencia',
      descripcion: 'Obtención de duplicados de licencia de conducción por pérdida o deterioro.',
      icono: '🎫'
    },
    {
      id: 4,
      nombre: 'Renovación de Licencia',
      descripcion: 'Proceso completo para la renovación de licencias de conducción.',
      icono: '⏱️'
    },
    {
      id: 5,
      nombre: 'Cambio de Placas',
      descripcion: 'Gestión para el cambio y asignación de nuevas placas vehiculares.',
      icono: '🔢'
    },
    {
      id: 6,
      nombre: 'Papeleta de Infracciones',
      descripcion: 'Asesoría en el pago y resolución de multas de tránsito.',
      icono: '🚨'
    },
    {
      id: 7,
      nombre: 'Verificación Vehicular',
      descripcion: 'Coordinación de procesos de verificación técnica y mecánica.',
      icono: '🔍'
    },
    {
      id: 8,
      nombre: 'Asesoría Legal',
      descripcion: 'Consultoría especializada en normativa de tránsito y procedimientos.',
      icono: '⚖️'
    }
  ];

  return (
    <div className="servicios">
      {/* Header con navegación */}
      <Header />
      
      {/* Contenido principal */}
      <div className="servicios-content">
        <div className="container">
          {/* Título principal */}
          <section className="hero-section">
            <h1 className="main-title">SERVICIOS</h1>
            <p className="main-description">
              En Asesorías y Trámites MPE, nos especializamos en brindarle acompañamiento personalizado 
              para la gestión eficiente de trámites vehiculares ante las autoridades de tránsito. Nuestro 
              equipo de expertos está comprometido en facilitar procesos como cambios de matrícula, 
              traspasos, duplicado de licencias, entre otros, garantizando rapidez y confianza en cada servicio.
            </p>
          </section>

          {/* Sección de servicios */}
          <section className="services-section">
            <h2 className="section-title">Descubre nuestros servicios</h2>
            
            <div className="services-grid">
              {servicios.map(servicio => (
                <div key={servicio.id} className="service-card">
                  <div className="service-header">
                    <div className="service-icon">{servicio.icono}</div>
                    <h3 className="service-name">{servicio.nombre}</h3>
                  </div>
                  <p className="service-description">{servicio.descripcion}</p>
                  <div className="service-actions">
                    <button className="agendar-btn">
                      Agendar
                    </button>
                    <button className="info-btn">
                      Más Info
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          
        </div>
      </div>
    </div>
  );
};

export default Servicios;