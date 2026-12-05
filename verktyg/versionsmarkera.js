/* versionsmarkera.js — VERSIONSMÄRKNINGEN (Joachim 2026-12-05; KONVENTIONER, VERSIONSMÄRKTA LÄNKAR).

   Joachims webbläsare kunde inte skriva i repetitionsprovets rutor efter dagens pushar, fast sidan fungerade i en ny
   Chrome. GitHub Pages skickar varje fil med Cache-Control: max-age=600, och en vanlig omladdning (F5) hämtar om sidan
   men tar skripten ur cachen. Då körs ny HTML med gamla JS-filer, eller nya filer blandade med gamla.

   Därför bär varje lokal script- och css-länk på bokens sidor ?v=<märke>, där märket är de första åtta tecknen av
   filens md5 (radslut som LF, så att Windows och andra utcheckningar ger samma märke). Märket byts när filen ändras
   och bara då: en ändrad fil får en ny adress och hämtas, medan de andra tas ur cachen. Ett commit-märke kan inte stå
   i den commit det namnger, och ett datum vore samma för två pushar samma dag. Märket sätts av det här skriptet före
   varje push som ändrar en sådan fil, aldrig för hand.

   SIDORNA: varje .html i repot utom Arkiv, verktyg, mallar, fonts, node_modules, .git och .claude, som har minst en
   lokal länk. LÄNKARNA: <script src="…"> och <link rel="stylesheet" href="…"> till filer i repot (inte http:, data:,
   //, eller en adress som byggs i kod). En länk i en HTML-kommentar rörs inte. Andra parametrar i adressen står kvar.

   FILER SOM LADDAS I KOD (Joachim 2026-12-05, "ja, enligt förslaget"):
     REGISTRET   js/versionsmarken.js: varje js- och css-fil i repot (utom Arkiv, verktyg, mallar, node_modules, .git,
                 .claude) → sitt märke, och Versionsmarke(adress), som lägger på ?v=<märke>. Koden som laddar filer
                 dynamiskt (drillens bankfiler, ramens bank-läge i k3-forfattad-kalla.js, blad-css från
                 ovamer-k2-mult-ak8.js) går genom Versionsmarke. En sida som använder Versionsmarke (i sin egen kod
                 eller i en fil den länkar) laddar registret före den filen.
     @IMPORT     css-filernas @import url('…') får ?v=<märke> i css-filen själv: en css-fil kan inte läsa registret.
                 Märks före registret och sidorna, så att den importerande filens nya märke följer med.
     INTE MÄRKT  bokskalets innehall/<nivå>.js (bok.js ändras inte; kopian är byte-identisk med Fysikbokens). Provsidans
                 innehall/prov.js är en stubbe som bara anropar RepprovBok.bokdata(): innehållet ligger i märkta filer.

   KÖR:  node verktyg/versionsmarkera.js                kontroll: exit 1 om ett märke saknas eller inte stämmer
         node verktyg/versionsmarkera.js --skriv        sätter märkena (före varje push som ändrar en länkad fil)
         node verktyg/versionsmarkera.js --sabba <fil>  NEGATIVT PROV: <fil> (från repots rot, standard
                                                        js/motor/keypad.css) räknas som ändrad utan nytt märke;
                                                        varje sida och registret ska fälla
   repprov-grind.js kör kontrollen för provsidorna. Ingen nätväg. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROT = path.join(__dirname, '..');
const UTESLUT = new Set(['.git', 'node_modules', 'Arkiv', '.claude', 'verktyg', 'mallar', 'fonts']);
const UTESLUT_FILER = new Set(['.git', 'node_modules', 'Arkiv', '.claude', 'verktyg', 'mallar']);   // registret och @import
const REGISTER = 'js/versionsmarken.js';
const args = process.argv.slice(2);
const SABBA = args.includes('--sabba') ? path.join(ROT, args[args.indexOf('--sabba') + 1] && !args[args.indexOf('--sabba') + 1].startsWith('--') ? args[args.indexOf('--sabba') + 1] : 'js/motor/keypad.css') : null;

const rel = p => path.relative(ROT, p).replace(/\\/g, '/');

// Textfilernas radslut räknas som LF, så att en utcheckning med CRLF (Windows) och en med LF ger samma märke
let minne = {};
function marke(fil){
  if (minne[fil]) return minne[fil];
  let b = fs.readFileSync(fil);
  if (/\.(js|css|html)$/.test(fil)) b = Buffer.from(b.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
  if (SABBA && path.resolve(fil) === path.resolve(SABBA)) b = Buffer.concat([b, Buffer.from('\n/* sabba */')]);
  return (minne[fil] = crypto.createHash('md5').update(b).digest('hex').slice(0, 8));
}
const finnsFil = f => fs.existsSync(f) && fs.statSync(f).isFile();

