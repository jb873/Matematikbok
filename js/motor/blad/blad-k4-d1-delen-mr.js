/* blad-k4-d1-delen-mr.js — F-MOMENTET "ANDEL, DEL OCH HELA MED MINIRÄKNARE" i sjuans avsnitt Delen (åk 7, kapitel 4
   Procent; F i åk 7, kärna i åk 8: åttans moment 3 länkar hit). Blad 1–3, varianterna A och B (Joachim 2026-12-05).
   Källa: doc/innehall/k4-d1-procent-moment3-miniraknare.md — åttans procentchatt, kontrollräknad av ramverkschatten
   2026-12-05, ordagrant. Byggt som Andelens F-moment (blad-k4-d1-andelen-mr.js). Det hela får sitt F-moment senare.
   MOMENT OCH BLAD (KONVENTIONER): bladen har ingen titel — momentsidan visar "Blad 1" … "Blad 3", bladets rubrik är
   momentets namn. Bara Blad 1 har rubriker som namnger metoden. Hakparenteserna (förlagan, [författad], [spiral]) står i
   kommentarerna, inte på bladet. Inga hjälptexter.
   SVARSRADEN (Joachim 2026-12-05): stegraden med mr (KONVENTIONER: DELENS RAD MED MINIRÄKNARE), ingen ny radtyp.
     ett steg   "▢ % = ▢ · ▢ ≈ ▢ kr"  procenttalet, decimalformen (formruta: 0,17 och 0,125 godkänns, 17 och 17/100
                underkänns), det hela, svaret med decimaler (0 eller 1) och enhet. Faktorerna i fast ordning; bara värdet
                rättas (stegradens krav på steg och faktor gäller inte).
     två steg   exakta rader "▢ % = ▢ · ▢ = ▢" (produkten utan avrundning), sedan kombinationsraden "▢ + ▢ ≈ ▢" eller
                "▢ − ▢ ≈ ▢" (kombo.decimaler). Procent av procent: den första raden exakt, den andra med ≈.
   AVRUNDNINGSREGELN och beskeden som i Andelen (formrutans decimaler, avrundatBesked i blad-karna-b.js): "Nästan –
   avrunda först i sista steget" (en enhet fel i sista siffran — också när delarna avrundats först), "Avrunda som
   uppgiften säger" (fel antal decimaler).
   LOGGNINGEN: raden loggar ett försök (rad.loggRad, KONVENTIONER: PROCENTRADEN ÄR ETT FÖRSÖK), rätt bara om alla rutor
   är rätt. En uppgift i två steg är en rad.
   Blad 1: frågan ("17 % av 386 kr? Svara i hela kronor.") på bokstavens rad och raden hel under (K-D, som Andelens
   Blandat). Blad 3: raderna märkta med namn ("Kläder:", "8A:", "Vänster:"); flervalen, tecknet (A–C) och sant/falskt
   med valrutan, som fortsättningsrader (rad.forts) där filen inte har a) och b).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, därefter 80 % rätta rutor på bladet före.
   Mastery (kapitel 4:s store): lövet "Delen" (proc-delen:rakna), samma som sjuans moment Delen. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, DELEN = 'proc-delen:rakna';
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
function medNod(blad){ return Y.medNod(DELEN, blad); }
function rund(x){ return Math.round(x * 1e6) / 1e6; }
function produkt(procent, hela){ return rund(procent * hela / 100); }
/* EN RAD "▢ % = ▢ · ▢ ≈ ▢ enhet" (d = decimaler: ≈ och avrundat svar) eller "▢ % = ▢ · ▢ = ▢ enhet" (d null: exakt). */
function rd(etikett, procent, hela, d, enhet){
  var h = { procent: procent, hela: hela };
  if(d != null) h.decimaler = d;
  if(enhet) h.enhet = enhet;
  if(etikett) h.etikett = etikett;
  return h;
}
var EXAKT = null;
/* SVARSRADEN: en stegrad med mr — raderna och ev. kombinationsraden. o.fraga: frågan på bokstavens rad och raden hel
   under; o.forts: ingen bokstav. */
