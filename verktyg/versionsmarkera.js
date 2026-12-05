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
   Det som en sida laddar i kod (bokskalets innehall/, källornas skript, css-filernas @import) märks inte.

   KÖR:  node verktyg/versionsmarkera.js                kontroll: exit 1 om ett märke saknas eller inte stämmer
         node verktyg/versionsmarkera.js --skriv        sätter märkena (före varje push som ändrar en länkad fil)
         node verktyg/versionsmarkera.js --sabba <fil>  NEGATIVT PROV: <fil> (från repots rot, standard
                                                        js/motor/keypad.css) räknas som ändrad utan nytt märke;
                                                        varje sida som laddar den ska fälla
   repprov-grind.js kör kontrollen för provsidorna. Ingen nätväg. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROT = path.join(__dirname, '..');
const UTESLUT = new Set(['.git', 'node_modules', 'Arkiv', '.claude', 'verktyg', 'mallar', 'fonts']);
const args = process.argv.slice(2);
const SABBA = args.includes('--sabba') ? path.join(ROT, args[args.indexOf('--sabba') + 1] && !args[args.indexOf('--sabba') + 1].startsWith('--') ? args[args.indexOf('--sabba') + 1] : 'js/motor/keypad.css') : null;

const rel = p => path.relative(ROT, p).replace(/\\/g, '/');

// Textfilernas radslut räknas som LF, så att en utcheckning med CRLF (Windows) och en med LF ger samma märke
const minne = {};
function marke(fil){
  if (minne[fil]) return minne[fil];
  let b = fs.readFileSync(fil);
  if (/\.(js|css|html)$/.test(fil)) b = Buffer.from(b.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
  if (SABBA && path.resolve(fil) === path.resolve(SABBA)) b = Buffer.concat([b, Buffer.from('\n/* sabba */')]);
  return (minne[fil] = crypto.createHash('md5').update(b).digest('hex').slice(0, 8));
}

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
    if (!a) continue;
    const url = a[1];
    if (/^(https?:|data:|#|\/\/|mailto:)/.test(url) || /['+{}$\s\\]/.test(url)) continue;
    const q = url.indexOf('?'), bas = q < 0 ? url : url.slice(0, q), fraga = q < 0 ? '' : url.slice(q + 1);
    const fil = path.join(ROT, path.dirname(sida), bas);
    const nu = (/(?:^|&)v=([^&#]*)/.exec(fraga) || [])[1] || null;
    ut.push({ url, bas, fraga, fil, nu, ratt: fs.existsSync(fil) && fs.statSync(fil).isFile() ? marke(fil) : null });
  }
  return { html, lankar: ut };
}

function sidor(){
  const ut = [];
  (function ga(dir){
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (UTESLUT.has(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) ga(p);
      else if (e.name.endsWith('.html')) { const s = rel(p); if (lankar(s).lankar.length) ut.push(s); }
    }
  })(ROT);
  return ut.sort();
}
// Provsidorna: de som laddar repetitionsprovets bok (repprov-grind kontrollerar dem)
function provsidor(){ return sidor().filter(s => /js\/repprov\/repprov-bok\.js/.test(fs.readFileSync(path.join(ROT, s), 'utf8'))); }

// Kontrollen: en lista med fel ("<sida>: <fil> …"), tom när alla märken stämmer
function kontroll(lista){
  const fel = [], s = lista || sidor();
  if (!s.length) fel.push('inga sidor att kontrollera');
  for (const sida of s) for (const x of lankar(sida).lankar) {
    if (!x.ratt) fel.push(`${sida}: ${x.bas} finns inte`);
    else if (x.nu !== x.ratt) fel.push(`${sida}: ${x.bas} har ${x.nu ? '?v=' + x.nu : 'inget märke'}, filen är ${x.ratt}`);
  }
  return fel;
}

function nyUrl(x){
  const ovriga = x.fraga.split('&').filter(p => p && !/^v=/.test(p));
  return x.bas + '?' + ovriga.concat('v=' + x.ratt).join('&');
}
function skriv(lista){
  let antal = 0, sidorAndrade = 0;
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
  return { antal, sidorAndrade };
}

module.exports = { sidor, provsidor, kontroll, skriv, lankar };

if (require.main === module) {
  if (args.includes('--skriv')) {
    if (SABBA) { console.log('--skriv och --sabba går inte ihop'); process.exit(2); }
    const r = skriv(); console.log(`✓ ${r.antal} länk(ar) märkta på ${r.sidorAndrade} sida/sidor`);
  }
  const s = sidor(), fel = kontroll(s);
  const n = s.reduce((t, x) => t + lankar(x).lankar.length, 0);
  fel.slice(0, 40).forEach(f => console.log('  ✗ ' + f));
  if (fel.length > 40) console.log(`  … och ${fel.length - 40} till`);
  if (SABBA) console.log(`SABBA: ${rel(SABBA)} räknas som ändrad utan nytt märke`);
  console.log(fel.length ? `✗ VERSIONSMÄRKNINGEN RÖD (${fel.length}) · ${s.length} sidor, ${n} länkar — kör node verktyg/versionsmarkera.js --skriv`
    : `✓ VERSIONSMÄRKNINGEN GRÖN · ${s.length} sidor, ${n} länkar`);
  process.exit(fel.length ? 1 : 0);
}
