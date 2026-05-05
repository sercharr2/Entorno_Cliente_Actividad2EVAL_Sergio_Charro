import { useState, useEffect } from 'react';
import TablaPolizas from './components/TablaPolizas';
import FormularioPoliza from './components/FormularioPoliza';
import Estadisticas from './components/Estadisticas';
import './App.css'; 
function App() {

  const [vista, setVista] = useState('tabla');
  const [polizas, setPolizas] = useState([]);
  const [polizaAEditar, setPolizaAEditar] = useState(null);
  const [cargando, setCargando] = useState(false);


  const cargarDatos = async () => {
    setCargando(true);
    try {
      const res = await fetch('http://localhost:5000/polizas');
      const data = await res.json();
      setPolizas(data);
    } catch (error) {
      alert("Error conectando con el servidor backend");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);


  const irAAlta = () => {
    setPolizaAEditar(null); 
    setVista('formulario');
  };

  const irAEditar = (poliza) => {
    setPolizaAEditar(poliza);
    setVista('formulario');
  };

  const finalizarAccionForm = () => {
    cargarDatos(); 
    setVista('tabla'); 
  };

  
  return (
    <div className="app-container">
      <header>
        <h1>Seguros Avilés</h1>
        <nav className="menu">
          <button 
            className={vista === 'tabla' ? 'active' : ''} 
            onClick={() => setVista('tabla')}
          >
            Ver Pólizas
          </button>
          <button 
            className={vista === 'formulario' && !polizaAEditar ? 'active' : ''} 
            onClick={irAAlta}
          >
            Nueva Póliza
          </button>
          <button 
            className={vista === 'stats' ? 'active' : ''} 
            onClick={() => setVista('stats')}
          >
            Estadísticas
          </button>
        </nav>
      </header>

      <main className="content">
        {cargando && <div className="loader">Actualizando datos...</div>}

        {vista === 'tabla' && (
          <TablaPolizas 
            datos={polizas} 
            onEdit={irAEditar} 
            onRefresh={cargarDatos} 
          />
        )}

        {vista === 'formulario' && (
          <FormularioPoliza 
            polizaParaEditar={polizaAEditar} 
            alFinalizar={finalizarAccionForm} 
          />
        )}

        {vista === 'stats' && (
          <Estadisticas />
        )}
      </main>

    </div>
  );
}

export default App;