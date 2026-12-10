/* blad-k1-d8-metod.js — METODTRÄNINGEN för k1 Del 8 Avrundning och överslagsräkning (åk 7) (Joachim 2026-12-10).
   KÄLLA: doc/innehall/k1-d8-metodtraning.md (kontrollerad av ramverkschatten 2026-12-10).
   TRÄDET: två löv, ett per moment: Avrundning (avr-avrundning:begrepp) och Överslagsräkning (avr-overslag:rakna).
   Båda får sin bank ur källan: 8 uppgifter ordagrant, sedan nya tal efter källans talregler (NyaTal.medTalregel).
   Lövens id och noder ändras inte; allt loggar i k1-storen. Avrundningslövet öppnar inte längre ramens generator, och
   överslagslövet är inte längre "Kommer senare" (källans rad 9; kommer-flaggan och stubbdrillen är borttagna).
   FORMATEN är bladkärnans (blad-karna-b.js), som bladen (blad-k1-d8-moment.js): avrundningsregelns ruta (formkedjan
   med ≈ och decimaler) och överslagsraden (overslag, ledet rättas mot facits lista). RUBRIKERNA: avrundningens
   uppgifter säger själva hur talet ska avrundas och står utan rubrik; överslagens uppgifter har bara uttrycket, och
   bladens rubrik för samma form står ("Gör en överslagsräkning. Avrunda varje tal till hundratal.").
   Källan 'k1d8' i js/motor/ovamer/k3-forfattad-kalla.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Avrundning och överslagsräkning' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var LOVNAMN = {
  avrundning: { namn: 'Avrundning' }.namn,
  overslag:   { namn: 'Överslagsräkning' }.namn
};
var RUB = {
  hundratal: { rubrik: 'Gör en överslagsräkning. Avrunda varje tal till hundratal.' }.rubrik,
  enSiffra:  { rubrik: 'Gör en överslagsräkning. Avrunda varje tal till en siffra och nollor.' }.rubrik,
  namnare:   { rubrik: 'Gör en överslagsräkning. Avrunda nämnaren till en siffra och nollor. Avrunda sedan täljaren till det närmaste tal som nämnaren går jämnt upp i.' }.rubrik
};
// Uppgiftens text i avrundningen: "Avrunda 8 346 till hundratal." (källans ord för platsen).
var PLATS = { 1000: 'tusental', 100: 'hundratal', 10: 'tiotal', 1: 'heltal', 0.1: 'tiondelar', 0.01: 'hundradelar', 0.001: 'tusendelar' };
var AVRUNDA = { fore: { text: 'Avrunda' }.text, till: { text: 'till' }.text };

function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function rund(v){ return Math.round(v * 1e9) / 1e9; }
function decimaler(v){ return (String(rund(v)).split('.')[1] || '').length; }
// I uppgiften: decimalkomma och mellanrum i tusental från fyra siffror ("8 346", "15 508", "1 190 / 41"), som källan.
function talT(v){
  var s = String(rund(Math.abs(v))).split('.'), h = s[0];
  if(h.length > 3) h = h.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (v < 0 ? '−' : '') + h + (s[1] ? ',' + s[1] : '');
}
// I ledet (facit): decimalkomma, inga mellanrum ("4200 − 1800", "0,3 · 500"), som källans facit.
function talF(v){ return String(rund(v)).replace('.', ','); }
// Avrunda till steget (10, 0,1 …), med halva uppåt; flyttalen hålls ifrån gränsen.
function avrunda(v, steg){ var q = v / steg; return rund(Math.round(q + 1e-9) * steg); }
function arAvrundat(v, steg){ var q = v / steg; return Math.abs(q - Math.round(q)) < 1e-9; }
// En siffra och nollor (en värdesiffra): 489 → 500, 0,31 → 0,3, 3,9 → 4.
function enSiffra(v){ var p = Math.pow(10, Math.floor(Math.log10(v))); return avrunda(v, p); }
function stegAv(v){ return Math.pow(10, Math.floor(Math.log10(v))); }

/* ── RADERNA (bladkärnans, som blad-k1-d8-moment.js) ── */
function avr(fraga, tal, svar, dec){
  return { typ: 'flerled', fraga: fraga, vansterText: tal, led: [ { tecken: '≈', form: 'decimal', svar: svar, decimaler: dec } ] };
}
function ovs(uttryck, mellan, svar){ return { typ: 'overslag', vansterText: uttryck, tecken: '≈', mellan: mellan, svar: svar }; }
function u(rubrik, rad){ return { rubrik: rubrik, rad: rad }; }

