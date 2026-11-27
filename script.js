(function () {
  const toggle = document.getElementById('lang-toggle');
  const root = document.documentElement;

  function applyLang(lang) {
    document.querySelectorAll('[data-et][data-en]').forEach(function (el) {
      el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-et');
    });
    root.setAttribute('lang', lang);
    toggle.textContent = lang === 'en' ? 'ET' : 'EN';
    try { localStorage.setItem('imetark-lang', lang); } catch (e) {}
  }

  let current = 'et';
  try { current = localStorage.getItem('imetark-lang') || 'et'; } catch (e) {}
  applyLang(current);

  toggle.addEventListener('click', function () {
    current = current === 'et' ? 'en' : 'et';
    applyLang(current);
  });

  const form = document.getElementById('contact-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = encodeURIComponent(document.getElementById('name').value);
    const email = document.getElementById('email').value;
    const message = encodeURIComponent(document.getElementById('message').value);
    const subject = encodeURIComponent('Imetark - kontakt / contact from ' + name);
    const body = encodeURIComponent('From: ' + email + '\n\n') + message;
    window.location.href = 'mailto:jane.doe@example.com?subject=' + subject + '&body=' + body;
  });
})();
