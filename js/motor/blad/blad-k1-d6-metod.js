/* blad-k1-d6-metod.js — METODTRÄNINGEN för k1 Del 6 Multiplikation med stora och små tal (åk 7) (Joachim 2026-12-09).
   KÄLLA: doc/innehall/k1-d6-metodtraning.md (kontrollerad av ramverkschatten 2026-12-09).
   TRÄDET: tre löv, ett per moment: Stora tal (mult-rakna:stora), Små tal (mult-rakna:sma) och Stora och små tal
   (mult-rakna:storasma). Alla får sin bank ur källan: 8 uppgifter ordagrant, sedan nya tal efter källans talregler
   (NyaTal.medTalregel). Lövens id och noder ändras inte; allt loggar i k1-storen. Den gamla generatorn
   (blad-k1-d6.js) öppnas inte längre från lövet: bankerna är byggda (källans rad 9, B1).
   FORMATEN är bladkärnans (blad-karna-b.js), som bladen (blad-k1-d6-moment.js): ruta, lucka och mellanledet på värde
   (prioKedja). RUBRIKERNA: källan har bara uppgiften; bladens rubrik för samma form står.
   Källan 'k1d6' i js/motor/ovamer/k3-forfattad-kalla.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Multiplikation med stora och små tal' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var LOVNAMN = {
  stora:    { namn: 'Stora tal' }.namn,
  sma:      { namn: 'Små tal' }.namn,
  storasma: { namn: 'Stora och små tal' }.namn
};
var RUB = {
  berakna:   { rubrik: 'Beräkna' }.rubrik,
  saknasB:   { rubrik: 'Beräkna – vilket tal saknas?' }.rubrik,
  saknas:    { rubrik: 'Vilket tal saknas?' }.rubrik,
  byt:       { rubrik: 'Byt ordning på faktorerna så att det blir lätt att räkna' }.rubrik,
  mellanled: { rubrik: 'Beräkna med mellanled' }.rubrik,
  decTiotal: { rubrik: 'Decimaltal gånger tiotal, hundratal och tusental. Skriv mellanledet.' }.rubrik
};

function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function valj(rnd, lista){ return lista[Math.floor(rnd() * lista.length)]; }
function rund(v){ return Math.round(v * 1e9) / 1e9; }
function tal(v){   // svensk skrivning: decimalkomma, minustecken, mellanrum i tusental (12 000)
  var s = String(rund(Math.abs(v))).split('.'), h = s[0];
  if(h.length > 4) h = h.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (v < 0 ? '−' : '') + h + (s[1] ? ',' + s[1] : '');
}
function decimaler(v){ return (String(rund(v)).split('.')[1] || '').length; }

/* ── RADERNA (bladkärnans, som blad-k1-d6-moment.js) ── */
function enk(text, svar){ return { typ: 'enkel', vansterText: text + ' =', svar: svar }; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [s] }; }
function kedja(uttryck, led, svar){ return { typ: 'prioKedja', vansterText: uttryck, led: led, svar: svar }; }
function u(rubrik, rad){ return { rubrik: rubrik, rad: rad }; }

