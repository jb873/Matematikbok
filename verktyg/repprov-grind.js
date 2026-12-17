/* repprov-grind.js — REPETITIONSPROVENS FACIT OCH INNEHÅLL (Joachim 2026-12-05, KONVENTIONER REPETITIONSPROV).

   Läser varje prov i js/data/repprov/ med provets egen kärna (js/repprov/repprov-karna.js), faktorträdets rättning
   (js/repprov/faktortrad.js) och provbyggarens (gradeSub, isPrime). Ingen webbläsare.

   KRÄVS PER PROV
     TAGG        varje uppgift är taggad med en nod som finns i provets taxonomi; ett löv loggas, en nod som inte
                 är ett löv loggas inte (varning: föreslå ett löv)
     MOMENT      provets moment (moment: [{ namn, lov }]) är grupper av befintliga löv: varje löv finns och är ett löv,
                 inget löv står i två moment, och varje uppgifts löv står i exakt ett moment (Joachim 2026-12-05).
                 En uppgift med eget moment (moment: '<namn>', terminsprovet 2026-12-10): momentet finns och har
                 uppgiftens löv. Ett löv får stå i flera moment bara om varje uppgift på lövet har sitt eget moment.
                 MOMENTGRUPPEN prövas med ett eget litet prov: två uppgifter på två löv i samma moment ger ett moment
                 med summerad poäng, och var uppgift loggar på sitt eget löv
     FACIT       varje deluppgift har ett facit (svar, intervall, mellan, luckor, ordning eller faktorträd), och facit
                 rättas som rätt i provets egen rättning (svaret med sina decimaler, intervallets mitt)
     LUCKOR      luckornas tal satta i texten ger en sann likhet (grinden räknar själv: tiondelar, hundradelar, hel)
     ORDNING     facit är talraden (intro) i storleksordning; samma tal i annan ordning är fel
     MELLANLED   innehållsfilens facitkedja (led) rättas som rätt; bara slutsvaret, eller frågan = slutsvaret, är fel
     METODLED    samma sak för metodledsregeln (Joachim 2026-12-10), och ett led med ett annat värde är fel
     TALFÖLJD    luckor i en talföljd utan = (2,96  2,98  ☐  3,02  ☐): talen med luckorna har samma steg, eller en
                 ökning som växer lika mycket varje gång (algebrans mönster: 30  31  33  36  ☐)
     ALGEBRA     uttryck, förenkla, insättning och rader (Joachim 2026-12-11): facit rätt, likvärdiga uttryck rätt, ett
                 ensamt tal fel, fel värde fel, förenklat i fel ordning fel med beskedet, ett ensamt svar på en
                 radformsuppgift fel, en ekvationsrad med annan lösning fel, balansmetodens radkrav som facit säger
     ÖVERSLAG    en deluppgift med intervall (överslag) godtar inte det exakta svaret utan ett led med avrundade tal:
                 "576" och "18 · 32 = 576" är fel, facits överslag (led) är rätt (Joachim 2026-12-05)
     DELENS LÖV  ett löv per del finns, är ett löv och står i samma moment som uppgiftens; i en uppgift med avsnitt
                 (åk 8 Procent bok 4, 2026-12-14: delarnas löv i olika moment) i exakt ett moment, där delen räknas
     PROCENT     procent i rutan (Joachim 2026-12-14, åk 8 Procent): "p %" i kedjan, formen procent med beskedet,
                 ≈ med avrundningsregeln, … som avkortad visning, metodled mot frågans uttryck (fasta fall); i provens
                 data: facit med procenttecken är rätt, utan tecknet (eller som decimaltal) fel med beskedet, en decimal
                 för mycket fel, och en fel avrundning före svaret (≈ mellan) fel fast slutsvaret är rätt; efterarbetet
                 2026-12-14: facits kedja utan procenttecknet sist är fel med beskedet, ett ensamt slutsvar på en del
                 med metodled och avrundningsregel är fel, och procentenheter (5 % − 3 % = 2) godtas med % på talen men
                 inte i svaret
     LIKVÄRDIGT  42,50 = 42,5, 1 000 = 1000 och 42.5 godtas; ett avrundat svar med fel antal decimaler godtas inte
     BRÅK        bråk i rutan (nattorder del 4): staplade bråk [3/4] och blandad form 2[1/3], i ett bråkprov också 3/4 och
                 2 1/3; bråkstrecket är inget räknetecken; "av" är gånger; ett led med fel värde är fel; rätt värde i fel
                 form är fel, med beskedet "Skriv svaret i <form>"
     FAKTORTRÄD  starttalet är ett heltal som inte är ett primtal; det rätta trädet rättas som rätt, och trädets
                 regler fäller: faktorn 1, 1 markerat som primtal, en gren som slutar omarkerad, fel produkt, och
                 en uppdelning som inte stämmer — Joachims sabotage 18 → 3 · 5, 5 → 2 · 3 (primtalen ger 18) är fel
     SKALAN      fyrfärgsskalan: 100 % grön, ≥ 60 % gul, 34–59 % orange, < 34 % röd
     LOGGNINGEN  avslut loggar ett försök per besvarad uppgift på lövet, utan lövfält (färgar inte trädet)
     KORTET      kapitelsidan som listar provet pekar på en sida som finns, med provets innehållsfil
     VERSIONSMÄRKNINGEN  provsidans script- och css-länkar bär ?v=<filens md5-märke> (verktyg/versionsmarkera.js)
     PROBLEMLÖSNINGEN (order Joachim 2026-12-15): en prob-del är problemlösningsmotorns modell. ProbModell.granska utan
                 fel, modellens värden = facit, formen ekvation bara för Följa instruktion; facits lösning i den sparade
                 formen rättas som rätt, fel svar, fel ekvation, fel sista rad och svar utan enhet som fel, en lösning
                 med en annan del som x som rätt, och ett tomt svar som obesvarat (kärnans rattaDel, bladens rättning)
     PROVSTUBBEN innehall/prov.js bredvid provsidan laddas av bok.js utan märke (bok.js ändras inte). Därför är filen
                 bara stubben Bok.niva('prov', RepprovBok.bokdata()) (och en kommentar): innehållet står i märkta filer

   NEGATIVA PROV (grinden ska bli röd):  --sabba primtal   ett faktorträds starttal blir ett primtal (17)
                                         --sabba facit     en deluppgifts facit blir fel
                                         --sabba lov       en uppgifts tagg blir en nod som inte finns
                                         --sabba lucka     luckornas tal blir tio gånger för stora
                                         --sabba ordning   storleksordningen vänds
                                         --sabba overslag  exakt svar utan överslag: överslagens krav tas bort
                                         --sabba metodled  metodledens krav tas bort: ett ensamt svar godtas
                                         --sabba potens    grundpotensformens krav tas bort (POTENSER I RUTAN)
                                         --sabba besked    decimalformens besked tas bort ur FORMBESKED (FORMBESKEDEN)
                                         --sabba avrundning ≈ blir fritt i procentdelarna (allt före sista ≈ faller
                                                           bort): en fel avrundning före svaret godtas
                                         --sabba prob      problemens villkor ändras (högerledet + 1): facit blir fel
   KÖR:  node verktyg/repprov-grind.js [--sabba primtal|facit|lov|lucka|ordning|overslag|metodled|potens|besked|avrundning|prob]
   Exit 1 vid brott. Ingen nätväg, ingen fil ändras. */
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.join(__dirname, '..');
const args = process.argv.slice(2), sabba = args.includes('--sabba') ? args[args.indexOf('--sabba') + 1] : null;

// en minimal sida: localStorage i minnet, inget DOM
const minne = {};
global.window = global;
global.localStorage = { getItem: k => (k in minne ? minne[k] : null), setItem: (k, v) => { minne[k] = String(v); }, removeItem: k => { delete minne[k]; } };
global.document = { addEventListener() {}, querySelector() { return null; }, getElementById() { return null }, querySelectorAll() { return []; } };
const las = f => require(path.join(ROT, f));
['js/data/k1-taxonomi.js', 'js/data/k2-taxonomi.js', 'js/data/k3-taxonomi.js', 'js/data/k4-taxonomi.js', 'js/provbyggare/provbyggar-motor.js', 'js/repprov/repprov-karna.js', 'js/repprov/faktortrad.js',
  // ALGEBRA I RUTAN (2026-12-11): plattformens egna rättare, som provsidan laddar dem
  'js/motor/alg-brak.js', 'js/motor/ekvationer-balans/ekv-parser.js', 'js/motor/ekvationer-balans/ekv-rattare.js',
  // ÅK 8 ALGEBRA (2026-12-13): åttans mellanledsrättare från k2 d3 (parentesled, parentesraden)
  'js/motor/mellanled-rattare.js',
  // PROBLEMLÖSNINGEN (2026-12-15): problemlösningsmotorn, som provsidan laddar den (bladen monterar inget utan sida)
  'js/motor/problemlosning/prob-modell.js', 'js/motor/problemlosning/prob-rattare.js', 'js/motor/problemlosning/prob-blad.js',
  'js/motor/problemlosning/prob-blad2.js',
  // STICKFIGUREN (A1, 2026-12-11): mönsterfamiljerna, som provsidan ritar dem
  'js/motor/figur/svg-monster.js'].forEach(las);
// bladens kärna är globala funktioner (ett klassiskt script): körs i det globala rummet, som på sidan
require('vm').runInThisContext(fs.readFileSync(path.join(ROT, 'js/motor/blad/blad-karna-b.js'), 'utf8'), { filename: 'blad-karna-b.js' });
const DATA = path.join(ROT, 'js/data/repprov');
fs.readdirSync(DATA).filter(f => f.endsWith('.js')).forEach(f => las('js/data/repprov/' + f));

const R = window.Repprov, F = window.Faktortrad, PM = window.ProvbyggarMotor;
const brott = [], varningar = [];
const fel = (x) => brott.push(x);

// --sabba: ändra datan i minnet (aldrig på disk)
const prov = R.alla();
if (sabba === 'primtal') { const d = prov.flatMap(p => p.uppgifter.flatMap(u => u.delar)).find(d => d.typ === 'faktortrad'); if (d) d.tal = 17; }
if (sabba === 'lucka') { const d = prov.flatMap(p => p.uppgifter.flatMap(u => u.delar)).find(d => d.luckor); if (d) d.luckor = d.luckor.map(x => x * 10); }
if (sabba === 'metodled') prov.forEach(p => p.uppgifter.forEach(u => u.delar.forEach(d => { delete d.metodled; })));
if (sabba === 'prob') prov.forEach(p => p.uppgifter.forEach(u => u.delar.forEach(d => { if (d.prob) d.prob.villkor = d.prob.villkor.map(v => v + ' + 1'); })));
if (sabba === 'overslag') prov.forEach(p => p.uppgifter.forEach(u => u.delar.forEach(d => { delete d.overslag; })));
if (sabba === 'ordning') { const d = prov.flatMap(p => p.uppgifter.flatMap(u => u.delar)).find(d => d.ordning); if (d) d.ordning = d.ordning.slice().reverse(); }
if (sabba === 'lov') { prov[0].uppgifter[0].lov = 'finns:inte'; }
// --sabba avrundning: rättningen som om ≈ vore fritt i procentdelarna (allt före sista ≈ faller bort)
if (sabba === 'avrundning') { const org = R.rattaDel; R.rattaDel = (d, s) => org(d, d && d.procent && typeof s === 'string' && /≈/.test(s) ? s.replace(/^.*≈\s*/, '') : s); }
if (sabba === 'stickor') prov.forEach(p => p.uppgifter.forEach(u => [u].concat(u.delar).forEach(x => { if (x.figur && x.figur.typ === 'stickor') x.figur.start += 1; })));

// --sabba facit: den första del vars fråga grinden kan räkna (tallinjens A, B, C står bara i bilden)
if (sabba === 'facit') { const d = prov.flatMap(p => p.uppgifter.flatMap(u => u.delar)).find(d => d.svar != null && varde(d.fraga) != null); if (d) d.svar = d.svar + 1; }

// Frågans värde, räknat av grinden själv (oberoende av facit): ett uttryck med tal, · : / + − och parenteser.
// Allt annat (en mening, ett tal mellan …) räknas inte: null.
// POTENSER (åk 8, 2026-12-13): grinden läser själv upphöjda exponenter (2³, 10⁻², (6 − 2)³) och √ (√49, √(5² + 12²)):
// en potens blir Math.pow(bas, exponent), så att −3⁴ = −(3⁴); roten ur ett tal, en parentes eller en potens
const UPPH = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
function potJS(t) {
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^(' + m.split('').map(c => UPPH[c]).join('') + ')');
  const P = '(\\((?:[^()]|\\([^()]*\\))*\\)|\\d+(?:\\.\\d+)?)';
  for (let i = 0; i < 6 && /\^/.test(t); i++) t = t.replace(new RegExp(P + '\\^\\((-?\\d+)\\)', 'g'), 'Math.pow($1,$2)');
  for (let i = 0; i < 6 && /√/.test(t); i++) t = t.replace(new RegExp('√(Math\\.pow\\([^()]*\\)|' + P + ')', 'g'), 'Math.sqrt($1)');
  return t;
}
function varde(fraga) {
  if (!fraga) return null;
  let t = String(fraga).replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1').replace(/·/g, '*').replace(/:/g, '/').replace(/[−–]/g, '-').replace(/,/g, '.');
  if (/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻√^]/.test(t)) {
    if (!/^[\d.+\-*/() ⁰¹²³⁴⁵⁶⁷⁸⁹⁻√^]+$/.test(t) || !/\d/.test(t)) return null;
    t = potJS(t.replace(/\s/g, ''));
    try { const v = Function('"use strict";return (' + t + ')')(); return Number.isFinite(v) ? v : null; } catch (e) { return null; }
  }
  if (!/^[\d.+\-*/() ]+$/.test(t) || !/\d/.test(t)) return null;
  try { const v = Function('"use strict";return (' + t + ')')(); return Number.isFinite(v) ? v : null; } catch (e) { return null; }
}
// BRÅKPROVET (nattorder del 5): grinden läser blandad form (2 1/4 = 2 + 1/4, bråkdelen mindre än 1) och "av" (gånger)
// själv, oberoende av kärnans läsning
function vardeB(fraga, brak) {
  if (!brak || !fraga) return varde(fraga);
  const t = String(fraga).replace(/[−–]/g, '-')
    .replace(/(^|[^\d,])(\d+)[\s ]+(\d+)\s*\/\s*(\d+)/g, (m, f, h, a, b) => +a < +b ? f + '(' + h + '+' + a + '/' + b + ')' : m)
    .replace(/(^|[^a-zåäö])av(?![a-zåäö])/g, '$1·');
  return varde(t);
}
const komma = (x, dec) => (dec != null ? Number(x).toFixed(dec) : String(x)).replace('.', ',');
function primfaktorer(n) { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; }
// ett rätt faktorträd: dela av den minsta primfaktorn i taget
function rattTrad(tal) {
  const nod = (v, rot) => { const f = primfaktorer(v); if (f.length === 1) return { v: String(v), p: true, b: null };
    return { v: String(v), p: false, b: [{ v: String(f[0]), p: true, b: null }, nod(v / f[0])] }; };
  return nod(tal, true);
}

