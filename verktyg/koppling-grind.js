/* koppling-grind.js — KOPPLINGS-LÅSET. Grindens fjärde ben (vid sidan av facit-diff, spec-villkor,
   elevtext-låset). Två krav, åt varsitt håll:
   ────────────────────────────────────────────────────────────────────────────────────────────────
   FRAMÅT  — varje TEST-generator måste peka på en godkänd öva- eller drill-grupp (js/data/ova-
             koppling.js). En generator utan koppling faller bygget: den prövar något ingen övar.
   BAKÅT   — varje MASTERY-nyckel som en drill/övning skriver till måste motsvara en nod som finns i
             taxonomin. Loggas evidens till ett id utan kartcell (som fantomen begrepp-as) faller
             bygget: eleven övar och evidensen försvinner. Samma sorts kontroll som elevtext-registret,
             riktad mot LOGGNINGEN i stället för mot orden — den hade fångat begrepp-as innan någon letat.
   DEEPLINK — varje SURFAT färdighetskort (lövnod med visning) måste ha en drill-renderare för sitt
             id-PREFIX i rätt ram: k1 → OVNING_RENDERS[prefix][formåga], k2 → K2_DRILL[prefix]. OCH
             delkapitlens hub måste härleda ko ur id-prefixet, inte n.parent. Det var det som brast när
             25 noder plattades ut i Familj 4: korten skickade parent (del-nyckel) som ingen renderare
             har → tyst startsida. Den här kontrollen hade fångat alla 28 trasiga korten före ett klick.

   LÄNKEN  — varje lov i provfilerna ger ett mål för länken efter provet (verktyg/lov-mal.js), och
             js/data/lov-mal.js är aktuell (Joachim 2026-12-24).

   Kör:  node verktyg/koppling-grind.js            (alla kraven; exit 1 om något brister)
         node verktyg/koppling-grind.js --bakat    (bara bakåt: mastery-nycklar → taxonomi)
         node verktyg/koppling-grind.js --framat   (bara framåt: generator → öva/drill)
         node verktyg/koppling-grind.js --deeplink (bara deeplink: färdighetskort → drill-renderare)
         node verktyg/koppling-grind.js --lank     (bara länken efter provet: lov → mål)

   Noll nätväg. Ingen källfil ändras. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = p => fs.existsSync(path.join(ROOT, p));

// ── Taxonomins verkliga noder + koId:n ─────────────────────────────────────────────────────────
function taxonomi() {
  const noder = new Set(), koIds = new Set();
  for (const f of ['js/data/k1-taxonomi.js', 'js/data/k2-taxonomi.js', 'js/data/k3-taxonomi.js']) {
    (read(f).match(/"id":\s*"([^"]+)"/g) || []).forEach(m => {
      const id = m.match(/"id":\s*"([^"]+)"/)[1];
      noder.add(id); koIds.add(id.split(':')[0]);
    });
  }
  return { noder, koIds };
}

// ── Alla filer där drillar/övningar/generatorer loggar ──────────────────────────────────────────
function loggFiler() {
  const list = [];
  for (const d of ['js/motor/metod', 'js/motor/blad', 'js/motor/potens', 'js/motor/ovamer']) {
    const abs = path.join(ROOT, d);
    if (fs.existsSync(abs)) for (const f of fs.readdirSync(abs)) if (f.endsWith('.js')) list.push(d + '/' + f);
  }
  for (const f of fs.readdirSync(path.join(ROOT, 'js/motor'))) if (/^ak9.*\.js$/.test(f)) list.push('js/motor/' + f);
  for (const r of ['ak7-k1-ram.html', 'ak7-k2-ram.html', 'ak7-k3-ram.html', 'ak8-k1-ram.html']) list.push(r);
  return list;
}

// ── BAKÅT: mastery-nycklar → taxonomi ───────────────────────────────────────────────────────────
function bakat(tax) {
  const brott = [];
  for (const f of loggFiler()) {
    const t = read(f);
    // 1. getTutorScore('koId', 'formaga') — koId måste vara en verklig nod-koId
    let m; const re1 = /getTutorScore\(\s*'([^']+)'\s*,\s*'([^']+)'\s*\)/g;
    while ((m = re1.exec(t))) { if (!tax.koIds.has(m[1])) brott.push({ f, typ: 'getTutorScore', id: m[1] + ':' + m[2], koId: m[1] }); }
    // 2. Färdighetsträningens item-lista {ko:'X', f:'Y'} — X:Y måste vara en verklig nod
    const re2 = /\{\s*ko:\s*'([^']+)'\s*,\s*f:\s*'([^']+)'\s*\}/g;
    while ((m = re2.exec(t))) { const nod = m[1] + ':' + m[2]; if (!tax.noder.has(nod)) brott.push({ f, typ: 'övningsitem', id: nod, koId: m[1] }); }
    // 3. loggaForsok('nodeId', ...) — nodeId måste vara en verklig nod
    const re3 = /loggaForsok\(\s*'([^']+)'/g;
    while ((m = re3.exec(t))) { if (!tax.noder.has(m[1]) && m[1].indexOf(':') >= 0) brott.push({ f, typ: 'loggaForsok', id: m[1], koId: m[1].split(':')[0] }); }
    // 4. GEN_NOD-värden — provbyggaren loggar testevidens via loggaForsok(GEN_NOD[gen]); varje värde måste vara en nod
    const gn = t.match(/GEN_NOD\s*=\s*\{([\s\S]*?)\n\s*\};/);
    if (gn) { const re4 = /'([^']+)'\s*:\s*'([^']+)'/g; let g; while ((g = re4.exec(gn[1]))) { if (!tax.noder.has(g[2])) brott.push({ f, typ: 'GEN_NOD', id: g[2], koId: g[2].split(':')[0] }); } }
  }
  // unika fantom-koId:n
  const fantomKo = [...new Set(brott.map(b => b.koId).filter(k => !tax.koIds.has(k)))];
  return { brott, fantomKo };
}

// ── Noder som redan tränas av en DRILL (Färdighetsträningens item-lista + OVNING_RENDERS) ────────
function drillTackta(tax, ramText) {
  const set = new Set();
  for (const m of ramText.matchAll(/\{\s*ko:\s*'([^']+)'\s*,\s*f:\s*'([^']+)'\s*\}/g)) {
    const nod = m[1] + ':' + m[2]; if (tax.noder.has(nod)) set.add(nod);
  }
  const ovn = ramText.match(/OVNING_RENDERS\s*=\s*\{([\s\S]*?)\n\s*\};/);
  if (ovn) for (const m of ovn[1].matchAll(/'([^']+)'\s*:\s*\{([^}]*)\}/g)) {
    for (const fm of m[2].matchAll(/([\w-]+)\s*:/g)) { const nod = m[1] + ':' + fm[1]; if (tax.noder.has(nod)) set.add(nod); }
  }
  return set;
}

// ── FRAMÅT: varje generator prövar bara det som övas (blad eller drill) ──────────────────────────
// Omfång nu: sjuans k1 (delkapitel inventerat). Övriga rams läggs till när de inventeras.
function framat(tax) {
  const regPath = 'js/data/ova-koppling.js';
  if (!exists(regPath)) return { saknasReg: true, saknar: [], doda: [] };
  const KOPP = (function () { const w = {}; const vm = require('vm'); const ctx = { window: w }; vm.createContext(ctx); vm.runInContext(read(regPath), ctx); return w.OVA_KOPPLING || {}; })();
  const ram = read('ak7-k1-ram.html');
  const drill = drillTackta(tax, ram);
  // generator → nod ur GEN_NOD
  const gn = ram.match(/GEN_NOD\s*=\s*\{([\s\S]*?)\n\s*\};/);
  const genNod = {};
  if (gn) for (const m of gn[1].matchAll(/'([^']+)'\s*:\s*'([^']+)'/g)) genNod[m[1]] = m[2];
  const saknar = [];
  Object.keys(genNod).forEach(g => {
    const nod = genNod[g];
    if (drill.has(nod)) return;            // tränas av en drill → kopplad, ingen rad behövs
    if (KOPP[g]) return;                   // deklarerad blad-koppling (existens kollas nedan)
    saknar.push(g + ' → ' + nod);
  });
  // döda blad-kopplingar: bladfilen finns inte
  const doda = [];
  Object.keys(KOPP).forEach(g => {
    const ref = String(KOPP[g] || ''); const del = ref.split(':');
    if (del[0] === 'blad' && del[1] && !exists('js/motor/blad/' + del[1] + '.js')) doda.push({ g, ref, why: 'bladfil saknas' });
  });
  return { saknar: saknar.sort(), doda, antalGen: Object.keys(genNod).length, drillTackta: drill.size, bladKopplade: Object.keys(KOPP).length };
}

// ── DEEPLINK: färdighetskort (surfad lövnod) → drill-renderare ───────────────────────────────────
// Balanserad brace-matchning (tål nästlade fn-kroppar), ä-säkra nycklar (rakneträning m.fl.).
function blockBody(text, header) {
  const i = text.search(header); if (i < 0) return null;
  const open = text.indexOf('{', i); if (open < 0) return null;
  let depth = 0;
  for (let j = open; j < text.length; j++) { const c = text[j]; if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) return text.slice(open + 1, j); } }
  return null;
}
// k1-ramens OVNING_RENDERS: { prefix: { formåga: fn, … }, … } → { prefix: Set(formågor) }
function k1Renderare(ram) {
  const body = blockBody(ram, /const\s+OVNING_RENDERS\s*=/); const res = {}; if (!body) return res;
  const re = /(?:^|\n)\s{2}(?:'([^']+)'|"([^"]+)"|([\wåäöÅÄÖ-]+))\s*:\s*\{/g; let m;
  while ((m = re.exec(body))) {
    const key = m[1] || m[2] || m[3], open = re.lastIndex - 1; let depth = 0, end = open;
    for (let j = open; j < body.length; j++) { const c = body[j]; if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) { end = j; break; } } }
    const inner = body.slice(open + 1, end), fset = new Set();
    for (const f of inner.matchAll(/(?:^|[\n,{])\s*(?:'([^']+)'|([\wåäöÅÄÖ-]+))\s*:/g)) fset.add(f[1] || f[2]);
    res[key] = fset; re.lastIndex = end;
  }
  return res;
}
// k2-ramens K2_DRILL: { prefix: function(){…}, … } → Set(prefix). Grinden på ko enbart (formåga ignoreras där).
function k2Renderare(ram) {
  const body = blockBody(ram, /var\s+K2_DRILL\s*=/); const set = new Set(); if (!body) return set;
  for (const m of body.matchAll(/(?:^|\n)\s*'([^']+)'\s*:\s*function/g)) set.add(m[1]);
  return set;
}
// Surfade lövnoder (visning.utbudslista) ur taxonomin, med id-prefix + faktisk formåga (formagaKey||etikett).
function surfade() {
  const vm = require('vm'), out = [];
  for (const [f, key, area] of [['js/data/k1-taxonomi.js', 'K1_TAXONOMI', 'k1'], ['js/data/k2-taxonomi.js', 'K2_TAXONOMI', 'k2'], ['js/data/k3-taxonomi.js', 'K3_TAXONOMI', 'k3']]) {
    if (!exists(f)) continue;
    const w = {}, ctx = { window: w }; vm.createContext(ctx); vm.runInContext(read(f), ctx);
    for (const n of ((w[key] && w[key].noder) || [])) {
      if (n.niva === 'lovnod' && n.visning && n.visning.utbudslista)
        out.push({ id: n.id, prefix: String(n.id).split(':')[0], formaga: n.visning.formagaKey || n.visning.etikett, area, utbud: n.visning.utbudslista,
                   dampad: !!(n.visning.kommer || n.visning.drillKommer) });
    }
  }
  return out;
}
// ALLA lövnoder (även utan visning) — för OSYNLIG-benet.
function allaLov() {
  const vm = require('vm'), out = [];
  for (const [f, key, area] of [['js/data/k1-taxonomi.js', 'K1_TAXONOMI', 'k1'], ['js/data/k2-taxonomi.js', 'K2_TAXONOMI', 'k2'], ['js/data/k3-taxonomi.js', 'K3_TAXONOMI', 'k3']]) {
    if (!exists(f)) continue;
    const w = {}, ctx = { window: w }; vm.createContext(ctx); vm.runInContext(read(f), ctx);
    for (const n of ((w[key] && w[key].noder) || [])) if (n.niva === 'lovnod') out.push({ id: n.id, prefix: String(n.id).split(':')[0], suffix: String(n.id).split(':')[1], area, surfad: !!(n.visning && n.visning.utbudslista), ak7: !!(n.arskursRelevans && n.arskursRelevans.ak7) });
  }
  return out;
}
// OSYNLIG-benet: en lövnod som HAR en drill-renderare men visning:null syns aldrig i någon hub (hubbarna bygger
// listan ur visning.utbudslista) — "byggt men inte nåbart". 2026-09-19 hade sju metod-noder legat så sedan de
// skapades. Undantag = pickers/aggregat utan eget innehåll (nås från kartan; hubben listar metoderna direkt).
const OSYNLIG_UNDANTAG = {
  'add-metoder:metod': 'picker "Välj metod"', 'sub-metoder:metod': 'picker "Välj metod"', 'mult-metoder:metod': 'picker "Välj metod"', 'div-metoder:metod': 'picker "Välj metod"',
  'prio-lagar:rakna': 'picker "Räknelagar" (lagarna listas var för sig)',
  'mult-rakna:rakna': 'aggregat "Blandade beräkningar" (pow10/stora/sma listas var för sig)', 'div-rakna:rakna': 'aggregat "Blandade beräkningar"',
  'mult-begrepp:metod': 'dubblett av primtal:metod (faktorträd, listad i d1)',
  // INTE I SJUANS UTBUD (Joachim 2026-12-24): fördjupning i åk 7 men listas inte där; åttan når den (ak8-k1-bok).
  'brak-div-inv:rakna': 'fördjupning i åk 7, inte i sjuans utbud (Joachim 2026-12-24); åttan listar den'
};   // add-begrepp:rakna + div-begrepp:rakna (pickers med drillar bakom) LISTAS sedan 2026-09-19 — Joachim: "ingen elev går via kartan"
function osynliga() {
  const k1r = k1Renderare(read('ak7-k1-ram.html')), k2r = k2Renderare(read('ak7-k2-ram.html'));
  const brott = [], undantag = [];
  for (const n of allaLov()) {
    if (n.surfad) continue;
    // Bara åk7-mål: åk8-only-noder (potenser, tiopotenser, grundpotenser) surfas via åk8-sidornas egna listor, ej visning.
    if (n.area === 'k1' && !n.ak7) continue;
    /* Samma regel för k2 (Joachim 2026-12-24, sjuans utbud): åttans och nians bråklöv (lån, förkorta innan multiplikation,
       reciprok, närmevärde) har visning.utbudslista null och listas av åttans och nians egna sidor (ak8-k1-bok, nians
       Räkna med bråk). */
    if (n.area === 'k2' && !n.ak7) continue;
    const harRend = n.area === 'k1' ? !!(k1r[n.prefix] && k1r[n.prefix].has(n.suffix)) : n.area === 'k2' ? k2r.has(n.prefix) : false;
    if (!harRend) continue;
    if (OSYNLIG_UNDANTAG[n.id]) { undantag.push(n.id + ' (' + OSYNLIG_UNDANTAG[n.id] + ')'); continue; }
    brott.push(n.id);
  }
  return { brott, undantag };
}
function deeplink() {
  const k1r = k1Renderare(read('ak7-k1-ram.html')), k2r = k2Renderare(read('ak7-k2-ram.html'));
  const noder = surfade(), brott = [], dampade = [];
  for (const n of noder) {
    /* DÄMPAT KORT (Joachim 2026-12-10, k1 d8): visning.kommer / drillKommer = kortet i hubben är dämpat och oklickbart,
       så det finns ingen djuplänk att bryta (som i synlig-grind och nivatak-svep). Står som upplysning, inte brott. */
    if (n.dampad && n.area === 'k1') { dampade.push(n.id); continue; }
    if (n.area === 'k1') {
      if (!k1r[n.prefix]) brott.push({ id: n.id, why: 'ingen OVNING_RENDERS[' + n.prefix + ']' });
      else if (!k1r[n.prefix].has(n.formaga)) brott.push({ id: n.id, why: 'OVNING_RENDERS[' + n.prefix + '] saknar formågan «' + n.formaga + '»' });
    } else if (n.area === 'k2') {
      if (!k2r.has(n.prefix)) brott.push({ id: n.id, why: 'ingen K2_DRILL[' + n.prefix + ']' });
    }
    // k3: inga delkapitel-hubbar idag; läggs till när k3 får en drill-dispatch.
  }
  // LINT: delkapitlens hub måste härleda ko ur id-prefixet, inte n.parent (Familj 4-buggens signatur).
  const lint = [];
  for (const area of ['ak7/k1', 'ak7/k2']) {
    const abs = path.join(ROOT, area); if (!fs.existsSync(abs)) continue;
    for (const d of fs.readdirSync(abs)) { const p = area + '/' + d + '/index.html'; if (exists(p) && /ko:\s*n\.parent\b/.test(read(p))) lint.push(p); }
  }
  // DATA-LINT: visning.formagaKey måste vara id:ts förmåge-suffix för alla lövnoder med tvådelat id — fältet är
  // autogenererat och lästes förr bara av grinden; sju kvadratrot-noder bar id:ts ANDRA segment ('area', 'sida' …)
  // utan att någon märkte det (2026-09-16). Undantag: noder vars suffix är en VARIANT, inte en förmåga (k2).
  const FORMAGA_UNDANTAG = { 'brak-blandad:dec-blandad': 1, 'brak-sub:heltal': 1 };
  for (const n of surfade()) {
    const p = String(n.id).split(':'); if (p.length !== 2 || FORMAGA_UNDANTAG[n.id]) continue;
    if (n.formaga && n.formaga !== p[1]) brott.push({ id: n.id, why: 'visning.formagaKey «' + n.formaga + '» ≠ id-suffix «' + p[1] + '» (autogenererat fält som ljuger)' });
  }
  // ÖVERFLÖD (info): renderare utan surfad k1/k2-nod (kan vara ak8/ak9/provbyggar-only → ej fatal).
  const surfPrefix = new Set(noder.map(n => n.prefix));
  const overflow = [...Object.keys(k1r), ...k2r].filter(k => !surfPrefix.has(k)).sort();
  return { brott, lint, overflow, dampade, antalKort: noder.length };
}

