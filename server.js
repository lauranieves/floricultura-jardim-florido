const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Floricultura Jardim Florido');
});

app.get('/sobre', (req, res) => {
    res.send('Entregas e cuidados com plantas');
});

app.get('/flores', (req, res) => {
    res.json([
        {
            especie: 'Rosa',
            tipoVaso: 'Cerâmica',
            preco: 45
        },
        {
            especie: 'Orquídea',
            tipoVaso: 'Plástico',
            preco: 80
        },
        {
            especie: 'Girassol',
            tipoVaso: 'Cerâmica',
            preco: 120
        }
    ]);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});