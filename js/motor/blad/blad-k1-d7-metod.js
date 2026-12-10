/* blad-k1-d7-metod.js — METODTRÄNINGEN för k1 Del 7 Division med stora och små tal (åk 7) (Joachim 2026-12-10).
   KÄLLA: doc/innehall/k1-d7-metodtraning.md (kontrollerad av ramverkschatten 2026-12-10).
   TRÄDET: tre löv, ett per moment: Stora tal (div-rakna:stora), Små tal (div-rakna:sma) och Stora och små tal
   (div-rakna:storasma). Alla får sin bank ur källan: 8 uppgifter ordagrant, sedan nya tal efter källans talregler
   (NyaTal.medTalregel). Lövens id och noder ändras inte; allt loggar i k1-storen. Den gamla generatorn
   (blad-k1-d7.js) öppnas inte längre från lövet: bankerna är byggda (källans rad 9, B1).
   FORMATEN är bladkärnans (blad-karna-b.js), som bladen (blad-k1-d7-moment.js): ruta, lucka, mellanledet på värde
   (prioKedja) och förlängningsraden (brakForl, rättad på värde). RUBRIKERNA: källan har bara uppgiften; bladens rubrik
   för samma form står.
   Källan 'k1d7' i js/motor/ovamer/k3-forfattad-kalla.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Division med stora och små tal' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var LOVNAMN = {
  stora:    { namn: 'Stora tal' }.namn,
  sma:      { namn: 'Små tal' }.namn,
  storasma: { namn: 'Stora och små tal' }.namn
};
var RUB = {
  berakna:    { rubrik: 'Beräkna' }.rubrik,
  forkorta:   { rubrik: 'Förkorta bort nollorna. Skriv mellanledet.' }.rubrik,
  saknas:     { rubrik: 'Vilket tal saknas?' }.rubrik,
  forlang:    { rubrik: 'Beräkna med förlängning' }.rubrik,
  forlHeltal: { rubrik: 'Förläng så att nämnaren blir ett heltal. Skriv mellanleden.' }.rubrik,
  forkEntaL:  { rubrik: 'Förkorta så att nämnaren blir ett ental. Skriv mellanledet.' }.rubrik
};

function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function rund(v){ return Math.round(v * 1e9) / 1e9; }
function tal(v){   // svensk skrivning: decimalkomma, mellanrum i tusental från fem siffror (27 000, men 4400)
  var s = String(rund(Math.abs(v))).split('.'), h = s[0];
  if(h.length > 4) h = h.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (v < 0 ? '−' : '') + h + (s[1] ? ',' + s[1] : '');
}
function decimaler(v){ return (String(rund(v)).split('.')[1] || '').length; }
function arHeltal(v){ return Math.abs(v - Math.round(v)) < 1e-9; }
// Siffrorna skilda från noll: 27 000 → 2 (27), 3 600 000 → 2 (36), 1 208 000 → 4.
function siffrorUtanNollor(v){ return String(Math.round(v)).replace(/0+$/, '').length; }
// Den minsta tiopotens som gör nämnaren till ett heltal (förlängningsradens facit).
function minstaFaktor(n){ return Math.pow(10, decimaler(n)); }

/* ── RADERNA (bladkärnans, som blad-k1-d7-moment.js) ── */
function enk(text, svar){ return { typ: 'enkel', vansterText: text + ' =', svar: svar }; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [s] }; }
function kedja(uttryck, led, svar){ return { typ: 'prioKedja', vansterText: uttryck, led: led, svar: svar }; }
function forl(t, n, faktor, svar){ return { typ: 'brakForl', taljare: t, namnare: n, faktor: faktor, svar: svar }; }
function u(rubrik, rad){ return { rubrik: rubrik, rad: rad }; }

