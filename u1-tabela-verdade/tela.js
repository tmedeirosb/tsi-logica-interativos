/*
  tela.js: a parte de TELA do construtor de tabela-verdade.

  Este arquivo lê o que a pessoa digita ou clica e desenha a tabela.
  As contas de lógica são feitas pelas funções do arquivo logica.js.

  O caminho é sempre o mesmo:

    1. a pessoa faz algo (digita, clica em um botão, escolhe um exemplo);
    2. as variáveis do ESTADO, logo abaixo, mudam;
    3. a função desenhar refaz a tabela a partir do estado.
*/


/* ==================================================================
   O ESTADO: tudo o que a página precisa lembrar
   ================================================================== */

let comparando = false;       // false: uma fórmula; true: duas fórmulas
let proposicoes = [];         // por exemplo, ["p", "q"]
let linhas = [];              // as combinações de V e F
let colunas = [];             // as colunas calculadas, da esquerda para a direita
let colunasProntas = 0;       // quantas dessas colunas já aparecem preenchidas
let mostrarTudo = false;      // a pessoa pediu a tabela inteira de uma vez?
let celulaEscolhida = null;   // por exemplo, { linha: 0, coluna: 2 }


/* ==================================================================
   OS EXEMPLOS DA UNIDADE
   ================================================================== */

const EXEMPLOS_DE_UMA_FORMULA = [
  { titulo: "Regra de desconto: (p ∧ q) ∨ s",      a: "(p ∧ q) ∨ s" },
  { titulo: "Modus ponens: ((p → q) ∧ p) → q",     a: "((p → q) ∧ p) → q" },
  { titulo: "Três proposições: (p ∨ q) → ¬r",      a: "(p ∨ q) → ¬r" },
  { titulo: "Combo da cantina: (p ⊻ q) ∧ r",       a: "(p ⊻ q) ∧ r" },
  { titulo: "Aberta ou não aberta: p ∨ ¬p",        a: "p ∨ ¬p" },
  { titulo: "Aberta e não aberta: p ∧ ¬p",         a: "p ∧ ¬p" }
];

const EXEMPLOS_DE_COMPARACAO = [
  { titulo: "De Morgan: negar o “e”",              a: "¬(p ∧ q)",    b: "¬p ∨ ¬q" },
  { titulo: "De Morgan: negar o “ou”",             a: "¬(p ∨ q)",    b: "¬p ∧ ¬q" },
  { titulo: "Negar o “e” sem trocar por “ou”",     a: "¬(p ∧ q)",    b: "¬p ∧ ¬q" },
  { titulo: "Condicional escrita com “ou”",        a: "p → q",       b: "¬p ∨ q" },
  { titulo: "Condicional e contrapositiva",        a: "p → q",       b: "¬q → ¬p" },
  { titulo: "Condicional e recíproca",             a: "p → q",       b: "q → p" },
  { titulo: "Mudar os parênteses de lugar",        a: "(p ∧ q) ∨ r", b: "p ∧ (q ∨ r)" }
];

function exemplosDoModo() {
  if (comparando) return EXEMPLOS_DE_COMPARACAO;
  return EXEMPLOS_DE_UMA_FORMULA;
}


/* ==================================================================
   FUNÇÕES DE APOIO
   ================================================================== */

// Encontra um elemento da página pelo id que ele tem no index.html.
function pegar(id) {
  return document.getElementById(id);
}

