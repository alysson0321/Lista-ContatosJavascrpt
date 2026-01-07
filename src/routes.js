const express = require('express');
const router = express.Router();
const ContatosController = require('./controllers/ContatosController');
const path = require('path');

// Rota para mostrar o HTML (View)
router.get('/', (req, res) => {
    
    const caminhoDoArquivo = path.join(__dirname, '..', 'public', 'index.html');
    
    res.sendFile(caminhoDoArquivo);
});

router.post('/novocontato', ContatosController.store);
router.get('/contatos', ContatosController.index);

module.exports = router;