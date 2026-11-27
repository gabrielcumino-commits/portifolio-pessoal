// Troca de idioma. Os textos ficam em data/pt.json e data/en.json.
//   data-i18n="hero.title"      -> troca o texto do elemento
//   data-i18n-alt="hero.avatarAlt" -> troca o atributo alt
// O HTML já vem em português, então quem não roda JS (ou um buscador) vê o PT.
const SUPPORTED = ['pt', 'en'];
let dict = {};

// "nav.about" -> dict.nav.about
const get = (obj, path) => path.split('.').reduce((o, key) => o?.[key], obj);

function detectLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (SUPPORTED.includes(saved)) return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

async function load(lang) {
  const res = await fetch(`data/${lang}.json`);
  if (!res.ok) throw new Error(`Não foi possível carregar data/${lang}.json`);
  return res.json();
}

function apply(lang) {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = get(dict, el.dataset.i18n);
    if (value != null) el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const value = get(dict, el.dataset.i18nAlt);
    if (value != null) el.setAttribute('alt', value);
  });

  // SEO: título e descrição também mudam com o idioma
  const title = get(dict, 'meta.title');
  if (title) document.title = title;
  const description = get(dict, 'meta.description');
  if (description) {
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
}

export async function setLang(lang) {
  try {
    dict = await load(lang);
  } catch (err) {
    console.error(err);
    return;
  }
  apply(lang);
  try {
    localStorage.setItem('lang', lang);
  } catch {}
}

export async function initI18n() {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => setLang(button.dataset.lang));
  });
  await setLang(detectLang());
}