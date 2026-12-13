const toggle = document.querySelector('#menu-toggle');
const menu = document.querySelector('#site-menu');

function closeMenu(returnFocus = false) {
  menu.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  if (returnFocus) toggle.focus();
}

toggle.addEventListener('click', () => {
  const opening = menu.hidden;
  menu.hidden = !opening;
  toggle.setAttribute('aria-expanded', String(opening));
});
menu.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) closeMenu(true);
});
document.addEventListener('focusin', event => {
  if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
});
document.querySelector('#year').textContent = new Date().getFullYear();