/* PROCENT I RUTAN (Joachim 2026-12-14, åk 8 Procent): varje procentdel i provens data, med kärnans rättning */
let procentDelar = 0, avrundningsKoll = 0, kedjaUtanTecken = 0, ensamAvrundad = 0, procentenhetKoll = 0;
function procentDel(p, u, d, var_) {
  procentDelar++;
  const r = s => R.rattaDel(d, s), sv = [].concat(d.svar)[0];
  const led = d.led ? String(d.led).split(/\s[=≈]\s/) : [];
  const fore = led.length > 1 ? String(d.led).slice(0, String(d.led).lastIndexOf(led[led.length - 1])) : '';
  if (d.form === 'procent') {
    if (!/%$/.test(String(d.visa || ''))) fel(`${var_}: PROCENT – facit ${d.visa} har inget procenttecken`);
    const pt = sv * 100, pk = komma(Math.round(pt * 1e9) / 1e9);
    // utan procenttecknet, ensamt och efter facits kedja (efterarbetet 2026-12-14 punkt 2: 42/75 = 56/100 = 56), och som
    // decimaltal: fel, med beskedet (ett formbyte, 0,8 = 80 %: "0,8 = 0,8" är inget metodled och prövas inte)
    const dec = komma(Math.round(sv * 1e12) / 1e12), sistaFore = fore.replace(/\s*[=≈]\s*$/, '').split(/\s[=≈]\s/).pop().trim();
    if (fore) kedjaUtanTecken++;
    for (const x of [d.metodled ? null : pk, fore ? fore + pk : null, sistaFore === dec ? null : fore + dec].filter(x => x != null)) {
      if (r(x) !== 'fel') fel(`${var_}: PROCENT – "${x}" (utan procenttecknet) godtas`);
      if (R.formBesked(d, x) !== 'Skriv svaret i procentform') fel(`${var_}: PROCENT – "${x}" ger beskedet ${JSON.stringify(R.formBesked(d, x))}`);
    }
    if (d.decimaler != null && r(fore + komma(pt, d.decimaler + 1) + ' %') !== 'fel') fel(`${var_}: PROCENT – en decimal för mycket (${komma(pt, d.decimaler + 1)} %) godtas`);
  } else if (d.svar != null && !d.rader && r(fore + komma(Math.round(sv * 1e9) / 1e9) + ' %') !== 'fel') fel(`${var_}: PROCENT – svaret med procenttecken godtas i formen ${d.form}`);
  // METODLED MED AVRUNDNINGSREGELN (efterarbetet punkt 1): ett ensamt slutsvar är fel, facits kedja rätt
  if (d.metodled && d.decimaler != null) {
    if (r(d.visa) !== 'fel') fel(`${var_}: PROCENT – ett ensamt slutsvar (${d.visa}) godtas fast delen har metodled`); else ensamAvrundad++;
  }
  // PROCENTENHETER (efterarbetet punkt 3): facits kedja med % på talen är rätt, med % i svaret fel
  if (d.procentenheter) {
    if (!fore) fel(`${var_}: PROCENT – procentenheter utan kedja i facit`);
    else {
      const medTecken = fore.replace(/(\d+(?:,\d+)?)(?![\d,])/g, '$1 %') + d.visa;
      if (r(medTecken) !== 'ratt') fel(`${var_}: PROCENT – procentenheterna "${medTecken}" godtas inte`);
      else if (r(medTecken + ' %') !== 'fel' || r(d.visa + ' %') !== 'fel') fel(`${var_}: PROCENT – procentenheterna med procenttecken i svaret ("${medTecken} %") godtas`);
      else procentenhetKoll++;
    }
  }
  // ≈ MED AVRUNDNINGSREGELN: en fel avrundning före svaret ("23/41 ≈ 0,562 ≈ 56 %") är fel, fast slutsvaret är rätt
  if (d.decimaler != null && led.length > 1) {
    const x0 = varde(String(led[0]).replace(/(\d+(?:,\d+)?)\s*%/g, '($1/100)'));
    if (x0 == null) { fel(`${var_}: PROCENT – grinden kan inte räkna ${led[0]}`); return; }
    const k = d.decimaler + (d.form === 'procent' ? 2 : 0) + 2, felT = (Math.round(x0 * 10 ** k) + 1) / 10 ** k;
    const s = led[0] + ' ≈ ' + komma(felT, k) + ' ≈ ' + d.visa;
    if (r(s) !== 'fel') fel(`${var_}: PROCENT – en fel avrundning före svaret godtas: "${s}"`); else avrundningsKoll++;
  }
}
let antalDelar = 0, faktaKoll = 0, ordningsKoll = 0;
/* ALGEBRA I RUTAN (Joachim 2026-12-11, order Terminsprov Algebra): uttryck, förenkla och rader prövas med kärnans
   rättning, som kopplar bladens och ekvationssidans rättare. Ordern: facit ger allt rätt, ett fel svar ger 0, ett ensamt
   svar på en radformsuppgift ger fel, en ekvationsrad med annan lösning ger fel, ett förenklat svar i fel ordning ger
   beskedet. Insättningen (insatt) går genom mellanledens prov nedan, och prövas dessutom här. */
const ORDNINGSBESKED = 'Rätt värde – skriv svaret i bokstavsordning.';
const plus1 = s => { const t = String(s).replace(/\d+/, x => String(Number(x) + 1)); return t !== String(s) ? t : String(s) + ' + 1'; };   // utan siffra (x²): + 1
// termerna i omvänd ordning: "500 − 85x" → "−85x + 500"; ett uttryck med en term: null
function omvand(s) {
  const t = String(s).trim().split(/ (?=[+−] )/);
  if (t.length < 2) return null;
  const tecken = t.map((x, i) => i === 0 ? (x.startsWith('−') ? ['−', x.slice(1)] : ['+', x]) : [x[0], x.slice(2)]);
  return tecken.reverse().map(([tk, x], i) => i === 0 ? (tk === '−' ? '−' : '') + x : ' ' + tk + ' ' + x).join('');
}
// tusentalen först (åk 8 Procent bok 9, 2026-12-14: 4 500/0,05 är ett tal i täljaren)
const brakRad = r => r.map(c => String(c).replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1').replace(/(\S+)\/(\S+)/g, (m, t, n) => {
  // en öppen parentes före täljaren (2(x/4 + 9), åk 8 bok 9) står kvar utanför bråket
  const o = (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length, i = o > 0 ? t.lastIndexOf('(') + 1 : 0;
  return t.slice(0, i) + '[' + t.slice(i) + '|' + n + ']'; }));   // facits 3x/3 som radens staplade bråk
/* ORDSVAR, VALFRI ORDNING OCH MARKERA (Joachim 2026-12-11, Taluppfattning bok 1 v2): kärnans rättning med bladens
   jamforFritext och valruta. Facit ger rätt, ett fel svar ger fel, och grinden räknar facit själv där den kan:
   talsorten för siffrans plats, de första primtalen och primtalen bland talen. */
const TALSORT = { 4: 'tiotusental', 3: 'tusental', 2: 'hundratal', 1: 'tiotal', 0: 'ental', '-1': 'tiondelar', '-2': 'hundradelar', '-3': 'tusendelar', '-4': 'tiotusendelar' };
const ORDTAL = { 1: 'en', 2: 'två', 3: 'tre', 4: 'fyra', 5: 'fem', 6: 'sex', 7: 'sju', 8: 'åtta', 9: 'nio' };
function v2Del(p, u, d, var_) {
  const r = (s) => R.rattaDel(d, s);
  if (d.ord) {
    if (!Array.isArray(d.ord) || !d.ord.length) { fel(`${var_}: ORDSVAR – inga godtagna svar`); return; }
    d.ord.forEach(o => { if (r(o) !== 'ratt') fel(`${var_}: ORDSVAR – "${o}" rättas inte som rätt`); });
    const stor = '  ' + d.ord[d.ord.length - 1].toUpperCase().replace(/ /g, '   ') + ' ';
    if (r(stor) !== 'ratt') fel(`${var_}: ORDSVAR – versaler och extra mellanslag ("${stor}") godtas inte`);
    if (r('') !== 'tom') fel(`${var_}: ORDSVAR – ett tomt svar är inte obesvarat`);
    // talsorten för siffrans plats: "Vilket värde har siffran 4?" och talet 7 438 → 4 hundratal
    const sm = /siffran (\d)/.exec(u.rubrik || ''), tal = String(d.fraga).replace(/[  ]/g, '');
    const i = sm ? tal.indexOf(sm[1]) : -1;
    if (i < 0 || tal.indexOf(sm[1], i + 1) >= 0) { fel(`${var_}: ORDSVAR – grinden hittar inte en ensam siffra ${sm && sm[1]} i ${d.fraga}`); return; }
    const komma = tal.indexOf(','), exp = (komma < 0 ? tal.length : komma) - i - (komma < 0 || i < komma ? 1 : 0);
    const ratt = sm[1] + ' ' + TALSORT[exp];
    if (!d.ord.includes(ratt) || !d.ord.includes(ORDTAL[sm[1]] + ' ' + TALSORT[exp])) fel(`${var_}: ORDSVAR – siffran ${sm[1]} i ${d.fraga} är ${ratt}, facit säger ${d.ord.join(' / ')}`);
    else faktaKoll++;
    const annan = sm[1] + ' ' + TALSORT[exp + 1];
    if (r(annan) !== 'fel') fel(`${var_}: ORDSVAR – fel talsort "${annan}" godtas`);
    const varde = komma2(Number(sm[1]) * 10 ** exp);
    if (r(varde) !== 'fel') fel(`${var_}: ORDSVAR – värdet som tal (${varde}) godtas, fast uppgiften säger "Svara med ord"`);
    return;
  }
  if (d.valfriOrdning) {
    const f = d.valfriOrdning.map(x => komma2(x));
    if (r(f) !== 'ratt') fel(`${var_}: VALFRI ORDNING – facit ${f.join(' ; ')} rättas inte som rätt`);
    if (f.length > 1 && r(f.slice().reverse()) !== 'ratt') fel(`${var_}: VALFRI ORDNING – facit i omvänd ordning godtas inte`);
    if (r(f.map(() => '')) !== 'tom' || r(undefined) !== 'tom') fel(`${var_}: VALFRI ORDNING – tomma rutor är inte obesvarade`);
    const dubbel = f.slice(); dubbel[dubbel.length - 1] = f[0];
    if (f.length > 1 && r(dubbel) !== 'fel') fel(`${var_}: VALFRI ORDNING – samma tal två gånger (${dubbel.join(' ; ')}) godtas`);
    const ettFel = f.slice(); ettFel[ettFel.length - 1] = komma2(d.valfriOrdning[f.length - 1] + 1);
    if (r(ettFel) !== 'fel') fel(`${var_}: VALFRI ORDNING – ett fel tal godtas`);
    if (f.length > 1 && r(f.slice(0, -1).concat([''])) !== 'fel') fel(`${var_}: VALFRI ORDNING – en tom ruta bland ifyllda godtas`);
    // "de tre första primtalen": grinden räknar dem
    const m = /(\S+) första primtalen/.exec(d.fraga || '');
    if (m) { const n = d.valfriOrdning.length, pr = []; for (let k = 2; pr.length < n; k++) if (PM.isPrime(k)) pr.push(k);
      if (pr.join() !== d.valfriOrdning.slice().sort((a, b) => a - b).join()) fel(`${var_}: VALFRI ORDNING – de ${n} första primtalen är ${pr.join(', ')}, facit säger ${d.valfriOrdning.join(', ')}`); else faktaKoll++; }
    return;
  }
  if (d.markera) {
    const ratt = d.ratt.map(String), alla = d.markera.map(String);
    if (!ratt.length || ratt.some(x => !alla.includes(x))) { fel(`${var_}: MARKERA – facit ${ratt.join(', ')} står inte bland talen`); return; }
    if (r(ratt) !== 'ratt' || r(ratt.slice().reverse()) !== 'ratt') fel(`${var_}: MARKERA – facit ${ratt.join(', ')} rättas inte som rätt`);
    if (r([]) !== 'tom' || r(undefined) !== 'tom') fel(`${var_}: MARKERA – inget markerat är inte obesvarat`);
    const extra = alla.find(x => !ratt.includes(x));
    if (extra && r(ratt.concat([extra])) !== 'fel') fel(`${var_}: MARKERA – facit och ett tal till (${extra}) godtas`);
    if (ratt.length > 1 && r(ratt.slice(0, -1)) !== 'fel') fel(`${var_}: MARKERA – ett rätt tal saknas och godtas ändå`);
    if (r(alla) !== 'fel') fel(`${var_}: MARKERA – alla tal markerade godtas`);
    if (/primtal/i.test(d.fraga || '')) { const pr = d.markera.filter(x => PM.isPrime(x)).map(String);
      if (pr.join() !== ratt.slice().sort((a, b) => a - b).join()) fel(`${var_}: MARKERA – primtalen bland talen är ${pr.join(', ')}, facit säger ${ratt.join(', ')}`); else faktaKoll++; }
    return;
  }
}
const komma2 = x => String(Math.round(x * 1e9) / 1e9).replace('.', ',');
let parentesKoll = 0, gradKoll = 0, radkravSkillnad = [], valfrittMotRubrik = [];
// Grinden räknar graden själv: termerna (på toppnivå) ska ha avtagande grad (x² före x före talet)
function potensOrdning(s) {
  const t = String(s).replace(/\s/g, '').replace(/[−–]/g, '-').split(/(?=[+-])/).filter(Boolean);
  const g = t.map(x => (x.match(/[a-z]/g) || []).length + (x.match(/²/g) || []).length + 2 * (x.match(/³/g) || []).length);
  return g.every((x, i) => i === 0 || x <= g[i - 1]);
}
// Byt tecknet framför den andra termen i ett led (ett teckenfel i ledet utan parentes)
const plus1Tecken = l => { let n = 0; return l.replace(/ ([+−]) /g, (m, op) => (++n === 2 || (n === 1 && !/ [+−] .* [+−] /.test(l))) ? (op === '+' ? ' − ' : ' + ') : m); };
// PROBLEMLÖSNINGEN: elevsvar i den sparade formen — facits lösning, felaktiga lösningar, en annan del som x
function probLosn(d) {
  const EP = window.EkvParser, M = window.ProbModell, p = d.prob;
  const jamn = v => Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6;
  const komma = v => { const r = Math.round(v * 1e6) / 1e6; return String(r).replace('.', ','); };
  const enhet = p.enhet === 'grader' ? '°' : p.enhet ? ' ' + p.enhet : '';
  const xk = p.losning.x, nycklar = p.delar.map(x => x.nyckel);
  // varje del som linjär funktion av x-delen: del = a·X + b
  const lin = {};
  nycklar.forEach(k => {
    if (k === xk) { lin[k] = { a: 1, b: 0 }; return; }
    const rel = p.relationer.find(r => r.startsWith(k + ' = '));
    const h = rel.slice(k.length + 3), v0 = M.utvardera(h, { [xk]: 0 }), v1 = M.utvardera(h, { [xk]: 1 });
    lin[k] = { a: v1 - v0, b: v0 };
  });
  const X = p.facit[nycklar.indexOf(xk)];
  // uttrycken med del k2 som x: X = (x − b2)/a2, del k = a·X + b
  const uttryckMed = k2 => {
    const ut = {};
    nycklar.forEach(k => {
      if (k === k2) { ut[k] = 'x'; return; }
      // a/a2 · x + (b − a·b2/a2)
      const A = lin[k].a / lin[k2].a, B = lin[k].b - lin[k].a * lin[k2].b / lin[k2].a;
      let s = Math.abs(A - 1) < 1e-9 ? 'x' : Number.isInteger(Math.round(1 / A * 1e9) / 1e9) && A < 1 && A > 0 ? 'x/' + komma(1 / A) : komma(A) + 'x';
      if (Math.abs(B) > 1e-9) s = B < 0 ? s + ' − ' + komma(-B) : s + ' + ' + komma(B);
      ut[k] = s;
    });
    return ut;
  };
  // en kedja: ekvationen, sedan Ax + B = C, Ax + B − B = C − B, Ax = D, Ax/A = D/A, x = lösningen
  const kedja = (vl, hl) => {
    const L = EP.parseSida(vl, { variabel: 'x' }), H = EP.parseSida(hl, { variabel: 'x' });
    let A = L.a - H.a, B = L.b, C = H.b;   // Ax + B = C
    const rader = [[vl, hl]]; let ax = (Math.abs(A - 1) < 1e-9 ? '' : komma(A)) + 'x';
    const lagg = (a, b) => { const f = rader[rader.length - 1]; if ((f[0] + '=' + f[1]).replace(/\s/g, '') !== (a + '=' + b).replace(/\s/g, '')) rader.push([a, b]); };
    // bråk i ekvationen (x/3 + x = 84): båda leden multipliceras först med nämnaren, som eleven gör
    if (!jamn(A)) {
      const m = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12].find(m2 => jamn(A * m2) && jamn(B * m2) && jamn(C * m2));
      A *= m; B *= m; C *= m;
      ax = komma(A) + 'x';
      lagg(komma(A) + 'x' + (Math.abs(B) > 1e-9 ? (B < 0 ? ' − ' + komma(-B) : ' + ' + komma(B)) : ''), komma(C));
    }
    if (Math.abs(B) > 1e-9) {
      lagg(ax + (B < 0 ? ' − ' + komma(-B) : ' + ' + komma(B)), komma(C));
      lagg(ax + (B < 0 ? ' − ' + komma(-B) + ' + ' + komma(-B) : ' + ' + komma(B) + ' − ' + komma(B)), komma(C) + (B < 0 ? ' + ' + komma(-B) : ' − ' + komma(B)));
    }
    lagg(ax, komma(C - B));
    if (Math.abs(A - 1) > 1e-9) lagg(ax + '/' + komma(A), komma(C - B) + '/' + komma(A));
    lagg('x', komma((C - B) / A));
    return rader;
  };
  // villkoret med elevens uttryck: ekvationens vänster- och högerled i x
  const ekvation = ut => {
    const v = p.villkor[0].split('=');
    const satt = s => nycklar.reduce((t, k) => t.replace(new RegExp(k + '(?![0-9])', 'g'), '(' + ut[k] + ')'), s).trim();
    return [satt(v[0]), satt(v[1])];
  };
  const insatt = (uttr, x) => uttr.replace(/(\d)x/g, '$1 · ' + komma(x)).replace(/x/g, komma(x));
  const ARUTTRYCK = t => { const s = String(t || '').replace(/\s+/g, ''); return !!s && !(/^[a-zåäö]$/i.test(s) || /^[−-]?\d+([.,]\d+)?$/.test(s)); };
  const svarFor = (ut, rader, x, andra) => {
    if (p.form === 'ekvation') return { rader, svar: komma(p.facit[0]) + enhet };
    const v = nycklar.map((k, i) => p.facit[i] + (andra && andra[k] || 0));
    return {
      delar: nycklar.map((k, i) => [p.delar[i].namn, ut[k], ARUTTRYCK(ut[k]) ? insatt(ut[k], x) : null, komma(v[i]), komma(v[i]) + enhet]),
      rader,
      svar: p.delar.map((x2, i) => x2.namn + ' ' + komma(v[i]) + enhet).join(', ')
    };
  };
  const facitUt = uttryckMed(xk);
  const facit = svarFor(facitUt, p.losning.led.map(r => r.slice()), X);
  // FEL: fel svar (en dels värde +1), fel ekvation (högerledet +1), en rad som inte följer
  const fel = [];
  fel.push(['fel svar', p.form === 'ekvation' ? { rader: facit.rader, svar: komma(p.facit[0] + 1) + enhet } : svarFor(facitUt, facit.rader, X, { [nycklar[nycklar.length - 1]]: 1 })]);
  const felEkv = p.losning.led.map(r => r.slice()); felEkv[0][1] = felEkv[0][1] + ' + 1';
  fel.push(['fel ekvation', Object.assign({}, facit, { rader: felEkv })]);
  const felRad = p.losning.led.map(r => r.slice()); felRad[felRad.length - 1][1] = komma(X + 1);
  fel.push(['fel sista rad', Object.assign({}, facit, { rader: felRad })]);
  if (p.form !== 'ekvation' && p.enhet) fel.push(['svar utan enhet', Object.assign({}, facit, p.typ === 'delar'
    ? { svar: p.delar.map((x2, i) => x2.namn + ' ' + komma(p.facit[i])).join(', ') }
    : { delar: facit.delar.map(r => r.slice(0, 4).concat([r[3]])) })]);
  // ANNAT X: en annan del som x, med sin egen ekvation och kedja
  let annat = null;
  // en del där alla koefficienter går jämnt ut i decimaler (x/3 ger 0,333…, som eleven inte skriver)
  for (const k2 of nycklar) {
    if (k2 === xk) continue;
    const del = v => jamn(v) || (v > 0 && v < 1 && jamn(1 / v));   // 0,375x eller x/3
    if (!nycklar.every(k => del(lin[k].a / lin[k2].a) && jamn(lin[k].b - lin[k].a * lin[k2].b / lin[k2].a))) continue;
    const ut = uttryckMed(k2), e = ekvation(ut), x2 = p.facit[nycklar.indexOf(k2)];
    annat = { x: p.delar[nycklar.indexOf(k2)].namn, svar: svarFor(ut, kedja(e[0], e[1]), x2) };
    break;
  }
  return { facit, fel, annat };
}
let probKoll = 0, probAnnatX = 0;
function probDel(p, u, d, var_) {
  const M = window.ProbModell, pr = d.prob;
  probKoll++;
  const g = M.granska(pr);
  if (g && g.length) { fel(`${var_}: PROBLEM – modellen: ${g.join('; ')}`); return; }
  const v = M.varden(pr, M.grenarAv(pr)[0]);
  if (v.fel || pr.delar.some((x, i) => Math.abs(v.varden[x.nyckel] - pr.facit[i]) > 1e-9)) fel(`${var_}: PROBLEM – modellens värden ${JSON.stringify(v.varden || v.fel)} är inte facit ${pr.facit}`);
  if ((pr.form === 'ekvation') !== (pr.typ === 'instruktion')) fel(`${var_}: PROBLEM – formen ${pr.form} för typen ${pr.typ}`);
  if (pr.form === 'ekvation' && pr.delar.length !== 1) fel(`${var_}: PROBLEM – ekvationsformen med ${pr.delar.length} delar`);
  const L = probLosn(d), r = s => R.rattaDel(d, s);
  if (r(L.facit) !== 'ratt') fel(`${var_}: PROBLEM – facits lösning rättas inte som rätt: ${JSON.stringify(L.facit)}`);
  for (const [vad, s] of L.fel) if (r(s) !== 'fel') fel(`${var_}: PROBLEM – ${vad} godtas: ${JSON.stringify(s)}`);
  if (pr.delar.length > 1) {
    if (!L.annat) fel(`${var_}: PROBLEM – ingen annan del att välja som x`);
    else { probAnnatX++; if (r(L.annat.svar) !== 'ratt') fel(`${var_}: PROBLEM – ${L.annat.x} som x rättas inte som rätt: ${JSON.stringify(L.annat.svar)}`); }
  }
  if (r('') !== 'tom' || r({ rader: [['', '']], svar: '' }) !== 'tom') fel(`${var_}: PROBLEM – ett tomt svar är inte obesvarat`);
}

