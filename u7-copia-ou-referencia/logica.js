/*
  logica.js: a parte de LÓGICA da página "Cópia ou referência?".

  Este arquivo não mexe na tela. Ele guarda os quatro casos do livro e tira
  uma "foto" da memória depois de cada linha  -> função tirarFotos

  A ideia principal: ao chamar uma função, nada é copiado. O parâmetro vira
  mais uma etiqueta no mesmo objeto. Depois disso, a função pode:
    - mudar o próprio objeto (append): a mudança aparece fora;
    - mover só a etiqueta dela (=): fora, nada muda.
*/


/* ==================================================================
   A MEMÓRIA

   global    as etiquetas do programa principal
   local     as etiquetas da função, ou null quando ela não está rodando
   objetos   os valores. A posição na lista é o número do objeto.
   saida     o que já apareceu na tela

   Uma etiqueta guarda só o número do objeto. Se duas etiquetas têm o mesmo
   número, elas estão no MESMO objeto.
   ================================================================== */

function criarMemoria() {
  return { global: {}, local: null, objetos: [], saida: "" };
}

// Cria um objeto novo e devolve o número dele.
function criarObjeto(memoria, valor) {
  memoria.objetos.push(valor);
  return memoria.objetos.length - 1;
}

// Escreve um valor como o Python mostra: 5 ou ['café', 'bolo'].
function escreverValor(valor) {
  if (Array.isArray(valor)) return "[" + valor.map(item => `'${item}'`).join(", ") + "]";
  return String(valor);
}


/* ==================================================================
   OS QUATRO CASOS

   codigo     o programa, uma linha por item
   passos     a ordem em que o Python executa. Cada passo tem:
                linha     a posição da linha no código (a primeira é 0)
                fazer     o que ela muda na memória m
                explica   a explicação
   resposta   qual dos palpites é o certo
   ================================================================== */

