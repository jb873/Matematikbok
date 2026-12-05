/* versionsmarkera.js — VERSIONSMÄRKNING AV PROVSIDANS FILER (Joachim 2026-12-05).

   Joachims webbläsare kunde inte skriva i repetitionsprovets rutor efter dagens pushar, fast sidan fungerade i en ny
   Chrome. GitHub Pages skickar varje fil med Cache-Control: max-age=600, och en vanlig omladdning hämtar om sidan
   men tar skripten ur cachen. Då körs ny HTML med gamla JS-filer, eller nya filer blandade med gamla.

   Därför bär provsidans script- och css-länkar ?v=<märke>, där märket är de första åtta tecknen av filens md5 (radslut som LF).
   Märket byts när filen ändras och bara då: en ändrad fil får en ny adress och hämtas, medan de andra tas ur cachen.
   Ett commit-märke kan inte stå i den commit det namnger, och ett datum vore samma för två pushar samma dag.

   SIDORNA: varje .html i repot som laddar js/repprov/repprov-bok.js (repetitionsproven). Andra sidor rörs inte.
   LÄNKARNA: <script src="…"> och <link … href="…"> till filer i repot (inte http:, inte data:). Filer som bokskalet
   laddar själv (innehall/prov.js, via js/bok/bok.js som inte ändras) och css-filernas @import märks inte.

   KÖR:  node verktyg/versionsmarkera.js            kontroll: exit 1 om ett märke saknas eller inte stämmer
         node verktyg/versionsmarkera.js --skriv    sätter märkena (kör efter varje ändring av provets filer)
   repprov-grind.js kör kontrollen, så att en inaktuell sida fäller grinden. Ingen nätväg. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROT = path.join(__dirname, '..');
const UTESLUT = new Set(['.git', 'node_modules', 'Arkiv', '.claude', 'fonts']);

function sidor(){
  const ut = [];
  (function gå(dir){
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (UTESLUT.has(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) gå(p);
      else if (e.name.endsWith('.html') && /js\/repprov\/repprov-bok\.js/.test(fs.readFileSync(p, 'utf8'))) ut.push(path.relative(ROT, p).replace(/\\/g, '/'));
    }
  })(ROT);
  return ut.sort();
}

// Textfilernas radslut räknas som LF, så att en utcheckning med CRLF (Windows) och en med LF ger samma märke
function marke(fil){
  let b = fs.readFileSync(fil);
  if (/\.(js|css|html)$/.test(fil)) b = Buffer.from(b.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
  return crypto.createHash('md5').update(b).digest('hex').slice(0, 8);
}

// Sidans länkar: [{ helt, attr, url, fil, nu, ratt }]; nu = märket som står, ratt = filens märke
function lankar(sida){
  const html = fs.readFileSync(path.join(ROT, sida), 'utf8'), ut = [];
  const re = /<(script|link)\b[^>]*?\b(src|href)="([^"]+)"/g; let m;
  while ((m = re.exec(html))) {
    const url = m[3];
    if (/^(https?:|data:|#|\/\/)/.test(url)) continue;
    if (m[1] === 'link' && !/rel="stylesheet"/.test(m[0] + html.slice(m.index + m[0].length, html.indexOf('>', m.index)))) continue;
    const [bas, fraga] = url.split('?');
    const fil = path.join(ROT, path.dirname(sida), bas);
    const nu = (/(?:^|&)v=([^&]*)/.exec(fraga || '') || [])[1] || null;
    ut.push({ url, bas, fil, nu, ratt: fs.existsSync(fil) ? marke(fil) : null });
  }
  return { html, lankar: ut };
}

// Kontrollen: en lista med fel ("<sida>: <fil> …"), tom när alla märken stämmer
function kontroll(){
  const fel = [];
  const s = sidor();
  if (!s.length) fel.push('inga provsidor hittades (ingen .html laddar js/repprov/repprov-bok.js)');
  for (const sida of s) {
    const { lankar: l } = lankar(sida);
    for (const x of l) {
      if (!x.ratt) fel.push(`${sida}: ${x.bas} finns inte`);
      else if (x.nu !== x.ratt) fel.push(`${sida}: ${x.bas} har ${x.nu ? '?v=' + x.nu : 'inget märke'}, filen är ${x.ratt}`);
    }
  }
  return fel;
}

function skriv(){
  let antal = 0;
  for (const sida of sidor()) {
    const { html, lankar: l } = lankar(sida);
    let ny = html;
    for (const x of l) {
      if (!x.ratt || x.nu === x.ratt) continue;
      ny = ny.split('"' + x.url + '"').join('"' + x.bas + '?v=' + x.ratt + '"');
      antal++;
    }
    if (ny !== html) { fs.writeFileSync(path.join(ROT, sida), ny); console.log('  märkt: ' + sida); }
  }
  return antal;
}

module.exports = { sidor, kontroll, skriv };

if (require.main === module) {
  if (process.argv.includes('--skriv')) { const n = skriv(); console.log(`✓ ${n} länk(ar) märkta`); }
  const fel = kontroll();
  fel.forEach(f => console.log('  ✗ ' + f));
  const n = sidor().reduce((s, x) => s + lankar(x).lankar.length, 0);
  console.log(fel.length ? `✗ VERSIONSMÄRKNINGEN RÖD (${fel.length}) — kör node verktyg/versionsmarkera.js --skriv` : `✓ VERSIONSMÄRKNINGEN GRÖN · ${sidor().length} provsida, ${n} länkar`);
  process.exit(fel.length ? 1 : 0);
}
