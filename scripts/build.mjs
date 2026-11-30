// Convert the upstream uBO social-media list to AdGuard syntax for wBlock.
// Usage: node build.mjs [--fetch]   (run from anywhere; paths are repo-relative)
// Hand-written rules in custom/<platform>.txt are appended to the matching platform.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { RawRuleConverter } from '@adguard/agtree';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UPSTREAM_DIR = path.join(ROOT, 'upstream');
const DIST_DIR = path.join(ROOT, 'dist');
const CUSTOM_DIR = path.join(ROOT, 'custom');
const UPSTREAM_RAW = 'https://raw.githubusercontent.com/BevizLaszlo/UBlock-Filters-for-Social-Media/main';
const HOMEPAGE = 'https://github.com/binloan/wblock-filters-for-social-media';
const UPSTREAM = 'https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media';
const SECTION = /^! ----- (\w+) FILTERS -----$/i;
const SECTION_END = /^! ----- END OF (\w+) FILTERS -----$/i;

const overrides = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'overrides.json'), 'utf8'));

async function fetchUpstream() {
  fs.mkdirSync(UPSTREAM_DIR, { recursive: true });
  for (const name of ['filterlist.txt', 'LICENSE']) {
    const res = await fetch(`${UPSTREAM_RAW}/${name}`);
    if (!res.ok) throw new Error(`fetch ${name}: HTTP ${res.status}`);
    const text = (await res.text()).replace(/\r\n/g, '\n');
    fs.writeFileSync(path.join(UPSTREAM_DIR, name), text);
  }
}

// uBO scriptlet names that AdGuard implements under the plain name.
const NATIVE_SCRIPTLETS = ['json-prune', 'json-prune-xhr-response', 'json-prune-fetch-response'];

// agtree keeps uBO's `propsToMatch, url:x` keyword form; AdGuard's signature is positional.
function fixScriptlet(rule) {
  const m = rule.match(/^(.*?)#%#\/\/scriptlet\((.*)\)$/);
  if (!m) return rule;
  const args = [...m[2].matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((a) => a[1]);
  let [name, ...rest] = args;
  if (name.startsWith('ubo-') && NATIVE_SCRIPTLETS.includes(name.slice(4))) name = name.slice(4);
  if (!NATIVE_SCRIPTLETS.includes(name)) return rule;
  if (rest[2] === 'propsToMatch') rest = [rest[0], rest[1] ?? '', rest[3] ?? ''];
  return `${m[1]}#%#//scriptlet(${[name, ...rest].map((a) => `'${a}'`).join(', ')})`;
}

function convertLine(line) {
  if (line in overrides) return overrides[line];
  const { result } = RawRuleConverter.convertToAdg(line);
  return result.map(fixScriptlet);
}

function convert(text) {
  const sections = new Map(); // platform -> rule lines (with comments)
  let current = null;
  const problems = [];
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd();
    const start = line.match(SECTION);
    if (start) { current = start[1].toLowerCase(); sections.set(current, []); continue; }
    if (SECTION_END.test(line)) { current = null; continue; }
    if (!current) continue; // upstream header / spacing outside sections
    const out = sections.get(current);
    if (!line.trim()) { if (out.at(-1) !== '') out.push(''); continue; }
    if (line.startsWith('!')) { out.push(line); continue; }
    try {
      out.push(...convertLine(line));
    } catch (err) {
      problems.push(`${current}: cannot convert: ${line}\n    ${err.message}`);
    }
  }
  return { sections, problems };
}

// Hand-written rules are already AdGuard syntax; check.mjs validates them with the rest.
function customRules(platform) {
  const file = path.join(CUSTOM_DIR, `${platform}.txt`);
  if (!fs.existsSync(file)) return [];
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trimEnd();
  return ['', `! ----- custom rules (${platform}) -----`, ...text.split('\n')];
}

function bodyOf(lines) {
  const trimmed = [...lines];
  while (trimmed.at(-1) === '') trimmed.pop();
  return trimmed.join('\n') + '\n';
}

function header(title, description, bodyHash) {
  const day = new Date().toISOString().slice(0, 10);
  return [
    `! Title: ${title}`,
    `! Description: ${description}`,
    `! Version: ${day}-${bodyHash}`,
    '! Expires: 1 day',
    `! Homepage: ${HOMEPAGE}`,
    `! Source: ${UPSTREAM}`,
    '! License: MIT. (c) 2025 Bevíz László; YouTube Shorts rules (c) 2022 Gijsdev. Converted for wBlock/AdGuard syntax.',
    '',
  ].join('\n');
}

// Write only when the content changed (ignoring the date), so the version line does not churn.
const withoutDate = (text) => text.replace(/^! Version: \d{4}-\d{2}-\d{2}-/m, '! Version: ');

function writeList(file, title, description, body) {
  const hash = crypto.createHash('sha256').update(body).digest('hex').slice(0, 8);
  const target = path.join(DIST_DIR, file);
  const content = `${header(title, description, hash)}\n${body}`;
  if (fs.existsSync(target) && withoutDate(fs.readFileSync(target, 'utf8')) === withoutDate(content)) return false;
  fs.writeFileSync(target, content);
  return true;
}

const pretty = (s) => s.charAt(0).toUpperCase() + s.slice(1);

async function main() {
  if (process.argv.includes('--fetch')) await fetchUpstream();
  const src = fs.readFileSync(path.join(UPSTREAM_DIR, 'filterlist.txt'), 'utf8').replace(/\r\n/g, '\n');
  const { sections, problems } = convert(src);
  if (problems.length) {
    console.error(`Conversion failed for ${problems.length} rule(s):\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  if (!sections.size) {
    console.error('No platform sections found: upstream format changed?');
    process.exit(1);
  }
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const expected = new Set();
  let changed = 0;

  const all = [];
  for (const [platform, upstreamLines] of sections) {
    const lines = [...upstreamLines, ...customRules(platform)];
    expected.add(`${platform}.txt`);
    if (writeList(`${platform}.txt`, `Social Media Distractions: ${pretty(platform)}`,
      `Hides ${pretty(platform)} feed distractions (wBlock / AdGuard syntax).`, bodyOf(lines))) changed++;
    all.push(`! ----- ${platform.toUpperCase()} -----`, ...lines, '');
  }
  expected.add('social-media-distractions.txt');
  if (writeList('social-media-distractions.txt', 'Social Media Distractions',
    'Hides feeds, reels, shorts and recommendations on major social media sites (wBlock / AdGuard syntax).',
    bodyOf(all))) changed++;

  for (const f of fs.readdirSync(DIST_DIR)) {
    if (f.endsWith('.txt') && !expected.has(f)) { fs.unlinkSync(path.join(DIST_DIR, f)); changed++; }
  }
  console.log(`${sections.size} platforms, ${changed} file(s) changed in dist/`);
}

main().catch((err) => { console.error(err); process.exit(1); });