function steg(rader, kombo, o){
  var r = { typ: 'stegrad', loggRad: true, mr: rader };
  if(kombo) r.kombo = kombo;
  if(o && o.fraga) r.fraga = o.fraga;
  if(o && o.forts) r.forts = true;
  return r;
}
function ett(procent, hela, d, enhet, o){ return steg([ rd(null, procent, hela, d, enhet) ], null, o); }
// Kombinationsraden "a + b ≈ svaret" (eller −): a och b är de exakta delarna, d svarets decimaler.
function kombo(tecken, a, b, d, enhet){ var k = { tecken: tecken, a: a, b: b, decimaler: d }; if(enhet) k.enhet = enhet; return k; }
// Flerval, tecken och sant/falskt med valrutan: ett rätt alternativ.
function val(alt, ratt, fraga, forts){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; if(forts) r.forts = true; return r; }
function dok(blad, tak){
  return { del: 'Del 1 Procent', moment: 'Andel, del och hela med miniräknare', blad: blad, arskurs: 7, roll: 'fördjupning',
           metod: 'Delen = procenttalet i decimalform · det hela, med miniräknare', takregel: tak,
           kalla: 'doc/innehall/k4-d1-procent-moment3-miniraknare.md' };
}
/* Elevtext i fält (elevtext-låset). Ordagrant ur innehållsfilen. Enheterna efter rutorna står i E, som i Delen. */
var TITEL = { titel: 'Andel, del och hela med miniräknare' }.titel;
var T = {
  intro:  { intro: 'Hur mycket är … Använd miniräknaren.' }.intro,
  hela:   { rubrik: 'Procent i hela tal' }.rubrik,
  dec:    { rubrik: 'Procent med decimaler' }.rubrik,
  bland:  { rubrik: 'Blandat' }.rubrik,
  hk:     { fraga: 'Svara i hela kronor.' }.fraga,
  ed:     { fraga: 'Svara med en decimal.' }.fraga,
  fel:    { fraga: 'Vad är fel?' }.fraga,
  rakna:  { fraga: 'Räkna rätt.' }.fraga,
  exakt:  { rubrik: 'Räkna exakt.' }.rubrik,
  tecken: { rubrik: 'Räkna exakt. Sätt sedan ut rätt tecken.' }.rubrik,
  storst: { fraga: 'I vilken butik blir rabatten störst i kronor?' }.fraga,
  vanster: { etikett: 'Vänster:' }.etikett, hoger: { etikett: 'Höger:' }.etikett,
  k8a:    { etikett: '8A:' }.etikett, k8b: { etikett: '8B:' }.etikett, butikA: { etikett: 'Butik A:' }.etikett
};
var E = { kr: 'kr', kg: 'kg', m: 'm', elever: 'elever', dl: 'dl', invanare: 'invånare', gb: 'GB', min: 'min', km: 'km',
          biljetter: 'biljetter', ton: 'ton', liter: 'liter', askadare: 'åskådare' };
