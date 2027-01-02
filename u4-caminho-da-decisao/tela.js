/*
  tela.js: a parte de TELA da página "O caminho da decisão".

  O caminho é sempre o mesmo:
    1. a pessoa escolhe um total, uma versão ou clica em um botão;
    2. as variáveis do estado mudam;
    3. a função desenhar refaz a página.
*/


/* ----- O estado ----- */

let versao = VERSOES[0];
let total = 35;
let caminho = [];       // os passos que o Python dá, calculados pelo logica.js
let feitos = 0;         // quantos desses passos já apareceram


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


/* ----- O desenho ----- */

function desenhar() {
  const acabou = caminho.length > 0 && feitos === caminho.length;

  if (caminho.length === 0) {
    pegar("explica").textContent = "Digite um total maior ou igual a zero.";
  } else if (feitos === 0) {
    pegar("explica").textContent = `O total é ${escreverNumero(total)}. Quais perguntas o Python vai fazer? Qual será o desconto?`;
  } else {
    pegar("explica").textContent = caminho[feitos - 1].explicacao;
  }

  desenharCodigo(acabou);
  pegar("veredito").replaceChildren();
  if (acabou) pegar("veredito").append(criarVeredito());

  pegar("proximo").disabled = acabou || caminho.length === 0;
  pegar("tudo").disabled = acabou || caminho.length === 0;
  pegar("recomecar").disabled = feitos === 0;
}

function desenharCodigo(acabou) {
  const lista = pegar("codigo");
  const passosFeitos = caminho.slice(0, feitos);
  lista.replaceChildren();

  escreverPrograma(versao).forEach((codigo, numero) => {
    const item = criarElemento("li", "", codigo);
    const passo = passosFeitos.find(passo => passo.linha === numero);

    if (passo) {
      item.append(criarElemento("span", "marca " + passo.marca, passo.marca));
      if (passo === caminho[feitos - 1]) item.classList.add("atual");
    } else if (acabou) {
      // O programa terminou, e o Python nunca passou por aqui.
      item.append(criarElemento("span", "marca pulada", escreverMotivo(codigo)));
    }
    lista.append(item);
  });
}

// Uma condição ignorada "nem foi testada". Um bloco ignorado "não foi executado".
function escreverMotivo(codigo) {
  if (codigo.includes("if total")) return "nem foi testada";
  return "não foi executada";
}

function criarVeredito() {
  const aplicado = caminho[caminho.length - 1].percentual;
  const certo = descontoCerto(total);
  const acertou = aplicado === certo;

  const caixa = criarElemento("div", acertou ? "veredito" : "veredito nao");
  let titulo = `Desconto de ${aplicado}%: igual à regra da cantina`;
  if (!acertou) titulo = `Desconto de ${aplicado}%, mas a regra manda ${certo}%`;
  caixa.append(criarElemento("strong", "", titulo), criarElemento("span", "", explicarVeredito(acertou)));
  return caixa;
}

function explicarVeredito(acertou) {
  // Uma versão com defeito também acerta alguns casos. Por isso se testam vários.
  if (acertou && versao !== VERSOES[0]) {
    return "Com este total, o programa acertou. Mas um caso certo não prova que ele está correto: teste os outros totais.";
  }
  return versao.licao;
}


/* ----- As mudanças feitas pela pessoa ----- */

function recalcular() {
  const digitado = pegar("total").value;
  total = Number(digitado);
  caminho = [];
  if (digitado !== "" && total >= 0) caminho = percorrer(versao, total);
  feitos = 0;
  desenhar();
}

pegar("total").addEventListener("input", recalcular);

pegar("versao").addEventListener("change", evento => {
  versao = VERSOES[Number(evento.target.value)];
  recalcular();
});

pegar("proximo").addEventListener("click", () => {
  feitos = feitos + 1;
  desenhar();
});

pegar("tudo").addEventListener("click", () => {
  feitos = caminho.length;
  desenhar();
});

pegar("recomecar").addEventListener("click", () => {
  feitos = 0;
  desenhar();
});


/* ----- As opções e o primeiro desenho ----- */

VERSOES.forEach((opcao, numero) => {
  const elemento = criarElemento("option", "", opcao.titulo);
  elemento.value = numero;
  pegar("versao").append(elemento);
});

// Os valores nas fronteiras das faixas são os que mais revelam defeitos.
for (const valor of [10, 19.5, 20, 30, 35, 50, 60]) {
  const botao = criarElemento("button", "", String(valor).replace(".", ","));
  botao.type = "button";
  botao.addEventListener("click", () => {
    pegar("total").value = valor;
    recalcular();
  });
  pegar("valores").append(botao);
}

recalcular();