/* ── BANKERNA (källan, ordagrant med facit) ── */
var BANK = {
  'stora': [
    u(RUB.berakna, enk('56 000 / 140', 400)),
    u(RUB.berakna, enk('3 600 000 / 1200', 3000)),
    u(RUB.forkorta, kedja('27 000 / 450', '2700 / 45', 60)),
    u(RUB.berakna, enk('75 000 / 250', 300)),
    u(RUB.saknas, luc('__ / 80 = 350', 28000)),
    u(RUB.berakna, enk('4400 / 110', 40)),
    u(RUB.berakna, enk('630 000 / 700', 900)),
    u(RUB.forkorta, kedja('91 000 / 1300', '910 / 13', 70))
  ],
  'sma': [
    u(RUB.berakna, enk('0,96 / 8', 0.12)),
    u(RUB.berakna, enk('5,6 / 0,7', 8)),
    u(RUB.berakna, enk('0,18 / 0,03', 6)),
    u(RUB.forlang, forl('2,5', '0,05', 100, 50)),
    u(RUB.berakna, enk('13 / 0,2', 65)),
    u(RUB.forlang, forl('0,135', '0,009', 1000, 15)),
    u(RUB.berakna, enk('1,4 / 0,35', 4)),
    u(RUB.saknas, luc('__ / 0,6 = 7', 4.2))
  ],
  'storasma': [
    u(RUB.forlHeltal, forl('900', '0,06', 100, 15000)),
    u(RUB.forlHeltal, forl('2400', '0,8', 10, 3000)),
    u(RUB.forkEntaL, kedja('3,5 / 700', '0,035 / 7', 0.005)),
    u(RUB.berakna, enk('1600 / 0,32', 5000)),
    u(RUB.forkEntaL, kedja('4,8 / 600', '0,048 / 6', 0.008)),
    u(RUB.berakna, enk('70 000 / 0,7', 100000)),
    u(RUB.berakna, enk('250 / 0,005', 50000)),
    u(RUB.saknas, luc('__ / 0,03 = 4000', 120))
  ]
};
function nyckelAv(x){ var r = x.rad; return r.typ === 'brakForl' ? r.taljare + ' / ' + r.namnare : (r.vansterText || r.text); }

/* ── TALREGLERNA (källan) ── Talen skiljer sig från bladens och testets (d7) och från d5:s och d6:s blad: en kvot som
   står där dras om. Nyckeln är kvoten utan mellanrum (ordningen räknas: 8 / 0,4 är inte 0,4 / 8). */
function kvotNyckel(t){ return String(t).replace(/=.*$/, '').replace(/\s+/g, ''); }
var UPPTAGNA = (function(){
  var s = {};
  function lagg(gr){ gr.forEach(function(g){ g.rader.forEach(function(r){
    if(r.vansterText) s[kvotNyckel(r.vansterText)] = 1;
    if(r.typ === 'lucka') s[String(r.text).replace(/\s+/g, '')] = 1;
    if(r.typ === 'brakForl' || r.typ === 'brak') s[kvotNyckel(r.taljare + '/' + r.namnare)] = 1;
  }); }); }
  [W.BLAD_K1_D7_STORA, W.BLAD_K1_D7_SMA, W.BLAD_K1_D7_STORASMA, W.BLAD_K1_D5_MULT, W.BLAD_K1_D5_DIV,
   W.BLAD_K1_D6_STORA, W.BLAD_K1_D6_SMA, W.BLAD_K1_D6_STORASMA].forEach(function(M){
    if(M) M.idn().forEach(function(b){ lagg(M.blad(b).grupper); }); });
  if(W.BLAD_K1_D7_TEST) W.BLAD_K1_D7_TEST.idn().forEach(function(t){ lagg(W.BLAD_K1_D7_TEST.test(t).grupper); });
  return s;
})();
function upptagen(x){ var r = x.rad;
  var k = r.typ === 'lucka' ? String(r.text).replace(/\s+/g, '') : r.typ === 'brakForl' ? kvotNyckel(r.taljare + '/' + r.namnare) : kvotNyckel(r.vansterText);
  return !!UPPTAGNA[k]; }
