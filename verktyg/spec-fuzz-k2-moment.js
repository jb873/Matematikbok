/* spec-fuzz-k2-moment.js — BRÅK D1–D7 I K1-FORMATET (order Joachim 2026-12-23, "Bygg om Bråk d1 och d2 i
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
     d5  js/motor/blad/blad-k2-d5-moment.js  mot doc/innehall/k2-d5-addsub-brak-k1.md (tre moment, 162 deluppgifter;
         order Joachim 2026-12-23, "Bygg om Bråk d5 i k1-formatet"): varje svar (det sista ledet i facit, exakt: 9/6 är
         inte 1 1/2), uttrycket (facits första led), den femledade uppställningens faktorer ("(1 · 2)/(3 · 2)"), luckorna
         (☐), Räkna med former (talet och svaret) och lästalens räkning; poolerna för nytt blad (29, 7, 40, inga lån) och
         "Nytt blad" (bara poolens tal, inget tal två gånger); bladkärnans provaBrak5 (9/6 underkänns där 1 1/2 krävs,
         luckan godtar heltalet 2); de gamla adresserna, d2:s Räkna med former och spärrens översättning.
     d6  js/motor/blad/blad-k2-d6-moment.js  mot doc/innehall/k2-d6-mult-brak-k1.md (ett moment, 131 deluppgifter; order
         Joachim 2026-12-23, "Bygg om Bråk d6 i k1-formatet"): varje svar (det sista ledet i facit, exakt: 6/15 är inte
         2/5), uttrycket (facits första led), mellanledet ("(6 · 4)/11" och "24/11", räknat ur raden), Sant / Falskt per
         produkt (produkten och svaret), x och lästalens räkning (facit får skriva ett förkortningsled till och får
         hoppa över produkten när den redan är svaret); bladkärnans provaBrak5 (6/15 underkänns där 2/5 krävs);
         de gamla adresserna (Stora tal → momentsidan) och spärrens översättning.
     d7  js/motor/blad/blad-k2-d7-moment.js  mot doc/innehall/k2-d7-div-brak-k1.md (tre moment, 62 deluppgifter; order
         Joachim 2026-12-24, "Bygg om Bråk d7 i k1-formatet"): uttrycket (facits första led), varje svarsenhet i ordning
         (1/h och bråket uppochner ur facits andra led, femstegskedjans produkter och det förkortade bråket, svaret i
         enklaste form och blandad form sist när facit skriver den), lästalens räkning och svar, rubrikerna ordagrant mot
         uppgiftsdelen, metodexemplet (1/2 ÷ 3/4) i Bråk ÷ bråk Blad 1A och 1B och ingen annanstans; bladkärnans provaBrak5
         (2/6 underkänns där 1/3 krävs) och de tre d7-raderna i bladkärnan; den gamla adressen (grupp 1–6 → momentet).
   Varje blad (1A–3B) och varje Test 1: svaren i ordning (bråk, blandad form, decimaltal, luckor, rutnätets antal, de
   tre sätten, valrutans rätta alternativ) mot facit-avsnitten; gruppernas löv och store ('k2'); bladlistan; de gamla
   adresserna och spärrens översättning (d2, med ett falskt localStorage). Figurernas SVG får inte vara tom.
   --sabba d1 | d2 | d3 | d4 | d5 | d6 | d7  byter ett svar i innehållsfilens facit (i minnet) → grinden ska fälla.
   KÖR:  node verktyg/spec-fuzz-k2-moment.js [--sabba d1|d2|d3|d4|d5|d6|d7]     Ingen nätväg, ingen fil ändras. */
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
    const i = t.indexOf('### Facit Blad 1'), re = vem === 'd2' ? /= (\d+ \d+\/\d+|\d+\/\d+)/ : vem === 'd3' ? /\) = (\d+\/\d+)/ : vem === 'd5' ? /= (\d+\/\d+)$/m : vem === 'd6' ? /= (\d+ \d+\/\d+)$/m : vem === 'd7' ? /= (\d+\/\d+)$/m : /\d+\/\d+/;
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
  if(ga !== JSON.stringify([{sida:'../../k1/d4-brak-decimal/index.html?moment=brakdec',retur:true},{moment:'bf-blandad',blad:'1A'},{sida:'../d5-addsub-brak/index.html?visa=rakna'},null,null])) F('gamla adresser: ' + ga);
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