/* ── BANKERNA (källan, ordagrant med facit) ── */
var BANK = {
  'stora': [
    u(RUB.berakna, enk('400 · 2600', 1040000)),
    u(RUB.berakna, enk('70 · 180', 12600)),
    u(RUB.berakna, enk('160 · 4000', 640000)),
    u(RUB.berakna, enk('45 · 300', 13500)),
    u(RUB.saknasB, luc('__ · 700 = 210 000', 300)),
    u(RUB.berakna, enk('80 · 1200', 96000)),
    u(RUB.berakna, enk('35 · 20 000', 700000)),
    u(RUB.byt, enk('4 · 63 · 25', 6300))
  ],
  'sma': [
    u(RUB.berakna, enk('0,4 · 0,6', 0.24)),
    u(RUB.berakna, enk('0,08 · 7', 0.56)),
    u(RUB.berakna, enk('0,02 · 0,3', 0.006)),
    u(RUB.berakna, enk('9 · 0,06', 0.54)),
    u(RUB.berakna, enk('0,5 · 26', 13)),
    u(RUB.berakna, enk('0,7 · 0,07', 0.049)),
    u(RUB.berakna, enk('3 · 0,2 · 0,4', 0.24)),
    u(RUB.saknas, luc('0,05 · __ = 0,4', 8))
  ],
  'storasma': [
    u(RUB.mellanled, kedja('70 · 0,4', '7 · 10 · 4 · 0,1', 28)),
    u(RUB.mellanled, kedja('900 · 0,05', '9 · 100 · 5 · 0,01', 45)),
    u(RUB.mellanled, kedja('3000 · 0,08', '3 · 1000 · 8 · 0,01', 240)),
    u(RUB.mellanled, kedja('12 000 · 0,03', '12 · 1000 · 3 · 0,01', 360)),
    u(RUB.mellanled, kedja('0,25 · 8000', '25 · 0,01 · 8 · 1000', 2000)),
    u(RUB.mellanled, kedja('50 · 0,62', '5 · 10 · 62 · 0,01', 31)),
    u(RUB.decTiotal, kedja('2,5 · 4000', '25 · 0,1 · 4 · 1000', 10000)),
    u(RUB.saknas, luc('__ · 0,02 = 80', 4000))
  ]
};
function nyckelAv(x){ var r = x.rad; return r.vansterText || r.text; }

/* ── TALREGLERNA (källan) ── Talen skiljer sig från bladens och testets: en produkt som står där (faktorerna i valfri
   ordning, som källans kontroll) dras om. */
function faktorNyckel(t){
  var s = String(t).replace(/=.*$/, '').replace(/\s+/g, '');
  return s.indexOf('__') >= 0 ? s : s.split('·').sort().join('·');
}
var UPPTAGNA = (function(){
  var s = {};
  function lagg(gr){ gr.forEach(function(g){ g.rader.forEach(function(r){
    if(r.vansterText) s[faktorNyckel(r.vansterText)] = 1;
    if(r.typ === 'lucka' || r.typ === 'prioKedja') s[faktorNyckel(r.text || r.vansterText)] = 1;
    if(r.typ === 'lucka') s[String(r.text).replace(/\s+/g, '')] = 1;
  }); }); }
  [W.BLAD_K1_D6_STORA, W.BLAD_K1_D6_SMA, W.BLAD_K1_D6_STORASMA].forEach(function(M){ if(M) M.idn().forEach(function(b){ lagg(M.blad(b).grupper); }); });
  if(W.BLAD_K1_D6_TEST) W.BLAD_K1_D6_TEST.idn().forEach(function(t){ lagg(W.BLAD_K1_D6_TEST.test(t).grupper); });
  return s;
})();
function upptagen(x){ var r = x.rad; var k = r.typ === 'lucka' ? String(r.text).replace(/\s+/g, '') : faktorNyckel(r.vansterText);
  return !!UPPTAGNA[k]; }
