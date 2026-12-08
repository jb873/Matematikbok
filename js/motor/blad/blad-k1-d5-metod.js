/* blad-k1-d5-metod.js — METODTRÄNINGEN för k1 Del 5 Multiplikation och division med 10, 100 och 1000 (åk 7)
   (Joachim 2026-12-08).
   KÄLLA: doc/innehall/k1-d5-metodtraning.md (kontrollerad av ramverkschatten 2026-12-08).
   TRÄDET: två löv, ett per moment: Multiplikation med 10, 100 och 1000 (mult-rakna:pow10) och Division med 10, 100 och
   1000 (div-rakna:pow10). Båda får sin bank ur källan: 8 uppgifter ordagrant, sedan nya tal efter källans talregler
   (NyaTal.medTalregel). Lövens id och noder ändras inte; allt loggar i k1-storen. Den gamla generatorn
   (blad-k1-d5.js) öppnas inte längre från lövet: bankerna är byggda (B1).
   FORMATEN är bladkärnans (blad-karna-b.js), som bladen (blad-k1-d5-moment.js): ruta, lucka och mellanledet på värde
   (prioKedja). RUBRIKERNA: källan har bara uppgiften; bladens rubrik för samma form står.
   Källan 'k1d5' i js/motor/ovamer/k3-forfattad-kalla.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Multiplikation och division med 10, 100 och 1000' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var LOVNAMN = {
  mult: { namn: 'Multiplikation med 10, 100 och 1000' }.namn,
  div:  { namn: 'Division med 10, 100 och 1000' }.namn
};
var RUB = {
  berakna:  { rubrik: 'Beräkna' }.rubrik,
  saknas:   { rubrik: 'Beräkna – vilket tal saknas?' }.rubrik,
  tiotal:   { rubrik: 'Multiplicera med tiotal, hundratal och tusental. Skriv mellanledet.' }.rubrik,
  mult01:   { rubrik: 'Multiplicera med 0,1 och 0,01' }.rubrik,
  multNeg:  { rubrik: 'Multiplicera negativa tal med 10, 100 och 1000' }.rubrik,
  forkorta: { rubrik: 'Förkorta och beräkna. Skriv mellanledet.' }.rubrik,
  div01:    { rubrik: 'Dividera med 0,1 och 0,01. Förläng och skriv mellanledet.' }.rubrik,
  divNeg:   { rubrik: 'Dividera negativa tal med 10, 100 och 1000' }.rubrik
};

function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function valj(rnd, lista){ return lista[Math.floor(rnd() * lista.length)]; }
function rund(v){ return Math.round(v * 1e9) / 1e9; }
function tal(v){   // svensk skrivning: decimalkomma, minustecken, mellanrum i tusental (12 000)
  var s = String(rund(Math.abs(v))).split('.'), h = s[0];
  if(h.length > 4) h = h.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (v < 0 ? '−' : '') + h + (s[1] ? ',' + s[1] : '');
}

/* ── RADERNA (bladkärnans, som blad-k1-d5-moment.js) ── */
function enk(text, svar){ return { typ: 'enkel', vansterText: text + ' =', svar: svar }; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [s] }; }
function kedja(uttryck, led, svar){ return { typ: 'prioKedja', vansterText: uttryck, led: led, svar: svar }; }
function u(rubrik, rad){ return { rubrik: rubrik, rad: rad }; }

/* ── BANKERNA (källan, ordagrant med facit) ── */
var BANK = {
  'mult-pow10': [
    u(RUB.berakna, enk('100 · 3,08', 308)),
    u(RUB.berakna, enk('0,067 · 1000', 67)),
    u(RUB.tiotal, kedja('50 · 800', '5 · 8 · 1000', 40000)),
    u(RUB.mult01, enk('0,1 · 63', 6.3)),
    u(RUB.mult01, enk('2400 · 0,01', 24)),
    u(RUB.multNeg, enk('−4,9 · 10', -49)),
    u(RUB.saknas, luc('__ · 7,25 = 725', 100)),
    u(RUB.saknas, luc('0,59 · __ = 590', 1000))
  ],
  'div-pow10': [
    u(RUB.berakna, enk('39 / 10', 3.9)),
    u(RUB.berakna, enk('2,6 / 100', 0.026)),
    u(RUB.berakna, enk('5040 / 1000', 5.04)),
    u(RUB.forkorta, kedja('7200 / 90', '720 / 9', 80)),
    u(RUB.div01, kedja('6 / 0,1', '60 / 1', 60)),
    u(RUB.div01, kedja('0,35 / 0,01', '35 / 1', 35)),
    u(RUB.divNeg, enk('−91 / 100', -0.91)),
    u(RUB.saknas, luc('__ / 1000 = 0,8', 800))
  ]
};
function nyckelAv(x){ var r = x.rad; return r.vansterText || r.text; }

