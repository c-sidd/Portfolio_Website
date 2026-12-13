const projectLinks = [...document.querySelectorAll('[data-project]')];
const projectDetails = [...document.querySelectorAll('.project-detail')];

function selectProject(moveFocus = false) {
  const requested = window.location.hash.slice(1);
  const selected = projectDetails.find(project => project.id === requested) || projectDetails[0];
  if (!selected) return;
  projectDetails.forEach(project => { project.hidden = project !== selected; });
  projectLinks.forEach(link => {
    if (link.dataset.project === selected.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `${selected.querySelector('h1').textContent} — Projects — Chandrachud Siddharth`;
  if (moveFocus) selected.querySelector('h1').focus({ preventScroll: true });
}

// Hash routes keep each project shareable and support browser back and forward.
projectLinks.forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const hash = link.getAttribute('href');
  if (window.location.hash !== hash) window.history.pushState(null, '', hash);
  selectProject(true);
  window.scrollTo({ top: 0, behavior: 'instant' });
}));
window.addEventListener('hashchange', () => selectProject(true));
window.addEventListener('popstate', () => selectProject(true));
selectProject();
