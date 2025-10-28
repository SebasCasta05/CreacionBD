import React, { useState } from 'react';
import SidebarUsuario from './SideBards/SidebarUsuario';
import '../css/Vehiculos.css';

const Vehiculos = () => {
  const [activeSection, setActiveSection] = useState('vehiculos');
  const [formData, setFormData] = useState({
    placa: '',
    linea: '',
    marca: '',
    modelo: '',
    color: '',
    noMotor: '',
    noChasis: '',
    numeroSerie: '',
    numeroVin: '',
    combustible: '',
    servicio: '',
    fechaCompra: ''
  });

  const [vehiculos, setVehiculos] = useState([
    {
      id: 1,
      placa: 'ABC123',
      marca: 'Toyota',
      modelo: 'Corolla',
      color: 'Blanco',
      año: '2022'
    },
    {
      id: 2,
      placa: 'DEF456',
      marca: 'Honda',
      modelo: 'Civic',
      color: 'Negro',
      año: '2021'
    }
  ]);

  const [vehiculoEditando, setVehiculoEditando] = useState(null);

  const marcas = ['Toyota', 'Honda', 'Nissan', 'Ford', 'Chevrolet', 'Hyundai', 'Kia', 'Mazda'];
  const modelos = ['Corolla', 'Civic', 'Sentra', 'Focus', 'Spark', 'Accent', 'Rio', '3'];
  const colores = ['Blanco', 'Negro', 'Rojo', 'Azul', 'Gris', 'Plateado', 'Verde', 'Amarillo'];
  const combustibles = ['Gasolina', 'Diesel', 'Eléctrico', 'Híbrido'];
  const servicios = ['Particular', 'Público', 'Comercial', 'Oficial'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const limpiarFormulario = () => {
    setFormData({
      placa: '',
      linea: '',
      marca: '',
      modelo: '',
      color: '',
      noMotor: '',
      noChasis: '',
      numeroSerie: '',
      numeroVin: '',
      combustible: '',
      servicio: '',
      fechaCompra: ''
    });
    setVehiculoEditando(null);
  };

  const handleAgregar = () => {
    if (!formData.placa) {
      alert('La placa es obligatoria');
      return;
    }

    const nuevoVehiculo = {
      id: vehiculos.length + 1,
      ...formData
    };

    setVehiculos(prev => [...prev, nuevoVehiculo]);
    limpiarFormulario();
    alert('Vehículo agregado exitosamente');
  };

  const handleActualizar = () => {
    if (!vehiculoEditando) {
      alert('Selecciona un vehículo para actualizar');
      return;
    }

    setVehiculos(prev => 
      prev.map(veh => 
        veh.id === vehiculoEditando.id 
          ? { ...veh, ...formData }
          : veh
      )
    );
    
    limpiarFormulario();
    alert('Vehículo actualizado exitosamente');
  };

  const handleEliminar = () => {
    if (!vehiculoEditando) {
      alert('Selecciona un vehículo para eliminar');
      return;
    }

    if (window.confirm('¿Estás seguro de eliminar este vehículo?')) {
      setVehiculos(prev => prev.filter(veh => veh.id !== vehiculoEditando.id));
      limpiarFormulario();
      alert('Vehículo eliminado exitosamente');
    }
  };

  const seleccionarVehiculo = (vehiculo) => {
    setFormData({
      placa: vehiculo.placa,
      linea: vehiculo.linea || '',
      marca: vehiculo.marca,
      modelo: vehiculo.modelo,
      color: vehiculo.color,
      noMotor: vehiculo.noMotor || '',
      noChasis: vehiculo.noChasis || '',
      numeroSerie: vehiculo.numeroSerie || '',
      numeroVin: vehiculo.numeroVin || '',
      combustible: vehiculo.combustible || '',
      servicio: vehiculo.servicio || '',
      fechaCompra: vehiculo.fechaCompra || ''
    });
    setVehiculoEditando(vehiculo);
  };

  return (
    <div className="vehiculos-page">
      <SidebarUsuario 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="vehiculos-main">
        <header className="main-header">
          <div className="header-info">
            <h1>Vehículos</h1>
            <p>Gestiona tus vehículos registrados</p>
          </div>
        </header>
        
        <div className="main-content">
          <div className="vehiculos-container">
            {/* Formulario de datos del vehículo */}
            <div className="form-section">
              <h2 className="section-title">Datos del vehículo</h2>
              
              <form className="vehiculo-form">
                <div className="form-grid">
                  <div className="input-group">
                    <label htmlFor="placa" className="input-label">
                      Placa *
                    </label>
                    <input
                      type="text"
                      id="placa"
                      name="placa"
                      value={formData.placa}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Ej: ABC123"
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="linea" className="input-label">
                      Línea
                    </label>
                    <input
                      type="text"
                      id="linea"
                      name="linea"
                      value={formData.linea}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Ej: Sedán"
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="marca" className="input-label">
                      Marca
                    </label>
                    <select
                      id="marca"
                      name="marca"
                      value={formData.marca}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Selecciona marca</option>
                      {marcas.map(marca => (
                        <option key={marca} value={marca}>{marca}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="modelo" className="input-label">
                      Modelo
                    </label>
                    <select
                      id="modelo"
                      name="modelo"
                      value={formData.modelo}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Selecciona modelo</option>
                      {modelos.map(modelo => (
                        <option key={modelo} value={modelo}>{modelo}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="color" className="input-label">
                      Color
                    </label>
                    <select
                      id="color"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Selecciona color</option>
                      {colores.map(color => (
                        <option key={color} value={color}>{color}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="noMotor" className="input-label">
                      No. Motor
                    </label>
                    <input
                      type="text"
                      id="noMotor"
                      name="noMotor"
                      value={formData.noMotor}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Número de motor"
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="noChasis" className="input-label">
                      No. Chasis
                    </label>
                    <input
                      type="text"
                      id="noChasis"
                      name="noChasis"
                      value={formData.noChasis}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Número de chasis"
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="numeroSerie" className="input-label">
                      Número Serie
                    </label>
                    <input
                      type="text"
                      id="numeroSerie"
                      name="numeroSerie"
                      value={formData.numeroSerie}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Número de serie"
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="numeroVin" className="input-label">
                      Número VIN
                    </label>
                    <input
                      type="text"
                      id="numeroVin"
                      name="numeroVin"
                      value={formData.numeroVin}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Número VIN"
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="combustible" className="input-label">
                      Combustible
                    </label>
                    <select
                      id="combustible"
                      name="combustible"
                      value={formData.combustible}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Selecciona combustible</option>
                      {combustibles.map(comb => (
                        <option key={comb} value={comb}>{comb}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="servicio" className="input-label">
                      Servicio
                    </label>
                    <select
                      id="servicio"
                      name="servicio"
                      value={formData.servicio}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Selecciona servicio</option>
                      {servicios.map(serv => (
                        <option key={serv} value={serv}>{serv}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="fechaCompra" className="input-label">
                      Fecha de Compra
                    </label>
                    <input
                      type="date"
                      id="fechaCompra"
                      name="fechaCompra"
                      value={formData.fechaCompra}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Botones de acción */}
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="btn-agregar"
                    onClick={handleAgregar}
                  >
                    Agregar
                  </button>
                  <button 
                    type="button" 
                    className="btn-actualizar"
                    onClick={handleActualizar}
                  >
                    Actualizar
                  </button>
                  <button 
                    type="button" 
                    className="btn-eliminar"
                    onClick={handleEliminar}
                  >
                    Eliminar
                  </button>
                </div>
              </form>
            </div>

            {/* Tabla de vehículos registrados */}
            <div className="table-section">
              <h2 className="section-title">Vehículos Registrados</h2>
              
              <div className="table-container">
                <table className="vehiculos-table">
                  <thead>
                    <tr>
                      <th>Placa</th>
                      <th>Marca</th>
                      <th>Modelo</th>
                      <th>Color</th>
                      <th>Año</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehiculos.map(vehiculo => (
                      <tr 
                        key={vehiculo.id}
                        className={vehiculoEditando?.id === vehiculo.id ? 'selected' : ''}
                      >
                        <td>{vehiculo.placa}</td>
                        <td>{vehiculo.marca}</td>
                        <td>{vehiculo.modelo}</td>
                        <td>{vehiculo.color}</td>
                        <td>{vehiculo.año}</td>
                        <td>
                          <button 
                            className="btn-seleccionar"
                            onClick={() => seleccionarVehiculo(vehiculo)}
                          >
                            Seleccionar
                          </button>
                        </td>
                      </tr>
                    ))}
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

export default Vehiculos;