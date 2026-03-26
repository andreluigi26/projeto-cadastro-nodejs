# 📋 Cadastro de Pessoas - CRUD com Node.js e MongoDB

Um projeto de cadastro completo com operações CRUD (Create, Read, Update, Delete) desenvolvido com Express, MongoDB e Mongoose.

## ✨ Funcionalidades

- ✅ Cadastrar novas pessoas
- ✅ Listar todas as pessoas
- ✅ Editar nome da pessoa
- ✅ Deletar pessoas
- ✅ Validação de nomes duplicados (case-insensitive)
- ✅ Tratamento de erros em todas as rotas
- ✅ CORS habilitado para requisições do frontend
- ✅ Interface web com HTML e JavaScript

## 🛠️ Tecnologias

- **Backend**: Node.js, Express.js
- **Database**: MongoDB com Mongoose
- **Frontend**: HTML5, CSS, JavaScript
- **Security**: CORS, dotenv para variáveis de ambiente

## 📦 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/seu-repo.git
cd seu-repo/meu-backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o arquivo `.env` com suas credenciais do MongoDB:
```
MONGODB_URI=mongodb+srv://seu-usuario:sua-senha@seu-cluster/seu-banco
PORT=3000
```

## 🚀 Como usar

1. Inicie o servidor:
```bash
node index.js
```

2. O servidor rodará na porta `3000`

3. Acesse o frontend em `http://localhost:5500` (usando Live Server)

## 📡 Endpoints da API

### GET /pessoas
Lista todas as pessoas cadastradas

**Resposta:**
```json
[
  {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "nome": "João Silva"
  }
]
```

### POST /pessoas
Cria uma nova pessoa

**Body:**
```json
{
  "nome": "Maria Santos"
}
```

**Resposta (201):**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
  "nome": "Maria Santos"
}
```

### PUT /pessoas/:id
Edita o nome de uma pessoa

**Body:**
```json
{
  "nome": "Maria Pedro"
}
```

**Resposta:**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
  "nome": "Maria Pedro"
}
```

### DELETE /pessoas/:id
Deleta uma pessoa

**Resposta (200):**
```json
{
  "message": "Pessoa removida com sucesso!"
}
```

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com:

```
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/banco
PORT=3000
```

**Nota:** O arquivo `.env` não é versionado no Git por questões de segurança.

## 📂 Estrutura do Projeto

```
meu-backend/
├── index.js           # Backend principal com rotas
├── index.html         # Frontend HTML
├── script.js          # JavaScript do frontend
├── .env               # Variáveis de ambiente (não versionado)
├── .gitignore         # Arquivos ignorados no Git
├── package.json       # Dependências do projeto
├── package-lock.json  # Lock de versões
└── README.md          # Este arquivo
```

## 🔒 Segurança

- Credenciais do MongoDB protegidas em `.env`
- CORS configurado para aceitar requisições
- Validação de entrada em todas as rotas
- Tratamento de erros implementado

## 📝 Exemplo de Uso

1. **Criar pessoa:**
```javascript
const nome = "João Silva";
await fetch('http://localhost:3000/pessoas', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome })
});
```

2. **Listar todas:**
```javascript
const pessoas = await fetch('http://localhost:3000/pessoas');
console.log(await pessoas.json());
```

3. **Editar:**
```javascript
await fetch('http://localhost:3000/pessoas/ID', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome: "Novo Nome" })
});
```

4. **Deletar:**
```javascript
await fetch('http://localhost:3000/pessoas/ID', {
  method: 'DELETE'
});
```

## 🐛 Troubleshooting

**Erro de conexão ao MongoDB:**
- Verifique se a URL do `.env` está correta
- Verifique se o cluster MongoDB está ativo

**CORS Error:**
- Certifique-se de que o servidor está rodando na porta 3000
- Verifique se o frontend está acessando de `localhost:5500`

**Porta já em uso:**
```bash
# Mudar a porta no .env
PORT=3001
```

## 📄 Licença

MIT

## 👨‍💻 Autor

André Luigi / [Email](https://www.linkedin.com/in/andreluigidicarlo/)

