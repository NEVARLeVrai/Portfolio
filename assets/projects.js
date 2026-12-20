// Public metadata only. Curated projects in index.html always take priority.
(() => {
  const section = document.querySelector('#Projets');
  const controls = [...section.querySelectorAll('[data-origin]')];
  const config = window.portfolioCatalog;
  const featured = new Set([...section.querySelectorAll('a[href^="https://github.com/"]')]
    .map(link => link.pathname.slice(1).toLowerCase()));
  const cacheKey = 'portfolio-repositories-v6';
  let records = config.snapshot;
  let cached;
  try { cached = JSON.parse(localStorage.getItem(cacheKey)); } catch {}
  const valid = rows => Array.isArray(rows) && rows.length > 0 && rows.every(row =>
    typeof row?.id === 'string' && /^[\w.-]+\/[\w.-]+$/.test(row.id) &&
    typeof row.date === 'string' && typeof row.fork === 'boolean');
  if (valid(cached?.data)) records = cached.data;

  function updateHeading(key) {
    const group = section.querySelector('[data-origin="org"] span');
    const subtitle = section.querySelector('.section__subtitle');
    const teams = records.some(row => groupOf(row) === 'org' && !row.id.startsWith('N-Zik-Group/'));
    group.dataset.translate = teams ? 'origin-group' : 'origin-org';
    subtitle.dataset.translate = key === 'org'
      ? (teams ? 'context-group' : 'projects-subtitle')
      : 'context-' + key;
    if (window.languageSystem) {
      for (const element of [group, subtitle]) {
        element.textContent = window.languageSystem.translateText(element.dataset.translate);
      }
    }
  }

  function select(key) {
    updateHeading(key);
    for (const button of controls) {
      const current = button.dataset.origin === key;
      button.setAttribute('aria-pressed', String(current));
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      panel.hidden = !current;
      panel.dispatchEvent(new Event('originchange'));
    }
  }

  function groupOf(row) {
    const [owner, name] = row.id.split('/');
    const edit = config.entries[row.id];
    if (!name || name.startsWith('.') || featured.has(row.id.toLowerCase()) ||
        config.hidden.includes(row.id) || (row.fork && !edit)) return null;
    return edit?.group || config.owners[owner] || 'org';
  }

  // Only pair public, visible repositories in the same owner and gallery.
  function groupSources(rows) {
    const byId = new Map(rows.map(row => [row.id.toLowerCase(), row]));
    const paired = new Set();
    const cards = [];
    for (const row of rows) {
      if (paired.has(row.id)) continue;
      const base = row.id.replace(/-(main|daniels)$/i, '');
      const team = byId.get(base.toLowerCase() + '-main');
      const personal = byId.get(base.toLowerCase() + '-daniels');
      if (base === row.id || !team || !personal) {
        cards.push(row);
        continue;
      }
      paired.add(team.id);
      paired.add(personal.id);
      cards.push({...team, personal: personal.id});
    }
    return cards;
  }

  function card(row) {
    const edit = config.entries[row.id] || {};
    const slide = document.createElement('article');
    slide.className = 'portfolio__content grid swiper-slide';
    slide.dataset.repository = row.id;
    const image = document.createElement('img');
    image.className = 'project-cover';
    image.loading = 'lazy';
    image.alt = '';
    image.src = 'https://opengraph.githubassets.com/1/' + row.id;
    const data = document.createElement('div');
    data.className = 'portfolio__data';
    const title = document.createElement('h3');
    title.className = 'portfolio__title';
    const name = row.id.split('/')[1];
    title.textContent = edit.title || (row.personal ? name.replace(/-main$/i, '').replaceAll('-', ' ') : name);
    const info = document.createElement('p');
    info.className = 'portfolio__description';
    const description = document.createElement('span');
    description.textContent = edit.description?.[document.documentElement.lang] || row.description || '';
    info.append(description);
    const stack = [edit.stack || row.language, row.fork ? 'Fork' : ''].filter(Boolean).join(' · ');
    if (stack) info.append((description.textContent ? ' · ' : '') + stack);
    const link = document.createElement(row.personal ? 'button' : 'a');
    link.className = 'button';
    const url = 'https://github.com/' + row.id;
    if (row.personal) {
      const dialog = document.getElementById('sources-pair');
      link.type = 'button';
      link.setAttribute('aria-haspopup', 'dialog');
      link.setAttribute('aria-controls', dialog.id);
      link.onclick = () => {
        dialog.querySelector('h3').textContent = title.textContent;
        dialog.querySelector('[data-translate="team-code"]').href = url;
        dialog.querySelector('[data-translate="my-version"]').href = 'https://github.com/' + row.personal;
        dialog.showModal();
      };
    } else {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
    }
    link.dataset.translate = 'project-code';
    link.textContent = section.querySelector('[data-translate="project-code"]').textContent;
    data.append(title, info, link);
    slide.append(image, data);
    return slide;
  }

  function render() {
    updateHeading(controls.find(button => button.getAttribute('aria-pressed') === 'true').dataset.origin);
    for (const button of controls) {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const repos = groupSources(records.filter(row => /^[\w.-]+\/[\w.-]+$/.test(row.id) && groupOf(row) === button.dataset.origin))
        .sort((a,b) => (config.entries[b.id]?.rank || 0) - (config.entries[a.id]?.rank || 0) ||
          b.date.localeCompare(a.date));
      const key = JSON.stringify(repos.map(row => [row.id, row.personal, row.language, row.description]));
      if (panel.dataset.listKey === key) continue;
      panel.dataset.listKey = key;
      panel.dispatchEvent(new CustomEvent('repositories', {detail:repos.map(card)}));
    }
  }

  async function refresh() {
    // One static request per visit, independent of the visitor's GitHub API quota.
    try {
      const response = await fetch('https://raw.githubusercontent.com/NEVARLeVrai/Portfolio/refs/heads/project-feed/projects.json',
        {credentials:'omit', cache:'no-cache', signal:AbortSignal.timeout(8000)});
      if (!response.ok) return;
      const data = await response.json();
      if (!valid(data)) return;
      records = data;
      render();
      try { localStorage.setItem(cacheKey, JSON.stringify({data})); } catch {}
    } catch {
      // The last valid catalogue or the bundled snapshot is already displayed.
    }
  }

  controls.forEach(button => button.onclick = () => select(button.dataset.origin));
  document.addEventListener('portfolio:language', () => {
    section.querySelectorAll('[data-repository]').forEach(slide => {
      const edit = config.entries[slide.dataset.repository];
      const text = edit?.description?.[document.documentElement.lang];
      if (text) slide.querySelector('.portfolio__description span').textContent = text;
    });
  });
  function unavailable(image) {
    if (!image.matches('img.project-cover')) return;
    const fallback = document.createElement('div');
    fallback.className = 'project-cover unavailable';
    fallback.textContent = image.src.split('/').slice(-2).join(' / ');
    image.replaceWith(fallback);
  }
  section.addEventListener('error', event => unavailable(event.target), true);
  section.querySelectorAll('img.project-cover').forEach(image => {
    if (image.complete && !image.naturalWidth) unavailable(image);
  });
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    refresh();
  }, {rootMargin:'350px'});
  observer.observe(section);
  render();
})();
