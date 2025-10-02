async function cadastrar() {
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    
    try {
    const response = await fetch('http://localhost:3000/register', { //await é um comando que o faz o codigo esperar a resposta do servidor antes de continuar lendo o codigo//
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, email, senha })
    });
    
    const data = await response.json();
    document.getElementById('msg').innerText = data.message || data.error;
    } catch (err) {
    document.getElementById('msg').innerText = 'Erro no cadastro';
    
    }
} 