/* ── BANKERNA (källan, ordagrant med facit) ── */
var BANK = {
  'avrundning': [
    u('', avr('Avrunda 8 346 till hundratal.', '8 346', 8300, 0)),
    u('', avr('Avrunda 15 508 till tusental.', '15 508', 16000, 0)),
    u('', avr('Avrunda 9 995 till tiotal.', '9 995', 10000, 0)),
    u('', avr('Avrunda 3,149 till tiondelar.', '3,149', 3.1, 1)),
    u('', avr('Avrunda 0,467 till hundradelar.', '0,467', 0.47, 2)),
    u('', avr('Avrunda 12,95 till tiondelar.', '12,95', 13, 1)),
    u('', avr('Avrunda 6,5 till heltal.', '6,5', 7, 0)),
    u('', avr('Avrunda 0,0952 till tusendelar.', '0,0952', 0.095, 3))
  ],
  'overslag': [
    u(RUB.hundratal, ovs('512 + 297', '500 + 300|300 + 500', 800)),
    u(RUB.hundratal, ovs('4 183 − 1 765', '4200 − 1800', 2400)),
    u(RUB.enSiffra, ovs('29 · 71', '30 · 70|70 · 30', 2100)),
    u(RUB.enSiffra, ovs('3,9 · 58', '4 · 60|60 · 4', 240)),
    u(RUB.enSiffra, ovs('0,31 · 489', '0,3 · 500|500 · 0,3', 150)),
    u(RUB.namnare, ovs('448 / 9,1', '450 / 9', 50)),
    u(RUB.namnare, ovs('1 190 / 41', '1200 / 40', 30)),
    u(RUB.enSiffra, ovs('77 · 0,52', '80 · 0,5|0,5 · 80', 40))
  ]
};
function nyckelAv(x){ var r = x.rad; return r.typ === 'overslag' ? r.vansterText : r.fraga; }

/* ── TALREGLERNA (källan) ── Uppgifterna skiljer sig från bladens och testens (d8): en uppgift som står där dras om.
   Nyckeln är uttrycket eller uppgiftens text utan mellanrum. */
function nyckel(t){ return String(t).replace(/\s+/g, ''); }
var UPPTAGNA = (function(){
  var s = {};
  function lagg(gr){ gr.forEach(function(g){ g.rader.forEach(function(r){
    if(r.typ === 'overslag') s[nyckel(r.vansterText)] = 1;
    else if(r.fraga) s[nyckel(r.fraga)] = 1;
  }); }); }
  [W.BLAD_K1_D8_AVRUNDNING, W.BLAD_K1_D8_OVERSLAG].forEach(function(M){
    if(M) M.idn().forEach(function(b){ lagg(M.blad(b).grupper); }); });
  if(W.BLAD_K1_D8_TEST) W.BLAD_K1_D8_TEST.idn().forEach(function(t){ lagg(W.BLAD_K1_D8_TEST.test(t).grupper); });
  return s;
})();
function upptagen(x){ return !!UPPTAGNA[nyckel(nyckelAv(x))]; }

function avrUppg(v, steg){
  var svar = avrunda(v, steg), dec = steg < 1 ? decimaler(steg) : 0;
  return u('', avr(AVRUNDA.fore + ' ' + talT(v) + ' ' + AVRUNDA.till + ' ' + PLATS[steg] + '.', talT(v), svar, dec));
}
// Överslag: ett tal som INTE ligger mitt emellan (ingen 5 följd av nollor i avrundningen) och inte redan är avrundat.
function brukbar(v, steg){ return !arAvrundat(v, steg) && !arAvrundat(v - steg / 2, steg); }
// Avrundning: mittfallen hör till banken (6,5 ≈ 7, 9 995 ≈ 10 000), men inte ett tal som redan är avrundat.
// En nia som slår om (siffran till vänster om platsen ändras) bara i uppgift 3 och 6.
function slarOm(v, steg){ return Math.floor(rund(avrunda(v, steg) / (steg * 10))) !== Math.floor(rund(v / (steg * 10))); }
// Den andra siffran (efter den första värdesiffran) är 5 följd av nollor: avrundningen är ett gränsfall.
function grans(v){ var p = stegAv(v); return arAvrundat(v - p / 2, p); }

