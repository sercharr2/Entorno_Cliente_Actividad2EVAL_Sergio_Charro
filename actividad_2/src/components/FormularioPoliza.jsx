import { useState, useContext } from 'react';
import { ValidationContext } from '../context/ValidationContext';

const FormularioPoliza = ({ polizaParaEditar, alFinalizar }) => {
  const { idPoliza, matricula } = useContext(ValidationContext);
  
  const [formData, setFormData] = useState(polizaParaEditar || {
    id_poliza: '', 
    vigencia: 1, 
    matricula: '', 
    edad_coche: 0, 
    edad_tomador: 18,
    cilindrada: 1000,
    cilindros: 4,
    peso: 1000,
    transmision: 'Manual', 
    comb_electrico: 'Combustión', 
    siniestro: 0
  });

  const validar = () => {
    if (!idPoliza.test(formData.id_poliza)) return "ID no válido (IDXXXXX)";
    if (!matricula.test(formData.matricula)) return "Matrícula no válida (0000BBB)";
    if (formData.vigencia < 1 || formData.vigencia > 21) return "Vigencia debe ser 1-21 meses";
    if (formData.edad_coche < 0 || formData.edad_coche > 10) return "Coche debe tener 0-10 años";
    if (formData.edad_tomador < 18 || formData.edad_tomador > 90) return "Edad tomador 18-90 años";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validar();
    if (error) return alert(error);

    const metodo = polizaParaEditar ? 'PUT' : 'POST';
    const res = await fetch('http://localhost:5000/polizas', {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      alert("Operación realizada");
      alFinalizar(); 
    }
  };

  return (
    <form onSubmit={handleSubmit} className="formulario-poliza">
      <h3>{polizaParaEditar ? "Editar Póliza" : "Nueva Póliza"}</h3>
      
      <div className="form-group">
        <label>ID Póliza</label>
        <input 
          value={formData.id_poliza} 
          disabled={!!polizaParaEditar}
          onChange={e => setFormData({...formData, id_poliza: e.target.value})} 
        />
      </div>
     
      <div className="form-group">
        <label>Matrícula</label>
        <input
          value={formData.matricula}
          disabled={!!polizaParaEditar}
          onChange={e => setFormData({...formData, matricula: e.target.value})}
        />
      </div>

      <div className="form-group">
        <label>Vigencia (meses)</label>
        <input
          type='number'
          value={formData.vigencia}
          onChange={e => setFormData({...formData, vigencia: parseInt(e.target.value)})}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Edad Coche</label>
          <input
            type='number'
            value={formData.edad_coche}
            onChange={e => setFormData({...formData, edad_coche: parseInt(e.target.value)})}
          />
        </div>
        <div className="form-group">
          <label>Edad Tomador</label>
          <input
            type='number'
            value={formData.edad_tomador}
            onChange={e => setFormData({...formData, edad_tomador: parseInt(e.target.value)})}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Cilindrada (cc)</label>
          <input
            type='number'
            value={formData.cilindrada}
            onChange={e => setFormData({...formData, cilindrada: parseInt(e.target.value)})}
          />
        </div>
        <div className="form-group">
          <label>Cilindros</label>
          <input
            type='number'
            value={formData.cilindros}
            onChange={e => setFormData({...formData, cilindros: parseInt(e.target.value)})}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Peso (kg)</label>
        <input
          type='number'
          value={formData.peso}
          onChange={e => setFormData({...formData, peso: parseInt(e.target.value)})}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Transmisión</label>
          <select 
            value={formData.transmision}
            onChange={e => setFormData({...formData, transmision: e.target.value})}
          >
            <option value="Manual">Manual</option>
            <option value="Automático">Automático</option>
          </select>
        </div>

        <div className="form-group">
          <label>Motor</label>
          <select 
            value={formData.comb_electrico}
            onChange={e => setFormData({...formData, comb_electrico: e.target.value})}
          >
            <option value="Combustión">Combustión</option>
            <option value="Eléctrico">Eléctrico</option>
          </select>
        </div>

        <div className="form-group">
          <label>Siniestros</label>
          <select 
            value={formData.siniestro}
            onChange={e => setFormData({...formData, siniestro: Number(e.target.value)})}
          >
            <option value={0}>Sin siniestros</option>
            <option value={1}>Con siniestros</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn-submit">
        {polizaParaEditar ? "Actualizar" : "Guardar Póliza"}
      </button>
    </form>
  );
};

export default FormularioPoliza;