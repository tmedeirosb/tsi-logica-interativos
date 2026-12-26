/*
  logica.js: a parte de LÓGICA da página "Listas desalinhadas ou dicionário?".

  Este arquivo não mexe na tela. Ele guarda o cardápio de dois jeitos e faz a
  mesma mudança nos dois.

  A ideia principal: em duas listas paralelas, só a POSIÇÃO liga o nome ao
  preço. Se você mexe em uma lista e esquece a outra, a ligação se perde. No
  dicionário, a chave e o valor andam sempre juntos.
*/


/* ==================================================================
   O CARDÁPIO DOS DOIS JEITOS
   ================================================================== */

// Os preços certos. Servem só para a página conferir as respostas.
const PRECOS_CERTOS = { "suco": 6, "café": 3.5, "coxinha": 7.5, "pão de queijo": 4, "bolo": 5 };

function criarCardapio() {
  return {
    // Jeito 1: duas listas. O nome da posição 0 tem o preço da posição 0.
    nomes: ["suco", "café", "coxinha", "pão de queijo"],
    precos: [6, 3.5, 7.5, 4],
    // Jeito 2: o Map do JavaScript funciona como o dicionário do Python.
    dicionario: new Map([["suco", 6], ["café", 3.5], ["coxinha", 7.5], ["pão de queijo", 4]])
  };
}


/* ==================================================================
   AS MUDANÇAS

   Nas listas, cada mudança comete o mesmo descuido: mexe em nomes e esquece
   precos. É um erro comum, e o Python não avisa.

     titulo                  o texto do botão
     pode                    a mudança ainda faz sentido?
     codigoListas            o comando em Python, nas listas
     codigoDicionario        o comando em Python, no dicionário
     fazer                   muda o cardápio c
     explica                 o que aconteceu
   ================================================================== */

const MUDANCAS = [
  {
    titulo: "Pôr em ordem alfabética",
    pode: c => c.nomes.join() !== ordenar(c.nomes).join(),
    codigoListas: "nomes.sort()",
    codigoDicionario: "precos = dict(sorted(precos.items()))",
    fazer: c => {
      c.nomes = ordenar(c.nomes);
      // Cada par (nome, preço) muda de lugar inteiro.
      const chaves = ordenar(Array.from(c.dicionario.keys()));
      c.dicionario = new Map(chaves.map(chave => [chave, c.dicionario.get(chave)]));
    },
    explica: "Nas listas, os nomes mudaram de posição e os preços ficaram parados. No dicionário, cada preço foi junto com a sua chave: o sorted põe os pares em ordem, e o dict monta o dicionário de novo com eles."
  },
  {
    titulo: "Retirar o café",
    pode: c => c.nomes.includes("café"),
    codigoListas: 'nomes.remove("café")',
    codigoDicionario: 'del precos["café"]',
    fazer: c => {
      c.nomes = c.nomes.filter(nome => nome !== "café");
      c.dicionario.delete("café");
    },
    explica: "Nas listas, o nome saiu, mas o preço dele ficou: há um preço a mais. No dicionário, o par saiu inteiro."
  },
  {
    titulo: "Incluir o bolo",
    pode: c => !c.nomes.includes("bolo"),
    codigoListas: 'nomes.insert(0, "bolo")',
    codigoDicionario: 'precos["bolo"] = 5.00',
    fazer: c => {
      c.nomes = ["bolo", ...c.nomes];
      c.dicionario.set("bolo", 5);   // inclui o par (chave, valor) no fim
    },
    explica: "Nas listas, o bolo entrou no começo: todos os nomes andaram uma casa, e os preços não. No dicionário, a chave nova vai para o fim e já leva o seu preço: não dá para incluir a chave e esquecer o valor."
  }
];

// Ordena pelas regras do português ("pão" vem depois de "coxinha").
function ordenar(nomes) {
  return [...nomes].sort((a, b) => a.localeCompare(b, "pt-BR"));
}


/* ==================================================================
   AS PERGUNTAS
   ================================================================== */

// precos[nomes.index(item)]: acha a posição do nome e usa a mesma posição na
// lista de preços. Devolve undefined se não houver preço nessa posição.
function consultarListas(cardapio, item) {
  const posicao = cardapio.nomes.indexOf(item);
  return cardapio.precos[posicao];
}

// precos[item]: a chave leva direto ao valor.
function consultarDicionario(cardapio, item) {
  return cardapio.dicionario.get(item);
}

function precoEstaCerto(item, preco) {
  return preco === PRECOS_CERTOS[item];
}

// Quantos nomes das listas estão com o preço errado?
function contarErros(cardapio) {
  let erros = 0;
  for (const nome of cardapio.nomes) {
    if (!precoEstaCerto(nome, consultarListas(cardapio, nome))) erros = erros + 1;
  }
  return erros;
}

function escreverPreco(preco) {
  if (preco === undefined) return "não existe";
  return "R$ " + preco.toFixed(2).replace(".", ",");
}