function algebraDel(p, u, d, var_) {
  const r = (s) => R.rattaDel(d, s);
  if (r('') !== 'tom' || r(undefined) !== 'tom') fel(`${var_}: ALGEBRA – ett tomt svar är inte obesvarat`);
  if (d.uttryck) {
    const alla = [].concat(d.svar), f0 = alla[0];   // åk 8: "godtas också" står som fler godtagna uttryck
    alla.forEach(x => { if (r(x) !== 'ratt') fel(`${var_}: UTTRYCK – facit "${x}" rättas inte som rätt`); });
    const o = omvand(f0); if (o && r(o) !== 'ratt') fel(`${var_}: UTTRYCK – det likvärdiga "${o}" rättas inte som rätt`);
    if (r('12') !== 'fel') fel(`${var_}: UTTRYCK – ett ensamt tal godtas`);
    if (r(plus1(f0)) !== 'fel') fel(`${var_}: UTTRYCK – fel uttryck "${plus1(f0)}" godtas`);
    // TECKNA OCH FÖRENKLA (beslut 5, 2026-12-13): det förenklade uttrycket godtas inte här
    if (d.inteForenklat && r(d.inteForenklat) !== 'fel') fel(`${var_}: UTTRYCK – det förenklade "${d.inteForenklat}" godtas, facit säger att det inte ska`);
    return;
  }
  if (d.forenkla) {
    // ÅK 8 (2026-12-13): med parentesled är facit hela kedjan och ett ensamt svar fel; med kedja godtas båda
    const kedja = x => d.parentesled && d.led ? d.led.replace(/ = [^=]*$/, ' = ' + x) : x;
    if (d.mellanledValfritt && /Skriv mellanleden/.test(u.rubrik || '')) valfrittMotRubrik.push(`${var_} ${d.fraga}`);
    const facit = kedja(d.svar);
    if (r(facit) !== 'ratt') fel(`${var_}: FÖRENKLA – facit "${facit}" rättas inte som rätt`);
    if (R.formBesked(d, facit) !== null) fel(`${var_}: FÖRENKLA – facit får ett besked`);
    if (d.led && r(d.led) !== 'ratt') fel(`${var_}: FÖRENKLA – facits kedja "${d.led}" rättas inte som rätt`);
    if (r(kedja(plus1(d.svar))) !== 'fel') fel(`${var_}: FÖRENKLA – fel svar "${kedja(plus1(d.svar))}" godtas`);
    if (d.fraga && /[a-z]/.test(d.fraga) && !/[.?]$/.test(d.fraga) && r(d.fraga.replace(/^Förenkla\.\s*/, '')) !== 'fel') fel(`${var_}: FÖRENKLA – uppgiften oförenklad godtas`);
    if (d.parentesled) {
      parentesKoll++;
      const M = window.MellanledRattare, mitt = d.led.split(' = ').slice(1, -1);
      if (!mitt.some(l => M.grade(l, d.parentesled, 'kravt').status === 'ratt')) fel(`${var_}: PARENTESLED – facits mellanled utan parentes rättas inte som rätt mot ${d.parentesled}`);
      if (r(d.svar) !== 'fel') fel(`${var_}: PARENTESLED – ett ensamt svar ${d.svar} godtas`);
      if (r(d.parentesled + ' = ' + d.svar) !== 'fel') fel(`${var_}: PARENTESLED – uttrycket och svaret utan ledet utan parentes godtas`);
      const hop = mitt.length ? d.parentesled + ' = ' + plus1Tecken(mitt[0]) + ' = ' + d.svar : null;
      if (hop && hop !== d.led && r(hop) !== 'fel') fel(`${var_}: PARENTESLED – ett led med ett tecken fel godtas: ${hop}`);
    }
    const o = omvand(d.svar);
    if (o) {
      const g = window.AlgBrak.gradePoly(o, d.svar);
      // POTENSER (beslut 2): högsta graden först; 5x + x² är rätt värde i fel form
      const grad = g.status === 'ratt' && /[²³]/.test(o) && !potensOrdning(o);
      const vantat = g.status === 'ratt' && !grad ? 'ratt' : 'fel';
      if (r(kedja(o)) !== vantat) fel(`${var_}: FÖRENKLA – "${kedja(o)}" blir ${r(kedja(o))}, väntat ${vantat}`);
      if (g.form === 'ordning') { ordningsKoll++; if (R.formBesked(d, kedja(o)) !== ORDNINGSBESKED) fel(`${var_}: FÖRENKLA – "${o}" ger beskedet ${JSON.stringify(R.formBesked(d, kedja(o)))}`); }
      if (grad) { gradKoll++; if (R.formBesked(d, kedja(o)) !== 'Skriv svaret i enklaste form') fel(`${var_}: FÖRENKLA – "${o}" ger beskedet ${JSON.stringify(R.formBesked(d, kedja(o)))}, ska vara "Skriv svaret i enklaste form"`); }
    }
    return;
  }
  // RADERNA
  const led = d.led;
  if (!Array.isArray(led) || !led.length) { fel(`${var_}: RADER – facits rader (led) saknas`); return; }
  if (r(led) !== 'ratt') fel(`${var_}: RADER – facits rader rättas inte som rätt: ${JSON.stringify(led)}`);
  if (r(led.map(brakRad)) !== 'ratt') fel(`${var_}: RADER – facits rader med staplade bråk rättas inte som rätt`);
  if (r([['', '']]) !== 'tom' || r([]) !== 'tom') fel(`${var_}: RADER – tomma rader är inte obesvarade`);
  const sista = led[led.length - 1];
  if (r([sista]) !== 'fel') fel(`${var_}: RADER – bara sista raden ${JSON.stringify(sista)} godtas`);
  if (d.rader === 'ekvation') {
    const EP = window.EkvParser, krav = EP.minstaAntalRader(led[0][0], led[0][1], { lage: 'utskriven' });
    // RADKRAVET UR FACIT (åk 8, 2026-12-13): facits "minst n rader" är kravet; skillnaden mot ekvationssidans räkning
    // (med spegling) skrivs ut, den fäller inte grinden
    if (d.radkravFacit) {
      const k2 = EP.minstaAntalRaderUtokad(led[0][0], led[0][1], { variabel: d.variabel || 'x', lage: 'utskriven', spegling: true });
      if (k2 !== d.minRader) radkravSkillnad.push(`${var_} ${led[0].join(' = ')}: facit ${d.minRader}, ekvationssidan ${k2}`);
      const kort = led.slice(0, Math.max(1, d.minRader - 1)).concat([led[led.length - 1]]);
      if (kort.length < d.minRader && kort.length < led.length && r(kort) !== 'fel') fel(`${var_}: RADER – ${kort.length} rader godtas, facit kräver ${d.minRader}`);
    } else if (krav !== d.minRader) fel(`${var_}: RADER – balansmetoden kräver ${krav} rader för ${led[0].join(' = ')}, facit säger ${d.minRader}`);
    if (d.parentesrad) {
      parentesKoll++;
      const utan = led.filter(x => !(x[0] === d.parentesrad[0] && x[1] === d.parentesrad[1]));
      if (utan.length !== led.length - 1) fel(`${var_}: PARENTESRAD – raden ${d.parentesrad.join(' = ')} står inte i facit`);
      else if (r(utan) !== 'fel') fel(`${var_}: PARENTESRAD – facits rader utan raden ${d.parentesrad.join(' = ')} godtas`);
    }
    if (led.length < d.minRader) fel(`${var_}: RADER – facit har ${led.length} rader, kravet är ${d.minRader}`);
    if (d.ekvation && r(led.slice(1)) !== 'ratt') fel(`${var_}: RADER – raderna under den tryckta ekvationen rättas inte som rätt`);
    if (r([led[0], sista]) !== 'fel') fel(`${var_}: RADER – ekvationen och svaret utan mellanled godtas`);
    // en rad med en annan lösning: talet i en rad i mitten (eller den första raden) ändras
    const i = d.ekvation ? Math.max(1, led.length - 2) : 0, ny = led.map(x => x.slice());
    if (/\d/.test(ny[i][1])) ny[i][1] = plus1(ny[i][1]); else ny[i][0] = plus1(ny[i][0]);   // en speglad rad (7 = x)
    if (r(ny) !== 'fel') fel(`${var_}: RADER – en rad med en annan lösning godtas: ${JSON.stringify(ny[i])}`);
    const fs1 = led.map(x => x.slice()); fs1[fs1.length - 1][1] = plus1(fs1[fs1.length - 1][1]);
    if (r(fs1) !== 'fel') fel(`${var_}: RADER – ett fel svar på sista raden godtas`);
    if (!d.ekvation) { const andra = led.map(x => x.slice()); andra[0][1] = plus1(andra[0][1]);
      if (r(andra.slice(0, 1).concat([[d.variabel, String([].concat(d.svar)[0])]])) !== 'fel') fel(`${var_}: RADER – en ekvation med en annan lösning godtas`); }
  } else {
    const f = [].concat(d.svar)[0];
    if (d.svarEnhet) { const e = led.map(x => x.slice()); const k = e[e.length - 1]; if (k[1]) k[1] += ' ' + d.svarEnhet; else k[0] += ' ' + d.svarEnhet;
      if (r(e) !== 'ratt') fel(`${var_}: RADER – svaret med enheten ${d.svarEnhet} rättas inte som rätt`); }
    if (r([['', String(f)]]) !== 'fel' || r([[String(f), '']]) !== 'fel') fel(`${var_}: RADER – ett ensamt svar godtas`);
    const ff = led.map(x => x.map(c => c === String(f) ? String(f + 1) : c));
    if (r(ff) !== 'fel') fel(`${var_}: RADER – ett fel svar godtas`);
    if (d.radUttryck) {
      if (r(led.slice(1)) !== 'ratt') fel(`${var_}: RADER – uträkningen utan uttrycksraden rättas inte som rätt (raden "får vara" uttrycket)`);
      const fu = led.map(x => x.slice()); fu[0][0] = plus1(fu[0][0]);
      if (r(fu) !== 'fel') fel(`${var_}: RADER – fel uttryck på första raden godtas`);
    }
  }
}
for (const p of prov) {
  const namn = `${p.id}`;
  const tax = window[p.taxonomi || 'K1_TAXONOMI'];
  if (!tax) { fel(`${namn}: taxonomin ${p.taxonomi} finns inte`); continue; }
  if (!p.uppgifter || !p.uppgifter.length) fel(`${namn}: provet har inga uppgifter`);
  // ett löv får stå i flera moment om varje uppgift på lövet har sitt eget moment (terminsprovet, 2026-12-10)
  const egetMoment = l => p.uppgifter.filter(u => u.lov === l || (u.delar || []).some(d => d.lov === l)).every(u => u.moment);
  if (p.moment) {
    const sett = {};
    for (const m of p.moment) {
      if (!m.namn) fel(`${namn}: MOMENT – ett moment saknar namn`);
      if (!m.lov || !m.lov.length) fel(`${namn}: MOMENT – "${m.namn}" har inga löv`);
      for (const l of m.lov || []) {
        const n = R.nod(p, l);
        if (!n) fel(`${namn}: MOMENT – "${m.namn}": noden ${l} finns inte i ${p.taxonomi} (inga nya noder)`);
        else if (n.niva !== 'lovnod') fel(`${namn}: MOMENT – "${m.namn}": ${l} är inte ett löv`);
        if (sett[l] && !egetMoment(l)) fel(`${namn}: MOMENT – ${l} står i både "${sett[l]}" och "${m.namn}" (och en uppgift på lövet saknar moment)`);
        sett[l] = m.namn;
      }
    }
  }
  const nr = p.uppgifter.map(u => u.nr);
  if (new Set(nr).size !== nr.length) fel(`${namn}: två uppgifter har samma nummer`);
  for (const u of p.uppgifter) {
    const n = R.nod(p, u.lov);
    if (!n) fel(`${namn} uppgift ${u.nr}: TAGG – noden ${u.lov} finns inte i ${p.taxonomi}`);
    if (p.moment && u.moment) { const m = p.moment.find(x => x.namn === u.moment);
      if (!m) fel(`${namn} uppgift ${u.nr}: MOMENT – momentet "${u.moment}" finns inte i provets lista`);
      else if (!(m.lov || []).includes(u.lov)) fel(`${namn} uppgift ${u.nr}: MOMENT – lövet ${u.lov} står inte i "${u.moment}"`); }
    else if (p.moment) { const i = p.moment.filter(m => (m.lov || []).includes(u.lov)).length;
      if (i !== 1) fel(`${namn} uppgift ${u.nr}: MOMENT – lövet ${u.lov} står i ${i} moment (ska vara exakt ett)`); }
    else if (n.niva !== 'lovnod') varningar.push(`${namn} uppgift ${u.nr}: taggen ${u.lov} är inte ett löv – loggas inte (föreslå ett löv)`);
    if (!u.delar || !u.delar.length) fel(`${namn} uppgift ${u.nr}: inga deluppgifter`);
    for (const d of u.delar || []) {
      antalDelar++;
      const var_ = `${namn} ${u.nr}${d.bokstav || ''}`;
      if (d.lov) {
        const dn = R.nod(p, d.lov);
        if (!dn) fel(`${var_}: DELENS LÖV – noden ${d.lov} finns inte`);
        else if (dn.niva !== 'lovnod') fel(`${var_}: DELENS LÖV – ${d.lov} är inte ett löv`);
        if (p.moment && u.avsnitt) { const i = p.moment.filter(m => (m.lov || []).includes(d.lov)).length;
          if (i !== 1) fel(`${var_}: DELENS LÖV – ${d.lov} står i ${i} moment (en uppgift med avsnitt: exakt ett)`); }
        else if (p.moment) { const mu = u.moment ? p.moment.find(m => m.namn === u.moment) : p.moment.find(m => m.lov.includes(u.lov)), md = mu && mu.lov.includes(d.lov) ? mu : p.moment.find(m => m.lov.includes(d.lov));
          if (!md || mu !== md) fel(`${var_}: DELENS LÖV – ${d.lov} står inte i uppgiftens moment`); }
      }
      if (d.prob) { probDel(p, u, d, var_); continue; }
      if (d.uttryck || d.forenkla || d.rader) { algebraDel(p, u, d, var_); continue; }
      if (d.ord || d.valfriOrdning || d.markera) { v2Del(p, u, d, var_); continue; }
      if (d.luckor || d.ordning) {
        const lista = d.ordning && Array.isArray(d.visa) ? d.visa.slice() : (d.luckor || d.ordning).map(x => komma(x));
        if (R.rattaDel(d, lista) !== 'ratt') fel(`${var_}: FACIT – luckorna ${lista.join(' ; ')} rättas inte som rätt`);
        if (R.rattaDel(d, lista.map(() => '')) !== 'tom' || R.rattaDel(d, undefined) !== 'tom') fel(`${var_}: tomma rutor är inte obesvarade`);
        const ettFel = lista.slice(); ettFel[ettFel.length - 1] = komma((d.luckor || d.ordning)[lista.length - 1] + 1);
        if (R.rattaDel(d, ettFel) !== 'fel') fel(`${var_}: ett fel i sista rutan godtas`);
        if (lista.length > 1 && R.rattaDel(d, lista.slice(0, -1)) !== 'fel') fel(`${var_}: en tom ruta bland ifyllda godtas`);
        if (d.luckor) {
          // LUCKOR: sätt talen i texten och räkna varje led (ord för talsorterna blir tal)
          if ((d.fraga.match(/☐/g) || []).length !== d.luckor.length) fel(`${var_}: LUCKOR – ${d.luckor.length} tal för ${(d.fraga.match(/☐/g) || []).length} rutor`);
          let i = 0;
          // KVADRATROTEN MELLAN TVÅ HELTAL (åk 8, 2026-12-13): a² < N < b² och b = a + 1
          const rot = /^√(\d+) ligger mellan ☐ och ☐$/.exec(d.fraga);
          if (rot) { const [a, b] = d.luckor, N = +rot[1];
            if (!(b === a + 1 && a * a < N && N < b * b)) fel(`${var_}: LUCKOR – √${N} ligger inte mellan ${a} och ${b}`); else faktaKoll++;
            continue; }
          if (!/=/.test(d.fraga)) {
            // TALFÖLJD (terminsprovet 2026-12-10): talen med luckorna har samma steg
            const tal = d.fraga.replace(/^[^:☐]*:\s*/, '').replace(/☐/g, () => String(d.luckor[i++]).replace('.', ',')).trim().split(/\s{2,}/).map(x => varde(x));
            const steg = tal.slice(1).map((x, k) => x - tal[k]);
            if (tal.some(x => x == null) || tal.length < 3) fel(`${var_}: TALFÖLJD – grinden kan inte läsa "${d.fraga}"`);
            // samma steg, eller (algebrans mönster, 2026-12-11) en ökning som växer lika mycket varje gång (30 31 33 36)
            else if (steg.some(x => Math.abs(x - steg[0]) > 1e-9) && steg.slice(1).map((x, k) => x - steg[k]).some((x, k, a) => Math.abs(x - a[0]) > 1e-9))
              fel(`${var_}: TALFÖLJD – ${tal.join(' ; ')} har varken samma steg eller en jämnt växande ökning`);
            else faktaKoll++;
            continue;
          }
          const t = d.fraga.replace(/☐/g, () => '(' + String(d.luckor[i++]).replace('.', ',') + ')')
            .replace(/(\([^)]*\)|\d+(?:,\d+)?)\s*tiondelar/g, '($1 / 10)').replace(/(\([^)]*\)|\d+(?:,\d+)?)\s*hundradelar/g, '($1 / 100)')
            .replace(/(\d+)\s*hel(a)?\b/g, '$1')
            // åk 8 (2026-12-13): tusendelar; en lucka direkt efter en siffra är exponenten (10(6) = 10⁶); enheterna med
            // prefix räknas om till grundenheten (km = 1000 m), så att likheten blir ett tal på varje sida
            .replace(/(\([^)]*\)|\d+(?:,\d+)?)\s*tusendelar/g, '($1 / 1000)')
            .replace(/(\d)\((-?[\d,]+)\)/g, (m, a, e) => p.potenser ? a + '^(' + e + ')' : m)
            .replace(/(?<=[\d)])\s+(k|M|G|m|µ|μ|n|c|d)?(g|m|l|W)\b/g, (m, pre, enh) => p.potenser ? (pre ? ' * ' + { k: '1000', M: '1000000', G: '1000000000', m: '0,001', µ: '0,000001', μ: '0,000001', n: '0,000000001', c: '0,01', d: '0,1' }[pre] : '') : m);
          // flera likheter i en del ("3/4 = ☐/☐   och   5/6 = ☐/☐"): var och en för sig
          const likheter = t.split(/\s+och\s+/).map(x => x.split('=').map(y => vardeB(y.trim(), p.brak)));
          if (likheter.some(led => led.length < 2 || led.some(v => v == null))) fel(`${var_}: LUCKOR – grinden kan inte räkna "${t}"`);
          else if (likheter.some(led => led.some(v => Math.abs(v - led[0]) > 1e-9))) fel(`${var_}: LUCKOR – "${t}" är inte en sann likhet`);
          else faktaKoll++;
        } else {
          // ORDNING: talraden i storleksordning
          // åk 8 (2026-12-13): talraden står i delen (d.fraga), och ett tal kan vara skrivet med en potens (4 · 10⁻²);
          // åk 7 (stegringen, 2026-12-16): storleksordningen har delar a/b, talraden i delen
          const rad = String(d.fraga || u.intro || '').trim().split(/\s{2,}/).map(x => p.brak ? vardeB(x, true) : p.potenser ? Math.round(varde(x) * 1e12) / 1e12 : Number(x.replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.')));
          const sorterad = rad.slice().sort((a, b) => a - b);
          if (sorterad.join() !== d.ordning.join()) fel(`${var_}: ORDNING – facit ${d.ordning.join(' ; ')} är inte talraden ${rad.join(' ; ')} i storleksordning`);
          else faktaKoll++;
          if (R.rattaDel(d, rad.map(x => komma(x))) !== 'fel' && rad.join() !== sorterad.join()) fel(`${var_}: ORDNING – talraden i sin egen ordning godtas`);
        }
        continue;
      }
      if (d.typ === 'faktortrad') {
        if (!Number.isInteger(d.tal) || d.tal < 4) { fel(`${var_}: FAKTORTRÄD – starttalet ${d.tal} är inte ett heltal ≥ 4`); continue; }
        if (PM.isPrime(d.tal)) { fel(`${var_}: FAKTORTRÄD – starttalet ${d.tal} är ett primtal`); continue; }
        if (F.ratta(d.tal, rattTrad(d.tal)) !== 'ratt') fel(`${var_}: FAKTORTRÄD – det rätta trädet rättas inte som rätt`);
        const f = primfaktorer(d.tal);
        const neg = {
          'faktorn 1': { v: String(d.tal), p: false, b: [{ v: '1', p: false, b: null }, rattTrad(d.tal)] },
          '1 markerat som primtal': { v: String(d.tal), p: false, b: [{ v: '1', p: true, b: null }, rattTrad(d.tal)] },
          'gren slutar omarkerad': { v: String(d.tal), p: false, b: [{ v: String(f[0]), p: false, b: null }, rattTrad(d.tal / f[0])] },
          'fel produkt': { v: String(d.tal), p: false, b: [{ v: String(f[0]), p: true, b: null }, { v: String(f[0]), p: true, b: null }] },
          'sammansatt markerat': { v: String(d.tal), p: false, b: [{ v: String(f[0]), p: true, b: null }, { v: String(d.tal / f[0]), p: true, b: null }] }
        };
        if (f.length === 2) delete neg['sammansatt markerat'];   // d.tal / f[0] är då ett primtal
        // en uppdelning som inte stämmer, fast primtalen ger starttalet: tal → f0 · (fel tal), som delas i resten
        if (f.length > 2) neg['uppdelning stämmer inte'] = { v: String(d.tal), p: false, b: [{ v: String(f[0]), p: true, b: null },
          Object.assign(rattTrad(d.tal / f[0]), { v: String(d.tal / f[0] + 1) })] };
        for (const [k, t] of Object.entries(neg)) if (F.ratta(d.tal, t) !== 'fel') fel(`${var_}: FAKTORTRÄD – "${k}" rättas inte som fel`);
        if (F.ratta(d.tal, { v: String(d.tal), p: false, b: null }) !== 'tom') fel(`${var_}: FAKTORTRÄD – ett orört träd är inte obesvarat`);
        continue;
      }
      let facit;
      if (d.intervall) facit = komma((d.intervall[0] + d.intervall[1]) / 2);
      else if (d.mellan) facit = komma(Math.round(((d.mellan[0] + d.mellan[1]) / 2) * 1e9) / 1e9);
      else if (d.visa != null) facit = String(d.visa);   // bråkprovet: facit som innehållsfilen skriver det (3 2/5)
      else if (d.svar != null) facit = komma([].concat(d.svar)[0], d.decimaler);
      else { fel(`${var_}: FACIT – deluppgiften har inget facit`); continue; }
      if (d.mellanled || d.metodled || d.overslag) {
        // MELLANLED, METODLED och ÖVERSLAG: facits kedja (led) är rätt; bara slutsvaret, eller frågan = slutsvaret, är fel
        if (!d.led) fel(`${var_}: MELLANLED – kedjan (led) ur innehållsfilen saknas`);
        else if (R.rattaDel(d, d.led) !== 'ratt') fel(`${var_}: MELLANLED – facitkedjan "${d.led}" rättas inte som rätt`);
        if (R.rattaDel(d, facit) !== 'fel') fel(`${var_}: MELLANLED – bara slutsvaret ${facit} godtas`);
        if (R.rattaDel(d, d.fraga + ' = ' + facit) !== 'fel') fel(`${var_}: MELLANLED – "${d.fraga} = ${facit}" godtas utan mellanled`);
        // METODLED: ett led med ett annat värde är fel (kedjan stämmer inte med uttrycket)
        if (d.mellanled && d.led) { const fel1 = d.led.replace(/\d+/, x => String(Number(x) + 1)).replace(/=/g, '≈');
          if (R.rattaDel(d, d.fraga + ' ≈ ' + fel1) !== 'fel') fel(`${var_}: MELLANLED – "${d.fraga} ≈ ${fel1}" godtas (ett led med ett annat värde)`); }
        if (d.metodled && d.led) { const fel1 = d.led.replace(/\d+/, x => String(Number(x) + 1)).replace(/=/g, '≈');
          if (R.rattaDel(d, d.fraga + ' ≈ ' + fel1) !== 'fel') fel(`${var_}: METODLED – "${d.fraga} ≈ ${fel1}" godtas (ett led med ett annat värde)`); }
      } else {
        if (R.rattaDel(d, facit) !== 'ratt') fel(`${var_}: FACIT – facit "${facit}" rättas inte som rätt`);
        if (d.led && R.rattaDel(d, d.led) !== 'ratt') fel(`${var_}: FACIT – innehållsfilens kedja "${d.led}" rättas inte som rätt`);
      }
      // INSÄTTNINGEN (2026-12-11): utan avskriften med talet insatt först är kedjan fel, fast leden har rätt värde
      if (d.insatt && d.led) { const utan = d.led.split(' = ').slice(1).join(' = ');
        if (utan.includes('=') && R.rattaDel(d, utan) !== 'fel') fel(`${var_}: INSÄTTNING – "${utan}" godtas utan avskriften med talet insatt`);
        if (R.rattaDel(d, d.insatt.uttryck + ' = ' + d.led) !== 'fel') fel(`${var_}: INSÄTTNING – uttrycket med bokstaven först godtas`); }
      // SKRIV MELLANLEDEN (uppgiftens text): ett ensamt slutsvar godtas inte, vilken regel delen än har. "Skriv mellanleden
      // i d." (eller "i c och d") gäller bara de delarna (Joachim 2026-12-13, bok 7 uppgift 8)
      const iDel = /Skriv mellanleden i ([a-z](?:(?:, | och )[a-z])*)\./.exec(u.rubrik || ''), mlDel = !iDel || iDel[1].split(/, | och /).includes(d.bokstav);
      if (/Skriv mellanleden/.test(u.rubrik || '') && d.mellanledValfritt) valfrittMotRubrik.push(`${var_} ${d.fraga}`);
      else if (/Skriv mellanleden/.test(u.rubrik || '') && mlDel && d.svar != null && R.rattaDel(d, facit) !== 'fel') fel(`${var_}: MELLANLED – uppgiften säger "Skriv mellanleden" men bara slutsvaret ${facit} godtas`);
      // FACIT MOT FRÅGAN: där frågan är ett uttryck räknar grinden ut det själv
      const v = d.likhet === false ? null : vardeB(d.fraga, p.brak);   // en etikett eller mening (likhet: false) är inget uttryck
      if (v != null && d.svar != null) {
        const dk = d.decimaler != null && d.form === 'procent' ? d.decimaler + 2 : d.decimaler;   // procent: procenttalets decimaler
        const ratt = dk != null ? Math.round(v * 10 ** dk) / 10 ** dk : v;
        if (![].concat(d.svar).some(x => Math.abs((typeof x === 'string' ? varde(x) : x) - ratt) < 1e-9)) fel(`${var_}: FACIT – ${d.fraga} ${d.decimaler != null ? '≈' : '='} ${komma(ratt, d.decimaler)}, facit säger ${komma([].concat(d.svar)[0], d.decimaler)}`);
      }
      // ÖVERSLAG: det exakta svaret, ensamt eller efter frågan, godtas inte; facits överslag godtas
      if (v != null && d.intervall) {
        const exakt = komma(Math.round(v * 1e9) / 1e9);
        if (R.rattaDel(d, exakt) !== 'fel') fel(`${var_}: ÖVERSLAG – det exakta svaret ${exakt} utan överslag godtas`);
        if (R.rattaDel(d, d.fraga + ' = ' + exakt) !== 'fel') fel(`${var_}: ÖVERSLAG – "${d.fraga} = ${exakt}" godtas utan avrundade tal`);
        if (!d.led) fel(`${var_}: ÖVERSLAG – facits överslag (led) saknas`);
      }
      if (v != null && d.intervall && !(v >= d.intervall[0] && v <= d.intervall[1])) fel(`${var_}: FACIT – ${d.fraga} = ${komma(v)} ligger utanför överslagets intervall ${d.intervall.join('–')}`);
      if (v != null) faktaKoll++;
      if (R.rattaDel(d, '') !== 'tom') fel(`${var_}: ett tomt svar är inte obesvarat`);
      // GODTAS OCKSÅ (åk 8, 2026-12-13): innehållsfilens andra svar är rätt
      for (const a of d.ocksa || []) if (R.rattaDel(d, a) !== 'ratt') fel(`${var_}: GODTAS OCKSÅ – "${a}" rättas inte som rätt`);
      if (d.mellan && (R.rattaDel(d, komma(d.mellan[0])) !== 'fel' || R.rattaDel(d, komma(d.mellan[1])) !== 'fel')) fel(`${var_}: "mellan" godtar en ände`);
      if (d.intervall && R.rattaDel(d, komma(d.intervall[1] + 1)) !== 'fel') fel(`${var_}: intervallet godtar ett tal utanför`);
      if (d.decimaler != null && d.form !== 'procent' && R.rattaDel(d, komma([].concat(d.svar)[0], d.decimaler + 1)) !== 'fel') fel(`${var_}: ett avrundat svar med en decimal för mycket godtas`);
      if (d.procent) procentDel(p, u, d, var_);
      if (d.svar != null && !d.decimaler && !d.mellanled && R.rattaDel(d, komma([].concat(d.svar)[0] + 1)) !== 'fel') fel(`${var_}: ett fel svar godtas`);
    }
  }
}

