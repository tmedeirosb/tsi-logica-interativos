/*
  logica.js: a parte de LÓGICA da página "Coloque o atendimento em ordem".

  Este arquivo não mexe na tela. Ele responde a duas perguntas:
    1. O que acontece quando o atendente executa estes passos, nesta ordem?
       -> função executar
    2. Os números que a pessoa digitou formam uma ordem? Há algum repetido?
       -> função procurarErros

  A ideia principal: o computador faz só o que está escrito, na ordem em que
  está escrito. Se um passo usa uma informação que ainda não existe, ele trava.
*/


/* ==================================================================
   OS PASSOS DO ATENDIMENTO

   Cada passo tem:
     texto     o que aparece na lista
     precisa   as informações que já devem existir antes dele
     produz    a informação que passa a existir depois dele
     fala      o que acontece quando o passo dá certo
   ================================================================== */

const PASSOS = {
  cumprimentar: {
    texto: "Cumprimentar o cliente",
    precisa: [],
    produz: "saudação",
    fala: "Atendente: “Olá! Boas-vindas à cantina.”"
  },
  mostrarCardapio: {
    texto: "Mostrar o cardápio",
    precisa: [],
    produz: "cardápio",
    fala: "Atendente: “Hoje temos café a R$ 3,50 e coxinha a R$ 7,50.”"
  },
  perguntarItem: {
    texto: "Perguntar o item",
    precisa: ["cardápio"],
    produz: "item",
    fala: "Cliente: “Quero coxinha.” O item é coxinha."
  },
  perguntarQuantidade: {
    texto: "Perguntar a quantidade",
    precisa: ["cardápio"],
    produz: "quantidade",
    fala: "Cliente: “Duas unidades.” A quantidade é 2."
  },
  calcularTotal: {
    texto: "Calcular o total (preço × quantidade)",
    precisa: ["item", "quantidade"],
    produz: "total",
    fala: "O atendente calcula 7,50 × 2. O total é 15,00."
  },
  mostrarTotal: {
    texto: "Mostrar o total",
    precisa: ["total"],
    produz: "total na tela",
    fala: "Atendente: “O total é R$ 15,00.”"
  },
  receberPagamento: {
    texto: "Receber o pagamento",
    precisa: ["total"],
    produz: "pagamento",
    fala: "O cliente entrega R$ 15,00."
  },
  despedir: {
    texto: "Despedir-se do cliente",
    precisa: [],
    produz: "despedida",
    fala: "Atendente: “Obrigado e volte sempre!” O cliente vai embora."
  }
};

// O que dá errado quando falta cada informação.
const FALTAS = {
  "cardápio":   "O cliente não sabe o que a cantina vende e não consegue responder.",
  "item":       "O preço de qual item? Ninguém perguntou ainda.",
  "quantidade": "Vezes quanto? A quantidade ainda não foi perguntada.",
  "total":      "Que total? Ele ainda não foi calculado."
};


/* ==================================================================
   EXECUTAR O ALGORITMO

   Recebe a ordem, como ["cumprimentar", "mostrarCardapio", ...].
   Devolve:
     acontecimentos   as frases do que aconteceu, uma por passo executado
     parouEm          a posição do passo que travou, ou -1 se nenhum travou
     problema         a explicação do que travou
     avisos           passos que funcionaram, mas na hora errada
   ================================================================== */

function executar(ordem) {
  const informacoes = [];      // tudo o que o atendente já sabe
  const acontecimentos = [];

  for (let posicao = 0; posicao < ordem.length; posicao++) {
    const passo = PASSOS[ordem[posicao]];
    const problema = procurarProblema(passo, informacoes);

    if (problema !== "") {
      // O programa para aqui. Os passos seguintes nem são executados.
      return { acontecimentos, parouEm: posicao, problema, avisos: [] };
    }

    acontecimentos.push(passo.fala);
    informacoes.push(passo.produz);
  }

  return { acontecimentos, parouEm: -1, problema: "", avisos: procurarAvisos(ordem) };
}

