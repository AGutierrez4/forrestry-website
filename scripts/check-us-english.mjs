#!/usr/bin/env node
// U.S. English check (owner rule, 2026-12-09): no British spelling anywhere a person can read it.
// Shared by forrestry-platform packages/brand/scripts/check-us-english.mjs; copied into every repo as
// scripts/check-us-english.mjs. Do not edit the copies.
//
// Reads: text in quotes that contains a space, JSX/HTML text, comments, Markdown, prompts, emails.
// Skips: code tokens (one word with no spaces, e.g. a stored status 'cancelled' or launch_cancelled),
// identifiers, node_modules, builds, lock files, and archived material. A stored code value that is
// British stays only if it is never shown; the screen must show the U.S. word (e.g. "Canceled").
//
// Usage: node scripts/check-us-english.mjs [--shipping] [dir ...]   (default: the repo). Exit 1 on any finding.
// --shipping (used by every build): only what ships, so docs and notes never block a deploy; the
// tests run the full check, docs included.
// Also in --shipping: the name "StoryBrand" belongs to another company (owner rule, 2026-12-10). Our framework
// is always "BrandStory", in screens, AI instructions, and code that ships.
// Also in --shipping (owner rule, 2026-12-16): no other people's method names. "They Ask, You Answer", "TAYA",
// "Marcus Sheridan", and "Big 5" belong to someone else; AudienceAnswered describes its method in plain words.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const IS = '(e|ed|es|ing|ation|ations|er|ers)';
const IZE = ['organ', 'real', 'recogn', 'priorit', 'custom', 'optim', 'personal', 'summar', 'emphas', 'categor', 'minim', 'maxim', 'util', 'apolog', 'author', 'final', 'standard', 'visual', 'normal', 'initial', 'serial', 'synchron', 'special', 'familiar', 'memor', 'critic', 'capital', 'monet', 'modern', 'stabil', 'central', 'local', 'global', 'digital', 'harmon', 'sanit', 'token', 'random', 'character', 'energ', 'jeopard', 'legal', 'neutral', 'penal', 'subsid', 'sympath', 'vandal', 'commercial', 'mobil', 'optimis'];
const WORDS = [
  'colour\\w*', 'favour\\w*', 'behaviour\\w*', 'honour\\w*', 'labour\\w*', 'neighbour\\w*', 'flavour\\w*', 'humour\\w*', 'rumour\\w*', 'vapour\\w*', 'odour\\w*', 'armour\\w*', 'savour\\w*', 'endeavour\\w*', 'harbour\\w*', 'parlour\\w*', 'splendour', 'vigour', 'valour', 'ardour',
  'centre[sd]?', 'centring', 'metre[s]?', 'litre[s]?', 'theatre[s]?', 'fibre[s]?', 'calibre', 'sabre', 'spectre', 'lustre',
  ...IZE.map((w) => `${w}is${IS}`),
  'analys(e|ed|ing)', 'paralys(e|ed|es|ing)', 'catalys(e|ed|es|ing)',
  'enrol', 'enrols', 'enrolment\\w*', 'cancell(ed|ing)', 'travell(ed|ing|er|ers)', 'labell(ed|ing)', 'modell(ed|ing)', 'levell(ed|ing)', 'signall(ed|ing)', 'channell(ed|ing)', 'fuelled', 'fuelling', 'counsell(ed|ing|or|ors)', 'totalled', 'marvell(ed|ing|ous)', 'jewellery',
  'fulfil', 'fulfils', 'fulfilment', 'instalment\\w*', 'licence[sd]?', 'defence', 'offence', 'pretence', 'practis(e|ed|es|ing)',
  'catalogue[sd]?', 'analogue', 'programme[sd]?', 'cheque[sd]?', 'grey(ed|ing|ish)?', 'whilst', 'amongst', 'learnt', 'spelt', 'dreamt', 'judgement\\w*', 'ageing', 'aluminium', 'mould\\w*', 'plough\\w*', 'tyre[sd]?', 'kerb', 'storey', 'artefact\\w*', 'manoeuvr\\w*', 'sceptic\\w*', 'cosy', 'pyjamas', 'aeroplane\\w*', 'draught\\w*',
];
const BRITISH = new RegExp(`\\b(${WORDS.join('|')})\\b`, 'gi');
// Proper names that are spelled this way on purpose (product/color names customers chose).
// Another company's trademark: never in anything that ships (owner rule 2026-12-10). Write BrandStory.
const TRADEMARK = /\bStory ?Brand\b/g;
const METHOD_NAMES = /\b(TAYA|They Ask,? ?You Answer|Marcus Sheridan|Big ?5|Big Five)\b/gi;
const ALLOWED = [/Sniper Grey/i, /Greystone/i, /Greyhound/i, /\bus-english-ok\b/];
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.git', '.vercel', '.astro', '.next', 'coverage', '.turbo', 'experiments', 'blog-archive', 'inspiration', 'design-inspiration', 'reference', 'screens', 'generated-samples', '.kiro-reference']);
const SKIP_FILES = new Set(['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'check-us-english.mjs']);
const CODE = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.jsx']);
const TEXT = new Set(['.md', '.mdx', '.html', '.astro', '.txt', '.yml', '.yaml']);

/** The readable parts of a code file: strings with a space, JSX text, comments. Line numbers kept. */
function readable(src, ext) {
  const out = [];
  const lineAt = (i) => src.slice(0, i).split('\n').length;
  const push = (text, at) => { if (/\s/.test(text.trim()) || /[.!?]$/.test(text.trim())) out.push({ text, line: lineAt(at) }); };
  const re = ext === '.sql'
    ? /--[^\n]*|\/\*[\s\S]*?\*\/|'(?:[^']|'')*'/g
    : /\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|>([^<>{}]*[A-Za-z][^<>{}]*)</g;
  for (const m of src.matchAll(re)) {
    const t = m[1] ?? m[0];
    // "> ... <" between code (a comparison, generics) is not screen text.
    if (m[1] !== undefined && /[;=]|\?\s|=>|\]\s*=|useState/.test(m[1])) continue;
    if (/^(\/\/|\/\*|--)/.test(t)) out.push({ text: t, line: lineAt(m.index) }); // comments: always read
    // Code inside template text (${...}) is not text; a stored value compared there is fine.
    else push(t.startsWith('`') ? t.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, ' ') : t, m.index);
  }
  return out;
}

