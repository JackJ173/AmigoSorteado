// lista de amigos
const amigos = [];

/** Atualiza os nomes atuais */
function renderLista() {
  const ul = document.getElementById('listaAmigos');
  ul.innerHTML = '';
  amigos.forEach((nome) => {
    const li = document.createElement('li');
    li.textContent = nome;
    ul.appendChild(li);
  });
}

/** Limpa o resultado do sorteio */
function limparResultado() {
  const ulResultado = document.getElementById('resultado');
  ulResultado.innerHTML = '';
}

/** Adiciona um nome digitado, e atualiza a lista */
function adicionarAmigo() {
  const input = document.getElementById('amigo');
  const nome = (input.value || '').trim();

  // Validação de entrada vazia
  if (!nome) {
    alert('Por favor, insira um nome válido.');
    input.focus();
    return;
  }

  amigos.push(nome);
  input.value = '';
  input.focus();

  renderLista();
  limparResultado();
}

/** Realiza o sorteio aleatório e exibe o resultado na tela */
function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Adicione pelo menos um nome antes de sortear.');
    return;
  }

  const indiceSorteado = Math.floor(Math.random() * amigos.length);
  const sorteado = amigos[indiceSorteado];

  const ulResultado = document.getElementById('resultado');
  ulResultado.innerHTML = ''; // mostra apenas o último resultado
  const li = document.createElement('li');
  li.textContent = `Amigo secreto: ${sorteado}`;
  ulResultado.appendChild(li);
}

// pressionar Enter no input adiciona o nome
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('amigo');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') adicionarAmigo();
    });
  }
});
