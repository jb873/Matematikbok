/* blad-k1-d3-metod.js — METODTRÄNINGEN för k1 Del 3 Negativa tal (åk 7) (nattens order punkt 4, Joachim 2026-12-07).
   KÄLLA: doc/innehall/k1-d3-metodtraning.md (kontrollerad av ramverkschatten 2026-12-07).
   TRÄDET: två grenar, som momenten. Negativa tal: Begrepp och förståelse (neg-begrepp:begrepp) med den nya banken (8
   uppgifter ordagrant, nya tal efter filens talregler), och räknelövet neg-rakna:addsub, som länkar k3 d3:s banker
   N1–N4 (beslut B4). Multiplikation och division med negativa tal (F i åk 7): neg-rakna:multdiv länkar k3 d3:s N5.
   Lövens id och noder ändras inte; allt loggar i k1-storen (k3 d3:s N-banker gör det redan).
   RUBRIKERNA: källan har bara uppgiften; bladens rubrik för samma uppgiftstyp står (blad-k1-d3-moment.js, Blad 1).
   Källan 'k1d3' i js/motor/ovamer/k3-forfattad-kalla.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Negativa tal' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var GREN = { negativa: { namn: 'Negativa tal' }.namn, multdiv: { namn: 'Multiplikation och division med negativa tal' }.namn };
var RUB = {
  motsatt: { rubrik: 'Skriv det motsatta talet' }.rubrik,
  ordna: { rubrik: 'Storleksordna talen från minst till störst' }.rubrik,
  foljd: { rubrik: 'Skriv de två tal som saknas i talföljden' }.rubrik,
  tecken: { rubrik: 'Sätt in < eller >' }.rubrik
};
var MOTSATT = { text: 'Motsatta talet till' }.text, AR = { text: 'är __' }.text, MITT = { fraga: 'Vilket tal ligger mitt emellan' }.fraga,
    OCH = { etikett: 'och' }.etikett;

function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function sv(n){ return n < 0 ? '−' + (-n) : String(n); }
function u(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }

/* ── RADER (bladkärnans radtyper, som bladen) ── */
function motsatt(n){ return u(RUB.motsatt, [ { typ: 'lucka', tabb: true, text: MOTSATT + ' ' + sv(n) + ' ' + AR, svar: [-n] } ]); }
function ordna(tal){ return u(RUB.ordna, [ { typ: 'ordna', tal: tal } ]); }
function foljd(givna, nasta){ return u(RUB.foljd, [ { typ: 'talfoljd', tabb: true, termer: givna.concat([null, null]),
  facit: givna.map(function(){ return null; }).concat(nasta) } ]); }
function tecken(a, b){ return u(RUB.tecken, [ { typ: 'tecken', text: sv(a) + ' ___ ' + sv(b), alt: ['<', '>'], ratt: a < b ? '<' : '>' } ]); }
function mitt(a, b){ return u('', [ { typ: 'text', fraga: MITT + ' ' + sv(a) + ' ' + OCH + ' ' + sv(b) + '?', svar: (a + b) / 2 } ]); }

/* ── BANKEN (källan, ordagrant med facit) ── */
var BANK = [
  { form: 'motsatt', u: motsatt(-23) }, { form: 'motsatt', u: motsatt(17) },
  { form: 'ordna', u: ordna([6, -11, -2, 0, 9]) }, { form: 'ordna', u: ordna([-5, 3, -13, -1, 7]) },
  { form: 'foljd', u: foljd([7, 3, -1], [-5, -9]) }, { form: 'foljd', u: foljd([-14, -10, -6], [-2, 2]) },
  { form: 'tecken', u: tecken(-6, -11) }, { form: 'mitt', u: mitt(-14, 8) }
];
function nyckelAv(uu){ return JSON.stringify(uu.rader[0]); }