// LIKVÄRDIGT (regeln, oberoende av provens data)
const likv = [[{ svar: 42.5 }, '42,50', 'ratt'], [{ svar: 42.5 }, '42.5', 'ratt'], [{ svar: 1000 }, '1 000', 'ratt'], [{ svar: 1000 }, '1000', 'ratt'],
  [{ svar: 42.5 }, '10·4,25', 'fel'], [{ svar: 0.5 }, ',5', 'ratt'], [{ svar: -3 }, '−3', 'ratt'],
  [{ svar: 13, decimaler: 1 }, '13', 'fel'], [{ svar: 13, decimaler: 1 }, '13,0', 'ratt'], [{ svar: 0.3, decimaler: 3 }, '0,3', 'fel'],
  [{ mellan: [0.4, 0.5] }, '0,45', 'ratt'], [{ mellan: [0.4, 0.5] }, '0,4', 'fel'], [{ intervall: [900, 1100] }, '1 100', 'ratt'],
  // KEDJAN (Joachim 2026-12-05): ett svar får visa vägen; slutsvaret är sista ledet, och ett = står mellan lika värden
  [{ intervall: [900, 1100] }, '50 · 20 = 1000', 'ratt'], [{ intervall: [900, 1100] }, '50·20=1000', 'ratt'],
  [{ intervall: [900, 1100] }, '50 · 20 ≈ 1000', 'ratt'], [{ intervall: [900, 1100] }, '= 1000', 'ratt'],
  [{ intervall: [900, 1100] }, '50 · 20 = 900', 'fel'], [{ intervall: [900, 1100] }, '49 · 21 = 1000', 'fel'],
  [{ intervall: [900, 1100] }, '50 · 20 = 1000 = x', 'fel'], [{ svar: 42.5 }, '10 · 4,25 = 42,5', 'ratt'],
  [{ svar: 42.5 }, '10 · 4,25 = 42,50', 'ratt'], [{ svar: 42.5 }, '10 · 4,25 = 425', 'fel'],
  [{ svar: 3.8, decimaler: 1 }, '3,846 ≈ 3,8', 'ratt'], [{ svar: 3.8, decimaler: 1 }, '3,846 ≈ 3,80', 'fel'],
  [{ svar: 3.8, decimaler: 1 }, '3,846 = 3,8', 'fel'],
  // MELLANLEDEN: ett led före slutsvaret med fler räknetecken än frågan
  [{ fraga: '47 + 38', svar: 85, mellanled: true }, '40 + 30 + 7 + 8 = 70 + 15 = 85', 'ratt'],
  [{ fraga: '47 + 38', svar: 85, mellanled: true }, '= 40 + 30 + 7 + 8 = 85', 'ratt'],
  [{ fraga: '47 + 38', svar: 85, mellanled: true }, '85', 'fel'], [{ fraga: '47 + 38', svar: 85, mellanled: true }, '47 + 38 = 85', 'fel'],
  [{ fraga: '47 + 38', svar: 85, mellanled: true }, '38 + 47 = 85', 'fel'], [{ fraga: '47 + 38', svar: 85, mellanled: true }, '70 + 15 = 85', 'fel'],
  [{ fraga: '47 + 38', svar: 85, mellanled: true }, '40 + 30 + 7 + 8 = 70 + 15 = 86', 'fel'],
  [{ fraga: '4 · 27', svar: 108, mellanled: true }, '4 · 20 + 4 · 7 = 80 + 28 = 108', 'ratt'],
  [{ fraga: '4 · 27', svar: 108, mellanled: true }, '4 · 20 + 4 · 7 = 80 + 27 = 108', 'fel'],
  [{ fraga: '4 · 27', svar: 108, mellanled: true }, '4 · 20 + 4 · 7 ≈ 80 + 27 ≈ 108', 'fel'],   // ett led med fel värde, också med ≈
  // LUCKORNA och ORDNINGEN: alla rutor rätt; talen, inte uttryck
  [{ luckor: [12, 1.2] }, ['12', '1,2'], 'ratt'], [{ luckor: [12, 1.2] }, ['12', '1,20'], 'ratt'], [{ luckor: [12, 1.2] }, ['12', ''], 'fel'],
  [{ luckor: [12, 1.2] }, ['', ''], 'tom'], [{ luckor: [12, 1.2] }, ['1,2', '12'], 'fel'], [{ luckor: [10] }, ['5 + 5'], 'fel'],
  // ÖVERSLAGET (Joachim 2026-12-05): ett led med avrundade tal före svaret
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '20 · 30 = 600', 'ratt'],
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '20 · 30 ≈ 600', 'ratt'],
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '576', 'fel'],
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '18 · 32 = 576', 'fel'],
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '18 · 30 = 540', 'fel'],
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '= 600', 'fel'],
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '600 = 600', 'fel'],
  [{ fraga: '18 · 32', intervall: [500, 700], overslag: true }, '20 · 30 = 900', 'fel'],
  [{ fraga: '2 987 / 5', intervall: [560, 640], overslag: true }, '3 000 / 5 = 600', 'ratt'],
  [{ fraga: '623 + 875', intervall: [1400, 1600], overslag: true }, '600 + 900 = 1 500', 'ratt'],
  [{ fraga: '623 + 875', intervall: [1400, 1600], overslag: true }, '623 + 875 = 1 498', 'fel'],
  [{ fraga: '38 + 26 + 29', intervall: [90, 100], overslag: true }, '40 + 30 + 30 = 100', 'ratt'],
  [{ fraga: '38 + 26 + 29', intervall: [90, 100], overslag: true }, '38 + 26 + 29 = 93', 'fel'],
  // METODLEDEN (Joachim 2026-12-10): minst ett led före svaret, inte frågan själv, och varje led har uttryckets värde
  [{ fraga: '296 + 147', svar: 443, metodled: true }, '296 + 147 = 300 + 143 = 443', 'ratt'],
  [{ fraga: '296 + 147', svar: 443, metodled: true }, '300 + 143 = 443', 'ratt'],
  [{ fraga: '296 + 147', svar: 443, metodled: true }, '443', 'fel'], [{ fraga: '296 + 147', svar: 443, metodled: true }, '296 + 147 = 443', 'fel'],
  [{ fraga: '296 + 147', svar: 443, metodled: true }, '296 + 147 ≈ 300 + 140 ≈ 443', 'fel'],
  [{ fraga: '296 + 147', svar: 443, metodled: true }, '443 = 443', 'fel'],
  [{ ordning: [1, 2, 3] }, ['1', '2', '3'], 'ratt'], [{ ordning: [1, 2, 3] }, ['1', '3', '2'], 'fel'], [{ svar: 4 }, ['4'], 'fel']];