// Cria um elemento novo. Exemplo: criarElemento("td", "divisa", "V")
function criarElemento(etiqueta, classe, texto) {
  const elemento = document.createElement(etiqueta);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// Descreve uma linha da tabela: "p = V, q = F".
function descreverLinha(linha) {
  const pedacos = proposicoes.map(letra => `${letra} = ${escreverValor(linha[letra])}`);
  return pedacos.join(", ");
}

function tabelaCompleta() {
  return colunasProntas === colunas.length;
}

// Devolve a fórmula inteira do grupo "A" ou do grupo "B".
function formulaInteira(grupo) {
  const coluna = colunas.find(coluna => coluna.grupo === grupo && coluna.ehFinal);
  return coluna.formula;
}

// As fórmulas A e B têm valores diferentes nesta linha?
function formulasDiscordam(linha) {
  if (!comparando) return false;
  return calcular(formulaInteira("A"), linha) !== calcular(formulaInteira("B"), linha);
}


/* ==================================================================
   OS CAMPOS DE FÓRMULA E OS SEUS BOTÕES
   ================================================================== */

// Prepara um campo de fórmula. A letra é "A" ou "B".
function prepararCampo(letra) {
  const campo = pegar("f" + letra);
  const caixaDeTeclas = pegar("teclas" + letra);

  function criarTecla(texto, nome, classe, acao) {
    const botao = criarElemento("button", classe, texto);
    botao.type = "button";
    if (nome) {
      botao.title = nome;
      botao.setAttribute("aria-label", nome);   // lido pelo leitor de tela
    }
    // Sem esta linha, clicar no botão tiraria o cursor do campo.
    botao.addEventListener("mousedown", evento => evento.preventDefault());
    botao.addEventListener("click", acao);
    caixaDeTeclas.append(botao);
  }

  // Escreve no lugar do cursor (ou por cima do trecho selecionado).
  function escreverNoCursor(texto) {
    campo.setRangeText(texto, campo.selectionStart, campo.selectionEnd, "end");
    lerCamposEDesenhar();
  }

  for (const proposicao of PROPOSICOES) {
    criarTecla(proposicao, "", "prop", () => escreverNoCursor(proposicao));
  }
  for (const simbolo of Object.keys(CONECTIVOS)) {
    // A negação fica colada na proposição. Os outros ganham espaços em volta.
    let texto = ` ${simbolo} `;
    if (simbolo === "¬") texto = simbolo;
    criarTecla(simbolo, CONECTIVOS[simbolo].nome, "", () => escreverNoCursor(texto));
  }
  criarTecla("(", "abre parêntese", "", () => escreverNoCursor("("));
  criarTecla(")", "fecha parêntese", "", () => escreverNoCursor(")"));
  criarTecla("Apagar", "", "acao", () => {
    apagarNoCursor(campo);
    lerCamposEDesenhar();
  });
  criarTecla("Limpar", "", "acao", () => {
    campo.value = "";
    lerCamposEDesenhar();
  });

  campo.addEventListener("input", () => {
    trocarSimbolosDigitados(campo);
    lerCamposEDesenhar();
  });
}

// Apaga o trecho selecionado. Sem seleção, apaga o símbolo antes do cursor
// e também os espaços em volta dele.
function apagarNoCursor(campo) {
  let inicio = campo.selectionStart;
  const fim = campo.selectionEnd;
  const temEspacoAntes = () => inicio > 0 && campo.value[inicio - 1] === " ";

  if (inicio === fim) {
    while (temEspacoAntes()) inicio = inicio - 1;
    if (inicio > 0) inicio = inicio - 1;
    while (temEspacoAntes()) inicio = inicio - 1;
  }
  campo.setRangeText("", inicio, fim, "end");
}

// Se a pessoa digitou "->", mostra "→" no campo, sem tirar o cursor do lugar.
function trocarSimbolosDigitados(campo) {
  const textoNovo = trocarSimbolos(campo.value);
  if (textoNovo === campo.value) return;
  const antesDoCursor = campo.value.slice(0, campo.selectionStart);
  const cursor = trocarSimbolos(antesDoCursor).length;
  campo.value = textoNovo;
  campo.setSelectionRange(cursor, cursor);
}

// Lê a fórmula de um campo. Se ela tiver erro, mostra a mensagem embaixo
// do campo e devolve null.
function lerCampo(letra) {
  let formula = null;
  let mensagem = "";
  try {
    formula = lerFormula(pegar("f" + letra).value);
  } catch (erro) {
    mensagem = erro.message;
  }
  pegar("erro" + letra).textContent = mensagem;
  pegar("f" + letra).setAttribute("aria-invalid", mensagem !== "");
  return formula;
}


/* ==================================================================
   DOS CAMPOS PARA O ESTADO
   ================================================================== */

// Chamada quando a pessoa muda uma fórmula. A fórmula deixou de ser a do
// exemplo, então a lista de exemplos volta para "Escolha um exemplo".
function lerCamposEDesenhar() {
  pegar("exemplo").value = "";
  montarTabela();
}

// Lê os campos, prepara as linhas e as colunas e manda desenhar.
function montarTabela() {
  const formulas = [lerCampo("A")];
  if (comparando) formulas.push(lerCampo("B"));

  // Com erro em alguma fórmula, esconde a tabela e para por aqui.
  const temErro = formulas.includes(null);
  pegar("resultado").hidden = temErro;
  if (temErro) return;

  // Junta as proposições das fórmulas. O Set elimina as repetidas.
  const todas = formulas.flatMap(listarProposicoes);
  proposicoes = Array.from(new Set(todas)).sort();
  linhas = montarLinhas(proposicoes);

  colunas = criarColunas(formulas[0], "A");
  if (comparando) colunas = colunas.concat(criarColunas(formulas[1], "B"));

  colunasProntas = 0;
  if (mostrarTudo) colunasProntas = colunas.length;
  celulaEscolhida = null;
  desenhar();
}

// Transforma cada parte da fórmula em uma coluna da tabela.
function criarColunas(formula, grupo) {
  return listarColunas(formula).map(parte => ({
    formula: parte,
    grupo: grupo,
    ehFinal: parte === formula   // é a fórmula inteira?
  }));
}


/* ==================================================================
   DO ESTADO PARA A TELA
   ================================================================== */

function desenhar() {
  const completa = tabelaCompleta();
  const tabela = criarElemento("table");
  tabela.append(desenharCabecalho(), desenharCorpo());
  pegar("tabela").replaceChildren(tabela);
  pegar("explica").textContent = escreverExplicacao();

  pegar("proximo").disabled = completa;
  pegar("tudo").disabled = completa;
  pegar("recomecar").disabled = colunasProntas === 0;

  pegar("veredito").replaceChildren();
  if (completa) desenharVeredito();

  rolarAteColunaNova();
}

// A coluna em destaque: a da célula escolhida ou a última que apareceu.
// Devolve -1 quando não há nenhuma.
function colunaEmDestaque() {
  if (celulaEscolhida) return celulaEscolhida.coluna;
  if (mostrarTudo) return -1;
  return colunasProntas - 1;
}

// A coluna em destaque usa os valores desta fórmula? Em p ∧ q, por exemplo,
// as colunas p e q são usadas e ficam em amarelo.
function ehUsadaNoDestaque(texto) {
  const destaque = colunaEmDestaque();
  if (destaque === -1) return false;
  return colunas[destaque].formula.partes.some(parte => parte.texto === texto);
}

// O mesmo teste para uma coluna calculada, que também precisa estar pronta
// e ser do mesmo grupo (A ou B) da coluna em destaque.
function colunaEhUsadaNoDestaque(numero) {
  const destaque = colunaEmDestaque();
  if (destaque === -1 || numero === destaque || numero >= colunasProntas) return false;
  if (colunas[numero].grupo !== colunas[destaque].grupo) return false;
  return ehUsadaNoDestaque(colunas[numero].formula.texto);
}

// Um traço vertical separa as proposições, a fórmula A e a fórmula B.
function classeDaDivisa(numero) {
  const comecaGrupo = numero === 0 || colunas[numero].grupo !== colunas[numero - 1].grupo;
  if (comecaGrupo) return "divisa";
  return "";
}

function criarTitulo(classe, texto) {
  const titulo = criarElemento("th", classe, texto);
  titulo.scope = "col";   // avisa o leitor de tela: é o título de uma coluna
  return titulo;
}

function desenharCabecalho() {
  const cabecalho = criarElemento("thead");
  if (comparando) cabecalho.append(desenharNomesDosGrupos());

  const titulos = criarElemento("tr");
  titulos.append(criarTitulo("num", "Linha"));

  for (const letra of proposicoes) {
    let classe = "";
    if (ehUsadaNoDestaque(letra)) classe = "fonte";
    titulos.append(criarTitulo(classe, letra));
  }

  colunas.forEach((coluna, numero) => {
    const classes = [classeDaDivisa(numero)];
    if (colunaEhUsadaNoDestaque(numero)) classes.push("fonte");
    else if (coluna.ehFinal) classes.push("final");
    if (numero === colunaEmDestaque()) classes.push("nova");
    titulos.append(criarTitulo(classes.join(" "), coluna.formula.texto));
  });

  if (comparando) titulos.append(criarTitulo("divisa", "A e B iguais?"));
  cabecalho.append(titulos);
  return cabecalho;
}

// A primeira linha do modo de comparação: "Fórmula A" e "Fórmula B".
function desenharNomesDosGrupos() {
  const linha = criarElemento("tr", "grupo");
  const vazioDaEsquerda = criarElemento("td");
  vazioDaEsquerda.colSpan = proposicoes.length + 1;   // ocupa várias colunas
  linha.append(vazioDaEsquerda);

  for (const grupo of ["A", "B"]) {
    const nome = criarElemento("th", "divisa", "Fórmula " + grupo);
    nome.scope = "colgroup";
    nome.colSpan = colunas.filter(coluna => coluna.grupo === grupo).length;
    linha.append(nome);
  }
  linha.append(criarElemento("td", "divisa"));
  return linha;
}

function desenharCorpo() {
  const corpo = criarElemento("tbody");
  linhas.forEach((linha, numeroDaLinha) => {
    const discordam = formulasDiscordam(linha);
    const elemento = criarElemento("tr");
    if (tabelaCompleta() && discordam) elemento.className = "difere";

    const titulo = criarElemento("th", "num", String(numeroDaLinha + 1));
    titulo.scope = "row";
    elemento.append(titulo);

    for (const letra of proposicoes) {
      elemento.append(criarElemento("td", "", escreverValor(linha[letra])));
    }
    for (let numero = 0; numero < colunas.length; numero++) {
      elemento.append(desenharCelula(numeroDaLinha, numero));
    }
    if (comparando) elemento.append(desenharComparacao(discordam));
    corpo.append(elemento);
  });
  return corpo;
}

// Desenha uma célula calculada: um ponto, se a coluna ainda não apareceu,
// ou um botão com V ou F, que mostra a conta quando é tocado.
function desenharCelula(numeroDaLinha, numeroDaColuna) {
  const celula = criarElemento("td", classeDaDivisa(numeroDaColuna));

  if (numeroDaColuna >= colunasProntas) {
    const ponto = criarElemento("span", "vazio", "·");
    ponto.setAttribute("aria-label", "ainda não calculado");
    celula.append(ponto);
    return celula;
  }

  const formula = colunas[numeroDaColuna].formula;
  const valor = escreverValor(calcular(formula, linhas[numeroDaLinha]));
  const botao = criarElemento("button", valor, valor);   // a classe V ou F dá a cor
  botao.type = "button";
  botao.setAttribute("aria-label", `${valor}, linha ${numeroDaLinha + 1}, ver a conta`);
  botao.addEventListener("click", () => escolherCelula(numeroDaLinha, numeroDaColuna));

  // Na linha escolhida, contorna a célula tocada e as que entram na conta.
  if (celulaEscolhida && celulaEscolhida.linha === numeroDaLinha) {
    if (celulaEscolhida.coluna === numeroDaColuna) botao.classList.add("sel");
    if (colunaEhUsadaNoDestaque(numeroDaColuna)) botao.classList.add("fonte");
  }
  celula.append(botao);
  return celula;
}

// A última coluna do modo de comparação: "sim" ou "não".
function desenharComparacao(discordam) {
  const celula = criarElemento("td", "divisa");
  if (!tabelaCompleta()) {
    celula.append(criarElemento("span", "vazio", "·"));
  } else if (discordam) {
    celula.append(criarElemento("b", "", "não"));
  } else {
    celula.textContent = "sim";
  }
  return celula;
}

// Em tela estreita, rola a tabela para a coluna nova ficar visível.
function rolarAteColunaNova() {
  const caixa = pegar("tabela");
  const tituloNovo = caixa.querySelector("th.nova");
  if (colunasProntas === 0) {
    caixa.scrollLeft = 0;
  } else if (tituloNovo && !celulaEscolhida) {
    const fimDaColuna = tituloNovo.offsetLeft + tituloNovo.offsetWidth;
    caixa.scrollLeft = fimDaColuna - caixa.clientWidth + 16;   // 16 de folga
  }
}


/* ==================================================================
   OS TEXTOS: a explicação de cada passo e o resultado final
   ================================================================== */

function escreverExplicacao() {
  if (celulaEscolhida) return explicarCelula();
  if (colunasProntas === 0) return explicarInicio();
  if (tabelaCompleta() && mostrarTudo) {
    return "Tabela completa. Toque em um V ou F para ver a conta daquela linha.";
  }
  const formula = colunas[colunasProntas - 1].formula;
  let regra = "É a própria proposição.";
  if (formula.simbolo !== null) regra = CONECTIVOS[formula.simbolo].regra;
  return `Coluna ${formula.texto}. ${regra} Toque em um V ou F para ver a conta.`;
}

function explicarInicio() {
  const quantidade = proposicoes.length;
  const expoente = ["", "¹", "²", "³", "⁴"][quantidade];
  let nome = "proposições";
  if (quantidade === 1) nome = "proposição";
  return `${quantidade} ${nome}: 2${expoente} = ${linhas.length} linhas, uma para cada combinação de V e F. ` +
    "Antes de avançar, tente prever a próxima coluna.";
}

// Mostra a conta da célula tocada. Exemplo: "p ∧ q fica V ∧ F = F."
function explicarCelula() {
  const linha = linhas[celulaEscolhida.linha];
  const formula = colunas[celulaEscolhida.coluna].formula;
  const resultado = escreverValor(calcular(formula, linha));
  const inicio = `Linha ${celulaEscolhida.linha + 1} (${descreverLinha(linha)}): ${formula.texto} fica`;

  if (formula.simbolo === null) return `${inicio} ${resultado}.`;

  // Troca cada parte da fórmula pelo valor dela nesta linha.
  const valores = formula.partes.map(parte => escreverValor(calcular(parte, linha)));
  let conta = `${valores[0]} ${formula.simbolo} ${valores[1]}`;
  if (formula.simbolo === "¬") conta = `¬${valores[0]}`;
  return `${inicio} ${conta} = ${resultado}. ${CONECTIVOS[formula.simbolo].regra}`;
}

function desenharVeredito() {
  if (comparando) vereditoDaComparacao();
  else vereditoDeUmaFormula();
}

// A classe escolhe a cor da caixa: "" é verde, "nao" é vermelha, "meio" é azul.
function mostrarVeredito(classe, titulo, texto) {
  const caixa = criarElemento("div", "veredito " + classe);
  caixa.append(criarElemento("strong", "", titulo), texto);
  pegar("veredito").append(caixa);
}

// Olha a coluna final e classifica a fórmula (seção 1.8 da Unidade 1).
function vereditoDeUmaFormula() {
  const formula = formulaInteira("A");
  const quantosV = linhas.filter(linha => calcular(formula, linha)).length;
  const quantosF = linhas.length - quantosV;

  if (quantosF === 0) {
    mostrarVeredito("", "Tautologia", "A coluna final só tem V: a fórmula é verdadeira em qualquer situação.");
  } else if (quantosV === 0) {
    mostrarVeredito("nao", "Contradição", "A coluna final só tem F: a fórmula é falsa em qualquer situação.");
  } else {
    mostrarVeredito("meio", "Contingência", `A coluna final tem ${quantosV} V e ${quantosF} F: o valor depende da situação.`);
  }
}

// Compara as colunas finais de A e B (seção 1.9 da Unidade 1).
function vereditoDaComparacao() {
  const a = formulaInteira("A");
  const b = formulaInteira("B");
  const linhasDiferentes = linhas.filter(formulasDiscordam);

  if (linhasDiferentes.length === 0) {
    let onde = "em todas as";
    if (linhas.length === 2) onde = "nas";
    mostrarVeredito("", "São equivalentes",
      `${a.texto} ≡ ${b.texto}. As colunas finais são iguais ${onde} ${linhas.length} linhas.`);
    return;
  }

  // Uma única linha diferente já prova que não são equivalentes.
  const linha = linhasDiferentes[0];
  const numero = linhas.indexOf(linha) + 1;
  mostrarVeredito("nao", "Não são equivalentes",
    `As colunas finais são diferentes em ${linhasDiferentes.length} de ${linhas.length} linhas. ` +
    `Basta uma para provar: na linha ${numero} (${descreverLinha(linha)}), ` +
    `${a.texto} é ${escreverValor(calcular(a, linha))} e ${b.texto} é ${escreverValor(calcular(b, linha))}.`);
}


/* ==================================================================
   AS AÇÕES DA PESSOA
   ================================================================== */

function mostrarProximaColuna() {
  celulaEscolhida = null;
  mostrarTudo = false;
  colunasProntas = colunasProntas + 1;
  desenhar();
}

function mostrarTodasAsColunas() {
  celulaEscolhida = null;
  mostrarTudo = true;
  colunasProntas = colunas.length;
  desenhar();
}

function recomecar() {
  celulaEscolhida = null;
  mostrarTudo = false;
  colunasProntas = 0;
  desenhar();
}

// Tocar em uma célula mostra a conta. Tocar de novo na mesma célula esconde.
function escolherCelula(linha, coluna) {
  const jaEscolhida = celulaEscolhida !== null &&
    celulaEscolhida.linha === linha && celulaEscolhida.coluna === coluna;

  if (jaEscolhida) celulaEscolhida = null;
  else celulaEscolhida = { linha: linha, coluna: coluna };
  desenhar();

  // A tabela foi redesenhada: devolve o foco do teclado para a mesma célula.
  const linhaNaTela = pegar("tabela").querySelectorAll("tbody tr")[linha];
  linhaNaTela.querySelectorAll("button")[coluna].focus({ preventScroll: true });
}

function usarExemplo(numero) {
  const exemplo = exemplosDoModo()[numero];
  pegar("fA").value = exemplo.a;
  if (comparando) pegar("fB").value = exemplo.b;
  pegar("exemplo").value = numero;
  mostrarTudo = false;
  montarTabela();
}

// Alterna entre "Uma fórmula" e "Comparar duas fórmulas".
function mudarModo(querComparar) {
  comparando = querComparar;
  pegar("modo1").setAttribute("aria-pressed", !comparando);
  pegar("modo2").setAttribute("aria-pressed", comparando);
  pegar("blocoB").hidden = !comparando;
  pegar("rotuloA").textContent = "";
  if (comparando) pegar("rotuloA").textContent = "A";

  // Refaz a lista de exemplos.
  const lista = pegar("exemplo");
  lista.replaceChildren(new Option("Escolha um exemplo", ""));
  exemplosDoModo().forEach((exemplo, numero) => {
    lista.append(new Option(exemplo.titulo, numero));
  });
  usarExemplo(0);
}


/* ==================================================================
   O COMEÇO: liga os botões às ações e abre o primeiro exemplo
   ================================================================== */

prepararCampo("A");
prepararCampo("B");

pegar("modo1").addEventListener("click", () => mudarModo(false));
pegar("modo2").addEventListener("click", () => mudarModo(true));
pegar("proximo").addEventListener("click", mostrarProximaColuna);
pegar("tudo").addEventListener("click", mostrarTodasAsColunas);
pegar("recomecar").addEventListener("click", recomecar);
pegar("exemplo").addEventListener("change", evento => {
  const escolhido = evento.target.value;
  if (escolhido !== "") usarExemplo(Number(escolhido));
});

mudarModo(false);
