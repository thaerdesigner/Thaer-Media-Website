#!/usr/bin/env node
/* Audits routes of the Thaer Media site with sloplint, on a temporary copy, and sorts the
   findings with references/thaer-gates.json. Usage: thaer-audit.mjs [--worktree] [route ...] */
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const args = process.argv.slice(2);
const worktree = args.includes('--worktree');
const routes = args.filter(a => !a.startsWith('--'));
if (!routes.length) routes.push('/');

const out = mkdtempSync(join(tmpdir(), 'thaer-audit-'));
const site = join(out, 'site');
mkdirSync(site);
const tar = worktree
  ? spawnSync('tar', ['-c', '--exclude=./.git', '--exclude=./.claude', '.'], { cwd: REPO, maxBuffer: 2 ** 30 })
  : spawnSync('git', ['archive', 'HEAD', '--', '.', ':!.claude'], { cwd: REPO, maxBuffer: 2 ** 30 });
if (tar.status !== 0) { console.error(String(tar.stderr)); process.exit(1); }
execFileSync('tar', ['-x', '-C', site], { input: tar.stdout });

/* the browser: puppeteer-core is kept outside the repository */
const pup = join(tmpdir(), 'hallmark-puppeteer');
if (!process.env.HALLMARK_PUPPETEER && !existsSync(join(pup, 'node_modules', 'puppeteer-core'))) {
  mkdirSync(pup, { recursive: true });
  spawnSync('npm', ['i', '--prefix', pup, 'puppeteer-core@25'], { stdio: 'ignore' });
}
const env = { ...process.env, HALLMARK_PUPPETEER: process.env.HALLMARK_PUPPETEER || pup };
const chrome = '/opt/pw-browsers/chromium';
if (!env.CHROME_PATH && existsSync(chrome)) {          // cloud container: Chrome runs as root
  env.CHROME_PATH = join(out, 'chrome.sh');
  writeFileSync(env.CHROME_PATH, `#!/bin/sh\nexec ${chrome} --no-sandbox "$@"\n`);
  chmodSync(env.CHROME_PATH, 0o755);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const fileFor = route => {
  const p = normalize(join(site, decodeURIComponent(route.split(/[?#]/)[0])));
  if (p !== site && !p.startsWith(site + sep)) return null;
  return [p, p + '.html', join(p, 'index.html')].find(f => existsSync(f) && statSync(f).isFile()) || null;
};
const server = createServer((req, res) => {
  const f = fileFor(req.url);
  res.writeHead(f ? 200 : 404, { 'Content-Type': (f && TYPES[extname(f)]) || 'application/octet-stream' });
  res.end(f ? readFileSync(f) : '');
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const gates = JSON.parse(readFileSync(join(HERE, '..', 'references', 'thaer-gates.json'), 'utf8'));
const run = argv => new Promise(done => {
  const p = spawn(process.execPath, [join(HERE, 'sloplint.mjs'), ...argv], { cwd: site, env });
  let so = '', se = '';
  p.stdout.on('data', d => { so += d; }); p.stderr.on('data', d => { se += d; });
  p.on('close', () => done({ so, se }));
});

let failed = false;
for (const route of routes) {
  const page = fileFor(route);
  if (!page) { console.log(`\n== ${route}: not found`); failed = true; continue; }
  const css = [...readFileSync(page, 'utf8').matchAll(/<link\b[^>]*\bhref="([^"]+\.css)(?:\?[^"]*)?"/g)]
    .map(m => m[1]).filter(h => !/^(https?:)?\/\//.test(h))
    .map(h => normalize(h.startsWith('/') ? join(site, h) : join(dirname(page), h))).filter(existsSync);
  /* the source and the served page are linted apart: rendered from disk, the page loses its fonts */
  const [src, live] = await Promise.all([run([page, ...css, '--json']), run(['--url', origin + route, '--render', '--json'])]);
  const se = live.se;
  let all;
  try { all = [...JSON.parse(src.so).findings, ...JSON.parse(live.so).findings]; } catch { console.log(`\n== ${route}: linter failed\n${src.se}${se}`); failed = true; continue; }
  const name = route.replace(/[^\w.-]+/g, '_').replace(/^_|_$/g, '') || 'home';
  if (existsSync(join(site, '.hallmark', 'shots'))) execFileSync('mv', [join(site, '.hallmark', 'shots'), join(out, 'shots-' + name)]);
  writeFileSync(join(out, name + '.json'), JSON.stringify(all, null, 1));
  const group = { open: {}, owner: {}, approved: {} };
  all.forEach(f => {
    const g = group[gates.approved[f.gate] ? 'approved' : gates.owner[f.gate] ? 'owner' : 'open'];
    (g[f.gate] = g[f.gate] || []).push(f);
  });
  const line = ([gate, l]) => `  ${l[0].grade.padEnd(6)} ${gate} x${l.length}  ${String(l[0].file).replace(site + sep, '').replace(origin, '')}:${l[0].line}  ${l[0].evidence.slice(0, 150)}\n         fix: ${l[0].fix}`;
  console.log(`\n== ${route}`);
  console.log(`To fix or confirm:\n${Object.entries(group.open).map(line).join('\n') || '  none'}`);
  console.log(`Owner decides:\n${Object.entries(group.owner).map(([g, l]) => `  ${g} x${l.length}  ${gates.owner[g]}`).join('\n') || '  none'}`);
  console.log(`Approved, ignored: ${Object.entries(group.approved).map(([g, l]) => `${g} x${l.length}`).join(', ') || 'none'}`);
  const note = se.split('\n').find(l => /^render tier/.test(l));
  if (note) console.log(note.replace(/ in \S+\.hallmark\/shots/, ''));
}
console.log(`\nScreenshots and full findings: ${out}`);
server.close();
process.exitCode = failed ? 1 : 0;
