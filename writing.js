const articleLinks = [...document.querySelectorAll('[data-article]')];
const articles = [...document.querySelectorAll('.writing-article')];

function selectArticle(moveFocus = false) {
  const requested = window.location.hash.slice(1);
  const selected = articles.find(project => project.id === requested) || articles[0];
  if (!selected) return;
  articles.forEach(project => { project.hidden = project !== selected; });
  articleLinks.forEach(link => {
    if (link.dataset.article === selected.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `${selected.querySelector('h1').textContent} — Writing — Chandrachud Siddharth`;
  const status = document.querySelector('#copy-status');
  if (status) status.textContent = '';
  if (moveFocus) selected.querySelector('h1').focus({ preventScroll: true });
}

// Hash routes keep each project shareable and support browser back and forward.
articleLinks.forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const hash = link.getAttribute('href');
  if (window.location.hash !== hash) window.history.pushState(null, '', hash);
  selectArticle(true);
  window.scrollTo({ top: 0, behavior: 'instant' });
}));
window.addEventListener('hashchange', () => selectArticle(true));
window.addEventListener('popstate', () => selectArticle(true));
selectArticle();


const copyStatus = document.querySelector('#copy-status');
document.querySelectorAll('.copy-article-link').forEach(button => {
  button.addEventListener('click', async () => {
    const article = button.closest('.writing-article');
    const url = new URL(window.location.href);
    url.hash = article.id;
    try {
      await navigator.clipboard.writeText(url.href);
      copyStatus.textContent = 'Article link copied.';
    } catch {
      copyStatus.textContent = 'Copy the article address from your browser’s address bar.';
    }
  });
});