function d5(){
  const store = {};
  global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  store['brak5_naddNiva2_blandad'] = '1';
  require(path.join(ROOT, 'js/motor/blad/blad-k2-d5-moment.js'));
  const AS = global.BLAD_K2_AS;
  let fel = 0; const F = m => { fel++; console.log('  ✗ ' + m); };
  if(!AS){ console.log('✗ BLAD_K2_AS saknas'); return 1; }
  // spärrens översättning (generöst, bara tillägg)
  if(store['k2d5_naddNiva3_as-add'] !== '1' || store['k2d5_naddNiva3_as-sub'] !== '1') F('spärren: blandad inte översatt');
  if('k2d5_naddNiva3_as-heltal' in store) F('spärren: heltal satt utan d2:s nyckel');
  store['brak2_naddNiva2_rakna'] = '1'; AS.oversattSparren();
  if(store['k2d5_naddNiva3_as-heltal'] !== '1') F('spärren: d2:s Räkna med former inte översatt');
  if(store['brak5_naddNiva2_blandad'] !== '1') F('spärren: gammal nyckel ändrad');
  // gamla adresser (nivån ur brak5_niva_<flik>)
  const ga1 = JSON.stringify(['uppgift:1', 'uppgift:2', 'uppgift:3:2', 'uppgift:4', 'rakna', 'film:1'].map(v => AS.gammalAdress(v)));
  if(ga1 !== JSON.stringify([{moment:'as-add',blad:'1A'},{moment:'as-add',blad:'1A'},{moment:'as-add',blad:'3A'},null,{moment:'as-sub',blad:'3A'},null])) F('gamla adresser nivå 1: ' + ga1);
  store['brak5_niva_forlang2'] = '2'; store['brak5_niva_blandad'] = '2';
  const ga2 = JSON.stringify(['uppgift:2', 'uppgift:3'].map(v => AS.gammalAdress(v)));
  if(ga2 !== JSON.stringify([{moment:'as-add',blad:'3A'},{moment:'as-sub',blad:'3A'}])) F('gamla adresser nivå 2: ' + ga2);
  // d2:s gamla adress till Räkna med former leder hit (d2:s momentfil är redan laddad)
  const d2ga = global.BLAD_K2_BF && JSON.stringify(global.BLAD_K2_BF.gammalAdress('uppgift:3'));
  if(d2ga !== JSON.stringify({ sida: '../d5-addsub-brak/index.html?visa=rakna' })) F('d2:s Räkna med former: ' + d2ga);

  // bladkärnans provaBrak5 (ur blad-karna-b.js, utan sida): exakt rättning och luckan
  {
    const k = fs.readFileSync(path.join(ROOT, 'js/motor/blad/blad-karna-b.js'), 'utf8').replace(/\r\n/g, '\n');
    const a = k.indexOf('function provaBrak5('), b = k.indexOf('window.provaBrak5 = provaBrak5;');
    if(a < 0 || b < 0) F('provaBrak5 saknas i bladkärnan');
    else {
      const pb = new Function(k.slice(a, b) + '\nreturn provaBrak5;')();
      const P = [[{hel:1,t:1,n:2}, '', '9', '6', false, 'fel', '9/6 där 1 1/2 krävs'], [{hel:1,t:1,n:2}, '1', '1', '2', false, 'ratt', '1 1/2'],
                 [{hel:1,t:1,n:2}, '0', '3', '2', false, 'fel', '3/2'], [{hel:0,t:2,n:3}, '', '4', '6', false, 'fel', '4/6 där 2/3 krävs'],
                 [{hel:0,t:2,n:3}, '', '2', '3', false, 'ratt', '2/3'], [{hel:2,t:0,n:1}, '2', '', '', true, 'ratt', 'luckan 2'],
                 [{hel:2,t:0,n:1}, '', '8', '4', true, 'fel', 'luckan 8/4'], [{hel:2,t:0,n:1}, '1', '4', '4', true, 'fel', 'luckan 1 4/4'],
                 [{hel:1,t:7,n:8}, '1', '7', '8', true, 'ratt', 'luckan 1 7/8'], [{hel:0,t:5,n:6}, '', '5', '6', true, 'ratt', 'luckan 5/6'],
                 [{hel:0,t:5,n:6}, '', '', '', true, 'tom', 'tom']];
      P.forEach(p => { const r = pb(p[0], p[1], p[2], p[3], p[4]); if(r.status !== p[5]) F('provaBrak5 ' + p[6] + ': ' + r.status + ', väntat ' + p[5]); });
      console.log('  provaBrak5: ' + P.length + ' prov (9/6 underkänns där 1 1/2 krävs, luckan godtar 2)');
    }
  }

  // ── facit ur innehållsfilen, tolkat oberoende av momentfilen ──
  const T = las('doc/innehall/k2-d5-addsub-brak-k1.md', 'd5');
  const ENH = /\s+(km|kg|dl|mil|liter|m|pizzor|minuter)$/;
  const FAK = /\((\d+) · (\d+)\)\/\((\d+) · (\d+)\)/g;
  function radFacit(l){
    let m = /\(☐ = (\d+)\)/.exec(l); const luck = m ? m[1] : null;
    l = l.replace(/^- [a-z]\)\s*/, '').replace(/^\*\*\d+\.\*\*\s*/, '').replace(/\s+\(.*\)\s*$/, '').trim();
    const delar = l.split(' = '), forsta = delar[0], sista = delar[delar.length - 1].replace(ENH, '').trim();
    const fak = []; let f; FAK.lastIndex = 0; while((f = FAK.exec(delar[1] || ''))){ if(f[2] !== f[4]) F('facit: faktorn i ' + f[0]); fak.push(f[1] + '/' + f[3] + '·' + f[2]); }
    return { svar: luck || sista, forsta: forsta, fak: fak, luck: !!luck };
  }
  function facit(mom, rubrik){
    const i = T.indexOf('# Moment ' + mom), j = T.indexOf('\n# ', i + 5), sek = T.slice(i, j < 0 ? T.indexOf('\n---', i) : j);
    let blk;
    if(rubrik === 'Test'){ const a = sek.indexOf('### Facit Test 1'); blk = sek.slice(a, sek.indexOf('\n## ', a)); }
    else {
      const n = rubrik[0], v = rubrik[1], a = sek.indexOf('### Facit Blad ' + n), b = sek.indexOf('\n#', a + 5);
      const fb = sek.slice(a, b < 0 ? undefined : b), s0 = fb.indexOf('**Blad ' + n + v + '**'), s1 = fb.indexOf('**Blad ', s0 + 5);
      blk = fb.slice(s0, s1 < 0 ? undefined : s1);
    }
    const ut = [];
    blk.split('\n').forEach(l => { l = l.trim(); if(/^- [a-z]\)/.test(l) || (/^\*\*\d+\.\*\* /.test(l) && / = /.test(l))) ut.push(radFacit(l)); });
    return ut;
  }
  // ── svaren ur momentfilen, i ordning ──
  const txt = o => o.t === 0 ? String(o.hel) : (o.hel ? o.hel + ' ' : '') + o.t + '/' + o.n;
  function modell(b){
    const ut = [];
    b.grupper.forEach(gr => {
      if(gr.loggStore !== 'k2' || !gr.logg) F(b.titel + ': grupp utan löv/store');
      gr.rader.forEach(r => {
        if(r.typ === 'brakSvar'){
          if(r.steg && gr.mellanled !== 'kravt' && gr.rader.every(x => x.steg)) F('uppställningsgrupp utan kravet i datan: ' + gr.rubrik);
          ut.push({ svar: txt(r.svar), forsta: r.uttryck != null ? r.uttryck : r.kontroll != null ? r.kontroll : null,
                    fak: r.steg ? r.steg.termer.filter(x => x.f !== 1).map(x => x.t + '/' + x.n + '·' + x.f) : null, luck: false,
                    las: r.uttryck == null });   // lästalets "Svar: ▢" och frågan: facits räkning visas inte på raden
        }
        else if(r.typ === 'lucka') ut.push({ svar: String(r.svar[0]), forsta: null, fak: null, luck: true });
        else if(r.typ === 'flerled') r.led.forEach(l => { if(l.form !== 'decimal') F('ruta ' + l.form); ut.push({ svar: String(l.svar), forsta: r.vansterText != null ? r.vansterText : null, fak: null }); });
        else if(r.typ === 'formKedja' || r.typ === 'blandKedja') ut.push({ svar: r.facitSvar, forsta: r.rk.text, fak: null });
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
  const LOV = ['brak-add:rakna', 'brak-sub:heltal', 'brak-sub:rakna'], ID = ['as-add', 'as-heltal', 'as-sub'];
  const DR = [{ sida: 'ak7-k2-ram.html', ko: 'brak-add', formaga: 'rakna' }, null, { sida: 'ak7-k2-ram.html', ko: 'brak-sub', formaga: 'rakna' }];
  const TID = ['add1', 'heltal1', 'sub1'], POOLANTAL = [29, 7, 40];
  let tot = 0;
  AS.momenten().forEach((D, mi) => {
    const k = String(mi + 1); let n = 0;
    if(D.idn().join() !== '1A,1B,2A,2B,3A,3B') F(D.MOMENT.titel + ': bladen ' + D.idn());
    if(D.MOMENT.nod !== LOV[mi] || D.MOMENT.nivaPrefix !== 'k2d5' || D.MOMENT.nivaId !== ID[mi]) F(D.MOMENT.titel + ': nod/prefix/id');
    if(JSON.stringify(D.drill) !== JSON.stringify(DR[mi])) F(D.MOMENT.titel + ': drill ' + JSON.stringify(D.drill));
    const lista = ['1A', '1B', '2A', '2B', '3A', '3B'].map(id => [id, D.blad(id)]).concat([['Test', AS.test(TID[mi])]]);
    lista.forEach(([id, b]) => {
      if(!b) return F('Moment ' + k + ' ' + id + ' saknas');
      b.grupper.forEach(gr => { if(gr.logg !== LOV[mi]) F('Moment ' + k + ' ' + id + ' fel löv ' + gr.logg); });
      if(id[0] === '3' && !(b.kanGenerera && typeof b.nyttBlad === 'function')) F('Moment ' + k + ' ' + id + ': ingen "Nytt blad"');
      if(id[0] !== '3' && b.kanGenerera) F('Moment ' + k + ' ' + id + ': "Nytt blad" utanför Blad 3');
      const fa = facit(k, id), mo = modell(b);
      if(fa.length !== mo.length) F('Moment ' + k + ' ' + id + ': ' + mo.length + ' svar i filen, ' + fa.length + ' i facit (' + mo.map(x => x.svar).join(' ') + ' | ' + fa.map(x => x.svar).join(' ') + ')');
      else fa.forEach((f, i) => {
        const m = mo[i];
        if(norm(f.svar) !== norm(m.svar)) F('Moment ' + k + ' ' + id + ' svar ' + (i + 1) + ': fil ' + m.svar + ', facit ' + f.svar);
        if(m.forsta != null && !f.luck && norm(f.forsta) !== norm(m.forsta)) F('Moment ' + k + ' ' + id + ' svar ' + (i + 1) + ': uttrycket ' + m.forsta + ', facit ' + f.forsta);
        if(m.fak && m.fak.join() !== f.fak.join()) F('Moment ' + k + ' ' + id + ' svar ' + (i + 1) + ': uppställningen ' + m.fak.join(' ') + ', facit ' + f.fak.join(' '));
        if(!m.fak && !m.las && f.fak.length) F('Moment ' + k + ' ' + id + ' svar ' + (i + 1) + ': facit har förlängning men raden ingen uppställning');
      });
      console.log('  Moment ' + k + ' ' + id.padEnd(4) + ' ' + String(mo.length).padStart(2) + ' delupg (' + b.grupper.length + ' uppgifter)');
      n += mo.length;
    });
    // poolen och "Nytt blad"
    const pool = D.pool(), ptxt = pool.map(p => AS.rkText(p.tal));
    if(pool.length !== POOLANTAL[mi]) F(D.MOMENT.titel + ': poolen ' + pool.length + ', filen ' + POOLANTAL[mi]);
    if(ptxt.some(t => AS.LAN.indexOf(t) >= 0)) F(D.MOMENT.titel + ': lån i poolen');
    let nya = 0;
    ['A', 'B'].forEach(v => {
      let forra = D.blad('3' + v);
      for(let i = 0; i < 200; i++){
        const ny = D.nyttBlad3(v, forra), gr = ny.grupper.filter(g => g.rk)[0], gf = forra.grupper.filter(g => g.rk)[0];
        if(gr.rader.length !== gf.rader.length) F(D.MOMENT.titel + ' 3' + v + ': nytt blad har ' + gr.rader.length + ' rader');
        const t = gr.rader.map(r => r.rk.text), ft = gf.rader.map(r => r.rk.text);
        if(t.some(x => ptxt.indexOf(x) < 0)) F(D.MOMENT.titel + ' 3' + v + ': tal utanför poolen');
        if(new Set(t).size !== t.length) F(D.MOMENT.titel + ' 3' + v + ': samma tal två gånger');
        if(pool.length > 2 * t.length && t.some(x => ft.indexOf(x) >= 0)) F(D.MOMENT.titel + ' 3' + v + ': tal från förra bladet');
        if(gr.logg !== LOV[mi] || gr.loggStore !== 'k2') F(D.MOMENT.titel + ' 3' + v + ': nytt blad fel löv');
        if(JSON.stringify(ny.grupper.filter(g => !g.rk)) !== JSON.stringify(D.blad('3' + v).grupper.filter(g => !g.rk))) F(D.MOMENT.titel + ' 3' + v + ': resten av bladet ändrat');
        forra = ny; nya++;
      }
    });
    console.log('  Moment ' + k + ' ' + D.MOMENT.titel + ': ' + n + ' delupg, pool ' + pool.length + ', ' + nya + ' nya blad prövade, nivaId ' + D.MOMENT.nivaId + ', drill ' + JSON.stringify(D.drill));
    tot += n;
  });
  if(tot !== 162) F('deluppgifter: ' + tot + ', innehållsfilen säger 162');
  console.log('  Tester: ' + AS.TESTER.map(t => t.id + ':' + t.titel).join(' | '));
  console.log(fel ? '✗ ' + fel + ' fel' : '✓ ' + tot + ' deluppgifter stämmer mot facit (svar, uttryck, uppställning); pooler, nytt blad, löv, store, spärr och gamla adresser rätt');
  return fel;
}

/* ── d6 Multiplikation med bråk (order Joachim 2026-12-23, "Bygg om Bråk d6 i k1-formatet") ── */
function d6(){
  const store = {};
  global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  require(path.join(ROOT, 'js/motor/blad/blad-k2-d6-moment.js'));
  const MB = global.BLAD_K2_MB;
  let fel = 0; const F = m => { fel++; console.log('  ✗ ' + m); };
  if(!MB){ console.log('✗ BLAD_K2_MB saknas'); return 1; }
  // spärrens översättning (generöst, bara tillägg): ingen gammal nyckel → ingen ny; var och en av de fyra flikarna öppnar Blad 3
  if('k2d6_naddNiva3_mb-mult' in store) F('spärren: satt utan gammal nyckel');
  ['heltal', 'brakbrak', 'blandad', 'storatal'].forEach(f => {
    Object.keys(store).forEach(k => delete store[k]);
    store['brak6_naddNiva2_' + f] = '1'; MB.oversattSparren();
    if(store['k2d6_naddNiva3_mb-mult'] !== '1') F('spärren: ' + f + ' inte översatt');
    if(store['brak6_naddNiva2_' + f] !== '1') F('spärren: gammal nyckel ändrad');
  });
  // gamla adresser (nivån ur brak6_niva_<flik>)
  Object.keys(store).forEach(k => delete store[k]);
  const ga1 = JSON.stringify(['uppgift:1', 'uppgift:2:3', 'uppgift:3', 'uppgift:4', 'uppgift:5', 'film:1'].map(v => MB.gammalAdress(v)));
  if(ga1 !== JSON.stringify([{moment:'mb-mult',blad:'1A'},{moment:'mb-mult',blad:'1A'},{moment:'mb-mult',blad:null},{moment:'mb-mult',blad:'1A'},null,null])) F('gamla adresser nivå 1: ' + ga1);
  store['brak6_niva_heltal'] = '2'; store['brak6_niva_brakbrak'] = '2'; store['brak6_niva_blandad'] = '2'; store['brak6_niva_storatal'] = '2';
  const ga2 = JSON.stringify(['uppgift:1', 'uppgift:2', 'uppgift:3', 'uppgift:4'].map(v => MB.gammalAdress(v)));
  if(ga2 !== JSON.stringify([{moment:'mb-mult',blad:'3A'},{moment:'mb-mult',blad:'3A'},{moment:'mb-mult',blad:null},{moment:'mb-mult',blad:'3A'}])) F('gamla adresser nivå 2: ' + ga2);

  // bladkärnans provaBrak5 (ur blad-karna-b.js, utan sida): 6/15 underkänns där 2/5 krävs
  {
    const k = fs.readFileSync(path.join(ROOT, 'js/motor/blad/blad-karna-b.js'), 'utf8').replace(/\r\n/g, '\n');
    const a = k.indexOf('function provaBrak5('), b = k.indexOf('window.provaBrak5 = provaBrak5;');
    if(a < 0 || b < 0) F('provaBrak5 saknas i bladkärnan');
    else {
      const pb = new Function(k.slice(a, b) + '\nreturn provaBrak5;')();
      const P = [[{hel:0,t:2,n:5}, '', '6', '15', 'fel', '6/15 där 2/5 krävs'], [{hel:0,t:2,n:5}, '', '2', '5', 'ratt', '2/5'],
                 [{hel:2,t:2,n:11}, '', '24', '11', 'fel', '24/11 där 2 2/11 krävs'], [{hel:2,t:2,n:11}, '2', '2', '11', 'ratt', '2 2/11'],
                 [{hel:1,t:2,n:3}, '1', '6', '9', 'fel', '1 6/9 där 1 2/3 krävs'], [{hel:60,t:0,n:1}, '60', '', '', 'ratt', 'andelen 60'],
                 [{hel:10,t:0,n:1}, '', '350', '35', 'fel', '350/35 där 10 krävs']];
      P.forEach(p => { const r = pb(p[0], p[1], p[2], p[3], false); if(r.status !== p[4]) F('provaBrak5 ' + p[5] + ': ' + r.status + ', väntat ' + p[4]); });
      console.log('  provaBrak5: ' + P.length + ' prov (6/15 underkänns där 2/5 krävs)');
    }
    // de fyra d6-raderna står i bladkärnan (dagens d6-rader, flyttade)
    ['mulHeltal', 'mulAndel', 'mulBrak', 'mulEkvation'].forEach(t => { if(k.indexOf("rad.typ === '" + t + "'") < 0) F('bladkärnan saknar raden ' + t); });
  }

  // ── facit ur innehållsfilen, tolkat oberoende av momentfilen ──
  const T = las('doc/innehall/k2-d6-mult-brak-k1.md', 'd6');
  const ENH = /\s+(kg|elever|dl|m|liter|kr|km)$/;
  function radFacit(l){
    l = l.replace(/^- [a-z]\)\s*/, '').replace(/^\*\*\d+\.\*\*\s*/, '').replace(/\s+\(kontroll:.*\)\s*$/, '').trim();
    let m = /^(.*) = .*: (sant|falskt)$/.exec(l);
    if(m) return { svar: m[2] === 'sant' ? 'Sant' : 'Falskt', forsta: m[1], led: [] };
    m = /^(.*), x = (.*)$/.exec(l);
    if(m) return { svar: m[2], forsta: m[1], led: [] };
    const delar = l.split(' = ');
    return { svar: delar[delar.length - 1].replace(ENH, '').trim(), forsta: delar[0], led: delar.slice(1, -1) };
  }
  function facit(rubrik){
    const i = T.indexOf('# Moment 1'), sek = T.slice(i, T.indexOf('\n---', i));
    let blk;
    if(rubrik === 'Test'){ const a = sek.indexOf('### Facit Test 1'); blk = sek.slice(a, sek.indexOf('\n## ', a)); }
    else {
      const n = rubrik[0], v = rubrik[1], a = sek.indexOf('### Facit Blad ' + n), b = sek.indexOf('\n#', a + 5);
      const fb = sek.slice(a, b < 0 ? undefined : b), s0 = fb.indexOf('**Blad ' + n + v + '**'), s1 = fb.indexOf('**Blad ', s0 + 5);
      blk = fb.slice(s0, s1 < 0 ? undefined : s1);
    }
    const ut = [];
    blk.split('\n').forEach(l => { l = l.trim(); if(/^- [a-z]\)/.test(l) || (/^\*\*\d+\.\*\* /.test(l) && / = /.test(l))) ut.push(radFacit(l)); });
    return ut;
  }
  // ── svaren ur momentfilen, i ordning; mellanledet räknat ur raden som facit skriver det ──
  const txt = o => o.t === 0 ? String(o.hel) : (o.hel ? o.hel + ' ' : '') + o.t + '/' + o.n;
  function modell(b){
    const ut = [];
    b.grupper.forEach(gr => {
      if(gr.loggStore !== 'k2' || gr.logg !== 'brak-mult-rakna:rakna') F(b.titel + ': grupp utan löv/store');
      gr.rader.forEach(r => {
        if(r.typ === 'mulHeltal') ut.push({ svar: txt(r.svar), forsta: r.h + ' · ' + r.t + '/' + r.n, led: ['(' + r.h + ' · ' + r.t + ')/' + r.n, (r.h * r.t) + '/' + r.n] });
        else if(r.typ === 'mulAndel') ut.push({ svar: txt(r.svar), forsta: r.t + '/' + r.n + ' av ' + r.N, led: ['(' + r.t + ' · ' + r.N + ')/' + r.n, (r.t * r.N) + '/' + r.n] });
        else if(r.typ === 'mulBrak') ut.push({ svar: txt(r.svar), forsta: r.t1 + '/' + r.n1 + (r.ord === 'av' ? ' av ' : ' · ') + r.t2 + '/' + r.n2,
                                               led: ['(' + r.t1 + ' · ' + r.t2 + ')/(' + r.n1 + ' · ' + r.n2 + ')', (r.t1 * r.t2) + '/' + (r.n1 * r.n2)] });
        else if(r.typ === 'mulEkvation') ut.push({ svar: txt(r.svar), forsta: r.uttryck, led: null });
        else if(r.typ === 'brakSvar') ut.push({ svar: txt(r.svar), forsta: r.uttryck != null ? r.uttryck : r.kontroll, led: null });
        else if(r.typ === 'flerled'){ if(r.led.length !== 1 || r.led[0].form !== 'decimal') F('ruta ' + JSON.stringify(r.led)); ut.push({ svar: String(r.led[0].svar), forsta: r.kontroll, led: null }); }
        else if(r.typ === 'valruta'){
          if(!r.matte || r.alt.join() !== 'Sant,Falskt' || r.ratt.length !== 1 || r.flera) F('Sant / Falskt: ' + JSON.stringify(r));
          ut.push({ svar: r.ratt[0], forsta: r.fraga, led: null });
        }
        else F('okänd radtyp ' + r.typ);
      });
    });
    return ut;
  }
  const D = MB.momenten()[0];
  let n = 0, sf = 0;
  if(D.idn().join() !== '1A,1B,2A,2B,3A,3B') F('bladen ' + D.idn());
  if(D.MOMENT.nod !== 'brak-mult-rakna:rakna' || D.MOMENT.nivaPrefix !== 'k2d6' || D.MOMENT.nivaId !== 'mb-mult' || D.MOMENT.roll !== 'karna') F('nod/prefix/id/roll');
  if(JSON.stringify(D.drill) !== JSON.stringify({ sida: 'ak7-k2-ram.html', ko: 'brak-mult-rakna', formaga: 'rakna' })) F('drill ' + JSON.stringify(D.drill));
  if(MB.momenten().length !== 1) F('momenten: ' + MB.momenten().length);
  const lista = ['1A', '1B', '2A', '2B', '3A', '3B'].map(id => [id, D.blad(id)]).concat([['Test', MB.test('mult1')]]);
  lista.forEach(([id, b]) => {
    if(!b) return F(id + ' saknas');
    const fa = facit(id), mo = modell(b);
    if(fa.length !== mo.length) F(id + ': ' + mo.length + ' svar i filen, ' + fa.length + ' i facit (' + mo.map(x => x.svar).join(' ') + ' | ' + fa.map(x => x.svar).join(' ') + ')');
    else fa.forEach((f, i) => {
      const m = mo[i];
      if(f.svar !== m.svar) F(id + ' svar ' + (i + 1) + ': fil ' + m.svar + ', facit ' + f.svar);
      if(f.forsta !== m.forsta) F(id + ' svar ' + (i + 1) + ': uttrycket ' + m.forsta + ', facit ' + f.forsta);
      if(m.led && (f.led[0] !== m.led[0] || (f.led[1] !== m.led[1] && !(f.led.length === 1 && m.led[1] === f.svar)))) F(id + ' svar ' + (i + 1) + ': mellanledet ' + m.led.join(' = ') + ', facit ' + f.led.join(' = '));
    });
    console.log('  ' + id.padEnd(4) + ' ' + String(mo.length).padStart(2) + ' delupg (' + b.grupper.length + ' uppgifter)');
    n += mo.length; sf += mo.filter(x => x.svar === 'Sant' || x.svar === 'Falskt').length;
  });
  if(sf !== 34) F('Sant / Falskt: ' + sf + ' rader, innehållsfilen har 34');
  if(n !== 131) F('deluppgifter: ' + n + ', innehållsfilen säger 131');
  console.log('  Tester: ' + MB.TESTER.map(t => t.id + ':' + t.titel).join(' | '));
  console.log(fel ? '✗ ' + fel + ' fel' : '✓ ' + n + ' deluppgifter stämmer mot facit (svar, uttryck, mellanled, Sant / Falskt); löv, store, drill, spärr och gamla adresser rätt');
  return fel;
}

function d7(){
  require(path.join(ROOT, 'js/motor/blad/blad-k2-d7-moment.js'));
  const DB = global.BLAD_K2_DB;
  let fel = 0; const F = m => { fel++; console.log('  ✗ ' + m); };
  if(!DB){ console.log('✗ BLAD_K2_DB saknas'); return 1; }
  // den gamla adressen: navramens uppgift:1[:<grupp>] → momentet där gruppen står nu
  const ga = JSON.stringify(['uppgift:1', 'uppgift:1:1', 'uppgift:1:2', 'uppgift:1:3', 'uppgift:1:4', 'uppgift:1:5', 'uppgift:1:6', 'uppgift:2', 'film:1'].map(v => DB.gammalAdress(v)));
  const gaV = JSON.stringify([['db-bh','1A'],['db-bh','1A'],['db-hb','1A'],['db-bb','1A'],['db-bh','1B'],['db-hb','1B'],['db-bb','1B']].map(x => ({ moment: x[0], blad: x[1] })).concat([null, null]));
  if(ga !== gaV) F('gamla adresser: ' + ga);
  // bladkärnans provaBrak5 och de tre d7-raderna
  {
    const k = fs.readFileSync(path.join(ROOT, 'js/motor/blad/blad-karna-b.js'), 'utf8').replace(/\r\n/g, '\n');
    const a = k.indexOf('function provaBrak5('), b = k.indexOf('window.provaBrak5 = provaBrak5;');
    const pb = new Function(k.slice(a, b) + '\nreturn provaBrak5;')();
    const P = [[{hel:0,t:1,n:3}, '', '2', '6', 'fel', '2/6 där 1/3 krävs'], [{hel:0,t:1,n:3}, '', '1', '3', 'ratt', '1/3'],
               [{hel:0,t:3,n:1}, '', '3', '1', 'ratt', '3/1 (bråket uppochner)'], [{hel:0,t:10,n:3}, '', '20', '6', 'fel', '20/6 där 10/3 krävs'],
               [{hel:3,t:1,n:3}, '3', '1', '3', 'ratt', '3 1/3'], [{hel:3,t:1,n:3}, '', '10', '3', 'fel', '10/3 där 3 1/3 krävs'], [{hel:6,t:0,n:1}, '6', '', '', 'ratt', '6']];
    P.forEach(p => { const r = pb(p[0], p[1], p[2], p[3], false); if(r.status !== p[4]) F('provaBrak5 ' + p[5] + ': ' + r.status + ', väntat ' + p[4]); });
    ['divBH', 'divHB', 'divBB'].forEach(t => { if(k.indexOf("rad.typ === '" + t + "'") < 0) F('bladkärnan saknar raden ' + t); });
    console.log('  provaBrak5: ' + P.length + ' prov (2/6 underkänns där 1/3 krävs)');
  }
  // ── facit och uppgiftstext ur innehållsfilen, tolkat oberoende av momentfilen ──
  const T = las('doc/innehall/k2-d7-div-brak-k1.md', 'd7');
  const ENH = /\s+(liter|kg|glas|bitar|påsar|varv|mått)$/;
  const MOMNR = { 'db-bh': 1, 'db-hb': 2, 'db-bb': 3 };
  function sektion(nr){ const i = T.indexOf('# Moment ' + nr + ' '), j = nr < 3 ? T.indexOf('# Moment ' + (nr + 1) + ' ') : T.indexOf('\n---', i); return T.slice(i, j); }
  function blockFacit(sek, id){
    let blk;
    if(id === 'Test'){ const a = sek.indexOf('### Facit Test 1'); blk = sek.slice(a, sek.indexOf('\n## ', a)); }
    else {
      const n = id[0], v = id[1], a = sek.indexOf('### Facit Blad ' + n), b = sek.indexOf('\n#', a + 5);
      const fb = sek.slice(a, b < 0 ? undefined : b), s0 = fb.indexOf('**Blad ' + n + v + '**'), s1 = fb.indexOf('**Blad ', s0 + 5);
      blk = fb.slice(s0, s1 < 0 ? undefined : s1);
    }
    return blk.split('\n').map(l => l.trim()).filter(l => /^- [a-z]\) /.test(l) || /^\*\*\d+\.\*\* .* = /.test(l))
      .map(l => l.replace(/^- [a-z]\)\s*/, '').replace(/^\*\*\d+\.\*\*\s*/, ''));
  }
  function blockText(sek, id){
    const rub = id === 'Test' ? /^## .*, Test 1$/m : new RegExp('^## Blad ' + id + '$', 'm');
    const m = rub.exec(sek), a = m.index + m[0].length, b = sek.indexOf('\n### ', a), c = sek.indexOf('\n## ', a);
    const blk = sek.slice(a, [b, c].filter(x => x > 0).sort((x, y) => x - y)[0]);
    return blk.split('\n').filter(l => /^\*\*\d+\.\*\* /.test(l)).map(l => l.replace(/^\*\*\d+\.\*\*\s*/, '').replace(/\s*\[[^\]]*\]\s*$/, ''));
  }
  const txt = o => o.t === 0 ? String(o.hel) : (o.hel ? o.hel + ' ' : '') + o.t + '/' + o.n;
  // facit-raden → { forsta, enheter } (enheter: rutornas svar i ordning, som facit skriver dem)
  function tolka(l){
    const d = l.replace(ENH, '').split(' = ').map(x => x.trim());
    let m;
    if((m = /^\((\d+)\/(\d+)\)\/\((\d+)\/(\d+)\)$/.exec(d[0]))){
      const p = /^\((\d+\/\d+)\)\/\((\d+\/\d+)\)$/.exec(d[2]), r = /^\((\d+\/\d+)\)\/1$/.exec(d[3]);
      if(!p || !r || d[4] !== r[1]) return { forsta: d[0], enheter: ['?'] };
      return { forsta: d[0], enheter: [p[1], p[2], r[1], d[4]].concat(d.slice(5)) };
    }
    if(/^\(\d+\/\d+\)\/\d+$/.test(d[0]) || /^\d+\/\(\d+\/\d+\)$/.test(d[0])){
      const mult = d[1].split(' · ')[1], sista = d[d.length - 1];
      return { forsta: d[0], enheter: [mult].concat(/ /.test(sista) ? [d[d.length - 2], sista] : [sista]) };
    }
    return { forsta: d[0], enheter: [d[d.length - 1]] };   // lästalet: räkningen och svaret
  }
  function modell(b, mid){
    const ut = [];
    b.grupper.forEach(gr => {
      if(gr.loggStore !== 'k2' || gr.logg !== DB.LOV[mid.slice(3)]) F(b.titel + ': grupp utan löv/store');
      gr.rader.forEach(r => {
        if(r.typ === 'divBH') ut.push({ forsta: '(' + r.t + '/' + r.n + ')/' + r.h, enheter: r.enheter.map(txt) });
        else if(r.typ === 'divHB') ut.push({ forsta: r.h + '/(' + r.t + '/' + r.n + ')', enheter: r.enheter.map(txt) });
        else if(r.typ === 'divBB') ut.push({ forsta: '(' + r.a + '/' + r.b + ')/(' + r.c + '/' + r.d + ')', enheter: r.enheter.map(txt) });
        else if(r.typ === 'brakSvar') ut.push({ forsta: r.kontroll, enheter: [txt(r.svar)] });
        else if(r.typ === 'flerled'){ if(r.led.length !== 1 || r.led[0].form !== 'decimal') F('ruta ' + JSON.stringify(r.led)); ut.push({ forsta: r.kontroll, enheter: [String(r.led[0].svar)] }); }
        else F('okänd radtyp ' + r.typ);
      });
    });
    return ut;
  }
  let n = 0, enh = 0;
  const MOM = DB.momenten(), LOVV = ['brak-div-bh:rakna', 'brak-div-hb:rakna', 'brak-div-bb:rakna'], DR = ['brak-div-bh', 'brak-div-hb', 'brak-div-bb'];
  if(MOM.length !== 3) F('momenten: ' + MOM.length);
  MOM.forEach((D, i) => {
    const MO = D.MOMENT, nr = MOMNR[MO.nivaId], sek = sektion(nr);
    if(D.idn().join() !== '1A,1B,2A,2B,3A,3B') F(MO.titel + ': bladen ' + D.idn());
    if(MO.nod !== LOVV[i] || MO.nivaPrefix !== 'k2d7' || MO.roll !== 'fordjupning') F(MO.titel + ': nod/prefix/roll');
    if(JSON.stringify(D.drill) !== JSON.stringify({ sida: 'ak7-k2-ram.html', ko: DR[i], formaga: 'rakna' })) F(MO.titel + ': drill ' + JSON.stringify(D.drill));
    const t = DB.TESTER[i];
    if(!t || t.moment !== MO.nivaId) F(MO.titel + ': testet');
    const lista = ['1A', '1B', '2A', '2B', '3A', '3B'].map(id => [id, D.blad(id)]).concat([['Test', DB.test(t.id)]]);
    const rad = [];
    lista.forEach(([id, b]) => {
      if(!b) return F(MO.titel + ' ' + id + ' saknas');
      const fa = blockFacit(sek, id).map(tolka), mo = modell(b, MO.nivaId), namn = MO.titel + ' ' + id;
      if(fa.length !== mo.length) F(namn + ': ' + mo.length + ' rader i filen, ' + fa.length + ' i facit');
      else fa.forEach((f, j) => {
        const m = mo[j];
        if(f.forsta !== m.forsta) F(namn + ' rad ' + (j + 1) + ': uttrycket ' + m.forsta + ', facit ' + f.forsta);
        if(f.enheter.join(' | ') !== m.enheter.join(' | ')) F(namn + ' rad ' + (j + 1) + ': rutorna ' + m.enheter.join(' | ') + ', facit ' + f.enheter.join(' | '));
      });
      // rubrikerna ordagrant mot uppgiftsdelen
      const tx = blockText(sek, id);
      if(tx.length !== b.grupper.length) F(namn + ': ' + b.grupper.length + ' uppgifter, uppgiftsdelen har ' + tx.length);
      else tx.forEach((r, j) => { if(r !== b.grupper[j].rubrik) F(namn + ' uppgift ' + (j + 1) + ': rubriken "' + b.grupper[j].rubrik + '", filen "' + r + '"'); });
      // metodexemplet: Bråk ÷ bråk Blad 1A och 1B, inte annars
      const ex = b.grupper.filter(g => g.divExempel).map(g => JSON.stringify(g.divExempel));
      const vantat = nr === 3 && (id === '1A' || id === '1B') ? [JSON.stringify({ a: 1, b: 2, c: 3, d: 4 })] : [];
      if(ex.join() !== vantat.join()) F(namn + ': metodexemplet ' + (ex.join() || 'saknas'));
      rad.push(id + ' ' + mo.length); n += mo.length; enh += mo.reduce((s, x) => s + x.enheter.length, 0);
    });
    console.log('  ' + MO.titel + ' (' + MO.nivaId + '): ' + rad.join(', '));
  });
  if(n !== 62) F('deluppgifter: ' + n + ', innehållsfilen säger 62');
  console.log(fel ? '✗ ' + fel + ' fel' : '✓ ' + n + ' deluppgifter (' + enh + ' svarsenheter) stämmer mot facit (uttryck, rutor, blandad form, lästal), rubrikerna ordagrant; löv, store, drill och den gamla adressen rätt');
  return fel;
}

console.log('SPEC-FUZZ K2-MOMENT — Bråk d1–d7 i k1-formatet, momentfilerna mot innehållsfilernas facit\n');
console.log('d1 Andel och antal');
const f1 = d1();
console.log('\nd2 Byta form');
const f2 = d2();
console.log('\nd3 Förlänga och förkorta');
const f3 = d3();
console.log('\nd4 Jämföra bråk');
const f4 = d4();
console.log('\nd5 Addition och subtraktion med bråk');
const f5 = d5();
console.log('\nd6 Multiplikation med bråk');
const f6 = d6();
console.log('\nd7 Division med bråk');
const f7 = d7();
const brott = f1 + f2 + f3 + f4 + f5 + f6 + f7;
console.log('\n' + (brott ? '✗ SPEC-FUZZ K2-MOMENT RÖD: ' + brott + ' brott' : '✓ SPEC-FUZZ K2-MOMENT GRÖN'));
process.exit(brott ? 1 : 0);
