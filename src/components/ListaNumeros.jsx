import { FaEdit, FaTrash } from 'react-icons/fa';

const ListaNumeros = ({ numeros, eliminarNumero, iniciarEdicion }) => {
  
  if (numeros.length === 0) {
    return <div className="alert alert-light text-center mt-3 shadow-sm">No hay contactos registrados aún.</div>;
  }

  return (
    <div className="card card-custom p-0"> 
      <div className="table-responsive">
        <table className="table table-custom mb-0 align-middle"> 
          <thead>
            <tr>
              <th className="ps-4">Nombre</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th className="text-end pe-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {numeros.map((item) => (
              <tr key={item.id}>
                <td className="ps-4 fw-bold text-dark">{item.nombre}</td>
                <td className="text-muted">{item.correo}</td>
                <td className="fw-bold text-primary">
                    {item.telefono} 
                </td>
                <td className="text-end pe-4">
                  <button 
                    className="btn btn-link text-warning p-0 me-3" 
                    onClick={() => iniciarEdicion(item)}
                    title="Editar"
                  >
                    <FaEdit size={18} />
                  </button>
                  <button 
                    className="btn btn-link text-danger p-0" 
                    onClick={() => eliminarNumero(item.id)}
                    title="Eliminar"
                  >
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListaNumeros;