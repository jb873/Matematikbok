/* spec-fuzz-procent.js — NYA TAL I PROCENTENS METODTRÄNING, prövade mot lövens talregler (doc/innehall/
   k4-d1-procent-metodtraning.md; Joachim 2026-11-26).

   Varje löv med nya tal (B2–B6) får N nya uppgifter (standard 2000) ur den delade mekanismen (NyaTal.medTalregel, via
   lövets mall i js/motor/blad/blad-k4-d1-metod.js). Varje uppgift prövas med egna mätningar, inte generatorns:
     TALREGEL  bråket eller procenttalet följer lövets talregel:
               B2 nämnaren 2, 3, 4, 5, 10 eller 100, äkta bråk, täljaren 1 / 1–2 / 1–3 / 1–4 / 1–9 / 1–99
               B3 bråket = enklaste form · k, enklaste formens nämnare 2, 4 eller 5, k 2–15, nämnaren högst 75
               B4 nämnaren 20, 25 eller 50, täljaren ur klartextens lista (går inte att förkorta)
               B5 nämnaren 200–900, 1100 eller 1200; täljaren = k · nämnaren/100; nivå 1 k 3–11 utom 10; nivå 2 k
                  tvåsiffrigt, tiotal 2–6 och ental 1–3 (1100, 1200: 2–3 och 1–2), entalsdelen högst 9 vid 200–900
               B6 hela procent 1–99, p/100 går att förkorta, enklaste formens nämnare 2, 4, 5, 10, 20, 25 eller 50
     FACIT     kedjans led har lövets former i rätt ordning, och varje led har uppgiftens värde i sin form (hundradelar
               = nämnaren 100, enklaste form = förkortat, decimalform, procentform); tredjedelar ≈ med två decimaler
     TIOTAL    varje tiotal nya uppgifter efter banken: B2 och B6 minst en 0,0x, B5 nivå 2 bara på plats 9 och 10
     NY        uppgiften är inte en av bankens och upprepar ingen av de tio föregående — utom de FASTA mallarna
               (1/2, 1/3, 2/3), som redovisas för sig och inte fäller
     MALL      varje mall väljs; tomma val (mallen gav inget nytt, nästa mall togs) redovisas
     BANKEN    (alla sju löv) bankens kedjor är Joachims facit i klartexten, uppgift för uppgift
   GRENEN ANDELEN (A1–A7, 2026-11-27): A1–A3 prövas på samma sätt (TALREGEL, FACIT, NY, MALL — se blocket längre ned),
   A4–A7 bara mot klartextens facit (BANKEN). Sedan 2026-12-22 (Andelen i k1-formatet) ur doc/innehall/ak7-procent-andelen-k1.md,
   med A7 delad på momenten (A7, A7b, A7c, A7d) och varje löv på sitt moments löv; de sex momentens Blad 1–3 A och B och
   sex Test 1 mot samma fils facit (blocket ANDELEN I K1-FORMATET längst ned).
   GRENEN DELEN (D1–D7, 2026-11-27): D1–D3 likadant med stegraden och bråkraden, D4–D7 mot klartextens facit.
   GRENEN DET HELA (H1–H7, 2026-11-27): H1–H3 likadant med den spegelvända stegraden, H4–H7 och Det hela, Test 1 mot
   klartextens facit (se blocket längre ned).
   GRENEN FÖRÄNDRING (F1–F6, 2026-12-18): F1–F5 likadant med förändringsraden, Andelens rad och Delens stegrad, F6 och
   Förändring, Test 1 mot klartextens facit (se blocket längre ned).
   GRENEN PROCENTENHETER (E1–E6, 2026-12-18): E1, E2, E3 och E5 likadant med skillnads- och förändringsraden (med
   procentenheter), Andelens rad (med etikett) och baklänges-raden; E4, E6 och Procentenheter, Test 1 mot klartextens
   facit (blocket längst ned). --sabba regel|facit|bank fäller också E-blocket.
   NEGATIV VERIFIERING: --sabba regel|facit|tiotal|bank förstör talregeln, facit, tiotalsregeln eller klartextens facit — fuzzen ska fälla med
   benets namn. KÖR: node verktyg/spec-fuzz-procent.js [--n 2000] [--lov B5] [--sabba …]   Exit 1 vid brott. Ingen nätväg. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), JS = p => path.join(ROOT, 'js', p);
const args = process.argv.slice(2), opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const N = parseInt(opt('--n') || '2000', 10), BARA = opt('--lov'), SABBA = opt('--sabba');
global.window = global;
['motor/figur/svg-andel.js', 'motor/figur/svg-tallinje.js', 'motor/ovamer/nya-tal.js', 'motor/blad/blad-k4-d1-procent.js', 'motor/figur/svg-algebrafigur.js', 'motor/blad/blad-k4-d1-andelen.js', 'motor/blad/blad-k4-d1-delen.js',
 'motor/blad/blad-k4-d1-hela.js', 'motor/blad/blad-k4-d1-forandring.js', 'motor/blad/blad-k4-forandring-moment.js', 'motor/blad/blad-k4-d1-procentenheter.js', 'motor/blad/blad-k4-procentenheter-moment.js', 'motor/blad/blad-k4-d1-andelen-mr.js', 'motor/blad/blad-k4-andelen-moment.js',
 'motor/blad/blad-k4-d1-delen-mr.js', 'motor/blad/blad-k4-delen-moment.js', 'motor/blad/blad-k4-d1-hela-mr.js', 'motor/blad/blad-k4-hela-moment.js', 'motor/blad/blad-k4-grunder-moment.js', 'motor/blad/blad-k4-d1-metod.js', 'motor/blad/blad-k4-d1-test.js'].forEach(f => require(JS(f)));
const NT = window.NyaTal, MET = window.BLAD_K4_D1_METOD;
if(SABBA === 'regel') MET.REGEL.B4_TAL[20].push(5);          // 5/20 går att förkorta — TALREGEL ska fälla

const sgd = (a, b) => b ? sgd(b, a % b) : a;
const lika = (x, y) => Math.abs(x - y) < 1e-9;
const brak = s => { const m = /^(\d+)\/(\d+)$/.exec(String(s)); return m ? [+m[1], +m[2]] : null; };
let fel = 0; const brott = {};
function brot(ben, lov, i, t){ fel++; (brott[ben] = brott[ben] || []).push(lov + ' #' + i + ': ' + t); }

/* TALREGELN, räknad här. Ger { ok, smal (0,0x), niva } eller ett felmeddelande. */
function regel(lov, v){
  if(lov === 'B6'){
    const p = +/^(\d+) %$/.exec(v)[1], d = 100 / sgd(p, 100);
    if(!(p >= 1 && p <= 99)) return 'p ' + p + ' utanför 1–99';
    if([2, 4, 5, 10, 20, 25, 50].indexOf(d) < 0) return p + '/100 har enklaste nämnaren ' + d;
    return { smal: p <= 9 };
  }
  const [a, d] = brak(v);
  if(lov === 'B2'){
    const R = { 2: [1, 1], 3: [1, 2], 4: [1, 3], 5: [1, 4], 10: [1, 9], 100: [1, 99] }[d];
    if(!R) return 'nämnaren ' + d;
    if(a < R[0] || a > R[1]) return 'täljaren ' + a + ' utanför ' + R.join('–') + ' för nämnaren ' + d;
    return { smal: d === 100 && a <= 9, fast: d === 2 || d === 3 };
  }
  if(lov === 'B3'){
    const k = sgd(a, d), dn = d / k;
    if([2, 4, 5].indexOf(dn) < 0) return 'enklaste formens nämnare ' + dn;
    if(k < 2 || k > 15) return 'k ' + k + ' utanför 2–15';
    if(d > 75) return 'nämnaren ' + d + ' över 75';
    if(a >= d) return 'oäkta bråk';
    return {};
  }
  if(lov === 'B4'){
    const L = { 20: [3, 7, 9, 11, 13, 17, 19], 25: [2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 19, 21, 22, 23],
                50: [3, 7, 9, 11, 13, 17, 19, 21, 23, 31, 33, 41, 43] }[d];
    if(!L) return 'nämnaren ' + d;
    if(L.indexOf(a) < 0 || sgd(a, d) !== 1) return 'täljaren ' + a + ' inte tillåten för ' + d;
    return {};
  }
  if(lov === 'B5'){
    if([200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200].indexOf(d) < 0) return 'nämnaren ' + d;
    const k = a / (d / 100);
    if(k !== Math.round(k)) return 'täljaren ' + a + ' är inte k · ' + (d / 100);
    if(k < 20){ if(k < 3 || k > 11 || k === 10) return 'nivå 1: k ' + k; return { niva: 1 }; }
    const t = Math.floor(k / 10), o = k % 10, stor = d >= 1100;
    if(k > 99 || t < 2 || t > (stor ? 3 : 6) || o < 1 || o > (stor ? 2 : 3)) return 'nivå 2: k ' + k + ' vid ' + d;
    if(!stor && o * d / 100 > 9) return 'nivå 2: entalsdelen ' + (o * d / 100) + ' över 9 (' + v + ')';
    return { niva: 2 };
  }
  return 'okänt löv';
}
const FORMER = { B2: ['decimal', 'procent'], B3: ['enklaste', 'decimal', 'procent'], B4: ['hundradelar', 'decimal', 'procent'],
                 B5: ['hundradelar', 'decimal', 'procent'], B6: ['hundradelar', 'enklaste', 'decimal'] };
/* FACIT, räknat här: ledens former och värden. */
function facit(lov, rad){
  const v = rad.vansterText, varde = lov === 'B6' ? +/^(\d+) %$/.exec(v)[1] / 100 : brak(v)[0] / brak(v)[1];
  const former = rad.led.map(l => l.form);
  if(former.join() !== FORMER[lov].join()) return 'formerna ' + former.join(',') + ' ≠ ' + FORMER[lov].join(',');
  const tredje = lov === 'B2' && brak(v)[1] === 3;
  for(const l of rad.led){
    if(l.form === 'decimal'){
      const ratt = tredje ? Math.round(varde * 100) / 100 : varde;
      if(!lika(l.svar, ratt)) return 'decimalformen ' + l.svar + ' ≠ ' + ratt;
      if(tredje !== (l.tecken === '≈')) return 'tecknet ' + (l.tecken || '=') + ' före decimalformen';
    } else if(l.form === 'procent'){
      const ratt = tredje ? Math.round(varde * 100) : varde * 100;
      if(!lika(l.svar, ratt)) return 'procentformen ' + l.svar + ' ≠ ' + ratt;
    } else {
      const b = brak(l.svar); if(!b) return l.form + ' "' + l.svar + '" är inget bråk';
      if(!lika(b[0] / b[1], varde)) return l.form + ' ' + l.svar + ' har fel värde';
      if(l.form === 'hundradelar' && b[1] !== 100) return 'hundradelar ' + l.svar;
      if(l.form === 'enklaste' && sgd(b[0], b[1]) !== 1) return 'enklaste form ' + l.svar + ' går att förkorta';
    }
  }
  return null;
}
/* KLARTEXTENS FACIT per löv: "1. 9/10 = 0,9 = 90 %" → raden ur banken skriven på samma sätt. */
function klartextFacit(){
  const t = fs.readFileSync(path.join(ROOT, 'doc/innehall/k4-d1-procent-metodtraning.md'), 'utf8'), ut = {};
  t.split(/^## /m).slice(1).forEach(del => {
    const id = del.slice(0, 2), f = del.split('**Facit**')[1]; if(!f) return;
    ut[id] = f.split('\n').map(r => /^\d+\. (.+)$/.exec(r.trim())).filter(Boolean).map(m => m[1].replace(/\s*\(även [^)]*\)/, '').trim());
  });
  return ut;
}
function skriv(l){ return l.text != null ? l.text : l.form === 'decimal' ? String(l.svar).replace('.', ',') : l.form === 'procent' ? l.svar + ' %' : l.svar; }
function kedjaText(rad){
  if(rad.typ !== 'flerled') return rad.svar + ' %';
  let s = rad.vansterText != null ? rad.vansterText : '';
  rad.led.forEach((l, k) => { s += (s ? ' ' + (l.tecken || '=') + ' ' : '') + skriv(l); });
  return s;
}

