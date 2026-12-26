/*
  logica.js: a parte de LÓGICA do construtor de tabela-verdade.

  Este arquivo não mexe na tela. Ele só responde a três perguntas:

    1. O que está escrito na fórmula?           -> função lerFormula
    2. Quais são as linhas da tabela?           -> função montarLinhas
    3. A fórmula é V ou F em uma certa linha?   -> função calcular

  Quem desenha a tabela na página é o arquivo tela.js.

  No código, V é o valor true e F é o valor false do JavaScript.
  (Em Python, eles se escrevem True e False.)
*/


/* ==================================================================
   OS CONECTIVOS
   ================================================================== */

// As letras que podem ser usadas como proposições.
const PROPOSICOES = ["p", "q", "r", "s"];

// O máximo de conectivos em uma fórmula. A negação também conta.
const MAXIMO_DE_CONECTIVOS = 3;

// Cada conectivo tem um nome e uma regra em português.
const CONECTIVOS = {
  "¬": { nome: "negação",             regra: "A negação inverte o valor." },
  "∧": { nome: "conjunção",           regra: "A conjunção só é V quando as duas partes são V." },
  "∨": { nome: "disjunção",           regra: "A disjunção só é F quando as duas partes são F." },
  "⊻": { nome: "disjunção exclusiva", regra: "A disjunção exclusiva é V quando só uma das partes é V." },
  "→": { nome: "condicional",         regra: "A condicional só é F no caso V → F." },
  "↔": { nome: "bicondicional",       regra: "A bicondicional é V quando as duas partes têm o mesmo valor." }
};

// Aplica um conectivo aos valores a e b. A negação usa só o valor a.
// Em JavaScript: ! é "não", && é "e", || é "ou".
function aplicarConectivo(simbolo, a, b) {
  if (simbolo === "¬") return !a;
  if (simbolo === "∧") return a && b;
  if (simbolo === "∨") return a || b;
  if (simbolo === "⊻") return a !== b;   // V quando os valores são diferentes
  if (simbolo === "→") return !a || b;   // a equivalência p → q ≡ ¬p ∨ q
  if (simbolo === "↔") return a === b;   // V quando os valores são iguais
}

function ehProposicao(peca) {
  return PROPOSICOES.includes(peca);
}

function ehConectivo(peca) {
  return Object.keys(CONECTIVOS).includes(peca);
}


/* ==================================================================
   PASSO 1: SEPARAR A FÓRMULA EM PEÇAS

   O texto "(p e q) -> r" vira a lista ["(", "p", "∧", "q", ")", "→", "r"].
   ================================================================== */

// Troca os símbolos fáceis de digitar pelos símbolos da lógica.
function trocarSimbolos(texto) {
  // O <-> vem antes do -> porque o segundo está dentro do primeiro.
  texto = texto.replaceAll("<->", "↔").replaceAll("<=>", "↔");
  texto = texto.replaceAll("->", "→").replaceAll("=>", "→");
  texto = texto.replaceAll("&", "∧").replaceAll("^", "∧");
  texto = texto.replaceAll("|", "∨");
  texto = texto.replaceAll("~", "¬").replaceAll("!", "¬");
  texto = texto.replaceAll("⊕", "⊻");
  return texto;
}

// Troca uma palavra pelo conectivo dela. Se não for um conectivo, devolve
// a própria palavra. Os acentos já foram retirados: "não" chega como "nao".
function trocarPalavra(palavra) {
  if (palavra === "nao" || palavra === "not") return "¬";
  if (palavra === "e" || palavra === "and") return "∧";
  if (palavra === "ou" || palavra === "or" || palavra === "v") return "∨";
  if (palavra === "xou" || palavra === "xor") return "⊻";
  return palavra;
}