/* ── TALREGLERNA (källan) ── Talen skiljer sig från bladens och testets: ett uttryck som står där dras om. */
var UPPTAGNA = (function(){
  var s = {};
  function lagg(gr){ gr.forEach(function(g){ g.rader.forEach(function(r){ if(r.vansterText || r.text) s[r.vansterText || r.text] = 1; }); }); }
  [W.BLAD_K1_D5_MULT, W.BLAD_K1_D5_DIV].forEach(function(M){ if(M) M.idn().forEach(function(b){ lagg(M.blad(b).grupper); }); });
  if(W.BLAD_K1_D5_TEST) W.BLAD_K1_D5_TEST.idn().forEach(function(t){ lagg(W.BLAD_K1_D5_TEST.test(t).grupper); });
  return s;
})();
var TIOP = [10, 100, 1000];
// Ett decimaltal med heltalsdel 1–99 och 1–3 decimaler (sista decimalen skild från noll).
function decimaltal(rnd){ var dec = ri(rnd, 1, 3), f = Math.pow(10, dec), k = ri(rnd, 1, 9) + 10 * ri(rnd, 0, f / 10 - 1);
  return rund(ri(rnd, 1, 99) + k / f); }
function ordning(rnd, a, b, op){ return rnd() < 0.5 ? a + ' ' + op + ' ' + b : b + ' ' + op + ' ' + a; }
var DRA = {
  // Multiplikation: decimaltal gånger 10, 100 eller 1000; tiopotensen först eller sist.
  multDec: function(rnd){ var x = decimaltal(rnd), p = valj(rnd, TIOP); return u(RUB.berakna, enk(ordning(rnd, tal(x), p, '·'), rund(x * p))); },
  // Tiotal gånger hundratal eller tusental (en siffra skild från noll i varje faktor), mellanledet med tiopotensen.
  multTiotal: function(rnd){ var a = ri(rnd, 2, 9), b = ri(rnd, 2, 9), k = valj(rnd, [100, 1000]);
    return u(RUB.tiotal, kedja(tal(a * 10) + ' · ' + tal(b * k), a + ' · ' + b + ' · ' + tal(10 * k), a * b * 10 * k)); },
  // Gånger 0,1 eller 0,01 (heltal 11–999 eller decimaltal med en decimal); faktorn först eller sist.
  mult01: function(rnd){ var x = rnd() < 0.5 ? ri(rnd, 11, 999) : rund(ri(rnd, 11, 999) / 10), f = valj(rnd, [0.1, 0.01]);
    if(x % 10 === 0) return null;
    return u(RUB.mult01, enk(ordning(rnd, tal(x), tal(f), '·'), rund(x * f))); },
  // Ett negativt tal gånger 10, 100 eller 1000.
  multNeg: function(rnd){ var x = -decimaltal(rnd), p = valj(rnd, TIOP);
    return u(RUB.multNeg, enk(rnd() < 0.5 ? tal(x) + ' · ' + p : p + ' · (' + tal(x) + ')', rund(x * p))); },
  // Vilket tal saknas: luckan är tiopotensen eller talet.
  multSaknas: function(rnd){ var x = decimaltal(rnd), p = valj(rnd, TIOP), y = rund(x * p);
    return rnd() < 0.5 ? u(RUB.saknas, luc('__ · ' + tal(x) + ' = ' + tal(y), p))
                       : u(RUB.saknas, luc(tal(x) + ' · __ = ' + tal(y), p)); },
  // Division: heltal eller decimaltal delat med 10, 100 eller 1000.
  divTal: function(rnd){ var x = rnd() < 0.5 ? ri(rnd, 11, 9999) : rund(ri(rnd, 11, 999) / 10), p = valj(rnd, TIOP);
    if(x % 10 === 0) return null;
    return u(RUB.berakna, enk(tal(x) + ' / ' + p, rund(x / p))); },
  // Tiotal eller tusental delat med tiotal eller hundratal, förkortat (jämn kvot; nämnaren en siffra skild från noll).
  divForkorta: function(rnd){ var b = ri(rnd, 2, 9), q = ri(rnd, 2, 99), k = valj(rnd, [10, 100]);
    if(q % 10 === 0) return null;
    return u(RUB.forkorta, kedja(tal(b * q * k) + ' / ' + tal(b * k), tal(b * q) + ' / ' + b, q)); },
  // Delat med 0,1 eller 0,01, förlängt (täljaren blir ett heltal).
  // Täljaren ett heltal 2–9 eller ett decimaltal med lika många decimaler som nämnaren (3,2 / 0,1; 0,48 / 0,01).
  div01: function(rnd){ var f = valj(rnd, [0.1, 0.01]), k = Math.round(1 / f), x;
    if(rnd() < 0.4) x = ri(rnd, 2, 9);
    else { var n = ri(rnd, 11, 99); if(n % 10 === 0) return null; x = rund(n / k); }
    return u(RUB.div01, kedja(tal(x) + ' / ' + tal(f), tal(rund(x * k)) + ' / 1', rund(x * k))); },
  // Ett negativt tal delat med 10, 100 eller 1000.
  divNeg: function(rnd){ var x = -ri(rnd, 11, 999), p = valj(rnd, TIOP); if(x % 10 === 0) return null;
    return u(RUB.divNeg, enk(tal(x) + ' / ' + p, rund(x / p))); },
  // Vilket tal saknas: täljaren eller nämnaren.
  divSaknas: function(rnd){ var x = ri(rnd, 2, 999), p = valj(rnd, TIOP), y = rund(x / p); if(x % 10 === 0) return null;
    return rnd() < 0.5 ? u(RUB.saknas, luc('__ / ' + p + ' = ' + tal(y), x))
                       : u(RUB.saknas, luc(x + ' / __ = ' + tal(y), p)); }
};
function dra(form){ return function(rnd){ var x = DRA[form](rnd); if(!x || UPPTAGNA[nyckelAv(x)]) return null; return { nyckel: nyckelAv(x), u: x }; }; }

