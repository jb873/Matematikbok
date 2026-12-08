/* blad-ak8-k3-d3-blandat.js — ÅTTANS KAPITEL 3 PROCENT, MOMENT 3 "ANDEL, DEL OCH HELA MED MINIRÄKNARE": åttans eget
   blandade blad (nattens order punkt 6, Joachim 2026-12-07; planens tidigare blad 6, BESLUT Joachim 2026-12-05).
   Källa: doc/innehall/ak8-procent-moment3-blandat.md — kontrollräknad av ramverkschatten 2026-12-07, ordagrant. Ett blad
   i variant A och B, 12 lästal: fyra av varje typ, i ordningen delen, andelen, det hela, andelen, delen, det hela, delen,
   det hela, andelen, det hela, delen, andelen. Hakparenteserna (förlagan) står i kommentarerna, inte på bladet. Inga
   hjälptexter. Bladet har ingen rubrik som avslöjar typen: uppgiftens text är gruppens rubrik.
   TYPVALET (BESLUT Joachim 2026-12-02; samma komponent och regler som sjuans Problemlösning, blad-k4-d2-problemlosning.js;
   åttans moment 2 har inget typval sedan v2, Joachim 2026-12-08 — typvalet finns bara här i åttan): "Vad söks?  andelen
   delen  det hela" på varje uppgift (grupp.typval). Fel val blir rött
   och ingen svarsrad visas; rätt val visar typens svarsrad. Det första valet räknas och loggas till Välja metod
   (proc-valja:metod).
   SVARSRADERNA är de godkända raderna med miniräknare (BESLUT Joachim 2026-12-05), ingen ny radtyp — samma data som i
   F-momentens blad (blad-k4-d1-andelen-mr.js, blad-k4-d1-delen-mr.js, blad-k4-d1-hela-mr.js):
     · Andelen: formkedjan "Andelen = del/hela ≈ decimal = procent %" (flerled), hela procent → decimalen med två
       decimaler, en decimal → tre.
     · Delen: stegraden med mr "▢ % = ▢ · ▢ ≈ ▢ enhet"; två steg med exakta rader ("=") och kombinationsraden med ≈.
     · Det hela: den spegelvända stegraden med mr "▢ % = ▢" och "100 % = ▢/▢ ≈ ▢", med Resten-raden (tom när det hela
       söks, krävs i nr 10, där talen går jämnt ut och raden har "=").
   Avrundningsregeln och beskeden som i F-momenten (formrutans decimaler, avrundatBesked i blad-karna-b.js).
   MASTERY (kapitel 4:s store, js/mastery-k4.js — samma löv som sjuan): svarsraden loggar (rad.loggRad) till typens löv,
   Andelen (proc-andelen:rakna), Delen (proc-delen:rakna) eller Det hela (proc-hela:rakna); typvalet till Välja metod.
   Spärren: NivaRad (prefix ak8k3d3, id blandat) — ett blad, alltid öppet; resultatet sparas som på de andra bladen.
   Ingen nätväg. */
