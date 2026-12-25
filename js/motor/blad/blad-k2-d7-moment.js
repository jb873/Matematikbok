/* blad-k2-d7-moment.js — BRÅK D7 DIVISION MED BRÅK I K1-FORMATET (åk 7, kapitel 2 Bråk, delkapitel 7). Order Joachim
   2026-12-24, "Bygg om Bråk d7 i k1-formatet", som d1–d6: tre moment, ett per löv (beslut C), Blad 1–3 i A och B och
   "<Moment>, Test 1" i varje.
     Dividera bråk med heltal              (moment-id db-bh)  lövet brak-div-bh:rakna  metodträning divBrakHeltalEngine
     Dividera heltal med bråk              (moment-id db-hb)  lövet brak-div-hb:rakna  metodträning divHeltalBrakEngine
     Dividera bråk med bråk  (moment-id db-bb)  lövet brak-div-bb:rakna  metodträning divBrakBrakEngine
   Alla tre är fördjupning i åk 7 (F-märket ur taxonomin: arskursRelevans ak7 fordjupning, ak8 mal). Blad 1 Metod (A och
   B), Blad 2 Lästal, Blad 3 Svårare. Invertera (brak-div-inv:rakna) och Skriva reciprok (brak-div-reciprok:rakna) ingår
   inte (reciprok är mål först i åk 8): löven och drillarna står kvar orörda; dagens blad har inga uppgifter på dem.
   INNEHÅLLET: doc/innehall/k2-d7-div-brak-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-23),
   ordagrant: uppgifterna, facit och rutorna. Joachims 18 uppgifter (dagens blad, "Division med bråk.docx", grupp 1–6) står
   där filen placerar dem: grupp 1 och 4 i Dividera bråk med heltal Blad 1A och 1B, grupp 2 och 5 i Dividera heltal med bråk, grupp 3 och 6 i
   Dividera bråk med bråk med metodexemplet 1/2 ÷ 3/4 överst. Kommentaren säger varifrån uppgiften kommer ("Joachims blad grupp n"
   = flyttad ur blad-k2-d7.js, hakparentesen är förlagan). Ändra innehållsfilen först, sedan här.
   SVARSRADERNA (bladkärnan b, blad-karna-b.js; dagens d7-rader, flyttade dit):
     divBH    (t/n)/h = t/n · [1/h] = [svaret]                    — två svarsenheter som i dag
     divHB    h/(t/n) = h · [n/t] = [svaret]                      — två svarsenheter som i dag
     divBB    femstegskedjan: eleven fyller steg 3–5 som i dag (produkterna, det förkortade bråket över 1, svaret)
     Svar över 1 (avvikelse 1, beslut 2026-12-23): bråket i enklaste form och sist blandad form ("= 10/3 = 3 1/3").
     brakSvar lästalens "Svar: ▢ liter" (bråkruta, enklaste form).  flerled  lästal med heltalssvar ("Svar: ▢ glas").
   Svaren i enklaste form; varje enhet rättas exakt (täljare och nämnare var för sig), så att 2/6 underkänns där 1/3 krävs.
   LOGGNINGEN: varje grupp loggar på momentets löv i kapitel 2:s store (loggStore 'k2' → MasteryK2), som dagens blad
   (som loggade på samma tre löv). Ingen evidens att flytta.
   SPÄRREN: NivaRad (k2d7_naddNiva<n>_<moment-id>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på Blad 2.
   Dagens sida hade ingen spärr: inga gamla nycklar.
   DE GAMLA ADRESSERNA (navramens index.html?visa=uppgift:1[:<grupp>], dagens enda blad med sex grupper): grupp 1–6 leder
   till momentet där gruppen står nu (Blad 1A för grupp 1–3, 1B för 4–6); utan grupp Dividera bråk med heltal Blad 1A (de 18
   uppgifterna delas lika, 6 per moment: det första).
   METODTRÄNINGEN: lövets befintliga drill i k2-ramen (?ko=<löv>&formaga=rakna), oförändrad.
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── RÄKNA MED BRÅK (exakt, heltal) ── */
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = b; b = a % b; a = t; } return a || 1; }
function red(t, n){ var g = gcd(t, n); return { t: t / g, n: n / g }; }
// Kanonisk (enklaste) blandad form av t/n, t ≥ 0: { hel, t, n }; heltal → { hel, t: 0, n: 1 }.
function kanonisk(t, n){
  var r = red(t, n), hel = Math.floor(r.t / r.n), rest = r.t - hel * r.n;
  return rest === 0 ? { hel: hel, t: 0, n: 1 } : { hel: hel, t: rest, n: r.n };
}
function enhetText(o){ return o.t === 0 ? '' + o.hel : (o.hel ? o.hel + ' ' : '') + o.t + '/' + o.n; }
// En term i texten: "3", "3/4", "1 3/4" → exakt bråk.
function termVarde(s){
  var m;
  if((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return { t: +m[1] * +m[3] + +m[2], n: +m[3] };
  if((m = /^(\d+)\/(\d+)$/.exec(s))) return { t: +m[1], n: +m[2] };
  if((m = /^(\d+)$/.exec(s))) return { t: +m[1], n: 1 };
  throw new Error('blad-k2-d7-moment: okänd term "' + s + '"');
}
// Lästalets räkning "1/2 ÷ 3", "6 ÷ 2/3" → exakt bråk (vänster till höger).
function kvot(u){
  var d = String(u).trim().split(/ (÷|·) /), v = termVarde(d[0]);
  for(var i = 1; i < d.length; i += 2){ var x = termVarde(d[i + 1]); v = d[i] === '÷' ? red(v.t * x.n, v.n * x.t) : red(v.t * x.t, v.n * x.n); }
  return v;
}
function lika(a, b){ return a.t * b.n === b.t * a.n; }
// Svaret ur filens facit, sista ledet: bråket i enklaste form, heltal eller "10/3 = 3 1/3" (enklaste form, sedan blandad).
function svarsEnheter(s){
  var delar = String(s).split(' = '), ut = delar.map(function(x){ var v = termVarde(x); return /^\d+ /.test(x) ? kanonisk(v.t, v.n) : (v.n === 1 ? { hel: v.t, t: 0, n: 1 } : { hel: 0, t: v.t, n: v.n }); });
  ut.forEach(function(o, i){ if(enhetText(o) !== delar[i]) throw new Error('blad-k2-d7-moment: "' + delar[i] + '" går inte att läsa som svar'); });
  return ut;
}

/* ── BYGGSTENAR (dagens d7-rader) ── */
// Dividera bråk med heltal: (t/n)/h = t/n · [1/h] = [svaret].
function bh(t, n, h, s){ return { typ: 'divBH', t: t, n: n, h: h, enheter: [{ hel: 0, t: 1, n: h }].concat(svarsEnheter(s)) }; }
// Dividera heltal med bråk: h/(t/n) = h · [n/t] = [svaret] (över 1 och inte heltal: [enklaste form] = [blandad form]).
function hb(h, t, n, s){ return { typ: 'divHB', h: h, t: t, n: n, enheter: [{ hel: 0, t: n, n: t }].concat(svarsEnheter(s)) }; }
// Dividera bråk med bråk, femstegskedjan: steg 3–5 (produkterna, förkortat över 1, svaret; över 1 och inte heltal: blandad form sist).
function bb(a, b, c, d, s){
  var sv = svarsEnheter(s);
  return { typ: 'divBB', a: a, b: b, c: c, d: d,
           enheter: [{ hel: 0, t: a * d, n: b * c }, { hel: 0, t: c * d, n: d * c }, sv[0]].concat(sv) };
}
// Lästalets "Svar: ▢ liter" (bråkruta, enklaste form; kontroll: facits räkning, prövas när filen laddas; ritas inte).
function ls(s, enhet, kontroll){ return { typ: 'brakSvar', svar: svarsEnheter(s)[0], enhet: enhet, kontroll: kontroll }; }
// Lästal med heltalssvar i den vanliga talrutan, enheten efter rutan.
function tal(v, enhet, kontroll){ return { typ: 'flerled', led: [ { form: 'decimal', svar: v, enhet: enhet } ], kontroll: kontroll }; }
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
// Grupp med metodexemplet överst (1/2 ÷ 3/4, färdigräknat, ordagrant ur Joachims blad).
function gx(rubrik, rader){ return { rubrik: rubrik, divExempel: { a: 1, b: 2, c: 3, d: 4 }, rader: rader }; }

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = { bh: { titel: 'Dividera bråk med heltal' }.titel, hb: { titel: 'Dividera heltal med bråk' }.titel, bb: { titel: 'Dividera bråk med bråk' }.titel };
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  bh1: { rubrik: 'Dividera bråktal med heltal: multiplicera med 1 genom heltalet.' }.rubrik,
  bh3: { rubrik: 'Dividera bråktal med heltal. Förkorta svaret.' }.rubrik,
  bhT: { rubrik: 'Dividera bråktal med heltal.' }.rubrik,
  hb1: { rubrik: 'Dividera heltal med bråktal: multiplicera med bråket uppochner.' }.rubrik,
  hb3: { rubrik: 'Dividera heltal med bråktal. Förkorta svaret.' }.rubrik,
  hbT: { rubrik: 'Dividera heltal med bråktal.' }.rubrik,
  bb:  { rubrik: 'Dividera bråktal med bråktal. Skriv femstegskedjan.' }.rubrik
};
var L = {
  bh2a1: { rubrik: 'En halv pizza delas lika mellan 3 personer. Hur stor del av hela pizzan får var och en?' }.rubrik,
  bh2a2: { rubrik: '3/4 liter saft hälls upp lika i 2 glas. Hur mycket saft blir det i varje glas?' }.rubrik,
  bh2b1: { rubrik: 'En tredjedel av en tårta delas lika mellan 4 personer. Hur stor del av hela tårtan får var och en?' }.rubrik,
  bh2b2: { rubrik: '2/3 kg godis delas lika i 4 påsar. Hur mycket godis blir det i varje påse?' }.rubrik,
  hb2a1: { rubrik: 'Moa fyller glas som rymmer 1/4 liter ur en kanna med 2 liter. Hur många glas kan hon fylla?' }.rubrik,
  hb2a2: { rubrik: 'Ett rep är 6 m långt. Det klipps i bitar som är 2/3 m långa. Hur många bitar blir det?' }.rubrik,
  hb2b1: { rubrik: 'Mjöl fylls i påsar på 1/2 kg. Hur många påsar blir det av 5 kg mjöl?' }.rubrik,
  hb2b2: { rubrik: 'Ett varv runt sjön är 3/4 km. Hur många varv springer Leo när han springer 6 km?' }.rubrik,
  bb2a1: { rubrik: 'Ett mått rymmer 1/4 dl. Hur många mått ryms i 3/4 dl?' }.rubrik,
  bb2b1: { rubrik: 'Ett band är 4/5 m långt. Hur många bitar på 2/5 m kan klippas av bandet?' }.rubrik
};
var E = { liter: { enhet: 'liter' }.enhet, kg: { enhet: 'kg' }.enhet, glas: { enhet: 'glas' }.enhet, bitar: { enhet: 'bitar' }.enhet,
          pasar: { enhet: 'påsar' }.enhet, varv: { enhet: 'varv' }.enhet, matt: { enhet: 'mått' }.enhet };

var MID = ['bh', 'hb', 'bb'];
var LOV = { bh: 'brak-div-bh:rakna', hb: 'brak-div-hb:rakna', bb: 'brak-div-bb:rakna' };
var ID = { bh: 'db-bh', hb: 'db-hb', bb: 'db-bb' };
var TESTID = { bh: 'bh1', hb: 'hb1', bb: 'bb1' };
var DRILL = {
  bh: { sida: 'ak7-k2-ram.html', ko: 'brak-div-bh', formaga: 'rakna' },
  hb: { sida: 'ak7-k2-ram.html', ko: 'brak-div-hb', formaga: 'rakna' },
  bb: { sida: 'ak7-k2-ram.html', ko: 'brak-div-bb', formaga: 'rakna' }
};
function dok(mid, blad){
  return { del: 'Del 7 Division med bråk', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'fördjupning', kalla: 'doc/innehall/k2-d7-div-brak-k1.md' };
}
// Bladets alla grupper loggar på momentets löv, i kapitel 2:s store.
function sheet(mid, id, grupper){
  grupper.forEach(function(gr){ gr.logg = LOV[mid]; gr.loggStore = 'k2'; });
  return { titel: NAMN[mid], dokument: dok(mid, id), grupper: grupper };
}

/* ═════════════ MOMENT 1 DIVIDERA BRÅK MED HELTAL ═════════════ */
var BLAD_BH = {
  '1A': function(){ return sheet('bh', '1A', [
    g(R.bh1, [ bh(1, 2, 3, '1/6'), bh(1, 3, 4, '1/12'), bh(1, 5, 3, '1/15') ]),      // 1 [Joachims blad grupp 1; RR B7:7, B7:8]
    g(R.bh1, [ bh(2, 5, 3, '2/15'), bh(3, 5, 2, '3/10') ])                            // 2 [RR B7:8, B7:9]
  ]); },
  '1B': function(){ return sheet('bh', '1B', [
    g(R.bh1, [ bh(1, 3, 6, '1/18'), bh(1, 7, 2, '1/14'), bh(1, 6, 4, '1/24') ]),     // 1 [Joachims blad grupp 4; RR B7:7, B7:8]
    g(R.bh1, [ bh(2, 7, 3, '2/21'), bh(4, 5, 2, '2/5') ])                             // 2 [RR B7:8, B7:9]
  ]); },
  '2A': function(){ return sheet('bh', '2A', [
    g(L.bh2a1, [ ls('1/6', null, '1/2 ÷ 3') ]),                                        // 1 [RR B7:10, B7:18]
    g(L.bh2a2, [ ls('3/8', E.liter, '3/4 ÷ 2') ])                                      // 2 [RR B7:10, B7:18]
  ]); },
  '2B': function(){ return sheet('bh', '2B', [
    g(L.bh2b1, [ ls('1/12', null, '1/3 ÷ 4') ]),                                       // 1 [RR B7:10, B7:18]
    g(L.bh2b2, [ ls('1/6', E.kg, '2/3 ÷ 4') ])                                         // 2 [RR B7:10, B7:18]
  ]); },
  '3A': function(){ return sheet('bh', '3A', [
    g(R.bh3, [ bh(6, 7, 3, '2/7'), bh(8, 9, 4, '2/9'), bh(9, 4, 3, '3/4'), bh(5, 6, 5, '1/6') ])     // 1 [RR B7:14, B7:15, B7:16]
  ]); },
  '3B': function(){ return sheet('bh', '3B', [
    g(R.bh3, [ bh(4, 5, 4, '1/5'), bh(9, 10, 3, '3/10'), bh(10, 3, 5, '2/3'), bh(6, 11, 2, '3/11') ])  // 1 [RR B7:14, B7:15, B7:16]
  ]); }
};

/* ═════════════ MOMENT 2 DIVIDERA HELTAL MED BRÅK ═════════════ */
var BLAD_HB = {
  '1A': function(){ return sheet('hb', '1A', [
    g(R.hb1, [ hb(2, 1, 3, '6'), hb(4, 1, 2, '8'), hb(5, 1, 4, '20') ]),              // 1 [Joachims blad grupp 2; RR B8:4]
    g(R.hb1, [ hb(2, 2, 3, '3'), hb(6, 3, 4, '8') ])                                  // 2 [RR B8:4, B8:8]
  ]); },
  '1B': function(){ return sheet('hb', '1B', [
    g(R.hb1, [ hb(3, 1, 5, '15'), hb(4, 1, 7, '28'), hb(6, 1, 6, '36') ]),            // 1 [Joachims blad grupp 5; RR B8:4]
    g(R.hb1, [ hb(4, 2, 5, '10'), hb(3, 3, 7, '7') ])                                 // 2 [RR B8:4, B8:8]
  ]); },
  '2A': function(){ return sheet('hb', '2A', [
    g(L.hb2a1, [ tal(8, E.glas, '2 ÷ 1/4') ]),                                         // 1 [RR B8:4, B8:8]
    g(L.hb2a2, [ tal(9, E.bitar, '6 ÷ 2/3') ])                                         // 2 [RR B8:4, B8:8]
  ]); },
  '2B': function(){ return sheet('hb', '2B', [
    g(L.hb2b1, [ tal(10, E.pasar, '5 ÷ 1/2') ]),                                       // 1 [RR B8:4, B8:8]
    g(L.hb2b2, [ tal(8, E.varv, '6 ÷ 3/4') ])                                          // 2 [RR B8:4, B8:8]
  ]); },
  '3A': function(){ return sheet('hb', '3A', [
    g(R.hb3, [ hb(2, 3, 5, '10/3 = 3 1/3'), hb(5, 2, 3, '15/2 = 7 1/2'), hb(4, 6, 7, '14/3 = 4 2/3') ])   // 1 [RR B8:8, B8:13]
  ]); },
  '3B': function(){ return sheet('hb', '3B', [
    g(R.hb3, [ hb(3, 4, 5, '15/4 = 3 3/4'), hb(7, 2, 3, '21/2 = 10 1/2'), hb(5, 10, 3, '3/2 = 1 1/2') ])  // 1 [RR B8:8, B8:13]
  ]); }
};

/* ═════════════ MOMENT 3 DIVIDERA BRÅK MED BRÅK ═════════════ */
var BLAD_BB = {
  '1A': function(){ return sheet('bb', '1A', [
    // 1 [Joachims blad grupp 3; RR B8:5, B8:6] (a: blandad form som sista steg, beslut 2026-12-23)
    gx(R.bb, [ bb(3, 4, 1, 5, '15/4 = 3 3/4'), bb(2, 3, 4, 5, '5/6'), bb(3, 7, 5, 8, '24/35') ])
  ]); },
  '1B': function(){ return sheet('bb', '1B', [
    // 1 [Joachims blad grupp 6; RR B8:5, B8:6] (c: blandad form som sista steg, beslut 2026-12-23)
    gx(R.bb, [ bb(3, 5, 6, 7, '7/10'), bb(7, 9, 4, 5, '35/36'), bb(9, 11, 2, 7, '63/22 = 2 19/22') ])
  ]); },
  '2A': function(){ return sheet('bb', '2A', [
    g(L.bb2a1, [ tal(3, E.matt, '3/4 ÷ 1/4') ])                                        // 1 [RR B8:4, B8:8]
  ]); },
  '2B': function(){ return sheet('bb', '2B', [
    g(L.bb2b1, [ tal(2, E.bitar, '4/5 ÷ 2/5') ])                                       // 1 [RR B8:4, B8:8]
  ]); },
  '3A': function(){ return sheet('bb', '3A', [
    g(R.bb, [ bb(5, 6, 2, 9, '15/4 = 3 3/4'), bb(4, 9, 2, 3, '2/3'), bb(7, 8, 7, 12, '3/2 = 1 1/2') ])     // 1 [RR B8:13, B8:14]
  ]); },
  '3B': function(){ return sheet('bb', '3B', [
    g(R.bb, [ bb(5, 12, 3, 8, '10/9 = 1 1/9'), bb(3, 10, 9, 20, '2/3'), bb(8, 15, 2, 5, '4/3 = 1 1/3') ])  // 1 [RR B8:13, B8:14]
  ]); }
};
var BLAD = { bh: BLAD_BH, hb: BLAD_HB, bb: BLAD_BB };

/* ── TESTEN ("## <Moment>, Test 1") ── */
var TEST = {
  bh1: function(){ return sheet('bh', 'Test 1', [
    g(R.bhT, [ bh(1, 4, 2, '1/8'), bh(4, 7, 2, '2/7') ])                              // 1 [RR B7:7, B7:14]
  ]); },
  hb1: function(){ return sheet('hb', 'Test 1', [
    g(R.hbT, [ hb(3, 1, 4, '12'), hb(2, 4, 5, '5/2 = 2 1/2') ])                       // 1 [RR B8:4, B8:8]
  ]); },
  bb1: function(){ return sheet('bb', 'Test 1', [
    g(R.bb, [ bb(2, 5, 3, 4, '8/15'), bb(5, 6, 1, 3, '5/2 = 2 1/2') ])                // 1 [RR B8:5, B8:13]
  ]); }
};
// Testets titel och dokument följer testet, inte bladen.
Object.keys(TEST).forEach(function(id){
  var f = TEST[id], mid = MID.filter(function(m){ return TESTID[m] === id; })[0];
  TEST[id] = function(){ var b = f(); b.titel = NAMN[mid] + ', ' + TESTNAMN.test; delete b.dokument; return b; };
});
var TESTER = MID.map(function(mid){ return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] }; });

