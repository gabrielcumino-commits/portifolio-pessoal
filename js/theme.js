// Alterna entre tema escuro e claro. O tema inicial é aplicado por um script
// no <head> do index.html; aqui só tratamos o clique e salvamos a escolha.
const root = document.documentElement;

export function initTheme() {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;

  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  });
}