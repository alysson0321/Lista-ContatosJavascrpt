const pool = require('../database/index');

const ContatosController = {
    // Adicionar um novo contato
    async store (req, res) {
        const { nome, telefone } = req.body;
        try {
            const query = 'INSERT INTO contatos (nome, telefone) VALUES ($1, $2) RETURNING *';
            const values = [nome, telefone];
            await pool.query(query, values);
            res.redirect('/');
        } catch (error) {
            console.error('Erro ao adicionar contato:', error);
            res.status(500).json({ error: 'Erro ao adicionar contato' });
        };
    },
    // Listar todos os contatos
    async index (req, res) {
        try {
            const result = await pool.query('SELECT * FROM contatos ORDER BY id ASC');
            
            return res.json(result.rows);
        } catch (error) {
            console.error('Erro ao buscar contatos:', error);
            res.status(500).json({ error: 'Erro ao buscar contatos' });
        }
}
};

module.exports = ContatosController;