function delaUrl(url, fran){
  const q = url.indexOf('?'), bas = q < 0 ? url : url.slice(0, q), fraga = q < 0 ? '' : url.slice(q + 1);
  const fil = path.join(fran, bas);
  const nu = (/(?:^|&)v=([^&#]*)/.exec(fraga) || [])[1] || null;
  return { url, bas, fraga, fil, nu, ratt: finnsFil(fil) ? marke(fil) : null };
}
const lokal = url => !/^(https?:|data:|#|\/\/|mailto:)/.test(url) && !/['+{}$\s\\]/.test(url);

// Sidans lokala länkar: [{ url, bas, fraga, fil, nu, ratt }]; nu = märket som står, ratt = filens märke
function lankar(sida){
  const html = fs.readFileSync(path.join(ROT, sida), 'utf8'), ut = [];
  const kommentarer = []; { const re = /<!--[\s\S]*?-->/g; let k; while ((k = re.exec(html))) kommentarer.push([k.index, k.index + k[0].length]); }
  const re = /<(script|link)\b[^>]*>/g; let m;
  while ((m = re.exec(html))) {
    if (kommentarer.some(([a, b]) => m.index >= a && m.index < b)) continue;
    const tagg = m[0];
    if (m[1] === 'link' && !/\brel\s*=\s*["']?stylesheet\b/i.test(tagg)) continue;
    const a = new RegExp('\\b' + (m[1] === 'script' ? 'src' : 'href') + '="([^"]+)"').exec(tagg);
    if (!a || !lokal(a[1])) continue;
    ut.push(Object.assign(delaUrl(a[1], path.join(ROT, path.dirname(sida))), { pos: m.index }));
  }
  return { html, lankar: ut };
}

function ga(dir, uteslut, fn){
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (uteslut.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) ga(p, uteslut, fn); else fn(p, e.name);
  }
}
function sidor(){
  const ut = [];
  ga(ROT, UTESLUT, (p, n) => { if (n.endsWith('.html')) { const s = rel(p); if (lankar(s).lankar.length) ut.push(s); } });
  return ut.sort();
}
// Provsidorna: de som laddar repetitionsprovets bok (repprov-grind kontrollerar dem)
function provsidor(){ return sidor().filter(s => /js\/repprov\/repprov-bok\.js/.test(fs.readFileSync(path.join(ROT, s), 'utf8'))); }

// ── @IMPORT i css-filerna ──
function cssFiler(){ const ut = []; ga(ROT, UTESLUT_FILER, (p, n) => { if (n.endsWith('.css')) ut.push(rel(p)); }); return ut.sort(); }
function importer(css){
  const text = fs.readFileSync(path.join(ROT, css), 'utf8'), ut = [];
  const re = /@import\s+(?:url\(\s*)?(['"]?)([^'")\s;]+)\1/g; let m;
  while ((m = re.exec(text))) if (lokal(m[2])) ut.push(Object.assign(delaUrl(m[2], path.join(ROT, path.dirname(css))), { kalla: m[0] }));
  return { text, importer: ut };
}

// ── REGISTRET ──
function registerFiler(){
  const ut = [];
  ga(ROT, UTESLUT_FILER, (p, n) => { const r = rel(p); if (/\.(js|css)$/.test(n) && r !== REGISTER) ut.push(r); });
  return ut.sort();
}
function registerText(){
  const rader = registerFiler().map(f => `    ${JSON.stringify(f)}: "${marke(path.join(ROT, f))}"`);
  return `/* versionsmarken.js — REGISTRET för filer som laddas i kod (Joachim 2026-12-05; KONVENTIONER §2, VERSIONSMÄRKTA
   LÄNKAR). Skrivs av node verktyg/versionsmarkera.js --skriv, aldrig för hand. Fil (från repots rot) → märke (de åtta
   första tecknen av filens md5, radslut som LF). Versionsmarke(adress) lägger på ?v=<märke>; en adress utanför repot,
   en som redan bär v=, eller en fil som inte står här lämnas som den är. Sidan laddar registret före koden som
   använder det. */
(function(){
  var M = {
${rader.join(',\n')}
  };
  var s = document.currentScript, rot = s && s.src ? s.src.replace(/js\\/versionsmarken\\.js(?:[?#].*)?$/, '') : '';
  window.Versionsmarke = function(adress){
    try {
      var u = new URL(adress, document.baseURI);
      if(!rot || u.href.indexOf(rot) !== 0 || /[?&]v=/.test(u.search)) return adress;
      var m = M[decodeURI(u.href.slice(rot.length).split(/[?#]/)[0])];
      return m ? adress + (adress.indexOf('?') < 0 ? '?' : '&') + 'v=' + m : adress;
    } catch(e){ return adress; }
  };
})();
`;
}
// Registrets innehåll som det står: { fil: märke } eller null
function registerNu(){
  const f = path.join(ROT, REGISTER);
  if (!finnsFil(f)) return null;
  const ut = {}, re = /^\s*"([^"]+)": "([0-9a-f]{8})"/gm, t = fs.readFileSync(f, 'utf8'); let m;
  while ((m = re.exec(t))) ut[m[1]] = m[2];
  return ut;
}

// Sidor som använder Versionsmarke (i egen kod eller i en länkad fil) laddar registret före den
function registerordning(s){
  const fel = [];
  for (const sida of s) {
    const { html, lankar: l } = lankar(sida);
    const reg = l.find(x => rel(x.fil) === REGISTER);
    const egenKod = []; { const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/g; let m;
      while ((m = re.exec(html))) if (!/\bsrc=/.test(m[1]) && /\bVersionsmarke\(/.test(m[2])) egenKod.push(m.index); }
    const anvander = l.filter(x => rel(x.fil) !== REGISTER && /\.js$/.test(x.bas) && finnsFil(x.fil) && /\bVersionsmarke\(/.test(fs.readFileSync(x.fil, 'utf8')));
    const forsta = Math.min(...egenKod, ...anvander.map(x => x.pos));
    if (forsta === Infinity) continue;
    if (!reg) fel.push(`${sida}: använder Versionsmarke men laddar inte ${REGISTER}`);
    else if (reg.pos > forsta) fel.push(`${sida}: laddar ${REGISTER} efter koden som använder det`);
  }
  return fel;
}

// Kontrollen: en lista med fel ("<sida>: <fil> …"), tom när alla märken stämmer. Med en lista: bara de sidorna.
function kontroll(lista){
  const fel = [], s = lista || sidor();
  if (!s.length) fel.push('inga sidor att kontrollera');
  for (const sida of s) for (const x of lankar(sida).lankar) {
    if (!x.ratt) fel.push(`${sida}: ${x.bas} finns inte`);
    else if (x.nu !== x.ratt) fel.push(`${sida}: ${x.bas} har ${x.nu ? '?v=' + x.nu : 'inget märke'}, filen är ${x.ratt}`);
  }
  if (!lista) {
    for (const css of cssFiler()) for (const x of importer(css).importer) {
      if (!x.ratt) fel.push(`${css}: @import ${x.bas} finns inte`);
      else if (x.nu !== x.ratt) fel.push(`${css}: @import ${x.bas} har ${x.nu ? '?v=' + x.nu : 'inget märke'}, filen är ${x.ratt}`);
    }
    const nu = registerNu();
    if (!nu) fel.push(`${REGISTER} saknas`);
    else {
      const filer = registerFiler();
      for (const f of filer) { const r = marke(path.join(ROT, f)); if (nu[f] !== r) fel.push(`${REGISTER}: ${f} har ${nu[f] ? nu[f] : 'inget märke'}, filen är ${r}`); }
      for (const f of Object.keys(nu)) if (!filer.includes(f)) fel.push(`${REGISTER}: ${f} finns inte`);
    }
    fel.push(...registerordning(s));
  }
  return fel;
}

function nyUrl(x){
  const ovriga = x.fraga.split('&').filter(p => p && !/^v=/.test(p));
  return x.bas + '?' + ovriga.concat('v=' + x.ratt).join('&');
}
function skriv(lista){
  let antal = 0, sidorAndrade = 0, cssAndrade = 0, register = false;
  if (!lista) {
    // 1 @import (tills inget ändras: en importerad fil som själv importerar får sitt märke först)
    for (let varv = 0; varv < 10; varv++) {
      let andrat = false;
      for (const css of cssFiler()) {
        const { text, importer: im } = importer(css); let ny = text;
        for (const x of im) if (x.ratt && x.nu !== x.ratt) { ny = ny.split(x.kalla).join(x.kalla.replace(x.url, nyUrl(x))); antal++; }
        if (ny !== text) { fs.writeFileSync(path.join(ROT, css), ny); cssAndrade++; andrat = true; minne = {}; }
      }
      if (!andrat) break;
    }
    // 2 registret
    const f = path.join(ROT, REGISTER), t = registerText();
    if (!finnsFil(f) || fs.readFileSync(f, 'utf8') !== t) { fs.writeFileSync(f, t); register = true; minne = {}; }
  }
  // 3 sidorna
  for (const sida of (lista || sidor())) {
    const { html, lankar: l } = lankar(sida);
    let ny = html;
    for (const x of l) {
      if (!x.ratt || x.nu === x.ratt) continue;
      ny = ny.split('"' + x.url + '"').join('"' + nyUrl(x) + '"');
      antal++;
    }
    if (ny !== html) { fs.writeFileSync(path.join(ROT, sida), ny); sidorAndrade++; }
  }
  return { antal, sidorAndrade, cssAndrade, register };
}

module.exports = { sidor, provsidor, kontroll, skriv, lankar, registerNu, REGISTER };

if (require.main === module) {
  if (args.includes('--skriv')) {
    if (SABBA) { console.log('--skriv och --sabba går inte ihop'); process.exit(2); }
    const r = skriv();
    console.log(`✓ ${r.antal} länk(ar) märkta på ${r.sidorAndrade} sida/sidor och ${r.cssAndrade} css-fil(er)` + (r.register ? `; ${REGISTER} skrivet` : ''));
  }
  const s = sidor(), fel = kontroll();
  const n = s.reduce((t, x) => t + lankar(x).lankar.length, 0), reg = Object.keys(registerNu() || {}).length;
  const imp = cssFiler().reduce((t, c) => t + importer(c).importer.length, 0);
  fel.slice(0, 40).forEach(f => console.log('  ✗ ' + f));
  if (fel.length > 40) console.log(`  … och ${fel.length - 40} till`);
  if (SABBA) console.log(`SABBA: ${rel(SABBA)} räknas som ändrad utan nytt märke`);
  const sum = `${s.length} sidor, ${n} länkar, ${imp} @import, registret ${reg} filer`;
  console.log(fel.length ? `✗ VERSIONSMÄRKNINGEN RÖD (${fel.length}) · ${sum} — kör node verktyg/versionsmarkera.js --skriv`
    : `✓ VERSIONSMÄRKNINGEN GRÖN · ${sum}`);
  process.exit(fel.length ? 1 : 0);
}
