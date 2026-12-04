#!/usr/bin/env node
/**
 * Les exemples dessinés des guides sont-ils de vraies positions ?
 *
 * Un guide de règles qui montre une grille fausse perd toute crédibilité — et
 * un assistant IA qui le cite la répéterait. Ce contrôle relit les exemples de
 * `src/content/guides/*.ts` (Node lit le TypeScript directement) :
 *
 * - Takuzu : 0, 1 ou `.` ; jamais trois chiffres identiques à la suite, jamais
 *   plus de la moitié de 0 ou de 1 par ligne ; chaque case déduite est forcée,
 *   c'est-à-dire que l'autre chiffre y casserait une règle (triplet, compte,
 *   ligne recopiée) ou rendrait la ligne impossible à compléter.
 * - Tectonic : bloc d'au plus 5 cases, chiffres distincts et au plus égaux à
 *   la taille du bloc, aucun chiffre identique en contact (diagonales comprises).
 *
 * Usage : node scripts/check-guides.mjs
 */

const { TAKUZU_RULES, TAKUZU_PRINTABLE } = await import('../src/content/guides/takuzu.ts');
const { TECTONIC_RULES } = await import('../src/content/guides/tectonic.ts');

let problems = 0;
const fail = (where, message) => {
  console.error(`✗ ${where} — ${message}`);
  problems++;
};

/* ── Takuzu ─────────────────────────────────────────────────────────────── */

function lineOk(line, n) {
  if (/000|111/.test(line)) return false;
  const zeros = [...line].filter((c) => c === '0').length;
  const ones = [...line].filter((c) => c === '1').length;
  return zeros <= n / 2 && ones <= n / 2;
}

/** La ligne partielle peut-elle encore être complétée sans enfreindre les règles ? */
function completable(line, n, others) {
  const i = line.indexOf('.');
  if (i < 0) return lineOk(line, n) && !others.includes(line);
  return ['0', '1'].some((v) => {
    const next = line.slice(0, i) + v + line.slice(i + 1);
    return lineOk(next.replace(/\./g, ''), n) && lineOkPartial(next, n) && completable(next, n, others);
  });
}

function lineOkPartial(line, n) {
  if (/000|111/.test(line)) return false;
  return [...line].filter((c) => c === '0').length <= n / 2 && [...line].filter((c) => c === '1').length <= n / 2;
}

function checkTakuzu(where, block) {
  const n = block.rows[0].length;
  if (n % 2) fail(where, 'largeur impaire');
  block.rows.forEach((row, r) => {
    if (row.length !== n || /[^01.]/.test(row)) fail(where, `ligne ${r + 1} mal formée`);
    if (!lineOkPartial(row, n)) fail(where, `ligne ${r + 1} enfreint les règles`);
  });
  for (const index of block.deduced) {
    const r = Math.floor(index / n);
    const c = index % n;
    const value = block.rows[r]?.[c];
    if (value !== '0' && value !== '1') {
      fail(where, `case déduite ${index} vide`);
      continue;
    }
    // Position avant déduction : toutes les cases déduites de la ligne vidées.
    const before = [...block.rows[r]].map((ch, i) => (block.deduced.includes(r * n + i) ? '.' : ch)).join('');
    const others = block.rows.filter((_, i) => i !== r && !block.rows[i].includes('.'));
    const other = value === '0' ? '1' : '0';
    const flipped = before.slice(0, c) + other + before.slice(c + 1);
    if (lineOkPartial(flipped, n) && completable(flipped, n, others)) {
      fail(where, `la case ${index} n'est pas forcée : ${other} y laisse une solution`);
    }
  }
}

/* ── Tectonic ───────────────────────────────────────────────────────────── */

function checkTectonic(where, block) {
  const h = block.rows.length;
  const w = block.rows[0].length;
  const at = (r, c) => block.rows[r]?.[c];
  const regionAt = (r, c) => block.regions[r][c];
  const sizes = {};
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) sizes[regionAt(r, c)] = (sizes[regionAt(r, c)] ?? 0) + 1;
  for (const [id, size] of Object.entries(sizes)) if (size > 5) fail(where, `bloc ${id} de ${size} cases`);
  const seen = {};
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      const v = at(r, c);
      if (v === '.') continue;
      const id = regionAt(r, c);
      if (Number(v) > sizes[id]) fail(where, `${v} dans le bloc ${id} de ${sizes[id]} cases`);
      seen[id] ??= new Set();
      if (seen[id].has(v)) fail(where, `${v} deux fois dans le bloc ${id}`);
      seen[id].add(v);
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if ((dr || dc) && at(r + dr, c + dc) === v) {
            fail(where, `${v} en contact en (${r + 1}, ${c + 1})`);
          }
        }
      }
    }
  }
  for (const index of block.deduced) {
    if (at(Math.floor(index / w), index % w) === '.') fail(where, `case déduite ${index} vide`);
  }
}

/* ── Parcours ───────────────────────────────────────────────────────────── */

let examples = 0;
for (const guide of [TAKUZU_RULES, TAKUZU_PRINTABLE, TECTONIC_RULES]) {
  for (const [lang, copy] of Object.entries(guide.copy)) {
    copy.sections.forEach((section) => {
      for (const block of section.blocks) {
        const where = `${guide.id} (${lang}) · ${section.title}`;
        if (block.kind === 'takuzu') checkTakuzu(where, block), examples++;
        if (block.kind === 'tectonic') checkTectonic(where, block), examples++;
      }
    });
    if (copy.title.length > 70) fail(`${guide.id} (${lang})`, `titre de ${copy.title.length} caractères (> 70)`);
    if (copy.description.length > 200) fail(`${guide.id} (${lang})`, `description de ${copy.description.length} caractères`);
  }
}

if (problems) {
  console.error(`\n${problems} problème(s) dans les guides.`);
  process.exit(1);
}
console.log(`✓ ${examples} exemples de guides vérifiés`);
