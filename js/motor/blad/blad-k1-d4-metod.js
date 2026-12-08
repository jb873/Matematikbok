/* blad-k1-d4-metod.js — METODTRÄNINGEN för k1 Del 4 Bråkform och decimalform (åk 7) (nattens order punkt 5, Joachim
   2026-12-07).
   KÄLLA: doc/innehall/k1-d4-metodtraning.md (kontrollerad av ramverkschatten 2026-12-07).
   TRÄDET: två grenar, som momenten. Bråkform och decimalform: Bråk → decimal (bd-vaxla:rakna) och Decimal → bråk
   (bd-tillbrak:rakna). Tiondelar och hundradelar: Tiondelar och hundradelar (bd-hundra:rakna) och Förläng till
   hundradelar (bd-forlang:rakna). Alla fyra löven får sin bank ur källan: 8 uppgifter ordagrant, sedan nya tal efter
   källans talregler (NyaTal.medTalregel). Lövens id och noder ändras inte; allt loggar i k1-storen.
   FORMATEN är bladkärnans (blad-karna-b.js), som bladen (blad-k1-d4-moment.js, radAv): formkedjan med decimalform,
   enklaste form, blandad form och bråk med given nämnare (Joachim 2026-12-08).
   RUBRIKERNA: källan har bara uppgiften; bladens rubrik för samma uppgiftstyp står (Förkorta … när nämnaren är 200,
   300, 400 eller 500). Källan 'k1d4' i js/motor/ovamer/k3-forfattad-kalla.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Bråkform och decimalform' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var GREN = { brakdec: { namn: 'Bråkform och decimalform' }.namn, hundra: { namn: 'Tiondelar och hundradelar' }.namn };
var RUB = {
  tilldec:  { rubrik: 'Skriv bråket som decimaltal' }.rubrik,
  enklaste: { rubrik: 'Skriv som bråk i enklaste form' }.rubrik,
  bracktill:{ rubrik: 'Skriv decimaltalet i bråkform' }.rubrik,
  forlang:  { rubrik: 'Förläng till hundradelar och skriv som decimaltal' }.rubrik,
  forkorta: { rubrik: 'Förkorta till hundradelar och skriv som decimaltal' }.rubrik
};
var LOVNAMN = {
  vaxla:    { namn: 'Bråk → decimal' }.namn,
  tillbrak: { namn: 'Decimal → bråk' }.namn,
  hundra:   { namn: 'Tiondelar och hundradelar' }.namn,
  forlang:  { namn: 'Förläng till hundradelar' }.namn
};

function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function valj(rnd, lista){ return lista[Math.floor(rnd() * lista.length)]; }
function sgd(a, b){ while(b){ var x = a % b; a = b; b = x; } return a; }
function rund(v){ return Math.round(v * 1e9) / 1e9; }
function komma(v){ return String(rund(v)).replace('.', ','); }

/* ── UPPGIFTER (kompakt, som bladen: [typ, …tal]) ── */
function vaxla(t, n){ return { rubrik: RUB.tilldec, rad: ['dec', t, n] }; }
function tillbrak(t, n){ return { rubrik: RUB.enklaste, rad: ['brak', komma(t / n), t, n] }; }
function hundra(k){ var g = sgd(k, 100); return { rubrik: RUB.bracktill, rad: ['brak', komma(k / 100), k / g, 100 / g] }; }
function forlang(t, n){ return { rubrik: n >= 200 ? RUB.forkorta : RUB.forlang, rad: ['forl', t, n] }; }

/* ── BANKERNA (källan, ordagrant med facit) ── */
var BANK = {
  'bd-vaxla-rakna': [ vaxla(19, 20), vaxla(3, 20), vaxla(17, 20), vaxla(9, 8), vaxla(21, 20), vaxla(7, 5), vaxla(15, 8), vaxla(11, 4) ],
  'bd-tillbrak-rakna': [ tillbrak(13, 20), tillbrak(1, 25), tillbrak(19, 8), tillbrak(7, 5), tillbrak(13, 4), tillbrak(31, 50),
                         tillbrak(9, 8), tillbrak(8, 25) ],
  'bd-hundra-rakna': [ hundra(7), hundra(2), hundra(22), hundra(57), hundra(44), hundra(3), hundra(34), hundra(46) ],
  'bd-forlang-rakna': [ forlang(17, 20), forlang(23, 50), forlang(19, 25), forlang(7, 25), forlang(14, 200), forlang(13, 25),
                        forlang(36, 400), forlang(41, 50) ]
};
function nyckelAv(u){ return JSON.stringify(u.rad); }