/* ── TALREGLERNA (källan): fem former, som på Blad 1. Talen skiljer sig från bladens (blad-k1-d3-moment.js). ── */
var BLADENS = (function(){
  var s = {}, w = W.BLAD_K1_D3_NEGATIVA;
  if(w) ['1A', '1B'].forEach(function(b){ w.blad(b).grupper.forEach(function(g){ g.rader.forEach(function(r){ s[JSON.stringify(r)] = 1; }); }); });
  return s;
})();
var DRA = {
  // motsatta talet: ett heltal ±1–30
  motsatt: function(rnd){ var n = ri(rnd, 1, 30) * (rnd() < 0.5 ? -1 : 1); return motsatt(n); },
  // storleksordna: 5 olika heltal −15 till 15, minst två negativa
  ordna: function(rnd){
    var t = []; while(t.length < 5){ var x = ri(rnd, -15, 15); if(t.indexOf(x) < 0) t.push(x); }
    return t.filter(function(x){ return x < 0; }).length >= 2 ? ordna(t) : null;
  },
  // talföljd: steg ±2 till ±5, går över noll (följdens fem tal har båda tecknen)
  foljd: function(rnd){
    var d = ri(rnd, 2, 5) * (rnd() < 0.5 ? -1 : 1), a = ri(rnd, -15, 15), f = [];
    for(var i = 0; i < 5; i++) f.push(a + i * d);
    var neg = f.some(function(x){ return x < 0; }), pos = f.some(function(x){ return x > 0; });
    return neg && pos ? foljd(f.slice(0, 3), f.slice(3)) : null;
  },
  // jämföra med < eller >: två olika heltal −20 till 20, minst ett negativt
  tecken: function(rnd){ var a = ri(rnd, -20, 20), b = ri(rnd, -20, 20); return a !== b && (a < 0 || b < 0) ? tecken(a, b) : null; },
  // mitt emellan: ett negativt och ett positivt tal, jämn summa
  mitt: function(rnd){ var a = ri(rnd, -20, -1), b = ri(rnd, 1, 20); return (a + b) % 2 === 0 ? mitt(a, b) : null; }
};
function dra(form){
  return function(rnd){ var uu = DRA[form](rnd); if(!uu) return null; var k = nyckelAv(uu); return BLADENS[k] ? null : { nyckel: k, u: uu }; };
}

var NOD = { begrepp: 'neg-begrepp:begrepp', addsub: 'neg-rakna:addsub', multdiv: 'neg-rakna:multdiv' };
var LOV = {
  'neg-begrepp-begrepp': { nod: NOD.begrepp, formaga: 'BEGREPP', namn: { namn: 'Begrepp och förståelse' }.namn,
    uppg: BANK.map(function(b){ return b.u; }),
    mallar: BANK.map(function(b){ return { nyckel: nyckelAv(b.u), dra: dra(b.form) }; }) }
};

/* Ett blad i drillen: en uppgift, loggad på lövets nod i k1-storen (bladkärnans grupp.logg). */
function bladAv(b, uu){ return { titel: b.namn, stegvis: false, grupper: [{ rubrik: uu.rubrik, rader: JSON.parse(JSON.stringify(uu.rader)), logg: b.nod }] }; }
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }

/* DRILLENS KÄLLA (källan 'k1d3', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), b = LOV[id]; if(!b) return null;
  return { arskurs: 7, titel: b.namn,
    instanser: b.uppg.map(function(uu, i){ return { bokstav: bladBokstav(i), blad: bladAv(b, uu) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d3-blad'; mount.appendChild(m);
      window.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && window.AK8_UI && AK8_UI.keypadBokstaver && window.bladBokstaver) AK8_UI.keypadBokstaver(kp, window.bladBokstaver(bl));
    },
    mall: { ref: 'k1d3:' + id, talregel: true, mallar: b.mallar.map(function(m){ return { nyckel: m.nyckel, dra: m.dra }; }),
            bygg: function(ny){ return bladAv(b, ny.u); } } };
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html). Räknelöven: k3 d3:s banker (källan k3d3) med bankernas
   namn ordagrant (blad-k3-d3-metod.js, BANK.N1–N5) och samma nod. */
var N_NAMN = { N1: { namn: 'Addition och subtraktion med negativt svar' }.namn, N2: { namn: 'Tre eller fyra tal i följd' }.namn,
               N3: { namn: 'Saknat tal' }.namn, N4: { namn: 'Addera och subtrahera ett negativt tal' }.namn,
               N5: { namn: 'Multiplicera och dividera med negativa tal' }.namn };
function nLov(id, nod, roll){ return { id: 'nf-k1d3-' + id, namn: N_NAMN[id], nod: nod, formaga: 'RAKNA', roll: roll, bank: 'k3d3:' + id }; }
function trad(){
  var b = LOV['neg-begrepp-begrepp'];
  return { rot: { id: 'nf-k1d3', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d3.metodtrad.pref.v1',
    utfalld: ['nf-k1d3'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: [
      { id: 'nf-k1d3-g1', namn: GREN.negativa, roll: 'karna', lov: [
        { id: 'nf-k1d3-neg-begrepp-begrepp', namn: b.namn, nod: b.nod, formaga: b.formaga, roll: 'karna', bank: 'k1d3:neg-begrepp-begrepp' },
        nLov('N1', NOD.addsub, 'karna'), nLov('N2', NOD.addsub, 'karna'), nLov('N3', NOD.addsub, 'karna'), nLov('N4', NOD.addsub, 'karna') ] },
      { id: 'nf-k1d3-g2', namn: GREN.multdiv, roll: 'fordjupning', lov: [ nLov('N5', NOD.multdiv, 'fordjupning') ] }
    ] };
}

W.BLAD_K1_D3_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV),
  bank: function(id){ var b = LOV[id]; return b ? { id: id, namn: b.namn, nod: b.nod, mallar: true, uppg: b.uppg } : null; } };
})();