for (const [d, s, v] of likv) if (R.rattaDel(d, s) !== v) fel(`LIKVÄRDIGT: ${JSON.stringify(d)} med "${s}" blir ${R.rattaDel(d, s)}, ska vara ${v}`);

// BRÅK I RUTAN (Joachim 2026-12-10, nattorder del 4): staplade bråk inom [], handskrivna bråk i ett bråkprov (brak),
// bråkstrecket är inget räknetecken, "av" är gånger, varje led har värdet, och svarsformen rättas per del
{
  const plus = { fraga: '3/4 + 1/6', svar: 11 / 12, brak: true, metodled: true, form: 'enklaste form' };
  const bland = { fraga: '1/2 + 1 5/6', svar: 7 / 3, brak: true, form: 'blandad form' };
  const av = { fraga: '3/4 av 28', svar: 21, brak: true, mellanled: true };
  const forl = { fraga: '3/4', svar: 0.75, brak: true, mellanled: true, form: 'bråkform' };
  const kvot = { fraga: '3/4 : 1/2', svar: 1.5, brak: true, mellanled: true, form: 'blandad form' };
  const brak = [
    [plus, '[3/4] + [1/6] = [9/12] + [2/12] = [11/12]', 'ratt'], [plus, '3/4 + 1/6 = 9/12 + 2/12 = 11/12', 'ratt'],
    [plus, '[3/4]+[1/6]=[9/12]+[2/12]=[11/12]', 'ratt'], [plus, '[9/12] + [2/12] = [11/12]', 'ratt'],
    [plus, '[11/12]', 'fel'], [plus, '[3/4] + [1/6] = [11/12]', 'fel'],                                    // ensamt svar, frågan = svaret
    [plus, '[3/4] + [1/6] = [9/12] + [3/12] = [11/12]', 'fel'],                                             // ett led med fel värde
    [plus, '[3/4] + [1/6] = [9/12] + [2/12] = [22/24]', 'fel'],                                             // rätt värde, fel form
    [plus, '[3/4] + [1/6] = [9/12] + [2/12] = 0,9167', 'fel'],
    [bland, '2[1/3]', 'ratt'], [bland, '2 1/3', 'ratt'], [bland, '[7/3]', 'fel'], [bland, '7/3', 'fel'], [bland, '2[2/6]', 'fel'],
    [bland, '[1/2] + 1[5/6] = [3/6] + 1[5/6] = 1[8/6] = 2[2/6] = 2[1/3]', 'ratt'],
    [av, '[3/4] av 28 = 28 : 4 · 3 = 7 · 3 = 21', 'ratt'], [av, '21', 'fel'], [av, '[3/4] · 28 = 21', 'fel'],
    [forl, '[(3 · 5)/(4 · 5)] = [15/20]', 'ratt'], [forl, '[15/20]', 'fel'], [forl, '[3/4] = [15/20]', 'fel'],
    [forl, '[(3 · 5)/(4 · 5)] = 0,75', 'fel'],
    [kvot, '[([3/4])/([1/2])] = [(3 · 2)/(4 · 1)] = [6/4] = 1[1/2]', 'ratt'], [kvot, '1[1/2]', 'fel'],
    [{ ordning: [0.5, 2 / 3, 0.75], brak: true }, ['[1/2]', '[2/3]', '[3/4]'], 'ratt'],
    [{ ordning: [0.5, 2 / 3, 0.75], brak: true }, ['[1/2]', '[3/4]', '[2/3]'], 'fel'],
    [{ svar: 1200 / 4, brak: true }, '1 200/4', 'ratt'],                                                    // 1200/4, inte blandad form 1 + 200/4
    [{ svar: 1000 }, '1 000', 'ratt'], [{ svar: 2.5, form: 'tal' }, '2,5', 'ratt'], [{ svar: 2.5, brak: true, form: 'tal' }, '5/2', 'fel'],
    [{ svar: 2.5, brak: true, form: 'decimalform' }, '2[1/2]', 'fel'], [{ svar: 3, brak: true, form: 'enklaste form' }, '3', 'ratt'],
    // enklaste form är blandad form när värdet är större än 1 (Joachim 2026-12-11)
    [{ svar: 7 / 4, brak: true, form: 'enklaste form' }, '[7/4]', 'fel'], [{ svar: 7 / 4, brak: true, form: 'enklaste form' }, '1[3/4]', 'ratt'],
    [{ svar: 7 / 4, brak: true, form: 'enklaste form' }, '1 3/4', 'ratt'], [{ svar: 7 / 4, brak: true, form: 'enklaste form' }, '1[6/8]', 'fel'],
    [{ svar: 3 / 4, brak: true, form: 'enklaste form' }, '[3/4]', 'ratt'], [{ svar: 3 / 4, brak: true, form: 'enklaste form' }, '[6/8]', 'fel']];
  for (const [d, s, v] of brak) if (R.rattaDel(d, s) !== v) fel(`BRÅK: ${JSON.stringify(d)} med ${JSON.stringify(s)} blir ${R.rattaDel(d, s)}, ska vara ${v}`);
  const besked = [[plus, '[3/4] + [1/6] = [9/12] + [2/12] = [22/24]', 'Skriv svaret i enklaste form'], [bland, '[7/3]', 'Skriv svaret i blandad form'],
    [bland, '[8/3]', null], [plus, '[22/24]', null], [{ svar: 2.5, brak: true, form: 'tal' }, '5/2', 'Skriv svaret som ett tal'],
    [{ svar: 7 / 4, brak: true, form: 'enklaste form' }, '[7/4]', 'Skriv svaret i enklaste form']];
  for (const [d, s, v] of besked) if (R.formBesked(d, s) !== v) fel(`BRÅK – beskedet: ${JSON.stringify(s)} ger ${JSON.stringify(R.formBesked(d, s))}, ska vara ${JSON.stringify(v)}`);
}