// Devolve a explicação do problema, ou "" se o passo pode ser executado.
function procurarProblema(passo, informacoes) {
  if (informacoes.includes("despedida")) {
    return "O cliente já foi embora. Não há mais ninguém para atender.";
  }
  for (const informacao of passo.precisa) {
    if (!informacoes.includes(informacao)) return FALTAS[informacao];
  }
  return "";
}

// O algoritmo chegou ao fim, mas o atendimento foi bom? Um programa pode
// terminar sem travar e, mesmo assim, fazer a coisa errada.
function procurarAvisos(ordem) {
  const avisos = [];
  if (ordem[0] !== "cumprimentar") {
    avisos.push("O cumprimento veio no meio da conversa, e não no começo.");
  }
  if (ordem.indexOf("receberPagamento") < ordem.indexOf("mostrarTotal")) {
    avisos.push("O cliente pagou antes de ver o total.");
  }
  return avisos;
}


/* ==================================================================
   OS NÚMEROS QUE A PESSOA DIGITA

   Os números ficam guardados pelo nome do passo, do jeito que foram
   digitados. O texto vazio quer dizer "ainda sem número":
     { cumprimentar: "1", mostrarCardapio: "2", perguntarItem: "", ... }
   ================================================================== */

// Quantos passos existem. É também o maior número permitido.
const TOTAL_DE_PASSOS = Object.keys(PASSOS).length;

// Procura números repetidos ou fora do intervalo. Devolve uma explicação para
// cada passo com erro, como { mostrarTotal: "O número 3 está repetido..." }.
// Se não houver erro, devolve um objeto vazio.
function procurarErros(numeros) {
  const erros = {};
  for (const nome in numeros) {
    const numero = numeros[nome];
    if (numero === "") continue;       // passo ainda sem número não é erro

    const valor = Number(numero);      // vira NaN se não for um número
    if (!(valor >= 1 && valor <= TOTAL_DE_PASSOS)) {
      erros[nome] = `Use um número de 1 a ${TOTAL_DE_PASSOS}.`;
      continue;
    }

    const outro = procurarRepetido(nome, numeros);
    if (outro !== "") {
      erros[nome] = `Número repetido: o ${numero} também está em “${PASSOS[outro].texto}”.`;
    }
  }
  return erros;
}

// Devolve o nome de outro passo com o mesmo número, ou "" se não houver.
function procurarRepetido(nome, numeros) {
  for (const outro in numeros) {
    if (outro !== nome && numeros[outro] === numeros[nome]) return outro;
  }
  return "";
}

// Devolve os números que ainda não foram usados, como [2, 5].
function procurarLivres(numeros) {
  const usados = Object.values(numeros);
  const livres = [];
  for (let numero = 1; numero <= TOTAL_DE_PASSOS; numero++) {
    if (!usados.includes(String(numero))) livres.push(numero);
  }
  return livres;
}


/* ==================================================================
   DOS NÚMEROS PARA A ORDEM, E DA ORDEM PARA OS NÚMEROS
   ================================================================== */

// Põe os nomes dos passos em ordem crescente de número.
// Só faz sentido quando todos os números, de 1 ao último, foram usados.
function ordenarPelosNumeros(numeros) {
  return Object.keys(numeros).sort((a, b) => numeros[a] - numeros[b]);
}

// Numera os passos pelo lugar de cada um na lista: o primeiro recebe "1".
function numerarPelaOrdem(ordem) {
  const numeros = {};
  ordem.forEach((nome, posicao) => {
    numeros[nome] = String(posicao + 1);
  });
  return numeros;
}

// Deixa todos os passos sem número.
function apagarNumeros(ordem) {
  const numeros = {};
  for (const nome of ordem) numeros[nome] = "";
  return numeros;
}

// Embaralha a lista: sorteia um passo por vez até não sobrar nenhum.
function embaralhar(ordem) {
  const restantes = [...ordem];
  const nova = [];
  while (restantes.length > 0) {
    const sorteada = Math.floor(Math.random() * restantes.length);
    nova.push(restantes[sorteada]);
    restantes.splice(sorteada, 1);   // retira o passo sorteado
  }
  return nova;
}
