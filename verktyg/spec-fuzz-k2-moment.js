/* spec-fuzz-k2-moment.js — BRÅK D1–D4 I K1-FORMATET (order Joachim 2026-12-23, "Bygg om Bråk d1 och d2 i
   k1-formatet", "Bygg om Bråk d3 i k1-formatet" och "Bygg om Bråk d4 i k1-formatet"): momentfilernas svar mot innehållsfilernas facit, tolkade oberoende
   av filerna.
     d1  js/motor/blad/blad-k2-d1-moment.js  mot doc/innehall/k2-d1-andel-och-antal-k1.md (fem moment, 197 deluppgifter)
     d2  js/motor/blad/blad-k2-d2-moment.js  mot doc/innehall/k2-d2-byta-form-k1.md (tre moment, 167 rutor)
     d3  js/motor/blad/blad-k2-d3-moment.js  mot doc/innehall/k2-d3-forlanga-forkorta-k1.md (fyra moment, 194
         deluppgifter): mellanledsraderna (bråket, faktorn och svaret ur facits "(4 · 2)/(5 · 2) = 8/10"), luckorna,
         valrutorna, parningen, stambråket och lästalens rutor; rutvalet (ingen värde-lik bråkruta, form 'brak').
     d4  js/motor/blad/blad-k2-d4-moment.js  mot doc/innehall/k2-d4-jamfora-brak-k1.md (fem moment, 153 deluppgifter):
         knappraderna (valrutan: rätt alternativ), tecknet (också räknat ur bråken), storleksordningens rutor (form
         'exakt', bråken i ordning), summorna och konstruktionsraderna (villkoret och exemplen ur facits "Villkor: …
         T.ex. …"; bladkärnans provaKonstr godkänner exemplen och fäller bråk utanför villkoret och två förslag med samma
         värde); rubrikerna och deluppgifternas text ordagrant mot uppgiftsdelen; spärrens ordning (Konstruera bråk:
         Blad 1 → Blad 3) och den gamla adressen.
   Varje blad (1A–3B) och varje Test 1: svaren i ordning (bråk, blandad form, decimaltal, luckor, rutnätets antal, de
   tre sätten, valrutans rätta alternativ) mot facit-avsnitten; gruppernas löv och store ('k2'); bladlistan; de gamla
   adresserna och spärrens översättning (d2, med ett falskt localStorage). Figurernas SVG får inte vara tom.
   --sabba d1 | d2 | d3 | d4  byter ett svar i innehållsfilens facit (i minnet) → grinden ska fälla.
   KÖR:  node verktyg/spec-fuzz-k2-moment.js [--sabba d1|d2|d3|d4]     Ingen nätväg, ingen fil ändras. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SABBA = (i => i >= 0 ? process.argv[i + 1] : null)(process.argv.indexOf('--sabba'));
function las(fil, vem){
  let t = fs.readFileSync(path.join(ROOT, fil), 'utf8');
  if(SABBA === vem){
    // första facitsvaret efter "### Facit Blad 1" i Moment 1 byts mot ett annat tal (d1: "1/4"; d2: svaret efter
    // likhetstecknet, "7/2 = 3 1/2" → "7/2 = 99/100")
    // (d3: svaret efter mellanledet, "4/5 = (4 · 2)/(5 · 2) = 8/10" → "= 99/100"; d4: första bråket, "7/8")
    const i = t.indexOf('### Facit Blad 1'), re = vem === 'd2' ? /= (\d+ \d+\/\d+|\d+\/\d+)/ : vem === 'd3' ? /\) = (\d+\/\d+)/ : /\d+\/\d+/;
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
  // Bråk ↔ decimal → k1 d4:s moment Bråkform och decimalform, med ?ar= och ?retur= tillbaka (Joachim 2026-12-23)
  if(ga !== JSON.stringify([{sida:'../../k1/d4-brak-decimal/index.html?moment=brakdec',retur:true},{moment:'bf-blandad',blad:'1A'},{sida:'rakna-former.html'},null,null])) F('gamla adresser: ' + ga);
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

function d3(){
  const store = {};
  global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } };
  store['brak3_naddNiva2_forkorta'] = '1';
  require(path.join(ROOT, 'js/motor/blad/blad-k2-d3-moment.js'));
  const FF = global.BLAD_K2_FF;
  let fel = 0; const F = m => { fel++; console.log('  ✗ ' + m); };
  if(!FF){ console.log('✗ BLAD_K2_FF saknas'); return 1; }
  // spärrens översättning (generöst, bara tillägg)
  if(store['k2d3_naddNiva3_ff-forkorta'] !== '1') F('spärren: förkorta inte översatt');
  if('k2d3_naddNiva3_ff-forlanga' in store) F('spärren: förlänga satt utan gammal nyckel');
  store['brak3_naddNiva2_forlanga'] = '1'; FF.oversattSparren();
  ['ff-forlanga', 'ff-likformig', 'ff-mgn'].forEach(id => { if(store['k2d3_naddNiva3_' + id] !== '1') F('spärren: ' + id + ' inte översatt'); });
  if(store['brak3_naddNiva2_forlanga'] !== '1') F('spärren: gammal nyckel ändrad');
  // gamla adresser (nivån ur brak3_niva_<flik>)
  const ga1 = JSON.stringify([FF.gammalAdress('uppgift:1'), FF.gammalAdress('uppgift:2:4'), FF.gammalAdress('uppgift:3'), FF.gammalAdress('film:1')]);
  if(ga1 !== JSON.stringify([{moment:'ff-forlanga',blad:'1A'},{moment:'ff-forkorta',blad:'1A'},null,null])) F('gamla adresser nivå 1: ' + ga1);
  store['brak3_niva_forlanga'] = '2'; store['brak3_niva_forkorta'] = '2';
  const ga2 = JSON.stringify([FF.gammalAdress('uppgift:1'), FF.gammalAdress('uppgift:2')]);
  if(ga2 !== JSON.stringify([{moment:'ff-likformig',blad:'1A'},{moment:'ff-forkorta',blad:'3A'}])) F('gamla adresser nivå 2: ' + ga2);

  // ── facit ur innehållsfilen, tolkat oberoende av momentfilen ──
  const T = las('doc/innehall/k2-d3-forlanga-forkorta-k1.md', 'd3');
  const ENH = /\s+(bitar|dl|km|mil)$/;
  const ML = /^\((\d+) ?([·\/]) ?(\d+)\)\/\((\d+) ?([·\/]) ?(\d+)\)$/;
  function radSvar(l){
    const ut = [];
    let m = /\(☐ = (\d+)\)/.exec(l); if(m) return [m[1]];
    const svarRad = /^\*\*\d+\.\*\* Svar:/.test(l);
    l = l.replace(/^- [a-z]\)\s*/, '').replace(/^\*\*\d+\.\*\*\s*Svar:\s*/, '').replace(/\s+\(minsta gemensamma nämnare \d+\)$/, '').trim();
    if(/^ett bråk med 1 i täljaren/.test(l)) return ['stam'];
    if(/→/.test(l)) return l.split(/,\s*/).map(x => x.split('→')[1].trim());          // parningen
    l = l.replace(ENH, '');
    l.split(/\s+och\s+|,\s+/).forEach(function(seg){
      const delar = seg.split(/\s+=\s+/);
      const mi = delar.findIndex(d => ML.test(d));
      if(mi > 0){
        const x = ML.exec(delar[mi]), slag = x[2] === '·' ? 'forlang' : 'forkort';
        if(x[3] !== x[6] || x[1] !== delar[0].split('/')[0] || x[4] !== delar[0].split('/')[1]) F('facit: mellanledet ' + seg + ' stämmer inte');
        ut.push('ml:' + slag + ':' + delar[0] + ':' + x[3] + '=' + delar.slice(mi + 1).join('='));
        return;
      }
      if(!svarRad && delar.length === 2 && delar[0] === delar[1]) return;                // "och 3/8 = 3/8": inga rutor
      delar.forEach(d => ut.push(d.replace(ENH, '').trim()));
    });
    return ut;
  }
  function facit(mom, rubrik){
    const i = T.indexOf('# Moment ' + mom), j = T.indexOf('\n# ', i + 5), sek = T.slice(i, j < 0 ? undefined : j);
    let blk;
    if(rubrik === 'Test'){ const a = sek.indexOf('### Facit Test 1'); blk = sek.slice(a, sek.indexOf('\n## ', a)); }
    else {
      const n = rubrik[0], v = rubrik[1], a = sek.indexOf('### Facit Blad ' + n), b = sek.indexOf('\n## ', a);
      const fb = sek.slice(a, b < 0 ? undefined : b), s0 = fb.indexOf('**Blad ' + n + v + '**'), s1 = fb.indexOf('**Blad ', s0 + 5);
      blk = fb.slice(s0, s1 < 0 ? undefined : s1);
    }
    const ut = [];
    blk.split('\n').forEach(l => { l = l.trim(); if(/^- [a-z]\)/.test(l) || /^\*\*\d+\.\*\* Svar:/.test(l)) ut.push(...radSvar(l)); });
    return ut;
  }
  // ── svaren ur momentfilen, i ordning ──
  function modell(b){
    const ut = []; let n = 0;
    b.grupper.forEach(gr => {
      if(gr.loggStore !== 'k2' || !gr.logg) F(b.titel + ': grupp utan löv/store');
      gr.rader.forEach(r => {
        if(!r.forts) n++;
        if(r.typ === 'mellanled'){
          const k = r.k, T0 = r.slag === 'forlang' ? r.t * k : r.t / k, N0 = r.slag === 'forlang' ? r.n * k : r.n / k;
          if(T0 !== Math.round(T0) || N0 !== Math.round(N0)) F('mellanled ' + r.t + '/' + r.n + ' går inte jämnt med ' + k);
          if(gr.mellanled !== 'kravt') F('mellanledsgrupp utan kravet i datan: ' + gr.rubrik);
          let s = 'ml:' + r.slag + ':' + r.t + '/' + r.n + ':' + k + '=' + T0 + '/' + N0;
          if(r.blandad) s += '=' + Math.floor(T0 / N0) + (T0 % N0 ? ' ' + (T0 % N0) + '/' + N0 : '');
          ut.push(s);
        }
        else if(r.typ === 'flerled') r.led.forEach(l => {
          if(l.form === 'brak') F('värde-lik bråkruta (form brak): ' + gr.rubrik);
          ut.push(l.form === 'taljare' ? l.svar + '/' + l.namnare : String(l.svar));
        });
        else if(r.typ === 'valruta'){ if(r.alt.indexOf(r.ratt[0]) < 0) F('valruta: rätt saknas bland alternativen'); if(r.alt.length !== 5) F('valrutan ska ha fem alternativ'); ut.push(r.ratt[0]); }
        else if(r.typ === 'lucka') r.svar.forEach(x => ut.push(String(x)));
        else if(r.typ === 'brakLucka') ut.push(String(r.svar));
        else if(r.typ === 'stambrak') ut.push('stam');
        else if(r.typ === 'paraihop') r.par.forEach(p => { const i = r.alt.indexOf(p.ratt); ut.push(r.meningar[i].replace(/^[A-D]\.\s*/, '')); });
        else F('okänd radtyp ' + r.typ);
      });
    });
    return { svar: ut, delar: n };
  }
  function norm(x){
    const s = String(x).trim().replace(/\s+/g, ' ');
    if(/^-?\d+(?:[.,]\d+)?$/.test(s)) return String(Math.round(parseFloat(s.replace(',', '.')) * 1e9) / 1e9);
    return s;
  }
  const LOV = ['brak-forlanga:rakna', 'brak-likformig:rakna', 'brak-forkorta:rakna', 'brak-mgn:rakna'];
  const KO = ['brak-forlanga', 'brak-likformig', 'brak-forkorta', 'brak-mgn'];
  const TID = ['forlanga1', 'likformig1', 'forkorta1', 'mgn1'];
  let tot = 0, totDel = 0;
  FF.momenten().forEach((D, mi) => {
    const k = String(mi + 1); let n = 0, nd = 0;
    if(D.idn().join() !== '1A,1B,2A,2B,3A,3B') F(D.MOMENT.titel + ': bladen ' + D.idn());
    if(D.MOMENT.nod !== LOV[mi] || D.MOMENT.nivaPrefix !== 'k2d3') F(D.MOMENT.titel + ': nod/prefix');
    if(!D.drill || D.drill.sida !== 'ak7-k2-ram.html' || D.drill.ko !== KO[mi] || D.drill.formaga !== 'rakna') F(D.MOMENT.titel + ': drill');
    const lista = ['1A', '1B', '2A', '2B', '3A', '3B'].map(id => [id, D.blad(id)]).concat([['Test', FF.test(TID[mi])]]);
    lista.forEach(([id, b]) => {
      if(!b) return F('Moment ' + k + ' ' + id + ' saknas');
      b.grupper.forEach(gr => { if(gr.logg !== LOV[mi]) F('Moment ' + k + ' ' + id + ' fel löv ' + gr.logg); });
      const fa = facit(k, id), mo = modell(b);
      if(fa.length !== mo.svar.length) F('Moment ' + k + ' ' + id + ': ' + mo.svar.length + ' svar i filen, ' + fa.length + ' i facit (' + mo.svar.join(' ') + ' | ' + fa.join(' ') + ')');
      else fa.forEach((f, i) => { if(norm(f) !== norm(mo.svar[i])) F('Moment ' + k + ' ' + id + ' svar ' + (i + 1) + ': fil ' + mo.svar[i] + ', facit ' + f); });
      console.log('  Moment ' + k + ' ' + id.padEnd(4) + ' ' + String(mo.delar).padStart(2) + ' delupg, ' + String(mo.svar.length).padStart(2) + ' svar (' + b.grupper.length + ' uppgifter)');
      n += mo.svar.length; nd += mo.delar;
    });
    console.log('  Moment ' + k + ' ' + D.MOMENT.titel + ': ' + nd + ' delupg, ' + n + ' svar, nivaId ' + D.MOMENT.nivaId + ', drill ' + JSON.stringify(D.drill));
    tot += n; totDel += nd;
  });
  if(totDel !== 194) F('deluppgifter: ' + totDel + ', innehållsfilen säger 194');
  console.log('  Tester: ' + FF.TESTER.map(t => t.id + ':' + t.titel).join(' | '));
  console.log(fel ? '✗ ' + fel + ' fel' : '✓ ' + totDel + ' deluppgifter, ' + tot + ' svar stämmer mot facit; rutval, löv, store, spärr och gamla adresser rätt');
  return fel;
}

