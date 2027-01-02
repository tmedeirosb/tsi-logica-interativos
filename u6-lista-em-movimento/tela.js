/*
  tela.js: a parte de TELA da página "A lista em movimento".

  O caminho é sempre o mesmo:
    1. a pessoa clica em uma operação;
    2. o logica.js calcula a nova lista;
    3. a função desenhar refaz a página.
*/


/* ----- O estado ----- */

const LISTA_INICIAL = ["café", "suco", "bolo"];
const MAXIMO_DE_ITENS = 8;       // só para caber na tela; o Python não tem esse limite

let listaAntes = null;           // a lista antes da última operação
let resultado = criarResultado(LISTA_INICIAL, -1, -1, null);
let explicacao = "";
let historico = "";


/* ----- As operações, uma para cada botão -----

   codigo    o comando em Python
   fazer     chama a função do logica.js
   explicar  descreve o que aconteceu, se não houve erro
*/

const OPERACOES = [
  {
    nome: "append(x)",
    incluiItem: true,
    codigo: (x, i) => `pedido.append('${x}')`,
    fazer: (lista, x, i) => append(lista, x),
    explicar: r => "O item entrou no fim. Ninguém mudou de posição."
  },
  {
    nome: "insert(i, x)",
    incluiItem: true,
    codigo: (x, i) => `pedido.insert(${i}, '${x}')`,
    fazer: (lista, x, i) => insert(lista, i, x),
    explicar: r => `O item entrou na posição ${r.novo}. ${contarQuemAndou(r.lista.length - 1 - r.novo, "direita")}`
  },
  {
    nome: "remove(x)",
    codigo: (x, i) => `pedido.remove('${x}')`,
    fazer: (lista, x, i) => remove(lista, x),
    explicar: r => `O remove procura pelo valor. Ele achou na posição ${r.saiu}. ${contarQuemAndou(r.lista.length - r.saiu, "esquerda")}`
  },
  {
    nome: "pop()",
    codigo: (x, i) => "pedido.pop()",
    fazer: (lista, x, i) => pop(lista, -1),
    explicar: r => `Sem posição, o pop retira o último e devolve o item: '${r.devolvido}'. Ninguém mudou de posição.`
  },
  {
    nome: "pop(i)",
    codigo: (x, i) => `pedido.pop(${i})`,
    fazer: (lista, x, i) => pop(lista, i),
    explicar: r => `O pop retirou o item da posição ${r.saiu} e devolveu '${r.devolvido}'. ${contarQuemAndou(r.lista.length - r.saiu, "esquerda")}`
  }
];

function contarQuemAndou(quantos, lado) {
  if (quantos === 0) return "Ninguém mudou de posição.";
  if (quantos === 1) return `1 item andou uma casa para a ${lado}.`;
  return `${quantos} itens andaram uma casa para a ${lado}.`;
}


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


/* ----- Executar uma operação ----- */

function executar(operacao) {
  const x = pegar("item").value;
  const i = Number(pegar("posicao").value);
  if (!Number.isInteger(i)) {
    explicacao = "A posição precisa ser um número inteiro.";
    desenhar();
    return;
  }

  listaAntes = resultado.lista;
  resultado = operacao.fazer(listaAntes, x, i);
  historico = historico + `>>> ${operacao.codigo(x, i)}\n`;

  if (resultado.erro !== "") {
    historico = historico + resultado.erro + "\n";
    explicacao = `${explicarErro(resultado.erro)} A lista não mudou.`;
  } else {
    if (resultado.devolvido !== null) historico = historico + `'${resultado.devolvido}'\n`;
    explicacao = operacao.explicar(resultado);
  }
  desenhar();
}

function explicarErro(erro) {
  if (erro.startsWith("ValueError")) return "ValueError: o remove procurou esse item e não achou.";
  if (listaAntes.length === 0) return "IndexError: a lista está vazia, não há o que retirar.";
  return "IndexError: não existe item nessa posição.";
}


/* ----- O desenho ----- */

function desenhar() {
  const lista = resultado.lista;
  pegar("explica").textContent = explicacao;
  pegar("tamanho").textContent = `len(pedido) é ${lista.length}`;
  pegar("historico").textContent = historico + `>>> pedido\n${escreverLista(lista)}`;
  pegar("historico").scrollTop = pegar("historico").scrollHeight;   // rola até o fim

  if (listaAntes === null) {
    pegar("antes").replaceChildren(criarElemento("span", "", "Nenhuma operação ainda."));
  } else {
    desenharLista("antes", listaAntes, posicao => posicao === resultado.saiu ? "sai" : "");
  }
  desenharLista("agora", lista, classeDaCasa);

  // Com a lista cheia, os botões que incluem ficam desligados.
  OPERACOES.forEach((operacao, numero) => {
    const cheia = lista.length >= MAXIMO_DE_ITENS;
    pegar("operacoes").children[numero].disabled = operacao.incluiItem === true && cheia;
  });
}

// Quem entrou, quem mudou de posição e quem ficou no lugar.
function classeDaCasa(posicao) {
  if (posicao === resultado.novo) return "novo";
  if (resultado.novo !== -1 && posicao > resultado.novo) return "andou";
  if (resultado.saiu !== -1 && posicao >= resultado.saiu) return "andou";
  return "";
}

function desenharLista(id, lista, escolherClasse) {
  const caixa = pegar(id);
  caixa.replaceChildren();
  if (lista.length === 0) caixa.append(criarElemento("span", "", "[ ] lista vazia"));

  const legendas = { novo: "entrou", andou: "andou", sai: "vai sair" };
  lista.forEach((item, posicao) => {
    const classe = escolherClasse(posicao);
    const casa = criarElemento("div", "casa " + classe);
    casa.append(criarElemento("span", "valor", item));
    casa.append(criarElemento("b", "", String(posicao)));
    // O mesmo item visto do fim para o começo: o último é o -1.
    casa.append(criarElemento("span", "", String(posicao - lista.length)));
    if (classe) casa.append(criarElemento("b", "", legendas[classe]));
    caixa.append(casa);
  });
}


/* ----- Os botões, as opções e o primeiro desenho ----- */

function recomecar() {
  listaAntes = null;
  resultado = criarResultado(LISTA_INICIAL, -1, -1, null);
  explicacao = "Embaixo de cada item estão as duas formas de indicar a posição: contando do começo (0, 1, 2...) e do fim (-1, -2...).";
  historico = "";
  desenhar();
}

for (const operacao of OPERACOES) {
  const botao = criarElemento("button", "", operacao.nome);
  botao.type = "button";
  botao.addEventListener("click", () => executar(operacao));
  pegar("operacoes").append(botao);
}

for (const item of ["coxinha", "café", "suco", "bolo", "pizza"]) {
  pegar("item").append(criarElemento("option", "", item));
}

pegar("recomecar").addEventListener("click", recomecar);
recomecar();
