import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import FormularioNumeros from './components/FormularioNumeros';
import ListaNumeros from './components/ListaNumeros';
import Paginacion from './components/Paginacion';

function App() {
  // Cargar de LocalStorage o usar un arreglo vacío
  const estadoInicial = JSON.parse(localStorage.getItem('numeros')) || [];
  
  const [numeros, setNumeros] = useState(estadoInicial);
  const [numeroEnEdicion, setNumerosEnEdicion] = useState(null); 
  
  // Estados para configuración de orden y paginación
  const [configOrden, setConfigOrden] = useState({ clave: 'fecha', direccion: 'desc' });
  const [paginaActual, setPaginaActual] = useState(1);
  const itemsPorPagina = 5;

  // Guardar en LocalStorage cada vez que la lista de numeros cambie
  useEffect(() => {
    localStorage.setItem('numeros', JSON.stringify(numeros));
  }, [numeros]);

  // Función para agregar o actualizar un numero
  const guardarNumero = (numero) => {
    if (numeroEnEdicion) {
      const numerosActualizados = numeros.map((item) => 
        item.id === numeroEnEdicion.id ? { ...numero, id: numeroEnEdicion.id } : item
      );
      setNumeros(numerosActualizados);
      setNumerosEnEdicion(null);
    } else {
      setNumeros([...numeros, { ...numero, id: uuidv4() }]);
    }
  };

  // Función para eliminar un numero
  const eliminarNumero = (id) => {
    const nuevosNumeros = numeros.filter((item) => item.id !== id);
    setNumeros(nuevosNumeros);
    
    if ((nuevosNumeros.length) % itemsPorPagina === 0 && paginaActual > 1) {
        setPaginaActual((prev) => prev - 1);
    }
  };

  // Función para preparar la edición
  const iniciarEdicion = (item) => {
    setNumerosEnEdicion(item);
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };

  // Lógica de Ordenamiento
  const numerosOrdenados = [...numeros].sort((a, b) => {
    let valorA = a[configOrden.clave];
    let valorB = b[configOrden.clave];

    if (configOrden.clave === 'numero') {
      valorA = parseFloat(valorA);
      valorB = parseFloat(valorB);
    }

    if (valorA < valorB) {
      return configOrden.direccion === 'asc' ? -1 : 1;
    }
    if (valorA > valorB) {
      return configOrden.direccion === 'asc' ? 1 : -1;
    }
    return 0;
  });

  // Calcular índices
  const indiceUltimoItem = paginaActual * itemsPorPagina;
  const indicePrimerItem = indiceUltimoItem - itemsPorPagina;
  const itemsActuales = numerosOrdenados.slice(indicePrimerItem, indiceUltimoItem);

  const cambiarPagina = (numeroPagina) => setPaginaActual(numeroPagina);

  const manejarCambioOrden = (e) => {
    const [clave, direccion] = e.target.value.split('-');
    setConfigOrden({ clave, direccion });
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Directorio de Contactos</h1>

      <div className="row"> 
        
        {/* Sección del Formulario */}
        <div className="col-md-4 mb-4">
          <FormularioNumeros 
            guardarNumero={guardarNumero} 
            numeroEnEdicion={numeroEnEdicion} 
            cancelarEdicion={() => setNumerosEnEdicion(null)}
          />
        </div>
        
        {/* Sección de la Lista */}
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Listado</h3>
            <select className="form-select w-auto" onChange={manejarCambioOrden}>
              <option value="fecha-desc">Fecha (Más reciente)</option>
              <option value="nombre-asc">Nombre (A-Z)</option>
            </select>
          </div>

          <ListaNumeros 
            numeros={itemsActuales} 
            eliminarNumero={eliminarNumero} 
            iniciarEdicion={iniciarEdicion} 
          />

          <Paginacion 
            itemsPorPagina={itemsPorPagina} 
            totalItems={numeros.length} 
            cambiarPagina={cambiarPagina}
            paginaActual={paginaActual}
          />
        </div>
      </div>
    </div>
  );
}

export default App;