// ── Kör ─────────────────────────────────────────────────────────────────────────────────────────
const tax = taxonomi();
const bara = process.argv.find(a => a === '--bakat' || a === '--framat' || a === '--deeplink' || a === '--nivatak' || a === '--lank');
let fel = 0;

if (!bara || bara === '--bakat') {
  const { brott, fantomKo } = bakat(tax);
  console.log('── BAKÅT: mastery-nycklar → taxonomi ──');
  if (!brott.length) console.log('  ✓ alla loggnycklar motsvarar noder i taxonomin.');
  else {
    // helfantom = koId finns inte alls; formåge-miss = koId finns men fel formåga
    const helfantom = fantomKo, formaga = [...new Set(brott.map(b => b.id).filter(id => tax.koIds.has(id.split(':')[0])))];
    helfantom.forEach(ko => console.log('  ✗ HELFANTOM (ingen koId i taxonomin): ' + ko));
    formaga.forEach(id => console.log('  ✗ FORMÅGE-MISS (koId finns, formågan saknar nod): ' + id));
    console.log('  — loggplatser —');
    const perId = {}; brott.forEach(b => { (perId[b.id] = perId[b.id] || []).push(b); });
    Object.keys(perId).sort().forEach(id => console.log('    ' + id + '  ← ' + [...new Set(perId[id].map(b => b.typ + ' i ' + b.f.split('/').pop()))].join(', ')));
    console.log('  ' + brott.length + ' loggplats(er) skriver till id utan kartcell → evidens försvinner.');
    fel += brott.length;
  }
}