console.log('SPEC-FUZZ PROCENT — ' + N + ' nya uppgifter per löv (B2–B6, A1–A3, D1–D3, H1–H3)' + (SABBA ? '  [SABBA: ' + SABBA + ']' : '') + '\n');
const FACIT = klartextFacit(), RAPPORT = [];
if(SABBA === 'bank') FACIT.B4[0] = '9/20 = 45/100 = 0,45 = 46 %';   // klartexten säger annat än banken — BANKEN ska fälla
MET.ORDNING.forEach(lov => {
  if(BARA && lov !== BARA) return;
  // BANKEN: bankens kedjor = klartextens facit (B2 utan bråket, som klartexten).
  const bank = MET.bank(lov);
  bank.uppg.forEach((rad, i) => {
    const egen = kedjaText(rad), doc = FACIT[lov] && FACIT[lov][i];
    const jfr = lov === 'B2' ? egen.replace(/^\d+\/\d+ [=≈] /, '') : egen;
    if(jfr !== doc) brot('BANKEN', lov, i + 1, '"' + jfr + '" ≠ klartextens "' + doc + '"');
  });
  if(!bank.mallar){ console.log('  · ' + lov + ' — bara författade uppgifter (' + bank.uppg.length + '), banken prövad'); return; }
  let k = MET.drillKalla(lov);
  if(SABBA === 'tiotal') k.mall.valbara = null;              // tiotalsregeln borta — TIOTAL ska fälla
  k = NT.medTalregel(k);
  const n = k.instanser.length, nycklar = new Set(bank.uppg.map(r => r.vansterText)), senaste = [];
  let ok = 0, fasta = 0, tiotal = [];
  for(let i = n; i < n + N; i++){
    const x = k.nasta(i);
    if(!x){ brot('SLUT', lov, i, 'nasta gav inget blad'); continue; }
    const rad = JSON.parse(JSON.stringify(x.blad.grupper[0].rader[0]));
    if(SABBA === 'facit' && i % 9 === 0){ const d = rad.led.find(l => l.form === 'decimal'); if(d) d.svar += 0.01; }
    const v = rad.vansterText, r = regel(lov, v);
    let lyckat = true; const b = (ben, t) => { lyckat = false; brot(ben, lov, i, t + '  [' + kedjaText(rad) + ']'); };
    if(typeof r === 'string') b('TALREGEL', r);
    const f = facit(lov, rad); if(f) b('FACIT', f);
    const ar = typeof r === 'object' ? r : {};
    if(ar.fast) fasta++;
    else {
      if(nycklar.has(v)) b('NY', 'uppgiften är bankens');
      if(senaste.indexOf(v) >= 0) b('NY', 'upprepning inom tio');
    }
    senaste.push(v); if(senaste.length > 10) senaste.shift();
    tiotal.push(ar);
    if(tiotal.length === 10){
      if((lov === 'B2' || lov === 'B6') && !tiotal.some(t => t.smal)) b('TIOTAL', 'tiotalet ' + (i - 9) + '–' + i + ' saknar 0,0x');
      if(lov === 'B5'){ const pl = tiotal.map((t, q) => t.niva === 2 ? q + 1 : 0).filter(Boolean);
        if(pl.some(q => q < 9)) b('TIOTAL', 'nivå 2 på plats ' + pl.join(', ') + ' i tiotalet ' + (i - 9) + '–' + i); }
      tiotal = [];
    }
    if(lyckat) ok++;
  }
  const St = k.statistik;
  St.val.forEach((v2, j) => {
    if(!v2) brot('MALL', lov, j + 1, 'mallen "' + bank.mallar[j].nyckel + '" valdes aldrig');
    RAPPORT.push(lov + ' mall ' + String(j + 1).padStart(2) + ' ' + String(bank.mallar[j].nyckel).padEnd(9) + (St.fast[j] ? ' fast ' : '      ')
      + ' vald ' + String(v2).padStart(4) + ', tomma ' + St.tomma[j]);
  });
  console.log((ok === N ? '✓ ' : '✗ ') + lov + ' — ' + ok + '/' + N + ' nya uppgifter håller (bank ' + n + ', ' + bank.mallar.length + ' mallar'
    + (fasta ? ', ' + fasta + ' från de fasta mallarna' : '') + ')');
});
/* ═══ GRENEN ANDELEN (A1–A7, doc/innehall/k4-d1-procent-moment2-metodtraning.md; 2026-11-27) ═══════════════════
   Raden är Andelens fasta svarsrad: Andelen = delen/det hela (exakt) = mellanled = decimalform (valfri) = procent.
     TALREGEL  A1 y = 20, 25 eller 50, x ur klartextens lista, x < y, sgd(x, y) = 1
               A2 y = 200–900, 1100 eller 1200 (inte 1000), x = k · y/100, k 3–11 utom 10
               A3 x/y = enklaste form · k, enklaste formens nämnare 2, 4 eller 5, k 2–15, y högst 75, y inte 20, 25,
                  50 eller 100
     FACIT     första rutan = x/y, mellanledet har värdet x/y (A1, A2: i hundradelar; A3: enklaste form), decimalformen
               = x/y och är valfri, procenten = 100 · x/y; frågan "x av y?"
     NY, MALL  som B-löven
     BANKEN    (A1–A7) varje svarsrad = klartextens kedja (delen/det hela = mellanled [= decimalform] = procent, i
               ordning), och valrutans rätta alternativ = klartextens "Svar". */
// Klartexten i k1-formatet (2026-12-22): varje moment har sin metodträning (### A1 …), och A7:s uppgifter står i fyra
// delar: A7b (Förlänga), A7c (Förkorta), A7d (Enklaste form) och A7 (Jämföra och hitta felet).
const K1_A = fs.readFileSync(path.join(ROOT, 'doc/innehall/ak7-procent-andelen-k1.md'), 'utf8').replace(/\r/g, '');
const MOM_A = K1_A.split(/^# Moment \d .*$/m).slice(1);
function klartextFacitA(){
  const ut = {}, A7 = ['A7b', 'A7c', 'A7d', null, 'A7'];
  MOM_A.forEach((mt, mi) => (mt.split(/^## Metodträning$/m)[1] || '').split(/^### /m).slice(1).forEach(del => {
    const id = del.slice(0, 2) === 'A7' ? A7[mi] : del.slice(0, 2), f = (del.split('**Facit**')[1] || '').split(/^---|^# |^## /m)[0]; if(!f || !id) return;
    ut[id] = f.split('\n').map(r => /^\d+\. (.+)$/.exec(r.trim())).filter(Boolean).map(m => {
      const rad = m[1].replace(/\s*\(även [^)]*\)/g, ''), kedjor = [], re = /(\d+\/\d+) = (\d+\/\d+)(?: = (\d+(?:,\d+)?))? = (\d+) %/g;
      let x; while((x = re.exec(rad))) kedjor.push([x[1], x[2], x[3] || null, x[4]]);
      const sv = /Svar: ([A-D])/.exec(rad);
      return { kedjor: kedjor, svar: sv ? sv[1] : null };
    });
  }));
  return ut;
}
const decT = v => String(v).replace('.', ',');
function regelA(lov, x, y){
  const L = MET.REGEL;
  if(lov === 'A1'){
    if(!L.A1_TAL[y]) return 'nämnaren ' + y;
    if(L.A1_TAL[y].indexOf(x) < 0) return 'täljaren ' + x + ' inte i listan för ' + y;
    if(x >= y || sgd(x, y) !== 1) return x + '/' + y + ' går att förkorta';
    return null;
  }
  if(lov === 'A2'){
    if([200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200].indexOf(y) < 0) return 'nämnaren ' + y;
    const k = x / (y / 100);
    if(k !== Math.round(k) || k < 3 || k > 11 || k === 10) return 'k ' + k + ' (' + x + '/' + y + ')';
    return null;
  }
  if(lov === 'A3'){
    const k = sgd(x, y), dn = y / k;
    if([2, 4, 5].indexOf(dn) < 0) return 'enklaste formens nämnare ' + dn;
    if(k < 2 || k > 15) return 'k ' + k + ' utanför 2–15';
    if(y > 75) return 'nämnaren ' + y + ' över 75';
    if([20, 25, 50, 100].indexOf(y) >= 0) return 'nämnaren ' + y + ' hör till A1/A2';
    if(x >= y) return 'oäkta bråk';
    return null;
  }
  return 'okänt löv';
}
function facitA(lov, rad){
  if(rad.typ !== 'flerled' || rad.vansterText !== 'Andelen') return 'raden är inte Andelens svarsrad';
  const fo = rad.led.map(l => l.form).join();
  if(fo !== 'exakt,brak,decimal,procent') return 'formerna ' + fo;
  const e = brak(rad.led[0].svar), m = brak(rad.led[1].svar); if(!e || !m) return 'bråken ' + rad.led[0].svar + ', ' + rad.led[1].svar;
  const v = e[0] / e[1];
  if(rad.etikett !== e[0] + ' av ' + e[1] + '?') return 'frågan "' + rad.etikett + '"';
  if(!lika(m[0] / m[1], v)) return 'mellanledet ' + rad.led[1].svar + ' har fel värde';
  if(lov !== 'A3' && m[1] !== 100) return 'mellanledet ' + rad.led[1].svar + ' står inte i hundradelar';
  if(lov === 'A3' && sgd(m[0], m[1]) !== 1) return 'mellanledet ' + rad.led[1].svar + ' är inte enklaste form';
  if(!rad.led[2].valfri) return 'decimalformen är inte valfri';
  if(!lika(rad.led[2].svar, v)) return 'decimalformen ' + rad.led[2].svar;
  if(!lika(rad.led[3].svar, 100 * v)) return 'procenten ' + rad.led[3].svar;
  return null;
}
const FACIT_A = klartextFacitA();
if(SABBA === 'bank') FACIT_A.A1[0].kedjor[0][3] = '96';     // klartexten säger annat än banken — BANKEN ska fälla
if(SABBA === 'regel') MET.REGEL.A1_TAL[20].push(5);         // 5/20 går att förkorta — TALREGEL ska fälla
(MET.ORDNING_A || []).forEach(lov => {
  if(BARA && lov !== BARA) return;
  const bank = MET.bank(lov);
  bank.uppg.forEach((u, i) => {
    const doc = FACIT_A[lov] && FACIT_A[lov][i];
    if(!doc){ brot('BANKEN', lov, i + 1, 'klartexten saknar facit'); return; }
    const rader = u.rader.filter(r => r.typ === 'flerled'), val = u.rader.filter(r => r.typ === 'valruta');
    if(rader.length !== doc.kedjor.length) brot('BANKEN', lov, i + 1, rader.length + ' svarsrader, klartexten ' + doc.kedjor.length);
    rader.forEach((r, j) => {
      const k = doc.kedjor[j]; if(!k) return;
      const egen = [r.led[0].svar, r.led[1].svar, decT(r.led[2].svar), String(r.led[3].svar)];
      if(egen[0] !== k[0] || egen[1] !== k[1] || egen[3] !== k[3] || (k[2] && egen[2] !== k[2]))
        brot('BANKEN', lov, i + 1, '"' + egen.join(' = ') + '" ≠ klartextens "' + k.filter(Boolean).join(' = ') + '"');
    });
    if((val.length ? 1 : 0) !== (doc.svar ? 1 : 0)) brot('BANKEN', lov, i + 1, 'valrutan ' + val.length + ', klartextens svar ' + doc.svar);
    val.forEach(r => { if(String(r.ratt[0])[0] !== doc.svar) brot('BANKEN', lov, i + 1, 'rätt alternativ "' + r.ratt[0] + '" ≠ klartextens ' + doc.svar); });
  });
  if(!bank.mallar){ console.log('  · ' + lov + ' — bara författade uppgifter (' + bank.uppg.length + '), banken prövad'); return; }
  const k = NT.medTalregel(MET.drillKalla(lov));
  const n = k.instanser.length, nycklar = new Set(bank.mallar.map(m => m.nyckel)), senaste = [];
  let ok = 0;
  for(let i = n; i < n + N; i++){
    const x = k.nasta(i);
    if(!x){ brot('SLUT', lov, i, 'nasta gav inget blad'); continue; }
    const rad = JSON.parse(JSON.stringify(x.blad.grupper[0].rader[0]));
    if(SABBA === 'facit' && i % 9 === 0) rad.led[2].svar += 0.01;
    const e = brak(rad.led[0].svar) || [0, 1], nyck = rad.led[0].svar;
    let lyckat = true; const b = (ben, t) => { lyckat = false; brot(ben, lov, i, t + '  [' + nyck + ' = ' + rad.led[1].svar + ' = ' + rad.led[3].svar + ' %]'); };
    const r = regelA(lov, e[0], e[1]); if(r) b('TALREGEL', r);
    const f = facitA(lov, rad); if(f) b('FACIT', f);
    // Lövet för momentet (k1-formatet, Joachim 2026-12-22): A1 Förlänga, A2 Förkorta, A3 Enklaste form.
    const LOV_A = { A1: 'proc-andelforlanga:rakna', A2: 'proc-andelforkorta:rakna', A3: 'proc-andelenklast:rakna' }[lov];
    if(x.blad.grupper[0].logg !== LOV_A || x.blad.grupper[0].loggStore !== 'k4') b('FACIT', 'loggar inte till lövet ' + LOV_A + ' i k4');
    if(nycklar.has(nyck)) b('NY', 'uppgiften är bankens');
    if(senaste.indexOf(nyck) >= 0) b('NY', 'upprepning inom tio');
    senaste.push(nyck); if(senaste.length > 10) senaste.shift();
    if(lyckat) ok++;
  }
  const St = k.statistik;
  St.val.forEach((v2, j) => {
    if(!v2) brot('MALL', lov, j + 1, 'mallen "' + bank.mallar[j].nyckel + '" valdes aldrig');
    RAPPORT.push(lov + ' mall ' + String(j + 1).padStart(2) + ' ' + String(bank.mallar[j].nyckel).padEnd(9) + '      '
      + ' vald ' + String(v2).padStart(4) + ', tomma ' + St.tomma[j]);
  });
  console.log((ok === N ? '✓ ' : '✗ ') + lov + ' — ' + ok + '/' + N + ' nya uppgifter håller (bank ' + n + ', ' + bank.mallar.length + ' mallar)');
});
/* ═══ GRENEN DELEN (D1–D7, 2026-11-27; facit ur doc/innehall/ak7-procent-delen-k1.md, 2026-12-22) ═══════════════════════
   Raden är Delens stegrad (hela, procent, steg: 100 % = H | s % = H/d = v | p % = f · v = svar) eller bråkrad (D3).
     TALREGEL  D1 H = 200–1200 (hundratal, inte 1000), k = H/100; p 2–9 (k 2–12 utom 10) eller p 11–19 (k 2–5);
                  p aldrig 1, 10, 20, 25 eller 50; steget 1 %
               D2 p 20, 30, 40, 60, 70, 80 eller 90; H delbart med 10, t = H/10; t jämnt tiotal 20–120, eller t 3–25
                  (inte 10) och p högst 60; steget 10 %
               D3 p 25, 75, 20 eller 50 med bråket 1/4, 3/4, 1/5, 1/2; x delbart med nämnaren, q = x/nämnaren;
                  25 %, 75 %: q 10–300; 20 %: q 5–240; 50 %: x 20–1 200 (nedre gränsen 2026-11-30); q högst 50 eller ett jämnt tiotal
     FACIT     frågan "p % av H kr?" (tusental med mellanslag), enheten kr; stegraden: steget i listan, s · d = 100,
               H/d, p/s och svaret heltal; bråkraden: bråket = p/100 förkortat, (täljaren · x)/nämnaren heltal; loggar
               till lövet Delen i k4
     NY, MALL  som A- och B-löven
     BANKEN    (D1–D7) varje stegrad = klartextens kedja (H, steget, procenttalet och talen i kedjan), varje bråkrad =
               klartextens bråkkedja, varje valruta = klartextens svar (tecken eller bokstäver, flera vid ringa in). */
const STEG_OK = [1, 2, 4, 5, 10, 20, 25, 50];
const tusenD = n => n >= 1000 ? String(n).replace(/\B(?=(\d{3})+$)/g, ' ') : String(n);
// Klartexten i k1-formatet (Delen och Det hela i k1-formatet, Joachim 2026-12-22): varje moment har sin metodträning
// (### D1 …), och D6, D7, H4, H6 och H7 står delade efter steget (DELNING: momentets nummer → bankens id).
const DELNING = { D6: { 2: 'D6b', 3: 'D6' }, D7: { 2: 'D7b', 3: 'D7c', 5: 'D7' },
                  H4: { 1: 'H4b', 2: 'H4c', 3: 'H4' }, H6: { 2: 'H6b', 3: 'H6' }, H7: { 2: 'H7b', 3: 'H7c', 5: 'H7' } };
function k1Metod(fil, blockAv){
  const K1 = fs.readFileSync(path.join(ROOT, fil), 'utf8').replace(/\r/g, ''), ut = {};
  K1.split(/^# Moment (\d) .*$/m).forEach((mt, i, a) => {
    if(i % 2 === 0) return;
    const mo = +mt; (a[i + 1].split(/^## Metodträning$/m)[1] || '').split(/^### /m).slice(1).forEach(del => {
      const lov = del.slice(0, 2), id = DELNING[lov] ? DELNING[lov][mo] : lov;
      const f = (del.split('**Facit**')[1] || '').split(/^---|^# |^## /m)[0]; if(!f || !id) return;
      ut[id] = blockAv(f);
    });
  });
  return ut;
}
// Sant eller falskt (D7 nr 4, H7 nr 8): "a) Sant (…)  b) Falskt (…)" → ['S', 'F'].
const sanna = s => (s.match(/\b(Sant|Falskt)\b/g) || []).map(w => w[0]);
function klartextFacitD(){
  return k1Metod('doc/innehall/ak7-procent-delen-k1.md', f => f.split(/^\d+\. /m).slice(1).map(blk => {
      const ren = blk.replace(/\(även [^)]*\)/g, ''), kedjor = [];
      const reS = /100 % = (\d+) [^|]*\| (\d+) % = (\d+)\/(\d+) = (\d+) [^|]*\| (\d+) % = (\d+) · (\d+) = (\d+)/g;
      const reB = /(\d+) % = (\d+\/\d+), \((\d+) · (\d+)\)\/(\d+) = (\d+) · (\d+) = (\d+)/g;
      let x;
      while((x = reS.exec(ren))) kedjor.push({ typ: 'stegrad', H: +x[1], s: +x[2], d: +x[4], v: +x[5], p: +x[6], f: +x[7], svar: +x[9] });
      while((x = reB.exec(ren))) kedjor.push({ typ: 'brakrad', p: +x[1], brak: x[2], x: +x[4], svar: +x[8] });
      const utan = ren.replace(/\([^)]*\)/g, '');
      const svar = sanna(utan).length ? sanna(utan) : (utan.match(/[<=>]|\b[A-D]\b/g) || []);
      return { kedjor: kedjor, svar: svar };
    }));
}
function regelD(lov, r){
  const p = r.procent, H = r.hela;
  if(lov === 'D1'){
    if([200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200].indexOf(H) < 0) return 'H ' + H;
    const k = H / 100;
    if(!((p >= 2 && p <= 9) || (p >= 11 && p <= 19 && k <= 5))) return 'p ' + p + ' vid k ' + k;
    if([1, 10, 20, 25, 50].indexOf(p) >= 0) return 'p ' + p;
    if(r.steg !== 1) return 'steget ' + r.steg;
    return null;
  }
  if(lov === 'D2'){
    if([20, 30, 40, 60, 70, 80, 90].indexOf(p) < 0) return 'p ' + p;
    if(H % 10) return 'H ' + H + ' inte delbart med 10';
    const t = H / 10, tiotal = t % 10 === 0 && t >= 20 && t <= 120;
    if(!tiotal && !(t >= 3 && t <= 25 && t !== 10 && p <= 60)) return '10 % = ' + t + ' med p ' + p;
    if(r.steg !== 10) return 'steget ' + r.steg;
    return null;
  }
  if(lov === 'D3'){
    const B = { 25: '1/4', 75: '3/4', 20: '1/5', 50: '1/2' }[p]; if(!B) return 'p ' + p;
    if(r.brak !== B) return 'bråket ' + r.brak;
    const n = +B.split('/')[1]; if(H % n) return 'x ' + H + ' inte delbart med ' + n;
    const q = H / n;
    if((p === 25 || p === 75) && (q < 10 || q > 300)) return 'x/4 = ' + q;
    if(p === 20 && (q < 5 || q > 240)) return 'x/5 = ' + q;
    if(p === 50 && H > 1200) return 'x ' + H + ' över 1 200';
    if(p === 50 && H < 20) return 'x ' + H + ' under 20';   // nedre gränsen (Joachim 2026-11-30)
    if(q > 50 && q % 10) return 'x/nämnaren = ' + q + ' (högst 50 eller ett jämnt tiotal)';
    return null;
  }
  return 'okänt löv';
}
function facitD(rad){
  const H = rad.hela, p = rad.procent;
  if(rad.fraga !== p + ' % av ' + tusenD(H) + ' kr?') return 'frågan "' + rad.fraga + '"';
  if(rad.enhet !== 'kr') return 'enheten ' + rad.enhet;
  if(rad.typ === 'stegrad'){
    const s = rad.steg; if(STEG_OK.indexOf(s) < 0) return 'steget ' + s + ' inte i listan';
    const d = 100 / s, v = H / d, f = p / s;
    if(v !== Math.round(v) || f !== Math.round(f) || (H * p / 100) !== Math.round(H * p / 100)) return 'leden går inte jämnt (' + H + ', ' + s + ' %, ' + p + ' %)';
    return null;
  }
  if(rad.typ === 'brakrad'){
    const b = brak(rad.brak); if(!b || sgd(b[0], b[1]) !== 1 || !lika(b[0] / b[1], p / 100)) return 'bråket ' + rad.brak;
    if((b[0] * H) % b[1]) return '(' + b[0] + ' · ' + H + ')/' + b[1] + ' går inte jämnt';
    return null;
  }
  return 'radtypen ' + rad.typ;
}
const FACIT_D = klartextFacitD();
if(SABBA === 'bank') FACIT_D.D1[0].kedjor[0].svar = 29;      // klartexten säger annat än banken — BANKEN ska fälla
if(SABBA === 'regel') MET.REGEL.D2_P.push(50);              // 50 % hör till D3 — TALREGEL ska fälla
(MET.ORDNING_D || []).forEach(lov => {
  if(BARA && lov !== BARA) return;
  const bank = MET.bank(lov);
  bank.uppg.forEach((u, i) => {
    const doc = FACIT_D[lov] && FACIT_D[lov][i];
    if(!doc){ brot('BANKEN', lov, i + 1, 'klartexten saknar facit'); return; }
    const rader = u.rader.filter(r => r.typ === 'stegrad' || r.typ === 'brakrad'), val = u.rader.filter(r => r.typ === 'valruta');
    if(rader.length !== doc.kedjor.length) brot('BANKEN', lov, i + 1, rader.length + ' rader, klartexten ' + doc.kedjor.length);
    rader.forEach((r, j) => {
      const k = doc.kedjor[j]; if(!k) return;
      if(r.typ !== k.typ){ brot('BANKEN', lov, i + 1, 'radtypen ' + r.typ + ' ≠ ' + k.typ); return; }
      if(r.typ === 'stegrad'){
        const egen = { H: r.hela, s: r.steg, d: 100 / r.steg, v: r.hela * r.steg / 100, p: r.procent, f: r.procent / r.steg, svar: r.hela * r.procent / 100 };
        const olika = Object.keys(egen).filter(n => egen[n] !== k[n]);
        if(olika.length) brot('BANKEN', lov, i + 1, 'stegraden ' + olika.map(n => n + ' ' + egen[n] + ' ≠ ' + k[n]).join(', '));
      } else {
        const b = brak(r.brak), sv = b[0] * r.hela / b[1];
        if(r.procent !== k.p || r.brak !== k.brak || r.hela !== k.x || sv !== k.svar) brot('BANKEN', lov, i + 1, 'bråkraden ' + r.procent + ' % = ' + r.brak + ' av ' + r.hela + ' ≠ klartexten');
      }
    });
    const ratt = [].concat.apply([], val.map(r => r.ratt.map(x => String(x)[0])));
    if(val.length && ratt.join() !== doc.svar.join()) brot('BANKEN', lov, i + 1, 'valrutans svar ' + ratt.join(',') + ' ≠ klartextens ' + doc.svar.join(','));
  });
  if(!bank.mallar){ console.log('  · ' + lov + ' — bara författade uppgifter (' + bank.uppg.length + '), banken prövad'); return; }
  const k = NT.medTalregel(MET.drillKalla(lov));
  const n = k.instanser.length, nycklar = new Set(bank.mallar.map(m => m.nyckel)), senaste = [];
  let ok = 0;
  for(let i = n; i < n + N; i++){
    const x = k.nasta(i);
    if(!x){ brot('SLUT', lov, i, 'nasta gav inget blad'); continue; }
    const gr = x.blad.grupper[0], rad = JSON.parse(JSON.stringify(gr.rader[0]));
    if(SABBA === 'facit' && i % 9 === 0){ if(rad.typ === 'stegrad') rad.steg = 3; else rad.brak = '2/8'; }
    const nyck = rad.procent + ' % av ' + rad.hela;
    let lyckat = true; const b = (ben, t) => { lyckat = false; brot(ben, lov, i, t + '  [' + rad.fraga + ']'); };
    const r = regelD(lov, rad); if(r) b('TALREGEL', r);
    const f = facitD(rad); if(f) b('FACIT', f);
    const LOV_D = { D1: 'proc-delenenprocent:rakna', D2: 'proc-delentioprocent:rakna', D3: 'proc-delenbrak:rakna' }[lov];
    if(gr.logg !== LOV_D || gr.loggStore !== 'k4') b('FACIT', 'loggar inte till lövet ' + LOV_D + ' i k4');
    if(nycklar.has(nyck)) b('NY', 'uppgiften är bankens');
    if(senaste.indexOf(nyck) >= 0) b('NY', 'upprepning inom tio');
    senaste.push(nyck); if(senaste.length > 10) senaste.shift();
    if(lyckat) ok++;
  }
  const St = k.statistik;
  St.val.forEach((v2, j) => {
    if(!v2) brot('MALL', lov, j + 1, 'mallen "' + bank.mallar[j].nyckel + '" valdes aldrig');
    RAPPORT.push(lov + ' mall ' + String(j + 1).padStart(2) + ' ' + String(bank.mallar[j].nyckel).padEnd(14) + ' vald ' + String(v2).padStart(4) + ', tomma ' + St.tomma[j]);
  });
  console.log((ok === N ? '✓ ' : '✗ ') + lov + ' — ' + ok + '/' + N + ' nya uppgifter håller (bank ' + n + ', ' + bank.mallar.length + ' mallar)');
});
/* ═══ GRENEN DET HELA (H1–H7, 2026-11-27) ═══════════════════════════════════════════════════════════════════════════
   Svarsraden är den spegelvända stegraden: p % = del | s % = del/d = v | 100 % = f · v = svar (d = p/s, f = 100/s),
   (mittraden tom) när procenttalet redan är ett steg; H5 med "Resten = svar − del = rest".
   BANKEN: bankens rader mot klartextens facit (doc/innehall/ak7-procent-hela-k1.md, 2026-12-22), uppgift för uppgift;
   valrutornas rätta svar mot facit (bokstaven, eller tecknet). TESTET: Det hela, Test 1 mot sin klartext på samma sätt.
   H1–H3: N nya uppgifter per löv — TALREGEL (klartextens), FACIT (leden går jämnt, steget ur listan, frågan och
   enheten), loggning till lövet Det hela i k4, NY och MALL som i Delen. */
