import React from 'react';
import Header from './Header';
import '../css/inicio.css';

const Inicio = () => {
  return (
    <div>
      {/* Header fuera del contenedor limitado */}
      <Header />
      
      {/* Contenido principal dentro del contenedor */}
      <div className="mpe-track-system">
        <section className="hero-section">
          <h1 className="hero-title">Tu trámite, nuestra misión</h1>
          <p className="hero-description">
            Te acompañamos en cada paso de tus trámites de tránsito, brindándote atención personalizada y soluciones a tu medida. Confía en expertos que facilitan tu camino.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Inicio;