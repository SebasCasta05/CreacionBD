import React, { useState } from 'react';
import SidebarAdmin from './SideBards/SidebarAdmin';
import '../css/AdminUsuarios.css';

const AdminUsuarios = () => {
  const [activeSection, setActiveSection] = useState('usuarios');
  const [activeTab, setActiveTab] = useState('actualizar');
  const [formData, setFormData] = useState({
    tipoUsuario: '2',
    celular: '',
    tipoDocumento: 'C.C',
    email: '',
    contraseña: ''
  });

  // Datos de ejemplo de usuarios
  const [usuarios] = useState([
    {
      id: 1,
      nombre: 'Carlos Rodríguez',
      tipoUsuario: '2',
      tipoDocumento: 'C.C',
      documento: '12345678',
      email: 'carlos@email.com',
      celular: '3101234567',
      estado: 'activo',
      fechaRegistro: '2024-01-10'
    },
    {
      id: 2,
      nombre: 'Ana Martínez',
      tipoUsuario: '1',
      tipoDocumento: 'C.C',
      documento: '87654321',
      email: 'ana.m@email.com',
      celular: '3209876543',
      estado: 'activo',
      fechaRegistro: '2024-01-12'
    },
    {
      id: 3,
      nombre: 'Roberto Silva',
      tipoUsuario: '2',
      tipoDocumento: 'T.I',
      documento: '98765432',
      email: 'roberto.s@email.com',
      celular: '3155558888',
      estado: 'inactivo',
      fechaRegistro: '2024-01-08'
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
    // Lógica para actualizar/eliminar usuario según la pestaña activa
    if (activeTab === 'actualizar') {
      console.log('Actualizar usuario:', formData);
      alert('Usuario actualizado correctamente');
    } else if (activeTab === 'eliminar') {
      console.log('Eliminar usuario:', formData);
      alert('Usuario eliminado correctamente');
    }
    
    // Limpiar formulario
    setFormData({
      tipoUsuario: '2',
      celular: '',
      tipoDocumento: 'C.C',
      email: '',
      contraseña: ''
    });
  };

  const getTipoUsuarioTexto = (tipo) => {
    const tipos = {
      '1': 'Administrador',
      '2': 'Usuario Regular',
      '3': 'Asesor'
    };
    return tipos[tipo] || 'Desconocido';
  };

  const getEstadoBadge = (estado) => {
    const estados = {
      'activo': { texto: 'Activo', clase: 'estado-activo' },
      'inactivo': { texto: 'Inactivo', clase: 'estado-inactivo' },
      'pendiente': { texto: 'Pendiente', clase: 'estado-pendiente' }
    };
    return estados[estado] || { texto: estado, clase: '' };
  };

  return (
    <div className="admin-usuarios">
      <SidebarAdmin 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="admin-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Gestión de Usuarios</h1>
            <p>Administra los usuarios del sistema MPETrackSystem</p>
          </div>
          <div className="header-stats">
            <div className="stat-card">
              <span className="stat-number">{usuarios.length}</span>
              <span className="stat-label">Usuarios Totales</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{usuarios.filter(u => u.estado === 'activo').length}</span>
              <span className="stat-label">Usuarios Activos</span>
            </div>
          </div>
        </header>
        
        <div className="main-content">
          <div className="admin-container">
            {/* Panel de Gestión */}
            <div className="gestion-panel">
              <div className="panel-header">
                <h2>Gestión de Usuario</h2>
                <div className="tab-buttons">
                  <button 
                    className={`tab-button ${activeTab === 'actualizar' ? 'active' : ''}`}
                    onClick={() => setActiveTab('actualizar')}
                  >
                    Actualizar
                  </button>
                  <button 
                    className={`tab-button ${activeTab === 'eliminar' ? 'active' : ''}`}
                    onClick={() => setActiveTab('eliminar')}
                  >
                    Eliminar
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="gestion-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Tipo de usuario | Número de celular
                    </label>
                    <div className="input-group">
                      <select
                        name="tipoUsuario"
                        value={formData.tipoUsuario}
                        onChange={handleInputChange}
                        className="form-input"
                        required
                      >
                        <option value="1">Administrador</option>
                        <option value="2">Usuario Regular</option>
                        <option value="3">Asesor</option>
                      </select>
                      <span className="input-separator">|</span>
                      <input
                        type="tel"
                        name="celular"
                        value={formData.celular}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Número de celular"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Tipo de documento | Email
                    </label>
                    <div className="input-group">
                      <select
                        name="tipoDocumento"
                        value={formData.tipoDocumento}
                        onChange={handleInputChange}
                        className="form-input"
                        required
                      >
                        <option value="C.C">C.C</option>
                        <option value="T.I">T.I</option>
                        <option value="C.E">C.E</option>
                        <option value="PASAPORTE">Pasaporte</option>
                      </select>
                      <span className="input-separator">|</span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Correo electrónico"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contraseña" className="form-label">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      id="contraseña"
                      name="contraseña"
                      value={formData.contraseña}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Ingrese la contraseña"
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className={`action-button ${
                    activeTab === 'eliminar' ? 'delete-button' : 'update-button'
                  }`}
                >
                  {activeTab === 'actualizar' ? 'Actualizar Usuario' : 'Eliminar Usuario'}
                </button>
              </form>
            </div>

            {/* Lista de Usuarios */}
            <div className="usuarios-list">
              <div className="list-header">
                <h2>Usuarios Registrados</h2>
                <span className="total-usuarios">
                  {usuarios.length} usuario{usuarios.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <div className="table-container">
                <table className="usuarios-table">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Tipo Usuario</th>
                      <th>Documento</th>
                      <th>Email</th>
                      <th>Celular</th>
                      <th>Estado</th>
                      <th>Fecha Registro</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usuarios.map((usuario) => {
                      const estado = getEstadoBadge(usuario.estado);
                      return (
                        <tr key={usuario.id} className="fila-usuario">
                          <td>
                            <div className="usuario-info">
                              <strong>{usuario.nombre}</strong>
                            </div>
                          </td>
                          <td>
                            <span className="tipo-usuario">
                              {getTipoUsuarioTexto(usuario.tipoUsuario)}
                            </span>
                          </td>
                          <td>
                            <div className="documento-info">
                              <span className="tipo-doc">{usuario.tipoDocumento}</span>
                              <span className="numero-doc">{usuario.documento}</span>
                            </div>
                          </td>
                          <td>
                            <div className="email-info">
                              {usuario.email}
                            </div>
                          </td>
                          <td>
                            <div className="celular-info">
                              {usuario.celular}
                            </div>
                          </td>
                          <td>
                            <span className={`estado-badge ${estado.clase}`}>
                              {estado.texto}
                            </span>
                          </td>
                          <td>
                            <div className="fecha">
                              {new Date(usuario.fechaRegistro).toLocaleDateString('es-ES')}
                            </div>
                          </td>
                          <td>
                            <div className="acciones">
                              <button 
                                className="btn-editar"
                                title="Editar usuario"
                                onClick={() => {
                                  setFormData({
                                    tipoUsuario: usuario.tipoUsuario,
                                    celular: usuario.celular,
                                    tipoDocumento: usuario.tipoDocumento,
                                    email: usuario.email,
                                    contraseña: ''
                                  });
                                  setActiveTab('actualizar');
                                }}
                              >
                                ✏️
                              </button>
                              <button 
                                className="btn-eliminar"
                                title="Eliminar usuario"
                                onClick={() => {
                                  setFormData({
                                    tipoUsuario: usuario.tipoUsuario,
                                    celular: usuario.celular,
                                    tipoDocumento: usuario.tipoDocumento,
                                    email: usuario.email,
                                    contraseña: ''
                                  });
                                  setActiveTab('eliminar');
                                }}
                              >
                                🗑️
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

export default AdminUsuarios;