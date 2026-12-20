// Public metadata only. Curated projects in index.html always take priority.
(() => {
  const section = document.querySelector('#Projets');
  const controls = [...section.querySelectorAll('[data-origin]')];
  const config = window.portfolioCatalog;
  const featured = new Set([...section.querySelectorAll('a[href^="https://github.com/"]')]
    .map(link => link.pathname.slice(1).toLowerCase()));
  const cacheKey = 'portfolio-repositories-v4';
  let records = config.snapshot;
  let cached;
  try { cached = JSON.parse(localStorage.getItem(cacheKey)); } catch {}
  if (Array.isArray(cached?.data)) records = cached.data;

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
    title.textContent = edit.title || row.id.split('/')[1];
    const info = document.createElement('p');
    info.className = 'portfolio__description';
    const description = document.createElement('span');
    description.textContent = edit.description?.[document.documentElement.lang] || row.description || '';
    info.append(description);
    const stack = [edit.stack || row.language, row.fork ? 'Fork' : ''].filter(Boolean).join(' · ');
    if (stack) info.append((description.textContent ? ' · ' : '') + stack);
    const link = document.createElement('a');
    link.className = 'button';
    link.href = 'https://github.com/' + row.id;
    link.target = '_blank';
    link.rel = 'noopener';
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
      const repos = records.filter(row => /^[\w.-]+\/[\w.-]+$/.test(row.id) && groupOf(row) === button.dataset.origin)
        .sort((a,b) => (config.entries[b.id]?.rank || 0) - (config.entries[a.id]?.rank || 0) ||
          b.date.localeCompare(a.date));
      const key = JSON.stringify(repos.map(row => [row.id, row.language, row.description]));
      if (panel.dataset.listKey === key) continue;
      panel.dataset.listKey = key;
      panel.dispatchEvent(new CustomEvent('repositories', {detail:repos.map(card)}));
    }
  }

  async function pages(path) {
    const data = [];
    for (let page = 1; page <= 10; page++) {
      const res = await fetch('https://api.github.com/' + path + '?per_page=100&page=' + page,
        {credentials:'omit', signal:AbortSignal.timeout(8000)});
      if (!res.ok) throw Error('GitHub ' + res.status);
      const rows = await res.json();
      data.push(...rows);
      if (rows.length < 100) return data;
    }
    throw Error('Incomplete GitHub data');
  }

  async function refresh() {
    if (cached?.data?.length && Date.now() - cached.at < 86400000) return;
    let complete = true;
    const organisations = await pages('users/NEVARLeVrai/orgs').catch(() => {
      complete = false;
      return [];
    });
    const owners = new Set([...Object.keys(config.owners), ...organisations.map(org => org.login)]);
    const batches = await Promise.all([...owners].map(async owner => {
      try {
        const endpoint = config.owners[owner] === 'person' ? 'users/' : 'orgs/';
        const rows = await pages(endpoint + encodeURIComponent(owner) + '/repos');
        return rows.filter(r => !r.private && (!r.archived || config.entries[r.full_name]) && !r.disabled && r.size && r.owner.login === owner)
          .map(r => ({id:r.full_name,description:r.description,language:r.language,date:r.pushed_at || '',fork:r.fork}));
      } catch {
        complete = false;
        return records.filter(r => r.id.startsWith(owner + '/'));
      }
    }));
    records = batches.flat();
    render();
    if (!complete) return;
    try { localStorage.setItem(cacheKey, JSON.stringify({at:Date.now(),data:records})); } catch {}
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
    refresh().catch(() => {});
  }, {rootMargin:'350px'});
  observer.observe(section);
  render();
})();
