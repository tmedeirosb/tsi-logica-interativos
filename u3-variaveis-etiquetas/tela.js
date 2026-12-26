/*
  tela.js: a parte de TELA da página "Variáveis são etiquetas".

  O caminho é sempre o mesmo:
    1. a pessoa clica em um botão ou escolhe um programa;
    2. as variáveis do estado mudam;
    3. a função desenhar refaz a página.
*/


/* ----- O estado ----- */

let programa = PROGRAMAS[0];
let fotos = tirarFotos(programa);   // a memória depois de cada linha
let passo = 0;                      // quantas linhas já foram executadas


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

// A linha que acabou de ser executada, ou undefined antes da primeira.
function linhaAtual() {
  return programa.linhas[passo - 1];
}


/* ----- O desenho ----- */

function desenhar() {
  if (passo === 0) {
    pegar("explica").textContent = "Nada foi executado ainda, e a memória está vazia. O que a primeira linha vai fazer?";
  } else {
    pegar("explica").textContent = linhaAtual().explica;
  }
  desenharCodigo();
  desenharMemoria();
  desenharTabela();
  // Enquanto o programa não mostra nada, um aviso ocupa o lugar da saída.
  pegar("saida").textContent = fotos[passo].saida || "(nada apareceu na tela até aqui)";
  pegar("saida").classList.toggle("vazia", !fotos[passo].saida);

  pegar("proximo").disabled = passo === programa.linhas.length;
  pegar("voltar").disabled = passo === 0;
  pegar("recomecar").disabled = passo === 0;
}

function desenharCodigo() {
  const lista = pegar("codigo");
  lista.replaceChildren();
  for (const linha of programa.linhas) {
    const item = criarElemento("li", linha === linhaAtual() ? "atual" : "", linha.codigo);
    lista.append(item);
  }
}

function desenharMemoria() {
  const memoria = pegar("memoria");
  const foto = fotos[passo];
  memoria.replaceChildren();

  // Vários nomes podem estar no mesmo objeto. O Set deixa cada objeto uma vez só.
  const objetos = new Set(Object.values(foto.etiquetas));
  for (const objeto of objetos) {
    const nomes = Object.keys(foto.etiquetas).filter(nome => foto.etiquetas[nome] === objeto);
    memoria.append(criarCartao(objeto, nomes));
  }
  if (foto.solto) memoria.append(criarCartao(foto.solto, []));
}

// Um cartão com o valor e as etiquetas coladas nele.
function criarCartao(objeto, nomes) {
  const cartao = criarElemento("div", "objeto");
  for (const nome of nomes) {
    const mudou = linhaAtual() && linhaAtual().nome === nome;
    cartao.append(criarElemento("span", mudou ? "etiqueta mudou" : "etiqueta", nome));
  }
  if (nomes.length === 0) {
    cartao.classList.add("solto");
    cartao.append(criarElemento("span", "", "sem etiqueta"));
  }
  cartao.append(criarElemento("span", "valor", escreverObjeto(objeto)));
  cartao.append(criarElemento("span", "tipo", objeto.tipo));
  return cartao;
}

// O teste de mesa: uma linha para cada instrução, uma coluna para cada variável.
function desenharTabela() {
  const nomes = listarNomes(programa);
  const tabela = criarElemento("table");

  const titulos = criarElemento("tr");
  for (const titulo of ["Instrução", ...nomes]) {
    const celula = criarElemento("th", "", titulo);
    celula.scope = "col";
    titulos.append(celula);
  }
  const cabecalho = criarElemento("thead");
  cabecalho.append(titulos);

  const corpo = criarElemento("tbody");
  for (let numero = 1; numero <= passo; numero++) {
    const linha = programa.linhas[numero - 1];
    const elemento = criarElemento("tr");
    elemento.append(criarElemento("td", "", linha.codigo));
    for (const nome of nomes) {
      const objeto = fotos[numero].etiquetas[nome];
      const celula = criarElemento("td", linha.nome === nome ? "mudou" : "");
      if (objeto) celula.textContent = escreverObjeto(objeto);
      elemento.append(celula);
    }
    corpo.append(elemento);
  }
  tabela.append(cabecalho, corpo);
  pegar("tabela").replaceChildren(tabela);
}


/* ----- O que cada botão faz ----- */

function irPara(novoPasso) {
  passo = novoPasso;
  desenhar();
}

pegar("proximo").addEventListener("click", () => irPara(passo + 1));
pegar("voltar").addEventListener("click", () => irPara(passo - 1));
pegar("recomecar").addEventListener("click", () => irPara(0));

pegar("programa").addEventListener("change", evento => {
  programa = PROGRAMAS[Number(evento.target.value)];
  fotos = tirarFotos(programa);
  irPara(0);
});


/* ----- A lista de programas e o primeiro desenho ----- */

PROGRAMAS.forEach((opcao, numero) => {
  const elemento = criarElemento("option", "", opcao.titulo);
  elemento.value = numero;
  pegar("programa").append(elemento);
});

desenhar();
