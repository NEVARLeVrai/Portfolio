// Public metadata only. Curated projects in index.html always take priority.
(() => {
  const section = document.querySelector('#Projets');
  const controls = [...section.querySelectorAll('[data-origin]')];
  const list = section.querySelector('#repository-list');
  const grid = list.querySelector('.repo-items');
  const more = list.querySelector('.more-repos');
  const config = window.portfolioCatalog;
  const featured = new Set([...section.querySelectorAll('a[href^="https://github.com/"]')]
    .map(link => link.pathname.slice(1).toLowerCase()));
  const cacheKey = 'portfolio-repositories-v2';
  let origin = 'org';
  let limit = 4;
  let records = config.snapshot;
  let cached;
  try { cached = JSON.parse(localStorage.getItem(cacheKey)); } catch {}
  if (Array.isArray(cached?.data)) records = cached.data;

  function select(key) {
    origin = key;
    limit = 4;
    for (const button of controls) {
      const current = button.dataset.origin === key;
      button.setAttribute('aria-pressed', String(current));
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      panel.hidden = !current;
      panel.dispatchEvent(new Event('originchange'));
    }
    render();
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
    const link = document.createElement('a');
    link.className = 'repo';
    link.href = 'https://github.com/' + row.id;
    link.target = '_blank';
    link.rel = 'noopener';
    const image = document.createElement('img');
    image.loading = 'lazy';
    image.alt = '';
    image.src = edit.image || 'https://opengraph.githubassets.com/1/' + row.id;
    image.onerror = () => { image.hidden = true; };
    const title = document.createElement('strong');
    title.textContent = edit.title || row.id.split('/')[1];
    const info = document.createElement('span');
    const lang = document.documentElement.lang;
    info.textContent = edit.description?.[lang] || row.description || '';
    const meta = document.createElement('small');
    meta.textContent = [edit.stack || row.language, row.fork ? 'Fork' : '', 'GitHub ↗'].filter(Boolean).join(' · ');
    link.append(image, title, info, meta);
    return link;
  }

  function render() {
    const repos = records.filter(row => /^[\w.-]+\/[\w.-]+$/.test(row.id) && groupOf(row) === origin)
      .sort((a,b) => (config.entries[b.id]?.rank || 0) - (config.entries[a.id]?.rank || 0) ||
        b.date.localeCompare(a.date));
    list.hidden = !repos.length;
    grid.replaceChildren(...repos.slice(0,limit).map(card));
    more.hidden = limit >= repos.length;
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
    const organisations = await pages('users/NEVARLeVrai/orgs').catch(() => []);
    const owners = new Set([...Object.keys(config.owners), ...organisations.map(org => org.login)]);
    const batches = await Promise.all([...owners].map(async owner => {
      try {
        const rows = await pages('users/' + encodeURIComponent(owner) + '/repos');
        return rows.filter(r => !r.private && !r.archived && !r.disabled && r.size && r.owner.login === owner)
          .map(r => ({id:r.full_name,description:r.description,language:r.language,date:r.pushed_at || '',fork:r.fork}));
      } catch {
        return records.filter(r => r.id.startsWith(owner + '/'));
      }
    }));
    records = batches.flat();
    if (!list.contains(document.activeElement)) render();
    try { localStorage.setItem(cacheKey, JSON.stringify({at:Date.now(),data:records})); } catch {}
  }
  controls.forEach(button => button.onclick = () => select(button.dataset.origin));
  more.onclick = () => {
    const first = limit;
    limit += 4;
    render();
    grid.children[first]?.focus({preventScroll:true});
  };
  document.addEventListener('portfolio:language', render);
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    refresh().catch(() => {});
  }, {rootMargin:'350px'});
  observer.observe(section);
  render();
})();
