import { useState } from 'react';

const Estadisticas = () => {
  const [filtros, setFiltros] = useState({ transmision: '', comb_electrico: '' });
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  const consultarStats = async () => {
    setError('');
    try {
      const query = new URLSearchParams(filtros).toString();
      const res = await fetch(`http://localhost:5000/estadisticas?${query}`);
      if (!res.ok) throw new Error('Respuesta no válida');
      const data = await res.json();
      setResultado(data);
    } catch (e) {
      setError('No se pudieron obtener las estadísticas.');
      setResultado(null);
    }
  };

  return (
    <div className="estadisticas-container">
      <h2>Estadísticas</h2>

      <select
        value={filtros.transmision}
        onChange={e => setFiltros({ ...filtros, transmision: e.target.value })}
      >
        <option value="">Todas las transmisiones</option>
        <option value="Manual">Manual</option>
        <option value="Automática">Automática</option>
      </select>

      <button onClick={consultarStats}>Calcular</button>

      {error && <div className="error-message">{error}</div>}

      {resultado ? (
        <div className="stats-box">
          <h3>Resumen</h3>
          <div className="stats-grid">
            <div className="stat-item primary">
              <div className="stat-label">Total pólizas</div>
              <div className="stat-value">{resultado.total_polizas ?? '-'}</div>
            </div>

            <div className="stat-item danger">
              <div className="stat-label">Siniestros (%)</div>
              <div className="stat-value">
                {resultado.porcentaje_siniestros ?? '-'}
              </div>
            </div>

            <div className="stat-item warning">
              <div className="stat-label">Media Edad Coche</div>
              <div className="stat-value">
                {resultado.media_edad_coche ?? '-'} <span className="stat-unit">años</span>
              </div>
            </div>

            <div className="stat-item success">
              <div className="stat-label">Media Edad Tomador</div>
              <div className="stat-value">
                {resultado.media_edad_tomador ?? '-'} <span className="stat-unit">años</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>Sin resultados — pulsa "Calcular" para obtener estadísticas.</p>
        </div>
      )}
    </div>
  );
};

export default Estadisticas;