import React, { useState } from 'react';
import SidebarAdmin from './SideBards/SidebarAdmin'; // Para admin
import SidebarAsesor from './SideBards/SidebarAsesor'; // Para asesor
import '../css/Consultas.css';

const Consultas = () => {
  const [activeSection, setActiveSection] = useState('consultas');
  const [filtro, setFiltro] = useState('todos');

  // Datos de ejemplo de consultas/mensajes
  const consultas = [
    {
      id: 1,
      nombre: 'Carlos Rodríguez',
      email: 'carlos@email.com',
      telefono: '3101234567',
      tipo: 'Renovación de licencia',
      mensaje: 'Necesito información sobre los requisitos para renovar mi licencia de conducción.',
      fecha: '2024-01-15',
      estado: 'nuevo',
      prioridad: 'alta'
    },
    {
      id: 2,
      nombre: 'Ana Martínez',
      email: 'ana.m@email.com',
      telefono: '3209876543',
      tipo: 'Trámite de placas',
      mensaje: 'Quiero agendar una cita para el trámite de placas de mi vehículo nuevo.',
      fecha: '2024-01-14',
      estado: 'en_proceso',
      prioridad: 'media'
    },
    {
      id: 3,
      nombre: 'Roberto Silva',
      email: 'roberto.s@email.com',
      telefono: '3155558888',
      tipo: 'Asesoría legal',
      mensaje: 'Tengo una multa de tránsito y necesito asesoría para el proceso de apelación.',
      fecha: '2024-01-13',
      estado: 'respondido',
      prioridad: 'alta'
    },
    {
      id: 4,
      nombre: 'María González',
      email: 'maria.g@email.com',
      telefono: '3184449999',
      tipo: 'Cambio de propietario',
      mensaje: 'Información sobre documentos necesarios para cambio de propietario de vehículo.',
      fecha: '2024-01-12',
      estado: 'nuevo',
      prioridad: 'baja'
    }
  ];

  const filtrarConsultas = consultas.filter(consulta => {
    if (filtro === 'todos') return true;
    if (filtro === 'nuevos') return consulta.estado === 'nuevo';
    if (filtro === 'en_proceso') return consulta.estado === 'en_proceso';
    if (filtro === 'respondidos') return consulta.estado === 'respondido';
    return true;
  });

  const getEstadoBadge = (estado) => {
    const estados = {
      'nuevo': { texto: 'Nuevo', clase: 'estado-nuevo' },
      'en_proceso': { texto: 'En Proceso', clase: 'estado-proceso' },
      'respondido': { texto: 'Respondido', clase: 'estado-respondido' }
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
    <div className="consultas">
      {/* Para Admin: usar SidebarAdmin */}
      <SidebarAdmin 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      {/* Para Asesor: usar SidebarAsesor */}
      {/* <SidebarAsesor 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      /> */}
      
      <main className="consultas-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Consultas</h1>
            <p>Lista de mensajes recibidos de los usuarios</p>
          </div>
          <div className="header-actions">
            <select 
              value={filtro} 
              onChange={(e) => setFiltro(e.target.value)}
              className="filtro-select"
            >
              <option value="todos">Todos los mensajes</option>
              <option value="nuevos">Nuevos</option>
              <option value="en_proceso">En Proceso</option>
              <option value="respondidos">Respondidos</option>
            </select>
          </div>
        </header>
        
        <div className="main-content">
          <div className="consultas-container">
            <div className="table-section">
              <div className="table-header">
                <h2>Lista de Mensajes Recibidos</h2>
                <span className="total-mensajes">
                  {filtrarConsultas.length} mensaje{filtrarConsultas.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <div className="table-container">
                <table className="consultas-table">
                  <thead>
                    <tr>
                      <th>Usuario</th>
                      <th>Contacto</th>
                      <th>Tipo</th>
                      <th>Mensaje</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      <th>Prioridad</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtrarConsultas.map(consulta => {
                      const estado = getEstadoBadge(consulta.estado);
                      const prioridad = getPrioridadBadge(consulta.prioridad);
                      
                      return (
                        <tr key={consulta.id} className={`fila-consulta ${consulta.estado === 'nuevo' ? 'fila-nueva' : ''}`}>
                          <td>
                            <div className="usuario-info">
                              <strong>{consulta.nombre}</strong>
                            </div>
                          </td>
                          <td>
                            <div className="contacto-info">
                              <div>{consulta.email}</div>
                              <div className="telefono">{consulta.telefono}</div>
                            </div>
                          </td>
                          <td>
                            <span className="tipo-tramite">{consulta.tipo}</span>
                          </td>
                          <td>
                            <div className="mensaje-preview">
                              {consulta.mensaje.length > 80 
                                ? `${consulta.mensaje.substring(0, 80)}...` 
                                : consulta.mensaje
                              }
                            </div>
                          </td>
                          <td>
                            <div className="fecha">
                              {new Date(consulta.fecha).toLocaleDateString('es-ES')}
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
                              <button className="btn-responder" title="Responder">
                                ✉️
                              </button>
                              <button className="btn-ver" title="Ver detalles">
                                👁️
                              </button>
                              <button className="btn-procesar" title="Marcar como procesado">
                                ✅
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                
                {filtrarConsultas.length === 0 && (
                  <div className="sin-mensajes">
                    <p>No hay mensajes que coincidan con el filtro seleccionado.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Consultas;