var ALT = {
  tecken: [ { alt: 'A. <' }.alt, { alt: 'B. >' }.alt, { alt: 'C. =' }.alt ],
  sf:     [ { alt: 'Sant' }.alt, { alt: 'Falskt' }.alt ],
  butik:  [ { alt: 'A. Butik A' }.alt, { alt: 'B. Butik B' }.alt, { alt: 'C. Rabatten är lika stor' }.alt ],
  // Hitta felet: samma fyra fel, i olika ordning i A och B (filen: rätt svar C A D B i A, A C B D i B).
  felA:   [ { alt: 'A. Decimalformen är fel.' }.alt, { alt: 'B. Det som är kvar är uträknat i stället för delen.' }.alt,
            { alt: 'C. Svaret är avrundat nedåt i stället för uppåt.' }.alt, { alt: 'D. Det är delat i stället för multiplicerat.' }.alt ],
  felB:   [ { alt: 'A. Svaret är avrundat nedåt i stället för uppåt.' }.alt, { alt: 'B. Det är delat i stället för multiplicerat.' }.alt,
            { alt: 'C. Decimalformen är fel.' }.alt, { alt: 'D. Det som är kvar är uträknat i stället för delen.' }.alt ]
};
// "17 % av 386 kr? Svara i hela kronor." (Blad 1): frågan på bokstavens rad och raden hel under (K-D).
function b1(fraga, procent, hela, d, enhet){ return ett(procent, hela, d, enhet, { fraga: fraga + ' ' + (d ? T.ed : T.hk) }); }
/* DELAT MED ETT DECIMALTAL, staplat (Blad 3 nr 10: "289 / 0,34 = 850 kg"): bråkets markering som brakUt i bladkärnan ger
   heltalsbråken ("31/86" i Andelen). brakUt läser bara heltal och skulle göra 0,34 till 0 och ,34 (KO), så bråket
   skrivs här. Talen är matematik; orden står i fält. */
function delat(t, n){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n + '</span></span>'; }
// Hitta felet (Blad 3 nr 8–11): a) vad är fel (A–D), b) räkna rätt.
function hittaFelet(rubrik, rakning, alt, ratt, procent, hela, d, enhet){
  return g(rubrik, [ val(alt, alt['ABCD'.indexOf(ratt)], T.fel), ett(procent, hela, d, enhet, { fraga: T.rakna }) ], [rakning]);
}
var BLAD = {};

/* ── BLAD 1A — metoden: sorterad start (procent i hela tal, procent med decimaler), sedan blandat ── */
BLAD['1A'] = function(){ return medNod({ titel: TITEL, intro: T.intro, dokument: dok('1A', 'golv'), grupper: [
  // [7:G exempel 19–20, 7:H s. 210, L 10–12, J 871–872]
  g(T.hela, [ b1({ fraga: '17 % av 386 kr?' }.fraga, 17, 386, 0, E.kr), b1({ fraga: '23 % av 1 245 kr?' }.fraga, 23, 1245, 0, E.kr),
              b1({ fraga: '38 % av 74 kg?' }.fraga, 38, 74, 1, E.kg), b1({ fraga: '62 % av 857 kr?' }.fraga, 62, 857, 0, E.kr),
              b1({ fraga: '7 % av 349 kr?' }.fraga, 7, 349, 0, E.kr), b1({ fraga: '46 % av 93 m?' }.fraga, 46, 93, 1, E.m) ]),
  // [7:G 4161–4162, 4171, 7:H 5110]
  g(T.dec, [ b1({ fraga: '12,5 % av 347 kr?' }.fraga, 12.5, 347, 0, E.kr), b1({ fraga: '4,8 % av 2 655 kr?' }.fraga, 4.8, 2655, 0, E.kr),
             b1({ fraga: '0,6 % av 1 385 kr?' }.fraga, 0.6, 1385, 1, E.kr), b1({ fraga: '37,5 % av 89 kg?' }.fraga, 37.5, 89, 1, E.kg),
             b1({ fraga: '2,5 % av 618 kr?' }.fraga, 2.5, 618, 0, E.kr), b1({ fraga: '18,4 % av 257 kr?' }.fraga, 18.4, 257, 1, E.kr) ]),
  // [J 896–897, K 4212, L blå 1–5]
  g(T.bland, [ b1({ fraga: '31 % av 529 kr?' }.fraga, 31, 529, 0, E.kr), b1({ fraga: '8,5 % av 746 kr?' }.fraga, 8.5, 746, 1, E.kr),
               b1({ fraga: '67 % av 48 kg?' }.fraga, 67, 48, 1, E.kg), b1({ fraga: '0,8 % av 3 240 kr?' }.fraga, 0.8, 3240, 0, E.kr),
               b1({ fraga: '43 % av 815 kr?' }.fraga, 43, 815, 0, E.kr), b1({ fraga: '13,6 % av 79 m?' }.fraga, 13.6, 79, 1, E.m),
               b1({ fraga: '9 % av 1 137 kr?' }.fraga, 9, 1137, 0, E.kr), b1({ fraga: '22,5 % av 163 kg?' }.fraga, 22.5, 163, 1, E.kg) ])
] }); };

