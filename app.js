const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu(returnFocus = false) {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
  navigation.classList.remove('is-open');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  navigation.classList.toggle('is-open', !isOpen);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => closeMenu());
});
window.matchMedia('(min-width:1000px)').addEventListener('change', () => closeMenu());
// Project pages and social profile URLs have not been supplied. Their buttons
// intentionally have no navigation; contact telephone and email are live links.

if (document.querySelector('.steps')) initializeProcessStack();

function initializeProcessStack() {
  const processStack = document.querySelector('.steps');
  const processCards = [...processStack.querySelectorAll('.step')];
  const stackingEnabled = window.matchMedia(
    '(max-width: 999px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)',
  );
  const stackInset = 12;
  const stackSpacing = 64;
  let stackFrame = 0;
  const renderedShifts = processCards.map(() => 0);

  function updateProcessStack() {
    stackFrame = 0;
    if (!stackingEnabled.matches) {
      processCards.forEach(card => card.style.removeProperty('--stack-shift'));
      renderedShifts.fill(0);
      return;
    }

    const stackTop = processStack.getBoundingClientRect().top;
    const firstOffset = processCards[0].offsetTop;
    const positions = processCards.map(card => stackTop + card.offsetTop - firstOffset);
    const lastIndex = positions.length - 1;
    const release = Math.max(0, stackInset + lastIndex * stackSpacing - positions[lastIndex]);

    processCards.forEach((card, index) => {
      const shift = Math.max(0, stackInset + index * stackSpacing - positions[index] - release);
      const difference = shift - renderedShifts[index];
      renderedShifts[index] = Math.abs(difference) < 0.4
        ? shift
        : shift - Math.max(-14, Math.min(14, difference * 0.28));
      card.style.setProperty('--stack-shift', `${renderedShifts[index]}px`);
      if (renderedShifts[index] !== shift) scheduleProcessStack();
    });
  }

  function scheduleProcessStack() {
    if (!stackFrame) stackFrame = requestAnimationFrame(updateProcessStack);
  }

  window.addEventListener('scroll', scheduleProcessStack, { passive: true });
  window.addEventListener('resize', scheduleProcessStack);
  stackingEnabled.addEventListener('change', scheduleProcessStack);
  new ResizeObserver(scheduleProcessStack).observe(processStack);
  scheduleProcessStack();
}
