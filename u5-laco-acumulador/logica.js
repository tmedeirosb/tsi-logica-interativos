/*
  logica.js: a parte de LÓGICA da página "O laço que acumula o total".

  Este arquivo não mexe na tela. Ele responde a duas perguntas:
    1. O que o cliente vai digitar?                       -> função lerPrecos
    2. O que acontece em cada linha que o Python executa? -> função executar

  A ideia principal: o acumulador começa em 0 ANTES do laço e, a cada volta,
  recebe o que já tinha mais o valor novo.
*/


/* ==================================================================
   AS VERSÕES DO PROGRAMA

   Cada linha tem um id, que é o apelido dela na função executar.
   ================================================================== */

const LER_PRIMEIRO = { id: "lerPrimeiro", codigo: 'preco = float(input("Preço do item (0 para terminar): "))' };
const ENQUANTO     = { id: "enquanto",    codigo: "while preco != 0:" };
const LER_PROXIMO  = { id: "lerProximo",  codigo: '    preco = float(input("Preço do item (0 para terminar): "))' };
const MOSTRAR      = { id: "mostrar",     codigo: 'print(f"Total do pedido: R$ {total:.2f}")' };

const VERSOES = [
  {
    titulo: "Versão do livro",
    linhas: [
      { id: "zerarAntes", codigo: "total = 0" },
      LER_PRIMEIRO,
      ENQUANTO,
      { id: "somar", codigo: "    total = total + preco" },
      LER_PROXIMO,
      MOSTRAR
    ],
    licao: "O total começou em 0 antes do laço e guardou a soma de uma volta para a outra."
  },
  {
    titulo: "Defeito 1: total = 0 dentro do laço",
    linhas: [
      LER_PRIMEIRO,
      ENQUANTO,
      { id: "zerarDentro", codigo: "    total = 0" },
      { id: "somar", codigo: "    total = total + preco" },
      LER_PROXIMO,
      MOSTRAR
    ],
    licao: "A cada volta, o total volta a 0 e perde o que tinha acumulado. A inicialização fica antes do laço."
  },
  {
    titulo: "Defeito 2: total = preco, sem somar",
    linhas: [
      { id: "zerarAntes", codigo: "total = 0" },
      LER_PRIMEIRO,
      ENQUANTO,
      { id: "trocar", codigo: "    total = preco" },
      LER_PROXIMO,
      MOSTRAR
    ],
    licao: "O total só guarda o último preço. Para acumular, ele precisa aparecer também do lado direito: total = total + preco."
  }
];


/* ==================================================================
   1. LER OS PREÇOS DIGITADOS

   O texto "3.50 4.00" vira a lista [3.5, 4]. Se houver erro, a função
   lança uma mensagem, que o tela.js mostra embaixo do campo.
   ================================================================== */

function lerPrecos(texto) {
  // Separa nos espaços e joga fora os pedaços vazios.
  const pedacos = texto.split(" ").filter(pedaco => pedaco !== "");
  if (pedacos.length === 0) throw new Error("Digite pelo menos um preço.");
  if (pedacos.length > 6) throw new Error("Use no máximo 6 preços.");

  return pedacos.map(pedaco => {
    const preco = Number(pedaco.replace(",", "."));
    if (Number.isNaN(preco)) throw new Error(`“${pedaco}” não é um número.`);
    if (preco <= 0) throw new Error("Os preços devem ser maiores que 0. O 0 que termina o pedido é colocado no fim automaticamente.");
    if (preco > 1000) throw new Error("Use preços de até 1000.");
    return preco;
  });
}


/* ==================================================================
   2. EXECUTAR O PROGRAMA

   Devolve a lista de passos. Cada passo guarda como tudo estava logo depois
   de uma linha ser executada:
     linha       o id da linha
     explicacao  o que ela fez
     mudou       o nome da variável que ela mudou, ou ""
     total       o valor de total (null enquanto a variável não existe)
     preco       o valor de preco (null enquanto a variável não existe)
     lidas       quantos valores o cliente já digitou
     voltas      as voltas do laço que já somaram, para a tabela
   ================================================================== */

function executar(versao, precos) {
  const entradas = [...precos, 0];    // o cliente termina com 0, o sentinela
  const passos = [];
  let total = null;
  let preco = null;
  let lidas = 0;
  let voltas = [];

  function temLinha(id) {
    return versao.linhas.some(linha => linha.id === id);
  }

  function anotar(linha, mudou, explicacao) {
    passos.push({ linha, mudou, explicacao, total, preco, lidas, voltas });
  }

  function lerPreco(linha) {
    preco = entradas[lidas];
    lidas = lidas + 1;
    let explicacao = `O cliente digitou ${escrever(preco)}. Volta para o while, que testa a condição de novo.`;
    if (linha === "lerPrimeiro") explicacao = `O cliente digitou ${escrever(preco)}. É o primeiro valor que o while vai testar.`;
    anotar(linha, "preco", explicacao);
  }

  // ----- Antes do laço -----
  if (temLinha("zerarAntes")) {
    total = 0;
    anotar("zerarAntes", "total", "O acumulador começa em 0, porque nada foi somado ainda.");
  }
  lerPreco("lerPrimeiro");

  // ----- O laço: este while imita o while do Python -----
  while (preco !== 0) {
    anotar("enquanto", "", `${escrever(preco)} é diferente de 0: a condição é True. Começa a volta ${voltas.length + 1}.`);
    let antes = total;

    if (temLinha("zerarDentro")) {
      total = 0;
      antes = total;
      anotar("zerarDentro", "total", "O total recebe 0. Se ele já tinha algum valor, esse valor se perdeu aqui.");
    }

    let conta = "";
    if (temLinha("somar")) {
      total = total + preco;
      conta = `${escrever(antes)} + ${escrever(preco)} = ${escrever(total)}`;
    } else {
      total = preco;
      conta = `recebe ${escrever(preco)}`;
    }
    // Cria uma lista nova de voltas para não mudar os passos já anotados.
    voltas = [...voltas, { preco, conta, total }];

    if (temLinha("somar")) {
      anotar("somar", "total", `O total antigo mais o preço: ${conta}.`);
    } else {
      anotar("trocar", "total", `O total ${conta}. O valor antigo, ${escrever(antes)}, foi descartado.`);
    }

    lerPreco("lerProximo");
  }

  // ----- Depois do laço -----
  anotar("enquanto", "", "0 é diferente de 0? A condição é False. O laço termina.");
  anotar("mostrar", "", `Aparece na tela: Total do pedido: R$ ${escrever(total)}`);
  return passos;
}

// O total que a cantina deveria cobrar.
function somarTudo(precos) {
  let soma = 0;
  for (const preco of precos) soma = soma + preco;
  return soma;
}

// Escreve um valor em reais com duas casas: 3.5 vira "3.50".
function escrever(valor) {
  return valor.toFixed(2);
}
