// Fecha o menu do celular quando se toca numa seção (ver tema/partials/nav-item.html).
// O tema já o fecha quando o endereço muda. Falta o caso de tocar de novo na mesma
// seção: o endereço continua igual, e o menu ficaria aberto na frente do texto.
document.querySelectorAll('.livro-secoes a').forEach(function (link) {
  link.addEventListener('click', function () {
    const menu = document.getElementById('__drawer');
    if (menu.checked) menu.click();
  });
});