if (!bara || bara === '--framat') {
  const r = framat(tax);
  console.log('\n── FRAMÅT: generator → öva/drill-koppling (åk7 k1) ──');
  if (r.saknasReg) { console.log('  ⓘ js/data/ova-koppling.js saknas ännu — framåt-kravet ej aktivt.'); }
  else {
    if (!r.saknar.length && !r.doda.length)
      console.log('  ✓ alla ' + r.antalGen + ' generatorer kopplade (' + r.drillTackta + ' noder drill-täckta, ' + r.bladKopplade + ' blad-deklarerade).');
    if (r.saknar.length) { console.log('  ✗ generatorer UTAN öva/drill-koppling (prövar något ingen övar):'); r.saknar.forEach(s => console.log('      ' + s)); fel += r.saknar.length; }
    r.doda.forEach(d => { console.log('  ✗ död koppling: ' + d.g + ' → ' + d.ref + ' (' + d.why + ')'); fel++; });
  }
}

if (!bara || bara === '--deeplink') {
  const r = deeplink();
  console.log('\n── DEEPLINK: färdighetskort → drill-renderare ──');
  if (!r.brott.length && !r.lint.length)
    console.log('  ✓ alla ' + r.antalKort + ' surfade kort har en drill-renderare för sitt id-prefix; alla hubbar härleder ko ur prefixet.');
  if (r.brott.length) {
    console.log('  ✗ surfade kort UTAN drill-renderare (öppnar startsida/översikt i st f drillen):');
    r.brott.forEach(b => console.log('      ' + b.id + '  — ' + b.why));
    fel += r.brott.length;
  }
  if (r.lint.length) {
    console.log('  ✗ delkapitel-hub härleder ko ur n.parent (bryter för utplattade noder — använd n.id.split(\':\')[0]):');
    r.lint.forEach(p => console.log('      ' + p));
    fel += r.lint.length;
  }
  if (r.dampade.length) console.log('  ⓘ dämpade kort utan djuplänk (visning.kommer / drillKommer, ej fatal): ' + r.dampade.join(', '));
  if (r.overflow.length) console.log('  ⓘ renderare utan surfad k1/k2-nod (ej fatal — kan vara ak8/ak9/provbyggar-only): ' + r.overflow.join(', '));
  // OSYNLIG: byggd drill som ingen hub kan lista
  const o = osynliga();
  console.log('\n── OSYNLIG: lövnod med drill-renderare men visning:null (byggt men inte nåbart) ──');
  if (!o.brott.length) console.log('  ✓ ingen byggd drill saknar visning (' + o.undantag.length + ' pickers/aggregat undantagna).');
  else { console.log('  ✗ byggda drillar som ingen hub kan lista (sätt visning i taxonomin):'); o.brott.forEach(id => console.log('      ' + id)); fel += o.brott.length; }
  o.undantag.forEach(u => console.log('  ⓘ undantag: ' + u));
}

