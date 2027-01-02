// Envia a avaliação da seção para o formulário do Google sem sair da página
// (ver avaliacao em gancho.py).
document.querySelectorAll('.avaliacao form').forEach(function (formulario) {
  const aviso = formulario.nextElementSibling;
  const botao = formulario.querySelector('button');

  formulario.addEventListener('submit', async function (evento) {
    evento.preventDefault();
    botao.disabled = true;
    aviso.textContent = 'Enviando...';
    try {
      // O Google não deixa outra página ler a resposta dele (por isso o no-cors).
      // O erro só aparece aqui quando o envio não sai, como na falta de internet.
      await fetch(formulario.action, {
        method: 'POST',
        mode: 'no-cors',
        credentials: 'omit',
        body: new URLSearchParams(new FormData(formulario)),
      });
      formulario.remove();
      aviso.textContent = 'Obrigado! Sua avaliação foi enviada ao professor.';
    } catch (erro) {
      botao.disabled = false;
      aviso.textContent = 'Não foi possível enviar. Confira a internet e tente de novo.';
    }
  });
});