/* ── BLAD 2A — lästal blandade: ett steg, byta enhet och tid, större tal ── */
BLAD['2A'] = function(){ return medNod({ titel: TITEL, dokument: dok('2A', 'mellan'), grupper: [
  // [J 801, L 13]
  g({ rubrik: 'På en skola går 563 elever. 42 % av dem åker buss till skolan. Hur många elever åker buss? Svara i hela elever.' }.rubrik, [ ett(42, 563, 0, E.elever) ]),
  // [7:G 4156, L blå 6]
  g({ rubrik: 'Ella har sparat 3 870 kr. Hon använder 18 % av pengarna till en present. Hur mycket kostar presenten? Svara i hela kronor.' }.rubrik, [ ett(18, 3870, 0, E.kr) ]),
  // [J 880, 7:H 5117] — 12 liter = 120 dl
  g({ rubrik: 'En hink rymmer 12 liter. Den är fylld till 64 %. Hur många deciliter vatten finns i hinken? Svara i hela deciliter.' }.rubrik, [ ett(64, 120, 0, E.dl) ]),
  // [7:D 33–46, J 807]
  g({ rubrik: 'En stad har 48 760 invånare. 21,5 % av dem är under 20 år. Hur många invånare är under 20 år? Svara i hela invånare.' }.rubrik, [ ett(21.5, 48760, 0, E.invanare) ]),
  // [7:G 4161, K 4224]
  g({ rubrik: 'En mobil har 128 GB lagring. Bilderna tar 37 % av lagringen. Hur många GB tar bilderna? Svara med en decimal.' }.rubrik, [ ett(37, 128, 1, E.gb) ]),
  // [7:H 5111] — 6 h 35 min = 395 min
  g({ rubrik: 'En skoldag är 6 timmar och 35 minuter. 23 % av tiden är raster. Hur många minuter är raster? Svara i hela minuter.' }.rubrik, [ ett(23, 395, 0, E.min) ]),
  // [J 804, L 14]
  g({ rubrik: 'En cykelväg är 7,4 km. 37 % av vägen går genom skog. Hur många kilometer går genom skog? Svara i kilometer med en decimal.' }.rubrik, [ ett(37, 7.4, 1, E.km) ]),
  // [7:G 4171, J 805]
  g({ rubrik: 'En konsert sålde 18 640 biljetter. 6,5 % av biljetterna såldes till elever. Hur många biljetter såldes till elever? Svara i hela biljetter.' }.rubrik, [ ett(6.5, 18640, 0, E.biljetter) ]),
  // [I 2054, J 880] — 3 450 kg = 3,45 ton
  g({ rubrik: 'En lastbil har 3 450 kg last. 27 % av lasten är frukt. Hur många ton frukt har lastbilen? Svara i ton med en decimal.' }.rubrik, [ ett(27, 3.45, 1, E.ton) ]),
  // [J 813, 7:H 5112] — 9,99 ≈ 10
  g({ rubrik: 'I en klass går 27 elever. 37 % av dem spelar fotboll. Hur många elever spelar fotboll? Svara i hela elever.' }.rubrik, [ ett(37, 27, 0, E.elever) ])
] }); };

/* ── BLAD 3A — ökad svårighet: flera delar, det som är kvar, procent av procent, jämföra, lika värden, rabatt, hitta
   felet, spiral (nr 12) ── */
