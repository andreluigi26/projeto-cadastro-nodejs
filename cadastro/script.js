const API = 'http://localhost:3000/pessoas';

async function carregarPessoas(nome) {
    const res = await fetch(API);
    const pessoas = await res.json();
    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    pessoas.forEach(p => {
        lista.innerHTML += `
        <div class="card">
            ${p.nome}
            <div class="acoes">
                <button onclick="editar('${p._id}')">✏️</button>
                <button onclick="deletar('${p._id}')">❌</button>
            </div>
        </div>`;
    });
}

async function cadastrar() {
    const nome = document.getElementById('nome').value;
    const res = await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome })
    });

    if (!res.ok) {
        const msg = await res.text();
        alert(`Erro: ${msg}`);
        return;
    }

    document.getElementById('nome').value = '';
    carregarPessoas();
}

async function deletar(id) {
    const res = await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });
    
    if (!res.ok) {
        const erro = await res.json();
        alert(`Erro ao deletar: ${erro.error}`);
        return;
    }
    
    carregarPessoas();
}

carregarPessoas();


async function editar(id) {
    const novoNome = prompt('Editar nome:');
    if (!novoNome) {
        alert('O nome não pode ser vazio!');
        return;
    }
    const res = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome: novoNome })
    });

    if (!res.ok) {
        const msg = await res.text();
        alert(`Erro: ${msg}`);
        return;
    }

    carregarPessoas();
}