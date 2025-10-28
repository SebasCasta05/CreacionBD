import React, { useState } from 'react';
import SidebarAsesor from './SideBards/SidebarAsesor';
import '../css/ReagendarCita.css';

const ReagendarCita = () => {
  const [activeSection, setActiveSection] = useState('reagendar');
  const [formData, setFormData] = useState({
    idAgenda: '',
    fecha: '',
    hora: '08:00:00'
  });

  // Datos de ejemplo para la tabla de citas
  const [citas] = useState([
    { 
      id: 'AG001', 
      cliente: 'Carlos Rodríguez', 
      email: 'carlos@email.com',
      telefono: '3101234567',
      fecha: '2024-01-15', 
      hora: '09:00:00', 
      tipo: 'Renovación de licencia',
      estado: 'confirmada',
      prioridad: 'alta'
    },
    { 
      id: 'AG002', 
      cliente: 'Ana Martínez', 
      email: 'ana.m@email.com',
      telefono: '3209876543',
      fecha: '2024-01-16', 
      hora: '10:30:00', 
      tipo: 'Trámite de placas',
      estado: 'pendiente', 
      prioridad: 'media'
    },
    { 
      id: 'AG003', 
      cliente: 'Roberto Silva', 
      email: 'roberto.s@email.com',
      telefono: '3155558888',
      fecha: '2024-01-17', 
      hora: '14:00:00', 
      tipo: 'Asesoría legal',
      estado: 'cancelada',
      prioridad: 'alta'
    },
    { 
      id: 'AG004', 
      cliente: 'María González', 
      email: 'maria.g@email.com',
      telefono: '3184449999',
      fecha: '2024-01-18', 
      hora: '11:00:00', 
      tipo: 'Cambio de propietario',
      estado: 'confirmada',
      prioridad: 'baja'
    }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica para modificar la cita
    console.log('Datos de reagendamiento:', formData);
    alert('Cita reagendada exitosamente');
  };

  const getEstadoBadge = (estado) => {
    const estados = {
      'confirmada': { texto: 'Confirmada', clase: 'estado-confirmada' },
      'pendiente': { texto: 'Pendiente', clase: 'estado-pendiente' },
      'cancelada': { texto: 'Cancelada', clase: 'estado-cancelada' }
    };
    return estados[estado] || { texto: estado, clase: '' };
  };

  const getPrioridadBadge = (prioridad) => {
    const prioridades = {
      'alta': { texto: 'Alta', clase: 'prioridad-alta' },
      'media': { texto: 'Media', clase: 'prioridad-media' },
      'baja': { texto: 'Baja', clase: 'prioridad-baja' }
    };
    return prioridades[prioridad] || { texto: prioridad, clase: '' };
  };

  return (
    <div className="reagendar-cita">
      <SidebarAsesor 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="reagendar-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Reagendar Cita</h1>
            <p>Modifica la fecha y hora de las citas programadas</p>
          </div>
        </header>
        
        <div className="main-content">
          {/* Formulario de Reagendamiento */}
          <div className="form-section">
            <div className="form-container">
              <div className="form-header">
                <h2>Reagendar Cita Existente</h2>
                <span className="form-subtitle">Complete los datos para modificar la cita</span>
              </div>
              
              <form onSubmit={handleSubmit} className="reagendar-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="idAgenda" className="form-label">IdAgenda</label>
                    <input
                      type="text"
                      id="idAgenda"
                      name="idAgenda"
                      value={formData.idAgenda}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Ingrese el ID de la agenda (ej: AG001)"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="fecha" className="form-label">Fecha</label>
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

                  <div className="form-group">
                    <label htmlFor="hora" className="form-label">Hora</label>
                    <select
                      id="hora"
                      name="hora"
                      value={formData.hora}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    >
                      <option value="08:00:00">08:00:00</option>
                      <option value="09:00:00">09:00:00</option>
                      <option value="10:00:00">10:00:00</option>
                      <option value="11:00:00">11:00:00</option>
                      <option value="12:00:00">12:00:00</option>
                      <option value="13:00:00">13:00:00</option>
                      <option value="14:00:00">14:00:00</option>
                      <option value="15:00:00">15:00:00</option>
                      <option value="16:00:00">16:00:00</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="modificar-button">
                  Modificar Cita
                </button>
              </form>
            </div>
          </div>

          {/* Tabla de Citas Programadas */}
          <div className="table-section">
            <div className="table-container">
              <div className="table-header">
                <h2>Citas Programadas</h2>
                <span className="total-citas">
                  {citas.length} cita{citas.length !== 1 ? 's' : ''} programada{citas.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <div className="table-wrapper">
                <table className="citas-table">
                  <thead>
                    <tr>
                      <th>ID Agenda</th>
                      <th>Cliente</th>
                      <th>Contacto</th>
                      <th>Tipo de Trámite</th>
                      <th>Fecha</th>
                      <th>Hora</th>
                      <th>Estado</th>
                      <th>Prioridad</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {citas.map((cita) => {
                      const estado = getEstadoBadge(cita.estado);
                      const prioridad = getPrioridadBadge(cita.prioridad);
                      
                      return (
                        <tr key={cita.id} className="fila-cita">
                          <td>
                            <div className="id-agenda">
                              <strong>{cita.id}</strong>
                            </div>
                          </td>
                          <td>
                            <div className="cliente-info">
                              <strong>{cita.cliente}</strong>
                            </div>
                          </td>
                          <td>
                            <div className="contacto-info">
                              <div>{cita.email}</div>
                              <div className="telefono">{cita.telefono}</div>
                            </div>
                          </td>
                          <td>
                            <span className="tipo-tramite">{cita.tipo}</span>
                          </td>
                          <td>
                            <div className="fecha">
                              {new Date(cita.fecha).toLocaleDateString('es-ES')}
                            </div>
                          </td>
                          <td>
                            <div className="hora">
                              {cita.hora}
                            </div>
                          </td>
                          <td>
                            <span className={`estado-badge ${estado.clase}`}>
                              {estado.texto}
                            </span>
                          </td>
                          <td>
                            <span className={`prioridad-badge ${prioridad.clase}`}>
                              {prioridad.texto}
                            </span>
                          </td>
                          <td>
                            <div className="acciones">
                              <button 
                                className="btn-reagendar" 
                                title="Reagendar esta cita"
                                onClick={() => {
                                  setFormData({
                                    idAgenda: cita.id,
                                    fecha: cita.fecha,
                                    hora: cita.hora
                                  });
                                }}
                              >
                                🔄
                              </button>
                              <button className="btn-ver" title="Ver detalles">
                                👁️
                              </button>
                              <button className="btn-cancelar" title="Cancelar cita">
                                ❌
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReagendarCita;