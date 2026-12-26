/*
  tela.js: a parte de TELA da página "Coloque o atendimento em ordem".

  Há duas maneiras de montar a ordem:
    digitar   a pessoa escreve o número de cada passo. Quando todos os números
              estão certos, a lista se reorganiza sozinha;
    arrastar  a pessoa leva o passo até o lugar dele. Os números mudam sozinhos.

  O caminho é sempre o mesmo: a pessoa faz algo, as variáveis ordem e numeros
  mudam, e as funções de desenho atualizam a página.
*/


/* ----- O estado: tudo o que a página precisa lembrar ----- */

// Os passos, de cima para baixo na tela. Eles começam bagunçados.

let ordem = [
  "mostrarCardapio", "calcularTotal", "cumprimentar", "perguntarItem",
  "receberPagamento", "perguntarQuantidade", "despedir", "mostrarTotal"
];

// O número digitado em cada passo. No começo, nenhum passo tem número.
let numeros = apagarNumeros(ordem);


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


/* ----- A lista de passos ----- */

// parouEm é a posição do passo que travou, ou -1.
function desenharAlgoritmo(parouEm) {
  const lista = pegar("algoritmo");
  lista.replaceChildren();     // esvazia a lista antes de desenhar de novo

  ordem.forEach((nome, posicao) => {
    const item = criarElemento("li", posicao === parouEm ? "parou" : "");
    item.dataset.nome = nome;  // guarda no item o nome do passo dele

    const alca = criarElemento("span", "alca", "☰");
    alca.setAttribute("aria-hidden", "true");   // quem usa leitor de tela digita

    item.append(criarCampo(nome), criarElemento("span", "texto", PASSOS[nome].texto), alca);
    prepararArraste(item);
    lista.append(item);
  });
}

// A ordem ou os números mudaram: o resultado antigo não vale mais.
function esconderResultado() {
  pegar("resultado").hidden = true;
  for (const item of pegar("algoritmo").children) item.classList.remove("parou");
}


/* ----- Primeira maneira: digitar os números ----- */

function criarCampo(nome) {
  const campo = criarElemento("input", "numero");
  campo.id = "numero-" + nome;
  campo.value = numeros[nome];
  campo.maxLength = 1;
  campo.inputMode = "numeric";       // no celular, abre o teclado de números
  campo.autocomplete = "off";
  campo.setAttribute("aria-label", `Número do passo: ${PASSOS[nome].texto}`);

  campo.addEventListener("focus", () => campo.select());   // digitar já substitui
  campo.addEventListener("input", () => digitar(nome, campo.value.trim()));
  campo.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") irParaOProximoCampo(campo);
  });
  return campo;
}

function digitar(nome, numero) {
  numeros[nome] = numero;
  esconderResultado();

  if (procurarLivres(numeros).length > 0) {
    // Ainda falta usar algum número. A lista fica parada enquanto a pessoa digita.
    mostrarErros(nome);
    return;
  }

  // Todos os números foram usados, sem repetir: a lista já pode ser reorganizada.
  ordem = ordenarPelosNumeros(numeros);
  desenharAlgoritmo(-1);
  pegar("numero-" + nome).focus();   // o campo foi redesenhado: devolve o cursor a ele
  pegar("aviso").textContent = "Pronto! A lista está na ordem dos seus números.";
}

function irParaOProximoCampo(campo) {
  const campos = [...document.querySelectorAll(".numero")];
  const proximo = campos[campos.indexOf(campo) + 1];
  if (proximo) proximo.focus();
  else pegar("executar").focus();
}


/* ----- O alerta de número repetido ----- */

// Pinta de vermelho todos os campos com erro e mostra um balão em um deles:
// no passo que a pessoa acabou de mudar ou, se ele está certo, no primeiro errado.
function mostrarErros(nomeMudado) {
  const erros = procurarErros(numeros);
  apagarBalao();

  for (const nome of ordem) {
    pegar("numero-" + nome).setAttribute("aria-invalid", nome in erros);
  }

  const nomeDoBalao = nomeMudado in erros ? nomeMudado : ordem.find((nome) => nome in erros);
  if (nomeDoBalao) mostrarBalao(nomeDoBalao, erros[nomeDoBalao]);

  pegar("aviso").textContent = "Falta usar: " + procurarLivres(numeros).join(", ") + ".";
}

function mostrarBalao(nome, texto) {
  const balao = criarElemento("p", "balao", texto);
  balao.id = "balao";
  balao.setAttribute("role", "alert");           // o leitor de tela lê na hora
  const campo = pegar("numero-" + nome);
  campo.setAttribute("aria-describedby", "balao");
  campo.closest("li").append(balao);
}

function apagarBalao() {
  const balao = pegar("balao");
  if (!balao) return;
  balao.closest("li").querySelector(".numero").removeAttribute("aria-describedby");
  balao.remove();
}


/* ----- Segunda maneira: arrastar -----

   O navegador avisa três momentos: o dedo (ou o mouse) desceu, andou e subiu.
   Enquanto ele anda, o passo arrastado acompanha, e os vizinhos por onde ele
   passa trocam de lado para abrir espaço. */

function prepararArraste(item) {
  let arrastando = false;
  let pegouEm = 0;       // distância entre o topo do item e o ponto em que foi pego

  item.addEventListener("pointerdown", (evento) => {
    const naAlca = evento.target.closest(".alca");
    const noCampo = evento.target.closest(".numero");
    // Com o mouse, vale pegar em qualquer lugar do passo, menos no campo.
    // Com o dedo, só na alça ☰: no resto do passo, o dedo serve para rolar a página.
    if (noCampo || evento.button !== 0) return;
    if (evento.pointerType !== "mouse" && !naAlca) return;

    arrastando = true;
    pegouEm = evento.clientY - item.getBoundingClientRect().top;
    item.setPointerCapture(evento.pointerId);   // segue o dedo mesmo fora do item
    item.classList.add("arrastando");
  });

  item.addEventListener("pointermove", (evento) => {
    if (!arrastando) return;
    rolarNaBorda(evento.clientY);
    abrirEspaco(item, evento.clientY);

    // Desenha o passo junto do dedo, e não parado no lugar dele na lista.
    item.style.transform = "";
    const topo = item.getBoundingClientRect().top;
    item.style.transform = `translateY(${evento.clientY - pegouEm - topo}px)`;
  });

  function soltar() {
    if (!arrastando) return;
    arrastando = false;
    item.style.transform = "";
    item.classList.remove("arrastando");
    guardarNovaOrdem(item.dataset.nome);
  }
  item.addEventListener("pointerup", soltar);
  item.addEventListener("pointercancel", soltar);
}

// Troca o passo de lugar com cada vizinho cuja metade o dedo já ultrapassou.
// Quem muda de lugar na página é sempre o vizinho: se o próprio item fosse
// retirado e recolocado, o navegador interromperia o arraste.
function abrirEspaco(item, y) {
  while (item.previousElementSibling && y < meioDe(item.previousElementSibling)) {
    item.after(item.previousElementSibling);
  }
  while (item.nextElementSibling && y > meioDe(item.nextElementSibling)) {
    item.before(item.nextElementSibling);
  }
}

function meioDe(elemento) {
  const caixa = elemento.getBoundingClientRect();
  return caixa.top + caixa.height / 2;
}

// Perto do alto ou do pé da janela, rola a página para alcançar o resto da lista.
function rolarNaBorda(y) {
  if (y < 50) window.scrollBy(0, -12);
  if (y > window.innerHeight - 50) window.scrollBy(0, 12);
}

// Lê a ordem em que os passos ficaram na tela e numera todos de novo.
function guardarNovaOrdem(nome) {
  const itens = [...pegar("algoritmo").children];
  const novaOrdem = itens.map((item) => item.dataset.nome);
  if (novaOrdem.join() === ordem.join()) return;   // voltou para o mesmo lugar

  ordem = novaOrdem;
  numeros = numerarPelaOrdem(ordem);
  pegar("resultado").hidden = true;
  desenharAlgoritmo(-1);
  pegar("aviso").textContent = `“${PASSOS[nome].texto}” agora é o passo ${numeros[nome]}.`;
}


/* ----- O resultado da execução ----- */

function mostrarExecucao() {
  if (procurarLivres(numeros).length > 0) {
    pedirNumeros();
    return;
  }

  const resultado = executar(ordem);
  desenharAlgoritmo(resultado.parouEm);

  const conversa = pegar("conversa");
  conversa.replaceChildren();
  for (const frase of resultado.acontecimentos) {
    conversa.append(criarElemento("li", "", frase));
  }
  if (resultado.parouEm !== -1) {
    const texto = PASSOS[ordem[resultado.parouEm]].texto;
    conversa.append(criarElemento("li", "problema", `✗ ${texto}: ${resultado.problema}`));
  }

  pegar("veredito").replaceChildren(criarVeredito(resultado));
  pegar("resultado").hidden = false;
}

// A ordem ainda não está completa: leva a pessoa ao campo que falta resolver.
function pedirNumeros() {
  const erros = procurarErros(numeros);
  const nome = ordem.find((nome) => nome in erros) || ordem.find((nome) => numeros[nome] === "");
  mostrarErros(nome);
  if (!(nome in erros)) mostrarBalao(nome, "Falta o número deste passo.");
  pegar("numero-" + nome).focus();
}

function criarVeredito(resultado) {
  let classe = "veredito nao";
  let titulo = "";
  let texto = "";

  if (resultado.parouEm !== -1) {
    titulo = `Travou no passo ${resultado.parouEm + 1}`;
    texto = "Os passos estão certos, mas a ordem não. O que precisa acontecer antes deste passo?";
  } else if (resultado.avisos.length > 0) {
    titulo = "Chegou ao fim, mas o atendimento saiu errado";
    texto = resultado.avisos.join(" ") + " Terminar sem travar não garante que o algoritmo está certo.";
  } else {
    classe = "veredito";
    titulo = "Funcionou!";
    texto = "Cada passo encontrou pronto tudo de que precisava. Esta não é a única ordem certa: experimente trocar “item” e “quantidade”.";
  }

  const caixa = criarElemento("div", classe);
  caixa.append(criarElemento("strong", "", titulo), criarElemento("span", "", texto));
  return caixa;
}


/* ----- O que cada botão faz e o primeiro desenho ----- */

pegar("executar").addEventListener("click", mostrarExecucao);

pegar("embaralhar").addEventListener("click", () => {
  ordem = embaralhar(ordem);
  numeros = apagarNumeros(ordem);
  pegar("resultado").hidden = true;
  desenharAlgoritmo(-1);
  pegar("aviso").textContent = "Os passos foram embaralhados.";
});

desenharAlgoritmo(-1);
