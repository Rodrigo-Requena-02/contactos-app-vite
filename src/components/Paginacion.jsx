const Paginacion = ({ itemsPorPagina, totalItems, cambiarPagina, paginaActual }) => {
  const numerosDePagina = [];

  // Calcular cuántas páginas se necesitan
  for (let i = 1; i <= Math.ceil(totalItems / itemsPorPagina); i++) {
    numerosDePagina.push(i);
  }

  // Si solo hay una página, no se muestra la navegación
  if (numerosDePagina.length <= 1) return null;

  return (
    <nav aria-label="Navegación de paginación" className="mt-3">
      <ul className="pagination justify-content-center">
        {numerosDePagina.map(numero => (
          <li key={numero} className={`page-item ${paginaActual === numero ? 'active' : ''}`}>
            <button 
              onClick={() => cambiarPagina(numero)} 
              className="page-link"
            >
              {numero}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Paginacion;