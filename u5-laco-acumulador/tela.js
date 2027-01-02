/*
  tela.js: a parte de TELA da página "O laço que acumula o total".

  O caminho é sempre o mesmo:
    1. a pessoa muda um campo ou clica em um botão;
    2. as variáveis do estado mudam;
    3. a função desenhar refaz a página.
*/


/* ----- O estado ----- */

let versao = VERSOES[0];
let precos = [];
let passos = [];      // tudo o que o programa faz, calculado pelo logica.js
let feitos = 0;       // quantos passos já apareceram


/* ----- Funções de apoio ----- */

function pegar(id) {
  return document.getElementById(id);
}

function criarElemento(etiqueta, classe, texto) {
  const elemento = document.createElement(etiqueta);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// Como tudo está agora. Antes do primeiro passo, nada existe.
function situacaoAtual() {
  if (feitos === 0) {
    return {
      linha: "", mudou: "", total: null, preco: null, lidas: 0, voltas: [],
      explicacao: "Nada foi executado ainda. Quantas voltas o laço vai dar? Quanto vai ser o total?"
    };
  }
  return passos[feitos - 1];
}


/* ----- O desenho ----- */

function desenhar() {
  const situacao = situacaoAtual();
  const acabou = feitos === passos.length;

  pegar("explica").textContent = situacao.explicacao;
  desenharEntradas(situacao);
  desenharCodigo(situacao);
  desenharVariaveis(situacao);
  desenharTabela(situacao);

  pegar("veredito").replaceChildren();
  if (acabou) pegar("veredito").append(criarVeredito(situacao));

  pegar("proximo").disabled = acabou;
  pegar("volta").disabled = acabou;
  pegar("tudo").disabled = acabou;
  pegar("recomecar").disabled = feitos === 0;
}

function desenharEntradas(situacao) {
  const caixa = pegar("entradas");
  caixa.replaceChildren();
  [...precos, 0].forEach((valor, numero) => {
    let classe = "";
    if (numero < situacao.lidas) classe = "lida";
    if (numero === situacao.lidas - 1) classe = "agora";   // o último valor lido
    let texto = escrever(valor);
    if (valor === 0) texto = "0 (fim)";
    caixa.append(criarElemento("span", classe, texto));
  });
}

function desenharCodigo(situacao) {
  const lista = pegar("codigo");
  lista.replaceChildren();
  for (const linha of versao.linhas) {
    lista.append(criarElemento("li", linha.id === situacao.linha ? "atual" : "", linha.codigo));
  }
}

function desenharVariaveis(situacao) {
  const caixa = pegar("variaveis");
  caixa.replaceChildren();
  for (const nome of ["preco", "total"]) {
    const cartao = criarElemento("div", nome === situacao.mudou ? "variavel mudou" : "variavel", nome);
    let valor = "não existe";
    if (situacao[nome] !== null) valor = escrever(situacao[nome]);
    cartao.append(criarElemento("b", "", valor));
    caixa.append(cartao);
  }
}

function desenharTabela(situacao) {
  const tabela = criarElemento("table");
  tabela.append(criarElemento("thead"), criarElemento("tbody"));

  const titulos = criarElemento("tr");
  for (const texto of ["Volta", "preco", "O que acontece com o total", "total"]) {
    const titulo = criarElemento("th", "", texto);
    titulo.scope = "col";
    titulos.append(titulo);
  }
  tabela.tHead.append(titulos);

  situacao.voltas.forEach((volta, numero) => {
    const linha = criarElemento("tr");
    const textos = [String(numero + 1), escrever(volta.preco), volta.conta, escrever(volta.total)];
    for (const texto of textos) linha.append(criarElemento("td", "", texto));
    tabela.tBodies[0].append(linha);
  });
  pegar("tabela").replaceChildren(tabela);
}

function criarVeredito(situacao) {
  const mostrado = escrever(situacao.total);
  const certo = escrever(somarTudo(precos));
  const acertou = mostrado === certo;

  let titulo = `Total mostrado: R$ ${mostrado}. Está certo`;
  let texto = versao.licao;
  if (!acertou) {
    titulo = `Total mostrado: R$ ${mostrado}. O certo seria R$ ${certo}`;
  } else if (versao !== VERSOES[0]) {
    // Com um preço só, os defeitos não aparecem.
    texto = "Com um único preço, o defeito não aparece. Teste com dois ou mais.";
  }
  const caixa = criarElemento("div", acertou ? "veredito" : "veredito nao");
  caixa.append(criarElemento("strong", "", titulo), criarElemento("span", "", texto));
  return caixa;
}


/* ----- As mudanças feitas pela pessoa ----- */

// Lê os campos de novo e volta para o começo do programa.
function recalcular() {
  let mensagem = "";
  try {
    precos = lerPrecos(pegar("precos").value);
    passos = executar(versao, precos);
    feitos = 0;
    desenhar();
  } catch (erro) {
    mensagem = erro.message;
  }
  pegar("erro").textContent = mensagem;
  pegar("precos").setAttribute("aria-invalid", mensagem !== "");
  pegar("execucao").hidden = mensagem !== "";
}

// Avança até o while testar a condição de novo, ou até o fim do programa.
function avancarUmaVolta() {
  feitos = feitos + 1;
  while (feitos < passos.length && passos[feitos - 1].linha !== "enquanto") {
    feitos = feitos + 1;
  }
  desenhar();
}

pegar("precos").addEventListener("input", recalcular);

pegar("versao").addEventListener("change", evento => {
  versao = VERSOES[Number(evento.target.value)];
  recalcular();
});

pegar("proximo").addEventListener("click", () => {
  feitos = feitos + 1;
  desenhar();
});

pegar("volta").addEventListener("click", avancarUmaVolta);

pegar("tudo").addEventListener("click", () => {
  feitos = passos.length;
  desenhar();
});

pegar("recomecar").addEventListener("click", () => {
  feitos = 0;
  desenhar();
});


/* ----- A lista de versões e o primeiro desenho ----- */

VERSOES.forEach((opcao, numero) => {
  const elemento = criarElemento("option", "", opcao.titulo);
  elemento.value = numero;
  pegar("versao").append(elemento);
});

recalcular();