function d4(){
  global.localStorage = { getItem: () => null, setItem: () => {} };
  require(path.join(ROOT, 'js/motor/blad/blad-k2-d4-moment.js'));
  require(path.join(ROOT, 'js/motor/blad/blad-karna-b.js'));
  const JB = global.BLAD_K2_JB, PK = global.provaKonstr;
  let fel = 0; const F = m => { fel++; console.log('  ✗ ' + m); };
  if(!JB){ console.log('✗ BLAD_K2_JB saknas'); return 1; }
  if(typeof PK !== 'function'){ console.log('✗ bladkärnans provaKonstr saknas'); return 1; }
  // den gamla adressen: dagens enda Öva-blad → Mot 1/2 och 1 Blad 1A
  const ga = JSON.stringify([JB.gammalAdress('uppgift:1'), JB.gammalAdress('uppgift:1:13'), JB.gammalAdress('uppgift:2'), JB.gammalAdress('film:1')]);
  if(ga !== JSON.stringify([{moment:'jb-riktmark',blad:'1A'},{moment:'jb-riktmark',blad:'1A'},null,null])) F('gamla adresser: ' + ga);

  // ── innehållsfilen, tolkad oberoende av momentfilen ──
  const T = las('doc/innehall/k2-d4-jamfora-brak-k1.md', 'd4');
  const FR = '\\d+\\/\\d+|\\d+';
  function br(s){ const p = String(s).split('/'); return [+p[0], p.length > 1 ? +p[1] : 1]; }
  function jmf(a, b){ const x = br(a), y = br(b), d = x[0] * y[1] - y[0] * x[1]; return d < 0 ? '<' : d > 0 ? '>' : '='; }
  // en facitrad → svar
  function facitSvar(l){
    l = l.replace(/^- [a-z]\)\s*/, '').replace(/^\*\*\d+\.\*\*\s*/, '').trim();
    let m;
    if((m = /^Villkor: (.*?)\. Alla bråk .*?T\.ex\. (.*)$/.exec(l))){
      const v = {}, txt = m[1];
      let x;
      if((x = /täljare (\d+)/.exec(txt))) v.taljare = +x[1];
      if((x = /nämnare (\d+)/.exec(txt))) v.namnare = +x[1];
      if((x = new RegExp('(' + FR + ') < bråket < (' + FR + ')').exec(txt))){ v.min = x[1]; v.max = x[2]; }
      if((x = new RegExp('vart och ett < (' + FR + ')').exec(txt))){ v.min = '0'; v.max = x[1]; }
      const antal = /tre olika värden/.test(txt) ? 3 : 1; if(antal === 3) v.distinkt = true;
      return ['konstr:' + JSON.stringify(v) + ':' + antal + ':' + m[2].trim()];
    }
    if((m = /: (sant|falskt)$/.exec(l))) return [m[1] === 'sant' ? 'Sant' : 'Falskt'];
    if((m = /: (större|mindre) än 1$/.exec(l))){
      const s = /^(\d+\/\d+) \+ (\d+\/\d+) = (\d+\/\d+)/.exec(l), a = br(s[1]), b = br(s[2]), c = br(s[3]);
      if(a[0] * b[1] + b[0] * a[1] !== 0 && (a[0] * b[1] + b[0] * a[1]) * c[1] !== c[0] * a[1] * b[1]) F('facit: summan ' + s[0] + ' stämmer inte');
      return [m[1]];
    }
    if((m = /^([A-Za-zÅÄÖåäö]+) \((.*)\)$/.exec(l))) return [m[1]];        // "Moa (3/8 < 5/8)", "mer (3/5 + 2/3 = 19/15)"
    const del = l.split(/\s*(<|=|>)\s*/);
    if(del.length === 3) return [del[1]];                                    // tecknet: "5/9 < 7/9"
    if(del.length > 3){ const ut = []; for(let i = 0; i < del.length; i += 2){ ut.push(del[i]); if(i && del[i - 1] !== '<') F('facit: ordningen ' + l + ' har ' + del[i - 1]); } return ut; }
    if(new RegExp('^(' + FR + ')$').test(l)) return [l];                    // knapprad/valruta: bråket
    F('facit: okänd rad ' + l); return [];
  }
  function sektion(mom){ const i = T.indexOf('# Moment ' + mom), j = T.indexOf('\n# ', i + 5); return T.slice(i, j < 0 ? T.indexOf('\n---', i) : j); }
  function facit(mom, id){
    const sek = sektion(mom); let blk;
    if(id === 'Test'){ const a = sek.indexOf('### Facit Test 1'); blk = sek.slice(a, sek.indexOf('\n## ', a)); }
    else {
      const a = sek.indexOf('### Facit Blad ' + id[0]), b = sek.indexOf('\n## ', a), fb = sek.slice(a, b < 0 ? undefined : b);
      const s0 = fb.indexOf('**Blad ' + id + '**'), s1 = fb.indexOf('**Blad ', s0 + 5); blk = fb.slice(s0, s1 < 0 ? undefined : s1);
    }
    const ut = [];
    blk.split('\n').forEach(l => { l = l.trim(); if(/^- [a-z]\)/.test(l) || /^\*\*\d+\.\*\* (?!.*[?.]$)\S/.test(l) && !/^\*\*\d+\.\*\* [A-ZÅÄÖ][a-zåäö]+ [a-zåäö]/.test(l)) ut.push(...facitSvar(l)); });
    return ut;
  }
  // uppgifterna (rubrik och deluppgifternas text) ur bladets frågedel
  function fragor(mom, id){
    const sek = sektion(mom);
    const rub = id === 'Test' ? /\n## [^\n]*, Test 1\n/.exec(sek) : new RegExp('\\n## Blad ' + id + '\\n').exec(sek);
    const a = rub.index + rub[0].length, b = sek.indexOf('\n## ', a), c = sek.indexOf('\n### ', a);
    const blk = sek.slice(a, Math.min(b < 0 ? 1e9 : b, c < 0 ? 1e9 : c));
    const ut = []; let cur = null;
    blk.split('\n').forEach(l => {
      let m;
      if((m = /^\*\*\d+\.\*\* (.*?)(?: \[[^\]]*\])?$/.exec(l.trim()))){ cur = { rubrik: m[1], del: [], svar: null }; ut.push(cur); return; }
      if(cur && (m = /^- [a-z]\) (.*)$/.exec(l.trim()))) cur.del.push(m[1].replace(/\s{2,}(< \/ = \/ >|Sant \/ Falskt|större \/ mindre)$/, '').trim());
      if(cur && (m = /^Svar: (.*?)\s{2,}\(/.exec(l.trim()))) cur.svar = m[1];
    });
    return ut;
  }
  // ── momentfilens svar och texter ──
  function modell(b){
    const ut = [], upg = []; let n = 0;
    b.grupper.forEach(gr => {
      if(gr.loggStore !== 'k2' || !gr.logg) F(b.titel + ': grupp utan löv/store');
      const u = { rubrik: gr.rubrik, del: [], svar: null }; upg.push(u);
      gr.rader.forEach(r => {
        n++;
        if(r.typ === 'valruta'){
          if(r.alt.indexOf(r.ratt[0]) < 0) F('valruta: rätt saknas bland alternativen');
          if(r.ratt.length !== 1 || r.flera) F('valruta med flera rätta: ' + gr.rubrik);
          ut.push(r.ratt[0]);
          if(r.fraga) u.del.push(r.fraga);
          else if(/^\d+\/\d+$/.test(r.alt[0])) u.del.push(r.alt.join('   '));
          else u.svar = r.alt.join(' / ');
        }
        else if(r.typ === 'tecken'){ if(r.alt.join() !== '<,=,>' || !r.matte) F('tecknet: alternativen ' + r.alt); ut.push(r.ratt); u.del.push(r.text.replace(' ___ ', ' ☐ ')); }
        else if(r.typ === 'flerled'){ r.led.forEach(l => { if(l.form !== 'exakt') F('storleksordningen: ruta ' + l.form); ut.push(String(l.svar)); }); if(r.fraga) u.del.push(r.fraga.split('\t').join('   ')); else u.svar = r.led.map(() => '____').join(' < '); }
        else if(r.typ === 'konstr'){ const v = {}; ['taljare', 'namnare', 'min', 'max', 'distinkt'].forEach(k => { if(r.villkor[k] != null) v[k] = r.villkor[k]; });
          ut.push('konstr:' + JSON.stringify(v) + ':' + r.antal + ':' + r.exempel); u.del.push(Array(r.antal).fill('____').join(', ')); }
        else F('okänd radtyp ' + r.typ);
      });
    });
    return { svar: ut, delar: n, upg: upg };
  }
  function norm(o){ return JSON.stringify(o, Object.keys(o).sort()); }
  // konstruktionsradens villkor i kärnan: facits exempel godkänns, ett bråk utanför fälls
  function provaVillkor(s, var_){
    const m = /^konstr:(\{.*\}):(\d):(.*)$/.exec(s); if(!m) return;
    const v = JSON.parse(m[1]), ex = m[3].split(/\s*,\s*/), antal = +m[2];
    const svar = ex.slice(0, antal).map(f => ({ t: f.split('/')[0], n: f.split('/')[1] }));
    if(!PK(v, svar).ok) F(var_ + ': facits exempel ' + ex.slice(0, antal).join(', ') + ' underkänns');
    const ute = [{ t: '1', n: '1' }].concat(v.taljare != null ? [{ t: String(v.taljare + 1), n: '100' }] : [], v.namnare != null ? [{ t: '1', n: String(v.namnare + 1) }] : []);
    ute.forEach(u => { const s2 = svar.slice(); s2[0] = u; if(PK(v, s2).ok) F(var_ + ': ' + u.t + '/' + u.n + ' utanför villkoret godkänns'); });
    if(antal > 1){ const s3 = svar.slice(); s3[1] = { t: String(+svar[0].t * 2), n: String(+svar[0].n * 2) }; if(PK(v, s3).ok) F(var_ + ': två förslag med samma värde godkänns'); }
  }
  const LOV = ['brak-jmf-lika:begrepp', 'brak-jmf-riktmark:begrepp', 'brak-jmf-ordna:resonera', 'brak-jmf-summa:resonera', 'brak-jmf-konstr:resonera'];
  const KO = [['brak-jmf-lika', 'begrepp'], ['brak-jmf-riktmark', 'begrepp'], ['brak-jmf-ordna', 'resonera'], ['brak-jmf-summa', 'resonera'], ['brak-jmf-konstr', 'resonera']];
  const TID = ['lika1', 'riktmark1', 'ordna1', 'summa1', 'konstr1'];
  let tot = 0, totDel = 0, konstr = 0;
  JB.momenten().forEach((D, mi) => {
    const k = String(mi + 1); let n = 0, nd = 0;
    const ids = mi === 4 ? ['1A', '1B', '3A', '3B'] : ['1A', '1B', '2A', '2B', '3A', '3B'];
    if(D.idn().join() !== ids.join()) F(D.MOMENT.titel + ': bladen ' + D.idn());
    if(D.MOMENT.blad.map(b => b.nr).join() !== (mi === 4 ? '1,3' : '1,2,3')) F(D.MOMENT.titel + ': bladlistan');
    if(D.MOMENT.nod !== LOV[mi] || D.MOMENT.nivaPrefix !== 'k2d4' || D.MOMENT.roll !== 'karna') F(D.MOMENT.titel + ': nod/prefix/roll');
    if(!D.drill || D.drill.sida !== 'ak7-k2-ram.html' || D.drill.ko !== KO[mi][0] || D.drill.formaga !== KO[mi][1]) F(D.MOMENT.titel + ': drill');
    if(mi === 4 && D.MOMENT.nastaNiva(1) !== 3) F('Konstruera bråk: Blad 1 öppnar inte Blad 3');
    if(mi < 4 && (D.MOMENT.nastaNiva(1) !== 2 || D.MOMENT.nastaNiva(2) !== 3 || D.MOMENT.nastaNiva(3) !== null)) F(D.MOMENT.titel + ': spärrens ordning');
    const lista = ids.map(id => [id, D.blad(id)]).concat([['Test', JB.test(TID[mi])]]);
    lista.forEach(([id, b]) => {
      if(!b) return F('Moment ' + k + ' ' + id + ' saknas');
      b.grupper.forEach(gr => { if(gr.logg !== LOV[mi]) F('Moment ' + k + ' ' + id + ' fel löv ' + gr.logg); });
      const fa = facit(k, id), mo = modell(b), fr = fragor(k, id);
      if(fa.length !== mo.svar.length) F('Moment ' + k + ' ' + id + ': ' + mo.svar.length + ' svar i filen, ' + fa.length + ' i facit (' + mo.svar.join(' | ') + ' ‖ ' + fa.join(' | ') + ')');
      else fa.forEach((f, i) => {
        const a = mo.svar[i];
        if(/^konstr:/.test(f)){ konstr++; const pf = /^konstr:(\{.*\}):(\d):(.*)$/.exec(f), pa = /^konstr:(\{.*\}):(\d):(.*)$/.exec(a || '');
          if(!pa || norm(JSON.parse(pf[1])) !== norm(JSON.parse(pa[1])) || pf[2] !== pa[2] || pf[3] !== pa[3]) F('Moment ' + k + ' ' + id + ' konstruktion ' + (i + 1) + ': fil ' + a + ', facit ' + f);
          provaVillkor(a, 'Moment ' + k + ' ' + id); }
        else if(f !== a) F('Moment ' + k + ' ' + id + ' svar ' + (i + 1) + ': fil ' + a + ', facit ' + f);
      });
      // texterna ordagrant: rubriken och deluppgifterna
      if(fr.length !== mo.upg.length) F('Moment ' + k + ' ' + id + ': ' + mo.upg.length + ' uppgifter i filen, ' + fr.length + ' i innehållsfilen');
      else fr.forEach((u, i) => {
        const m = mo.upg[i];
        if(u.rubrik !== m.rubrik) F('Moment ' + k + ' ' + id + ' uppgift ' + (i + 1) + ' rubrik: fil "' + m.rubrik + '", innehållsfilen "' + u.rubrik + '"');
        if(u.del.join(' | ') !== m.del.join(' | ')) F('Moment ' + k + ' ' + id + ' uppgift ' + (i + 1) + ' deluppgifter: fil "' + m.del.join(' | ') + '", innehållsfilen "' + u.del.join(' | ') + '"');
        if(u.svar && u.svar !== m.svar) F('Moment ' + k + ' ' + id + ' uppgift ' + (i + 1) + ' knappar: fil "' + m.svar + '", innehållsfilen "' + u.svar + '"');
      });
      // tecknet räknat ur bråken (oberoende av bladfilens kontroll)
      b.grupper.forEach(gr => gr.rader.forEach(r => { if(r.typ === 'tecken'){ const p = r.text.split(' ___ '); if(jmf(p[0], p[1]) !== r.ratt) F('tecknet ' + r.text + ' ' + r.ratt); } }));
      console.log('  Moment ' + k + ' ' + id.padEnd(4) + ' ' + String(mo.delar).padStart(2) + ' delupg, ' + String(mo.svar.length).padStart(2) + ' svar (' + b.grupper.length + ' uppgifter)');
      n += mo.svar.length; nd += mo.delar;
    });
    console.log('  Moment ' + k + ' ' + D.MOMENT.titel + ': ' + nd + ' delupg, ' + n + ' svar, nivaId ' + D.MOMENT.nivaId + ', drill ' + JSON.stringify(D.drill));
    tot += n; totDel += nd;
  });
  if(totDel !== 153) F('deluppgifter: ' + totDel + ', innehållsfilen säger 153');
  console.log('  Tester: ' + JB.TESTER.map(t => t.id + ':' + t.titel).join(' | '));
  console.log(fel ? '✗ ' + fel + ' fel' : '✓ ' + totDel + ' deluppgifter, ' + tot + ' svar stämmer mot facit; texterna ordagrant; ' + konstr + ' konstruktionsrader (exemplen godkänns, bråk utanför villkoret fälls); löv, store, drill, spärrens ordning och den gamla adressen rätt');
  return fel;
}


console.log('SPEC-FUZZ K2-MOMENT — Bråk d1, d2, d3 och d4 i k1-formatet, momentfilerna mot innehållsfilernas facit\n');
console.log('d1 Andel och antal');
const f1 = d1();
console.log('\nd2 Byta form');
const f2 = d2();
console.log('\nd3 Förlänga och förkorta');
const f3 = d3();
console.log('\nd4 Jämföra bråk');
const f4 = d4();
const brott = f1 + f2 + f3 + f4;
console.log('\n' + (brott ? '✗ SPEC-FUZZ K2-MOMENT RÖD: ' + brott + ' brott' : '✓ SPEC-FUZZ K2-MOMENT GRÖN'));
process.exit(brott ? 1 : 0);
