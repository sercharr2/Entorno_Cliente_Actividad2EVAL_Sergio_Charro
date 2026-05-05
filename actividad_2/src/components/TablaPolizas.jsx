import { useEffect, useState } from 'react';

const TablaPolizas = ({ onEdit }) => {
  const [polizas, setPolizas] = useState([]);
  const [detalle, setDetalle] = useState(null);

  const [paginaActual, setPaginaActual] = useState(1);
  const polizasPorPagina = 15;

  const ultimoIndice = paginaActual * polizasPorPagina;
  const primerIndice = ultimoIndice - polizasPorPagina;
  const polizasVisibles = polizas.slice(primerIndice, ultimoIndice);

  const totalPaginas = Math.ceil(polizas.length / polizasPorPagina);

  const cargarPolizas = async () => {
    const res = await fetch('http://localhost:5000/polizas');
    const data = await res.json();
    setPolizas(data);
  };

  useEffect(() => { cargarPolizas(); }, []);

  const verMas = async (id) => {
    const res = await fetch(`http://localhost:5000/polizas/${id}`);
    const data = await res.json();
    setDetalle(data); 
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar?")) {
      await fetch(`http://localhost:5000/polizas/${id}`, { method: 'DELETE' });
      cargarPolizas();
    }
  };

  return (
    <div className="tabla-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Matrícula</th><th>Vigencia</th><th>Siniestro</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {polizasVisibles.map(p => (
            <tr key={p.id_poliza}>
              <td>{p.id_poliza}</td>
              <td>{p.matricula}</td>
              <td>{p.vigencia} meses</td>
              <td>{p.siniestro === 1 ? 'Si' : 'No'}</td>
              <td>
                <button onClick={() => onEdit(p)}>Editar</button>
                <button onClick={() => eliminar(p.id_poliza)}>Eliminar</button>
                <button onClick={() => verMas(p.id_poliza)}>Ver Más</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="paginacion" style={{ marginTop: '20px', textAlign: 'center' }}>
        <button 
          onClick={() => setPaginaActual(prev => prev - 1)} 
          disabled={paginaActual === 1}
        >
          Anterior
        </button>

        <span style={{ margin: '0 15px' }}>
          Página <strong>{paginaActual}</strong> de {totalPaginas}
        </span>

        <button 
          onClick={() => setPaginaActual(prev => prev + 1)} 
          disabled={paginaActual === totalPaginas}
        >
          Siguiente
        </button>
      </div>

      {detalle && (
        <div className="modal-overlay" onClick={() => setDetalle(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Detalles de la Póliza</h2>
              <button className="btn-close-x" onClick={() => setDetalle(null)}>&times;</button>
            </div>
            
            <div className="modal-body">
              <div className="info-row"><strong>ID:</strong> {detalle.id_poliza}</div>
              <div className="info-row"><strong>Matrícula:</strong> {detalle.matricula}</div>
              <hr />
              <div className="info-grid">
                <p><strong>Vigencia:</strong> {detalle.vigencia} meses</p>
                <p><strong>Edad Coche:</strong> {detalle.edad_coche} años</p>
                <p><strong>Edad Tomador:</strong> {detalle.edad_tomador} años</p>
                <p><strong>Cilindrada:</strong> {detalle.cilindrada} cc</p>
                <p><strong>Cilindros:</strong> {detalle.cilindros}</p>
                <p><strong>Transmisión:</strong> {detalle.transmision}</p>
                <p><strong>Motor:</strong> {detalle.comb_electrico}</p>
                <p><strong>Peso:</strong> {detalle.peso} kg</p>
              </div>
              <p className="siniestro-tag">
                <strong>Estado:</strong> {detalle.siniestro === 1 ? "Tiene Siniestros" : "No Tiene Siniestros"}
              </p>
            </div>

            <div className="modal-footer">
              <button className="btn-cerrar" onClick={() => setDetalle(null)}>Cerrar ventana</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TablaPolizas;