// Formerna i bladens ordning, en per bankuppgift (källans fem former).
var LOV = {
  'mult-pow10': { nod: 'mult-rakna:pow10', namn: LOVNAMN.mult,
                  former: ['multDec', 'multDec', 'multTiotal', 'mult01', 'mult01', 'multNeg', 'multSaknas', 'multSaknas'] },
  'div-pow10':  { nod: 'div-rakna:pow10',  namn: LOVNAMN.div,
                  former: ['divTal', 'divTal', 'divTal', 'divForkorta', 'div01', 'div01', 'divNeg', 'divSaknas'] }
};
Object.keys(LOV).forEach(function(id){
  var L = LOV[id];
  L.uppg = BANK[id];
  L.mallar = BANK[id].map(function(x, i){ return { nyckel: nyckelAv(x), dra: dra(L.former[i]) }; });
});

/* Ett blad i drillen: en uppgift, loggad på lövets nod i k1-storen (grupp.logg). */
function bladAv(L, x){
  return { titel: L.namn, stegvis: false, grupper: [{ rubrik: x.rubrik, logg: L.nod, rader: [JSON.parse(JSON.stringify(x.rad))] }] };
}
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }

/* DRILLENS KÄLLA (källan 'k1d5', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), L = LOV[id]; if(!L) return null;
  return { arskurs: 7, titel: L.namn,
    instanser: L.uppg.map(function(x, i){ return { bokstav: bladBokstav(i), blad: bladAv(L, x) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d5-blad'; mount.appendChild(m);
      W.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && W.AK8_UI && AK8_UI.keypadBokstaver && W.bladBokstaver) AK8_UI.keypadBokstaver(kp, W.bladBokstaver(bl));
    },
    mall: { ref: 'k1d5:' + id, talregel: true, mallar: L.mallar.map(function(mm){ return { nyckel: mm.nyckel, dra: mm.dra }; }),
            bygg: function(ny){ return bladAv(L, ny.u); } } };
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html). */
function lov(id){ var L = LOV[id]; return { id: 'nf-k1d5-' + id, namn: L.namn, nod: L.nod, formaga: 'RAKNA', roll: 'karna', bank: 'k1d5:' + id }; }
function trad(){
  return { rot: { id: 'nf-k1d5', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d5.metodtrad.pref.v1',
    utfalld: ['nf-k1d5'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: [
      { id: 'nf-k1d5-g1', namn: LOVNAMN.mult, roll: 'karna', lov: [ lov('mult-pow10') ] },
      { id: 'nf-k1d5-g2', namn: LOVNAMN.div, roll: 'karna', lov: [ lov('div-pow10') ] }
    ] };
}

W.BLAD_K1_D5_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV),
  bank: function(id){ var L = LOV[id]; return L ? { id: id, namn: L.namn, nod: L.nod, mallar: true, uppg: L.uppg } : null; } };
})();