BLAD['3A'] = function(){ return medNod({ titel: TITEL, dokument: dok('3A', 'tak'), grupper: [
  // [J 813, 7:H 5147] — avrundas delarna först blir det 1 254 kr
  g({ rubrik: 'Omar har 2 460 kr. Han lägger 34 % av pengarna på kläder och 17 % på spel. Hur mycket lägger han sammanlagt? Svara i hela kronor.' }.rubrik, [
    steg([ rd({ etikett: 'Kläder:' }.etikett, 34, 2460, EXAKT, E.kr), rd({ etikett: 'Spel:' }.etikett, 17, 2460, EXAKT, E.kr) ],
         kombo('+', produkt(34, 2460), produkt(17, 2460), 0, E.kr)) ]),
  // [J 810, L 25]
  g({ rubrik: 'En tank rymmer 67 liter bensin. 38 % av bensinen har gått åt. Hur mycket bensin finns kvar? Svara med en decimal.' }.rubrik, [
    steg([ rd(null, 38, 67, EXAKT, E.liter) ], kombo('−', 67, produkt(38, 67), 1, E.liter)) ]),
  // [7:H 5190, J 813] — avrundas delarna först blir det 34 elever
  g({ rubrik: 'I klass 8A går 27 elever och i klass 8B går 31 elever. 51 % av eleverna i 8A och 63 % av eleverna i 8B åker buss. Hur många elever åker buss sammanlagt? Svara i hela elever.' }.rubrik, [
    steg([ rd(T.k8a, 51, 27, EXAKT, E.elever), rd(T.k8b, 63, 31, EXAKT, E.elever) ], kombo('+', produkt(51, 27), produkt(63, 31), 0, E.elever)) ]),
  // [F 2028, K 4426] — det hela i andra raden är den första radens exakta svar
  g({ rubrik: 'På en skola går 642 elever. 46 % av eleverna spelar ett instrument. 36 % av dem som spelar ett instrument spelar piano. Hur många elever spelar piano? Svara i hela elever.' }.rubrik, [
    steg([ rd({ etikett: 'Instrument:' }.etikett, 46, 642, EXAKT, E.elever), rd({ etikett: 'Piano:' }.etikett, 36, produkt(46, 642), 0, E.elever) ]) ]),
  // [7:H 5113]
  g(T.tecken, [ steg([ rd(T.vanster, 17, 643, EXAKT, E.kr), rd(T.hoger, 23, 478, EXAKT, E.kr) ]), val(ALT.tecken, ALT.tecken[0], null, true) ],
    [ { text: '17 % av 643 kr ▢ 23 % av 478 kr' }.text ]),
  // [7:G 84, K 4438]
  g(T.exakt, [ steg([ rd({ etikett: '18 % av 37:' }.etikett, 18, 37, EXAKT), rd({ etikett: '37 % av 18:' }.etikett, 37, 18, EXAKT) ]),
    val(ALT.sf, ALT.sf[0], { fraga: 'Sant eller falskt? 18 % av 37 är lika mycket som 37 % av 18.' }.fraga, true) ]),
  // [7:H 5116] — 135,84 kr mot 120 kr
  g({ rubrik: 'En jacka kostar 849 kr i båda butikerna. Butik A ger 16 % rabatt. Butik B ger 120 kr rabatt. Räkna exakt.' }.rubrik, [
    steg([ rd(T.butikA, 16, 849, EXAKT, E.kr) ]), val(ALT.butik, ALT.butik[0], T.storst, true) ]),
  // [författad]
  hittaFelet({ rubrik: 'Hur mycket är 27 % av 647 kr? Svara i hela kronor.' }.rubrik, { text: 'Maja räknar så här: 0,27 · 647 = 174,69 ≈ 174 kr' }.text, ALT.felA, 'C', 27, 647, 0, E.kr),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: 'Hur mycket är 6 % av 835 kr? Svara i hela kronor.' }.rubrik, { text: 'Noah räknar så här: 0,6 · 835 = 501 kr' }.text, ALT.felA, 'A', 6, 835, 0, E.kr),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: 'Hur mycket är 34 % av 289 kg? Svara med en decimal.' }.rubrik, { text: 'Sara räknar så här:' }.text + ' ' + delat('289', '0,34') + ' = 850 ' + E.kg, ALT.felA, 'D', 34, 289, 1, E.kg),
  // [7:E 16, J 810]
  hittaFelet({ rubrik: 'En jacka kostar 1 185 kr. Rabatten är 36 %. Hur många kronor är rabatten? Svara i hela kronor.' }.rubrik, { text: 'Leo räknar så här: 0,64 · 1 185 = 758,4 ≈ 758 kr' }.text, ALT.felA, 'B', 36, 1185, 0, E.kr),
  // [spiral blad 1, 7:G 4161]
  g({ rubrik: 'Hur mycket är 7,5 % av 2 384 kr? Svara i hela kronor.' }.rubrik, [ ett(7.5, 2384, 0, E.kr) ])
] }); };

