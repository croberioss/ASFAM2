$(document).ready(function () {
  // Máscara do telefone (se o plugin existir)
  if ($.fn.mask) {
    $('#telefone').mask('(00) 00000-0000', { placeholder: '(XX) XXXXX-XXXX' });
  }

  // Validação (se o plugin existir)
  if ($.fn.validate) {
    $('#form-contato').validate({
      rules: {
        nome: { required: true, minlength: 2 },
        email: { required: true, email: true },
        mensagem: { required: true, minlength: 10 }
      },
      messages: {
        nome: 'Por favor, insira seu nome.',
        email: 'Por favor, insira um e-mail válido.',
        mensagem: 'Escreva uma mensagem (mínimo 10 caracteres).'
      },
      submitHandler: function (form, event) {
        event.preventDefault();
        $('#form-feedback').removeClass('d-none');

        // IMPORTANTE:
        // Hoje o site não envia e-mail. Se quiser envio real, você pode usar:
        // - Formspree (mais simples) / EmailJS / um endpoint no Vercel.
        // Eu implemento quando você decidir qual opção usar.

        form.reset();
      }
    });
  }

  // Ativar destaque do menu conforme scroll (leve e opcional)
  const sections = ['sobre','projetos','acoes','transparencia','contato'];
  const navLinks = sections.map(id => document.querySelector(`a.nav-link[href="#${id}"]`));

  function onScroll(){
    const y = window.scrollY + 120;
    let current = null;
    for (const id of sections){
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.offsetTop <= y) current = id;
    }
    navLinks.forEach(a => a?.classList.remove('active'));
    if (current){
      const a = document.querySelector(`a.nav-link[href="#${current}"]`);
      a?.classList.add('active');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});