function retirarAcentos(texto) {
  // normalize("NFD") separa a letra do acento: "ã" vira "a" seguido de "~".
  // O replace apaga os acentos, que ficam nessa faixa de códigos.
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function ehLetraOuNumero(caractere) {
  return (caractere >= "a" && caractere <= "z") || (caractere >= "0" && caractere <= "9");
}

function separarEmPecas(texto) {
  texto = retirarAcentos(trocarSimbolos(texto).toLowerCase());

  // Primeiro, junta as letras vizinhas em palavras e separa todo o resto.
  const pedacos = [];
  let palavra = "";
  for (const caractere of texto) {
    if (ehLetraOuNumero(caractere)) {
      palavra = palavra + caractere;
      continue;
    }
    // Chegou algo que não é letra: a palavra que estava sendo lida acabou.
    if (palavra !== "") pedacos.push(palavra);
    palavra = "";
    const ehEspaco = caractere.trim() === "";
    if (!ehEspaco) pedacos.push(caractere);
  }
  if (palavra !== "") pedacos.push(palavra);

  // Depois, confere se cada pedaço é uma peça conhecida.
  const pecas = [];
  for (const pedaco of pedacos) {
    const peca = trocarPalavra(pedaco);
    if (ehProposicao(peca) || ehConectivo(peca) || peca === "(" || peca === ")") {
      pecas.push(peca);
    } else if (Array.from(peca).every(ehProposicao)) {
      throw Error(`Falta um conectivo entre as letras de “${peca}”.`);
    } else {
      throw Error(`Não reconheci “${peca}”. Use só p, q, r, s, os conectivos e parênteses.`);
    }
  }
  return pecas;
}


/* ==================================================================
   PASSO 2: MONTAR A FÓRMULA A PARTIR DAS PEÇAS

   Uma fórmula é guardada como um objeto com três informações:

     simbolo   o conectivo principal (ou null, se for só uma proposição)
     partes    as fórmulas menores que o conectivo liga
     texto     a fórmula escrita, para aparecer na tabela

   Por exemplo, (p ∧ q) → r fica assim:

     simbolo: "→"
     partes:  [ a fórmula p ∧ q,  a fórmula r ]
     texto:   "(p ∧ q) → r"

   A fórmula p ∧ q também é um objeto desses, com as partes p e q.
   Ou seja: uma fórmula é feita de fórmulas menores.
   ================================================================== */

function criarProposicao(letra) {
  return { simbolo: null, partes: [], texto: letra };
}

function criarNegacao(parte) {
  return { simbolo: "¬", partes: [parte], texto: "¬" + comParenteses(parte) };
}

function criarComposta(esquerda, simbolo, direita) {
  return {
    simbolo: simbolo,
    partes: [esquerda, direita],
    texto: `${comParenteses(esquerda)} ${simbolo} ${comParenteses(direita)}`
  };
}

// Escreve uma parte da fórmula. Só precisa de parênteses a parte que tem
// um conectivo de duas partes: p e ¬p ficam sem, e p ∧ q vira (p ∧ q).
function comParenteses(formula) {
  const ehSimples = formula.simbolo === null || formula.simbolo === "¬";
  if (ehSimples) return formula.texto;
  return `(${formula.texto})`;
}

// Recebe o texto digitado e devolve a fórmula pronta.
// Se houver um erro de escrita, interrompe com throw e uma mensagem.
function lerFormula(texto) {
  const pecas = separarEmPecas(texto);
  if (pecas.length === 0) throw Error("Escreva uma fórmula para montar a tabela.");

  // A posição da próxima peça a ser lida. As funções abaixo avançam por ela.
  let posicao = 0;

  // Lê uma parte da fórmula: uma proposição, uma negação ou um parêntese.
  function lerParte() {
    const peca = pecas[posicao];
    posicao = posicao + 1;

    if (ehProposicao(peca)) {
      return criarProposicao(peca);
    }
    if (peca === "¬") {
      // A função chama a si mesma para ler o que está sendo negado.
      return criarNegacao(lerParte());
    }
    if (peca === "(") {
      const dentro = lerSequencia();
      const fechamento = pecas[posicao];
      posicao = posicao + 1;
      if (fechamento !== ")") throw Error("Falta fechar um parêntese.");
      return dentro;
    }

    // Se chegou aqui, não há uma parte válida nesta posição.
    if (peca === undefined) throw Error("A fórmula está incompleta: falta uma proposição no final.");
    throw Error(`Falta uma proposição antes do “${peca}”.`);
  }

  // Lê uma sequência como  p ∧ q → r  até o fim ou até um ")".
  // Guarda as partes [p, q, r] em uma lista e os símbolos [∧, →] em outra.
  function lerSequencia() {
    const partes = [lerParte()];
    const simbolos = [];
    while (posicao < pecas.length && pecas[posicao] !== ")") {
      const peca = pecas[posicao];
      if (!ehConectivo(peca) || peca === "¬") {
        throw Error(`Falta um conectivo antes do “${peca}”.`);
      }
      simbolos.push(peca);
      posicao = posicao + 1;
      partes.push(lerParte());
    }
    conferirAmbiguidade(simbolos);
    return juntarPelaPrecedencia(partes, simbolos);
  }

  const formula = lerSequencia();
  if (posicao < pecas.length) throw Error("Há um “)” sobrando.");

  const quantidade = pecas.filter(ehConectivo).length;
  if (quantidade > MAXIMO_DE_CONECTIVOS) {
    throw Error(`Esta fórmula tem ${quantidade} conectivos. O máximo é ${MAXIMO_DE_CONECTIVOS}, contando a negação.`);
  }
  return formula;
}

// Pede parênteses quando a sequência poderia ser lida de mais de um jeito.
function conferirAmbiguidade(simbolos) {
  // O ⊻ não tem um lugar combinado na ordem de precedência.
  const temExclusiva = simbolos.includes("⊻");
  const temOutro = simbolos.some(simbolo => simbolo !== "⊻");
  if (temExclusiva && temOutro) {
    throw Error("Use parênteses para separar o ⊻ dos outros conectivos, como em (p ⊻ q) ∧ r.");
  }
  // p → q → r pode ser (p → q) → r ou p → (q → r).
  for (const seta of ["→", "↔"]) {
    const quantidade = simbolos.filter(simbolo => simbolo === seta).length;
    if (quantidade > 1) {
      throw Error(`Use parênteses para dizer qual ${seta} vem primeiro, como em (p ${seta} q) ${seta} r.`);
    }
  }
}

/*
  Junta as partes duas a duas, respeitando a ordem de precedência da
  Unidade 1. A negação não aparece aqui porque lerParte já cuidou dela.

  Exemplo com p ∨ q ∧ r:
    início          partes: p, q, r         símbolos: ∨, ∧
    junta o ∧       partes: p, (q ∧ r)      símbolos: ∨
    junta o ∨       partes: p ∨ (q ∧ r)     símbolos: nenhum
*/
function juntarPelaPrecedencia(partes, simbolos) {
  for (const simboloDaVez of ["∧", "∨", "⊻", "→", "↔"]) {
    // Enquanto o símbolo da vez aparecer, junta as duas partes vizinhas dele.
    while (simbolos.includes(simboloDaVez)) {
      const i = simbolos.indexOf(simboloDaVez);
      const composta = criarComposta(partes[i], simboloDaVez, partes[i + 1]);
      partes.splice(i, 2, composta);   // troca 2 partes por 1
      simbolos.splice(i, 1);           // retira o símbolo que já foi usado
    }
  }
  // Sobrou uma parte só: a fórmula inteira.
  return partes[0];
}


/* ==================================================================
   PASSO 3: MONTAR AS LINHAS DA TABELA
   ================================================================== */

// Devolve as proposições usadas na fórmula. Pode haver repetição.
function listarProposicoes(formula) {
  if (formula.simbolo === null) return [formula.texto];
  let lista = [];
  for (const parte of formula.partes) {
    lista = lista.concat(listarProposicoes(parte));
  }
  return lista;
}

/*
  Cria uma linha para cada combinação de V e F. Cada linha é um objeto
  como { p: true, q: true, r: false }.

  Usa o padrão da Unidade 1. Com 3 proposições (8 linhas):
    a primeira coluna alterna de 4 em 4: VVVV FFFF
    a segunda alterna de 2 em 2:         VV FF VV FF
    a terceira alterna de 1 em 1:        V F V F V F V F
*/
function montarLinhas(proposicoes) {
  const totalDeLinhas = 2 ** proposicoes.length;   // 2ⁿ
  const linhas = [];
  for (let numero = 0; numero < totalDeLinhas; numero++) {
    const linha = {};
    let tamanhoDoBloco = totalDeLinhas / 2;
    for (const proposicao of proposicoes) {
      // Em qual bloco esta linha está? Blocos pares são V, e ímpares são F.
      const bloco = Math.floor(numero / tamanhoDoBloco);
      linha[proposicao] = bloco % 2 === 0;
      tamanhoDoBloco = tamanhoDoBloco / 2;
    }
    linhas.push(linha);
  }
  return linhas;
}


/* ==================================================================
   PASSO 4: CALCULAR O VALOR DA FÓRMULA EM UMA LINHA
   ================================================================== */

// Calcula de dentro para fora: primeiro o valor de cada parte, depois o
// conectivo. A função chama a si mesma até chegar às proposições simples.
// (Uma função que chama a si mesma é chamada de recursiva.)
function calcular(formula, linha) {
  if (formula.simbolo === null) return linha[formula.texto];
  const valores = formula.partes.map(parte => calcular(parte, linha));
  return aplicarConectivo(formula.simbolo, valores[0], valores[1]);
}

// Devolve as fórmulas que viram colunas, de dentro para fora e sem repetir.
// Para (p ∧ q) → r, devolve p ∧ q e (p ∧ q) → r. A última é a fórmula inteira.
function listarColunas(formula) {
  const lista = [];

  function visitar(atual) {
    if (atual.simbolo === null) return;   // p, q, r e s já têm as suas colunas
    for (const parte of atual.partes) visitar(parte);
    const jaExiste = lista.some(coluna => coluna.texto === atual.texto);
    if (!jaExiste) lista.push(atual);
  }

  visitar(formula);
  // Se a fórmula for só "p", ela mesma é a única coluna.
  if (lista.length === 0) lista.push(formula);
  return lista;
}

// Escreve V no lugar de true e F no lugar de false.
function escreverValor(valor) {
  if (valor) return "V";
  return "F";
}