(function(){
'use strict';
var VALJA = 'proc-valja:metod';
var NOD = { andelen: 'proc-andelen:rakna', delen: 'proc-delen:rakna', hela: 'proc-hela:rakna' };

/* Elevtext i fält (elevtext-låset). Ordagrant ur innehållsfilen. */
var TITEL = { titel: 'Andel, del och hela med miniräknare' }.titel;
var INTRO = { intro: 'Läs uppgiften. Välj vad som söks. Använd miniräknaren.' }.intro;
var VAL = { fraga: { fraga: 'Vad söks?' }.fraga,
            andelen: { etikett: 'andelen' }.etikett, delen: { etikett: 'delen' }.etikett, hela: { etikett: 'det hela' }.etikett };
var ORD = { andelen: { vansterText: 'Andelen' }.vansterText };
var E = { kr: 'kr', liter: 'liter', invanare: 'invånare', mal: 'mål', elever: 'elever' };

/* TYPVALET och uppgiften: rubriken (uppgiftens text), valet, och svarsraden — dold tills valet är rätt, loggad till
   typens nod. typ = 'andelen' | 'delen' | 'hela'. */
function tv(typ){ return { fraga: VAL.fraga, alt: [VAL.andelen, VAL.delen, VAL.hela], ratt: VAL[typ], logg: VALJA, loggStore: 'k4' }; }
function u(rubrik, typ, rad){ return { rubrik: rubrik, rader: [ rad ], typval: tv(typ), logg: NOD[typ], loggStore: 'k4' }; }

/* ANDELEN (som blad-k4-d1-andelen-mr.js): hel = svaret i hela procent, annars med en decimal. Facit: kvoten avrundad en
   gång, i sista steget. */
var HEL = true, DEC = false;
function andel(del, hela, hel){
  var k = hel ? 100 : 1000, d = Math.round(del / hela * k) / k, p = Math.round(del / hela * k) / (k / 100);
  return { typ: 'flerled', vansterText: ORD.andelen, loggRad: true, led: [
    { form: 'brak', svar: del + '/' + hela },
    { tecken: '≈', form: 'decimal', svar: d, decimaler: hel ? 2 : 3 },
    { form: 'procent', svar: p, decimaler: hel ? 0 : 1 } ] };
}
/* DELEN (som blad-k4-d1-delen-mr.js): en rad per steg (d = decimaler: ≈ och avrundat svar; EXAKT: "="), och
   kombinationsraden "a − b ≈ svaret". */
var EXAKT = null;
function rund(x){ return Math.round(x * 1e6) / 1e6; }
function produkt(procent, hela){ return rund(procent * hela / 100); }
function rd(etikett, procent, hela, d, enhet){
  var h = { procent: procent, hela: hela };
  if(d != null) h.decimaler = d;
  if(enhet) h.enhet = enhet;
  if(etikett) h.etikett = etikett;
  return h;
}
function steg(rader, kombo){ var r = { typ: 'stegrad', loggRad: true, mr: rader }; if(kombo) r.kombo = kombo; return r; }
function kombo(tecken, a, b, d, enhet){ var k = { tecken: tecken, a: a, b: b, decimaler: d }; if(enhet) k.enhet = enhet; return k; }
function delen(procent, hela, d, enhet){ return steg([ rd(null, procent, hela, d, enhet) ]); }
/* DET HELA (som blad-k4-d1-hela-mr.js): den spegelvända stegraden med mr; Resten-raden tom (TOM) eller krävd (REST). */
var TOM = { restTom: true }, REST = { rest: true };
function hela(procent, del, d, enhet, o){
  var x = { procent: procent, del: del };
  if(d != null) x.decimaler = d;
  if(enhet) x.enhet = enhet;
  Object.keys(o).forEach(function(k){ x[k] = o[k]; });
  return { typ: 'stegrad', spegel: true, loggRad: true, mr: [ x ] };
}
function dok(blad){
  return { del: 'Moment 3 Andel, del och hela med miniräknare', moment: 'Andel, del och hela med miniräknare – blandat',
           blad: blad, arskurs: 8, roll: 'kärna', metod: 'Vad söks? Andelen, delen eller det hela — sedan miniräknarraden',
           takregel: 'mellan', kalla: 'doc/innehall/ak8-procent-moment3-blandat.md' };
}
var BLAD = {};

/* ── BLAD 1A ── */
BLAD['1A'] = function(){ return { titel: TITEL, intro: INTRO, dokument: dok('1A'), grupper: [
  // [J 801, L 13] 0,27 · 2 380 = 642,6 ≈ 643 kr
  u({ rubrik: 'Klassen har samlat in 2 380 kr. 27 % av pengarna går till en klassresa. Hur många kronor går till klassresan? Svara i hela kronor.' }.rubrik, 'delen', delen(27, 2380, 0, E.kr)),
  // [7:G 4140, J 855] 19/34 ≈ 0,56 = 56 %
  u({ rubrik: 'Ett fotbollslag vann 19 av 34 matcher under säsongen. Hur många procent av matcherna vann laget? Svara i hela procent.' }.rubrik, 'andelen', andel(19, 34, HEL)),
  // [J 888, I 2096] 1 175 / 0,37 ≈ 3 176 kr, Resten-raden tom
  u({ rubrik: 'Liam har sparat 1 175 kr. Det är 37 % av priset på en cykel. Vad kostar cykeln? Svara i hela kronor.' }.rubrik, 'hela', hela(37, 1175, 0, E.kr, TOM)),
  // [J 845, L blå 25–26] det hela 23 + 17 + 31 = 71; 17/71 ≈ 0,239 = 23,9 %
  u({ rubrik: 'I en påse finns 23 röda, 17 blå och 31 gula godisbitar. Hur många procent av godisbitarna är blå? Svara i procent med en decimal.' }.rubrik, 'andelen', andel(17, 71, DEC)),
  // [J 810, L 25] 0,41 · 58 = 23,78; 58 − 23,78 ≈ 34,2 liter
  u({ rubrik: 'En tank rymmer 58 liter. 41 % av bensinen har gått åt. Hur många liter finns kvar? Svara med en decimal.' }.rubrik, 'delen',
    steg([ rd(null, 41, 58, EXAKT, E.liter) ], kombo('−', 58, produkt(41, 58), 1, E.liter))),
  // [7:G 247, K 4518] 100 − 18 = 82 %; 3 290 / 0,82 ≈ 4 012 kr, Resten-raden tom
  u({ rubrik: 'Efter 18 % rabatt kostar en mobil 3 290 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, 'hela', hela(82, 3290, 0, E.kr, TOM)),
  // [7:G 4171, J 807] 0,135 · 27 640 = 3 731,4 ≈ 3 731 invånare
  u({ rubrik: 'En stad har 27 640 invånare. 13,5 % av dem är under tio år. Hur många invånare är under tio år? Svara i hela invånare.' }.rubrik, 'delen', delen(13.5, 27640, 0, E.invanare)),
  // [Y 55, 4.3 nr 44] 12 / 0,27 ≈ 44 mål, Resten-raden tom
  u({ rubrik: 'En spelare gjorde 12 mål under säsongen. Det var 27 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål.' }.rubrik, 'hela', hela(27, 12, 0, E.mal, TOM)),
  // [J 880, K 4226] 6,3 m = 630 cm; 85/630 ≈ 0,135 = 13,5 %
  u({ rubrik: 'Ett rep är 6,3 m långt. Ella klipper av 85 cm. Hur många procent av repet klipper hon av? Svara i procent med en decimal.' }.rubrik, 'andelen', andel(85, 630, DEC)),
  // [4.3 nr 49, 51] 100 − 21 = 79 %; 4 503 / 0,79 = 5 700 kr; Resten = 5 700 − 4 503 = 1 197 kr
  u({ rubrik: 'En soffa kostar 4 503 kr efter rabatt. Rabatten var 21 %. Hur många kronor var rabatten? Räkna exakt.' }.rubrik, 'hela', hela(79, 4503, EXAKT, E.kr, REST)),
  // [F 2028, K 4426] 0,43 · 568 = 244,24; 0,28 · 244,24 = 68,3872 ≈ 68 elever
  u({ rubrik: 'På en skola går 568 elever. 43 % av eleverna åker buss. 28 % av dem som åker buss byter buss på vägen. Hur många elever byter buss? Svara i hela elever.' }.rubrik, 'delen',
    steg([ rd({ etikett: 'Buss:' }.etikett, 43, 568, EXAKT, E.elever), rd({ etikett: 'Byter:' }.etikett, 28, produkt(43, 568), 0, E.elever) ])),
  // [J 849–851, J 857] 143/389 ≈ 0,368 = 36,8 %
  u({ rubrik: 'I ett val till elevrådet fick Ella 143 av 389 röster. Hur många procent av rösterna fick hon? Svara i procent med en decimal.' }.rubrik, 'andelen', andel(143, 389, DEC))
] }; };

/* ── BLAD 1B ── */
BLAD['1B'] = function(){ return { titel: TITEL, intro: INTRO, dokument: dok('1B'), grupper: [
  // [J 801, L 13] 0,23 · 3 140 = 722,2 ≈ 722 kr
  u({ rubrik: 'Föreningen har samlat in 3 140 kr. 23 % av pengarna går till nya bollar. Hur många kronor går till bollarna? Svara i hela kronor.' }.rubrik, 'delen', delen(23, 3140, 0, E.kr)),
  // [7:G 4140, J 855] 21/38 ≈ 0,55 = 55 %
  u({ rubrik: 'Ett handbollslag vann 21 av 38 matcher under säsongen. Hur många procent av matcherna vann laget? Svara i hela procent.' }.rubrik, 'andelen', andel(21, 38, HEL)),
  // [J 888, I 2096] 1 345 / 0,41 ≈ 3 280 kr, Resten-raden tom
  u({ rubrik: 'Ida har sparat 1 345 kr. Det är 41 % av priset på en dator. Vad kostar datorn? Svara i hela kronor.' }.rubrik, 'hela', hela(41, 1345, 0, E.kr, TOM)),
  // [J 845, L blå 25–26] det hela 19 + 26 + 33 = 78; 33/78 ≈ 0,423 = 42,3 %
  u({ rubrik: 'I en skål finns 19 röda, 26 gröna och 33 gula äpplen. Hur många procent av äpplena är gula? Svara i procent med en decimal.' }.rubrik, 'andelen', andel(33, 78, DEC)),
  // [J 810, L 25] 0,36 · 76 = 27,36; 76 − 27,36 ≈ 48,6 liter
  u({ rubrik: 'En tunna rymmer 76 liter. 36 % av vattnet har gått åt. Hur många liter finns kvar? Svara med en decimal.' }.rubrik, 'delen',
    steg([ rd(null, 36, 76, EXAKT, E.liter) ], kombo('−', 76, produkt(36, 76), 1, E.liter))),
  // [7:G 247, K 4518] 100 − 22 = 78 %; 4 690 / 0,78 ≈ 6 013 kr, Resten-raden tom
  u({ rubrik: 'Efter 22 % rabatt kostar en tv 4 690 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, 'hela', hela(78, 4690, 0, E.kr, TOM)),
  // [7:G 4171, J 807] 0,115 · 31 870 = 3 665,05 ≈ 3 665 invånare
  u({ rubrik: 'En stad har 31 870 invånare. 11,5 % av dem är över 75 år. Hur många invånare är över 75 år? Svara i hela invånare.' }.rubrik, 'delen', delen(11.5, 31870, 0, E.invanare)),
  // [Y 55, 4.3 nr 44] 16 / 0,34 ≈ 47 mål, Resten-raden tom
  u({ rubrik: 'En spelare gjorde 16 mål under säsongen. Det var 34 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål.' }.rubrik, 'hela', hela(34, 16, 0, E.mal, TOM)),
  // [J 880, K 4226] 4,6 m = 460 cm; 65/460 ≈ 0,141 = 14,1 %
  u({ rubrik: 'En planka är 4,6 m lång. Omar sågar av 65 cm. Hur många procent av plankan sågar han av? Svara i procent med en decimal.' }.rubrik, 'andelen', andel(65, 460, DEC)),
  // [4.3 nr 49, 51] 100 − 26 = 74 %; 3 774 / 0,74 = 5 100 kr; Resten = 5 100 − 3 774 = 1 326 kr
  u({ rubrik: 'En säng kostar 3 774 kr efter rabatt. Rabatten var 26 %. Hur många kronor var rabatten? Räkna exakt.' }.rubrik, 'hela', hela(74, 3774, EXAKT, E.kr, REST)),
  // [F 2028, K 4426] 0,47 · 634 = 297,98; 0,31 · 297,98 = 92,3738 ≈ 92 elever
  u({ rubrik: 'På en skola går 634 elever. 47 % av eleverna tränar en idrott. 31 % av dem som tränar en idrott simmar. Hur många elever simmar? Svara i hela elever.' }.rubrik, 'delen',
    steg([ rd({ etikett: 'Idrott:' }.etikett, 47, 634, EXAKT, E.elever), rd({ etikett: 'Simmar:' }.etikett, 31, produkt(47, 634), 0, E.elever) ])),
  // [J 849–851, J 857] 167/412 ≈ 0,405 = 40,5 %
  u({ rubrik: 'I ett val till elevrådet fick Omar 167 av 412 röster. Hur många procent av rösterna fick han? Svara i procent med en decimal.' }.rubrik, 'andelen', andel(167, 412, DEC))
] }; };

/* MOMENTET: ett blad, varianterna A och B, utan bladtitel (momentsidan: "Blad 1"). NivaRad: Blad 1 är alltid öppet. */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'],
  nivaPrefix: 'ak8k3d3', nivaId: 'blandat', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' } ] };

window.BLAD_AK8_K3_D3_BLANDAT = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