// POTENSER I RUTAN (Joachim 2026-12-13, ordrarna Terminsprov åk 8, ramen och Taluppfattning): potenssidornas regler
// (blad-ak8-d4.js). potens = rätt bas och exponent; grundpotensform = rätt värde och 1 ≤ koefficienten < 10;
// primtalsfaktorer i potensform = primtal, varje bas en gång, exponenten 1 skrivs inte; tal = ett tal. Rätt värde i fel
// form är fel med besked. Rutan skriver exponenten upphöjd (2³, 10⁻³); ett tangentbord ger 2^3. Leden räknar potenser
// (−3⁴ = −81, (−2)³ = −8) och √. "godtas också" (ocksa). Delar utan potenser (åk 7) läser rutan som förut.
{
  const P = (svar, x) => Object.assign({ svar: svar, form: 'potens', potenser: true }, x || {});
  const pf = P('2⁷'), gf = { svar: '4,7 · 10⁵', form: 'grundpotensform', potenser: true };
  const ff = { svar: '2² · 3³ · 5', form: 'primtalsfaktorer i potensform', potenser: true }, tf = { svar: 81, form: 'tal', potenser: true };
  if (sabba === 'potens') gf.form = null;   // --sabba potens: grundpotensformen prövas inte, 47 · 10⁴ och 470 000 ska larma
  const pot = [[pf, '2⁷', 'ratt'], [pf, '2^7', 'ratt'], [pf, '2³ · 2⁴ = 2⁷', 'ratt'], [pf, '2^(3+4) = 2^7', 'ratt'],
    [pf, '2³ · 2⁴ = 2⁸', 'fel'], [pf, '128', 'fel'], [pf, '2⁸', 'fel'], [P('2⁶'), '4³', 'fel'],   // samma värde, annan bas
    [P('(−2)³'), '(−2)³', 'ratt'], [P('(−2)³'), '−2³', 'fel'], [P('10⁻³'), '10⁻³', 'ratt'], [P('10⁻³'), '10^(-3)', 'ratt'], [P('10⁻³'), '0,001', 'fel'],
    [P('9⁰', { ocksa: ['1'] }), '1', 'ratt'], [P('9⁰', { ocksa: ['1'] }), '9⁰', 'ratt'], [P('9⁰', { ocksa: ['1'] }), '0', 'fel'],
    [gf, '4,7 · 10⁵', 'ratt'], [gf, '4,7·10^5', 'ratt'], [gf, '4,7 × 10⁵', 'ratt'], [gf, '47 · 10⁴', 'fel'], [gf, '0,47 · 10⁶', 'fel'],
    [gf, '470 000', 'fel'], [gf, '4,7 · 10⁶', 'fel'],
    [ff, '2² · 3³ · 5', 'ratt'], [ff, '5 · 3³ · 2²', 'ratt'], [ff, '2 · 2 · 3³ · 5', 'fel'], [ff, '4 · 27 · 5', 'fel'], [ff, '540', 'fel'], [ff, '2² · 3³ · 5¹', 'fel'],
    [tf, '81', 'ratt'], [tf, '9²', 'fel'], [{ svar: 8, form: 'tal', potenser: true, ocksa: ['−8'] }, '−8', 'ratt'],
    [{ fraga: '√(5² + 12²)', svar: 13, form: 'tal', potenser: true, metodled: true }, '√(5² + 12²) = √(25 + 144) = √169 = 13', 'ratt'],
    [{ fraga: '√(5² + 12²)', svar: 13, form: 'tal', potenser: true, metodled: true }, '13', 'fel'],
    [{ fraga: '−3⁴', svar: -81, form: 'tal', potenser: true }, '−81', 'ratt'],
    [{ svar: 25 }, '5²', 'fel'], [{ svar: 25 }, '25', 'ratt']];   // utan potenser: som förut
  for (const [d, s, v] of pot) if (R.rattaDel(d, s) !== v) fel(`POTENSER: ${JSON.stringify(d)} med ${JSON.stringify(s)} blir ${R.rattaDel(d, s)}, ska vara ${v}`);
  const besked = [[pf, '128', 'Skriv svaret som en potens'], [P('2⁶'), '4³', null],
    [gf, '470 000', 'Skriv svaret i grundpotensform'], [gf, '47 · 10⁴', 'Skriv svaret i grundpotensform'], [gf, '4,7 · 10⁶', null],
    [ff, '540', 'Skriv svaret som primtalsfaktorer i potensform'], [ff, '2 · 2 · 3³ · 5', 'Skriv svaret som primtalsfaktorer i potensform'],
    [tf, '9²', 'Skriv svaret som ett tal']];
  for (const [d, s, v] of besked) if (R.formBesked(d, s) !== v) fel(`POTENSER – beskedet: ${JSON.stringify(s)} ger ${JSON.stringify(R.formBesked(d, s))}, ska vara ${JSON.stringify(v)}`);
}

// PROCENT I RUTAN (Joachim 2026-12-14, order Terminsprov åk 8 Procent, analysens beslut 1 och 2): fasta fall
{
  const P = x => Object.assign({ procent: true }, x);
  const a = P({ svar: 0.56, form: 'procent', decimaler: 0 }), b = P({ svar: 0.293, form: 'procent', decimaler: 1 });
  const h = P({ svar: 843, form: 'tal', decimaler: 0 }), m = P({ svar: 0.56, form: 'procent', metodled: true, fraga: '42 av 75', fragaUttryck: '42/75' });
  const f = P({ svar: 0.8, form: 'procent', metodled: true, fraga: 'Nya priset:' }), dl = P({ svar: 16, form: 'tal', metodled: true, fraga: '8 % av 200 kr', fragaUttryck: '8 % av 200', svarEnhet: 'kr' });
  const e = P({ svar: 31 / 50, form: 'enklaste form', brak: true, metodled: true, fraga: '62 % i bråkform i enklaste form', fragaUttryck: '62 %' });
  const pot = P({ svar: 6083, form: 'tal', decimaler: 0, potenser: true });
  // efterarbetet 2026-12-14: metodled med avrundningsregeln (punkt 1) och procentenheter (punkt 3)
  const am = P({ svar: 0.56, form: 'procent', decimaler: 0, metodled: true, fraga: '23 av 41?', fragaUttryck: '23/41' });
  const km = P({ svar: 83, form: 'tal', decimaler: 0, metodled: true, fraga: '19 % av 437 kr?', fragaUttryck: '19 % av 437', svarEnhet: 'kr' });
  const pe = P({ svar: 2, form: 'tal', metodled: true, procentenheter: true, fraga: 'Räntan ökade från 3 % till 5 %.', svarEnhet: 'procentenheter' });
  const fall = [[a, '23/41 ≈ 0,56 = 56 %', 'ratt'], [a, '56 %', 'ratt'], [a, '56%', 'ratt'], [a, '23/41 ≈ 56 %', 'ratt'], [a, '23/41 ≈ 0,57 = 57 %', 'fel'],
    [a, '0,56', 'fel'], [a, '56', 'fel'], [a, '56,0 %', 'fel'], [a, '23/41 ≈ 0,562 ≈ 56 %', 'fel'],
    [b, '17/58 ≈ 0,293 = 29,3 %', 'ratt'], [b, '17/58 ≈ 0,29 = 29,3 %', 'fel'], [b, '17/58 ≈ 0,29 ≈ 29,3 %', 'fel'],
    [h, '194/0,23 = 843,478… ≈ 843', 'ratt'], [h, '194/0,23 = 843,478... ≈ 843', 'ratt'], [h, '194/0,23 = 843,47… ≈ 843', 'ratt'],
    [h, '194/0,23 = 842,478… ≈ 843', 'fel'], [h, '843…', 'fel'], [h, '194/0,23 ≈ 843,5 ≈ 844', 'fel'],
    [m, '42/75 = 14/25 = 56/100 = 56 %', 'ratt'], [m, '42/75 = 56 %', 'fel'], [m, '56 %', 'fel'], [m, '42/75 = 14/25 = 56/100 = 57 %', 'fel'],
    [f, '0,8 = 80 %', 'ratt'], [f, '80 %', 'fel'], [f, '80 % = 80 %', 'fel'],
    [dl, '200/100 · 8 = 2 · 8 = 16', 'ratt'], [dl, '200/100 · 8 = 2 · 8 = 16 kr', 'ratt'], [dl, '8 % av 200 = 16', 'fel'], [dl, '8 % · 200 = 16', 'fel'], [dl, '16', 'fel'],
    [e, '62 % = 62/100 = 31/50', 'ratt'], [e, '62 % = 0,62 = [31/50]', 'ratt'], [e, '62 % = 31/50', 'fel'], [e, '62 % = 62/100 = 62/100', 'fel'],
    [pot, '5 000 · 1,04⁵ = 6 083,264… ≈ 6 083', 'ratt'], [pot, '5 000 · 1,04^5 ≈ 6 083', 'ratt'], [pot, '5 000 · 1,04⁵ ≈ 6 084', 'fel'],
    [am, '23/41 ≈ 0,56 = 56 %', 'ratt'], [am, '56 %', 'fel'], [am, '23/41 ≈ 0,57 = 57 %', 'fel'],
    [km, '0,19 · 437 = 83,03 ≈ 83', 'ratt'], [km, '0,19 · 437 ≈ 83 kr', 'ratt'], [km, '83', 'fel'], [km, '0,19 · 437 = 83', 'fel'],
    [pe, '5 % − 3 % = 2', 'ratt'], [pe, '5 − 3 = 2', 'ratt'], [pe, '5 % − 3 % = 2 procentenheter', 'ratt'], [pe, '5 % − 3 % = 2 %', 'fel'],
    [pe, '2', 'fel'], [pe, '2 %', 'fel'], [pe, '5 % − 3 % = 3', 'fel'],
    [{ svar: 0.56 }, '56 %', 'fel'], [{ intervall: [900, 1100] }, '50 · 20 ≈ 1000', 'ratt']];   // utan procent: som förut
  for (const [d, s, v] of fall) if (R.rattaDel(d, s) !== v) fel(`PROCENT: ${JSON.stringify(d)} med ${JSON.stringify(s)} blir ${R.rattaDel(d, s)}, ska vara ${v}`);
  const besked = [[a, '0,56', 'Skriv svaret i procentform'], [a, '56', 'Skriv svaret i procentform'], [P({ svar: 0.28, form: 'procent' }), '28/100', 'Skriv svaret i procentform'],
    [a, '0,57', null], [m, '42/75 = 14/25 = 56/100 = 0,56', 'Skriv svaret i procentform'], [m, '0,56', null],
    [m, '42/75 = 14/25 = 56/100 = 56', 'Skriv svaret i procentform'], [am, '23/41 ≈ 0,56 = 56', 'Skriv svaret i procentform'],
    [am, '23/41 ≈ 0,57 = 57', null], [pe, '2 %', null],
    [P({ svar: 1.2, form: 'decimalform', metodled: true, fraga: 'x' }), '100 % + 20 % = 120 %', 'Skriv svaret i decimalform'], [P({ svar: 0.22, form: 'decimalform' }), '22 %', 'Skriv svaret i decimalform']];
  for (const [d, s, v] of besked) if (R.formBesked(d, s) !== v) fel(`PROCENT – beskedet: ${JSON.stringify(s)} ger ${JSON.stringify(R.formBesked(d, s))}, ska vara ${JSON.stringify(v)}`);
}

