const mongoose = require('mongoose');

const pessoaSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true,
        unique: true,
        trim: true
    }
});

module.exports = mongoose.model('Pessoa', pessoaSchema);