/* ── BLAD 1B ── */
BLAD['1B'] = function(){ return medNod({ titel: TITEL, intro: T.intro, dokument: dok('1B', 'golv'), grupper: [
  // [7:G exempel 19–20, 7:H s. 210, L 10–12, J 871–872]
  g(T.hela, [ b1({ fraga: '19 % av 427 kr?' }.fraga, 19, 427, 0, E.kr), b1({ fraga: '27 % av 1 318 kr?' }.fraga, 27, 1318, 0, E.kr),
              b1({ fraga: '34 % av 83 kg?' }.fraga, 34, 83, 1, E.kg), b1({ fraga: '58 % av 934 kr?' }.fraga, 58, 934, 0, E.kr),
              b1({ fraga: '9 % av 263 kr?' }.fraga, 9, 263, 0, E.kr), b1({ fraga: '41 % av 97 m?' }.fraga, 41, 97, 1, E.m) ]),
  // [7:G 4161–4162, 4171, 7:H 5110]
  g(T.dec, [ b1({ fraga: '17,5 % av 293 kr?' }.fraga, 17.5, 293, 0, E.kr), b1({ fraga: '3,6 % av 2 815 kr?' }.fraga, 3.6, 2815, 0, E.kr),
             b1({ fraga: '0,7 % av 1 465 kr?' }.fraga, 0.7, 1465, 1, E.kr), b1({ fraga: '62,5 % av 77 kg?' }.fraga, 62.5, 77, 1, E.kg),
             b1({ fraga: '1,5 % av 734 kr?' }.fraga, 1.5, 734, 0, E.kr), b1({ fraga: '14,2 % av 239 kr?' }.fraga, 14.2, 239, 1, E.kr) ]),
  // [J 896–897, K 4212, L blå 1–5]
  g(T.bland, [ b1({ fraga: '29 % av 617 kr?' }.fraga, 29, 617, 0, E.kr), b1({ fraga: '6,5 % av 854 kr?' }.fraga, 6.5, 854, 1, E.kr),
               b1({ fraga: '73 % av 56 kg?' }.fraga, 73, 56, 1, E.kg), b1({ fraga: '0,9 % av 2 870 kr?' }.fraga, 0.9, 2870, 0, E.kr),
               b1({ fraga: '37 % av 763 kr?' }.fraga, 37, 763, 0, E.kr), b1({ fraga: '11,8 % av 67 m?' }.fraga, 11.8, 67, 1, E.m),
               b1({ fraga: '3 % av 1 459 kr?' }.fraga, 3, 1459, 0, E.kr), b1({ fraga: '27,5 % av 187 kg?' }.fraga, 27.5, 187, 1, E.kg) ])
] }); };