/* ── TALREGLERNA (källan) ── */
// Bråk → decimal: talen skiljer sig från bladens (källan). Bladens bråk ur blad-k1-d4-moment.js.
var BLADENS = (function(){
  var s = {};
  [W.BLAD_K1_D4_BRAKDEC, W.BLAD_K1_D4_HUNDRA].forEach(function(M){
    if(M) M.idn().forEach(function(b){ M.kompakt(b).forEach(function(gr){ gr.rader.forEach(function(r){
      if(r[0] === 'dec' || r[0] === 'bada') s[r[1] + '/' + r[2]] = 1; }); }); });
  });
  return s;
})();
var DRA = {
  // nämnaren 2, 4, 5, 8, 10 eller 20; täljaren mindre än nämnaren eller högst dubbla nämnaren; enklaste form
  vaxla: function(rnd){
    var n = valj(rnd, [2, 4, 5, 8, 10, 20]), t = ri(rnd, 1, 2 * n);
    if(t === n || sgd(t, n) !== 1 || BLADENS[t + '/' + n]) return null;
    return vaxla(t, n);
  },
  // decimaltal med en, två eller tre decimaler, bråkets nämnare 2, 4, 5, 8, 10, 20 eller 25; svaret i enklaste form,
  // i blandad form om talet är större än 1
  tillbrak: function(rnd){
    var n = valj(rnd, [2, 4, 5, 8, 10, 20, 25]), t = ri(rnd, 1, 4 * n - 1);
    if(t % n === 0 || sgd(t, n) !== 1) return null;
    return tillbrak(t, n);
  },
  // 0,01–0,99 → nämnaren 10 eller 100, förkortat; hälften tiondelar, hälften hundradelar
  tiondel: function(rnd){ return hundra(10 * ri(rnd, 1, 9)); },
  hundradel: function(rnd){ var k = ri(rnd, 1, 99); return k % 10 === 0 ? null : hundra(k); },
  // nämnaren 2, 4, 5, 10, 20, 25 eller 50 förlängs (bråket i enklaste form, mindre än 1)
  forlang: function(rnd){
    var n = valj(rnd, [2, 4, 5, 10, 20, 25, 50]), t = ri(rnd, 1, n - 1);
    return sgd(t, n) === 1 ? forlang(t, n) : null;
  },
  // nämnaren 200, 300, 400 eller 500 förkortas till hundradelar
  forkorta: function(rnd){ var n = valj(rnd, [200, 300, 400, 500]), k = ri(rnd, 1, 99); return forlang(k * n / 100, n); }
};
function dra(form){ return function(rnd){ var u = DRA[form](rnd); return u ? { nyckel: nyckelAv(u), u: u } : null; }; }

var LOV = {
  'bd-vaxla-rakna':    { nod: 'bd-vaxla:rakna',    namn: LOVNAMN.vaxla,    former: ['vaxla'] },
  'bd-tillbrak-rakna': { nod: 'bd-tillbrak:rakna', namn: LOVNAMN.tillbrak, former: ['tillbrak'] },
  'bd-hundra-rakna':   { nod: 'bd-hundra:rakna',   namn: LOVNAMN.hundra,   former: ['tiondel', 'hundradel'] },
  'bd-forlang-rakna':  { nod: 'bd-forlang:rakna',  namn: LOVNAMN.forlang,  former: ['forlang', 'forkorta'] }
};
Object.keys(LOV).forEach(function(id){
  var L = LOV[id];
  L.uppg = BANK[id];
  // En mall per bankuppgift (nyckeln utesluter bankens tal); formerna turas om, så hälften blir av varje
  // (Förläng: uppgift 5 och 7 i banken förkortar).
  L.mallar = BANK[id].map(function(u, i){
    var form = id === 'bd-forlang-rakna' ? (u.rad[2] >= 200 ? 'forkorta' : 'forlang') : L.former[i % L.former.length];
    return { nyckel: nyckelAv(u), dra: dra(form) };
  });
});

/* Ett blad i drillen: en uppgift, loggad på lövets nod i k1-storen (grupp.logg). Raden byggs av bladens radAv. */
function bladAv(L, u){
  return { titel: L.namn, stegvis: false, grupper: [{ rubrik: u.rubrik, logg: L.nod, rader: [W.BLAD_K1_D4.radAv(u.rad)] }] };
}
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }

/* DRILLENS KÄLLA (källan 'k1d4', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), L = LOV[id]; if(!L) return null;
  return { arskurs: 7, titel: L.namn,
    instanser: L.uppg.map(function(u, i){ return { bokstav: bladBokstav(i), blad: bladAv(L, u) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d4-blad'; mount.appendChild(m);
      W.BLAD_K1_D4.rita(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && W.AK8_UI && AK8_UI.keypadBokstaver && W.bladBokstaver) AK8_UI.keypadBokstaver(kp, W.bladBokstaver(bl));
    },
    mall: { ref: 'k1d4:' + id, talregel: true, mallar: L.mallar.map(function(m){ return { nyckel: m.nyckel, dra: m.dra }; }),
            bygg: function(ny){ return bladAv(L, ny.u); } } };
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html). */
function lov(id){ var L = LOV[id]; return { id: 'nf-k1d4-' + id, namn: L.namn, nod: L.nod, formaga: 'RAKNA', roll: 'karna', bank: 'k1d4:' + id }; }
function trad(){
  return { rot: { id: 'nf-k1d4', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d4.metodtrad.pref.v1',
    utfalld: ['nf-k1d4'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: [
      { id: 'nf-k1d4-g1', namn: GREN.brakdec, roll: 'karna', lov: [ lov('bd-vaxla-rakna'), lov('bd-tillbrak-rakna') ] },
      { id: 'nf-k1d4-g2', namn: GREN.hundra, roll: 'karna', lov: [ lov('bd-hundra-rakna'), lov('bd-forlang-rakna') ] }
    ] };
}

W.BLAD_K1_D4_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV),
  bank: function(id){ var L = LOV[id]; return L ? { id: id, namn: L.namn, nod: L.nod, mallar: true, uppg: L.uppg } : null; } };
})();