function klartextFacitH(fil){
  const t = fs.readFileSync(path.join(ROOT, fil), 'utf8');
  const blockAv = f => f.split(/^(?:\d+\. |\*\*\d+\*\*)/m).slice(1).map(blk => {
    const ren = blk.replace(/\(även (?:[^()]|\([^)]*\))*\)/g, ''), kedjor = [];
    // En kedja per deluppgift (a), b), c) i testets uppgift 1) eller en per uppgift.
    ren.split(/^\s*-\s*[a-f]\)\s*/m).forEach(del => {
      let x = /(\d+) % = (\d+) [^|]*\| (\d+) % = (\d+)\/(\d+) = (\d+) [^|]*\| 100 % = (\d+) · (\d+) = (\d+)/.exec(del), k = null;
      if(x) k = { p: +x[1], del: +x[2], s: +x[3], d: +x[5], v: +x[6], f: +x[7], svar: +x[9] };
      else if((x = /(\d+) % = (\d+) [^|(]*\(mittraden tom\) \| 100 % = (\d+) · (\d+) = (\d+)/.exec(del))) k = { p: +x[1], del: +x[2], s: +x[1], d: 1, v: +x[2], f: +x[3], svar: +x[5] };
      if(!k) return;
      const r = /Resten = (\d+) − (\d+) = (\d+)/.exec(del); if(r) k.rest = +r[3];
      kedjor.push(k);
    });
    const m = /^\s*([<=>]|[A-D](?: och [A-D])*)[.\s]/.exec(ren.replace(/^\s*-\s*/, ''));
    if(sanna(ren.replace(/\([^)]*\)/g, '')).length) return { kedjor: kedjor, svar: sanna(ren.replace(/\([^)]*\)/g, '')) };
    return { kedjor: kedjor, svar: m ? m[1].split(' och ') : [] };
  });
  if(/^# Moment 1 /m.test(t)) return k1Metod(fil, blockAv);
  if(/^## H1/m.test(t)){ const ut = {}; t.split(/^## /m).slice(1).forEach(del => { const f = del.split('**Facit**')[1]; if(f) ut[del.slice(0, 2)] = blockAv(f); }); return ut; }
  return { test: blockAv(t.split(/^# Facit/m)[1]) };
}
function jamforH(namn, i, rader, doc){
  const steg = rader.filter(r => r.typ === 'stegrad'), val = rader.filter(r => r.typ === 'valruta');
  // Ett flerval utan stegrad: facit förklarar svaret med en kedja — bara bokstaven jämförs.
  if(steg.length !== doc.kedjor.length && !(steg.length === 0 && val.length)) brot('BANKEN', namn, i + 1, steg.length + ' stegrader, klartexten ' + doc.kedjor.length);
  steg.forEach((r, j) => {
    const k = doc.kedjor[j]; if(!k) return;
    if(!r.spegel){ brot('BANKEN', namn, i + 1, 'stegraden är inte spegelvänd'); return; }
    const egen = { p: r.procent, del: r.del, s: r.steg, d: r.procent / r.steg, v: r.del * r.steg / r.procent, f: 100 / r.steg, svar: 100 * r.del / r.procent };
    if(r.rest) egen.rest = egen.svar - r.del;
    const olika = Object.keys(k).filter(n => egen[n] !== k[n]).concat(r.rest && k.rest === undefined ? ['rest (klartexten saknar Resten)'] : []);
    if(olika.length) brot('BANKEN', namn, i + 1, 'stegraden ' + olika.map(n => n + ' ' + egen[n] + ' ≠ ' + k[n]).join(', '));
  });
  const ratt = [].concat.apply([], val.map(r => r.ratt.map(x => /^[<=>]$/.test(x) ? x : String(x)[0])));
  if(ratt.join() !== doc.svar.join()) brot('BANKEN', namn, i + 1, 'valrutans svar ' + ratt.join(',') + ' ≠ klartextens ' + doc.svar.join(','));
}
function regelH(lov, r){
  const p = r.procent, x = r.del;
  if(lov === 'H1'){
    const ental = [3, 6, 7, 8, 9].indexOf(p) >= 0, ton = p >= 11 && p <= 19;
    if(!ental && !ton) return 'p ' + p;
    if(x % p) return 'x ' + x + ' inte p · k';
    const k = x / p;
    if(ental && (k < 3 || k > 12)) return 'k ' + k + ' vid p ' + p;
    if(ton && (k < 2 || k > 6)) return 'k ' + k + ' vid p ' + p;
    if(r.steg !== 1) return 'steget ' + r.steg;
    return null;
  }
  if(lov === 'H2'){
    if([20, 30, 40, 60, 70, 80, 90].indexOf(p) < 0) return 'p ' + p;
    const t = x / (p / 10); if(t !== Math.round(t)) return 'x ' + x + ' inte (p/10) · t';
    if(t < 3 || t > 70) return 't ' + t;
    if(t % 10 && t > 25) return 't ' + t + ' (inte tiotal, över 25)';
    if(r.steg !== 10) return 'steget ' + r.steg;
    return null;
  }
  if(lov === 'H3'){
    const S = { 25: 25, 75: 25, 20: 20, 50: 50, 40: 20, 60: 20, 80: 20 }[p]; if(!S) return 'p ' + p;
    if(r.steg !== S) return 'steget ' + r.steg + ' (ska vara ' + S + ' %)';
    const n = p / S; if(x % n) return 'x ' + x + ' inte delbart med ' + n;
    const v = x / n;
    if(v > 60 && v % 10) return 'steget ' + v + ' (högst 60 eller ett jämnt tiotal)';
    if(v < 3 || v > 120) return 'steget ' + v + ' utanför 3–60 och 70–120';
    return null;
  }
  return 'okänt löv';
}
function facitH(rad, fraga){
  const p = rad.procent, x = rad.del, s = rad.steg;
  if(fraga !== p + ' % är ' + tusenD(x) + ' kr. Hur mycket är 100 %?') return 'frågan "' + fraga + '"';
  if(rad.enhet !== 'kr' || !rad.spegel) return 'enheten ' + rad.enhet + ' / spegel ' + rad.spegel;
  if(STEG_OK.indexOf(s) < 0) return 'steget ' + s + ' inte i listan';
  const d = p / s, v = x * s / p, f = 100 / s;
  if(d !== Math.round(d) || v !== Math.round(v) || f !== Math.round(f)) return 'leden går inte jämnt (' + p + ' %, ' + x + ', steget ' + s + ' %)';
  return null;
}
const FACIT_H = klartextFacitH('doc/innehall/ak7-procent-hela-k1.md');
if(SABBA === 'bank' && FACIT_H.H1) FACIT_H.H1[0].kedjor[0].svar = 601;     // klartexten säger annat än banken — BANKEN ska fälla
if(SABBA === 'regel') MET.REGEL.H2_P.push(50);                              // 50 % hör till H3 — TALREGEL ska fälla (via draH2 nedan)
(MET.ORDNING_H || []).forEach(lov => {
  if(BARA && lov !== BARA) return;
  const bank = MET.bank(lov);
  bank.uppg.forEach((u, i) => {
    const doc = FACIT_H[lov] && FACIT_H[lov][i];
    if(!doc){ brot('BANKEN', lov, i + 1, 'klartexten saknar facit'); return; }
    jamforH(lov, i, u.rader, doc);
  });
  if(!bank.mallar){ console.log('  · ' + lov + ' — bara författade uppgifter (' + bank.uppg.length + '), banken prövad'); return; }
  const k = NT.medTalregel(MET.drillKalla(lov));
  const n = k.instanser.length, nycklar = new Set(bank.mallar.map(m => m.nyckel)), senaste = [];
  let ok = 0;
  for(let i = n; i < n + N; i++){
    const x = k.nasta(i);
    if(!x){ brot('SLUT', lov, i, 'nasta gav inget blad'); continue; }
    const gr = x.blad.grupper[0], rad = JSON.parse(JSON.stringify(gr.rader[0]));
    if(SABBA === 'facit' && i % 9 === 0) rad.steg = 3;
    const nyck = rad.procent + ' % är ' + rad.del;
    let lyckat = true; const b = (ben, t) => { lyckat = false; brot(ben, lov, i, t + '  [' + gr.rubrik + ']'); };
    const r = regelH(lov, rad); if(r) b('TALREGEL', r);
    const f = facitH(rad, gr.rubrik); if(f) b('FACIT', f);
    const LOV_H = { H1: 'proc-helaenprocent:rakna', H2: 'proc-helatioprocent:rakna', H3: 'proc-helabrak:rakna' }[lov];
    if(gr.logg !== LOV_H || gr.loggStore !== 'k4') b('FACIT', 'loggar inte till lövet ' + LOV_H + ' i k4');
    if(nycklar.has(nyck)) b('NY', 'uppgiften är bankens');
    if(senaste.indexOf(nyck) >= 0) b('NY', 'upprepning inom tio');
    senaste.push(nyck); if(senaste.length > 10) senaste.shift();
    if(lyckat) ok++;
  }
  const St = k.statistik;
  St.val.forEach((v2, j) => {
    if(!v2) brot('MALL', lov, j + 1, 'mallen "' + bank.mallar[j].nyckel + '" valdes aldrig');
    RAPPORT.push(lov + ' mall ' + String(j + 1).padStart(2) + ' ' + String(bank.mallar[j].nyckel).padEnd(14) + ' vald ' + String(v2).padStart(4) + ', tomma ' + St.tomma[j]);
  });
  console.log((ok === N ? '✓ ' : '✗ ') + lov + ' — ' + ok + '/' + N + ' nya uppgifter håller (bank ' + n + ', ' + bank.mallar.length + ' mallar)');
});
// TESTET: Det hela, Test 1 heter nu Lästal, Test 1 (hela1) och prövas med de nya bladen nedan (DET HELA I K1-FORMATET).
/* ═══ GRENEN FÖRÄNDRING (F1–F6, order Joachim 2026-12-18) ══════════════════════════════════════════════════════════
   Svarsraderna: "Förändringen = a − b = c" / "Skillnaden = a − b = c" (kombinationsraden med kombo.vanster), Andelens
   rad (del/hela exakt, ett bråk med samma värde, decimalform valfri, procent), Delens stegrad med kombinationsraden.
   BANKEN: bankens rader mot klartextens facit (doc/innehall/ak8-procent-moment4-forandring.md, avsnittet F1–F6),
   uppgift för uppgift, och testet "Förändring, Test 1" mot sin klartext (…-test1.md). Andelens rad är oförändrad
   (Joachim 2026-12-18): har facit fler bråk står det första i bråkrutan; har facit inget bråk är bråkrutan valfri.
   F1–F5: N nya uppgifter per löv — TALREGEL (klartextens, räknad här), FACIT (frågan, raderna, leden), loggning till
   lövet Förändring i k4, NY (inte bankens, ingen upprepning inom tio, och inget par från–till, ingen andel och ingen
   del som står i bladen 1–6 A och B eller i testet — räknat här ur bladen och testet), MALL. */
const talF = s => +String(s).replace(/\s/g, '').replace(',', '.');
function klartextFacitF(t){
  const ren = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return ren.split(/^(?:\d+\. |\*\*\d+\*\* )/m).slice(1).map(blk => {
    const item = [], re = /100 % = (\d+) [^|]*\| (\d+) % = (\d+)\/(\d+) = (\d+) [^|]*\| (\d+) % = (\d+) · (\d+) = (\d+) [^|]*\| (\d+) ([+−]) (\d+) = (\d+)|(Förändringen|Skillnaden) = (\d+) − (\d+) = (\d+)|Andelen = ([^%]*?) ?%|100 % = (\d+) [^|]*\| (\d+) % = (\d+)\/(\d+) = (\d+) [^|]*\| (\d+) % = (\d+) · (\d+) = (\d+)/g;
    let x;
    while((x = re.exec(blk))){
      // Bara delen (Delens stegrad utan kombinationsrad, "Hur många kronor höjs priset?"; k1-formatet 2026-12-22).
      if(x[19]){ item.push({ typ: 'st', H: +x[19], s: +x[20], d: +x[22], v: +x[23], p: +x[24], f: +x[25], A: +x[27] }); continue; }
      if(x[1]) item.push({ typ: 'tva', H: +x[1], s: +x[2], d: +x[4], v: +x[5], p: +x[6], f: +x[7], A: +x[9], tecken: x[11], ny: +x[13], a: +x[10], b: +x[12] });
      else if(x[14]) item.push({ typ: 'fr', ord: x[14], a: +x[15], b: +x[16], c: +x[17] });
      else item.push({ typ: 'andel', led: x[18].split(' = ').map(s => s.trim()) });
    }
    const val = (blk.replace(/\([^)]*\)/g, '').match(/(?:^|[\s)])(Sant|Falskt|[A-D])(?=[.\s]|$)/g) || []).map(s => s.replace(/^[\s)]+/, ''));
    return { kedjor: item, val: val };
  });
}
function jamforF(namn, i, rader, doc){
  const rr = rader.filter(r => r.typ !== 'valruta'), val = rader.filter(r => r.typ === 'valruta');
  const b = t => brot('BANKEN', namn, i + 1, t);
  // Ett flerval utan räkneraden: facit förklarar svaret med kedjor — bara svaret jämförs.
  if(rr.length || !val.length){
    if(rr.length !== doc.kedjor.length) b(rr.length + ' rader, klartexten ' + doc.kedjor.length);
    rr.forEach((r, j) => {
      const k = doc.kedjor[j]; if(!k) return;
      if(k.typ === 'fr'){
        const K = r.kombo || {};
        if(r.typ !== 'stegrad' || (r.helheter || []).length || K.vanster !== k.ord || K.a !== k.a || K.b !== k.b || K.a - K.b !== k.c || !/−|-/.test(K.tecken))
          b('raden "' + k.ord + ' = ' + k.a + ' − ' + k.b + ' = ' + k.c + '" ≠ ' + JSON.stringify(K));
      } else if(k.typ === 'andel'){
        const L = r.led || [], fr = k.led.slice(1, -1), br = fr.filter(s => /^\d+\/\d+$/.test(s)), de = fr.filter(s => !/\//.test(s));
        if(r.typ !== 'flerled' || r.vansterText !== 'Andelen' || L.length !== 4) { b('Andelens rad saknas (' + r.typ + ')'); return; }
        const [ex, del] = k.led[0].split('/').map(Number), v = ex / del;
        if(L[0].form !== 'exakt' || L[0].svar !== k.led[0]) b('ruta 1 ' + L[0].svar + ' ≠ ' + k.led[0]);
        if(L[3].form !== 'procent' || !lika(L[3].svar, talF(k.led[k.led.length - 1]))) b('procent ' + L[3].svar + ' ≠ ' + k.led[k.led.length - 1]);
        if(br.length){ if(L[1].svar !== br[0] || L[1].valfri) b('bråkrutan ' + L[1].svar + (L[1].valfri ? ' (valfri)' : '') + ' ≠ ' + br[0]); }
        else { const q = brak(L[1].svar); if(!L[1].valfri || !q || !lika(q[0] / q[1], v)) b('bråkrutan utan bråk i facit: ' + L[1].svar + ' valfri ' + !!L[1].valfri); }
        if(L[2].form !== 'decimal' || !L[2].valfri || !lika(L[2].svar, v)) b('decimalrutan ' + L[2].svar);
        if(de.length && !lika(talF(de[0]), v)) b('facits decimalform ' + de[0] + ' ≠ ' + v);
        const q1 = brak(L[1].svar); if(q1 && !lika(q1[0] / q1[1], v)) b('bråket ' + L[1].svar + ' har inte andelens värde');
      } else if(k.typ === 'st'){
        if(r.typ !== 'stegrad' || r.kombo || r.hela == null){ b('Delens stegrad saknas (' + r.typ + ')'); return; }
        const egen = { H: r.hela, s: r.steg, d: 100 / r.steg, v: r.hela * r.steg / 100, p: r.procent, f: r.procent / r.steg, A: r.hela * r.procent / 100 };
        const olika = Object.keys(egen).filter(n => !(egen[n] === k[n] || lika(egen[n], k[n])));
        if(olika.length) b('stegraden ' + olika.map(n => n + ' ' + egen[n] + ' ≠ ' + k[n]).join(', '));
      } else {
        const h = (r.helheter || [])[0], K = r.kombo || {};
        if(!h){ b('stegraden saknas'); return; }
        const egen = { H: h.hela, s: h.steg, d: 100 / h.steg, v: h.hela * h.steg / 100, p: h.procent, f: h.procent / h.steg, A: h.hela * h.procent / 100,
                       a: K.a, b: K.b, tecken: K.tecken === '-' ? '−' : K.tecken, ny: K.tecken === '+' ? K.a + K.b : K.a - K.b };
        const olika = Object.keys(egen).filter(n => !(egen[n] === k[n] || (typeof k[n] === 'number' && lika(egen[n], k[n]))));
        if(olika.length) b('stegraden ' + olika.map(n => n + ' ' + egen[n] + ' ≠ ' + k[n]).join(', '));
      }
    });
  }
  const ratt = [].concat.apply([], val.map(r => r.ratt.map(x => /^(Sant|Falskt)$/.test(x) ? x : String(x)[0])));
  if(ratt.join() !== doc.val.slice(0, ratt.length).join()) b('valrutans svar ' + ratt.join(',') + ' ≠ klartextens ' + doc.val.join(','));
}
// Det som står i bladen och testet: paren (från, till), andelarna (del, hela) och delarna (H, p) — räknat ur raderna.
function talIF(rader, ut){
  rader.forEach(r => {
    if(r.typ === 'stegrad' && !(r.helheter || []).length && r.kombo) ut.add('par ' + Math.min(r.kombo.a, r.kombo.b) + ' ' + Math.max(r.kombo.a, r.kombo.b));
    else if(r.typ === 'stegrad') (r.helheter || [r]).forEach(h => ut.add('del ' + h.hela + ' ' + h.procent));
    else if(r.typ === 'flerled' && r.vansterText === 'Andelen') ut.add('andel ' + r.led[0].svar.replace('/', ' '));
  });
}
/* FÖRÄNDRING I K1-FORMATET (Joachim 2026-12-22): bladen och testen är de tre momentens (blad-k4-forandring-moment.js),
   Blad 1–3 A och B och tre Test 1 — dagens alla uppgifter och de nya. */
const BLADTAL = new Set(), FOM = window.BLAD_K4_FO, TESTID_F = ['forandring1', 'nyttvarde1', 'overhundra1'];
if(FOM) FOM.momenten().forEach(D => D.idn().forEach(id => D.blad(id).grupper.forEach(g => talIF(g.rader, BLADTAL))));
if(window.BLAD_K4_D1_TEST) TESTID_F.forEach(id => { const T = window.BLAD_K4_D1_TEST.test(id); if(T) T.grupper.forEach(g => talIF(g.rader, BLADTAL)); });
const F_FORL = [20, 25, 50], F_FORK = [200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200], F_KOMB = [40, 60, 75, 80, 120, 125, 150, 160, 250];
const nmn = (c, u) => u / sgd(c, u);
function klassF(c, u){
  if(F_FORL.includes(u)) return 'förlänga'; if(F_FORK.includes(u)) return 'förkorta'; if(F_KOMB.includes(u)) return 'förkorta och förlänga';
  if(u <= 96 && [2, 4, 5, 10].includes(nmn(c, u))) return 'förenkla';
  return null;
}
function stegOkF(H, p, s){ return STEG_OK.includes(s) && p % s === 0 && Number.isInteger(H * s / 100) && Number.isInteger(H * p / 100); }
function provaF(lov, gr){
  const R = gr.rader, t = gr.rubrik, fel = [], F = (ben, s) => fel.push([ben, s]);
  if(lov === 'F1' || lov === 'F4'){
    const m = /^Från (\d[\d ]*) kr till (\d[\d ]*) kr\. Hur många procent har priset (höjts|sänkts)\?$/.exec(t);
    if(!m) return [['FACIT', 'frågan "' + t + '"']];
    const u = talF(m[1]), n = talF(m[2]), upp = m[3] === 'höjts', c = Math.abs(n - u), p = 100 * c / u;
    if(upp !== (n > u)) F('FACIT', 'höjts/sänkts stämmer inte med ' + u + ' → ' + n);
    if(t !== 'Från ' + tusenD(u) + ' kr till ' + tusenD(n) + ' kr. Hur många procent har priset ' + m[3] + '?') F('FACIT', 'tusentalen i frågan');
    if(!Number.isInteger(p)) F('TALREGEL', 'procenttalet ' + p + ' inte heltal');
    if(!klassF(c, u)) F('TALREGEL', 'u ' + u + ' i ingen klass (c ' + c + ')');
    if(lov === 'F1'){
      if(c < 3) F('TALREGEL', 'förändringen ' + c + ' under 3');
      if(p < 4 || p > (upp ? 99 : 60)) F('TALREGEL', p + ' % utanför 4–' + (upp ? 99 : 60));
      if([25, 50, 75].includes(p)) F('TALREGEL', p + ' % är ett standardbråk');
    } else {
      if(!upp || p < 101 || p > 299 || p === 200) F('TALREGEL', p + ' % utanför 101–299 eller 200');
    }
    const [fr, an] = R;
    if(R.length !== 2 || !fr.kombo || fr.kombo.vanster !== 'Förändringen' || fr.kombo.a !== Math.max(u, n) || fr.kombo.b !== Math.min(u, n)) F('FACIT', 'förändringsraden');
    if(!an || !an.forts || an.led[0].svar !== c + '/' + u || !lika(an.led[3].svar, p)) F('FACIT', 'Andelens rad ' + (an ? an.led.map(l => l.svar).join(' = ') : '–'));
    else { const q = brak(an.led[1].svar), kl = klassF(c, u);
      const vantat = kl === 'förkorta och förlänga' || kl === 'förenkla' ? (c / sgd(c, u)) + '/' + (u / sgd(c, u)) : p + '/100';
      if(!q || an.led[1].svar !== vantat) F('FACIT', 'bråket ' + an.led[1].svar + ', klassens väg ' + vantat); }
    if(BLADTAL.has('par ' + Math.min(u, n) + ' ' + Math.max(u, n))) F('NY', 'paret ' + u + ' → ' + n + ' står i bladen eller testet');
    return fel.concat([['nyckel', u + ' → ' + n]]);
  }
  if(lov === 'F2' || lov === 'F5'){
    const rader = R.filter(r => r.typ === 'stegrad' && (r.helheter || []).length);
    if(rader.length !== (lov === 'F2' ? 1 : 2)) return [['FACIT', rader.length + ' stegrader']];
    let H0 = null, nyckel = [];
    rader.forEach((r, j) => {
      const h = r.helheter[0], K = r.kombo, A = h.hela * h.procent / 100;
      if(!stegOkF(h.hela, h.procent, h.steg)) F('TALREGEL', 'steget ' + h.steg + ' % för ' + h.procent + ' % av ' + h.hela);
      if(h.enhet !== 'kr' || K.a !== h.hela || K.b !== A || !/^[+−-]$/.test(K.tecken)) F('FACIT', 'kombinationsraden ' + K.a + ' ' + K.tecken + ' ' + K.b);
      if(j === 1 && h.hela !== H0) F('FACIT', 'andra förändringen räknas inte på det nya priset (' + h.hela + ' ≠ ' + H0 + ')');
      H0 = K.tecken === '+' ? K.a + K.b : K.a - K.b;
      if(BLADTAL.has('del ' + h.hela + ' ' + h.procent)) F('NY', 'delen ' + h.procent + ' % av ' + h.hela + ' står i bladen eller testet');
      nyckel.push((K.tecken === '+' ? '+' : '−') + h.procent);
    });
    const H = rader[0].helheter[0].hela;
    if(lov === 'F2'){
      const h = rader[0].helheter[0], ord = rader[0].kombo.tecken === '+' ? 'höjs' : 'sänks';
      if(!new RegExp('^En [a-zåäö]+ kostar ' + tusenD(H) + ' kr\\. Priset ' + ord + ' med ' + h.procent + ' %\\. Vad blir det nya priset\\?$').test(t)) F('FACIT', 'frågan "' + t + '"');
      if(H < 200 || H > 1200 || H % 10) F('TALREGEL', 'priset ' + H);
    } else {
      const o = rader.map(r => r.kombo.tecken === '+' ? 'höjs' : 'sänks'), p = rader.map(r => r.helheter[0].procent);
      if(t !== 'En vara kostar ' + tusenD(H) + ' kr. Priset ' + o[0] + ' med ' + p[0] + ' %, och sedan ' + o[1] + ' det nya priset med ' + p[1] + ' %. Vad kostar varan efter a) den första och b) den andra förändringen?') F('FACIT', 'frågan "' + t + '"');
      if(H < 300 || H > 1700 || H % 10) F('TALREGEL', 'priset ' + H);
    }
    return fel.concat([['nyckel', H + ' ' + nyckel.join(' ')]]);   // som generatorns: priset och ±procenten
  }
  if(lov === 'F3'){
    const m = /^Hur många procent (mer )?är (\d[\d ]*) (?:av|än) (\d[\d ]*)\?$/.exec(t);
    if(!m) return [['FACIT', 'frågan "' + t + '"']];
    const mer = !!m[1], a = talF(m[2]), b = talF(m[3]), P = 100 * a / b;
    if(!(a > b) || !Number.isInteger(P) || P < 101 || P > 300 || [150, 200, 300].includes(P)) F('TALREGEL', 'a/b = ' + P + ' %');
    if(!F_FORL.concat(F_FORK).includes(b)) F('TALREGEL', 'b ' + b);
    const an = R[R.length - 1], del = mer ? a - b : a;
    if(mer && (!R[0].kombo || R[0].kombo.vanster !== 'Skillnaden' || R[0].kombo.a !== a || R[0].kombo.b !== b)) F('FACIT', 'skillnadsraden');
    if(R.length !== (mer ? 2 : 1) || an.led[0].svar !== del + '/' + b || an.led[1].svar !== (100 * del / b) + '/100' || !lika(an.led[3].svar, 100 * del / b)) F('FACIT', 'Andelens rad');
    if(BLADTAL.has('par ' + b + ' ' + a) || BLADTAL.has('andel ' + a + ' ' + b)) F('NY', a + ' och ' + b + ' står i bladen eller testet');
    return fel.concat([['nyckel', (mer ? 'mer ' : 'av ') + a + ' / ' + b]]);
  }
  return [['FACIT', 'okänt löv']];
}
/* Klartexten i k1-formatet (doc/innehall/ak8-procent-moment4-forandring-k1.md, 2026-12-22): varje moment har sin
   metodträning (### F1 …), och F6:s uppgifter står i tre delar, en per moment: F6 (Procentuell förändring), F6b (Nytt
   värde), F6c (Mer än 100 %). */
const K1_F = fs.readFileSync(path.join(ROOT, 'doc/innehall/ak8-procent-moment4-forandring-k1.md'), 'utf8').replace(/\r/g, '');
const MOM_F = K1_F.split(/^# Moment \d .*$/m).slice(1);
const KLAR_F = (() => { const ut = {}, F6 = ['F6', 'F6b', 'F6c'];
  MOM_F.forEach((mt, mi) => (mt.split(/^## Metodträning$/m)[1] || '').split(/^### /m).slice(1).forEach(del => {
    const f = del.split('**Facit**')[1]; if(!f) return;
    const id = del.slice(0, 2) === 'F6' ? F6[mi] : del.slice(0, 2);
    ut[id] = klartextFacitF(f.split(/^---|^# |^## /m)[0]); }));
  return ut; })();
if(SABBA === 'bank' && KLAR_F.F1) KLAR_F.F1[0].kedjor[0].c = 14;        // klartexten säger annat än banken — BANKEN ska fälla
if(SABBA === 'regel') MET.REGEL.F1_ALDRIG.length = 0;                     // 25, 50 och 75 % släpps in i F1 — TALREGEL ska fälla
(MET.ORDNING_F || []).forEach(lov => {
  if(BARA && lov !== BARA) return;
  const bank = MET.bank(lov);
  if(bank.uppg.length !== (KLAR_F[lov] || []).length) brot('BANKEN', lov, 0, bank.uppg.length + ' uppgifter, klartexten ' + (KLAR_F[lov] || []).length);
  bank.uppg.forEach((u, i) => {
    const doc = KLAR_F[lov] && KLAR_F[lov][i];
    if(!doc){ brot('BANKEN', lov, i + 1, 'klartexten saknar facit'); return; }
    jamforF(lov, i, u.rader, doc);
  });
  if(!bank.mallar){ console.log('  · ' + lov + ' — bara författade uppgifter (' + bank.uppg.length + '), banken prövad'); return; }
  const k = NT.medTalregel(MET.drillKalla(lov));
  const n = k.instanser.length, nycklar = new Set(bank.mallar.map(m => m.nyckel)), senaste = [];
  let ok = 0;
  for(let i = n; i < n + N; i++){
    const x = k.nasta(i);
    if(!x){ brot('SLUT', lov, i, 'nasta gav inget blad'); continue; }
    const gr = JSON.parse(JSON.stringify(x.blad.grupper[0]));
    if(SABBA === 'facit' && i % 9 === 0){ const r0 = gr.rader[0]; if(r0.kombo) r0.kombo.b += 1; else r0.led[0].svar = '1/3'; }
    let lyckat = true; const b = (ben, t) => { lyckat = false; brot(ben, lov, i, t + '  [' + gr.rubrik + ']'); };
    const res = provaF(lov, gr), nyck = (res.filter(r => r[0] === 'nyckel')[0] || [])[1];
    res.filter(r => r[0] !== 'nyckel').forEach(r => b(r[0], r[1]));
    // Lövet för momentet (k1-formatet, Joachim 2026-12-22): F1 Procentuell förändring, F2 och F5 Nytt värde, F3 och F4 Mer än 100 %.
    const LOV_F = { F2: 'proc-nyttvarde:rakna', F5: 'proc-nyttvarde:rakna', F3: 'proc-overhundra:rakna', F4: 'proc-overhundra:rakna' }[lov] || 'proc-forandring:rakna';
    if(x.blad.grupper[0].logg !== LOV_F || x.blad.grupper[0].loggStore !== 'k4') b('FACIT', 'loggar inte till lövet ' + LOV_F + ' i k4');
    if(nycklar.has(nyck)) b('NY', 'uppgiften är bankens');
    if(senaste.indexOf(nyck) >= 0) b('NY', 'upprepning inom tio');
    senaste.push(nyck); if(senaste.length > 10) senaste.shift();
    if(lyckat) ok++;
  }
  const St = k.statistik;
  St.val.forEach((v2, j) => {
    if(!v2) brot('MALL', lov, j + 1, 'mallen "' + bank.mallar[j].nyckel + '" valdes aldrig');
    RAPPORT.push(lov + ' mall ' + String(j + 1).padStart(2) + ' ' + String(bank.mallar[j].nyckel).padEnd(14) + ' vald ' + String(v2).padStart(4) + ', tomma ' + St.tomma[j]);
  });
  console.log((ok === N ? '✓ ' : '✗ ') + lov + ' — ' + ok + '/' + N + ' nya uppgifter håller (bank ' + n + ', ' + bank.mallar.length + ' mallar)');
});
// BLADEN OCH TESTEN (k1-formatet, Joachim 2026-12-22): varje uppgift i de tre momentens Blad 1–3 A och B och de tre
// Test 1 mot innehållsfilens facit (### Facit Blad n, **Blad nX**; ### Facit Test 1), uppgift för uppgift.
if(!BARA && FOM && window.BLAD_K4_D1_TEST){
  const NAMN_F = ['forandring', 'nyttvarde', 'overhundra'];
  FOM.momenten().forEach((D, mi) => {
    const mt = MOM_F[mi] || '';
    let n = 0;
    ['1A', '1B', '2A', '2B', '3A', '3B'].forEach(id => {
      const fac = (mt.split('\n### Facit Blad ' + id[0] + '\n')[1] || '').split(/^## |^# /m)[0];
      const FT = klartextFacitF((fac.split('**Blad ' + id + '**')[1] || '').split(/^\*\*Blad /m)[0]), bl = D.blad(id), namn = D.MOMENT.titel + ' ' + id;
      bl.grupper.forEach((gr, i) => { n++; if(!FT[i]) brot('BANKEN', namn, i + 1, 'klartexten saknar facit'); else jamforF(namn, i, gr.rader, FT[i]); });
      if(bl.grupper.length !== FT.length) brot('BANKEN', namn, 0, bl.grupper.length + ' uppgifter, klartexten ' + FT.length);
    });
    const T = window.BLAD_K4_D1_TEST.test(NAMN_F[mi] + '1');
    if(!T){ brot('BANKEN', NAMN_F[mi] + '1', 0, 'testet byggs inte'); return; }
    const sek = (mt.split('\n## ' + T.titel + '\n')[1] || '').split(/^## /m)[0];
    const FT = klartextFacitF(sek.split(/^### Facit Test 1$/m)[1] || '');
    T.grupper.forEach((gr, i) => { if(!FT[i]) brot('BANKEN', T.titel, i + 1, 'klartexten saknar facit'); else jamforF(T.titel, i, gr.rader, FT[i]); });
    if(T.grupper.length !== FT.length) brot('BANKEN', T.titel, 0, T.grupper.length + ' uppgifter, klartexten ' + FT.length);
    console.log('  · ' + D.MOMENT.titel + ' — Blad 1–3 A och B (' + n + ' uppgifter) och ' + T.titel + ' (' + T.grupper.length + ') prövade mot klartexten');
  });
}
/* ═══ GRENEN PROCENTENHETER (E1–E6, order Joachim 2026-12-18) ═══════════════════════════════════════════════════
   Svarsraderna: "Skillnaden = a − b = c" och Andelens rad (E1, E2), "Förändringen = a − b = c procentenheter" och
   Andelens rad (E3), Andelens rad med etikett ("A:", "B:") två gånger och "Skillnaden = a − b = c procentenheter" (E5
   1–5), baklänges "a − b = c %" (E5 6–8, kombinationsraden utan vänstertext). BANKEN: bankens rader mot klartextens facit
   (doc/innehall/ak8-procent-moment5-procentenheter.md, avsnittet E1–E6), uppgift för uppgift, och testet "Procentenheter,
   Test 1" mot sin klartext (…-test1.md). E1, E2, E3 och E5: N nya uppgifter per löv — TALREGEL (klartextens, räknad
   här), FACIT (frågan, raderna, leden, bråket i andra rutan efter det helas klass), loggning till lövet Procentenheter
   och jämförelser i k4, NY (inte bankens, ingen upprepning inom tio, och inget par, ingen andel, ingen del och ingen
   baklänges räknad andel som står i bladen 1–6 A och B eller i testet — räknat här ur bladen och testet), MALL. */
function klartextFacitE(t){
  const ren = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return ren.split(/^(?:\d+\. |\*\*\d+\*\* )/m).slice(1).map(blk => {
    const item = [], N = '(\\d+(?:,\\d+)?)';
    const re = new RegExp('100 % = (\\d+)(?: [a-zåäö]+)? \\| (\\d+) % = (\\d+)/(\\d+) = (\\d+)(?: [a-zåäö]+)? \\| (\\d+) % = (\\d+) · (\\d+) = (\\d+)(?: [a-zåäö]+)?(?: \\| (\\d+) ([+−]) (\\d+) = (\\d+))?'
      + '|(?:([A-ZÅÄÖ][a-zåäöA-ZÅÄÖ ]*): )?(Förändringen|Skillnaden) = ' + N + ' − ' + N + ' = ' + N + '( procentenheter)?'
      + '|(?:([A-ZÅÄÖ][a-zåäöA-ZÅÄÖ ]*): )?Andelen = ([^%]*?) ?%'
      + '|^(\\d+) ([+−]) (\\d+) = (\\d+) %', 'g');
    let x;
    while((x = re.exec(blk))){
      if(x[1]) item.push({ typ: 'st', H: +x[1], s: +x[2], p: +x[6], A: +x[9], kombo: x[11] ? { tecken: x[11], a: +x[10], b: +x[12] } : null });
      else if(x[15]) item.push({ typ: 'fr', etk: x[14] || null, ord: x[15], a: talF(x[16]), b: talF(x[17]), c: talF(x[18]), pe: !!x[19] });
      else if(x[21] != null) item.push({ typ: 'andel', etk: x[20] || null, led: x[21].split(' = ').map(s => s.trim()) });
      else item.push({ typ: 'bak', a: +x[22], tecken: x[23], b: +x[24], c: +x[25] });
    }
    const val = [], rv = /(?:^|[a-d]\) )(procentenheter|procent)(?![a-zåäö])|(?:^|[\s)])(Sant|Falskt|[A-D])(?=[.\s]|$)/g, ut = blk.replace(/\([^)]*\)/g, '');
    let v; while((v = rv.exec(ut))) val.push(v[1] || v[2]);
    return { kedjor: item, val: val };
  });
}
function jamforE(namn, i, rader, doc){
  const rr = rader.filter(r => r.typ !== 'valruta'), val = rader.filter(r => r.typ === 'valruta');
  const b = t => brot('BANKEN', namn, i + 1, t);
  if(rr.length || !val.length){
    if(rr.length !== doc.kedjor.length) b(rr.length + ' rader, klartexten ' + doc.kedjor.length);
    rr.forEach((r, j) => {
      const k = doc.kedjor[j]; if(!k) return;
      if(k.typ === 'fr' || k.typ === 'bak'){
        const K = r.kombo || {}, ord = k.typ === 'fr' ? k.ord : '', enh = k.typ === 'bak' ? '%' : k.pe ? 'procentenheter' : undefined;
        const tk = k.typ === 'bak' ? k.tecken : '−', varde = (K.tecken === '+' ? K.a + K.b : K.a - K.b);
        if(r.typ !== 'stegrad' || (r.helheter || []).length || K.vanster !== ord || !lika(K.a, k.a) || !lika(K.b, k.b) || !lika(varde, k.c)
           || (K.tecken === '-' ? '−' : K.tecken) !== tk || K.enhet !== enh || (r.etikett || null) !== (k.etk ? k.etk + ':' : null))
          b('raden "' + (ord ? ord + ' = ' : '') + k.a + ' ' + tk + ' ' + k.b + ' = ' + k.c + (enh ? ' ' + enh : '') + '" ≠ ' + JSON.stringify(K) + ' ' + (r.etikett || ''));
      } else if(k.typ === 'andel'){
        const L = r.led || [], fr = k.led.slice(1, -1), br = fr.filter(s => /^\d+\/\d+$/.test(s)), de = fr.filter(s => !/\//.test(s));
        if(r.typ !== 'flerled' || r.vansterText !== 'Andelen' || L.length !== 4) { b('Andelens rad saknas (' + r.typ + ')'); return; }
        const ex = k.led[0].split('/').map(talF), v = ex[0] / ex[1];
        const par = String(L[0].svar).split('|');
        if(L[0].form !== 'exakt' || par[0] !== k.led[0] || (par[1] && par[1] !== k.led[0].replace(/,/g, '.'))) b('ruta 1 ' + L[0].svar + ' ≠ ' + k.led[0]);
        if((r.etikett || null) !== (k.etk ? k.etk + ':' : null)) b('etiketten ' + r.etikett + ' ≠ ' + k.etk);
        if(L[3].form !== 'procent' || !lika(L[3].svar, talF(k.led[k.led.length - 1]))) b('procent ' + L[3].svar + ' ≠ ' + k.led[k.led.length - 1]);
        if(br.length){ if(L[1].svar !== br[0] || L[1].valfri) b('bråkrutan ' + L[1].svar + (L[1].valfri ? ' (valfri)' : '') + ' ≠ ' + br[0]); }
        else { const q = brak(L[1].svar); if(!L[1].valfri || !q || !lika(q[0] / q[1], v)) b('bråkrutan utan bråk i facit: ' + L[1].svar + ' valfri ' + !!L[1].valfri); }
        if(L[2].form !== 'decimal' || !L[2].valfri || !lika(L[2].svar, v)) b('decimalrutan ' + L[2].svar);
        if(de.length && !lika(talF(de[0]), v)) b('facits decimalform ' + de[0] + ' ≠ ' + v);
      } else {
        const h = (r.helheter || [r])[0], K = r.kombo;
        if(r.typ !== 'stegrad' || !h || h.hela == null){ b('stegraden saknas'); return; }
        if(h.hela !== k.H || h.procent !== k.p || h.steg !== k.s || !lika(h.hela * h.procent / 100, k.A)) b('stegraden ' + [h.hela, h.procent, h.steg].join(' ') + ' ≠ ' + [k.H, k.p, k.s].join(' '));
        if(!!K !== !!k.kombo || (K && (K.a !== k.kombo.a || K.b !== k.kombo.b || K.tecken !== k.kombo.tecken))) b('kombinationsraden ' + JSON.stringify(K) + ' ≠ ' + JSON.stringify(k.kombo));
      }
    });
  }
  const ratt = [].concat.apply([], val.map(r => r.ratt.map(x => /^(Sant|Falskt|procent|procentenheter)$/.test(x) ? x : String(x)[0])));
  if(ratt.join() !== doc.val.slice(0, ratt.length).join()) b('valrutans svar ' + ratt.join(',') + ' ≠ klartextens ' + doc.val.join(','));
}
// Det som står i bladen och testet: par, andelar (del, hela), delar (H, p) och baklänges räknade andelar.
function talIE(rader, ut){
  rader.forEach(r => {
    const K = r.kombo;
    if(r.typ === 'stegrad' && !(r.helheter || []).length && K && K.vanster === '') ut.add('bak ' + (K.tecken === '+' ? K.a + K.b : K.a - K.b) + ' ' + (K.tecken === '-' ? '−' : K.tecken) + ' ' + K.b);
    else if(r.typ === 'stegrad' && !(r.helheter || []).length && K) ut.add('par ' + Math.min(K.a, K.b) + ' ' + Math.max(K.a, K.b));
    else if(r.typ === 'stegrad') (r.helheter || [r]).forEach(h => ut.add('del ' + h.hela + ' ' + h.procent));
    else if(r.typ === 'flerled' && r.vansterText === 'Andelen') ut.add('andel ' + String(r.led[0].svar).split('|').pop().replace('/', ' '));
  });
}
/* PROCENTENHETER I K1-FORMATET (Joachim 2026-12-21): bladen och testen är de tre momentens (blad-k4-procentenheter-moment.js),
   Blad 1–3 A och B och tre Test 1 — dagens alla uppgifter och de nya. */
const BLADTAL_E = new Set(), PE = window.BLAD_K4_PE, TESTID_E = ['jamfor1', 'procentenheter1', 'jamforandelar1'];
if(PE) PE.momenten().forEach(D => D.idn().forEach(id => D.blad(id).grupper.forEach(g => talIE(g.rader, BLADTAL_E))));
if(window.BLAD_K4_D1_TEST) TESTID_E.forEach(id => { const T = window.BLAD_K4_D1_TEST.test(id); if(T) T.grupper.forEach(g => talIE(g.rader, BLADTAL_E)); });
const E_FORL = [20, 25, 50], E_FORK = [200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200], E_KOMB = [40, 60, 75, 80, 120, 125, 150, 160, 250];
// Bråket i andra rutan efter det helas klass (räknat här): helt tal — ingen (valfri); förlänga, förkorta — hundradelarna;
// förkorta och förlänga, förenkla — enklaste formen.
function mellanVantat(c, h){
  if(c % h === 0) return null;
  if(E_FORL.includes(h) || E_FORK.includes(h)) return (100 * c / h) + '/100';
  const g = sgd(c, h); return (c / g) + '/' + (h / g);
}
function andelOkE(an, c, h, F){
  const p = 100 * c / h, m = mellanVantat(c, h);
  if(!an || an.typ !== 'flerled' || an.led[0].svar !== c + '/' + h || !lika(an.led[3].svar, p)) { F('FACIT', 'Andelens rad ' + (an && an.led ? an.led.map(l => l.svar).join(' = ') : '–') + ', väntat ' + c + '/' + h); return; }
  if(m ? an.led[1].svar !== m || an.led[1].valfri : !an.led[1].valfri) F('FACIT', 'bråket ' + an.led[1].svar + ', klassens väg ' + m);
}
function frOkE(r, ord, a, b, pe, F){
  const K = r && r.kombo;
  if(!K || r.typ !== 'stegrad' || (r.helheter || []).length || K.vanster !== ord || K.a !== a || K.b !== b || !/^[−-]$/.test(K.tecken) || K.enhet !== (pe ? 'procentenheter' : undefined))
    F('FACIT', ord + 'raden ' + JSON.stringify(K) + ', väntat ' + a + ' − ' + b + (pe ? ' procentenheter' : ''));
}
const MALLTEXT_E = {};   // lövets frågor med talen bortplockade (bankens): en ny fråga ska ha en av dem
const utanTal = t => t.replace(/\d[\d ]*\d|\d/g, '#');
const talI = t => (t.match(/\d[\d ]*\d|\d/g) || []).map(talF);
function provaE(lov, gr){
  const R = gr.rader, t = gr.rubrik, fel = [], F = (ben, s) => fel.push([ben, s]);
  const tal = talI(t);
  if(tal.some(x => t.indexOf(tusenD(x)) < 0)) F('FACIT', 'tusentalen i frågan');
  if(lov === 'E1'){
    const mi = MALLTEXT_E.E1.indexOf(utanTal(t));
    if(mi < 0) return [['FACIT', 'frågan "' + t + '"']];
    const [a, b] = mi < 6 ? tal : [tal[1], tal[0]], mer = mi % 2 === 0, c = Math.abs(a - b), p = 100 * c / b;
    if(mer !== (a > b)) F('FACIT', 'mer/mindre stämmer inte med ' + a + ' och ' + b);
    if(!Number.isInteger(p) || p < 4 || p > (mer ? 99 : 60) || [25, 50, 75].includes(p)) F('TALREGEL', 'andelen ' + p + ' %');
    if(!E_FORL.concat(E_FORK, E_KOMB).includes(b)) F('TALREGEL', 'b ' + b + ' i ingen dragen klass');
    if(R.length !== 2) return fel.concat([['FACIT', R.length + ' rader']]);
    frOkE(R[0], 'Skillnaden', Math.max(a, b), Math.min(a, b), false, F); andelOkE(R[1], c, b, F);
    if(!R[1].forts) F('FACIT', 'Andelens rad har egen bokstav');
    if(BLADTAL_E.has('par ' + Math.min(a, b) + ' ' + Math.max(a, b)) || BLADTAL_E.has('andel ' + c + ' ' + b)) F('NY', a + ' och ' + b + ' står i bladen eller testet');
    return fel.concat([['nyckel', a + ' / ' + b]]);
  }
  if(lov === 'E2'){
    if(MALLTEXT_E.E2.indexOf(utanTal(t)) < 0) return [['FACIT', 'frågan "' + t + '"']];
    const [s, l] = tal, g = sgd(s, l), f = (s / g) + ':' + (l / g), c = s - l;
    if(!['5:4', '2:1', '5:2'].includes(f)) F('TALREGEL', 'förhållandet ' + f);
    if(R.length !== 4) return fel.concat([['FACIT', R.length + ' rader']]);
    frOkE(R[0], 'Skillnaden', s, l, false, F); andelOkE(R[1], c, l, F); frOkE(R[2], 'Skillnaden', s, l, false, F); andelOkE(R[3], c, s, F);
    if(!R[0].fraga || !R[2].fraga || R[0].fraga === R[2].fraga) F('FACIT', 'frågorna a) och b)');
    if(BLADTAL_E.has('par ' + l + ' ' + s) || BLADTAL_E.has('andel ' + c + ' ' + l) || BLADTAL_E.has('andel ' + c + ' ' + s)) F('NY', s + ' och ' + l + ' står i bladen eller testet');
    return fel.concat([['nyckel', s + ' / ' + l]]);
  }
  if(lov === 'E3'){
    const m = /^Andelen ändrades från (\d+) % till (\d+) %\. Hur många procentenheter och hur många procent ändrades den\?$/.exec(t);
    if(!m) return [['FACIT', 'frågan "' + t + '"']];
    const u = +m[1], n = +m[2], c = Math.abs(n - u), p = 100 * c / u, upp = n > u;
    if(u < 4 || u > 96 || n < 4 || n > 96 || c < 2 || c > 25) F('TALREGEL', u + ' → ' + n);
    if(!Number.isInteger(p) || p > (upp ? 100 : 60) || p === 50) F('TALREGEL', 'förändringen ' + p + ' %');
    if(!E_FORL.includes(u) && ![40, 60, 75, 80].includes(u) && ![4, 5, 10].includes(u / sgd(c, u))) F('TALREGEL', c + '/' + u + ' i ingen klass');
    if(R.length !== 2) return fel.concat([['FACIT', R.length + ' rader']]);
    frOkE(R[0], 'Förändringen', Math.max(u, n), Math.min(u, n), true, F); andelOkE(R[1], c, u, F);
    if(BLADTAL_E.has('par ' + Math.min(u, n) + ' ' + Math.max(u, n)) || BLADTAL_E.has('andel ' + c + ' ' + u)) F('NY', u + ' → ' + n + ' står i bladen eller testet');
    return fel.concat([['nyckel', u + ' → ' + n]]);
  }
  if(lov === 'E5'){
    const mb = /^Andelen (ökade|minskade) med (\d+) procentenheter till (\d+) %\. Hur stor var andelen före\?$/.exec(t);
    if(mb){
      const upp = mb[1] === 'ökade', c = +mb[2], n = +mb[3], u = upp ? n - c : n + c, K = (R[0] || {}).kombo || {};
      if(c < 2 || c > 15 || u < 4 || u > 96 || n < 4 || n > 96) F('TALREGEL', u + ' → ' + n + ' (' + c + ')');
      if(R.length !== 1 || K.vanster !== '' || K.a !== n || K.b !== c || (K.tecken === '+') === upp || K.enhet !== '%') F('FACIT', 'baklänges ' + JSON.stringify(K));
      if(BLADTAL_E.has('bak ' + u + ' ' + (upp ? '−' : '+') + ' ' + c)) F('NY', 'baklänges ' + n + ' ∓ ' + c + ' står i bladen eller testet');
      return fel.concat([['nyckel', 'bak ' + n + (upp ? ' −' : ' +') + c]]);
    }
    const m = /^I grupp A är (\d[\d ]*) av (\d[\d ]*) med, i grupp B (\d[\d ]*) av (\d[\d ]*)\. Hur många procentenheter större är andelen i grupp A\?$/.exec(t);
    if(!m) return [['FACIT', 'frågan "' + t + '"']];
    const [x1, N1, x2, N2] = [m[1], m[2], m[3], m[4]].map(talF), p1 = 100 * x1 / N1, p2 = 100 * x2 / N2;
    if(!E_FORK.includes(N1) || !E_FORK.includes(N2)) F('TALREGEL', 'N ' + N1 + ', ' + N2);
    if(!Number.isInteger(p1) || !Number.isInteger(p2) || p1 - p2 < 3 || p1 - p2 > 20) F('TALREGEL', 'andelarna ' + p1 + ' och ' + p2);
    if(R.length !== 3) return fel.concat([['FACIT', R.length + ' rader']]);
    andelOkE(R[0], x1, N1, F); andelOkE(R[1], x2, N2, F); frOkE(R[2], 'Skillnaden', p1, p2, true, F);
    if(R[0].etikett !== 'A:' || R[1].etikett !== 'B:') F('FACIT', 'etiketterna ' + R[0].etikett + ' ' + R[1].etikett);
    if(BLADTAL_E.has('andel ' + x1 + ' ' + N1) || BLADTAL_E.has('andel ' + x2 + ' ' + N2) || BLADTAL_E.has('par ' + p2 + ' ' + p1)) F('NY', 'andelarna står i bladen eller testet');
    return fel.concat([['nyckel', x1 + '/' + N1 + ' ' + x2 + '/' + N2]]);
  }
  return [['FACIT', 'okänt löv']];
}
const KLAR_E = (() => { const t = fs.readFileSync(path.join(ROOT, 'doc/innehall/ak8-procent-moment5-procentenheter.md'), 'utf8').split(/^# Procent – metodträning/m)[1] || '', ut = {};
  t.split(/^## /m).slice(1).forEach(del => { const f = del.split('**Facit**')[1]; if(f) ut[del.slice(0, 2)] = klartextFacitE(f.split(/^---|^# /m)[0]); }); return ut; })();
if(SABBA === 'bank' && KLAR_E.E1) KLAR_E.E1[0].kedjor[0].c = 14;        // klartexten säger annat än banken — BANKEN ska fälla
if(SABBA === 'regel') MET.REGEL.E1_ALDRIG.length = 0;                     // 25, 50 och 75 % släpps in i E1 — TALREGEL ska fälla
(MET.ORDNING_E || []).forEach(lov => {
  if(BARA && lov !== BARA) return;
  const bank = MET.bank(lov);
  if(bank.uppg.length !== (KLAR_E[lov] || []).length) brot('BANKEN', lov, 0, bank.uppg.length + ' uppgifter, klartexten ' + (KLAR_E[lov] || []).length);
  bank.uppg.forEach((u, i) => {
    const doc = KLAR_E[lov] && KLAR_E[lov][i];
    if(!doc){ brot('BANKEN', lov, i + 1, 'klartexten saknar facit'); return; }
    jamforE(lov, i, u.rader, doc);
  });
  if(!bank.mallar){ console.log('  · ' + lov + ' — bara författade uppgifter (' + bank.uppg.length + '), banken prövad'); return; }
  MALLTEXT_E[lov] = bank.uppg.map(u => utanTal(u.rubrik));
  // Bankens egna uppgifter håller talregeln (utom NY: de är bankens).
  bank.uppg.forEach((u, i) => provaE(lov, JSON.parse(JSON.stringify(u))).filter(r => r[0] === 'TALREGEL' || r[0] === 'FACIT').forEach(r => brot('BANKREGEL', lov, i + 1, r[1] + '  [' + u.rubrik + ']')));
  const k = NT.medTalregel(MET.drillKalla(lov));
  const n = k.instanser.length, nycklar = new Set(bank.mallar.map(m => m.nyckel)), senaste = [];
  let ok = 0;
  for(let i = n; i < n + N; i++){
    const x = k.nasta(i);
    if(!x){ brot('SLUT', lov, i, 'nasta gav inget blad'); continue; }
    const gr = JSON.parse(JSON.stringify(x.blad.grupper[0]));
    if(SABBA === 'facit' && i % 9 === 0){ const r0 = gr.rader[0]; if(r0.kombo) r0.kombo.b += 1; else r0.led[0].svar = '1/3'; }
    let lyckat = true; const b = (ben, t) => { lyckat = false; brot(ben, lov, i, t + '  [' + gr.rubrik + ']'); };
    const res = provaE(lov, gr), nyck = (res.filter(r => r[0] === 'nyckel')[0] || [])[1];
    res.filter(r => r[0] !== 'nyckel').forEach(r => b(r[0], r[1]));
    // Lövet för momentet (k1-formatet, Joachim 2026-12-21): E1–E2 Jämför med procent, E3–E5 Procentenheter, E6 Jämföra andelar.
    const LOV_E = { E1: 'proc-jamfor:rakna', E2: 'proc-jamfor:rakna', E6: 'proc-jamforandelar:rakna' }[lov] || 'proc-procentenheter:rakna';
    if(x.blad.grupper[0].logg !== LOV_E || x.blad.grupper[0].loggStore !== 'k4') b('FACIT', 'loggar inte till lövet ' + LOV_E + ' i k4');
    if(nycklar.has(nyck)) b('NY', 'uppgiften är bankens');
    if(senaste.indexOf(nyck) >= 0) b('NY', 'upprepning inom tio');
    senaste.push(nyck); if(senaste.length > 10) senaste.shift();
    if(lyckat) ok++;
  }
  const St = k.statistik;
  St.val.forEach((v2, j) => {
    if(!v2) brot('MALL', lov, j + 1, 'mallen "' + bank.mallar[j].nyckel + '" valdes aldrig');
    RAPPORT.push(lov + ' mall ' + String(j + 1).padStart(2) + ' ' + String(bank.mallar[j].nyckel).padEnd(14) + ' vald ' + String(v2).padStart(4) + ', tomma ' + St.tomma[j]);
  });
  console.log((ok === N ? '✓ ' : '✗ ') + lov + ' — ' + ok + '/' + N + ' nya uppgifter håller (bank ' + n + ', ' + bank.mallar.length + ' mallar)');
});
// TESTEN: de tre momentens Test 1 mot klartexten (doc/innehall/ak8-procent-moment5-procentenheter-k1.md, "### Facit Test 1"
// under "## <Momentet>, Test 1").
if(!BARA && window.BLAD_K4_D1_TEST){
  const K1 = fs.readFileSync(path.join(ROOT, 'doc/innehall/ak8-procent-moment5-procentenheter-k1.md'), 'utf8').replace(/\r/g, '');
  [['jamfor1', 'Jämför med procent'], ['procentenheter1', 'Procentenheter'], ['jamforandelar1', 'Jämföra andelar']].forEach(([id, namn]) => {
    const sek = (K1.split('\n## ' + namn + ', Test 1\n')[1] || '').split(/^## /m)[0];
    const FT = klartextFacitE(sek.split(/^### Facit Test 1$/m)[1] || ''), T = window.BLAD_K4_D1_TEST.test(id);
    if(!T) { brot('BANKEN', id, 0, 'testet byggs inte'); return; }
    T.grupper.forEach((gr, i) => { if(!FT[i]) brot('BANKEN', id, i + 1, 'klartexten saknar facit'); else jamforE(id, i, gr.rader, FT[i]); });
    if(T.grupper.length !== FT.length) brot('BANKEN', id, 0, T.grupper.length + ' uppgifter, klartexten ' + FT.length);
    console.log('  · ' + T.titel + ' — ' + T.grupper.length + ' uppgifter prövade mot klartexten');
  });
}
/* ═══ ANDELEN I K1-FORMATET (order Joachim 2026-12-22) ═══════════════════════════════════════════════════════════
   Varje uppgift i de sex momentens Blad 1–3 A och B och sex Test 1 (blad-k4-andelen-moment.js) mot innehållsfilens facit
   (doc/innehall/ak7-procent-andelen-k1.md: ### Facit Blad n, **Blad nX**; ### Facit Test 1), uppgift för uppgift: varje
   Andelens rad "delen/det hela = mellanled … = p %" står i uppgiftens facit, miniräknarraden "delen/det hela ≈ d = p %"
   med uppgiftens decimaler, och valrutans rätta bokstav (eller Sant/Falskt) är facits, i ordning. Varje grupp loggar på
   sitt moments löv i k4. --sabba bank fäller blocket (en kedja i facit ändras). */
const BANKEN_AN = window.BLAD_K4_AN;
if(!BARA && BANKEN_AN){
  const decK = (v, d) => Number(v).toFixed(d).replace('.', ',');
  const posterA = t => { const ut = {}; t.split(/^\*\*(\d+)\*\*/m).forEach((x, i, a) => { if(i % 2) ut[x] = a[i + 1].replace(/\s+/g, ' '); }); return ut; };
  const bokstaver = t => { const ut = [], re = /(?:^ ?|Svar: |[a-f]\) |\) )([A-D]|Sant|Falskt)(?=[ .(]|$)/g; let x; while((x = re.exec(t))) ut.push(x[1]); return ut; };
  let antal = 0;
  function provaAn(namn, grupper, fac, lov){
    grupper.forEach((gr, i) => {
      antal++;
      let f = fac[String(i + 1)]; if(f == null){ brot('BANKEN', namn, i + 1, 'klartexten saknar facit'); return; }
      if(SABBA === 'bank' && i === 0) f = f.replace(/(\d+)\/(\d+) = /, '$1/$2 = 7/7 = ');
      if(gr.logg !== lov || gr.loggStore !== 'k4') brot('FACIT', namn, i + 1, 'loggar inte till lövet ' + lov + ' i k4');
      const bok = bokstaver(f); let vi = 0;
      gr.rader.forEach(r => {
        if(r.typ === 'flerled' && r.led.length === 4){
          const k = r.led[0].svar + ' = ' + r.led[1].svar + ' ';
          if(!f.includes(k) || !new RegExp('[ =]' + decT(r.led[3].svar) + ' %').test(f)) brot('BANKEN', namn, i + 1, '"' + r.led[0].svar + ' = ' + r.led[1].svar + ' = ' + r.led[3].svar + ' %" står inte i facit');
        } else if(r.typ === 'flerled'){
          const k = r.led[0].svar + ' ≈ ' + decK(r.led[1].svar, r.led[1].decimaler) + ' = ' + decK(r.led[2].svar, r.led[2].decimaler) + ' %';
          if(!f.includes(k)) brot('BANKEN', namn, i + 1, '"' + k + '" står inte i facit');
        } else if(r.typ === 'valruta'){
          const ratt = String(r.ratt[0]), b0 = /^(Sant|Falskt)/.exec(ratt) ? ratt.split(' ')[0] : ratt[0];
          // Facit med bara bokstaven sist ("… A") eller i parentesen ("C (…)"): bokstäverna i ordning.
          const fb = bok[vi++] || (bok.length ? bok[bok.length - 1] : null);
          if(fb !== b0) brot('BANKEN', namn, i + 1, 'rätt alternativ "' + ratt + '", facit ' + fb);
        }
      });
    });
  }
  BANKEN_AN.momenten().forEach((D, mi) => {
    const mt = MOM_A[mi] || '', lov = D.MOMENT.nod;
    ['1', '2', '3'].forEach(n => {
      const fac = (mt.split('\n### Facit Blad ' + n + '\n')[1] || '').split(/^## |^# /m)[0];
      ['A', 'B'].forEach(v => {
        const id = n + v, FT = posterA((fac.split('**Blad ' + id + '**')[1] || '').split(/^\*\*Blad /m)[0]), bl = D.blad(id);
        if(bl.grupper.length !== Object.keys(FT).length) brot('BANKEN', D.MOMENT.titel + ' ' + id, 0, bl.grupper.length + ' uppgifter, klartexten ' + Object.keys(FT).length);
        provaAn(D.MOMENT.titel + ' ' + id, bl.grupper, FT, lov);
      });
    });
    const T = BANKEN_AN.TESTER[mi], TB = window.BLAD_K4_D1_TEST ? window.BLAD_K4_D1_TEST.test(T.id) : null;
    if(!TB){ brot('BANKEN', T.id, 0, 'testet byggs inte (blad-k4-d1-test.js)'); return; }
    const sek = (mt.split('\n## ' + T.titel + '\n')[1] || '').split(/^## /m)[0], FT = posterA(sek.split(/^### Facit Test 1$/m)[1] || '');
    if(TB.grupper.length !== Object.keys(FT).length) brot('BANKEN', T.titel, 0, TB.grupper.length + ' uppgifter, klartexten ' + Object.keys(FT).length);
    provaAn(T.titel, TB.grupper, FT, lov);
  });
  console.log('  · Andelen i k1-formatet — sex moment, Blad 1–3 A och B och sex Test 1 (' + antal + ' uppgifter) prövade mot klartexten');
}
/* ═══ DELEN OCH DET HELA I K1-FORMATET (order Joachim 2026-12-22) ═══════════════════════════════════════════════
   Varje uppgift i de sex momentens Blad 1–3 A och B och sex Test 1 (blad-k4-delen-moment.js, blad-k4-hela-moment.js)
   mot innehållsfilens facit (doc/innehall/ak7-procent-delen-k1.md, ak7-procent-hela-k1.md), uppgift för uppgift: lika
   många uppgifter som facit; varje rads svar står i uppgiftens facit — stegraden p % av det hela, den spegelvända
   stegraden det hela (och Resten), bråkraden, tvåstegets helheter och kombination, miniräknarraden avrundad till
   uppgiftens decimaler; valrutans rätta bokstav (eller Sant/Falskt) är facits, i ordning. Varje grupp loggar på sitt
   moments löv i k4. --sabba bank fäller blocket (ett svar i facit ändras). */
[['Delen', window.BLAD_K4_DE, 'doc/innehall/ak7-procent-delen-k1.md'], ['Det hela', window.BLAD_K4_HE, 'doc/innehall/ak7-procent-hela-k1.md']].forEach(([NAMN, X, FIL]) => {
  if(BARA || !X) return;
  const MOM = fs.readFileSync(path.join(ROOT, FIL), 'utf8').replace(/\r/g, '').split(/^# Moment \d .*$/m).slice(1);
  // Radbrytningen blir " ¶ ": miniräknarbladens facit har bokstaven eller Sant/Falskt på en egen rad ("… kr ¶ A (<)").
  const poster = t => { const ut = {}; t.split(/^\*\*(\d+)\*\*/m).forEach((x, i, a) => { if(i % 2) ut[x] = a[i + 1].trim().replace(/[ \t]*\n\s*/g, ' ¶ ').replace(/[ \t]+/g, ' ').replace(/(\d) (?=\d{3}\b)/g, '$1'); }); return ut; };
  const bokstaver = t => { const ut = [], re = /(?:^ ?|Svar: |[a-f]\) |\) |\. |¶ )([A-D]|[<=>]|Sant|Falskt)(?=[ .(]|$)/g; let x; while((x = re.exec(t))) ut.push(x[1]); return ut; };
  const tal = v => decT(Math.round(v * 1e6) / 1e6);
  const har = (f, v) => new RegExp('(^|[^\\d,])' + tal(v).replace(/[.]/g, '\\.') + '(?![\\d]|,\\d)').test(f);
  const svarAv = r => {   // svaren raden ska ge, ett per led som syns i facit
    if(r.mr) return r.mr.map(m => { const v = r.spegel ? 100 * m.del / m.procent : m.hela * m.procent / 100; return m.decimaler != null ? +v.toFixed(m.decimaler) : v; })
      .concat(r.kombo && r.kombo.decimaler != null ? [+(r.kombo.tecken === '+' ? r.kombo.a + r.kombo.b : r.kombo.a - r.kombo.b).toFixed(r.kombo.decimaler)] : []);
    if(r.helheter) return r.helheter.map(h => h.del != null ? 100 * h.del / h.procent : h.hela * h.procent / 100)
      .concat([r.kombo.tecken === '+' ? r.kombo.a + r.kombo.b : r.kombo.a - r.kombo.b]);
    if(r.spegel){ const s = 100 * r.del / r.procent; return r.rest ? [s, s - r.del] : [s]; }
    if(r.typ === 'stegrad' || r.typ === 'brakrad') return [r.hela * r.procent / 100];
    return [];
  };
  let antal = 0;
  function prova(namn, grupper, fac, lov){
    grupper.forEach((gr, i) => {
      antal++;
      let f = fac[String(i + 1)]; if(f == null){ brot('BANKEN', namn, i + 1, 'klartexten saknar facit'); return; }
      if(SABBA === 'bank' && i === 0) f = f.replace(/\d+/g, '9999');
      if(gr.logg !== lov || gr.loggStore !== 'k4') brot('FACIT', namn, i + 1, 'loggar inte till lövet ' + lov + ' i k4');
      const bok = bokstaver(f); let vi = 0;
      gr.rader.forEach(r => {
        if(r.typ === 'valruta'){
          const ratt = String(r.ratt[0]), b0 = /^(Sant|Falskt)/.test(ratt) ? ratt.split(' ')[0] : /^[<=>]$/.test(ratt) ? ratt : ratt.replace(/^([A-D])\..*$/, '$1').replace(/^([A-D]) .*$/, '$1');
          const fb = bok[vi++] || (bok.length ? bok[bok.length - 1] : null);
          if(fb !== b0) brot('BANKEN', namn, i + 1, 'rätt alternativ "' + ratt + '", facit ' + fb);
          return;
        }
        svarAv(r).forEach(v => { if(!har(f, v)) brot('BANKEN', namn, i + 1, 'svaret ' + tal(v) + ' står inte i facit'); });
      });
    });
  }
  X.momenten().forEach((D, mi) => {
    const mt = MOM[mi] || '', lov = D.MOMENT.nod;
    ['1', '2', '3'].forEach(n => {
      const fac = (mt.split('\n### Facit Blad ' + n + '\n')[1] || '').split(/^## |^# /m)[0];
      ['A', 'B'].forEach(v => {
        const id = n + v, FT = poster((fac.split('**Blad ' + id + '**')[1] || '').split(/^\*\*Blad /m)[0]), bl = D.blad(id);
        if(bl.grupper.length !== Object.keys(FT).length) brot('BANKEN', D.MOMENT.titel + ' ' + id, 0, bl.grupper.length + ' uppgifter, klartexten ' + Object.keys(FT).length);
        prova(NAMN + ' ' + D.MOMENT.titel + ' ' + id, bl.grupper, FT, lov);
      });
    });
    const T = X.TESTER[mi], TB = window.BLAD_K4_D1_TEST ? window.BLAD_K4_D1_TEST.test(T.id) : null;
    if(!TB){ brot('BANKEN', T.id, 0, 'testet byggs inte (blad-k4-d1-test.js)'); return; }
    const sek = (mt.split('\n## ' + T.titel + '\n')[1] || '').split(/^## /m)[0], FT = poster(sek.split(/^### Facit Test 1$/m)[1] || '');
    if(TB.grupper.length !== Object.keys(FT).length) brot('BANKEN', NAMN + ' ' + T.titel, 0, TB.grupper.length + ' uppgifter, klartexten ' + Object.keys(FT).length);
    prova(NAMN + ' ' + T.titel, TB.grupper, FT, lov);
  });
  console.log('  · ' + NAMN + ' i k1-formatet — sex moment, Blad 1–3 A och B och sex Test 1 (' + antal + ' uppgifter) prövade mot klartexten');
});
/* ═══ GRUNDER I K1-FORMATET (order Joachim 2026-12-22) ════════════════════════════════════════════════════════════
   Varje uppgift i de sex momentens Blad 1–3 A och B och sex Test 1 (blad-k4-grunder-moment.js) mot innehållsfilens facit
   (doc/innehall/ak7-procent-grunder-k1.md): lika många uppgifter som filen; varje ruta (bråk, enklaste form,
   hundradelar, decimalform, procentform, "▢ %"), varje para ihop och varje valruta (Sant/Falskt och bokstaven, i
   ordning) står i bladets facit; rubriker, frågor, intron och alternativ står ordagrant i bladets avsnitt. Varje grupp
   loggar på sitt moments löv i k4, och metodträningens banker (B1–B7) loggar på löven enligt METOD_LOV. --sabba bank
   fäller blocket (ett svar i facit ändras). */
(() => {
  const X = window.BLAD_K4_GR;
  if(BARA || !X) return;
  const k1 = fs.readFileSync(path.join(ROOT, 'doc/innehall/ak7-procent-grunder-k1.md'), 'utf8').replace(/\r/g, '');
  const delar = k1.split(/^# Moment \d+ /m).slice(1);
  const sektion = (txt, rubrik) => { const i = txt.indexOf('\n## ' + rubrik + '\n'); if(i < 0) return null; const j = txt.indexOf('\n## ', i + 5); const s = txt.slice(i, j < 0 ? undefined : j); return /Test 1/.test(rubrik) ? s : s.split('### Facit')[0]; };
  const facitAv = (txt, n, v) => { const i = txt.indexOf('### Facit Blad ' + n); if(i < 0) return ''; const j = txt.indexOf('\n## ', i); const s = txt.slice(i, j < 0 ? undefined : j);
    const a = s.indexOf('**Blad ' + n + v + '**'), b = v === 'A' ? s.indexOf('**Blad ' + n + 'B**') : -1; return a < 0 ? '' : s.slice(a, b < 0 ? undefined : b); };
  const kom = s => String(s).replace('.', ',');
  const svar = r => {
    const ut = [], cell = c => c.form === 'decimal' ? kom(c.svar) : c.form === 'procent' ? c.svar + ' %' : String(c.svar);
    if(r.typ === 'flerled') r.led.forEach(l => { if(l.text == null) ut.push(cell(l)); });
    else if(r.typ === 'tabell') r.matris.forEach(rr => rr.forEach(c => { if(c && typeof c === 'object') ut.push(cell(c)); }));
    else if(r.typ === 'paraihop') r.par.forEach(pp => ut.push(pp.fraga[0] + ' ' + pp.ratt));
    else if(r.typ === 'text' || r.typ === 'bild') ut.push(r.svar + ' %');
    return ut;
  };
  let antal = 0, rutor = 0;
  function prova(namn, grupper, fac, lov, sek){
    if(SABBA === 'bank') fac = fac.replace(/\d+/g, '9999');
    const f = fac.replace(/\s+/g, ' '), sekN = (sek || '').replace(/\s+/g, ' ');
    const sf = [], val = [];
    grupper.forEach((gr, i) => {
      antal++;
      if(gr.logg !== lov || gr.loggStore !== 'k4') brot('FACIT', namn, i + 1, 'loggar inte till lövet ' + lov + ' i k4');
      const tx = [gr.rubrik];
      gr.rader.forEach(r => {
        if(r.fraga) tx.push(r.fraga); if(r.etikett) tx.push(r.etikett);
        if(r.typ === 'valruta'){
          if(r.alt.join() === 'Sant,Falskt') sf.push(r.ratt[0]); else { val.push(String(r.ratt[0]).slice(0, 1)); if(r.alt.join() !== '1,2,3,4,5') r.alt.forEach(x => tx.push(x)); }
          return;
        }
        svar(r).forEach(s => {
          rutor++;
          const ok = /^[A-E] \d$/.test(s) ? f.includes(s) : new RegExp('(^|[^0-9,/])' + s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + '(?![0-9,/])').test(f);
          if(!ok) brot('BANKEN', namn, i + 1, 'svaret "' + s + '" står inte i facit');
        });
      });
      tx.forEach(s => { if(s && sek && !sekN.includes(s)) brot('BANKEN', namn, i + 1, 'texten "' + s + '" står inte i filen'); });
    });
    const ff = f.match(/\b(Sant|Falskt)\b/g) || [];
    if(sf.join() !== ff.join()) brot('BANKEN', namn, 0, 'sant/falskt ' + sf.join() + ', facit ' + ff.join());
    const fb = (f.replace(/\([^)]*\)/g, ' ').replace(/\b[A-E] \d\b/g, ' ').replace(/\*\*[^*]*\*\*/g, ' ').match(/(?:^|\s)([A-C])(?=\s|$)/g) || []).map(s => s.trim());
    if(val.join() !== fb.join()) brot('BANKEN', namn, 0, 'flerval ' + val.join() + ', facit ' + fb.join());
  }
  X.momenten().forEach((D, mi) => {
    const txt = delar[mi] || '', lov = D.MOMENT.nod;
    if(!txt.startsWith(D.MOMENT.titel)) brot('BANKEN', D.MOMENT.titel, 0, 'momentet heter något annat i filen');
    if((txt.match(/Löv: `([^`]+)`/) || [])[1] !== lov) brot('FACIT', D.MOMENT.titel, 0, 'lövet ' + lov + ' är inte filens');
    ['1', '2', '3'].forEach(n => ['A', 'B'].forEach(v => {
      const id = n + v, bl = D.blad(id), sek = sektion(txt, 'Blad ' + id) || '';
      const nU = (sek.match(/^\*\*\d+\*\*/mg) || []).length;
      if(bl.grupper.length !== nU) brot('BANKEN', D.MOMENT.titel + ' ' + id, 0, bl.grupper.length + ' uppgifter, klartexten ' + nU);
      prova('Grunder ' + D.MOMENT.titel + ' ' + id, bl.grupper, facitAv(txt, n, v), lov, sek + (bl.intro ? '' : ''));
      if(bl.intro && !sek.replace(/\s+/g, ' ').includes(bl.intro)) brot('BANKEN', D.MOMENT.titel + ' ' + id, 0, 'introt står inte i filen');
    }));
    const T = X.TESTER[mi], TB = window.BLAD_K4_D1_TEST ? window.BLAD_K4_D1_TEST.test(T.id) : null;
    if(!TB){ brot('BANKEN', T.id, 0, 'testet byggs inte (blad-k4-d1-test.js)'); return; }
    const tsek = sektion(txt, T.titel) || '', tdel = tsek.split('### Facit Test 1');
    const nT = (tdel[0].match(/^\*\*\d+\*\*/mg) || []).length;
    if(TB.grupper.length !== nT) brot('BANKEN', 'Grunder ' + T.titel, 0, TB.grupper.length + ' uppgifter, klartexten ' + nT);
    prova('Grunder ' + T.titel, TB.grupper, tdel[1] || '', lov, tdel[0]);
    // Metodträningen: momentets banker loggar på momentets löv.
    (X.METOD_LOV[Object.keys(X.METOD_LOV)[mi]] || []).forEach(b => { const bk = MET.bank(b); if(!bk || bk.nod !== lov) brot('FACIT', 'bank ' + b, 0, 'loggar på ' + (bk && bk.nod) + ', inte ' + lov); });
  });
  console.log('  · Grunder i k1-formatet — sex moment, Blad 1–3 A och B och sex Test 1 (' + antal + ' uppgifter, ' + rutor + ' svar) prövade mot klartexten; B1–B7 på momentens löv');
})();
if(args.includes('--mallar')){ console.log('\n  MALLARNA (valda, tomma val = mallen gav inget nytt och nästa mall togs):'); RAPPORT.forEach(t => console.log('      ' + t)); }
Object.keys(brott).forEach(ben => { console.log('\n  ✗ ' + ben + ' (' + brott[ben].length + ')'); brott[ben].slice(0, 4).forEach(t => console.log('      ' + t)); });
console.log('\n' + (fel ? '✗ SPEC-FUZZ PROCENT RÖD (' + fel + ')' : '✓ SPEC-FUZZ PROCENT GRÖN'));
process.exit(fel ? 1 : 0);