// FORMBESKEDEN (Joachim 2026-12-13, efterarbetet punkt 3): varje form i kärnans FORMER har ett besked i FORMBESKED
// ({ hint: '…' }, som elevtextlåset ser). Ett besked byggs aldrig ihop av formens namn. --sabba besked tar bort ett.
{
  const FB = Object.assign({}, R.FORMBESKED || {});
  if (sabba === 'besked') delete FB['decimalform'];
  if (!R.FORMER || !R.FORMBESKED) fel('FORMBESKEDEN: kärnan visar inte FORMER och FORMBESKED');
  else {
    for (const f of Object.keys(R.FORMER)) if (!FB[f] || typeof FB[f].hint !== 'string' || !FB[f].hint.trim()) fel(`FORMBESKEDEN: formen "${f}" saknar besked i FORMBESKED`);
    for (const f of Object.keys(FB)) if (!R.FORMER[f]) fel(`FORMBESKEDEN: FORMBESKED har "${f}", som inte är en form i FORMER`);
  }
  const fall = [[{ svar: 2.5, brak: true, form: 'decimalform' }, '[5/2]', 'Skriv svaret i decimalform'],
    [{ svar: 0.75, brak: true, form: 'bråkform' }, '0,75', 'Skriv svaret i bråkform']];
  for (const [d, s, v] of fall) if (R.formBesked(d, s) !== v) fel(`FORMBESKEDEN: ${JSON.stringify(s)} ger ${JSON.stringify(R.formBesked(d, s))}, ska vara ${JSON.stringify(v)}`);
}

// ALGEBRA I RUTAN (Joachim 2026-12-11): fasta fall, oberoende av provens data
{
  const ford = { fraga: '6x + 9 + 2x + 5', svar: '8x + 14', forenkla: true }, neg = { fraga: '7 + 2x − 6x', svar: '7 − 4x', forenkla: true };
  const fall = [[ford, '8x + 14', 'ratt'], [ford, '8x+14', 'ratt'], [ford, '14 + 8x', 'fel'], [ford, '8x + 13', 'fel'], [ford, '6x + 2x + 14', 'fel'],
    [neg, '7 − 4x', 'ratt'], [neg, '−4x + 7', 'ratt'], [{ svar: '−6x', forenkla: true }, '-6x', 'ratt'], [{ svar: '2,3x', forenkla: true }, '2,3x', 'ratt'],
    [{ svar: 'x/3', uttryck: true }, '[x/3]', 'ratt'], [{ svar: 'x/3', uttryck: true }, 'x/3', 'ratt'], [{ svar: 'x/3', uttryck: true }, '3', 'fel'],
    [{ svar: '500 − 85x', uttryck: true }, '500 − 85 · x', 'ratt'], [{ svar: '6y', uttryck: true }, 'y · 6', 'ratt'], [{ svar: '6y', uttryck: true }, '6x', 'fel'],
    [{ fraga: 'x/4 + 5x när x = 8', svar: 42, mellanled: true, insatt: { uttryck: 'x/4 + 5x', varden: { x: 8 } } }, '[8/4] + 5 · 8 = 2 + 40 = 42', 'ratt'],
    [{ fraga: 'x/4 + 5x när x = 8', svar: 42, mellanled: true, insatt: { uttryck: 'x/4 + 5x', varden: { x: 8 } } }, '2 + 40 = 42', 'fel'],
    [{ fraga: '4x + 11 när x = 7', svar: 39, mellanled: true, insatt: { uttryck: '4x + 11', varden: { x: 7 } } }, '7 · 4 + 11 = 28 + 11 = 39', 'ratt'],
    [{ fraga: '4x + 11 när x = 7', svar: 39, mellanled: true, insatt: { uttryck: '4x + 11', varden: { x: 7 } } }, '39', 'fel'],
    [{ svar: 7, svarEnhet: 'år' }, '7 år', 'ratt'], [{ svar: 7, svarEnhet: 'år' }, '7', 'ratt'], [{ svar: 7, svarEnhet: 'år' }, '8 år', 'fel'],
    // raderna: en elev som skriver av den tryckta ekvationen, en vändning, ett avbrott och en annan bokstav
    [{ rader: 'ekvation', svar: 12, ekvation: { vl: 'x + 7', hl: '19' } }, [['x + 7', '19'], ['x + 7 − 7', '19 − 7'], ['x', '12']], 'ratt'],
    [{ rader: 'ekvation', svar: 12, ekvation: { vl: 'x + 7', hl: '19' } }, [['x', '12']], 'fel'],
    [{ rader: 'ekvation', svar: 12, ekvation: { vl: 'x + 7', hl: '19' } }, [['x + 7 − 7', '19 − 7'], ['12', 'x']], 'fel'],
    [{ rader: 'ekvation', svar: 12, ekvation: { vl: 'x + 7', hl: '19' } }, [['x + 7 − 7', '19 − 7'], ['', ''], ['x', '12']], 'ratt'],
    [{ rader: 'ekvation', svar: 20, variabel: 'n' }, [['5n + 3', '103'], ['5n + 3 − 3', '103 − 3'], ['5n', '100'], ['[5n|5]', '[100|5]'], ['n', '20']], 'ratt'],
    [{ rader: 'ekvation', svar: 20, variabel: 'n' }, [['5x + 3', '103'], ['5x + 3 − 3', '103 − 3'], ['5x', '100'], ['5x/5', '100/5'], ['x', '20']], 'fel'],
    [{ rader: 'ekvation', svar: 20, variabel: 'n' }, [['5n', '100'], ['5n/5', '100/5'], ['n', '20']], 'ratt'],
    [{ rader: 'ekvation', svar: 20, variabel: 'n' }, [['n', '20']], 'fel'], [{ rader: 'ekvation', svar: 20, variabel: 'n' }, '20', 'fel'],
    [{ rader: 'utrakning', svar: 29 }, [['28 + 1', '29']], 'ratt'], [{ rader: 'utrakning', svar: 29 }, [['28 + 1 = 29', '']], 'ratt'],
    [{ rader: 'utrakning', svar: 29 }, [['29', '']], 'fel'], [{ rader: 'utrakning', svar: 29 }, [['28 + 1', '30']], 'fel'],
    [{ rader: 'utrakning', svar: 29 }, [['29', '29']], 'fel'], [{ rader: 'utrakning', svar: 29 }, [['x + 1', '29']], 'fel'],
    [{ rader: 'utrakning', svar: 105, radUttryck: '4n + 5' }, [['5 + 4n', ''], ['4 · 25 + 5', '100 + 5'], ['', '105']], 'ratt'],
    [{ rader: 'utrakning', svar: 105, radUttryck: '4n + 5' }, [['4n + 5', '105']], 'fel']];
  for (const [d, s, v] of fall) if (R.rattaDel(d, s) !== v) fel(`ALGEBRA: ${JSON.stringify(d)} med ${JSON.stringify(s)} blir ${R.rattaDel(d, s)}, ska vara ${v}`);
  if (R.formBesked(ford, '14 + 8x') !== ORDNINGSBESKED) fel('ALGEBRA – beskedet för "14 + 8x": ' + JSON.stringify(R.formBesked(ford, '14 + 8x')));
  if (R.formBesked(ford, '8x + 13') !== null) fel('ALGEBRA – ett fel värde får ett besked');
  if (!ordningsKoll) fel('ALGEBRA – inget förenklat svar i provens data prövades i fel ordning');
  if (!parentesKoll) fel('ÅK 8 ALGEBRA – inget parentesled eller ingen parentesrad i provens data prövades');
  if (!gradKoll) fel('ÅK 8 ALGEBRA – inget svar med potenser prövades i fel ordning (högsta graden först)');
}
// ÅK 8 ALGEBRA (2026-12-13), fasta fall oberoende av datan: parentesledet, kedjan, graden, inte förenklat
{
  const P = { svar: '7x − 3', forenkla: true, kedja: true, parentesled: '12x − (5x + 3)' }, X = { svar: 'x² + 5x', forenkla: true, potenser: true };
  const fall = [[P, '12x − (5x + 3) = 12x − 5x − 3 = 7x − 3', 'ratt'], [P, '12x − 5x − 3 = 7x − 3', 'ratt'], [P, '7x − 3', 'fel'],
    [P, '12x − (5x + 3) = 7x − 3', 'fel'], [P, '12x − 5x + 3 = 7x − 3', 'fel'], [P, '−3 + 12x − 5x = 7x − 3', 'ratt'],
    [{ svar: '8x + 9', forenkla: true }, '6x + 2x + 9 = 8x + 9', 'fel'], [{ svar: '8x + 9', forenkla: true, kedja: true }, '6x + 2x + 9 = 8x + 9', 'ratt'],
    [X, 'x² + 5x', 'ratt'], [X, 'x^2 + 5x', 'ratt'], [X, '5x + x²', 'fel'],
    [{ svar: ['30 − (x + x + 4)'], uttryck: true, inteForenklat: '26 − 2x' }, '30 − (x + x + 4)', 'ratt'],
    [{ svar: ['30 − (x + x + 4)'], uttryck: true, inteForenklat: '26 − 2x' }, '26 − 2x', 'fel']];
  for (const [d, s, v] of fall) if (R.rattaDel(d, s) !== v) fel(`ÅK 8 ALGEBRA: ${JSON.stringify(d)} med ${JSON.stringify(s)} blir ${R.rattaDel(d, s)}, ska vara ${v}`);
  if (R.formBesked(X, '5x + x²') !== 'Skriv svaret i enklaste form') fel('ÅK 8 ALGEBRA – beskedet för "5x + x²": ' + JSON.stringify(R.formBesked(X, '5x + x²')));
  const E = { rader: 'ekvation', variabel: 'x', svar: 7, minRader: 5, radkravFacit: true, ekvation: { vl: '20 − (x + 4)', hl: '9' }, parentesrad: ['20 − x − 4', '9'] };
  const med = [['20 − x − 4', '9'], ['16 − x', '9'], ['16 − x + x', '9 + x'], ['16', 'x + 9'], ['16 − 9', 'x + 9 − 9'], ['7', 'x'], ['x', '7']];
  if (R.rattaDel(E, med) !== 'ratt') fel('ÅK 8 ALGEBRA – parentesraden: raderna med raden utan parentes rättas inte som rätt');
  if (R.rattaDel(E, med.slice(1)) !== 'fel') fel('ÅK 8 ALGEBRA – parentesraden: raderna utan raden utan parentes godtas');
  if (sabba === 'parentesled') { P.parentesled = null; if (R.rattaDel(P, '7x − 3') === 'ratt') fel('ÅK 8 ALGEBRA (--sabba parentesled): ett ensamt svar godtas utan parentesledet'); }
}

// FAKTORTRÄDET, Joachims sabotage (2026-12-05): 18 → 3 · 5, 5 → 2 · 3. Primtalen 3 · 2 · 3 ger 18, men 3 · 5 är inte 18.
{
  const sabotage = { v: '18', p: false, b: [{ v: '3', p: true, b: null }, { v: '5', p: false, b: [{ v: '2', p: true, b: null }, { v: '3', p: true, b: null }] }] };
  if (F.ratta(18, sabotage) !== 'fel') fel('FAKTORTRÄD – 18 → 3 · 5, 5 → 2 · 3 rättas som ' + F.ratta(18, sabotage) + ', ska vara fel (varje uppdelning ska stämma)');
  if (F.ratta(18, rattTrad(18)) !== 'ratt') fel('FAKTORTRÄD – 18 → 2 · 9, 9 → 3 · 3 rättas inte som rätt');
}