/* ── BLAD 2B ── */
BLAD['2B'] = function(){ return medNod({ titel: TITEL, dokument: dok('2B', 'mellan'), grupper: [
  // [J 801, L 13]
  g({ rubrik: 'På en skola går 647 elever. 38 % av dem cyklar till skolan. Hur många elever cyklar? Svara i hela elever.' }.rubrik, [ ett(38, 647, 0, E.elever) ]),
  // [7:G 4156, L blå 6]
  g({ rubrik: 'Omar har sparat 4 230 kr. Han använder 16 % av pengarna till en biobiljett och mat. Hur mycket kostar det? Svara i hela kronor.' }.rubrik, [ ett(16, 4230, 0, E.kr) ]),
  // [J 880, 7:H 5117] — 8 liter = 80 dl
  g({ rubrik: 'En vattenkanna rymmer 8 liter. Den är fylld till 57 %. Hur många deciliter vatten finns i kannan? Svara i hela deciliter.' }.rubrik, [ ett(57, 80, 0, E.dl) ]),
  // [7:D 33–46, J 807]
  g({ rubrik: 'En stad har 53 180 invånare. 18,5 % av dem är över 70 år. Hur många invånare är över 70 år? Svara i hela invånare.' }.rubrik, [ ett(18.5, 53180, 0, E.invanare) ]),
  // [7:G 4161, K 4224]
  g({ rubrik: 'En dator har 256 GB lagring. Spelen tar 29 % av lagringen. Hur många GB tar spelen? Svara med en decimal.' }.rubrik, [ ett(29, 256, 1, E.gb) ]),
  // [7:H 5111] — 6 h 55 min = 415 min
  g({ rubrik: 'En skoldag är 6 timmar och 55 minuter. 17 % av tiden är raster. Hur många minuter är raster? Svara i hela minuter.' }.rubrik, [ ett(17, 415, 0, E.min) ]),
  // [J 804, L 14]
  g({ rubrik: 'En löparbana i skogen är 8,6 km. 43 % av banan går uppför. Hur många kilometer går uppför? Svara i kilometer med en decimal.' }.rubrik, [ ett(43, 8.6, 1, E.km) ]),
  // [7:G 4171, J 805]
  g({ rubrik: 'En fotbollsmatch hade 21 380 åskådare. 4,5 % av dem var barn. Hur många åskådare var barn? Svara i hela åskådare.' }.rubrik, [ ett(4.5, 21380, 0, E.askadare) ]),
  // [I 2054, J 880] — 2 870 kg = 2,87 ton
  g({ rubrik: 'En båt har 2 870 kg last. 33 % av lasten är trä. Hur många ton trä har båten? Svara i ton med en decimal.' }.rubrik, [ ett(33, 2.87, 1, E.ton) ]),
  // [J 813, 7:H 5112] — 8,99 ≈ 9
  g({ rubrik: 'I en klass går 29 elever. 31 % av dem har en katt hemma. Hur många elever har en katt? Svara i hela elever.' }.rubrik, [ ett(31, 29, 0, E.elever) ])
] }); };

