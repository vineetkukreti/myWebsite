'use strict';
(() => {
  const workspaceIndex = location.pathname.lastIndexOf('/work/');
  if (workspaceIndex >= 0) {
    document.querySelectorAll('[data-portfolio-link]').forEach(link => {
      link.href = location.pathname.slice(0, workspaceIndex) + '/';
    });
  }
  const tourVideo = document.querySelector('#showcase video');
  const tourCover = document.querySelector('#play-tour');
  if (tourVideo && tourCover) {
    tourCover.hidden = false;
    tourCover.addEventListener('click', async () => {
      try {
        await tourVideo.play();
      } catch {
        // Leave the native controls available if the browser cannot start playback.
        tourCover.hidden = true;
      }
    });
    tourVideo.addEventListener('play', () => { tourCover.hidden = true; });
    tourVideo.addEventListener('ended', () => {
      tourCover.hidden = false;
      tourCover.setAttribute('aria-label', 'Replay the 30-second project tour');
    });
  }
  const search = document.querySelector('#search');
  const status = document.querySelector('#status');
  const videoOnly = document.querySelector('#has-video');
  const cards = [...document.querySelectorAll('.card')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty');
  let category = 'all';
  // Query parameters preserve a shareable filtered view, including browser back/forward.
  function render(updateURL = true) {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const matches = (category === 'all' || card.dataset.category === category)
        && (status.value === 'all' || card.dataset.status === status.value)
        && (!videoOnly.checked || card.dataset.video === 'true')
        && terms.every(term => card.dataset.search.includes(term));
      card.hidden = !matches;
      shown += Number(matches);
    }
    buttons.forEach(button => {
      const active = button.dataset.filter === category;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    count.textContent = shown === cards.length ? `Showing all ${shown} projects` : `${shown} of ${cards.length} projects`;
    empty.hidden = shown > 0;
    if (updateURL) {
      const url = new URL(location.href);
      for (const [key, value] of [['q', search.value.trim()], ['category', category], ['type', status.value], ['video', videoOnly.checked ? '1' : '']]) {
        if (value && value !== 'all') url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      history.replaceState(null, '', url);
    }
  }
  function restore() {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') || '';
    videoOnly.checked = params.get('video') === '1';
    category = buttons.some(b => b.dataset.filter === params.get('category')) ? params.get('category') : 'all';
    status.value = [...status.options].some(o => o.value === params.get('type')) ? params.get('type') : 'all';
    render(false);
  }
  search.addEventListener('input', () => render());
  status.addEventListener('change', () => render());
  videoOnly.addEventListener('change', () => render());
  buttons.forEach(button => button.addEventListener('click', () => { category = button.dataset.filter; render(); }));
  document.querySelector('#reset').addEventListener('click', () => {
    search.value = ''; videoOnly.checked = false; status.value = 'all'; category = 'all'; render(); search.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
      event.preventDefault(); search.focus();
    }
  });
  window.addEventListener('popstate', restore);
  restore();
})();
