const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'polizas.json');

app.use(cors());
app.use(express.json());

const leerPolizas = () => {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
};

const escribirPolizas = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

app.get('/polizas', (req, res) => {
    const polizas = leerPolizas();
    res.json(polizas);
});

app.get('/polizas/:id_poliza', (req, res) => {
    const polizas = leerPolizas();
    const poliza = polizas.find(p => p.id_poliza === req.params.id_poliza);
    poliza ? res.json(poliza) : res.status(404).send("Póliza no encontrada");
});

app.post('/polizas', (req, res) => {
    const polizas = leerPolizas();
    const nuevaPoliza = req.body;
    
    if (polizas.some(p => p.id_poliza === nuevaPoliza.id_poliza)) {
        return res.status(400).json({ error: "El ID de póliza ya existe" });
    }

    polizas.push(nuevaPoliza);
    escribirPolizas(polizas);
    res.status(201).json(nuevaPoliza);
});

app.delete('/polizas/:id_poliza', (req, res) => {
    let polizas = leerPolizas();
    const inicialLength = polizas.length;
    polizas = polizas.filter(p => p.id_poliza !== req.params.id_poliza);

    if (polizas.length === inicialLength) {
        return res.status(404).send("No se encontró la póliza para eliminar");
    }

    escribirPolizas(polizas);
    res.json({ message: "Póliza eliminada con éxito" });
});

app.put('/polizas', (req, res) => {
    let polizas = leerPolizas();
    const editada = req.body;
    const index = polizas.findIndex(p => p.id_poliza === editada.id_poliza);

    if (index !== -1) {
        polizas[index] = { 
            ...editada, 
            id_poliza: polizas[index].id_poliza, 
            matricula: polizas[index].matricula 
        };
        escribirPolizas(polizas);
        res.json(polizas[index]);
    } else {
        res.status(404).send("Póliza no encontrada");
    }
});

app.get('/estadisticas', (req, res) => {
    const { transmision, comb_electrico } = req.query;
    let filtrados = leerPolizas();

    if (transmision) filtrados = filtrados.filter(p => p.transmision === transmision);
    if (comb_electrico) filtrados = filtrados.filter(p => p.comb_electrico === comb_electrico);

    const total = filtrados.length;
    if (total === 0) return res.json({ total: 0 });

    const conSiniestro = filtrados.filter(p => p.siniestro === 1).length;
    const porcentajeSiniestros = ((conSiniestro / total) * 100).toFixed(2);

    const mediaEdadCoche = (filtrados.reduce((acc, p) => acc + p.edad_coche, 0) / total).toFixed(2);
    const mediaEdadTomador = (filtrados.reduce((acc, p) => acc + p.edad_tomador, 0) / total).toFixed(2);

    res.json({
        total_polizas: total,
        porcentaje_siniestros: `${porcentajeSiniestros}%`,
        porcentaje_sin_siniestro: `${(100 - porcentajeSiniestros).toFixed(2)}%`,
        media_edad_coche: mediaEdadCoche,
        media_edad_tomador: mediaEdadTomador
    });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));