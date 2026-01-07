const express = require('express');
const path = require('path');
const routes = require('./src/routes');

const app = express();
const port = process.env.PORT || 3000;

// --- Middlewares Globais ---
app.use(express.urlencoded({ extended: true })); // Ler formulários
app.use(express.json()); // Ler JSON (bom já deixar pronto)
app.use(express.static('public')); // Arquivos estáticos

// --- Usando as Rotas ---
app.use(routes);

// --- Iniciando o Servidor ---
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});