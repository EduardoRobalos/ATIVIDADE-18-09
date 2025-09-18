const path = require('path');
const express = require('express');
const app = express();
const connection = require('./models/db');
const util = require('util');
const query = util.promisify(connection.query).bind(connection);

app.use(express.json());

app.use(express.static(path.join(__dirname, 'src')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/produtos', async (req, res) => {
    try{
        const results = await query ('SELECT * FROM produtos');
        res.json(results);
    } catch (err){
        res.status(500).json({ error: err.message });
    }
});

app.post('/produtos', async (req, res) =>{
    const {nome, categoria, preco, estoque} = req.body;
    try{
        const results = await query('INSERT INTO produtos (nome, categoria, preco, estoque) VALUES (?, ?, ?, ?)', [nome, categoria, preco, estoque]);
        res.status(201).json({ id: results.insertId});
    } catch (err) {
        console.error('Erro no MySQL:', err);
        res.status(500).json({ error: err.message});
    }
});

app.put('/produtos/:id', async (req, res) => {
    const {id} = req.params;
    const {nome, categoria, preco, estoque} = req.body;
    try{
        const results = await query('UPDATE produtos SET nome = ?, categoria = ?, preco = ?, estoque = ? WHERE id = ?', [nome, categoria, preco, estoque, id]);
        res.json({message: 'Dados atualizados com sucesso'});
    } catch (err) {
        console.error('Erro no MySQL:', err);
        res.status(500).json({ error: err.message});
    }
});

app.delete('/produtos/:id', async (req, res) => {
    const {id} = req.params;
    try{
        const results = await query('DELETE FROM produtos WHERE id = ?', [id]);
        res.json({ message: 'Registro deletado com sucesso'});
    } catch (err) {
        console.error('Erro no MySQL:', err);
        res.status(500).json({ error: err.message});
    }
})

app.listen(8080, () => {
    console.log(`Servidor rodando em http://localhost:8080`);
});