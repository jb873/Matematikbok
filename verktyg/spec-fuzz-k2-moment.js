/* spec-fuzz-k2-moment.js — BRÅK D1 OCH D2 I K1-FORMATET (order Joachim 2026-12-23, "Bygg om Bråk d1 och d2 i
   k1-formatet"): momentfilernas svar mot innehållsfilernas facit, tolkade oberoende av filerna.
     d1  js/motor/blad/blad-k2-d1-moment.js  mot doc/innehall/k2-d1-andel-och-antal-k1.md (fem moment, 197 deluppgifter)
     d2  js/motor/blad/blad-k2-d2-moment.js  mot doc/innehall/k2-d2-byta-form-k1.md (tre moment, 167 rutor)
   Varje blad (1A–3B) och varje Test 1: svaren i ordning (bråk, blandad form, decimaltal, luckor, rutnätets antal, de
   tre sätten, valrutans rätta alternativ) mot facit-avsnitten; gruppernas löv och store ('k2'); bladlistan; de gamla
   adresserna och spärrens översättning (d2, med ett falskt localStorage). Figurernas SVG får inte vara tom.
   --sabba d1 | d2  byter ett svar i innehållsfilens facit (i minnet) → grinden ska fälla.
   KÖR:  node verktyg/spec-fuzz-k2-moment.js [--sabba d1|d2]     Ingen nätväg, ingen fil ändras. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SABBA = (i => i >= 0 ? process.argv[i + 1] : null)(process.argv.indexOf('--sabba'));
function las(fil, vem){
  let t = fs.readFileSync(path.join(ROOT, fil), 'utf8');
  if(SABBA === vem){
    // första facitsvaret efter "### Facit Blad 1" i Moment 1 byts mot ett annat tal (d1: "1/4"; d2: svaret efter
    // likhetstecknet, "7/2 = 3 1/2" → "7/2 = 99/100")
    const i = t.indexOf('### Facit Blad 1'), re = vem === 'd2' ? /= (\d+ \d+\/\d+|\d+\/\d+)/ : /\d+\/\d+/;
    const mm = re.exec(t.slice(i)), m = mm[1] || mm[0], j = i + mm.index + mm[0].indexOf(m);
    console.log('  [SABBA ' + vem + ': ' + m + ' → 99/100 i facit]');
    t = t.slice(0, j) + '99/100' + t.slice(j + m.length);
  }
  return t;
}
global.window = global;

function d1(){
  require(path.join(ROOT, 'js/motor/figur/svg-andel.js'));
  require(path.join(ROOT, 'js/motor/blad/blad-k2-d1-moment.js'));
  const AA = global.BLAD_K2_AA;
  let fel = 0; const F = m => { fel++; console.log('  ✗ ' + m); };
  if(!AA) { console.log('✗ BLAD_K2_AA saknas'); return 1; }

  // ── facit ur md ──
  const md = las('doc/innehall/k2-d1-andel-och-antal-k1.md', 'd1');
  const momentDelar = md.split(/^# Moment (\d) .*$/m);   // ['', '1', text, '2', text …]
  const FACIT = {};   // FACIT[momentNr][bladId] = [tokens]
  function tokens(rad){
    let s = rad.replace(/^\*\*\d+\*\*\s*/, '');
    const m = /lika med (\d+)/.exec(s);
    if(m) return ['tre:' + m[1]];
    s = s.replace(/\b[A-C] = /g, ' ').replace(/(^|\s)[a-f]\) /g, ' ').replace(/\b(grön|blå|röd)\b/g, ' ');
    const re = /\b(7A|7B)\b|(\d+ \d+\/\d+)|(\d+\/\d+)|(\d+)(?: rut(?:a|or))?|\b(sant|falskt|Hugo|Hanna|Ella|Omar|Sara|Ali|A|B)\b/g;
    const ut = []; let t;
    while((t = re.exec(s))){
      if(t[1]) ut.push(t[1]); else if(t[2]) ut.push(t[2]); else if(t[3]) ut.push(t[3]); else if(t[4]) ut.push(t[4]);
      else ut.push(t[5] === 'sant' ? 'Sant' : t[5] === 'falskt' ? 'Falskt' : t[5]);
    }
    return ut;
  }
  for(let i = 1; i < momentDelar.length; i += 2){
    const nr = momentDelar[i], txt = momentDelar[i + 1].split(/^## 4 Flyttat/m)[0];
    FACIT[nr] = {};
    txt.split(/^### Facit /m).slice(1).forEach(function(blk){
      const rubrik = blk.split('\n')[0].trim();
      const kropp = blk.split(/^## /m)[0];
      if(/^Test 1/.test(rubrik)){
        FACIT[nr].test = [].concat.apply([], kropp.split('\n').filter(l => /^\*\*\d+\*\*/.test(l)).map(tokens));
        return;
      }
      kropp.split(/^\*\*Blad (\d[AB])\*\*/m).forEach(function(del, j, arr){
        if(j % 2 === 1) FACIT[nr][del] = [].concat.apply([], arr[j + 1].split('\n').filter(l => /^\*\*\d+\*\*/.test(l)).map(tokens));
      });
    });
  }

  // ── svaren ur momentfilen, i ordning ──
  function svaren(blad){
    const ut = []; let n = 0;
    blad.grupper.forEach(function(gr){
      gr.rader.forEach(function(r){
        if(r.typ === 'svgfigur'){ if(!/<svg/.test(r.svg)) F('svgfigur utan svg'); return; }
        if(r.svg !== undefined && !/<svg[\s\S]+<\/svg>/.test(r.svg)) F('tom figur');
        if(r.typ === 'flerled') r.led.forEach(l => ut.push(String(l.svar)));
        else if(r.typ === 'text') ut.push(String(r.svar));
        else if(r.typ === 'lucka') r.svar.forEach(s => ut.push(String(s)));
        else if(r.typ === 'rutnat') ut.push(String(r.antal));
        else if(r.typ === 'treSatt') ut.push('tre:' + r.varde);
        else if(r.typ === 'valruta'){ if(r.alt.indexOf(r.ratt[0]) < 0) F('valruta: rätt saknas bland alternativen'); ut.push(r.ratt[0]); }
        else F('okänd radtyp ' + r.typ);
        if(!r.forts && r.typ !== 'svgfigur') n++;
      });
    });
    return { svar: ut, delar: n };
  }
  function jamfor(namn, data, facit){
    if(!facit){ F(namn + ': facit saknas i md'); return; }
    if(data.length !== facit.length) F(namn + ': ' + data.length + ' svar mot ' + facit.length + ' i facit (' + data.join(' ') + ' | ' + facit.join(' ') + ')');
    else data.forEach((d, i) => { if(d !== facit[i]) F(namn + ' svar ' + (i + 1) + ': ' + d + ' ≠ facit ' + facit[i]); });
  }
  const MOM = AA.momenten(), LOV = ['andel-figur:rakna', 'andel-tallinje:begrepp', 'andel-antal:rakna', 'andel-hela:resonera', 'andel-kontra:resonera'];
  const tot = { A: 0, B: 0, T: 0 };
  MOM.forEach(function(M, i){
    const nr = String(i + 1), rad = [];
    if(M.idn().join() !== '1A,1B,2A,2B,3A,3B') F(M.MOMENT.titel + ': bladen ' + M.idn());
    if(M.MOMENT.nod !== LOV[i]) F(M.MOMENT.titel + ': nod');
    ['1A','1B','2A','2B','3A','3B'].forEach(function(id){
      const b = M.blad(id);
      b.grupper.forEach(gr => { if(gr.logg !== LOV[i] || gr.loggStore !== 'k2') F(id + ' löv'); });
      const s = svaren(b); jamfor(M.MOMENT.titel + ' ' + id, s.svar, FACIT[nr][id]);
      rad.push(id + ' ' + s.delar + ' delupg/' + s.svar.length + ' rutor'); tot[id[1]] += s.delar;
    });
    const t = AA.test(AA.TESTER[i].id);
    t.grupper.forEach(gr => { if(gr.logg !== LOV[i] || gr.loggStore !== 'k2') F('test löv'); });
    const st = svaren(t); jamfor(t.titel, st.svar, FACIT[nr].test); tot.T += st.delar;
    console.log(M.MOMENT.titel + ' (' + M.MOMENT.nivaId + '): ' + rad.join(', ') + '; ' + t.titel + ' ' + st.delar + ' delupg/' + st.svar.length + ' rutor');
  });
  const ga = AA.gammalAdress('uppgift:1:3');
  if(!ga || ga.moment !== 'aa-figur' || ga.blad !== '1A') F('gammalAdress');
  if(AA.gammalAdress('uppgift:2') !== null) F('gammalAdress uppgift:2 ska vara null');
  console.log('Deluppgifter: A ' + tot.A + ', B ' + tot.B + ', test ' + tot.T + ' = ' + (tot.A + tot.B + tot.T));
  console.log(fel ? '✗ ' + fel + ' brott' : '✓ 0 brott');
  return fel;
}