var DRA = {
  /* AVRUNDNING: hela tal med fyra eller fem siffror avrundas till tiotal, hundratal eller tusental; decimaltal med två
     eller tre decimaler avrundas till heltal, tiondelar eller hundradelar. TUSENDELARNA (Joachim 2026-12-10, nattorder
     del 2 punkt 2: "två till tre decimaler, enligt talregeln"): ett tal med högst tre decimaler är redan avrundat till
     tusendelar, så bankens åttonde form drar ett tal mellan 0 och 1 med tre decimaler och avrundar till hundradelar
     (0,467 ≈ 0,47), närmast bankens 0,0952. Bankens egen uppgift 8 står kvar ordagrant. Två av åtta uppgifter (3 och 6) har en nia som slår om (9 995 ≈ 10 000,
     12,95 ≈ 13,0). Bara det korrekt avrundade värdet med rätt antal decimaler godkänns (rutans decimaler). */
  hel: function(steg){ return function(rnd){
    var v = ri(rnd, 1000, 99999); if(arAvrundat(v, steg) || slarOm(v, steg)) return null;
    return avrUppg(v, steg); }; },
  // En nia som slår om: talet slutar på 95–99 och avrundas till tiotal (3 497 ≈ 3 500, 9 995 ≈ 10 000).
  helNia: function(rnd){
    var v = ri(rnd, 10, 999) * 100 - ri(rnd, 1, 5); if(v < 1000) return null;
    return avrUppg(v, 10); },
  // Heltal: talet är minst 1 (0,47 till heltal blir 0, och det är inte bankens form).
  dec: function(steg, minDec, maxDec, noll){ return function(rnd){
    var d = ri(rnd, minDec, maxDec), heltal = noll ? 0 : steg >= 1 || rnd() >= 0.3 ? ri(rnd, 1, 99) : 0;
    var v = rund(heltal + ri(rnd, 1, Math.pow(10, d) - 1) / Math.pow(10, d));
    if(decimaler(v) !== d || arAvrundat(v, steg) || slarOm(v, steg)) return null;
    return avrUppg(v, steg); }; },
  // En nia som slår om i decimalerna: x,95–x,99 till tiondelar (12,95 ≈ 13,0).
  decNia: function(rnd){
    var v = rund(ri(rnd, 0, 99) + ri(rnd, 95, 99) / 100);
    return avrUppg(v, 0.1); },
  /* ÖVERSLAGSRÄKNING: addition och subtraktion med tre- och fyrsiffriga tal, avrundade till hundratal; multiplikation
     med två tal avrundade till en siffra och nollor (också tal mellan 0 och 1); division med nämnaren avrundad till en
     siffra och nollor och täljaren till det närmaste tal som nämnaren går jämnt upp i. Talen väljs så att det finns ett
     enda rätt led: inget tal ligger mitt emellan, inget är redan avrundat, och den första siffran slår inte om. */
  add: function(rnd){
    var a = ri(rnd, 101, 4999), b = ri(rnd, 101, 999);
    if(!brukbar(a, 100) || !brukbar(b, 100)) return null;
    var ra = avrunda(a, 100), rb = avrunda(b, 100);
    return u(RUB.hundratal, ovs(talT(a) + ' + ' + talT(b), talF(ra) + ' + ' + talF(rb) + '|' + talF(rb) + ' + ' + talF(ra), ra + rb)); },
  sub: function(rnd){
    var a = ri(rnd, 1001, 9999), b = ri(rnd, 101, 4999);
    if(!brukbar(a, 100) || !brukbar(b, 100)) return null;
    var ra = avrunda(a, 100), rb = avrunda(b, 100); if(rb >= ra) return null;
    return u(RUB.hundratal, ovs(talT(a) + ' − ' + talT(b), talF(ra) + ' − ' + talF(rb), ra - rb)); },
  // Faktorernas former, i bankens ordning: två tvåsiffriga (29 · 71), decimaltal gånger tvåsiffrigt (3,9 · 58),
  // tal mellan 0 och 1 gånger tresiffrigt (0,31 · 489), tvåsiffrigt gånger tal mellan 0 och 1 (77 · 0,52).
  mult: function(formA, formB){ return function(rnd){
    var a = DRA.faktor(rnd, formA), b = DRA.faktor(rnd, formB); if(a === null || b === null) return null;
    var ra = enSiffra(a), rb = enSiffra(b), svar = rund(ra * rb);
    return u(RUB.enSiffra, ovs(talT(a) + ' · ' + talT(b), talF(ra) + ' · ' + talF(rb) + '|' + talF(rb) + ' · ' + talF(ra), svar)); }; },
  faktor: function(rnd, form){
    var v = form === 'tva' ? ri(rnd, 11, 99) : form === 'tre' ? ri(rnd, 101, 999)
          : form === 'dec' ? rund(ri(rnd, 11, 99) / 10) : rund(ri(rnd, 11, 99) / 100);   // 'noll': 0,11–0,99
    // Inte redan en siffra och nollor, inte mitt emellan, och den första siffran slår inte om (95 → 100).
    if(arAvrundat(v, stegAv(v)) || grans(v) || enSiffra(v) >= stegAv(v) * 10) return null;
    return v; },
  // Division: nämnaren först (en siffra och nollor), täljaren en multipel av den, en jämn kvot (450 / 9 = 50).
  div: function(stor){ return function(rnd){
    var rn = stor ? ri(rnd, 2, 9) * 10 : ri(rnd, 2, 9);
    var n = stor ? rn + ri(rnd, -4, 4) : rund(rn + ri(rnd, -4, 4) / 10);
    if(n === rn || enSiffra(n) !== rn || grans(n)) return null;
    var q = ri(rnd, 2, 9) * 10, rt = rn * q, t = rt + ri(rnd, -Math.floor((rn - 1) / 2), Math.floor((rn - 1) / 2));
    if(t === rt || t < 100) return null;
    return u(RUB.namnare, ovs(talT(t) + ' / ' + talT(n), talF(rt) + ' / ' + talF(rn), q)); }; }
};
function dra(fn){ return function(rnd){ var x = fn(rnd); if(!x || upptagen(x)) return null; return { nyckel: nyckelAv(x), u: x }; }; }

