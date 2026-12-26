// Desenha os diagramas com o Mermaid, nas cores que o livro define em cada um.
// A classe se chama "diagrama", e não "mermaid", para o tema não trocar as cores.
mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'default' });
mermaid.run({ querySelector: '.diagrama' }).then(() => {
  document.querySelectorAll('.diagrama').forEach(garantirLeitura);
});

// O Mermaid encolhe o diagrama até caber na tela. Aqui ele só pode encolher até
// 75% do tamanho original, o que deixa a letra com 12 px. Se ainda assim não
// couber, o leitor arrasta o diagrama para o lado.
function garantirLeitura(caixa) {
  const desenho = caixa.querySelector('svg');
  if (!desenho) return;
  desenho.style.minWidth = 0.75 * parseFloat(desenho.style.maxWidth) + 'px';

  const dica = document.createElement('p');
  dica.className = 'diagrama-dica';
  dica.textContent = '↔ Arraste o diagrama para o lado para ver tudo.';
  caixa.after(dica);

  // O diagrama pode passar a caber (ou não) quando a pessoa gira o celular.
  new ResizeObserver(() => {
    const cabe = desenho.getBoundingClientRect().width <= caixa.clientWidth + 1;
    dica.hidden = cabe;
    if (cabe) caixa.removeAttribute('tabindex');
    else caixa.tabIndex = 0;   // permite rolar com as setas do teclado
  }).observe(caixa);
}
