(() => {
  const root = document.documentElement;
  root.classList.add('js');

  const button = document.getElementById('menu-button');
  const nav = document.getElementById('site-nav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      button.focus();
    }
  });
  window.closeSiteMenu = () => setMenu(false);

  // Called on load, and again by the single-file preview when it swaps pages.
  window.setUpContactForm = (topic) => {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const status = document.getElementById('form-status');
    const submit = document.getElementById('submit');
    const { topic: select, email, consent } = form.elements;
    if ([...select.options].some((o) => o.value && o.value === topic)) select.value = topic;

    const rules = [
      [select, () => (select.value ? '' : 'Choose a topic.')],
      [email, () => {
        if (!email.value.trim()) return 'Enter your email address.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Enter a full email address, like name@example.org.';
      }],
      [consent, () => (consent.checked ? '' : 'Tick this box so we can reply to you.')],
    ];
    const check = ([field, rule]) => {
      const message = rule();
      document.getElementById(`${field.id}-error`).textContent = message;
      if (message) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
      return !message;
    };
    // Clear an error as soon as the field is right. Waiting until the field loses
    // focus would move the page under the visitor's next click.
    rules.forEach((r) => r[0].addEventListener('input', () => r[0].hasAttribute('aria-invalid') && !r[1]() && check(r)));

    const say = (message, failed = false) => {
      status.classList.toggle('failed', failed);
      status.textContent = message;
    };
    let pending = false;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (pending) return;
      say('');
      const bad = rules.filter((r) => !check(r));
      if (bad.length) return bad[0][0].focus();

      const { endpoint } = form.dataset;
      if (!endpoint) return say('Preview complete. No request was sent.');

      pending = true;
      submit.setAttribute('aria-disabled', 'true');
      say('Sending your request…');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: select.value, email: email.value.trim(), consent: true }),
          signal: AbortSignal.timeout(20000),
        });
        const data = await res.json();
        if (res.ok && data.result === 'saved') {
          form.reset();
          say(data.message);
        } else say(data.message || 'Your request was not sent. Please try again.', true);
      } catch {
        say('We could not confirm that your request was sent. Check your connection and try again.', true);
      } finally {
        pending = false;
        submit.removeAttribute('aria-disabled');
      }
    });
  };
  window.setUpContactForm(new URLSearchParams(location.search).get('topic'));
})();
