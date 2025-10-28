import React from 'react';
import Header from './Header';
import '../css/SobreMpe.css';

const SobreMpe = () => {
  return (
    <div className="sobre-mpe">
      {/* Header con navegación */}
      <Header />
      
      {/* Contenido principal */}
      <div className="sobre-content">
        <div className="container">
          {/* Título principal */}
          <section className="hero-section">
            <h1 className="main-title">SOBRE NOSOTROS</h1>
            <p className="main-description">
              Asesorías y Trámites MPE es una empresa dedicada a brindar soluciones eficientes 
              y personalizadas para la gestión de trámites vehiculares en el departamento del Meta.
            </p>
          </section>

          {/* Misión y Visión */}
          <div className="mission-vision-grid">
            {/* Misión */}
            <section className="card mission-card">
              <div className="card-icon">🎯</div>
              <h2 className="card-title">Misión</h2>
              <p className="card-text">
                Ofrecer un servicio de asesoría de alta calidad, respaldado por un equipo comprometido 
                con la satisfacción de nuestros clientes, para facilitar los trámites vehiculares de 
                manera rápida y eficiente ante las autoridades de tránsito en el Meta.
              </p>
            </section>

            {/* Visión */}
            <section className="card vision-card">
              <div className="card-icon">🚀</div>
              <h2 className="card-title">Visión</h2>
              <p className="card-text">
                Ser reconocidos como la empresa líder en la región del Meta en el manejo de trámites 
                vehiculares, destacándonos por la excelencia en el servicio y nuestra capacidad de 
                adaptación a las necesidades de nuestros clientes.
              </p>
            </section>
          </div>

          {/* Valores adicionales */}
          <section className="values-section">
            <h2 className="values-title">Nuestros Valores</h2>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">✓</div>
                <h3>Compromiso</h3>
                <p>Total dedicación a la satisfacción de nuestros clientes</p>
              </div>
              <div className="value-item">
                <div className="value-icon">⚡</div>
                <h3>Eficiencia</h3>
                <p>Procesos ágiles y resultados en el menor tiempo posible</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🛡️</div>
                <h3>Confianza</h3>
                <p>Transparencia y seguridad en todos nuestros servicios</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🌟</div>
                <h3>Calidad</h3>
                <p>Excelencia en cada trámite y asesoría que brindamos</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SobreMpe;