// Ett tal med en eller två siffror skilda från noll (inte delbart med 10).
function siffror(rnd, tva){ var n; do { n = tva ? ri(rnd, 11, 99) : ri(rnd, 2, 9); } while(n % 10 === 0); return n; }
function ordning(rnd, a, b){ return rnd() < 0.5 ? [a, b] : [b, a]; }
var PAR = [[4, 25], [5, 20], [2, 50], [4, 250], [2, 500], [8, 125], [20, 50]];
var DRA = {
  /* STORA TAL: två faktorer, minst en med två siffror skilda från noll, nollor (tiotal–tiotusental); produkten högst
     10 000 000. */
  storaTva: function(rnd){
    var a = siffror(rnd, true) * Math.pow(10, ri(rnd, 0, 2)), b = siffror(rnd, rnd() < 0.4) * Math.pow(10, ri(rnd, 1, 4));
    if(a % 10 !== 0 && b < 100) return null;
    var p = a * b; if(p > 10000000) return null;
    var f = ordning(rnd, a, b);
    return u(RUB.berakna, enk(tal(f[0]) + ' · ' + tal(f[1]), p)); },
  // Vilket tal saknas: tiotal eller hundratal gånger hundratal eller tusental; luckan står först eller sist.
  storaSaknas: function(rnd){
    var a = siffror(rnd, false) * Math.pow(10, ri(rnd, 1, 2)), b = siffror(rnd, false) * Math.pow(10, ri(rnd, 2, 3)), p = a * b;
    if(p > 10000000) return null;
    return rnd() < 0.5 ? u(RUB.saknasB, luc('__ · ' + tal(b) + ' = ' + tal(p), a))
                       : u(RUB.saknasB, luc(tal(b) + ' · __ = ' + tal(p), a)); },
  // Tre faktorer där två ger en tiopotens (25 · 4, 5 · 20): paret står runt det tredje talet.
  storaTre: function(rnd){
    var par = valj(rnd, PAR), n = siffror(rnd, true), f = rnd() < 0.5 ? par : [par[1], par[0]];
    return u(RUB.byt, enk(f[0] + ' · ' + n + ' · ' + f[1], f[0] * f[1] * n)); },
  /* SMÅ TAL: decimaltal gånger heltal eller decimaltal, högst tre decimaler i svaret; produkten av siffrorna slutar
     inte på 0, så att antalet decimaler syns i svaret. */
  smaDec: function(rnd){
    var d = ri(rnd, 1, 9), p = ri(rnd, 1, 2), e = ri(rnd, 2, 9), q = rnd() < 0.35 ? 0 : ri(rnd, 1, 2);
    if(p + q > 3 || (d * e) % 10 === 0 || (q === 0 && d === 1)) return null;
    var a = rund(d / Math.pow(10, p)), b = rund(e / Math.pow(10, q)), f = ordning(rnd, a, b);
    return u(RUB.berakna, enk(tal(f[0]) + ' · ' + tal(f[1]), rund(a * b))); },
  // Gånger 0,5 med heltal 11–49.
  smaHalv: function(rnd){
    var n = ri(rnd, 11, 49); if(n % 10 === 0) return null;
    var f = ordning(rnd, 0.5, n);
    return u(RUB.berakna, enk(tal(f[0]) + ' · ' + tal(f[1]), rund(n / 2))); },
  // Tre faktorer: ett heltal och två decimaltal med en decimal.
  smaTre: function(rnd){
    var h = ri(rnd, 2, 9), d = ri(rnd, 1, 9), e = ri(rnd, 2, 9);
    if((h * d * e) % 10 === 0) return null;
    var f = [h, rund(d / 10), rund(e / 10)], i = ri(rnd, 0, 2), t = f[i]; f[i] = f[0]; f[0] = t;
    return u(RUB.berakna, enk(f.map(tal).join(' · '), rund(h * d * e / 100))); },
  // Vilket tal saknas: decimaltal gånger ett heltal 2–9; luckan står först eller sist.
  smaSaknas: function(rnd){
    var d = ri(rnd, 2, 9), p = ri(rnd, 1, 2), n = ri(rnd, 2, 9), a = rund(d / Math.pow(10, p)), prod = rund(a * n);
    if(decimaler(prod) > 3) return null;
    return rnd() < 0.5 ? u(RUB.saknas, luc(tal(a) + ' · __ = ' + tal(prod), n))
                       : u(RUB.saknas, luc('__ · ' + tal(a) + ' = ' + tal(prod), n)); },
  /* STORA OCH SMÅ TAL: tiotal till tiotusental gånger ett decimaltal mindre än 1 med en eller två siffror skilda från
     noll. Mellanledet delar varje faktor i siffror och en tiopotens (70 · 0,4 = 7 · 10 · 4 · 0,1). */
  ssStor: function(rnd){
    var s = rnd() < 0.2 ? ri(rnd, 11, 19) : ri(rnd, 2, 9), k = ri(rnd, 1, 4), tva = rnd() < 0.3;
    if(s % 10 === 0) return null;
    if(s > 9 && k !== 3) return null;   // 12 000: två siffror bara i tusental (högst tiotusental)
    var e = tva ? siffror(rnd, true) : ri(rnd, 2, 9), q = tva ? 2 : ri(rnd, 1, 2);
    var tp = Math.pow(10, k), dp = rund(Math.pow(10, -q)), stor = s * tp, liten = rund(e * dp), svar = rund(stor * liten);
    var ledStor = s + ' · ' + tal(tp), ledLiten = e + ' · ' + tal(dp);
    return rnd() < 0.75 ? u(RUB.mellanled, kedja(tal(stor) + ' · ' + tal(liten), ledStor + ' · ' + ledLiten, svar))
                        : u(RUB.mellanled, kedja(tal(liten) + ' · ' + tal(stor), ledLiten + ' · ' + ledStor, svar)); },
  // Decimaltal större än 1 (en decimal) gånger tusental.
  ssDecStor: function(rnd){
    var n = ri(rnd, 11, 99), s = ri(rnd, 2, 9); if(n % 10 === 0) return null;
    var dec = rund(n / 10), stor = s * 1000;
    return u(RUB.decTiotal, kedja(tal(dec) + ' · ' + tal(stor), n + ' · 0,1 · ' + s + ' · 1000', rund(dec * stor))); },
  // Vilket tal saknas: hundratal eller tusental gånger ett decimaltal mindre än 1.
  ssSaknas: function(rnd){
    var e = ri(rnd, 2, 9), q = ri(rnd, 1, 2), s = ri(rnd, 2, 9), k = ri(rnd, 2, 3);
    var liten = rund(e * Math.pow(10, -q)), stor = s * Math.pow(10, k), prod = rund(liten * stor);
    if(decimaler(prod) > 0) return null;
    return u(RUB.saknas, luc('__ · ' + tal(liten) + ' = ' + tal(prod), stor)); }
};
function dra(form){ return function(rnd){ var x = DRA[form](rnd); if(!x || upptagen(x)) return null; return { nyckel: nyckelAv(x), u: x }; }; }