// Ett tal med en eller två siffror skilda från noll (inte delbart med 10).
function siffror(rnd, tva){ var n; do { n = tva ? ri(rnd, 11, 99) : ri(rnd, 2, 9); } while(n % 10 === 0); return n; }
// Ett decimaltal mindre än 1 med 1–3 decimaler (0,7, 0,03, 0,35, 0,009).
function litet(rnd, maxDec){
  var p = ri(rnd, 1, maxDec || 3), m = (p >= 2 && rnd() < 0.3) ? siffror(rnd, true) : ri(rnd, 2, 9);
  return rund(m / Math.pow(10, p));
}
var DRA = {
  /* STORA TAL: täljaren har två eller tre siffror skilda från noll och nollor (upp till miljoner), nämnaren två
     siffror skilda från noll och en eller två nollor. Kvoten är ett heltal. */
  storaPar: function(rnd){
    var n0 = siffror(rnd, true), z = ri(rnd, 1, 2), n = n0 * Math.pow(10, z);
    var q = ri(rnd, 2, 30) * Math.pow(10, ri(rnd, 0, 2)), t = n * q, sif = siffrorUtanNollor(t);
    if(sif < 2 || sif > 3 || t > 9999999 || t < 1000) return null;
    return { t: t, n: n, n0: n0, z: z, q: q }; },
  storaBer: function(rnd){ var p = DRA.storaPar(rnd); if(!p) return null;
    return u(RUB.berakna, enk(tal(p.t) + ' / ' + tal(p.n), p.q)); },
  // Mellanledet förkortar bort lika många nollor i täljare och nämnare: nämnarens alla nollor (27 000 / 450 = 2700 / 45).
  storaFork: function(rnd){ var p = DRA.storaPar(rnd); if(!p) return null;
    return u(RUB.forkorta, kedja(tal(p.t) + ' / ' + tal(p.n), tal(p.t / Math.pow(10, p.z)) + ' / ' + p.n0, p.q)); },
  // Vilket tal saknas: täljaren ur kvoten och nämnaren (__ / 80 = 350).
  storaSaknas: function(rnd){ var p = DRA.storaPar(rnd); if(!p) return null;
    return u(RUB.saknas, luc('__ / ' + tal(p.n) + ' = ' + tal(p.q), p.t)); },
  /* SMÅ TAL: decimaltal delat med ett ental, där kvoten blir ett ändligt decimaltal; heltal eller decimaltal delat med
     ett decimaltal mindre än 1 (en till tre decimaler), där förlängningen ger ett heltal i nämnaren. Kvoten är ett
     heltal eller ett ändligt decimaltal, aldrig avrundat. */
  smaEntaL: function(rnd){
    var e = ri(rnd, 2, 9), q = rund(ri(rnd, 2, 99) / Math.pow(10, ri(rnd, 1, 2))), t = rund(q * e);
    if(arHeltal(t) || decimaler(t) > 2 || decimaler(q) > 3 || t >= 10) return null;
    return u(RUB.berakna, enk(tal(t) + ' / ' + e, q)); },
  smaPar: function(rnd){
    var d = litet(rnd, 3), q = rnd() < 0.8 ? ri(rnd, 2, 99) : rund(ri(rnd, 11, 99) / 10), t = rund(d * q);
    if(q % 10 === 0 || decimaler(t) > 3 || t >= 100 || decimaler(d) > 3) return null;
    return { t: t, d: d, q: q }; },
  smaBer: function(rnd){ var p = DRA.smaPar(rnd); if(!p) return null;
    return u(RUB.berakna, enk(tal(p.t) + ' / ' + tal(p.d), p.q)); },
  smaForl: function(rnd){ var p = DRA.smaPar(rnd); if(!p) return null;
    return u(RUB.forlang, forl(tal(p.t), tal(p.d), minstaFaktor(p.d), p.q)); },
  // Vilket tal saknas: täljaren ur kvoten (ett ental) och nämnaren (__ / 0,6 = 7).
  smaSaknas: function(rnd){
    var d = litet(rnd, 2), q = ri(rnd, 2, 9), t = rund(d * q);
    return u(RUB.saknas, luc('__ / ' + tal(d) + ' = ' + q, t)); },
  /* STORA OCH SMÅ TAL: hundratal eller tusental (en eller två siffror skilda från noll) delat med ett decimaltal
     mindre än 1, med förlängning; eller ett decimaltal delat med tiotal, hundratal eller tusental, med förkortning så
     att nämnaren blir ett ental. Mellanledet har samma värde som uttrycket. */
  ssStorPar: function(rnd, maxK){
    var s = rnd() < 0.4 ? siffror(rnd, true) : ri(rnd, 1, 9), k = ri(rnd, 2, maxK || 3);
    if(s > 9 && k > 3) return null;
    var t = s * Math.pow(10, k), d = litet(rnd, 3), q = rund(t / d);
    if(!arHeltal(q) || q > 1000000) return null;
    return { t: t, d: d, q: q }; },
  ssForl: function(rnd){ var p = DRA.ssStorPar(rnd); if(!p) return null;
    return u(RUB.forlHeltal, forl(tal(p.t), tal(p.d), minstaFaktor(p.d), p.q)); },
  ssBer: function(rnd){ var p = DRA.ssStorPar(rnd, 4); if(!p) return null;
    return u(RUB.berakna, enk(tal(p.t) + ' / ' + tal(p.d), p.q)); },
  ssFork: function(rnd){
    var e = ri(rnd, 2, 9), r = ri(rnd, 1, 9), p = ri(rnd, 1, 2), z = ri(rnd, 1, 3);
    var dec = rund(e * r / Math.pow(10, p)), nam = e * Math.pow(10, z), q = rund(dec / nam);
    if(arHeltal(dec) || dec >= 100 || decimaler(q) > 4) return null;
    return u(RUB.forkEntaL, kedja(tal(dec) + ' / ' + tal(nam), tal(rund(dec / Math.pow(10, z))) + ' / ' + e, q)); },
  // Vilket tal saknas: täljaren ur kvoten (hundratal eller tusental) och nämnaren (__ / 0,03 = 4000).
  ssSaknas: function(rnd){
    var d = litet(rnd, 2), q = ri(rnd, 2, 9) * Math.pow(10, ri(rnd, 2, 3)), t = rund(d * q);
    if(!arHeltal(t)) return null;
    return u(RUB.saknas, luc('__ / ' + tal(d) + ' = ' + tal(q), t)); }
};
function dra(form){ return function(rnd){ var x = DRA[form](rnd); if(!x || upptagen(x)) return null; return { nyckel: nyckelAv(x), u: x }; }; }

