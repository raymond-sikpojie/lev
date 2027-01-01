// Mobile menu
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
if (nav && toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

// Light / dark theme toggle (defaults to the device setting)
const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (media.matches ? 'dark' : 'light');
  const label = () => themeToggle.setAttribute('aria-label', current() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  label();
  media.addEventListener('change', label);
  themeToggle.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    label();
  });
}

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// Contact form: sent to Formspree in the background (AJAX).
// Without JavaScript the form still posts to Formspree normally.
const form = document.getElementById('contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const MESSAGES = {
    name: 'Please tell us your name.',
    email: 'Please enter a valid email address.',
    task: 'Please tell us a little about the task.',
  };

  const setStatus = (text, kind) => {
    status.hidden = !text;
    status.textContent = text || '';
    status.dataset.kind = kind || '';
  };

  const setFieldError = (name, message) => {
    const input = form.elements[name];
    const slot = form.querySelector(`[data-error-for="${name}"]`);
    if (input) { if (message) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    if (slot) slot.textContent = message || '';
  };

  // The script shows its own messages, so switch off the browser's
  form.noValidate = true;

  // Pre-select the interest and industry from the link that brought the visitor here,
  // e.g. contact.html?service=enquiries. Older links keep working. Anything unknown is ignored.
  const params = new URLSearchParams(window.location.search);
  const OLD = { accountancy: ['documents', 'accounting'], trades: ['inbox-quotes', 'quotes'] };
  const asked = (params.get('service') || '').trim().toLowerCase();
  const [service, industry] = OLD[asked] || [asked, params.get('industry')];
  const preselect = (select, slug) => {
    const match = slug && [...select.options].find((o) => o.dataset.slug === slug);
    if (match) select.value = match.value;
  };
  preselect(form.elements.service, service);
  preselect(form.elements.industry, industry);

  // Phones use shorter labels. Where the closed dropdown doesn't show the full choice, it's written out below.
  const narrow = window.matchMedia('(max-width: 600px)');
  const ruler = document.createElement('canvas').getContext('2d');
  const showFullChoice = (select) => {
    const note = document.getElementById(`full-${select.name}`);
    const o = select.selectedOptions[0];
    const css = getComputedStyle(select);
    ruler.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    ruler.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
    const room = select.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    const shortened = o.dataset.slug !== 'unsure' && o.text !== o.value;
    const show = Boolean(o.value) && (shortened || ruler.measureText(o.text).width > room);
    note.hidden = !show;
    note.textContent = show ? `You chose: ${o.value}` : '';
  };
  const fitLabels = () => ['service', 'industry'].forEach((name) => {
    const select = form.elements[name];
    [...select.options].forEach((o) => {
      if (!o.dataset.narrow) return;
      o.dataset.label ||= o.text;
      o.text = narrow.matches ? o.dataset.narrow : o.dataset.label;
    });
    showFullChoice(select);
  });
  ['service', 'industry'].forEach((name) => form.elements[name].addEventListener('change', (e) => showFullChoice(e.target)));
  form.addEventListener('reset', () => setTimeout(fitLabels));
  window.addEventListener('resize', fitLabels);
  document.fonts?.ready.then(fitLabels);
  fitLabels();

  // The heading, button and fields follow the interest. Hidden answers stay in the form but aren't sent.
  const KINDS = {
    call: { title: 'Request a free call', intro: 'We’ll email you to agree a time.', done: 'We’ll email you within two working days to agree a time.' },
    sample: { title: 'Request a free sample', intro: 'We only need your contact details. We’ll agree suitable sample material with you separately, so please don’t send documents. Your sample is ready within 3–5 working days of receiving that material. If we’re fully booked, we’ll offer you a later slot first.', done: 'We’ll email you within two working days to agree suitable sample material.' },
  };
  const serviceSelect = form.elements.service;
  const successText = form.querySelector('[data-success-text]');
  const defaults = { title: 'Send an enquiry', button: button.textContent, done: successText.textContent };
  const kind = () => serviceSelect.selectedOptions[0]?.dataset.slug;
  const followInterest = () => {
    const k = KINDS[kind()];
    form.querySelector('[data-form-heading]').textContent = k ? k.title : defaults.title;
    button.textContent = k ? k.title : defaults.button;
    successText.textContent = k ? `${k.done} Check your spam folder if you don’t hear from us.` : defaults.done;
    const intro = form.querySelector('[data-form-intro]');
    intro.hidden = !k;
    intro.textContent = k ? k.intro : '';
    form.querySelector('[data-care-note]').hidden = Boolean(k);
    form.querySelectorAll('[data-task-only]').forEach((el) => {
      el.hidden = kind() === 'sample';
      el.querySelectorAll('input, select, textarea').forEach((f) => { f.disabled = el.hidden; });
    });
  };
  serviceSelect.addEventListener('change', followInterest);
  followInterest();

  // After a successful send, swap the form for a clear thank-you panel
  const success = form.querySelector('.form-success');
  const showSuccess = () => {
    if (!success) { setStatus('Thanks, we’ve received your enquiry. We’ll reply within two working days.', 'success'); return; }
    form.classList.add('is-sent');
    success.hidden = false;
    success.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    success.focus({ preventScroll: true });
  };
  const again = form.querySelector('[data-send-another]');
  if (again) again.addEventListener('click', () => {
    form.classList.remove('is-sent');
    success.hidden = true;
    followInterest();
    form.elements.name.focus();
  });

  const clearErrors = () => Object.keys(MESSAGES).forEach((name) => setFieldError(name, ''));

  // Clear a field's error as soon as the visitor fixes it
  Object.keys(MESSAGES).forEach((name) => {
    const input = form.elements[name];
    if (input) input.addEventListener('input', () => { if (input.checkValidity()) setFieldError(name, ''); });
  });

  // Several ticked boxes go as one line of text, so every choice shows in the notification email
  const enquiry = () => {
    const data = new FormData(form);
    const ways = data.getAll('customer_contact_methods');
    if (ways.length) data.set('customer_contact_methods', ways.join(', '));
    return data;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    setStatus('');

    // Check required fields before sending
    const invalid = Object.keys(MESSAGES).filter((name) => {
      const input = form.elements[name];
      return input && !input.disabled && (!input.value.trim() || !input.checkValidity());
    });
    if (invalid.length) {
      invalid.forEach((name) => setFieldError(name, MESSAGES[name]));
      form.elements[invalid[0]].focus();
      return;
    }

    button.disabled = true;
    const label = button.textContent;
    button.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: enquiry(),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        showSuccess();
        form.reset();
        return;
      }
      // Formspree explains what went wrong, sometimes per field
      const data = await res.json().catch(() => ({}));
      const errors = Array.isArray(data.errors) ? data.errors : [];
      const fieldErrors = errors.filter((err) => err.field && form.elements[err.field]);
      fieldErrors.forEach((err) => setFieldError(err.field, err.message));
      if (fieldErrors.length) {
        form.elements[fieldErrors[0].field].focus();
        setStatus('Please check the highlighted fields.', 'error');
      } else {
        setStatus(errors[0]?.message || 'Sorry, that didn’t send. Your answers are still here. Try again, or email hello@levinnovations.ie.', 'error');
      }
    } catch {
      setStatus('Sorry, that didn’t send. Your answers are still here. Check your connection and try again, or email hello@levinnovations.ie.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

// Tap-to-open lists: open on larger screens, closed (tap to open) on phones.
(() => {
  const lists = document.querySelectorAll('details.acc');
  if (!lists.length) return;
  const phone = window.matchMedia('(max-width: 600px)');
  const sync = () => lists.forEach((d) => {
    d.open = !phone.matches;
    const s = d.querySelector('summary');
    if (s) s.tabIndex = phone.matches ? 0 : -1;
  });
  lists.forEach((d) => d.querySelector('summary')?.addEventListener('click', (e) => { if (!phone.matches) e.preventDefault(); }));
  sync();
  // A link to one service, e.g. services.html#enquiries, opens it on phones too
  const openTarget = () => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target && target.matches('details.acc')) { target.open = true; target.scrollIntoView(); }
  };
  openTarget();
  window.addEventListener('hashchange', openTarget);
  phone.addEventListener('change', sync);
})();