if (!bara || bara === '--nivatak') {
  // ── NIVÅTAK: drillens nivåtak = nodens band · drillen loggar nodens egen nyckel ──────────────────
  // Ur verktyg/nivatak-svep.js (statisk läsning av deeplinkens render-funktion). Fäller på det som går
  // att avgöra statiskt: (1) nod med band (UPPST_BAND) vars drill-tak ≠ bandets nivåantal — lägre tak =
  // evidensen når aldrig bandets topp (add-metoder:uppstallning-fallet 2026-09-19), högre = loggar nivåer
  // bandet inte känner; (2) drill vars getTutorScore-nycklar alla är literaler och ingen är nodens
  // (evidensen når aldrig noden — talsorterna/uppstallning-stora-fallen). Dispatch-på-argument och
  // variabel-nycklar rapporteras som ⓘ: de kräver dispatch-som-data för att bli grindbara.
  const sv = require(path.join(__dirname, 'nivatak-svep.js'));
  const takBrott = sv.rows.filter(r => /^UPPST_BAND/.test(r.bandKalla) && (r.tak == null || r.tak !== r.band));
  const nyckelBrott = sv.rows.filter(r => /^NEJ/.test(String(r.evidens)));
  // visning.niva === 1 ⇔ drillen saknar klättring — åt BÅDA hållen (minNiva per nod, order 2026-09-19): nod deklarerad
  // 3/null med en drill som loggar utan nivå = aldrig grön i åttan; nod deklarerad 1 med en drill som klättrar = felaktig data.
  const nivaBrott = sv.rows.filter(r => r.flaggor.includes('ENNIVÅ') || r.flaggor.includes('NIVA1-MEN-KLÄTTRAR'));
  const oavgjorda = sv.rows.filter(r => r.flaggor.includes('?') || /via variabel/.test(String(r.evidens)));
  console.log('\n── NIVÅTAK: drillens tak = nodens band · nodens nyckel loggas ──');
  if (!takBrott.length) console.log('  ✓ alla ' + sv.rows.filter(r => /^UPPST_BAND/.test(r.bandKalla)).length + ' band-noder: drillens tak = bandets nivåantal.');
  else { takBrott.forEach(r => console.log('  ✗ ' + r.nod + ': drillens tak ' + (r.tak == null ? 'ej läsbart' : r.tak) + ' (' + r.takKalla + ') ≠ bandets ' + r.band + ' (' + r.bandKalla + ') — ' + r.fn)); fel += takBrott.length; }
  if (!nyckelBrott.length) console.log('  ✓ ingen drill loggar bara andra nycklar än nodens (' + sv.rows.filter(r => r.evidens === 'ja').length + ' bekräftade literalt).');
  else { nyckelBrott.forEach(r => console.log('  ✗ ' + r.nod + ': ' + r.evidens + ' — ' + r.fn)); fel += nyckelBrott.length; }
  if (!nivaBrott.length) console.log('  ✓ visning.niva = 1 ⇔ drillen saknar klättring (' + sv.rows.filter(r => r.deklarerad === 1).length + ' en-nivå-noder deklarerade).');
  else { nivaBrott.forEach(r => console.log('  ✗ ' + r.nod + ': ' + (r.flaggor.includes('ENNIVÅ') ? 'drillen loggar UTAN nivå (' + r.takKalla + ') men noden deklarerar ' + (r.deklarerad == null ? 'default 3' : r.deklarerad) + ' → aldrig grön i åttan; sätt visning.niva:1 eller ge drillen nivåer' : 'noden deklarerar niva 1 men drillen klättrar till ' + r.tak + ' (' + r.takKalla + ')') + ' — ' + r.fn)); fel += nivaBrott.length; }
  if (oavgjorda.length) console.log('  ⓘ statiskt oavgjorda (dispatch på argument / nyckel via variabel): ' + oavgjorda.length + ' — se node verktyg/nivatak-svep.js');
  if (sv.saknade.length) { console.log('  ✗ kort utan deeplink-post: ' + sv.saknade.join(', ')); fel += sv.saknade.length; }
  if (sv.kommerUtanDrill && sv.kommerUtanDrill.length) console.log('  ⓘ deklarerade platser utan drill (visning.kommer): ' + sv.kommerUtanDrill.length + ' — ' + sv.kommerUtanDrill.join(', '));
}

