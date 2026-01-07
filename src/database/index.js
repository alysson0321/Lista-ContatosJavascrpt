const { Pool } = require('pg');

const dbConfig = process.env.DATABASE_URL 
    ? { 
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false 
        }
    } 
    : {
        // Configuração local
        user: 'postgres',
        host: 'localhost',
        database: 'contatos',
        password: 'gokussjgod',
        port: 5432,
    };

const pool = new Pool(dbConfig);

module.exports = pool;