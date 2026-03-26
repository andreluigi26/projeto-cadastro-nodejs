const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();

app.use(cors());
app.use(express.json());

// Rota de exemplo
app.get('/', (req, res) => {
    res.send('Olá, mundo!');
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado ao MongoDB!'))
    .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// Schema para Pessoa
const pessoaSchema = new mongoose.Schema({
    nome: { type: String, required: true, unique: true }
});

const Pessoa = mongoose.model('Pessoa', pessoaSchema);

// Rotas
app.post('/pessoas', async (req, res) => {
    try {
        const { nome } = req.body;
        if (!nome) {
            return res.status(400).json({ error: 'O campo "nome" é obrigatório.' });
        }
        
        // Validar case-insensitive
        const pessoaExistente = await Pessoa.findOne({ nome: { $regex: `^${nome}$`, $options: 'i' } });
        if (pessoaExistente) {
            return res.status(400).json({ error: 'Já existe uma pessoa com esse nome.' });
        }
        
        const pessoa = await Pessoa.create({ nome });
        res.status(201).json(pessoa);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Já existe uma pessoa com esse nome.' });
        }
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
});

app.get('/pessoas', async (req, res) => {
    try {
        const pessoas = await Pessoa.find();
        res.json(pessoas);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar pessoas' });
    }
});

app.delete('/pessoas/:id', async (req, res) => {
    try {
        const pessoa = await Pessoa.findByIdAndDelete(req.params.id);
        
        if (!pessoa) {
            return res.status(404).json({ error: 'Pessoa não encontrada!' });
        }
        res.status(200).json({ message: 'Pessoa removida com sucesso!' });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao deletar pessoa' });
    }
});

app.put('/pessoas/:id', async (req, res) => {
    try {
        const { nome } = req.body;

        if (!nome) {
            return res.status(400).json({ error: 'O campo "nome" é obrigatório.' });
        }

        // Verificar se o nome já existe em outro documento (case-insensitive)
        const pessoaExistente = await Pessoa.findOne({ 
            nome: { $regex: `^${nome}$`, $options: 'i' },
            _id: { $ne: req.params.id } 
        });
        
        if (pessoaExistente) {
            return res.status(400).json({ error: 'Já existe uma pessoa com esse nome.' });
        }

        const pessoa = await Pessoa.findByIdAndUpdate(req.params.id, { nome }, { new: true });
        
        if (!pessoa) {
            return res.status(404).json({ error: 'Pessoa não encontrada!' });
        }
        res.json(pessoa);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao atualizar pessoa' });
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