if (!bara || bara === '--lank') {
  // ── LÄNKEN EFTER PROVET (Joachim 2026-12-24, (d) 2026-12-25): varje lov i provfilerna (js/data/repprov/) ska ge ett mål enligt a–d
  // (verktyg/lov-mal.js: momentet i elevens årskurs, lövets drill utanför året, Öva-sidan i ett kapitel som inte är
  // migrerat), och js/data/lov-mal.js — det resultatsidan läser — ska vara aktuell. ──────────────────────────────────
  const LM = require(path.join(__dirname, 'lov-mal.js')), k = LM.kontroll();
  console.log('\n── LÄNKEN EFTER PROVET: varje lov i provfilerna har ett mål ──');
  const prov = LM.provLov();
  if (!k.brott.length) console.log('  ✓ alla ' + prov.length + ' lov (per årskurs) i provfilerna har ett mål' + (k.vantar.length ? ', utom ' + k.vantar.length + ' namngivna som väntar på migrering.' : '.'));
  else {
    console.log('  ✗ lov utan mål (inget moment i årskursen, ingen drill utanför året, ingen Öva-sida i ett omigrerat kapitel, inget moment i en annan årskurs) och inte i listan VÄNTAR:');
    k.brott.forEach(b => console.log('      åk ' + b.ar + ' ' + b.lov + '  (först i ' + b.fil + ')'));
    fel += k.brott.length;
  }
  // VÄNTAR PÅ MIGRERING (Joachim 2026-12-25): namngivna, med skäl — text utan länk i resultatet, inte ett tyst undantag.
  k.vantar.forEach(v => console.log('  · åk ' + v.ar + ' ' + v.lov + ': ' + v.skal + ' (text utan länk; först i ' + v.fil + ')'));
  k.inaktuella.forEach(v => { console.log('  ✗ VÄNTAR-raden åk ' + v.ar + ' ' + v.lov + ' är gammal: lövet har ett mål eller står inte i något prov'); fel++; });
  if (k.aktuell) console.log('  ✓ ' + LM.UTFIL + ' är aktuell.');
  else { console.log('  ✗ ' + LM.UTFIL + ' är inte aktuell — kör node verktyg/lov-mal.js --skriv'); fel++; }
}

console.log('\n────────────────────────────────────────');
if (fel === 0) { console.log('Kopplings-låset: grönt.'); process.exit(0); }
console.log('Kopplings-låset: ' + fel + ' brott.');
process.exit(1);
