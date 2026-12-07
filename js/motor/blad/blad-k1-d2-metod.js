/* blad-k1-d2-metod.js — METODTRÄNINGEN för k1 Del 2 Fyra räknesätt (åk 7)
   (nattens order punkt 3, Joachim 2026-12-07).
   TRÄDET: delkapitlets 37 löv ur K1_TAXONOMI (visning.utbudslista 'd2'), i samma grupper och ordning som förut
   (visning.grupp/gruppordning/radordning). Lövets nod är taxonomins id, så elevernas evidens följer med (k1-storen).
   BANKEN: bara 'mult-metoder:faktorer' (Dela upp i faktorer) får sin bank ur doc/innehall/k1-d2-metodtraning.md
   (8 uppgifter, ordagrant med facit), med nya tal efter banken enligt filens talregler (NyaTal.medTalregel).
   UNDANTAGET B1 för de övriga 36 löven: de öppnar ramens generatordrill (ak7-k1-ram.html?ko=&formaga=, maxniva som
   förut). Filen har banker också för dem, men ordern ger d2 bara faktorernas bank (KO).
   RUBRIKEN: källan har bara uppgiften ("25 · 20 = ____ = ____ = ____"); bladens rubrik för samma uppgiftstyp står
   (blad-k1-d2-moment.js, Multiplikation Blad 2). Raderna är bladkärnans 'flerled' med två mellanled, som på bladen.
   Källan 'k1d2' i js/motor/ovamer/k3-forfattad-kalla.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Fyra räknesätt' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var RUB = { faktorer: { rubrik: 'Beräkna genom att dela upp i faktorer' }.rubrik };

function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function u(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
// "25 · 20 = 25 · 4 · 5 = 100 · 5 = 500": två mellanled och svaret (bladkärnans flerled, rättas på formen).
function fak(f, k, m){
  return { typ: 'flerled', vansterText: f + ' · ' + (k * m),
           led: [{ visa: f + ' · ' + k + ' · ' + m }, { visa: (f * k) + ' · ' + m }, { svar: f * k * m }] };
}
/* BANKEN (källan, ordagrant): [faktorn, delen som ger ett runt tal, den andra delen]. */
var BANK = [ [25, 4, 5], [5, 2, 5], [15, 2, 3], [25, 4, 7], [15, 2, 9], [50, 2, 8], [5, 2, 6], [5, 2, 4] ];
/* TALREGLERNA (källan): ena faktorn är 5, 15, 25 eller 50; den andra delas upp så att en del ger ett runt tal
   (5 · 2, 15 · 2, 25 · 4, 50 · 2). Två mellanled. Nya tal: samma faktor som bankens uppgift, den andra delen 3–9 som i
   banken (aldrig svårare än banken). */
function fakDra(f, k){
  return function(rnd){ var m = ri(rnd, 3, 9); return { nyckel: 'fak:' + f + '·' + (k * m), u: u(RUB.faktorer, [ fak(f, k, m) ]) }; };
}

var LOV = {
  'mult-metoder-faktorer': { nod: 'mult-metoder:faktorer', formaga: 'METOD', namn: { namn: 'Dela upp i faktorer' }.namn,
    uppg: BANK.map(function(b){ return u(RUB.faktorer, [ fak(b[0], b[1], b[2]) ]); }),
    mallar: BANK.map(function(b){ return { nyckel: 'fak:' + b[0] + '·' + (b[1] * b[2]), dra: fakDra(b[0], b[1]) }; }) }
};

/* TRÄDETS GRENAR ur taxonomin (samma byggare som den gamla sidans Färdighetsträning). */
function grenar(){
  var t = W.K1_TAXONOMI, noder = (t && t.noder) || [], gr = {};
  noder.filter(function(n){ return n.niva === 'lovnod' && n.visning && n.visning.utbudslista === 'd2'; }).forEach(function(n){
    var v = n.visning; if(!gr[v.grupp]) gr[v.grupp] = { namn: v.grupp, ordning: v.gruppordning, noder: [] }; gr[v.grupp].noder.push(n);
  });
  return Object.keys(gr).map(function(k){ return gr[k]; }).sort(function(a, b){ return a.ordning - b.ordning; }).map(function(g){
    g.noder.sort(function(a, b){ return a.visning.radordning - b.visning.radordning; }); return g;
  });
}
function lovId(nod){ return nod.replace(/:/g, '-'); }

/* Ett blad i drillen: en uppgift, loggad på lövets nod i k1-storen (bladkärnans grupp.logg). */
function bladAv(b, uu){
  var gr = { rubrik: uu.rubrik, rader: JSON.parse(JSON.stringify(uu.rader)), logg: b.nod };
  return { titel: b.namn, stegvis: false, grupper: [gr] };
}
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }

/* DRILLENS KÄLLA (källan 'k1d2', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), b = LOV[id]; if(!b || !b.uppg) return null;
  var kalla = { arskurs: 7, titel: b.namn,
    instanser: b.uppg.map(function(uu, i){ return { bokstav: bladBokstav(i), blad: bladAv(b, uu) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d2-blad'; mount.appendChild(m);
      window.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && window.AK8_UI && AK8_UI.keypadBokstaver && window.bladBokstaver) AK8_UI.keypadBokstaver(kp, window.bladBokstaver(bl));
    } };
  if(b.mallar) kalla.mall = { ref: 'k1d2:' + id, talregel: true,
    mallar: b.mallar.map(function(m){ return { nyckel: m.nyckel, dra: m.dra }; }),
    bygg: function(ny){ return bladAv(b, ny.u); } };
  return kalla;
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html): lövets id nf-k1d2-<nod>, nod = taxonomins id. Lövet med
   bank öppnar drill.html (källan k1d2); de andra ramens drill (B1), med ramens ko, förmåga och maxnivå som förut. */
function trad(){
  return { rot: { id: 'nf-k1d2', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d2.metodtrad.pref.v1',
    utfalld: ['nf-k1d2'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: grenar().map(function(g, i){
      return { id: 'nf-k1d2-g' + (i + 1), namn: g.namn, roll: 'karna', lov: g.noder.map(function(n){
        var v = n.visning, id = lovId(n.id), b = LOV[id];
        var l = { id: 'nf-k1d2-' + id, namn: v.titel || n.namn, nod: n.id, formaga: n.formaga, roll: 'karna' };
        if(b) l.bank = 'k1d2:' + id;
        else { l.drill = { sida: 'ak7-k1-ram.html', ko: n.id.split(':')[0], formaga: v.formagaKey || v.etikett };
               if(v.niva && v.niva < 3) l.drill.maxniva = v.niva; }
        return l;
      }) };
    }) };
}

W.BLAD_K1_D2_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV),
  bank: function(id){ var b = LOV[id]; return b ? { id: id, namn: b.namn, nod: b.nod, mallar: !!b.mallar, uppg: b.uppg } : null; } };
})();