function d2(){
  const store = {};
  global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } };
  store['brak2_naddNiva2_blandad'] = '1'; store['k2d2_naddNiva3_bf-tid'] = '0';
  require(path.join(ROOT, 'js/motor/blad/blad-k2-d2-moment.js'));
  const BF = global.BLAD_K2_BF;
  let fel = 0; const F = m => { fel++; console.log('  ✗ ' + m); };
  // oversattSparren
  if(store['k2d2_naddNiva3_bf-blandad'] !== '1') F('spärren: blandad inte översatt');
  if('k2d2_naddNiva3_bf-decimal' in store) F('spärren: decimal satt utan gammal nyckel');
  if(store['brak2_naddNiva2_blandad'] !== '1') F('spärren: gammal nyckel ändrad');
  store['brak2_naddNiva2_btform'] = '1'; BF.oversattSparren();
  if(store['k2d2_naddNiva3_bf-decimal'] !== '1') F('spärren: decimal inte översatt');
  if(store['k2d2_naddNiva3_bf-tid'] !== '0') F('spärren: tid ändrad');
  // gamla adresser
  const ga = JSON.stringify([BF.gammalAdress('uppgift:1'), BF.gammalAdress('uppgift:2:3'), BF.gammalAdress('uppgift:3'), BF.gammalAdress('film:1'), BF.gammalAdress('')]);
  if(ga !== JSON.stringify([{moment:'bf-decimal',blad:'3A'},{moment:'bf-blandad',blad:'1A'},{sida:'rakna-former.html'},null,null])) F('gamla adresser: ' + ga);
  // facit ur innehållsfilen
  const T = las('doc/innehall/k2-d2-byta-form-k1.md', 'd2');
  const ENH = /\s+(minuter|timmar|dl|km|kg|liter)$/;
  function svarAv(rad){
    let m = /\(☐ = ([^)]+)\)/.exec(rad); if(m) return [m[1].trim()];
    rad = rad.replace(/^- [a-z]\)\s*/, '').replace(/^\*\*\d+\.\*\*\s*Svar:\s*/, '').trim();
    const delar = rad.split(/\s+[=≈]\s+/);
    return (delar.length > 1 ? delar.slice(1) : delar).map(x => x.replace(ENH, '').trim());
  }
  function facit(mom, rubrik){       // rubrik: 'Blad 1' + variant, eller 'Test'
    const i = T.indexOf('# Moment ' + mom), j = T.indexOf('\n# ', i + 5), sek = T.slice(i, j < 0 ? undefined : j);
    let blk;
    if(rubrik === 'Test'){ const a = sek.indexOf('### Facit Test 1'); blk = sek.slice(a, sek.indexOf('\n## ', a)); }
    else {
      const n = rubrik[0], v = rubrik[1], a = sek.indexOf('### Facit Blad ' + n), b = sek.indexOf('\n## ', a);
      const fb = sek.slice(a, b), s0 = fb.indexOf('**Blad ' + n + v + '**'), s1 = fb.indexOf('**Blad ', s0 + 5);
      blk = fb.slice(s0, s1 < 0 ? undefined : s1);
    }
    const ut = [];
    blk.split('\n').forEach(l => { l = l.trim(); if(/^- [a-z]\)/.test(l) || /^\*\*\d+\.\*\* Svar:/.test(l)) ut.push(...svarAv(l)); });
    return ut;
  }
  function modell(b){
    const ut = [];
    b.grupper.forEach(gr => {
      if(gr.loggStore !== 'k2' || !gr.logg) F(b.titel + ': grupp utan löv/store');
      gr.rader.forEach(r => {
        if(r.typ === 'flerled') r.led.forEach(l => ut.push(l.svar));
        else if(r.typ === 'valruta') ut.push(r.ratt[0]);
        else if(r.typ === 'lucka') r.svar.forEach(s => ut.push(s));
        else F('okänd radtyp ' + r.typ);
      });
    });
    return ut;
  }
  function norm(x){
    const s = String(x).trim().replace(/\s+/g, ' ');
    if(/^-?\d+(?:[.,]\d+)?$/.test(s)) return String(Math.round(parseFloat(s.replace(',', '.')) * 1e9) / 1e9);
    return s;
  }
  const MOM = [['1', BF.momenten()[0], 'blandad1', 'brak-blandad:rakna'], ['2', BF.momenten()[1], 'decblandad1', 'brak-blandad:dec-blandad'], ['3', BF.momenten()[2], 'tid1', 'brak-tid:rakna']];
  let tot = 0;
  MOM.forEach(([k, D, tid, lov]) => {
    let n = 0;
    const lista = ['1A', '1B', '2A', '2B', '3A', '3B'].map(id => [id, D.blad(id)]).concat([['Test', BF.test(tid)]]);
    lista.forEach(([id, b]) => {
      if(!b) return F('Moment ' + k + ' ' + id + ' saknas');
      b.grupper.forEach(gr => { if(gr.logg !== lov) F('Moment ' + k + ' ' + id + ' fel löv ' + gr.logg); });
      const fa = facit(k, id), mo = modell(b);
      if(fa.length !== mo.length) F('Moment ' + k + ' ' + id + ': ' + mo.length + ' svar i filen, ' + fa.length + ' i facit');
      fa.forEach((f, i) => { if(norm(f) !== norm(mo[i])) F('Moment ' + k + ' ' + id + ' svar ' + (i + 1) + ': fil ' + mo[i] + ', facit ' + f); });
      console.log('  Moment ' + k + ' ' + id.padEnd(4) + ' ' + String(mo.length).padStart(2) + ' svar (' + b.grupper.length + ' uppgifter)');
      n += mo.length;
    });
    console.log('  Moment ' + k + ' ' + D.MOMENT.titel + ': ' + n + ' svar, nivaId ' + D.MOMENT.nivaId + ', drill ' + JSON.stringify(D.drill));
    tot += n;
  });
  const T3 = BF.TESTER.map(t => t.id + ':' + t.titel).join(' | ');
  console.log('  Tester: ' + T3);
  console.log(fel ? '✗ ' + fel + ' fel' : '✓ ' + tot + ' svar stämmer mot facit; löv, store, spärr och gamla adresser rätt');
  return fel;
}

console.log('SPEC-FUZZ K2-MOMENT — Bråk d1 och d2 i k1-formatet, momentfilerna mot innehållsfilernas facit\n');
console.log('d1 Andel och antal');
const f1 = d1();
console.log('\nd2 Byta form');
const f2 = d2();
const brott = f1 + f2;
console.log('\n' + (brott ? '✗ SPEC-FUZZ K2-MOMENT RÖD: ' + brott + ' brott' : '✓ SPEC-FUZZ K2-MOMENT GRÖN'));
process.exit(brott ? 1 : 0);
