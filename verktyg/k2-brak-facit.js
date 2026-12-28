/* k2-brak-facit.js — BRÅKRUTORNAS FACIT UR INNEHÅLLSFILEN (Joachim 2026-12-27, svar efter 249687e, punkt 2: "loggnings-grinden
   lär sig fylla i bråkrutorna i k2 d5–d7 ur innehållsfilens facit (doc/innehall/k2-d5..d7-*-k1.md), inte ur sidan").

   Bråkrutorna (.brak5-cell: heltal, täljare och nämnare, i en .brak-svar per svarsenhet) bär inget facit i rutan. Grinden
   läser därför facit ur innehållsfilen, oberoende av sidan: skiljer sig sidans facit från filens loggar raden fel, och
   grinden blir röd.

   facit() → { '<adress>': { '<uppgift>': { '<bokstav>': ['<svar för enhet 1>', …] } } }, en post per uppgiftssida i
   k2 d5–d7 (moment och blad, eller test). Bokstaven är '' för en uppgift utan deluppgifter (lästalen).

   SVAREN PER RAD: frågeraden (med ____ eller ☐) och facitraden delas i likhetsled (=). Ledet med rutor paras med
   facitets led på samma plats, och tal för tal inom ledet; frågans sista led paras med facitets sista led (facit kan ha
   fler led, t.ex. 4/10 = 2/5, där frågan bara frågar efter svaret). En lucka (☐) utan ____ får facitets "(☐ = x)", annars
   facitets sista led. Enheter och noter i facit ("km", "  (kontroll: …)") läses inte.

   MOMENTEN: sidans moment- och test-id ↔ innehållsfilens "# Moment n" står i SIDOR nedan (samma ordning som filen).
   node verktyg/k2-brak-facit.js skriver ut tabellen (kontroll). */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');

const SIDOR = [
  { dir: 'ak7/k2/d5-addsub-brak', fil: 'doc/innehall/k2-d5-addsub-brak-k1.md',
    moment: { 'as-add': 1, 'as-heltal': 2, 'as-sub': 3 }, test: { add1: 1, heltal1: 2, sub1: 3 } },
  { dir: 'ak7/k2/d6-multiplikation-brak', fil: 'doc/innehall/k2-d6-mult-brak-k1.md',
    moment: { 'mb-mult': 1 }, test: { mult1: 1 } },
  { dir: 'ak7/k2/d7-division-brak', fil: 'doc/innehall/k2-d7-div-brak-k1.md',
    moment: { 'db-bh': 1, 'db-hb': 2, 'db-bb': 3 }, test: { bh1: 1, hb1: 2, bb1: 3 } }
];

// Talen i ett led: blandad form, bråk, decimaltal, heltal, och rutorna (____ och ☐) som egna tecken.
function tokens(s){
  const ut = [], re = /____|☐|(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|\d+(?:,\d+)?/g; let m;
  while((m = re.exec(s))) ut.push(m[0].replace(/\s+/g, ' '));
  return ut;
}
const led = s => s.split('=').map(x => x.trim());
// Noterna i slutet av en rad: "  (kontroll: …)", "  (☐ = 4)", "  (problem-rad: …)" — två mellanslag före parentesen.
const utanNot = s => s.replace(/\s{2,}\(.*\)\s*$/, '').trim();
// Rubriken i hakparentes före talen ("[Heltal och bråk – svara i blandad form] 4 + 1/5 = ____").
const utanRubrik = s => s.replace(/^\[[^\]]*\]\s*/, '');

/* svar(fraga, facit) → ['<svar>', …] (ett per ruta i frågan, i ordning) eller null om raderna inte går att para. */
function svar(fraga, facit){
  const lucka = /\(☐\s*=\s*([^)]+)\)/.exec(facit);
  const Q = led(utanRubrik(utanNot(fraga))), F = led(utanNot(facit));
  const antal = (fraga.match(/____/g) || []).length;
  if(!antal){
    if(fraga.indexOf('☐') < 0) return null;
    if(lucka) return [lucka[1].trim()];
    const t = tokens(F[F.length - 1]); return t.length === 1 ? t : null;
  }
  if(F.length < Q.length) return null;
  let mixSist = -1;
  for(let i = 0; i < Q.length - 1; i++){ const q = tokens(Q[i]); if(!(q.length === 1 && q[0] === '____')) mixSist = i; }
  const ut = [];
  for(let i = 0; i < Q.length; i++){
    const q = tokens(Q[i]); if(q.indexOf('____') < 0) continue;
    // Led med text eller tal ("4 · ____") paras i ordning. Leden som bara är en ruta efter det sista sådana paras från
    // höger: har facit fler led än frågan är de extra ett oförkortat mellansteg som inte är en ruta
    // ("4 · 7/6 = 28/6 = 14/3 = 4 2/3" mot "4 · ____ = ____ = ____": rutorna är 7/6, 14/3 och 4 2/3).
    const sista = i === Q.length - 1, fi = sista ? F.length - 1 : (i > mixSist ? F.length - (Q.length - i) : i), f = tokens(F[fi]);
    if(!sista){ if(q.length !== f.length) return null; q.forEach((x, k) => { if(x === '____') ut.push(f[k]); }); continue; }
    // Sista ledet paras från höger: frågans text före rutan ("… ska bli 1 1/4?   ____") har ingen motsvarighet i facit.
    const del = [];
    for(let k = q.length - 1, j = f.length - 1; k >= 0 && q.slice(0, k + 1).indexOf('____') >= 0; k--, j--){
      if(j < 0) return null; if(q[k] === '____') del.unshift(f[j]); }
    ut.push(...del);
  }
  return ut.length === antal ? ut : null;
}

