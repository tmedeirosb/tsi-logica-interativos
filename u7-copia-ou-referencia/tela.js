/*
  tela.js: a parte de TELA da página "Cópia ou referência?".

  O caminho é sempre o mesmo:
    1. a pessoa escolhe um caso, dá um palpite ou clica em um botão;
    2. as variáveis do estado mudam;
    3. a função desenhar refaz a página.
*/


/* ----- O estado ----- */

let caso = CASOS[0];
let fotos = tirarFotos(caso);   // a memória depois de cada passo
let passo = 0;                  // quantos passos já foram executados
let palpite = "";               // a resposta escolhida pela pessoa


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

function acabou() {
  return passo === caso.passos.length;
}


/* ----- O desenho ----- */

function desenhar() {
  let explicacao = "Nada foi executado ainda. Escolha o seu palpite e avance.";
  if (passo > 0) explicacao = caso.passos[passo - 1].explica;
  pegar("explica").textContent = explicacao;

  desenharPalpites();
  desenharCodigo();
  desenharMemoria();
  // Enquanto o programa não mostra nada, um aviso ocupa o lugar da saída.
  pegar("saida").textContent = fotos[passo].saida || "(nada apareceu na tela até aqui)";
  pegar("saida").classList.toggle("vazia", !fotos[passo].saida);

  pegar("veredito").replaceChildren();
  if (acabou()) pegar("veredito").append(criarVeredito());

  pegar("proximo").disabled = acabou();
  pegar("voltar").disabled = passo === 0;
  pegar("recomecar").disabled = passo === 0;
}

function desenharPalpites() {
  pegar("pergunta").textContent = `O que a última linha, ${caso.codigo[caso.codigo.length - 1]}, vai mostrar?`;
  const caixa = pegar("palpites");
  caixa.replaceChildren();
  for (const opcao of caso.palpites) {
    const botao = criarElemento("button", "", opcao);
    botao.type = "button";
    botao.setAttribute("aria-pressed", opcao === palpite);
    botao.disabled = acabou();       // depois do fim, a resposta já apareceu
    botao.addEventListener("click", () => escolherPalpite(opcao));
    caixa.append(botao);
  }
}

function escolherPalpite(opcao) {
  palpite = opcao;
  desenhar();
  // Os botões foram refeitos: devolve o foco do teclado ao que foi escolhido.
  pegar("palpites").querySelector('[aria-pressed="true"]').focus();
}

function desenharCodigo() {
  const lista = pegar("codigo");
  lista.replaceChildren();
  caso.codigo.forEach((codigo, numero) => {
    const ehAtual = passo > 0 && caso.passos[passo - 1].linha === numero;
    // Uma linha vazia precisa de um espaço para não ficar sem altura.
    lista.append(criarElemento("li", ehAtual ? "atual" : "", codigo || " "));
  });
}


/* ----- A memória e as setas ----- */

function desenharMemoria() {
  const foto = fotos[passo];
  desenharQuadro("global", "Programa principal", foto.global);

  pegar("local").hidden = foto.local === null;
  desenharQuadro("local", caso.funcao, foto.local || {});

  const objetos = pegar("objetos");
  objetos.replaceChildren();
  foto.objetos.forEach((valor, numero) => {
    // Um objeto sem nenhuma etiqueta não aparece: o Python o descarta.
    if (!temEtiqueta(foto, numero)) return;
    const caixa = criarElemento("div", "objeto", escreverValor(valor));
    caixa.id = "objeto" + numero;
    if (mudouAgora(numero)) caixa.classList.add("mudou");
    objetos.append(caixa);
  });
  desenharSetas();
}

function temEtiqueta(foto, numero) {
  const etiquetas = [...Object.values(foto.global), ...Object.values(foto.local || {})];
  return etiquetas.includes(numero);
}

// O objeto é novo ou tem um valor diferente do que tinha no passo anterior?
function mudouAgora(numero) {
  if (passo === 0) return false;
  const antes = fotos[passo - 1].objetos[numero];
  const agora = fotos[passo].objetos[numero];
  return antes === undefined || escreverValor(antes) !== escreverValor(agora);
}

function desenharQuadro(id, titulo, etiquetas) {
  const quadro = pegar(id);
  quadro.replaceChildren(criarElemento("span", "", titulo));
  for (const nome of Object.keys(etiquetas)) {
    const etiqueta = criarElemento("div", "nome", nome);
    etiqueta.dataset.objeto = etiquetas[nome];    // o número do objeto, usado pelas setas
    quadro.append(etiqueta);
  }
}

// Liga cada etiqueta ao objeto dela, da borda direita do nome até a borda
// esquerda do objeto.
function desenharSetas() {
  const setas = pegar("setas");
  const origem = setas.getBoundingClientRect();
  setas.innerHTML =
    '<defs><marker id="ponta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
    '<path d="M 0 0 L 10 5 L 0 10 z" fill="#0d2f57"/></marker></defs>';

  for (const etiqueta of document.querySelectorAll(".nome")) {
    const objeto = pegar("objeto" + etiqueta.dataset.objeto);
    const saida = etiqueta.getBoundingClientRect();
    const chegada = objeto.getBoundingClientRect();

    // O SVG tem as suas próprias etiquetas, criadas com createElementNS.
    const seta = document.createElementNS("http://www.w3.org/2000/svg", "line");
    seta.setAttribute("x1", saida.right - origem.left);
    seta.setAttribute("y1", saida.top + saida.height / 2 - origem.top);
    seta.setAttribute("x2", chegada.left - origem.left);
    seta.setAttribute("y2", chegada.top + chegada.height / 2 - origem.top);
    seta.setAttribute("marker-end", "url(#ponta)");
    setas.append(seta);
  }
}


/* ----- O resultado ----- */

function criarVeredito() {
  const acertou = palpite === caso.resposta;
  let titulo = `Aparece ${caso.resposta}.`;
  if (palpite !== "" && acertou) titulo = "Você acertou! " + titulo;
  if (palpite !== "" && !acertou) titulo = `Você escolheu ${palpite}. ` + titulo;

  const errou = palpite !== "" && !acertou;
  const caixa = criarElemento("div", errou ? "veredito nao" : "veredito");
  caixa.append(criarElemento("strong", "", titulo), criarElemento("span", "", caso.licao));
  return caixa;
}


/* ----- O que cada botão faz ----- */

function irPara(novoPasso) {
  passo = novoPasso;
  desenhar();
}

pegar("proximo").addEventListener("click", () => irPara(passo + 1));
pegar("voltar").addEventListener("click", () => irPara(passo - 1));
pegar("recomecar").addEventListener("click", () => {
  palpite = "";
  irPara(0);
});

pegar("caso").addEventListener("change", evento => {
  caso = CASOS[Number(evento.target.value)];
  fotos = tirarFotos(caso);
  palpite = "";
  irPara(0);
});

// Se a janela muda de tamanho, as caixas mudam de lugar e as setas também.
window.addEventListener("resize", desenharSetas);


/* ----- A lista de casos e o primeiro desenho ----- */

CASOS.forEach((opcao, numero) => {
  const elemento = criarElemento("option", "", opcao.titulo);
  elemento.value = numero;
  pegar("caso").append(elemento);
});

desenhar();