// Formerna i bladens ordning, en per bankuppgift (källans former).
var LOV = {
  'stora':    { nod: 'mult-rakna:stora', namn: LOVNAMN.stora,
                former: ['storaTva', 'storaTva', 'storaTva', 'storaTva', 'storaSaknas', 'storaTva', 'storaTva', 'storaTre'] },
  'sma':      { nod: 'mult-rakna:sma', namn: LOVNAMN.sma,
                former: ['smaDec', 'smaDec', 'smaDec', 'smaDec', 'smaHalv', 'smaDec', 'smaTre', 'smaSaknas'] },
  'storasma': { nod: 'mult-rakna:storasma', namn: LOVNAMN.storasma,
                former: ['ssStor', 'ssStor', 'ssStor', 'ssStor', 'ssStor', 'ssStor', 'ssDecStor', 'ssSaknas'] }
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

/* DRILLENS KÄLLA (källan 'k1d6', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), L = LOV[id]; if(!L) return null;
  return { arskurs: 7, titel: L.namn,
    instanser: L.uppg.map(function(x, i){ return { bokstav: bladBokstav(i), blad: bladAv(L, x) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d6-blad'; mount.appendChild(m);
      W.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && W.AK8_UI && AK8_UI.keypadBokstaver && W.bladBokstaver) AK8_UI.keypadBokstaver(kp, W.bladBokstaver(bl));
    },
    mall: { ref: 'k1d6:' + id, talregel: true, mallar: L.mallar.map(function(mm){ return { nyckel: mm.nyckel, dra: mm.dra }; }),
            bygg: function(ny){ return bladAv(L, ny.u); } } };
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html). */
function lov(id){ var L = LOV[id]; return { id: 'nf-k1d6-' + id, namn: L.namn, nod: L.nod, formaga: 'RAKNA', roll: 'karna', bank: 'k1d6:' + id }; }
function trad(){
  return { rot: { id: 'nf-k1d6', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d6.metodtrad.pref.v1',
    utfalld: ['nf-k1d6'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: [
      { id: 'nf-k1d6-g1', namn: LOVNAMN.stora, roll: 'karna', lov: [ lov('stora') ] },
      { id: 'nf-k1d6-g2', namn: LOVNAMN.sma, roll: 'karna', lov: [ lov('sma') ] },
      { id: 'nf-k1d6-g3', namn: LOVNAMN.storasma, roll: 'karna', lov: [ lov('storasma') ] }
    ] };
}

W.BLAD_K1_D6_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV),
  bank: function(id){ var L = LOV[id]; return L ? { id: id, namn: L.namn, nod: L.nod, mallar: true, uppg: L.uppg } : null; } };
})();
