/* elevtext-grind.js — ELEVTEXT-LÅSET. Grindens tredje ben (vid sidan av facit-diff och spec-villkor):
   ────────────────────────────────────────────────────────────────────────────────────────────────
   Facit-fuzzen säger att generatorn RÄKNAR rätt. Spec-villkoren säger att den STÄLLER rätt sorts fråga.
   Det här säger att INGEN elevtext har författats eller ändrats av maskinen utan godkännande.

   All text eleven läser — prompter, rubriker, frågor, ledtrådar — extraheras som MALLAR (de fasta
   bokstäverna; inflätade variabler blir {}) och jämförs mot ett godkänt register (js/data/elevtext-
   register.json). En mall som inte finns i registret är DRIFT: en ny eller ändrad formulering som
   ingen har godkänt. Grinden brister tills registret uppdateras — vilket är ett medvetet, granskat steg.
   UNDANTAG (Joachim 2026-12-11): en mall som står ordagrant i en innehållsfil i doc/innehall räknas som
   godkänd och är inte drift (se INNEHÅLLSFILERNA nedan). Utgångsläget godkändes helt samma dag (--uppdatera).

   Kör:  node verktyg/elevtext-grind.js                  (kontroll: exit 1 om någon mall saknas i registret)
         node verktyg/elevtext-grind.js --uppdatera      (godkänn ALLT: skriv om hela registret)
         node verktyg/elevtext-grind.js --uppdatera <x>  (godkänn bara filer/områden vars sökväg innehåller <x>
                                                          — betar av rött i omgångar; övriga poster orörda)

   VAD SOM FÅNGAS: tillagd/ändrad fast text i ett elevtext-fält (t.ex. "(t.ex. 500+60+7)" i en rubrik,
     "(skriv med komma)" i en fråga). Talvärden och andra variabler ignoreras (de blir {} i mallen).
   VAD SOM INTE FÅNGAS (rapporteras som gräns): text som byggs helt dynamiskt via hjälpfunktioner utan
     literal, samt facit-värden (dem bevakar facit-diffen). Se README-noten sist i filen.

   Noll nätväg. Ingen källfil ändras — bara register-JSON vid --uppdatera. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
// ELEVTEXT_REGISTER (miljövariabel) pekar om registret — för att prova --uppdatera mot en KOPIA utan att röra det riktiga.
const REGISTER = process.env.ELEVTEXT_REGISTER || path.join(ROOT, 'js/data/elevtext-register.json');

// Elevtext-fält: värdet av dessa är text som eleven läser. namn/etikett = taxonomins nodnamn och kart-
// etiketter (k1/k2/k3-taxonomi.js: "namn"/"etikett"/"titel") — eleven ser dem på kartan och i själv-
// skattningen; de döptes nyss om ("Term och summa", "Faktorträd", "Lästal") och ska inte kunna döpas om
// ogranskat igen. Nycklarna får vara citerade ("namn":) — JSON-stilen taxonomin använder (fångades inte förr).
const FALT = ['prompt', 'rubrik', 'fraga', 'title', 'titel', 'q', 'vansterText', 'sub', 'intro', 'placeholder', 'hint', 'exempel', 'varning', 'namn', 'etikett'];
const FALT_RE = new RegExp('(?:^|[\\s,{(\\[])["\']?(' + FALT.join('|') + ')["\']?\\s*:', 'g');
// KÄND BEGRÄNSNING (fältnamns-luckan, medvetet lämnad): regexen ser bara text i ett KÄNT fältnamn ovan.
// Elevtext i en annan nyckel ("label:" var ett sådant fall — nians chips använde det först) eller i ett
// funktionsargument (grupp('Repetition')) är osynlig för låset. Inverteringen av kallor() (2026-09-12)
// löste KATALOG-luckan (en ny mapp är automatiskt innanför) — inte den här. GRÖNT betyder därför: ingen ny
// elevtext har tillkommit i ett KÄNT FÄLT — INTE att ingen elevtext har tillkommit. Ny elevtext ska läggas
// i ett fält ur FALT (så gjordes i ak9-utbud.js: TEXT = { rubrik:…, intro:… }). Ingen fix planerad.

// Elevsynliga HTML-ATTRIBUT (utanför fält:-syntaxen, som FALT_RE inte ser). placeholder= = rutans
// ledtext eleven läser; den fångas nu i både fält- och attributform. title=/aria-label=/alt= kartlagda
// men EJ inlagda: dominerade av nav/UI-krom (aria-label "Brödsmulor", title "Färdighetsdrill"), interna
// flagg-noter (title "Precedenstvetydig…") och tomma/HTML-alt — inte pedagogisk elevtext (se rapport).
const ATTR = ['placeholder'];
const ATTR_RE = new RegExp('(?:^|[\\s"\'>;,({])(' + ATTR.join('|') + ')\\s*=\\s*("([^"]*)"|\'([^\']*)\')', 'g');
function attrMall(raw) {
  let v = String(raw).replace(/\$\{[^}]*\}/g, '{}');                         // template ${…} → {}
  if (/['"]\s*\+|\+\s*['"]/.test(v)) v = v.replace(/['"]\s*\+[\s\S]*?\+\s*['"]/g, '{}');   // JS-konkat 'lit'+kod+'lit' → {}
  return v.replace(/\s+/g, ' ').trim();
}

// KÄLLOR — INVERTERAT (2026-09-12): allt .js och .html i repot UTOM en uttrycklig uteslutningslista.
// Förr räknades katalogerna upp — och tre gånger hamnade en ny katalog utanför (ovamer, ak7/k2-HTML,
// kvrot + forelasningar.js): någon skapar en mapp och ingen minns uppräkningen. Nu är en ny katalog
// automatiskt INNANFÖR. Låset kan bara bli rödare, aldrig tystare. Antalet skannade filer skrivs ut vid
// varje körning (självrapport) — en ny katalog syns som en siffra som ökat, inte som tystnad.
// mallar/ = förlagor som kopieras när något nytt byggs. Deras platshållartext når aldrig en
// elev, och ska inte registreras som elevtext — det som byggs UR mallen granskas i sin egen fil.
const EXKLUDERA = ['Arkiv', '.claude', 'verktyg', 'fonts', 'node_modules', '.git', 'mallar'];   // toppnivå-kataloger
function kallor() {
  const list = [];
  (function ga(rel) {
    for (const f of fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true })) {
      const r = rel ? rel + '/' + f.name : f.name;
      if (f.isDirectory()) { if (!rel && EXKLUDERA.includes(f.name)) continue; ga(r); }
      else if (/\.(js|html)$/.test(f.name)) list.push(r);
    }
  })('');
  return list.sort();
}
function sjalvrapport(list) {
  const js = list.filter(x => x.endsWith('.js')).length;
  console.log('elevtext-grind: skannar ' + list.length + ' filer (' + js + ' js, ' + (list.length - js) + ' html) — exkluderat: ' + EXKLUDERA.join(', '));
}

// ── Extrahera en fält-mall: från positionen efter "fält:", läs värde-uttrycket och bygg mallen
//    (literaler sammanfogade; icke-literala luckor med faktiskt innehåll → {}). Stannar vid , eller
//    slut på objektet (}/]) på djup 0. ──
function extraheraMall(text, start) {
  let i = start, depth = 0;
  let mall = '', pendingCode = '';
  const n = text.length;
  while (i < n) {
    const c = text[i];
    if (c === "'" || c === '"') {                       // string-literal
      if (/[^\s+]/.test(pendingCode)) mall += '{}';     // fanns en variabel/call mellan literaler
      pendingCode = '';
      const q = c; let s = ''; i++;
      while (i < n && text[i] !== q) { if (text[i] === '\\') { s += text[i] + (text[i + 1] || ''); i += 2; } else { s += text[i]; i++; } }
      i++;                                              // hoppa stäng-citat
      mall += s.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, ' ');
      continue;
    }
    if (c === '`') {                                    // template-literal: ta literaldelen, ${} → {}
      const end = text.indexOf('`', i + 1); if (end < 0) break;
      const inner = text.slice(i + 1, end).replace(/\$\{[^}]*\}/g, '{}');
      if (/[^\s+]/.test(pendingCode)) mall += '{}';
      pendingCode = ''; mall += inner; i = end + 1; continue;
    }
    if (c === '(' || c === '[' || c === '{') depth++;
    else if (c === ')' || c === ']' || c === '}') { if (depth === 0) break; depth--; }
    else if (c === ',' && depth === 0) break;           // nästa fält
    pendingCode += c; i++;
  }
  return mall.replace(/\s+/g, ' ').trim();
}

function extrahera(rel) {
  const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const set = new Set();
  let m;
  FALT_RE.lastIndex = 0;
  while ((m = FALT_RE.exec(text))) {
    const falt = m[1];
    const mall = extraheraMall(text, m.index + m[0].length);
    if (mall && /[a-zA-ZåäöÅÄÖ]/.test(mall)) set.add(falt + ' | ' + mall);   // kräver bokstäver (ej ren "{}")
  }
  ATTR_RE.lastIndex = 0;
  while ((m = ATTR_RE.exec(text))) {
    const mall = attrMall(m[3] !== undefined ? m[3] : m[4]);
    if (mall && /[a-zA-ZåäöÅÄÖ]/.test(mall) && !/</.test(mall)) set.add(m[1] + ' | ' + mall);   // ej ren "{}", ej HTML-markup
  }
  return [...set].sort();
}

// ── INNEHÅLLSFILERNA (Joachim 2026-12-11): en elevtext som står ORDAGRANT i en innehållsfil i doc/innehall räknas
//   som godkänd — Joachim har redan godkänt den där. Låset och listan gäller bara texter som inte står i någon
//   innehållsfil, alltså texter Code har skrivit själv (hjälptexter, besked, knappar, rubriker på sidorna och liknande).
//   ORDAGRANT betyder: mallens fasta text står i samma ordning, med hela ord, på en rad i innehållsfilen. {} (talet eller
//   ordet som fylls i) får stå för upp till 60 tecken på samma rad. Formatering räknas inte: HTML-taggar och entiteter
//   i källan, * och ` (markdown) och mellanslag i innehållsfilen, liksom HTML-kommentarerna (KÄLLA-noterna).
//   ETT ENSAMT ORD (eller tal) räknas bara när det står som en egen del i innehållsfilen: en hel rad, rubrik, punkt
//   eller tabellcell ("| Mönster |", "### Förenkla", "a) Elsa: …"). Annars står ett ord som "Test" eller "Röd" nästan
//   alltid någonstans, inne i en mening.
const INNEHALL = 'doc/innehall';
const ENTITET = { nbsp: ' ', minus: '−', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", times: '×', middot: '·', ndash: '–', mdash: '—', hellip: '…', thinsp: ' ', '#8239': ' ', '#160': ' ' };
function normText(s) {
  return String(s).replace(/\\u([0-9a-fA-F]{4})/g, (x, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&([a-z]+|#\d+);/g, (x, n) => ENTITET[n] !== undefined ? ENTITET[n] : x)
    .replace(/<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s[^<>]*)?\/?>/g, ' ')        // HTML-taggar (inte "3 < 5")
    .replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/[*`]/g, '').replace(/[ \t]+/g, ' ');
}
let innehallCache = null;
function innehallsfiler() {
  if (innehallCache) return innehallCache;
  const ut = [];
  (function ga(rel) {
    const dir = path.join(ROOT, rel); if (!fs.existsSync(dir)) return;
    for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
      const r = rel + '/' + f.name;
      if (f.isDirectory()) ga(r);
      else if (/\.(md|txt)$/.test(f.name)) ut.push({ fil: r, text: normText(fs.readFileSync(path.join(ROOT, r), 'utf8').replace(/<!--[\s\S]*?-->/g, ' ')) });
    }
  })(INNEHALL);
  return (innehallCache = ut);
}
// Innehållsfilen där mallen står ordagrant, eller null
function iInnehall(mall) {
  const t = normText(mall.slice(mall.indexOf(' | ') + 3)).trim();
  const delar = t.split('{}').map(x => x.trim());
  while (delar.length && !delar[0]) delar.shift();                       // {} först eller sist står för vad som helst
  while (delar.length && !delar[delar.length - 1]) delar.pop();
  const ord = delar.join(' ').match(/[\p{L}\p{N}]+/gu) || [];                // ord och tal räknas
  if (!ord.length) return null;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), B = '[\\p{L}\\p{N}]';
  const kropp = delar.map(d => esc(d).replace(/ /g, '[ \\t]*')).join('[^\\n]{0,60}?');
  // Ett ensamt ord: radens början (efter #, -, >, "a)", "1." eller "1 "), ett | eller två mellanslag före; radens slut,
  // ett | eller två mellanslag efter, eller ett mellanslag efter när ordet slutar med : . ? !
  const re = ord.length >= 2 ? new RegExp('(?<!' + B + ')' + kropp + '(?!' + B + ')', 'u')
    : new RegExp('(?:^(?:[#>*+-]+ |[\\p{L}\\p{N}]{1,3}[.)] |\\d+ )*|\\|[ \\t]*|[ \\t]{2,})' + kropp +
                 '(?=[ \\t]*$|[ \\t]*\\||[ \\t]{2}' + (/[:.?!]$/.test(delar[delar.length - 1]) ? '| ' : '') + ')', 'mu');
  for (const c of innehallsfiler()) if (re.test(c.text)) return c.fil;
  return null;
}

function byggRegister() {
  const reg = {}, list = kallor();
  sjalvrapport(list);
  // Bara filer MED mallar får en post (registret hålls kompakt; en fil utan elevtext = ingen post).
  for (const rel of list) { try { const m = extrahera(rel); if (m.length) reg[rel] = m; } catch (e) { reg[rel] = ['__FEL__ ' + e.message]; } }
  return reg;
}

// ── Kör ──
const uppdatera = process.argv.includes('--uppdatera');
const uppArg = uppdatera ? process.argv[process.argv.indexOf('--uppdatera') + 1] : null;   // valfritt fil-/områdesfilter
const nu = byggRegister();

if (uppdatera) {
  // PARTIELLT godkännande (per fil eller område): `--uppdatera <delsträng-av-sökväg>` godkänner BARA de
  // register-poster vars filväg innehåller delsträngen; övriga lämnas orörda. Så kan en röd grind betas
  // av ett område i taget — den blir grönare för varje pass i stället för att ligga röd i veckor.
  if (uppArg && !uppArg.startsWith('--')) {
    const reg = fs.existsSync(REGISTER) ? JSON.parse(fs.readFileSync(REGISTER, 'utf8')) : {};
    const matchade = [...new Set([...Object.keys(reg), ...Object.keys(nu)])].filter(f => f.includes(uppArg)).sort();
    if (!matchade.length) { console.error('elevtext: inga käll-filer matchar "' + uppArg + '".'); process.exit(2); }
    for (const f of matchade) { if (nu[f] && nu[f].length) reg[f] = nu[f]; else delete reg[f]; }
    fs.writeFileSync(REGISTER, JSON.stringify(reg, null, 1) + '\n');
    console.log('elevtext-register: godkände ' + matchade.length + ' fil(er) som matchar "' + uppArg + '":');
    matchade.forEach(f => console.log('  ✓ ' + f));
    console.log('Övriga poster orörda. Kör grinden igen för att se återstående rött.');
    process.exit(0);
  }
  // FULLT godkännande: skriv om hela registret.
  fs.writeFileSync(REGISTER, JSON.stringify(nu, null, 1) + '\n');
  let tot = 0; for (const k in nu) tot += nu[k].length;
  console.log('elevtext-register uppdaterat (helt): ' + Object.keys(nu).length + ' filer, ' + tot + ' godkända mallar.');
  process.exit(0);
}

if (!fs.existsSync(REGISTER)) { console.error('elevtext-grind: register saknas — kör med --uppdatera först.'); process.exit(2); }
const reg = JSON.parse(fs.readFileSync(REGISTER, 'utf8'));

// ── --rapport: BACKLOGGEN per katalog, antal per fil, med PROVENIENS där sökvägen avgör den ──
//   J = Joachims text (öva-blad byggda ur hans docx/PDF; ak9-variantmotorer ur hans dokument; gy-dokumenten)
//   T = taxonomins nodnamn/etiketter (autogenererade, senast omdöpta av Joachim — granskas som hans)
//   M = maskinförfattad (drillar, generatorer, UI-text, register, ramar, delkapitel-HTML)
//   Betas av per fil/katalog: node verktyg/elevtext-grind.js --uppdatera <delsträng-av-sökväg>. Aldrig i klump.
function proveniens(f) {
  if (/taxonomi\.js$/.test(f)) return 'T';
  if (/^js\/motor\/blad\/blad-|^js\/motor\/ak9-|gy-alg|ova-variant/.test(f)) return 'J';
  return 'M';
}
if (process.argv.includes('--rapport')) {
  const perKat = {};
  for (const f of new Set([...Object.keys(reg), ...Object.keys(nu)])) {
    const g = new Set(reg[f] || []), nya = (nu[f] || []).filter(x => !g.has(x) && !iInnehall(x)).length; if (!nya) continue;
    const kat = f.includes('/') ? f.slice(0, f.lastIndexOf('/')) : '(rot)';
    (perKat[kat] = perKat[kat] || []).push({ f: f.slice(kat === '(rot)' ? 0 : kat.length + 1), nya, p: proveniens(f) });
  }
  const summa = k => perKat[k].reduce((s, e) => s + e.nya, 0);
  let tot = 0; const perP = { J: 0, T: 0, M: 0 };
  console.log('\nBACKLOGG — nya mallar utan godkännande, per katalog  (J = Joachims text · T = taxonomi · M = maskinförfattad)');
  for (const k of Object.keys(perKat).sort((x, y) => summa(y) - summa(x))) {
    tot += summa(k);
    console.log('\n' + k + '   (' + summa(k) + ')');
    for (const r of perKat[k].sort((x, y) => y.nya - x.nya)) { perP[r.p] += r.nya; console.log('   ' + String(r.nya).padStart(4) + '   ' + r.p + '   ' + r.f); }
  }
  console.log('\nTOTALT ' + tot + '   —   J ' + perP.J + ' · T ' + perP.T + ' · M ' + perP.M);
  process.exit(0);
}

// ── KOPIORNA (A9, Joachim 2026-12-11): terminsprovets radbesked och radfärger är kopior ────────────────────────
//   Provsidan kan inte ladda ekvationssidans ekvationer-balans.js (egen knappsats) eller ekv-kedja.css (globala regler för
//   .sida), och ekvationer-balans.js får inte röras. Därför står fyra texter i repprov-bok.js (TEXT.rad*) och fyra färger i
//   repprov.css (.rp-rader) som kopior. Här jämförs de med originalen: en skillnad är LARM och fäller grinden, oavsett
//   registret. --sabba kopia-text / kopia-farg ändrar en kopia i minnet (aldrig på disk) och visar att larmet går.
const KOPIOR = { text: [['radKlar', 'klar'], ['radFel', 'fel'], ['radPagang', 'pagang'], ['radForFa', 'forFa']],
                 farg: ['--green', '--red', '--green-dk', '--red-dk'] };
function kopiaLarm() {
  const las = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), larm = [];
  const sabba = process.argv.includes('--sabba') ? process.argv[process.argv.indexOf('--sabba') + 1] : null;
  const block = (src, start) => { const i = src.indexOf(start); return i < 0 ? '' : src.slice(i, src.indexOf('};', i)); };
  const textI = (blk, nyckel) => { const m = new RegExp('(?:^|[\\s,{])' + nyckel + '\\s*:\\s*\\{\\s*(?:titel|hint)\\s*:\\s*\'([^\']*)\'').exec(blk); return m ? m[1] : null; };
  let prov = block(las('js/repprov/repprov-bok.js'), 'var TEXT = {');
  const ekv = block(las('js/motor/ekvationer-balans/ekvationer-balans.js'), 'var EKV_TEXT = {');
  if (sabba === 'kopia-text') prov = prov.replace('Löst!', 'Löst');
  for (const [k, o] of KOPIOR.text) {
    const a = textI(prov, k), b = textI(ekv, o);
    if (a == null || b == null || a !== b) larm.push('TEXTEN repprov-bok.js TEXT.' + k + ' = ' + JSON.stringify(a) + ', ekvationer-balans.js EKV_TEXT.' + o + ' = ' + JSON.stringify(b));
  }
  const varI = (css, sel) => { const m = sel.exec(css), ut = {}; if (m) m[1].replace(/(--[\w-]+)\s*:\s*([^;]+);/g, (x, n, v) => { ut[n] = v.trim().toLowerCase(); }); return ut; };
  let pcss = las('js/repprov/repprov.css');
  if (sabba === 'kopia-farg') pcss = pcss.replace('--red: #b3261e', '--red: #b3261f');
  const p = varI(pcss, /\.rp-rader\s*\{([^}]*--green[^}]*)\}/), e = varI(las('js/motor/ekvationer-balans/ekv-kedja.css'), /:root\s*\{([^}]*)\}/);
  for (const v of KOPIOR.farg) if (!p[v] || p[v] !== e[v]) larm.push('FÄRGEN repprov.css .rp-rader ' + v + ' = ' + p[v] + ', ekv-kedja.css :root ' + v + ' = ' + e[v]);
  return larm;
}
const kopior = kopiaLarm();

let added = 0, removed = 0, iInn = 0;
const filer = [...new Set([...Object.keys(reg), ...Object.keys(nu)])].sort();
for (const f of filer) {
  const gammalt = new Set(reg[f] || []), nytt = new Set(nu[f] || []);
  // En ny mall som står ordagrant i en innehållsfil är godkänd genom regeln (INNEHÅLLSFILERNA ovan): den räknas, inte larmas
  const nya = [...nytt].filter(x => !gammalt.has(x)).filter(x => iInnehall(x) ? (iInn++, false) : true);
  const borta = [...gammalt].filter(x => !nytt.has(x));
  if (nya.length || borta.length) {
    console.log('\n' + f);
    nya.forEach(x => { console.log('  + NY (ej godkänd):  ' + x); added++; });
    borta.forEach(x => { console.log('  - borttagen:        ' + x); removed++; });
  }
}

console.log('\n────────────────────────────────────────');
// KOPIORNA: larmet står först och fäller grinden för sig
kopior.forEach(x => console.log('✗ KOPIA SKILJER SIG (A9): ' + x));
if (kopior.length) console.log('Kopiorna i terminsprovet ska vara ordagranna (KONVENTIONER: ALGEBRA I FRIA RUTAN, EFTER AVSLUT).');
else console.log('Kopiorna (A9): ' + KOPIOR.text.length + ' texter och ' + KOPIOR.farg.length + ' färger lika med ekvationssidans.');
console.log('Innehållsfilerna: ' + iInn + ' ny(a) mall(ar) står ordagrant i en innehållsfil i ' + INNEHALL + ' och räknas som godkända.');
if (added === 0 && removed === 0) { console.log('Elevtext-låset: allt matchar registret. 0 drift.'); process.exit(kopior.length ? 1 : 0); }
console.log('Elevtext-låset: ' + added + ' ny(a) mall(ar) utan godkännande, ' + removed + ' borttagna.');
console.log('En NY mall = elevtext som lagts till/ändrats. Granska den — är den din, kör --uppdatera för att godkänna.');
// KÄND BEGRÄNSNING (Väg 1, medvetet lämnad): ren borttagning fäller INTE grinden — bara tillägg gör det.
// Följd: en borttagen sträng ligger kvar i registret som fantom tills --uppdatera städar den (och en
// IDENTISK sträng som återinförs dessförinnan flaggas ej). Ofarligt: en fantom släpper aldrig igenom NY
// text. Att göra raderingar fällande skulle kräva omgodkännande vid varje städning → tjatig spärr → förbi-
// kopplad spärr, vilket är sämre än blindfläcken. GRÖNT betyder därför: ingen ny elevtext har tillkommit
// utan godkännande — INTE att registret är teckenidentiskt med källan.
process.exit(added > 0 || kopior.length ? 1 : 0);   // borttag ensamt (ren radering) fäller inte grinden; tillägg gör det
