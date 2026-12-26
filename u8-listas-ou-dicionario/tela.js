/*
  tela.js: a parte de TELA da página "Listas desalinhadas ou dicionário?".

  O caminho é sempre o mesmo:
    1. a pessoa clica em uma mudança ou escolhe um item;
    2. o cardápio muda, pelas funções do logica.js;
    3. a função desenhar refaz a página.
*/


/* ----- O estado ----- */

let cardapio = criarCardapio();
let feitas = [];            // as mudanças que já foram feitas, em ordem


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
  pegar("explica").textContent = escreverExplicacao();

  // Os comandos já executados, um embaixo do outro.
  mostrarComandos("codigoListas", feitas.map(mudanca => mudanca.codigoListas));
  mostrarComandos("codigoDicionario", feitas.map(mudanca => mudanca.codigoDicionario));

  desenharListas();
  desenharDicionario();
  desenharOpcoes();
  desenharRespostas();

  MUDANCAS.forEach((mudanca, numero) => {
    pegar("mudancas").children[numero].disabled = !mudanca.pode(cardapio);
  });
  pegar("recomecar").disabled = feitas.length === 0;
}

// Antes da primeira mudança, um aviso ocupa o lugar dos comandos.
function mostrarComandos(id, comandos) {
  const vazia = comandos.length === 0;
  pegar(id).textContent = vazia ? "(o comando de cada mudança aparece aqui)" : comandos.join("\n");
  pegar(id).classList.toggle("vazia", vazia);
}

function escreverExplicacao() {
  if (feitas.length === 0) {
    return "Por enquanto, os dois cardápios estão certos. Nas listas, só a posição liga o nome ao preço.";
  }
  const erros = contarErros(cardapio);
  let aviso = "Nenhum item das listas está com o preço errado agora, mas foi sorte.";
  if (erros === 1) aviso = "Nas listas, 1 item está com o preço errado, e o Python não avisou.";
  if (erros > 1) aviso = `Nas listas, ${erros} itens estão com o preço errado, e o Python não avisou.`;
  return `${feitas[feitas.length - 1].explica} ${aviso}`;
}

function desenharListas() {
  const linhas = [];
  // Uma lista pode ter ficado maior que a outra: usa o tamanho da maior.
  const tamanho = Math.max(cardapio.nomes.length, cardapio.precos.length);
  for (let posicao = 0; posicao < tamanho; posicao++) {
    const nome = cardapio.nomes[posicao];
    const preco = cardapio.precos[posicao];
    linhas.push({
      textos: [String(posicao), nome || "(sem nome)", escreverPreco(preco)],
      certo: nome !== undefined && precoEstaCerto(nome, preco)
    });
  }
  pegar("tabelaListas").replaceChildren(criarTabela(["posição", "nomes", "precos", "confere?"], linhas));
}

function desenharDicionario() {
  const linhas = [];
  for (const [chave, valor] of cardapio.dicionario) {
    linhas.push({ textos: [chave, escreverPreco(valor)], certo: precoEstaCerto(chave, valor) });
  }
  pegar("tabelaDicionario").replaceChildren(criarTabela(["chave", "valor", "confere?"], linhas));
}

// Cada linha tem os textos das células e diz se o preço está certo.
function criarTabela(titulos, linhas) {
  const tabela = criarElemento("table");
  tabela.append(criarElemento("thead"), criarElemento("tbody"));

  const cabecalho = criarElemento("tr");
  for (const texto of titulos) {
    const titulo = criarElemento("th", "", texto);
    titulo.scope = "col";
    cabecalho.append(titulo);
  }
  tabela.tHead.append(cabecalho);

  for (const linha of linhas) {
    const elemento = criarElemento("tr", linha.certo ? "" : "errado");
    for (const texto of linha.textos) elemento.append(criarElemento("td", "", texto));
    elemento.append(criarElemento("td", "", linha.certo ? "✓ sim" : "✗ não"));
    tabela.tBodies[0].append(elemento);
  }
  return tabela;
}


/* ----- A consulta de preço ----- */

// Só entram na lista de escolha os itens que estão no cardápio agora.
function desenharOpcoes() {
  const escolhido = pegar("item").value;
  pegar("item").replaceChildren();
  for (const nome of cardapio.dicionario.keys()) {
    pegar("item").append(criarElemento("option", "", nome));
  }
  if (cardapio.dicionario.has(escolhido)) pegar("item").value = escolhido;
}

function desenharRespostas() {
  const item = pegar("item").value;
  pegar("respostas").replaceChildren(
    criarResposta(`precos[nomes.index("${item}")]`, item, consultarListas(cardapio, item)),
    criarResposta(`precos["${item}"]`, item, consultarDicionario(cardapio, item))
  );
}

function criarResposta(codigo, item, preco) {
  const certo = precoEstaCerto(item, preco);
  let texto = "Preço certo.";
  if (!certo) texto = `Errado: o preço de ${item} é ${escreverPreco(PRECOS_CERTOS[item])}.`;
  // A lista de preços acabou antes: aqui o Python para com um erro.
  if (preco === undefined) texto = "IndexError: a lista de preços não tem essa posição.";

  const caixa = criarElemento("div", certo ? "resposta" : "resposta errada");
  caixa.append(
    criarElemento("code", "", codigo),
    criarElemento("strong", "", escreverPreco(preco)),
    criarElemento("span", "", texto)
  );
  return caixa;
}


/* ----- Os botões e o primeiro desenho ----- */

for (const mudanca of MUDANCAS) {
  const botao = criarElemento("button", "", mudanca.titulo);
  botao.type = "button";
  botao.addEventListener("click", () => {
    mudanca.fazer(cardapio);
    feitas.push(mudanca);
    desenhar();
  });
  pegar("mudancas").append(botao);
}

pegar("item").addEventListener("change", desenharRespostas);

pegar("recomecar").addEventListener("click", () => {
  cardapio = criarCardapio();
  feitas = [];
  desenhar();
});

desenhar();