// Formerna i bankens ordning, en per bankuppgift (källans former).
var LOV = {
  'stora':    { nod: 'div-rakna:stora', namn: LOVNAMN.stora,
                former: ['storaBer', 'storaBer', 'storaFork', 'storaBer', 'storaSaknas', 'storaBer', 'storaBer', 'storaFork'] },
  'sma':      { nod: 'div-rakna:sma', namn: LOVNAMN.sma,
                former: ['smaEntaL', 'smaBer', 'smaBer', 'smaForl', 'smaBer', 'smaForl', 'smaBer', 'smaSaknas'] },
  'storasma': { nod: 'div-rakna:storasma', namn: LOVNAMN.storasma,
                former: ['ssForl', 'ssForl', 'ssFork', 'ssBer', 'ssFork', 'ssBer', 'ssBer', 'ssSaknas'] }
};
Object.keys(LOV).forEach(function(id){
  var L = LOV[id];
  L.uppg = BANK[id];
  L.mallar = BANK[id].map(function(x, i){ return { nyckel: nyckelAv(x), dra: dra(L.former[i]) }; });
});

/* Ett blad i drillen: en uppgift, loggad på lövets nod i k1-storen (grupp.logg). Förlängningsraden bär bladens
   mellanled: 'kravt' (blad-k1-d7-moment.js). */
function bladAv(L, x){
  var gr = { rubrik: x.rubrik, logg: L.nod, rader: [JSON.parse(JSON.stringify(x.rad))] };
  if(x.rad.typ === 'brakForl') gr.mellanled = 'kravt';
  return { titel: L.namn, stegvis: false, grupper: [gr] };
}
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }

/* DRILLENS KÄLLA (källan 'k1d7', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), L = LOV[id]; if(!L) return null;
  return { arskurs: 7, titel: L.namn,
    instanser: L.uppg.map(function(x, i){ return { bokstav: bladBokstav(i), blad: bladAv(L, x) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d7-blad'; mount.appendChild(m);
      W.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && W.AK8_UI && AK8_UI.keypadBokstaver && W.bladBokstaver) AK8_UI.keypadBokstaver(kp, W.bladBokstaver(bl));
    },
    mall: { ref: 'k1d7:' + id, talregel: true, mallar: L.mallar.map(function(mm){ return { nyckel: mm.nyckel, dra: mm.dra }; }),
            bygg: function(ny){ return bladAv(L, ny.u); } } };
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html). */
function lov(id){ var L = LOV[id]; return { id: 'nf-k1d7-' + id, namn: L.namn, nod: L.nod, formaga: 'RAKNA', roll: 'karna', bank: 'k1d7:' + id }; }
function trad(){
  return { rot: { id: 'nf-k1d7', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d7.metodtrad.pref.v1',
    utfalld: ['nf-k1d7'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: [
      { id: 'nf-k1d7-g1', namn: LOVNAMN.stora, roll: 'karna', lov: [ lov('stora') ] },
      { id: 'nf-k1d7-g2', namn: LOVNAMN.sma, roll: 'karna', lov: [ lov('sma') ] },
      { id: 'nf-k1d7-g3', namn: LOVNAMN.storasma, roll: 'karna', lov: [ lov('storasma') ] }
    ] };
}

W.BLAD_K1_D7_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV), DRA: DRA,
  bank: function(id){ var L = LOV[id]; return L ? { id: id, namn: L.namn, nod: L.nod, mallar: true, uppg: L.uppg } : null; } };
})();