// MOMENTGRUPPEN: ett eget litet prov, två löv i ett moment
{
  const gp = R.registrera({ id: 'grind-momentgrupp', titel: 'Grind', taxonomi: 'K1_TAXONOMI', store: 'GrindStore',
    moment: [{ namn: 'Mult/div med 10, 100, 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] }, { namn: 'Avrundning', lov: ['avr-avrundning:begrepp'] }],
    uppgifter: [
      { nr: 1, lov: 'mult-rakna:pow10', delar: [{ fraga: '10 · 3', svar: 30 }, { fraga: '100 · 3', svar: 300 }] },
      { nr: 2, lov: 'avr-avrundning:begrepp', delar: [{ fraga: '3,46', svar: 3.5, decimaler: 1 }] },
      { nr: 3, lov: 'div-rakna:pow10', delar: [{ fraga: '30 : 10', svar: 3 }] }] });
  const m = R.moment(gp);
  if (m.length !== 2 || m[0].namn !== 'Mult/div med 10, 100, 1000' || m[0].max !== 3 || m[0].uppgifter.join() !== '1,3')
    fel('MOMENTGRUPPEN – momenten blir ' + JSON.stringify(m.map(x => [x.namn, x.max, x.uppgifter])) + ', väntat Mult/div (uppgift 1 och 3, 3 p) och Avrundning');
  const poster = [];
  window.GrindStore = { loggaForsok: (n, r) => poster.push(n + '=' + r) };
  R.starta(gp.id, 1000);
  R.sparaSvar(gp.id, '1-0', '30'); R.sparaSvar(gp.id, '1-1', '300'); R.sparaSvar(gp.id, '3-0', '3');   // uppgift 2 tom
  const fs_ = R.avsluta(gp.id, 2000);
  const mm = fs_ && fs_.moment.find(x => x.nod === 'Mult/div med 10, 100, 1000');
  if (!mm || mm.poang !== 3 || mm.max !== 3) fel('MOMENTGRUPPEN – poängen summeras inte per moment: ' + JSON.stringify(fs_ && fs_.moment));
  if (poster.join() !== 'mult-rakna:pow10=ratt,div-rakna:pow10=ratt') fel('MOMENTGRUPPEN – loggningen blev ' + poster.join() + ', väntat var uppgift på sitt eget löv (och den tomma inte alls)');
  if (fs_ && fs_.poang !== 3) fel('MOMENTGRUPPEN – den tomma uppgiften ska ge 0 poäng: totalen blev ' + fs_.poang);
  localStorage.removeItem(R.nyckel(gp.id)); delete window.GrindStore;
}

// LÖV PER DEL: en uppgift med delar på två löv loggar ett försök per löv; en tom del loggar inte sitt löv
{
  const lp = R.registrera({ id: 'grind-lovperdel', titel: 'Grind', taxonomi: 'K1_TAXONOMI', store: 'GrindStore',
    moment: [{ namn: 'Mult/div med 10, 100, 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] }],
    uppgifter: [{ nr: 1, lov: 'mult-rakna:pow10', delar: [{ fraga: '10 · 3', svar: 30 }, { fraga: '100 · 3', svar: 300 },
      { fraga: '30 / 10', svar: 3, lov: 'div-rakna:pow10' }, { fraga: '300 / 100', svar: 3, lov: 'div-rakna:pow10' }] },
      { nr: 2, lov: 'mult-rakna:pow10', delar: [{ fraga: '10 · 5', svar: 50 }, { fraga: '50 / 10', svar: 5, lov: 'div-rakna:pow10' }] }] });
  const poster = [];
  window.GrindStore = { loggaForsok: (n, r) => poster.push(n + '=' + r) };
  R.starta(lp.id, 1000);
  R.sparaSvar(lp.id, '1-0', '30'); R.sparaSvar(lp.id, '1-1', '300'); R.sparaSvar(lp.id, '1-2', '3'); R.sparaSvar(lp.id, '1-3', '4');
  R.sparaSvar(lp.id, '2-0', '50');   // 2-1 tom: divisionens löv loggas inte för uppgift 2
  const f = R.avsluta(lp.id, 2000);
  if (poster.join() !== 'mult-rakna:pow10=ratt,div-rakna:pow10=fel,mult-rakna:pow10=ratt')
    fel('LÖV PER DEL – loggningen blev ' + poster.join() + ', väntat mult=rätt, div=fel (uppgift 1) och mult=rätt (uppgift 2)');
  if (!f || f.poang !== 4 || f.max !== 6) fel('LÖV PER DEL – poängen blev ' + (f && f.poang) + '/' + (f && f.max) + ', väntat 4/6');
  localStorage.removeItem(R.nyckel(lp.id)); delete window.GrindStore;
}

// SKALAN
for (const [a, f] of [[1, 'gron'], [0.999, 'gul'], [0.6, 'gul'], [0.599, 'orange'], [0.34, 'orange'], [0.339, 'rod'], [0, 'rod'], [2 / 3, 'gul'], [1 / 3, 'rod']])
  if (R.farg(a) !== f) fel(`SKALAN: ${a} blir ${R.farg(a)}, ska vara ${f}`);

// LOGGNINGEN: ett försök per besvarad uppgift, utan lövfält, också om en drill har lämnat window.__aktuellLov kvar
for (const p of prov) {
  const poster = [];
  const gammal = window[p.store || 'Mastery'];
  window[p.store || 'Mastery'] = { loggaForsok: (n, r) => poster.push({ n, r, lov: window.__aktuellLov || null }) };
  window.__aktuellLov = 'nf-drill-lov';
  localStorage.removeItem(R.nyckel(p.id));
  R.starta(p.id, 1000);
  const forsta = p.uppgifter[0], d0 = forsta.delar[0];
  R.sparaSvar(p.id, d0.nyckel, d0.typ === 'faktortrad' ? rattTrad(d0.tal) : (d0.luckor || d0.ordning) ? ['999999'] : d0.prob ? { rader: [['x', '999999']], svar: '999999' } : '999999');
  const f = R.avsluta(p.id, 2000);
  if (poster.length !== (R.nod(p, forsta.lov) && R.nod(p, forsta.lov).niva === 'lovnod' ? 1 : 0)) fel(`${p.id}: LOGGNINGEN – ${poster.length} försök loggade för en besvarad uppgift`);
  if (poster.some(x => x.lov)) fel(`${p.id}: LOGGNINGEN – försöket fick ett lövfält (färgar metodträningens träd)`);
  if (window.__aktuellLov !== 'nf-drill-lov') fel(`${p.id}: LOGGNINGEN – window.__aktuellLov återställdes inte`);
  const st = R.status(p.id, 2000 + 1000);
  if (!p.sparrTimmar) {
    // INGEN SPÄRR (terminsprovet, Joachim 2026-12-10): provet kan göras om direkt efter avslut
    if (st.sparrad || R.starta(p.id, 3000) === null) fel(`${p.id}: SPÄRREN – provet har sparrTimmar 0 men kunde inte startas igen`);
  } else {
    if (!st.sparrad || st.kanIgen !== 2000 + p.sparrTimmar * 3600e3) fel(`${p.id}: SPÄRREN – ${JSON.stringify(st)}`);
    if (R.starta(p.id, 3000) !== null) fel(`${p.id}: SPÄRREN – provet kunde startas under spärren`);
    if (R.status(p.id, 2000 + p.sparrTimmar * 3600e3 + 1).sparrad) fel(`${p.id}: SPÄRREN – spärren släpper inte efter ${p.sparrTimmar} h`);
  }
  if (!f || R.las(p.id).forsok.length !== 1) fel(`${p.id}: avslutet sparades inte i försöksloggen`);
  window[p.store || 'Mastery'] = gammal; window.__aktuellLov = undefined;
  localStorage.removeItem(R.nyckel(p.id));
}

// KORTET OCH SAMLINGSSIDAN (Joachim 2026-12-06): kapitelsidan har ett kort, "Repetition" (repetition: '<samlingssidan>'),
// och samlingssidan listar kapitlets repetitioner (repetitioner: [{ prov, fil }]). Varje listat prov är registrerat, dess
// datafil laddas av samlingssidan, och provsidan finns med innehall/prov.js. Raderna räknas av RepprovSamling.rader.
las('js/repprov/repprov-samling.js');
const RS = window.RepprovSamling;
const kapSidor = fs.readdirSync(ROT).filter(f => /^ak\d-k\d+\.html$/.test(f));
let kort = 0, samlingsrader = 0;
for (const s of kapSidor) {
  const html = fs.readFileSync(path.join(ROT, s), 'utf8');
  if (/\{\s*prov:\s*'[^']+',\s*fil:\s*'[^']+'\s*\}/.test(html)) fel(`${s}: KORTET – kapitelsidan listar ett prov; repetitionerna listas på samlingssidan (repetition: '<samlingssidan>')`);
  const m = /\brepetition:\s*'([^']+)'/.exec(html);
  if (!m) continue;
  kort++;
  const samling = m[1], sp = path.join(ROT, samling);
  if (!fs.existsSync(sp)) { fel(`${s}: KORTET – samlingssidan ${samling} finns inte`); continue; }
  const sh = fs.readFileSync(sp, 'utf8');
  if (!/js\/repprov\/repprov-karna\.js/.test(sh) || !/js\/repprov\/repprov-samling\.js/.test(sh)) fel(`${samling}: SAMLINGSSIDAN – laddar inte repprov-karna.js och repprov-samling.js`);
  const re = /\{\s*prov:\s*'([^']+)',\s*fil:\s*'([^']+)'\s*\}/g; let r; const lista = [];
  while ((r = re.exec(sh))) {
    lista.push({ prov: r[1], fil: r[2] });
    if (!R.hamta(r[1])) { fel(`${samling}: SAMLINGSSIDAN – provet ${r[1]} finns inte i js/data/repprov/`); continue; }
    if (!new RegExp('js/data/repprov/' + r[1] + '\.js').test(sh)) fel(`${samling}: SAMLINGSSIDAN – laddar inte js/data/repprov/${r[1]}.js (raden ritas inte)`);
    const pf = path.join(path.dirname(sp), r[2]);
    if (!fs.existsSync(pf)) fel(`${samling}: SAMLINGSSIDAN – ${r[2]} finns inte`);
    else if (!fs.existsSync(path.join(path.dirname(pf), 'innehall/prov.js'))) fel(`${samling}: SAMLINGSSIDAN – ${path.dirname(r[2])}/innehall/prov.js saknas`);
  }
  if (!lista.length) fel(`${samling}: SAMLINGSSIDAN – listar ingen repetition (kortet leder in i tomrum)`);
  // RADERNA: namnet och en knapp; under spärren en kort rad. Bara repetitioner med innehåll.
  for (const l of lista) {
    const def = R.hamta(l.prov); if (!def) continue;
    localStorage.removeItem(R.nyckel(def.id));
    const T0 = new Date(2026, 11, 5, 14, 32).getTime(), slut = T0, nu = T0 + 3600e3;
    const ny = RS.rader([l], nu)[0];
    if (!ny || ny.knapp !== 'Starta' || ny.sparr || ny.namn !== R.namn(def)) fel(`${samling}: RADEN ${l.prov} före första försöket – ${JSON.stringify(ny)}`);
    // PÅBÖRJAT MEN INTE AVSLUTAT (Joachim 2026-12-06): "Fortsätt", ingen spärrad
    R.spara(def.id, { pagaende: { start: slut - 60e3, svar: {} }, forsok: [] });
    const pb = RS.rader([l], nu)[0];
    if (!pb || pb.knapp !== 'Fortsätt' || pb.sparr) fel(`${samling}: RADEN ${l.prov} påbörjad – ${JSON.stringify(pb)} (väntat Fortsätt)`);
    R.spara(def.id, { pagaende: null, forsok: [{ start: slut - 60e3, slut: slut, svar: {}, poang: 0, max: 1, moment: [], loggat: [] }] });
    const sp2 = RS.rader([l], nu)[0], vantat = 'Kan göras igen ' + R.tidKort(slut + def.sparrTimmar * 3600e3);
    if (!sp2 || sp2.knapp !== 'Resultat' || sp2.sparr !== vantat) fel(`${samling}: RADEN ${l.prov} under spärren – ${JSON.stringify(sp2)} (väntat Resultat, "${vantat}")`);
    const ef = RS.rader([l], slut + def.sparrTimmar * 3600e3 + 1)[0];
    if (!ef || ef.knapp !== 'Starta' || ef.sparr) fel(`${samling}: RADEN ${l.prov} efter spärren – ${JSON.stringify(ef)}`);
    localStorage.removeItem(R.nyckel(def.id));
    samlingsrader++;
  }
}
// BARA REPETITIONER MED INNEHÅLL: ett prov som inte finns eller saknar uppgifter ger ingen rad
if (RS.rader([{ prov: 'finns-inte', fil: 'x' }]).length) fel('SAMLINGSSIDAN – ett prov som inte finns gav en rad ("Kommer senare" ska inte visas)');
R.registrera({ id: 'grind-tomt', namn: 'Tomt', titel: 'Tomt', uppgifter: [] });
if (RS.rader([{ prov: 'grind-tomt', fil: 'x' }]).length) fel('SAMLINGSSIDAN – ett prov utan uppgifter gav en rad');
// DEN KORTA TIDEN: "sön 6 dec 14.32"
if (R.tidKort(new Date(2026, 11, 6, 14, 32).getTime()) !== 'sön 6 dec 14.32') fel('TIDEN – ' + R.tidKort(new Date(2026, 11, 6, 14, 32).getTime()) + ' (väntat "sön 6 dec 14.32")');

// STICKFIGUREN (A1, Joachim 2026-12-11): figur: { typ: 'stickor', familj, start, antal } ritas med SvgMonster.figur, figur k =
// familjens steg start + k − 1. De ritade antalen (räknade ur stickorna) ska vara datans antal (innehållsfilens figurtext),
// facit ska ge dem för n = 1, 2, 3, och facit får inte vara familjens eget uttryck (det som står i k3:s blad).
// Stegringen (2026-12-17): figuren kan stå på en deluppgift (Mönster uppgift 4 a och b); den prövas mot den delens facit.
let stickfigurer = 0;
for (const p of prov) for (const u0 of p.uppgifter) for (const [f, u] of [[u0.figur, u0]].concat(u0.delar.map((d, i) => [d.figur, { nr: u0.nr + 'abcdefgh'[i], delar: [d] }]))) {
  if (!f || f.typ !== 'stickor') continue;
  stickfigurer++;
  const fam = window.SvgMonster && window.SvgMonster.FAMILJER[f.familj];
  if (!fam || fam.slag !== 'stickor') { fel(`STICKFIGUREN – ${p.id} uppgift ${u.nr}: ${f.familj} är ingen stickfamilj i svg-monster.js`); continue; }
  const ritat = [1, 2, 3].map(k => window.SvgMonster.figur(f.familj, f.start + k - 1).antal);
  if (JSON.stringify(ritat) !== JSON.stringify(f.antal)) fel(`STICKFIGUREN – ${p.id} uppgift ${u.nr}: ritade ${ritat.join(', ')} stickor, figurtexten säger ${f.antal.join(', ')}`);
  const d = u.delar[0], vid = (e, k) => varde(String(e).replace(/(\d)\s*n/g, '$1*n').replace(/n/g, '(' + k + ')'));
  if (u.delar.length !== 1 || !d.uttryck) { fel(`STICKFIGUREN – ${p.id} uppgift ${u.nr}: väntat en deluppgift med uttryck`); continue; }
  [1, 2, 3].forEach((k, i) => { if (vid(d.svar, k) !== f.antal[i]) fel(`STICKFIGUREN – ${p.id} uppgift ${u.nr}: facit ${d.svar} ger ${vid(d.svar, k)} för n = ${k}, figuren har ${f.antal[i]}`); });
  if (R.rattaDel(d, fam.uttryck) === 'ratt') fel(`STICKFIGUREN – ${p.id} uppgift ${u.nr}: familjens eget uttryck ${fam.uttryck} godtas`);
  if (R.rattaDel(d, d.svar) !== 'ratt') fel(`STICKFIGUREN – ${p.id} uppgift ${u.nr}: facit ${d.svar} godtas inte`);
}
if (!stickfigurer) fel('STICKFIGUREN – ingen stickfigur i proven (Mönster uppgift 4, A och B)');

// VERSIONSMÄRKNINGEN (Joachim 2026-12-05): provsidans script- och css-länkar bär ?v=<filens märke>, så att en vanlig
// omladdning aldrig blandar ny HTML med gamla skript ur cachen. Märkena sätts av verktyg/versionsmarkera.js --skriv.
{ const VM = require('./versionsmarkera'); for (const f of VM.kontroll(VM.provsidor())) fel('VERSIONSMÄRKNINGEN – ' + f + ' (kör node verktyg/versionsmarkera.js --skriv)');
  // PROVSTUBBEN (Joachim 2026-12-05): bok.js laddar innehall/prov.js utan märke, så filen får inte bära eget innehåll
  for (const s of VM.provsidor()) {
    const stubbe = path.join(__dirname, '..', path.dirname(s), 'innehall', 'prov.js');
    const kod = fs.existsSync(stubbe) ? fs.readFileSync(stubbe, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '').replace(/\s+/g, '') : null;
    if (kod === null) fel('PROVSTUBBEN – ' + s + ': innehall/prov.js saknas');
    else if (kod !== "Bok.niva('prov',RepprovBok.bokdata());") fel('PROVSTUBBEN – ' + s + ': innehall/prov.js ska bara vara Bok.niva(\'prov\', RepprovBok.bokdata()) (filen laddas utan versionsmärke)');
  } }

varningar.forEach(v => console.log('  varning: ' + v));
brott.forEach(b => console.log('  ✗ ' + b));
radkravSkillnad.forEach(x => console.log('  info radkravet ur facit: ' + x));
valfrittMotRubrik.forEach(x => console.log('  info "Skriv mellanleden" men facit "mellanled valfritt": ' + x));
if (!procentDelar || !avrundningsKoll) fel(`PROCENT – inga procentdelar (${procentDelar}) eller inga avrundningar efter ≈ (${avrundningsKoll}) prövades i provens data`);
if (!probKoll || !probAnnatX) fel(`PROBLEMLÖSNINGEN – inga problem (${probKoll}) eller inga lösningar med en annan del som x (${probAnnatX}) prövades i provens data`);
if (!kedjaUtanTecken || !ensamAvrundad || !procentenhetKoll) fel(`PROCENT – inga kedjor utan procenttecken (${kedjaUtanTecken}), ensamma avrundade svar med metodled (${ensamAvrundad}) eller procentenheter (${procentenhetKoll}) prövades i provens data`);
const rad = `${prov.filter(p => !/^grind-/.test(p.id)).length} prov, ${antalDelar} deluppgifter (${faktaKoll} räknade mot frågan, ${procentDelar} procentdelar, ${avrundningsKoll} avrundningar efter ≈, ${kedjaUtanTecken} kedjor utan procenttecken, ${ensamAvrundad} ensamma avrundade svar, ${procentenhetKoll} procentenheter, ${probKoll} problem, ${probAnnatX} med en annan del som x), ${kort} kort, ${samlingsrader} rader på samlingssidan, ${stickfigurer} stickfigurer`;
if (brott.length) { console.log(`✗ REPPROV-GRIND RÖD (${brott.length}) · ${rad}`); process.exit(1); }
console.log(`✓ REPPROV-GRIND GRÖN · ${rad}`);