/* ── BLAD 3B ── */
BLAD['3B'] = function(){ return medNod({ titel: TITEL, dokument: dok('3B', 'tak'), grupper: [
  // [J 813, 7:H 5147] — avrundas delarna först blir det 1 445 kr
  g({ rubrik: 'Alva har 3 140 kr. Hon lägger 27 % av pengarna på skor och 19 % på böcker. Hur mycket lägger hon sammanlagt? Svara i hela kronor.' }.rubrik, [
    steg([ rd({ etikett: 'Skor:' }.etikett, 27, 3140, EXAKT, E.kr), rd({ etikett: 'Böcker:' }.etikett, 19, 3140, EXAKT, E.kr) ],
         kombo('+', produkt(27, 3140), produkt(19, 3140), 0, E.kr)) ]),
  // [J 810, L 25]
  g({ rubrik: 'En tank rymmer 54 liter bensin. 43 % av bensinen har gått åt. Hur mycket bensin finns kvar? Svara med en decimal.' }.rubrik, [
    steg([ rd(null, 43, 54, EXAKT, E.liter) ], kombo('−', 54, produkt(43, 54), 1, E.liter)) ]),
  // [7:H 5190, J 813] — avrundas delarna först blir det 29 elever
  g({ rubrik: 'I klass 8A går 29 elever och i klass 8B går 26 elever. 51 % av eleverna i 8A och 52 % av eleverna i 8B har en mobil med sprucken skärm. Hur många elever har en sprucken skärm sammanlagt? Svara i hela elever.' }.rubrik, [
    steg([ rd(T.k8a, 51, 29, EXAKT, E.elever), rd(T.k8b, 52, 26, EXAKT, E.elever) ], kombo('+', produkt(51, 29), produkt(52, 26), 0, E.elever)) ]),
  // [F 2028, K 4426] — avrundas idrott först blir det 144 elever
  g({ rubrik: 'På en skola går 718 elever. 54 % av eleverna tränar en idrott. 37 % av dem som tränar en idrott spelar fotboll. Hur många elever spelar fotboll? Svara i hela elever.' }.rubrik, [
    steg([ rd({ etikett: 'Idrott:' }.etikett, 54, 718, EXAKT, E.elever), rd({ etikett: 'Fotboll:' }.etikett, 37, produkt(54, 718), 0, E.elever) ]) ]),
  // [7:H 5113]
  g(T.tecken, [ steg([ rd(T.vanster, 31, 367, EXAKT, E.kr), rd(T.hoger, 26, 434, EXAKT, E.kr) ]), val(ALT.tecken, ALT.tecken[1], null, true) ],
    [ { text: '31 % av 367 kr ▢ 26 % av 434 kr' }.text ]),
  // [7:G 84, K 4438]
  g(T.exakt, [ steg([ rd({ etikett: '23 % av 61:' }.etikett, 23, 61, EXAKT), rd({ etikett: '61 % av 23:' }.etikett, 61, 23, EXAKT) ]),
    val(ALT.sf, ALT.sf[0], { fraga: 'Sant eller falskt? 23 % av 61 är lika mycket som 61 % av 23.' }.fraga, true) ]),
  // [7:H 5116] — 115,96 kr mot 120 kr
  g({ rubrik: 'Ett par skor kostar 892 kr i båda butikerna. Butik A ger 13 % rabatt. Butik B ger 120 kr rabatt. Räkna exakt.' }.rubrik, [
    steg([ rd(T.butikA, 13, 892, EXAKT, E.kr) ]), val(ALT.butik, ALT.butik[1], T.storst, true) ]),
  // [författad]
  hittaFelet({ rubrik: 'Hur mycket är 38 % av 589 kr? Svara i hela kronor.' }.rubrik, { text: 'Elias räknar så här: 0,38 · 589 = 223,82 ≈ 223 kr' }.text, ALT.felB, 'A', 38, 589, 0, E.kr),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: 'Hur mycket är 8 % av 715 kr? Svara i hela kronor.' }.rubrik, { text: 'Ida räknar så här: 0,8 · 715 = 572 kr' }.text, ALT.felB, 'C', 8, 715, 0, E.kr),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: 'Hur mycket är 26 % av 351 kg? Svara med en decimal.' }.rubrik, { text: 'Kim räknar så här:' }.text + ' ' + delat('351', '0,26') + ' = 1 350 ' + E.kg, ALT.felB, 'B', 26, 351, 1, E.kg),
  // [7:E 16, J 810]
  hittaFelet({ rubrik: 'Ett par skor kostar 945 kr. Rabatten är 17 %. Hur många kronor är rabatten? Svara i hela kronor.' }.rubrik, { text: 'Vera räknar så här: 0,83 · 945 = 784,35 ≈ 784 kr' }.text, ALT.felB, 'D', 17, 945, 0, E.kr),
  // [spiral blad 1, 7:G 4161]
  g({ rubrik: 'Hur mycket är 5,5 % av 2 618 kr? Svara i hela kronor.' }.rubrik, [ ett(5.5, 2618, 0, E.kr) ])
] }); };

/* MOMENTET: tre blad, varianterna A och B, utan bladtitlar (momentsidan: "Blad 1" … "Blad 3"). Spärren: NivaRad, krav
   80 % rätta rutor på bladet före; Blad 1 och 2 alltid öppna. roll: F i åk 7 (momentsidans märke). */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'], roll: 'fordjupning',
  nivaPrefix: 'k4d1', nivaId: 'delen_mr', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K4_D1_DELEN_MR = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
