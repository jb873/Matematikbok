/* spec-fuzz-k3-d4.js — EKVATIONER D4 I K1-FORMATET mot innehållsfilen och ekvationsrättaren (order Joachim 2026-12-26).

   BENEN (node, ingen webbläsare):
     ORDAGRANT   momentfilen (js/motor/blad/blad-k3-d4-moment.js) mot doc/innehall/k3-d4-ekvationer-k1.md: varje moment, blad
                 (A och B) och test; varje uppgifts rubrik, varje deluppgift (ekvationen och facit), lästalets text, ekvation
                 och svar, och pröva-raden (frågan, Ja eller Nej, facit) — tecken för tecken.
     FACIT       varje facit-kedja rättas av ekvationsrättaren (ekv-rattare.js, domKedja, läget utskriven) med bladets regler:
                 löst, inga fel. Sjuans eget radkrav (utan bladets radkrav) mäts också: uppgifterna där facit har färre
                 rader än det kravet listas (radkravet ur facit, bladets regel).
     FEL LED     för varje uppgift: en första rad med operationen i bara ena ledet (VL − 1 = HL) fälls.
     PARENTES    uppgifterna med parentesrad: facit utan raden utan parentes är inte löst (beskedet 'parentesrad'); med
                 raden, också med termerna i annan ordning, löst.
   --sabba text|regel   motprov: en facit-rad i momentfilen ändrad, eller parentesradens regel avslagen. Båda ska fälla.
   Kör: node verktyg/spec-fuzz-k3-d4.js [--sabba text|regel]. Exit 1 vid brott. Ingen fil ändras, ingen nätväg. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SABBA = (i => i >= 0 ? process.argv[i + 1] : null)(process.argv.indexOf('--sabba'));
const ER = require(path.join(ROOT, 'js/motor/ekvationer-balans/ekv-rattare.js'));
const EP = require(path.join(ROOT, 'js/motor/ekvationer-balans/ekv-parser.js'));
require(path.join(ROOT, 'js/motor/blad/blad-k3-d4-moment.js'));
const B = global.BLAD_K3_D4;
let brott = 0;
const fel = s => { brott++; console.log('  ✗ ' + s); };

/* ── INNEHÅLLSFILEN ── */
function lasInnehall(fil){
  const md = fs.readFileSync(fil, 'utf8').split(/\r?\n/);
  const M = []; let mo = null, sec = null, upp = null, facit = false, fblad = null, fupp = null, m;
  for(const raw of md){
    const l = raw.trimEnd();
    if((m = /^# Moment (\d) (.+)$/.exec(l))){ mo = { nr: +m[1], titel: m[2], blad: {}, facit: {} }; M.push(mo); sec = null; facit = false; continue; }
    if(!mo) continue;
    if(/^---/.test(l)){ mo = null; continue; }
    if((m = /^## Blad (\d[AB])$/.exec(l))){ sec = mo.blad[m[1]] = { uppg: [] }; facit = false; continue; }
    if((m = /^## (.+), Test 1$/.exec(l))){ sec = mo.blad.T = { uppg: [], titel: m[1] }; facit = false; continue; }
    if(/^## Metodträning/.test(l)){ sec = null; facit = false; continue; }
    if((m = /^### Facit (Blad \d|Test 1)$/.exec(l))){ facit = true; fblad = m[1] === 'Test 1' ? 'T' : null; continue; }
    if(facit){
      if((m = /^\*\*Blad (\d[AB])\*\*$/.exec(l))){ fblad = m[1]; continue; }
      if((m = /^\*\*(\d)\.\*\*\s*(.*)$/.exec(l))){ fupp = +m[1]; (mo.facit[fblad] = mo.facit[fblad] || {})[fupp] = {}; if(m[2]) mo.facit[fblad][fupp]._ = m[2]; continue; }
      if((m = /^- ([a-f])\) (.+)$/.exec(l))) mo.facit[fblad][fupp][m[1]] = m[2];
      continue;
    }
    if(!sec) continue;
    if((m = /^\*\*(\d)\.\*\* (.+)$/.exec(l))){ upp = { text: m[1] && m[2], del: [] }; sec.uppg.push(upp); continue; }
    if((m = /^- ([a-f])\) (.+)$/.exec(l))) upp.del.push(m[2]);
  }
  return M;
}
const utanRef = s => s.replace(/\s*\[[^\]]*\]\s*$/, '').trim();
const INN = lasInnehall(path.join(ROOT, 'doc/innehall/k3-d4-ekvationer-k1.md'));

// MOTPROV text: en facit-rad i momentfilen ändrad (i en kopia av bladet).
const blad = (D, id) => { const b = D.blad(id); if(SABBA === 'text' && D.MOMENT.nivaId === 'ekv-bal' && id === '1A') b.grupper[0].uppgifter[0].facit = b.grupper[0].uppgifter[0].facit.replace('x = 7', 'x = 8'); return b; };

/* ── ORDAGRANT ── */
console.log('ORDAGRANT — momentfilen mot doc/innehall/k3-d4-ekvationer-k1.md');
let antal = 0, prova = 0, lastal = 0;
const ALLA = [];
B.momenten().forEach((D, mi) => {
  const mo = INN[mi];
  if(!mo || mo.titel !== D.MOMENT.titel){ fel('moment ' + (mi + 1) + ': titeln ' + D.MOMENT.titel + ' / ' + (mo && mo.titel)); return; }
  const idn = D.idn().concat(['T']);
  if(JSON.stringify(Object.keys(mo.blad).sort()) !== JSON.stringify(idn.slice().sort())) fel(D.MOMENT.titel + ': bladen ' + D.idn().join(',') + ' / ' + Object.keys(mo.blad).join(','));
  idn.forEach(id => {
    const bl = id === 'T' ? B.test(B.TESTER[mi].id) : blad(D, id), I = mo.blad[id], F = mo.facit[id], namn = D.MOMENT.titel + ' ' + (id === 'T' ? 'Test 1' : 'Blad ' + id);
    if(!bl || !I){ fel(namn + ': saknas'); return; }
    ALLA.push({ namn, bl });
    if(id === 'T' && bl.titel !== I.titel + ', Test 1') fel(namn + ': testets titel ' + bl.titel);
    if(bl.grupper.length !== I.uppg.length){ fel(namn + ': ' + bl.grupper.length + ' uppgifter, filen ' + I.uppg.length); return; }
    bl.grupper.forEach((g, gi) => {
      const iu = I.uppg[gi], f = F[gi + 1], var_ = namn + ' uppg ' + (gi + 1);
      if(g.lastal){
        lastal++; antal++;
        const fm = /^Ekvation: (.+?)\. ([A-ZÅÄÖ].*)$/.exec(f._ || '');
        if(g.rubrik !== utanRef(iu.text)) fel(var_ + ': lästalets text skiljer sig');
        if(!fm || g.uppgifter[0].facit !== fm[1] || g.svar !== fm[2]) fel(var_ + ': lästalets facit eller svar skiljer sig');
        if(fm && iu.text.indexOf('Ekvationen ' + g.uppgifter[0].uppg + ' beskriver') < 0) fel(var_ + ': ekvationen ' + g.uppgifter[0].uppg + ' står inte tryckt i texten');
        return;
      }
      if(g.rubrik !== iu.text) fel(var_ + ': rubriken "' + g.rubrik + '" / "' + iu.text + '"');
      const del = g.prova || g.uppgifter;
      if(del.length !== iu.del.length){ fel(var_ + ': ' + del.length + ' deluppgifter, filen ' + iu.del.length); return; }
      del.forEach((d, di) => {
        const b = String.fromCharCode(97 + di), rad = utanRef(iu.del[di]);
        antal++;
        if(g.prova){
          prova++;
          if(d.fraga + '   Ja / Nej' !== rad) fel(var_ + b + ': frågan "' + d.fraga + '" / "' + rad + '"');
          if(d.facit !== f[b]) fel(var_ + b + ': facit skiljer sig');
          if(!new RegExp(' ' + d.ratt + '\\.$').test(f[b])) fel(var_ + b + ': rätt val ' + d.ratt);
        } else {
          if(d.uppg !== rad) fel(var_ + b + ': uppgiften "' + d.uppg + '" / "' + rad + '"');
          if(d.facit !== f[b]) fel(var_ + b + ': facit "' + d.facit + '" / "' + f[b] + '"');
          const pr = /parentesraden: (.+)\]$/.exec(iu.del[di]);
          if((pr ? pr[1] : null) !== d.parentesrad) fel(var_ + b + ': parentesraden ' + d.parentesrad + ' / ' + (pr && pr[1]));
        }
      });
    });
  });
});
console.log('  ' + (brott ? '✗' : '✓') + ' ' + antal + ' deluppgifter (' + prova + ' pröva, ' + lastal + ' lästal) i ' + ALLA.length + ' blad och test');

/* ── FACIT, FEL LED, PARENTES ── */
const tp = s => String(s).replace(/\[([^\[\]|]*)\|([^\[\]|]*)\]/g, '($1)/($2)').trim();
function dom(u, regler, rader){
  const d0 = u.uppg.split(' = ');
  return ER.domKedja({ vl: tp(d0[0]), hl: tp(d0[1]), variabel: u.variabel },
    rader.map(r => { const d = r.split(' = '); return { vl: tp(d[0]), hl: tp(d[1]), hlRa: d[1] }; }), { lage: 'utskriven', regler: regler });
}
const regel = r => { if(SABBA !== 'regel') return r; const k = Object.assign({}, r); delete k.parentesrad; return k; };
let fb = 0, kedjor = 0, lagre = [], fl = 0, pp = 0;
ALLA.forEach(({ namn, bl }) => bl.grupper.forEach(g => g.uppgifter.forEach(u => {
  kedjor++;
  const rader = B.facitRader(u.facit).slice(1), R = regel(bl.data.regler);
  const d = dom(u, R, rader);
  if(!d.klar || d.status.indexOf('fel') >= 0){ fb++; fel('FACIT ' + namn + ' ' + u.id + ' ' + u.uppg + ': inte löst (' + (d.besked || 'fel rad') + ')'); }
  const sju = dom(u, {}, rader);
  if(!sju.klar && sju.besked === 'forFa') lagre.push(u.id + ' (' + B.facitAntal(u.facit) + ' rader, sjuans krav ' + sju.krav + ')');
  // FEL LED: operationen i bara vänsterledet
  const d0 = u.uppg.split(' = '), felRad = d0[0] + ' − 1 = ' + d0[1];
  const f1 = dom(u, R, [felRad].concat(rader));
  if(f1.klar || f1.status[0] !== 'fel'){ fl++; fel('FEL LED ' + u.id + ': "' + felRad + '" fälls inte'); }
  if(u.parentesrad){
    pp++;
    const utan = dom(u, R, rader.filter(r => r !== u.parentesrad));
    if(utan.klar || utan.besked !== 'parentesrad') fel('PARENTES ' + u.id + ': facit utan "' + u.parentesrad + '" godtas (' + utan.besked + ')');
    const om = u.parentesrad.split(' = '), t = om[0].split(' − '), omkastad = [t[0], t[2], t[1]].join(' − ') + ' = ' + om[1];
    const med = dom(u, R, [omkastad].concat(rader.filter(r => r !== u.parentesrad)));
    if(!med.klar) fel('PARENTES ' + u.id + ': med raden "' + omkastad + '" inte löst (' + med.besked + ')');
  }
})));
console.log('FACIT     ' + (fb ? '✗' : '✓') + ' ' + kedjor + ' kedjor rättade med bladets regler, ' + fb + ' inte lösta');
console.log('RADKRAV   radkravet ur facit sänker sjuans krav i ' + lagre.length + ' uppgifter: ' + lagre.join(', '));
console.log('FEL LED   ' + (fl ? '✗' : '✓') + ' ' + kedjor + ' kedjor med operationen i bara ena ledet, ' + fl + ' godtagna');
console.log('PARENTES  ' + (pp === 2 ? '✓' : '✗') + ' ' + pp + ' uppgifter med parentesrad (väntat 2: Moment 3 Blad 3A och 3B uppg 1b)');
if(pp !== 2) fel('PARENTES: ' + pp + ' uppgifter med parentesrad, väntat 2');
// Kontroll att parsern är den som laddats (ingen tyst attrapp).
if(!EP.parseEkvation('2x', '6', { variabel: 'x' })) fel('parsern svarar inte');
if(SABBA) console.log('\nMOTPROV --sabba ' + SABBA + ': ska vara röd');
console.log(brott ? '\nRÖD · ' + brott + ' brott' : '\nGRÖN');
process.exit(brott ? 1 : 0);