const CASOS = [
  {
    titulo: "(a) Um número, com n = n * 2",
    funcao: "dobrar()",
    codigo: [
      "def dobrar(n):",
      "    n = n * 2",
      "    return n",
      "",
      "x = 5",
      "dobrar(x)",
      "print(x)"
    ],
    passos: [
      {
        linha: 4,
        fazer: m => { m.global.x = criarObjeto(m, 5); },
        explica: "O def só guarda a função. A execução começa aqui: a etiqueta x é colada no objeto 5."
      },
      {
        linha: 5,
        fazer: m => { m.local = { n: m.global.x }; },
        explica: "Na chamada, n vira mais uma etiqueta no mesmo objeto de x. Nada foi copiado."
      },
      {
        linha: 1,
        fazer: m => { m.local.n = criarObjeto(m, m.objetos[m.local.n] * 2); },
        explica: "A conta cria um objeto novo, 10, e só a etiqueta n vai para ele. Um número não pode ser alterado."
      },
      {
        linha: 2,
        fazer: m => { m.local = null; },
        explica: "A função devolve 10 e termina, e a etiqueta n desaparece. Ninguém guardou o valor devolvido."
      },
      {
        linha: 6,
        fazer: m => { m.saida = escreverValor(m.objetos[m.global.x]); },
        explica: "A etiqueta x nunca saiu do 5."
      }
    ],
    palpites: ["5", "10"],
    resposta: "5",
    licao: "O sinal de = dentro da função move só a etiqueta local. Para aproveitar o resultado, seria preciso escrever x = dobrar(x)."
  },
  {
    titulo: "(b) Uma lista, com append",
    funcao: "adicionar_item()",
    codigo: [
      "def adicionar_item(pedido, item):",
      "    pedido.append(item)",
      "",
      'meu_pedido = ["café"]',
      'adicionar_item(meu_pedido, "coxinha")',
      "print(meu_pedido)"
    ],
    passos: [
      {
        linha: 3,
        fazer: m => { m.global.meu_pedido = criarObjeto(m, ["café"]); },
        explica: "A etiqueta meu_pedido é colada em uma lista com um item."
      },
      {
        linha: 4,
        fazer: m => { m.local = { pedido: m.global.meu_pedido, item: criarObjeto(m, "coxinha") }; },
        explica: "Na chamada, pedido vira mais uma etiqueta na mesma lista. São dois nomes e uma lista só."
      },
      {
        linha: 1,
        fazer: m => { m.objetos[m.local.pedido].push(m.objetos[m.local.item]); },
        explica: "O append muda o próprio objeto. Como a lista é uma só, meu_pedido também “vê” a coxinha."
      },
      {
        linha: 5,
        fazer: m => {
          m.local = null;
          m.saida = escreverValor(m.objetos[m.global.meu_pedido]);
        },
        explica: "A função terminou e as etiquetas dela sumiram, mas a lista continua mudada."
      }
    ],
    palpites: ["['café']", "['café', 'coxinha']"],
    resposta: "['café', 'coxinha']",
    licao: "O append altera o objeto compartilhado, e a mudança é vista por todas as etiquetas coladas nele."
  },
  {
    titulo: "(c) Uma lista, com pedido = []",
    funcao: "limpar()",
    codigo: [
      "def limpar(pedido):",
      "    pedido = []",
      "",
      'meu_pedido = ["café", "coxinha"]',
      "limpar(meu_pedido)",
      "print(meu_pedido)"
    ],
    passos: [
      {
        linha: 3,
        fazer: m => { m.global.meu_pedido = criarObjeto(m, ["café", "coxinha"]); },
        explica: "A etiqueta meu_pedido é colada em uma lista com dois itens."
      },
      {
        linha: 4,
        fazer: m => { m.local = { pedido: m.global.meu_pedido }; },
        explica: "Na chamada, pedido vira mais uma etiqueta na mesma lista."
      },
      {
        linha: 1,
        fazer: m => { m.local.pedido = criarObjeto(m, []); },
        explica: "Os colchetes criam uma lista nova, vazia, e só a etiqueta pedido vai para ela. A original fica intacta."
      },
      {
        linha: 5,
        fazer: m => {
          m.local = null;
          m.saida = escreverValor(m.objetos[m.global.meu_pedido]);
        },
        explica: "A função terminou. A etiqueta meu_pedido nunca saiu da lista original."
      }
    ],
    palpites: ["[]", "['café', 'coxinha']"],
    resposta: "['café', 'coxinha']",
    licao: "Reatribuir não altera o objeto. Para esvaziar a lista original, o certo seria pedido.clear()."
  },
  {
    titulo: "(d) Uma cópia de propósito, com copy",
    funcao: "simular_com_bolo()",
    codigo: [
      "def simular_com_bolo(pedido):",
      "    simulado = pedido.copy()",
      '    simulado.append("bolo")',
      "    return simulado",
      "",
      'meu_pedido = ["café"]',
      "simulacao = simular_com_bolo(meu_pedido)",
      "print(meu_pedido, simulacao)"
    ],
    passos: [
      {
        linha: 5,
        fazer: m => { m.global.meu_pedido = criarObjeto(m, ["café"]); },
        explica: "A etiqueta meu_pedido é colada em uma lista com um item."
      },
      {
        linha: 6,
        fazer: m => { m.local = { pedido: m.global.meu_pedido }; },
        explica: "Primeiro acontece a chamada: pedido vira mais uma etiqueta na mesma lista."
      },
      {
        linha: 1,
        // Os três pontos criam uma lista nova com os mesmos itens, como o copy().
        fazer: m => { m.local.simulado = criarObjeto(m, [...m.objetos[m.local.pedido]]); },
        explica: "O copy cria outra lista, com os mesmos itens. Agora são dois objetos."
      },
      {
        linha: 2,
        fazer: m => { m.objetos[m.local.simulado].push("bolo"); },
        explica: "O append muda só a cópia. A lista original não é tocada."
      },
      {
        linha: 3,
        fazer: m => {
          m.global.simulacao = m.local.simulado;
          m.local = null;
        },
        explica: "A função devolve a cópia, e a etiqueta simulacao, da linha da chamada, é colada nela."
      },
      {
        linha: 7,
        fazer: m => {
          const original = escreverValor(m.objetos[m.global.meu_pedido]);
          const copia = escreverValor(m.objetos[m.global.simulacao]);
          m.saida = `${original} ${copia}`;
        },
        explica: "São duas listas diferentes, uma para cada etiqueta."
      }
    ],
    palpites: ["['café'] ['café', 'bolo']", "['café', 'bolo'] ['café', 'bolo']"],
    resposta: "['café'] ['café', 'bolo']",
    licao: "Quando a função precisa mexer na lista sem afetar o original, ela trabalha em uma cópia."
  }
];


/* ==================================================================
   EXECUTAR

   Devolve uma lista de fotos: a foto 0 é a memória vazia, a foto 1 é a
   memória depois do primeiro passo, e assim por diante.
   ================================================================== */

function tirarFotos(caso) {
  const memoria = criarMemoria();
  const fotos = [copiarMemoria(memoria)];
  for (const passo of caso.passos) {
    passo.fazer(memoria);
    fotos.push(copiarMemoria(memoria));
  }
  return fotos;
}

// A foto precisa ser uma cópia "até o fundo". Senão, aconteceria aqui o mesmo
// que no caso (b): mudar a memória mudaria também as fotos antigas.
function copiarMemoria(memoria) {
  return structuredClone(memoria);
}
