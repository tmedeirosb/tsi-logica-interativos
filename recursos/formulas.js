// Desenha as fórmulas da página com o KaTeX.
document.querySelectorAll('.formula').forEach(function (el) {
  katex.render(el.textContent, el, {
    displayMode: el.classList.contains('formula-bloco'),
    throwOnError: false
  });
});