export function scan(roots, { shipping = false } = {}) {
  const findings = [];
  const walk = (dir, root) => {
    for (const name of readdirSync(dir)) {
      if (SKIP_DIRS.has(name) || (name.startsWith('.') && name !== '.kiro')) continue;
      if (shipping && (['docs', '.kiro', 'test', 'tests', '__tests__', 'scripts', 'samples', 'migrations'].includes(name) || /\.(md|mdx|txt)$/.test(name) || /\.test\.[jt]sx?$/.test(name))) continue;
      const p = join(dir, name);
      let st; try { st = statSync(p); } catch { continue; }
      if (st.isDirectory()) { walk(p, root); continue; }
      const ext = extname(name);
      if (SKIP_FILES.has(name) || !(CODE.has(ext) || TEXT.has(ext) || ext === '.sql' || ext === '.json')) continue;
      if (st.size > 2_000_000) continue;
      const src = readFileSync(p, 'utf8');
      const parts = TEXT.has(ext) ? src.split('\n').map((text, i) => ({ text, line: i + 1 }))
        : ext === '.json' ? [...src.matchAll(/"((?:\\.|[^"\\])*\s(?:\\.|[^"\\])*)"/g)].map((m) => ({ text: m[1], line: src.slice(0, m.index).split('\n').length }))
        : readable(src, ext);
      for (const { text, line } of parts) {
        for (const m of text.matchAll(BRITISH)) {
          const around = text.slice(Math.max(0, m.index - 20), m.index + m[0].length + 20);
          if (ALLOWED.some((a) => a.test(around)) || ALLOWED.some((a) => a.test(text))) continue;
          findings.push(`${relative(root, p)}:${line}: "${m[0]}" in: ${text.trim().slice(0, 120)}`);
        }
        if (shipping) for (const m of text.matchAll(TRADEMARK)) {
          if (ALLOWED.some((x) => x.test(text))) continue;
          findings.push(`${relative(root, p)}:${line}: "${m[0]}" is another company's name; write BrandStory. In: ${text.trim().slice(0, 120)}`);
        }
        if (shipping) for (const m of text.matchAll(METHOD_NAMES)) {
          if (ALLOWED.some((x) => x.test(text))) continue;
          findings.push(`${relative(root, p)}:${line}: "${m[0]}" is someone else's method name; describe it in plain words. In: ${text.trim().slice(0, 120)}`);
        }
      }
    }
  };
  for (const r of roots) walk(r, r);
  return findings;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2); const shipping = args.includes('--shipping');
  const dirs = args.filter((a) => a !== '--shipping');
  const f = scan(dirs.length ? dirs : [process.cwd()], { shipping });
  if (f.length) {
    console.error(`U.S. English check: ${f.length} finding${f.length === 1 ? '' : 's'}. Use U.S. spelling (color, center, canceled, organize, enrollment, gray, ...) always write BrandStory, never StoryBrand, and never use other people's method names (They Ask, You Answer, TAYA, Marcus Sheridan, Big 5).\n` + f.join('\n'));
    process.exit(1);
  }
  console.log('U.S. English check: no British spellings found.');
}