// Formerna i bankens ordning, en per bankuppgift.
var LOV = {
  'avrundning': { nod: 'avr-avrundning:begrepp', namn: LOVNAMN.avrundning, formaga: 'BEGREPP',
                  former: [DRA.hel(100), DRA.hel(1000), DRA.helNia, DRA.dec(0.1, 2, 3), DRA.dec(0.01, 3, 3), DRA.decNia,
                           DRA.dec(1, 2, 3), DRA.dec(0.01, 3, 3, true)] },
  'overslag':   { nod: 'avr-overslag:rakna', namn: LOVNAMN.overslag, formaga: 'RAKNA',
                  former: [DRA.add, DRA.sub, DRA.mult('tva', 'tva'), DRA.mult('dec', 'tva'), DRA.mult('noll', 'tre'),
                           DRA.div(false), DRA.div(true), DRA.mult('tva', 'noll')] }
};
Object.keys(LOV).forEach(function(id){
  var L = LOV[id];
  L.uppg = BANK[id];
  L.mallar = BANK[id].map(function(x, i){ return { nyckel: nyckelAv(x), dra: dra(L.former[i]) }; });
});

/* Ett blad i drillen: en uppgift, loggad på lövets nod i k1-storen (grupp.logg). Överslagsraden bär bladens
   mellanledskrav ('kravt', blad-k1-d8-moment.js). */
function bladAv(L, x){
  var gr = { rubrik: x.rubrik, logg: L.nod, rader: [JSON.parse(JSON.stringify(x.rad))] };
  if(x.rad.typ === 'overslag') gr.mellanled = 'kravt';
  return { titel: L.namn, stegvis: false, grupper: [gr] };
}
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }

/* DRILLENS KÄLLA (källan 'k1d8', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), L = LOV[id]; if(!L) return null;
  return { arskurs: 7, titel: L.namn,
    instanser: L.uppg.map(function(x, i){ return { bokstav: bladBokstav(i), blad: bladAv(L, x) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d8-blad'; mount.appendChild(m);
      W.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && W.AK8_UI && AK8_UI.keypadBokstaver && W.bladBokstaver) AK8_UI.keypadBokstaver(kp, W.bladBokstaver(bl));
    },
    mall: { ref: 'k1d8:' + id, talregel: true, mallar: L.mallar.map(function(mm){ return { nyckel: mm.nyckel, dra: mm.dra }; }),
            bygg: function(ny){ return bladAv(L, ny.u); } } };
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html). */
function lov(id){ var L = LOV[id]; return { id: 'nf-k1d8-' + id, namn: L.namn, nod: L.nod, formaga: L.formaga, roll: 'karna', bank: 'k1d8:' + id }; }
function trad(){
  return { rot: { id: 'nf-k1d8', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d8.metodtrad.pref.v1',
    utfalld: ['nf-k1d8'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: [
      { id: 'nf-k1d8-g1', namn: LOVNAMN.avrundning, roll: 'karna', lov: [ lov('avrundning') ] },
      { id: 'nf-k1d8-g2', namn: LOVNAMN.overslag, roll: 'karna', lov: [ lov('overslag') ] }
    ] };
}

W.BLAD_K1_D8_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV), DRA: DRA,
  bank: function(id){ var L = LOV[id]; return L ? { id: id, namn: L.namn, nod: L.nod, mallar: true, uppg: L.uppg } : null; } };
})();
