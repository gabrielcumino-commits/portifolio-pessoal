// O avatar inclina de leve na direção do mouse.
// Só passa dois números (--mx e --my, de -0.5 a 0.5) para o CSS, que faz o resto.
export function initAvatar() {
  const el = document.querySelector('[data-avatar]');
  if (!el) return;

  // Respeita quem prefere menos movimento e não roda em tela de toque
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(pointer: coarse)').matches;
  if (reduceMotion || touch) return;

  window.addEventListener('pointermove', (e) => {
    el.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    el.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3));
  });
}