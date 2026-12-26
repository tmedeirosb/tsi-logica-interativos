/*
  logica.js: a parte de LÓGICA da página "A lista em movimento".

  Este arquivo não mexe na tela. Ele imita os métodos append, insert, remove
  e pop da lista do Python.

  O JavaScript já tem métodos parecidos, mas aqui eles são escritos com laços,
  para você ver o trabalho que acontece por trás: abrir espaço no meio da
  lista ou fechar um buraco obriga os outros itens a andar uma casa.

  Toda função devolve um resultado com:
    lista       a lista depois da operação
    novo        a posição do item que entrou, ou -1
    saiu        a posição (na lista antiga) do item que saiu, ou -1
    devolvido   o que o método devolve, ou null
    erro        a mensagem de erro do Python, ou ""
*/

function criarResultado(lista, novo, saiu, devolvido) {
  return { lista, novo, saiu, devolvido, erro: "" };
}

// Quando há erro, a lista fica como estava.
function criarErro(lista, mensagem) {
  return { lista, novo: -1, saiu: -1, devolvido: null, erro: mensagem };
}


/* ==================================================================
   INCLUIR
   ================================================================== */

// lista.append(x): inclui no fim. Ninguém precisa andar.
function append(lista, x) {
  const nova = [...lista, x];
  return criarResultado(nova, nova.length - 1, -1, null);
}

// lista.insert(i, x): inclui na posição i. Dali em diante, todos andam uma casa.
function insert(lista, i, x) {
  // Posição negativa conta a partir do fim: -1 é a posição do último item.
  if (i < 0) i = i + lista.length;
  // O insert nunca dá erro de posição: fora da lista, ele usa a ponta mais próxima.
  if (i < 0) i = 0;
  if (i > lista.length) i = lista.length;

  const nova = [];
  for (let posicao = 0; posicao < i; posicao++) {
    nova.push(lista[posicao]);          // os que ficam no lugar
  }
  nova.push(x);                         // o novo
  for (let posicao = i; posicao < lista.length; posicao++) {
    nova.push(lista[posicao]);          // os que andam uma casa para a direita
  }
  return criarResultado(nova, i, -1, null);
}


/* ==================================================================
   RETIRAR
   ================================================================== */

// lista.remove(x): procura o valor e retira a primeira ocorrência.
function remove(lista, x) {
  for (let posicao = 0; posicao < lista.length; posicao++) {
    if (lista[posicao] === x) {
      return criarResultado(semAPosicao(lista, posicao), -1, posicao, null);
    }
  }
  return criarErro(lista, "ValueError: list.remove(x): x not in list");
}

// lista.pop(i): retira o item da posição i e devolve esse item.
function pop(lista, i) {
  if (lista.length === 0) return criarErro(lista, "IndexError: pop from empty list");

  if (i < 0) i = i + lista.length;
  if (i < 0 || i >= lista.length) return criarErro(lista, "IndexError: pop index out of range");

  return criarResultado(semAPosicao(lista, i), -1, i, lista[i]);
}

// Copia a lista, menos o item de uma posição. Quem vinha depois dele anda
// uma casa para a esquerda.
function semAPosicao(lista, retirada) {
  const nova = [];
  for (let posicao = 0; posicao < lista.length; posicao++) {
    if (posicao !== retirada) nova.push(lista[posicao]);
  }
  return nova;
}


/* ==================================================================
   ESCREVER
   ================================================================== */

// Escreve a lista como o Python mostra: ['café', 'suco'].
function escreverLista(lista) {
  return "[" + lista.map(item => `'${item}'`).join(", ") + "]";
}
