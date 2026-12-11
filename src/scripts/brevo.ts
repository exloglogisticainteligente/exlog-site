// Endereço do formulário no Brevo (copiado do "action" do código que o Brevo gerou)
const BREVO_URL =
  'https://3452f6db.sibforms.com/serve/MUIFADWoXatP832bgSNAmENgAMuzuNTdFrezs5PGlytSMLDdGNVCT5CYhOI1inkAZ36z6H0HHanSTtQqv4ZCVcLAsPzrdH-A_2ruLU7M4HTvy-GU88HxH-rlJm1sQuLFdJW-JrYBPkuB4Zhe8MZdkbWpFNgORZP_6Xoo_Fj8SUzAC3m-2ThnTZkINSOz8DlspWVuI3_0JHLA5JnTuA==';

// Procura todos os formulários marcados com data-brevo
const formularios = document.querySelectorAll<HTMLFormElement>('form[data-brevo]');

formularios.forEach((form) => {
  form.addEventListener('submit', async (evento) => {
    // 1) Impede o navegador de sair da página do jeito padrão
    evento.preventDefault();

    const botao = form.querySelector('button');
    const textoOriginal = botao?.textContent ?? '';
    if (botao) {
      botao.disabled = true;
      botao.textContent = 'Enviando...';
    }

    // 2) Junta os dados do formulário e os campos que o Brevo exige
    const dados = new FormData(form);
    dados.append('email_address_check', '');
    dados.append('locale', 'pt');

    try {
      // 3) Envia para o Brevo
      await fetch(BREVO_URL, { method: 'POST', body: dados, mode: 'no-cors' });

      // 4) Deu certo: vai para a página Obrigado
      window.location.href = '/obrigado';
    } catch {
      // 5) Deu errado (sem internet, por exemplo): avisa e libera o botão
      if (botao) {
        botao.disabled = false;
        botao.textContent = textoOriginal;
      }
      let aviso = form.querySelector('.aviso-erro');
      if (!aviso) {
        aviso = document.createElement('p');
        aviso.className = 'aviso-erro';
        aviso.setAttribute('role', 'alert');
        form.append(aviso);
      }
      aviso.textContent = 'Não foi possível enviar agora. Confira sua internet e tente de novo.';
    }
  });
});