/* ── KONTROLL NÄR FILEN LADDAS: varje grupp på momentets löv; varje rad räknad om: multiplikatorn (1/h, bråket
   uppochner), produkterna i femstegskedjan, svaret i enklaste form och, över 1 och inte heltal, blandad form sist (och
   bara då); lästalens räkning. ── */
function kolla(mid, namn, bl0){
  function fel(i, s){ throw new Error('blad-k2-d7-moment: ' + NAMN[mid] + ' ' + namn + ' uppgift ' + (i + 1) + ': ' + s); }
  var typ = { bh: 'divBH', hb: 'divHB', bb: 'divBB' }[mid];
  bl0.grupper.forEach(function(gr, i){
    if(gr.logg !== LOV[mid] || gr.loggStore !== 'k2') fel(i, 'fel löv');
    gr.rader.forEach(function(r){
      if(r.typ === 'brakSvar'){ if(!lika(kvot(r.kontroll), r.svar) || enhetText(r.svar) !== enhetText(kanonisk(r.svar.t, r.svar.n))) fel(i, r.kontroll); return; }
      if(r.typ === 'flerled'){ var k = kvot(r.kontroll); if(k.n !== 1 || k.t !== r.led[0].svar) fel(i, r.kontroll); return; }
      if(r.typ !== typ) fel(i, 'radtypen ' + r.typ);
      var en = r.enheter, v, mult, start;
      if(typ === 'divBH'){ v = red(r.t, r.n * r.h); mult = [{ hel: 0, t: 1, n: r.h }]; }
      else if(typ === 'divHB'){ v = red(r.h * r.n, r.t); mult = [{ hel: 0, t: r.n, n: r.t }]; }
      else { v = red(r.a * r.d, r.b * r.c); mult = [{ hel: 0, t: r.a * r.d, n: r.b * r.c }, { hel: 0, t: r.c * r.d, n: r.d * r.c }, { hel: 0, t: v.t, n: v.n }]; }
      start = mult.length;
      mult.forEach(function(m, j){ if(enhetText(en[j]) !== enhetText(m)) fel(i, 'steg ' + (j + 1) + ' är ' + enhetText(en[j])); });
      var forst = v.n === 1 ? { hel: v.t, t: 0, n: 1 } : { hel: 0, t: v.t, n: v.n };
      if(enhetText(en[start]) !== enhetText(forst)) fel(i, 'svaret ' + enhetText(en[start]) + ' är inte ' + enhetText(forst));
      var blandad = v.n !== 1 && v.t > v.n;
      if(blandad !== (en.length === start + 2)) fel(i, 'blandad form ' + (blandad ? 'saknas' : 'utan att svaret är över 1'));
      if(blandad && enhetText(en[start + 1]) !== enhetText(kanonisk(v.t, v.n))) fel(i, 'blandad form ' + enhetText(en[start + 1]));
    });
  });
}
MID.forEach(function(mid){ Object.keys(BLAD[mid]).forEach(function(k){ kolla(mid, k, BLAD[mid][k]()); }); });
MID.forEach(function(mid){ kolla(mid, 'Test 1', TEST[TESTID[mid]]()); });

