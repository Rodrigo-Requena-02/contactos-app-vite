import { useState, useEffect } from 'react';
import { FaSave, FaTimes } from 'react-icons/fa';

const FormularioNumeros = ({ guardarNumero, numeroEnEdicion, cancelarEdicion }) => {
  
  const estadoInicialFormulario = {
    nombre: '',
    telefono: '',
    correo: '',
  };

  const [datosFormulario, setDatosFormulario] = useState(estadoInicialFormulario);
  const [error, setError] = useState('');

  useEffect(() => {
    if (numeroEnEdicion) {
      setDatosFormulario(numeroEnEdicion);
    } else {
      setDatosFormulario(estadoInicialFormulario);
    }
  }, [numeroEnEdicion]);


  const manejarCambio = (e) => {
    const { name, value } = e.target;

    if (name === 'telefono') {
      if (value === '' || /^[0-9\b]+$/.test(value)) {
        setDatosFormulario({ ...datosFormulario, [name]: value });
      }
      return;
    }

    setDatosFormulario({ ...datosFormulario, [name]: value });
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    
    if (!datosFormulario.nombre.trim() || !datosFormulario.telefono) {
      setError('El nombre y el teléfono son obligatorios.');
      return;
    }
    
    guardarNumero(datosFormulario);
    setDatosFormulario(estadoInicialFormulario); 
    setError(''); 
  };

  return (
    <div className="card card-custom mb-4">
      <div className="card-header card-header-custom">
        {numeroEnEdicion ? 'Editar Contacto' : 'Nuevo Contacto'}
      </div>
      <div className="card-body p-4">
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={manejarEnvio}>
          <div className="mb-3">
            <label className="form-label fw-bold">Nombre *</label>
            <input
              type="text"
              name="nombre"
              className="form-control"
              value={datosFormulario.nombre}
              onChange={manejarCambio}
              placeholder="Ej: Pedro Ferreteria"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Teléfono *</label>
            <input
              type="tel" 
              name="telefono"
              className="form-control"
              value={datosFormulario.telefono} 
              onChange={manejarCambio}
              placeholder="912345678" 
              maxLength={12}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Correo</label>
            <input
              type="email"
              name="correo"
              className="form-control"
              value={datosFormulario.correo}
              onChange={manejarCambio}
              placeholder="Ej: ferreteriapedro@gmail.com"
            />
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-custom-primary py-2 rounded-3 shadow-sm">
              <FaSave className="me-2" /> 
              {numeroEnEdicion ? 'Actualizar' : 'Agregar'}
            </button>
            
            {numeroEnEdicion && (
              <button type="button" className="btn btn-custom-secondary py-2 rounded-3 shadow-sm" onClick={cancelarEdicion}>
                <FaTimes className="me-2" /> Cancelar Edición
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormularioNumeros;