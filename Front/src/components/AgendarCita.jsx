import React, { useState } from 'react';
import SidebarUsuario from './SideBards/SidebarUsuario';
import '../css/AgendarCita.css';

const AgendarCita = () => {
  const [activeSection, setActiveSection] = useState('agendar');
  const [formData, setFormData] = useState({
    idUsuario: '',
    idAgenda: '',
    fecha: '',
    hora: '08:00',
    tipoTramite: '',
    vehiculo: ''
  });

  const [vehiculos, setVehiculos] = useState([]);
  const [nuevoVehiculo, setNuevoVehiculo] = useState('');

  const tiposTramite = [
    'Renovación de licencia',
    'Trámite de placas',
    'Cambio de propietario',
    'Verificación vehicular',
    'Papeleta de infracción',
    'Otro trámite'
  ];

  const horasDisponibles = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const agregarVehiculo = () => {
    if (nuevoVehiculo.trim()) {
      setVehiculos(prev => [...prev, nuevoVehiculo.trim()]);
      setNuevoVehiculo('');
    }
  };

  const eliminarVehiculo = (index) => {
    setVehiculos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Datos del formulario:', { ...formData, vehiculos });
    // Aquí iría la lógica para enviar los datos
  };

  return (
    <div className="agendar-cita">
      <SidebarUsuario 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="cita-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Agendar Cita</h1>
            <p>Programa tu cita para trámites de tránsito</p>
          </div>
        </header>
        
        <div className="main-content">
          <div className="form-container">
            <form onSubmit={handleSubmit} className="cita-form">
              {/* IDs */}
              <div className="form-row">
                <div className="input-group half">
                  <label htmlFor="idUsuario" className="input-label">
                    ID Usuario
                  </label>
                  <input
                    type="text"
                    id="idUsuario"
                    name="idUsuario"
                    value={formData.idUsuario}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Ingresa tu ID"
                    required
                  />
                </div>

                <div className="input-group half">
                  <label htmlFor="idAgenda" className="input-label">
                    ID Agenda
                  </label>
                  <input
                    type="text"
                    id="idAgenda"
                    name="idAgenda"
                    value={formData.idAgenda}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="ID de agenda"
                    required
                  />
                </div>
              </div>

              {/* Fecha y Hora */}
              <div className="form-row">
                <div className="input-group half">
                  <label htmlFor="fecha" className="input-label">
                    Fecha
                  </label>
                  <input
                    type="date"
                    id="fecha"
                    name="fecha"
                    value={formData.fecha}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="input-group half">
                  <label htmlFor="hora" className="input-label">
                    Hora
                  </label>
                  <select
                    id="hora"
                    name="hora"
                    value={formData.hora}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    {horasDisponibles.map(hora => (
                      <option key={hora} value={hora}>{hora}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tipo de Trámite */}
              <div className="input-group">
                <label htmlFor="tipoTramite" className="input-label">
                  Tipo de Trámite
                </label>
                <select
                  id="tipoTramite"
                  name="tipoTramite"
                  value={formData.tipoTramite}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                >
                  <option value="">Selecciona un trámite</option>
                  {tiposTramite.map(tramite => (
                    <option key={tramite} value={tramite}>{tramite}</option>
                  ))}
                </select>
              </div>

              {/* Vehículos */}
              <div className="input-group">
                <label className="input-label">
                  Vehículos
                </label>
                <div className="vehiculos-section">
                  <div className="vehiculo-input-group">
                    <input
                      type="text"
                      value={nuevoVehiculo}
                      onChange={(e) => setNuevoVehiculo(e.target.value)}
                      className="form-input"
                      placeholder="Ej: Toyota Corolla 2020"
                    />
                    <button 
                      type="button" 
                      className="add-btn"
                      onClick={agregarVehiculo}
                    >
                      +
                    </button>
                  </div>
                  
                  {/* Lista de vehículos agregados */}
                  <div className="vehiculos-list">
                    {vehiculos.map((vehiculo, index) => (
                      <div key={index} className="vehiculo-item">
                        <span>{vehiculo}</span>
                        <button 
                          type="button"
                          className="delete-btn"
                          onClick={() => eliminarVehiculo(index)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Botón de enviar */}
              <button type="submit" className="submit-btn">
                Agendar Cita
              </button>
            </form>

            {/* Tabla lateral derecha */}
            <div className="table-container">
              <h3>Citas Programadas</h3>
              <table className="citas-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Trámite</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>15/10/2024</td>
                    <td>10:00</td>
                    <td>Renovación licencia</td>
                    <td className="status-confirmed">Confirmada</td>
                  </tr>
                  <tr>
                    <td>18/10/2024</td>
                    <td>14:30</td>
                    <td>Trámite de placas</td>
                    <td className="status-pending">Pendiente</td>
                  </tr>
                  <tr>
                    <td>22/10/2024</td>
                    <td>09:00</td>
                    <td>Cambio propietario</td>
                    <td className="status-cancelled">Cancelada</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AgendarCita;