/* ── DE GAMLA ADRESSERNA: index.html?visa=uppgift:1[:<grupp>] (navramens enda Uppgifter-rad, dagens blad med sex
   grupper). Grupp 1 och 4 → Dividera bråk med heltal, 2 och 5 → Dividera heltal med bråk, 3 och 6 → Dividera bråk med bråk (innehållsfilen,
   "Flyttat"): Blad 1A för grupp 1–3, 1B för 4–6. Utan grupp: Dividera bråk med heltal Blad 1A (de 18 uppgifterna delas lika, 6 per
   moment: det första). Annat → null (sidan visas som vanligt). ── */
function gammalAdress(visa){
  var m = /^uppgift:1(?::(\d+))?$/i.exec(String(visa || ''));
  if(!m) return null;
  var gr = m[1] ? parseInt(m[1], 10) : 1;
  if(gr < 1 || gr > 6) gr = 1;
  return { moment: ID[MID[(gr - 1) % 3]], blad: '1' + (gr <= 3 ? 'A' : 'B') };
}
function oversattSparren(){}   // dagens sida hade ingen spärr: inga gamla nycklar

function moment(mid){
  var B = BLAD[mid];
  /* Märket ur taxonomin (Momentsida.horisontLov på lövet): fördjupning i åk 7, mål i åk 8. */
  var MO = { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'fordjupning', nod: LOV[mid],
             nivaPrefix: 'k2d7', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
             blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) };
  return {
    MOMENT: MO,
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    drill: DRILL[mid]
  };
}
W.BLAD_K2_DB_BH = moment('bh');
W.BLAD_K2_DB_HB = moment('hb');
W.BLAD_K2_DB_BB = moment('bb');
W.BLAD_K2_DB = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K2_DB_BH, W.BLAD_K2_DB_HB, W.BLAD_K2_DB_BB]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  gammalAdress: gammalAdress, oversattSparren: oversattSparren, kvot: kvot
};
})();
