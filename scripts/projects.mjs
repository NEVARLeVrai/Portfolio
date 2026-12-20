import {readFile} from 'node:fs/promises';

const source = await readFile(new URL('../assets/catalog.js', import.meta.url), 'utf8');
const config = JSON.parse(source.slice(source.indexOf('{'), source.lastIndexOf('}') + 1));
const headers = {Accept: 'application/vnd.github+json'};
if (process.env.GH_TOKEN) headers.Authorization = 'Bearer ' + process.env.GH_TOKEN;

async function pages(path) {
  const rows = [];
  for (let page = 1; page <= 100; page++) {
    const url = new URL(path, 'https://api.github.com/');
    url.searchParams.set('per_page', '100');
    url.searchParams.set('page', page);
    const response = await fetch(url, {headers, signal: AbortSignal.timeout(15000)});
    if (!response.ok) throw Error(path + ' returned HTTP ' + response.status);
    const batch = await response.json();
    if (!Array.isArray(batch)) throw Error('Invalid response for ' + path);
    rows.push(...batch);
    if (batch.length < 100) return rows;
  }
  throw Error('Incomplete results for ' + path);
}

// Do not replace the previous feed if any owner could not be enumerated.
const owners = new Map(Object.entries(config.owners));
for (const {login} of await pages('users/NEVARLeVrai/orgs')) {
  if (!owners.has(login)) owners.set(login, 'org');
}
const projects = [];
for (const [owner, group] of owners) {
  const endpoint = group === 'person' ? 'users/' : 'orgs/';
  const rows = await pages(endpoint + encodeURIComponent(owner) + '/repos?type=public');
  for (const repo of rows) {
    const id = repo.full_name;
    if (repo.private !== false || repo.visibility !== 'public' || repo.owner.login !== owner ||
        repo.disabled || !repo.size || repo.name.startsWith('.') || config.hidden.includes(id) ||
        ((repo.archived || repo.fork) && !config.entries[id])) continue;
    projects.push({id, description: repo.description, language: repo.language,
      date: repo.pushed_at || '', fork: repo.fork});
  }
}
if (!projects.length) throw Error('Refusing to publish an empty feed');
projects.sort((a,b) => a.id.localeCompare(b.id));
console.log(JSON.stringify(projects, null, 2));
