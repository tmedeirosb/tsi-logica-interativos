/*
  logica.js: a parte de LÓGICA da página "Variáveis são etiquetas".

  Este arquivo não mexe na tela. Ele guarda os programas e tira uma "foto" da
  memória depois de cada linha executada  -> função tirarFotos

  A ideia principal: a variável não é uma caixa que contém o valor. O valor
  existe na memória, e a variável é uma etiqueta colada nele.
*/


/* ==================================================================
   OS VALORES
   ================================================================== */

// Cria um valor na memória. O tipo é "int", "float" ou "str".
function criarObjeto(valor, tipo) {
  return { valor: valor, tipo: tipo };
}

// Escreve o valor do jeito que o Python mostra: 4.0, 3 ou 'Ana'.
function escreverObjeto(objeto) {
  if (objeto.tipo === "str") return `'${objeto.valor}'`;
  if (objeto.tipo === "float" && Number.isInteger(objeto.valor)) return objeto.valor + ".0";
  return String(objeto.valor);
}


/* ==================================================================
   OS PROGRAMAS

   Cada linha tem:
     codigo    o texto em Python
     nome      a variável que a linha muda (o print não tem nome)
     fazer     devolve o objeto que vai receber a etiqueta
     mostrar   devolve o texto que o print escreve
     explica   a explicação da linha

   O e das funções são as etiquetas: e.qtd é o objeto com a etiqueta qtd.
   ================================================================== */

const PROGRAMAS = [
  {
    titulo: "Somar 1: quantidade = quantidade + 1",
    linhas: [
      {
        codigo: "quantidade = 2", nome: "quantidade",
        fazer: e => criarObjeto(2, "int"),
        explica: "O Python cria o valor 2 na memória e cola nele a etiqueta quantidade."
      },
      {
        codigo: "quantidade = quantidade + 1", nome: "quantidade",
        fazer: e => criarObjeto(e.quantidade.valor + 1, "int"),
        explica: "Primeiro o lado direito: 2 + 1 cria um valor novo, 3. Depois a etiqueta sai do 2 e vai para o 3. O 2 não virou 3."
      },
      {
        codigo: "print(quantidade)",
        mostrar: e => escreverObjeto(e.quantidade),
        explica: "O print procura a etiqueta quantidade e mostra o valor em que ela está colada."
      }
    ]
  },
  {
    titulo: "Trocar os valores de a e b, com aux",
    linhas: [
      {
        codigo: "a = 5", nome: "a",
        fazer: e => criarObjeto(5, "int"),
        explica: "A etiqueta a é colada no valor 5."
      },
      {
        codigo: "b = 8", nome: "b",
        fazer: e => criarObjeto(8, "int"),
        explica: "A etiqueta b é colada no valor 8."
      },
      {
        codigo: "aux = a", nome: "aux",
        fazer: e => e.a,
        explica: "Nada é copiado: a etiqueta aux é colada no mesmo valor em que a está. Agora o 5 tem duas etiquetas."
      },
      {
        codigo: "a = b", nome: "a",
        fazer: e => e.b,
        explica: "A etiqueta a sai do 5 e vai para o 8. O 5 não se perde, porque aux continua nele."
      },
      {
        codigo: "b = aux", nome: "b",
        fazer: e => e.aux,
        explica: "A etiqueta b vai para o valor de aux, que é o 5. A troca está feita."
      },
      {
        codigo: "print(a, b)",
        mostrar: e => `${escreverObjeto(e.a)} ${escreverObjeto(e.b)}`,
        explica: "Os valores aparecem trocados."
      }
    ]
  },
  {
    titulo: "Trocar os valores de a e b, sem aux (dá errado)",
    linhas: [
      {
        codigo: "a = 5", nome: "a",
        fazer: e => criarObjeto(5, "int"),
        explica: "A etiqueta a é colada no valor 5."
      },
      {
        codigo: "b = 8", nome: "b",
        fazer: e => criarObjeto(8, "int"),
        explica: "A etiqueta b é colada no valor 8."
      },
      {
        codigo: "a = b", nome: "a",
        fazer: e => e.b,
        explica: "A etiqueta a vai para o 8. O 5 ficou sem nenhuma etiqueta: o programa não consegue mais chegar nele."
      },
      {
        codigo: "b = a", nome: "b",
        fazer: e => e.a,
        explica: "Tarde demais: a já está no 8, e b continua no 8."
      },
      {
        codigo: "print(a, b)",
        mostrar: e => `${escreverObjeto(e.a)} ${escreverObjeto(e.b)}`,
        explica: "Aparece 8 8. O valor 5 se perdeu na linha a = b."
      }
    ]
  },
  {
    titulo: "O troco da cantina",
    linhas: [
      {
        codigo: "PRECO_PAO = 4.00", nome: "PRECO_PAO",
        fazer: e => criarObjeto(4, "float"),
        explica: "O nome em maiúsculas avisa: esta é uma constante, não mude o valor dela."
      },
      {
        codigo: "qtd = 3", nome: "qtd",
        fazer: e => criarObjeto(3, "int"),
        explica: "A etiqueta qtd é colada no valor 3."
      },
      {
        codigo: "pago = 20.00", nome: "pago",
        fazer: e => criarObjeto(20, "float"),
        explica: "A etiqueta pago é colada no valor 20.0."
      },
      {
        codigo: "total = qtd * PRECO_PAO", nome: "total",
        fazer: e => criarObjeto(e.qtd.valor * e.PRECO_PAO.valor, "float"),
        explica: "3 * 4.0 cria o valor 12.0. Um int vezes um float dá um float."
      },
      {
        codigo: "troco = pago - total", nome: "troco",
        fazer: e => criarObjeto(e.pago.valor - e.total.valor, "float"),
        explica: "20.0 - 12.0 cria o valor 8.0."
      },
      {
        codigo: "print(troco)",
        mostrar: e => escreverObjeto(e.troco),
        explica: "O print mostra o valor da etiqueta troco."
      }
    ]
  }
];


/* ==================================================================
   EXECUTAR O PROGRAMA

   Devolve uma lista de fotos. A foto 0 é a memória vazia, a foto 1 é a
   memória depois da primeira linha, e assim por diante. Cada foto tem:
     etiquetas   as variáveis, como { a: objeto, b: objeto }
     solto       o valor que perdeu a última etiqueta nesta linha, ou null
     saida       o que já apareceu na tela
   ================================================================== */

function tirarFotos(programa) {
  let etiquetas = {};
  let saida = "";
  const fotos = [{ etiquetas: etiquetas, solto: null, saida: saida }];

  for (const linha of programa.linhas) {
    let solto = null;

    if (linha.mostrar) {
      saida = saida + linha.mostrar(etiquetas);
    } else {
      const objetoAntigo = etiquetas[linha.nome];
      const objetoNovo = linha.fazer(etiquetas);
      // Copia as etiquetas (os três pontos) para não estragar a foto anterior.
      etiquetas = { ...etiquetas };
      etiquetas[linha.nome] = objetoNovo;
      if (objetoAntigo && !temEtiqueta(objetoAntigo, etiquetas)) solto = objetoAntigo;
    }
    fotos.push({ etiquetas: etiquetas, solto: solto, saida: saida });
  }
  return fotos;
}

function temEtiqueta(objeto, etiquetas) {
  return Object.values(etiquetas).includes(objeto);
}

// Os nomes das variáveis, na ordem em que aparecem no programa.
function listarNomes(programa) {
  const nomes = programa.linhas.filter(linha => linha.nome).map(linha => linha.nome);
  return Array.from(new Set(nomes));    // o Set elimina os repetidos
}
