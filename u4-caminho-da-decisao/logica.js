/*
  logica.js: a parte de LÓGICA da página "O caminho da decisão".

  Este arquivo não mexe na tela. Ele responde a três perguntas:
    1. Como é o programa?                         -> função escreverPrograma
    2. Por quais linhas o Python passa?           -> função percorrer
    3. Qual é o desconto certo, pela regra?       -> função descontoCerto

  A ideia principal: em if/elif/else, o Python testa de cima para baixo e
  executa só o PRIMEIRO bloco com condição verdadeira. O resto é ignorado.
*/


/* ==================================================================
   AS TRÊS VERSÕES DO PROGRAMA

   As faixas aparecem na ordem em que o programa faz as perguntas.
   ================================================================== */

const VERSOES = [
  {
    titulo: "if e elif, da maior faixa para a menor",
    usaElif: true,
    faixas: [
      { limite: 50, percentual: 15 },
      { limite: 30, percentual: 10 },
      { limite: 20, percentual: 5 }
    ],
    licao: "Com a faixa mais restritiva primeiro, o primeiro acerto é sempre o desconto certo."
  },
  {
    titulo: "if e elif, da menor faixa para a maior",
    usaElif: true,
    faixas: [
      { limite: 20, percentual: 5 },
      { limite: 30, percentual: 10 },
      { limite: 50, percentual: 15 }
    ],
    licao: "Todo total a partir de 20 para na primeira pergunta. Os descontos de 10% e 15% nunca são aplicados."
  },
  {
    titulo: "três if separados",
    usaElif: false,
    faixas: [
      { limite: 50, percentual: 15 },
      { limite: 30, percentual: 10 },
      { limite: 20, percentual: 5 }
    ],
    licao: "Sem elif, o Python testa todos os if. Cada condição verdadeira troca o percentual, e a última é a que vale."
  }
];


/* ==================================================================
   1. ESCREVER O PROGRAMA

   Devolve as linhas do código. A posição na lista é o número da linha,
   começando em 0.
   ================================================================== */

function escreverPrograma(versao) {
  const linhas = [];
  if (!versao.usaElif) linhas.push("percentual = 0");

  versao.faixas.forEach((faixa, numero) => {
    let palavra = "if";
    if (versao.usaElif && numero > 0) palavra = "elif";
    linhas.push(`${palavra} total >= ${faixa.limite}:`);
    linhas.push(`    percentual = ${faixa.percentual}`);
  });

  if (versao.usaElif) {
    linhas.push("else:");
    linhas.push("    percentual = 0");
  }
  linhas.push("final = total * (1 - percentual / 100)");
  return linhas;
}


/* ==================================================================
   2. PERCORRER O PROGRAMA

   Devolve a lista de passos, na ordem em que o Python trabalha. Cada passo
   tem a linha, a marca ("verdadeira", "falsa" ou "executada"), a explicação
   e o percentual depois do passo (null enquanto ele não existe).

   Uma linha que não aparece nos passos nunca foi testada nem executada.
   ================================================================== */

function percorrer(versao, total) {
  const passos = [];
  let percentual = null;
  let achou = false;       // alguma condição já foi verdadeira?
  let linha = 0;           // a linha do programa em que estamos

  function anotar(numeroDaLinha, marca, explicacao) {
    passos.push({ linha: numeroDaLinha, marca, explicacao, percentual });
  }

  if (!versao.usaElif) {
    percentual = 0;
    anotar(linha, "executada", "O percentual começa em 0.");
    linha = linha + 1;
  }

  for (const faixa of versao.faixas) {
    // Com elif, depois do primeiro acerto as outras perguntas são ignoradas.
    const pulaEstaPergunta = versao.usaElif && achou;

    if (!pulaEstaPergunta) {
      const pergunta = `${escreverNumero(total)} >= ${faixa.limite}`;
      if (total >= faixa.limite) {
        achou = true;
        anotar(linha, "verdadeira", `${pergunta} é True. O Python entra neste bloco.`);
        percentual = faixa.percentual;
        anotar(linha + 1, "executada", `O percentual passa a ser ${percentual}.`);
      } else {
        anotar(linha, "falsa", `${pergunta} é False. O Python pula este bloco e segue adiante.`);
      }
    }
    linha = linha + 2;     // cada faixa ocupa duas linhas do programa
  }

  if (versao.usaElif) {
    if (!achou) {
      percentual = 0;
      anotar(linha, "executada", "Nenhuma condição foi verdadeira. O Python entra no else.");
      anotar(linha + 1, "executada", "O percentual passa a ser 0.");
    }
    linha = linha + 2;
  }

  const final = calcularFinal(total, percentual);
  anotar(linha, "executada", `Com ${percentual}% de desconto, o valor final é R$ ${final.toFixed(2)}.`);
  return passos;
}


/* ==================================================================
   3. A REGRA DA CANTINA
   ================================================================== */

function descontoCerto(total) {
  if (total >= 50) return 15;
  if (total >= 30) return 10;
  if (total >= 20) return 5;
  return 0;
}

function calcularFinal(total, percentual) {
  return total * (1 - percentual / 100);
}

// Escreve o número como o Python mostra um float: 35.0 ou 19.5.
function escreverNumero(numero) {
  if (Number.isInteger(numero)) return numero + ".0";
  return String(numero);
}