// Uppgifterna i ett avsnitt: { '<nr>': { '<bokstav>': '<rad>' } }; utan deluppgifter: bokstav '' och raden med ____
// (frågan) eller texten efter numret (facit).
function uppgifter(text, arFacit){
  const ut = {}; let nr = null;
  text.split(/\r?\n/).forEach(rad => {
    const h = /^\*\*(\d+)\.?\*\*\s*(.*)$/.exec(rad);
    if(h){ nr = h[1]; ut[nr] = {}; if(arFacit && /\d/.test(h[2]) && /=/.test(h[2])) ut[nr][''] = h[2]; else if(!arFacit && /____|☐/.test(h[2])) ut[nr][''] = h[2]; return; }
    if(nr == null) return;
    const d = /^- ([a-z])\)\s*(.*)$/.exec(rad);
    if(d){ delete ut[nr]['']; ut[nr][d[1]] = d[2]; return; }
    if(!arFacit && !Object.keys(ut[nr]).length && /____/.test(rad)) ut[nr][''] = rad.trim();
  });
  return ut;
}

// Avsnitten i ett moment: frågorna (## Blad 1A, ## …, Test 1) och facit (### Facit Blad 1 → **Blad 1A**, ### Facit Test 1).
function moment(text){
  const fragor = {}, facit = {};
  const delar = text.split(/^(?=#{2,3} )/m);
  delar.forEach(d => {
    const rub = d.split(/\r?\n/)[0];
    let m;
    if((m = /^## Blad (\d[AB])\s*$/.exec(rub))) fragor[m[1]] = uppgifter(d, false);
    else if(/^## .*Test 1\s*$/.test(rub)) fragor.test = uppgifter(d, false);
    else if(/^### Facit Test 1/.test(rub)) facit.test = uppgifter(d, true);
    else if(/^### Facit Blad \d/.test(rub)){
      d.split(/^(?=\*\*Blad \d[AB]\*\*)/m).forEach(b => { const k = /^\*\*Blad (\d[AB])\*\*/.exec(b); if(k) facit[k[1]] = uppgifter(b, true); });
    }
  });
  return { fragor, facit };
}

/* facit() — se huvudet. fel: rader som inte gick att para ({ adress, uppgift, bokstav }), så att grinden kan visa dem. */
function facit(){
  const ut = {}, fel = [];
  SIDOR.forEach(s => {
    const text = fs.readFileSync(path.join(ROOT, s.fil), 'utf8');
    const mom = {};
    text.split(/^(?=# Moment \d+)/m).forEach(d => { const m = /^# Moment (\d+)/.exec(d); if(m) mom[m[1]] = moment(d); });
    const post = (adress, M, nyckel) => {
      const F = M && M.fragor[nyckel], A = M && M.facit[nyckel];
      if(!F || !A){ fel.push({ adress, uppgift: '-', bokstav: '-', varfor: 'avsnittet saknas i ' + s.fil }); return; }
      const sida = ut[adress] = {};
      Object.keys(F).forEach(nr => { sida[nr] = {};
        Object.keys(F[nr]).forEach(b => {
          const f = A[nr] && A[nr][b];
          const v = f == null ? null : svar(F[nr][b], f);
          if(v) sida[nr][b] = v;
          else if(/____|☐/.test(F[nr][b])) fel.push({ adress, uppgift: nr, bokstav: b, varfor: f == null ? 'facit saknas' : 'frågan och facit går inte att para' });
        }); });
    };
    Object.keys(s.moment).forEach(id => Object.keys(mom[s.moment[id]] ? mom[s.moment[id]].fragor : {}).filter(k => k !== 'test')
      .forEach(bl => post(s.dir + '/uppgift.html?moment=' + id + '&blad=' + bl, mom[s.moment[id]], bl)));
    Object.keys(s.test).forEach(id => post(s.dir + '/uppgift.html?test=' + id, mom[s.test[id]], 'test'));
  });
  return { facit: ut, fel };
}

module.exports = { facit, svar, SIDOR };

if(require.main === module){
  const { facit: F, fel } = facit();
  Object.keys(F).forEach(a => { console.log(a);
    Object.keys(F[a]).forEach(nr => Object.keys(F[a][nr]).forEach(b => console.log('  ' + nr + (b ? ' ' + b + ')' : '') + '  ' + F[a][nr][b].join(' | ')))); });
  fel.forEach(f => console.log('✗ ' + f.adress + ' uppg ' + f.uppgift + (f.bokstav ? ' ' + f.bokstav + ')' : '') + ': ' + f.varfor));
  console.log(Object.keys(F).length + ' adresser, ' + fel.length + ' rader utan facit');
}
