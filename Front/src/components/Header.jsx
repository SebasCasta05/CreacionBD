import React from 'react';
import '../css/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="nav-container">
        <div className="logo">MPETrackSystem</div>
        <nav className="nav-links">
          <a href="#inicio" className="nav-link active">INICIO</a>
          <a href="#sobre" className="nav-link">SOBRE MPE</a>
          <a href="#servicios" className="nav-link">SERVICIOS</a>
          <a href="#contacto" className="nav-link">CONTACTO</a>
          <a href="#login" className="nav-link login">LOGIN</a>
        </nav>
      </div>
      <div className="divider"></div>
    </header>
  );
}

export default Header;