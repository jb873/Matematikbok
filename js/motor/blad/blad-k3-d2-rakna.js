/* blad-k3-d2-rakna.js — MÖNSTER (åk 7, k3 d2), MOMENT 5 "Räkna med uttryck" (steg 5): Blad 1–3 i variant A och B.
   Källa: doc/innehall/k3-d2-monster-steg5.md (A) och doc/innehall/k3-d2-monster-steg5-B.md (B), mönsterchatten
   2026-12-01, kontrollräknade av ramverkschatten. Uppgifter, tal, uttryck och facit ordagrant; förlagan [inom
   hakparentes] står bara här i kommentarerna.
   Byggt som steg 1–4: bladen har ingen titel, bladets rubrik är momentets namn, bara Blad 1 har metodrubrikerna
   (instruktionen under rubriken, grupp.meningar); Blad 2 och 3 utan rubriker.
   SVARSFORMAT (befintliga): talrutor och uttrycksrutor som luckor i mening ("Uttrycket är ▢. Ta bort ▢. Dela med ▢.
   Figur ▢", rad.tabb: talföljdens mellanrum och minus som −), flerval (valrutan), talföljdsraden som tabellrad
   (Blad 3 nr 4 b: P- och Q-raden med sex rutor, Q-raden och svaret som fortsättningsrader, rad.forts), figurerna ur
   svg-monster.js. RÄTTNING: uttrycksrutorna enligt KONVENTIONER fall 2 (likvärdiga uttryck godtas), talrutorna på
   värde; negativa svar visas med riktigt minustecken (−4, −6).
   MASTERY: alg-monster-rakna:rakna ("Räkna med uttryck ur mönster", k3-taxonomin), k3-storen.
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på Blad 2A eller 2B.
   Ingen nätväg. */
(function(){
'use strict';
var NOD = 'alg-monster-rakna:rakna';
function M(){ return window.SvgMonster; }
function g(rubrik, rader, meningar){
  var gr = { rubrik: rubrik, logg: NOD, loggStore: 'k3', rader: rader };
  if(meningar) gr.meningar = meningar;
  return gr;
}
function u(facit){ return { uttryck: facit }; }
// Lucka i mening (talföljdens mellanrum, minus som −); fraga = raden ovanför (talföljden eller frågan).
function lt(text, svar, fraga, forts){ var r = { typ: 'lucka', tabb: true, vars: 'n', text: text, svar: [].concat(svar) }; if(fraga) r.fraga = fraga; if(forts) r.forts = true; return r; }
// Tabellrad: etiketten och sex rutor ("P:   ▢   ▢   ▢   ▢   ▢   ▢").
function tabellrad(fore, svar, fraga, forts){ var r = { typ: 'talfoljd', tabb: true, fore: fore, termer: svar.map(function(){ return null; }), facit: svar }; if(fraga) r.fraga = fraga; if(forts) r.forts = true; return r; }
function figur(familj){ return { typ: 'figur', familj: familj }; }
function val(fraga, alt, ratt, familj){
  var r = { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] };
  if(familj) r.svg = M() ? M().treForsta(familj) : '';
  return r;
}
function abc(a, b, c, ratt){ var alt = ['A. ' + a, 'B. ' + b, 'C. ' + c]; return { alt: alt, ratt: alt['ABC'.indexOf(ratt)] }; }
function v(fraga, x, familj){ return val(fraga, x.alt, x.ratt, familj); }
// Elevtext i fält (elevtext-låset ser bara kända fält). Ordagrant ur klartexten.
var TITEL = { titel: 'Räkna med uttryck' }.titel;
var T = {
  rakna: { rubrik: 'Räkna med uttrycket' }.rubrik,
  talNr: { mening: 'n är talets nummer.' }.mening,
  forst: { rubrik: 'Skriv uttrycket först' }.rubrik,
  vilkenFigur: { rubrik: 'Vilken figur?' }.rubrik,
  baklanges: { mening: 'Räkna baklänges: ta först bort konstanten, dela sedan med talet framför n.' }.mening,
  tabort: { text: 'Uttrycket är __. Ta bort __. Dela med __. Figur __' }.text,
  laggtill: { text: 'Uttrycket är __. Lägg till __. Dela med __. Figur __' }.text,
  vilketNr: { rubrik: 'Vilket nummer?' }.rubrik,
  nummer3: { text: 'Ta bort __. Dela med __. Nummer __' }.text,
  blandat: { rubrik: 'Blandat' }.rubrik,
  blad2: { intro: 'n är talets eller figurens nummer.' }.intro,
  borden: { rubrik: 'Borden ställs ihop som i figuren.' }.rubrik,
  finns: { rubrik: 'Finns det en sådan figur?' }.rubrik,
  klass: { rubrik: 'En klass ska äta tillsammans. Borden ställs ihop som i figuren.' }.rubrik,
  flest: { fraga: 'Vilket mönster har flest i figur 10?' }.fraga,
  tabell: { fraga: 'Skriv antalet i figur 1–6 för P och Q och hitta figuren där de har lika många.' }.fraga,
  likaMånga: { text: 'P och Q har lika många i figur __' }.text,
  negativ: { text: 'Det första negativa talet är __. Det har nummer __' }.text,
  figurNr: { text: 'Figur __' }.text,
  uttrTal: function(n){ return { text: 'Uttrycket är __. Tal nummer ' }.text + n + ' är __'; }
};
// "Talföljden 3n + 20. Tal nummer 10 är ▢"
function talNr(uttr, n, svar){ return lt({ text: 'Talföljden ' }.text + uttr + '. Tal nummer ' + n + ' är __', [svar]); }
// "Vilket nummer har talet 72 i talföljden 4n + 24?" och "Ta bort ▢. Dela med ▢. Nummer ▢"
function nummer(tal, uttr, svar){ return lt(T.nummer3, svar, { fraga: 'Vilket nummer har talet ' }.fraga + tal + ' i talföljden ' + uttr + '?'); }
var BLAD = {};

/* ══ BLAD 1 — sorterad start (räkna med uttrycket, uttrycket först, vilken figur, vilket nummer), sedan blandat ══ */
BLAD['1A'] = function(){ return { titel: TITEL, grupper: [
  // [GG 2165, 2172, HH 37, 44]
  g(T.rakna, [ talNr('3n + 20', 10, 50), talNr('6n + 18', 20, 138), talNr('4n + 23', 50, 223), talNr('9n + 9', 100, 909) ], [T.talNr]),
  // [HH 40e, 41e, 46e, LL 1001b, 1002c]
  g(T.forst, [ lt(T.uttrTal(20), [u('7n + 7'), 147], '14\t21\t28\t35\tn är talets nummer.'),
               lt(T.uttrTal(100), [u('5n + 5'), 505], '10\t15\t20\t25\tn är talets nummer.'),
               figur('knappar4'), lt({ text: 'Uttrycket är __. Figur 20 har __ knappar.' }.text, [u('4n + 1'), 81]),
               figur('triangelremsa'), lt({ text: 'Uttrycket är __. Figur 50 har __ stickor.' }.text, [u('4n − 1'), 199]) ]),
  // [GG 2173c, 2174b, LL 1001d, 1002d, KK 79c, 80c]
  g(T.vilkenFigur, [ figur('kvadrater'), lt(T.tabort, [u('3n + 1'), 1, 3, 20], { fraga: 'Vilken figur har 61 stickor?' }.fraga),
                     figur('sexhorningar'), lt(T.tabort, [u('5n + 1'), 1, 5, 15], { fraga: 'Vilken figur har 76 stickor?' }.fraga),
                     figur('rosor'), lt(T.tabort, [u('4n + 2'), 2, 4, 20], { fraga: 'Vilken figur har 82 lavendelplantor?' }.fraga),
                     figur('kulorRad'), lt(T.laggtill, [u('2n − 1'), 1, 2, 50], { fraga: 'Vilken figur har 99 kulor?' }.fraga) ], [T.baklanges]),
  // [GG 2179b, KK Exempel 1, HH 53c]
  g(T.vilketNr, [ nummer(72, '4n + 24', [24, 4, 12]), nummer(169, '6n + 19', [19, 6, 25]), nummer(141, '3n + 21', [21, 3, 40]), nummer(488, '8n + 8', [8, 8, 60]) ], [T.talNr]),
  // [GG 2165, 2179, HH 53b, LL 1014c]
  g(T.blandat, [ lt({ text: 'Talföljden 7n + 16. n är talets nummer. Tal nummer 30 är __' }.text, [226]),
                 figur('kvadraterDiagonal'), lt({ text: 'Figur 100 har __ stickor.' }.text, [500]),
                 lt({ text: '10\t18\t26\t34\tn är talets nummer. Tal nummer 50 är __' }.text, [402]),
                 lt({ text: 'Vilket nummer har talet 193 i talföljden 5n + 18?\tNummer __' }.text, [35]),
                 lt({ text: '26\t32\t38\t44\tVilket nummer har talet 128?\tNummer __' }.text, [18]),
                 figur('knapparVinkel'), lt({ text: 'Vilken figur har 70 knappar?\tFigur __' }.text, [35]) ])
] }; };

BLAD['1B'] = function(){ return { titel: TITEL, grupper: [
  g(T.rakna, [ talNr('4n + 28', 10, 68), talNr('7n + 19', 20, 159), talNr('3n + 22', 50, 172), talNr('8n + 12', 100, 812) ], [T.talNr]),
  g(T.forst, [ lt(T.uttrTal(20), [u('6n + 22'), 142], '28\t34\t40\t46\tn är talets nummer.'),
               lt(T.uttrTal(100), [u('9n + 10'), 910], '19\t28\t37\t46\tn är talets nummer.'),
               figur('langaSexhorningar'), lt({ text: 'Uttrycket är __. Figur 20 har __ stickor.' }.text, [u('5n + 1'), 101]),
               figur('rosor'), lt({ text: 'Uttrycket är __. Figur 50 har __ lavendelplantor.' }.text, [u('4n + 2'), 202]) ]),
  g(T.vilkenFigur, [ figur('fristaendeSexhorningar'), lt(T.tabort, [u('6n'), 0, 6, 15], { fraga: 'Vilken figur har 90 stickor?' }.fraga),
                     figur('prickarTriangel'), lt(T.tabort, [u('2n + 1'), 1, 2, 50], { fraga: 'Vilken figur har 101 prickar?' }.fraga),
                     figur('ram'), lt(T.tabort, [u('2n + 8'), 8, 2, 30], { fraga: 'Vilken figur har 68 blå rutor?' }.fraga),
                     figur('kulorBlock'), lt(T.tabort, [u('4n'), 0, 4, 20], { fraga: 'Vilken figur har 80 kulor?' }.fraga) ], [T.baklanges]),
  g(T.vilketNr, [ nummer(84, '5n + 24', [24, 5, 12]), nummer(98, '3n + 23', [23, 3, 25]), nummer(300, '7n + 20', [20, 7, 40]), nummer(269, '4n + 29', [29, 4, 60]) ], [T.talNr]),
  g(T.blandat, [ lt({ text: 'Talföljden 6n + 23. n är talets nummer. Tal nummer 30 är __' }.text, [203]),
                 figur('fristaendeTrianglar'), lt({ text: 'Figur 100 har __ stickor.' }.text, [300]),
                 lt({ text: '20\t29\t38\t47\tn är talets nummer. Tal nummer 50 är __' }.text, [461]),
                 lt({ text: 'Vilket nummer har talet 170 i talföljden 4n + 30?\tNummer __' }.text, [35]),
                 lt({ text: '28\t35\t42\t49\tVilket nummer har talet 147?\tNummer __' }.text, [18]),
                 figur('trianglar'), lt({ text: 'Vilken figur har 61 stickor?\tFigur __' }.text, [30]) ])
] }; };

/* ══ BLAD 2 — blandat utan rubriker: framåt och baklänges, minskande talföljder, sammanhang, finns det en figur ══ */
BLAD['2A'] = function(){ return { titel: TITEL, intro: T.blad2, grupper: [
  // [HH 37, 53b, 53c, GG 2179]
  g('', [ lt({ text: 'Talföljden 8n + 10. Tal nummer 50 är __' }.text, [410]), lt({ text: 'Vilket nummer har talet 185 i talföljden 7n + 17?\tNummer __' }.text, [24]),
          lt({ text: '24\t29\t34\t39\tTal nummer 100 är __' }.text, [519]), lt({ text: '29\t33\t37\t41\tVilket nummer har talet 89?\tNummer __' }.text, [16]) ]),
  // [HH 55b, HH Exempel 3, JJ 75c]
  g('', [ lt({ text: '86\t82\t78\t74\tTal nummer 10 är __' }.text, [50]), lt({ text: '58\t53\t48\t43\tVilket nummer har talet 3?\tNummer __' }.text, [12]),
          lt({ text: 'Vilket nummer har talet 6 i talföljden −6n + 72?\tNummer __' }.text, [11]) ]),
  // [KK 86b, LL 1015b] bollar i två rader
  g({ rubrik: 'Hur många bollar har figur 50?' }.rubrik, [ figur('bollarTva'), lt('__', [152]) ]),
  // [KK 86c, GG 2173c] fristående trianglar
  g({ rubrik: 'Vilken figur har 75 stickor?' }.rubrik, [ figur('fristaendeTrianglar'), lt(T.figurNr, [25]) ]),
  // [GG 2178b–c, KK 93b–c, HH 43] långbord
  g(T.borden, [ figur('langbord'), lt({ text: 'Hur många platser blir det med 20 bord? __' }.text, [122]),
                lt({ text: 'Hur många bord behövs för att 98 personer ska få plats? __' }.text, [16]) ]),
  // [HH Tillsammans, LL P3] femkronor i T-form
  g('', [ figur('femkronor'), lt({ text: 'Hur många mynt har figur 30? __' }.text, [88]), lt({ text: 'Vilken figur har 100 mynt?\tFigur __' }.text, [34]),
          lt({ text: 'Hur mycket är mynten i figur 30 värda? __ kr' }.text, [440]) ]),
  // [LL 1001e, 1002e, 1008c, HH 49c, 53c]
  g(T.finns, [ v({ fraga: 'Finns det en figur med exakt 50 kulor?' }.fraga, abc('Ja, figur 12 har 50 kulor.', 'Nej, 50 går inte att dela med 4.', 'Ja, figur 50 har 50 kulor.', 'B'), 'kulorBlock'),
               v({ fraga: 'Finns det en figur med exakt 51 stickor?' }.fraga, abc('Ja, figur 10 har 51 stickor.', 'Nej, 51 går inte att dela med 5.', 'Nej, bara figur 51 kan ha det.', 'A'), 'langaSexhorningar') ]),
  // [GG 2180, HH 52]
  g({ rubrik: 'Talföljden börjar på 27 och ökar med 6 varje gång.' }.rubrik, [ lt(T.uttrTal(40), [u('6n + 21'), 261]) ])
] }; };

BLAD['2B'] = function(){ return { titel: TITEL, intro: T.blad2, grupper: [
  g('', [ lt({ text: 'Talföljden 9n + 13. Tal nummer 50 är __' }.text, [463]), lt({ text: 'Vilket nummer har talet 168 i talföljden 6n + 24?\tNummer __' }.text, [24]),
          lt({ text: '35\t39\t43\t47\tTal nummer 100 är __' }.text, [431]), lt({ text: '28\t31\t34\t37\tVilket nummer har talet 73?\tNummer __' }.text, [16]) ]),
  g('', [ lt({ text: '87\t84\t81\t78\tTal nummer 10 är __' }.text, [60]), lt({ text: '57\t51\t45\t39\tVilket nummer har talet 3?\tNummer __' }.text, [10]),
          lt({ text: 'Vilket nummer har talet 7 i talföljden −7n + 70?\tNummer __' }.text, [9]) ]),
  g({ rubrik: 'Hur många stickor har figur 50?' }.rubrik, [ figur('kvadrater'), lt('__', [151]) ]),
  g({ rubrik: 'Vilken figur har 79 stickor?' }.rubrik, [ figur('triangelremsa'), lt(T.figurNr, [20]) ]),
  g(T.borden, [ figur('bordRad'), lt({ text: 'Hur många platser blir det med 30 bord? __' }.text, [62]),
                lt({ text: 'Hur många bord behövs för att 48 personer ska få plats? __' }.text, [23]) ]),
  g('', [ figur('femkronor'), lt({ text: 'Hur många mynt har figur 25? __' }.text, [73]), lt({ text: 'Vilken figur har 118 mynt?\tFigur __' }.text, [40]),
          lt({ text: 'Hur mycket är mynten i figur 25 värda? __ kr' }.text, [365]) ]),
  g(T.finns, [ v({ fraga: 'Finns det en figur med exakt 60 knappar?' }.fraga, abc('Ja, figur 15 har 60 knappar.', 'Ja, figur 59 har 60 knappar.', 'Nej, 60 − 1 går inte att dela med 4.', 'C'), 'knappar4'),
               v({ fraga: 'Finns det en figur med exakt 99 kulor?' }.fraga, abc('Nej, 99 är ett udda tal.', 'Ja, figur 50 har 99 kulor.', 'Ja, figur 49 har 99 kulor.', 'B'), 'kulorRad') ]),
  g({ rubrik: 'Talföljden börjar på 29 och ökar med 7 varje gång.' }.rubrik, [ lt(T.uttrTal(40), [u('7n + 22'), 302]) ])
] }; };

/* ══ BLAD 3 — ökad svårighet: hitta felet, jämföra två mönster, delmönster, flera steg, minskande talföljd ══ */
BLAD['3A'] = function(){ return { titel: TITEL, grupper: [
  // [författad, GG 2163, HH 37]
  g({ rubrik: 'Ali räknar ut tal nummer 20 i talföljden 4n + 26 så här: 4 · 21 + 26 = 110. Vad är fel?' }.rubrik,
    [ v('', abc('Han glömde konstanten. Rätt är 80.', 'Han satte in 21 i stället för 20. Rätt är 106.', 'Inget är fel. Talet är 110.', 'B')) ]),
  // [författad, GG 2163, HH 44]
  g({ rubrik: 'Sara räknar ut tal nummer 50 i talföljden 5n + 22 så här: 5 · 50 = 250. Vad är fel?' }.rubrik,
    [ v('', abc('Hon glömde konstanten. Rätt är 272.', 'Hon satte in fel n. Rätt är 277.', 'Inget är fel. Talet är 250.', 'A')) ]),
  // [författad, GG 2163, GG 2173c]
  g({ rubrik: 'Leo vill veta vilken figur som har 84 i mönstret 3n + 24. Han räknar: 84 ÷ 3 = 28 och 28 − 24 = 4. Figur 4. Vad är fel?' }.rubrik,
    [ v('', abc('Inget är fel. Det är figur 4.', 'Han ska ta bort 3 först. Figur 27.', 'Han ska ta bort 24 först. Figur 20.', 'C')) ]),
  // [författad, HH Tillsammans A, LL Aktivitet 1:1]
  g({ rubrik: 'Mönster P har uttrycket 2n + 33 och mönster Q har uttrycket 4n + 27.' }.rubrik,
    [ v(T.flest, abc('P', 'Q', 'De har lika många.', 'B')),
      tabellrad('P:', [35, 37, 39, 41, 43, 45], T.tabell), tabellrad('Q:', [31, 35, 39, 43, 47, 51], null, true),
      lt(T.likaMånga, [3], null, true) ]),
  // [GG 2167, LL 1006, 1007]
  g('', [ figur('ram'), lt({ text: 'En figur har 40 vita rutor. Hur många blå rutor har den? __' }.text, [48]),
          figur('blaRoda'), lt({ text: 'En figur har 37 röda kulor. Hur många blå kulor har den? __' }.text, [76]) ]),
  // [GG 2178, KK 93, HH 43] bord i rad
  g(T.klass, [ figur('bordRad'), lt({ text: 'Hur många platser har en rad med 10 bord? __' }.text, [22]),
               lt({ text: 'Hur många platser har en rad med 14 bord? __' }.text, [30]),
               lt({ text: 'Hur många platser är det i de två raderna tillsammans? __' }.text, [52]),
               lt({ text: 'Borden ställs i stället i en enda lång rad med 24 bord. Hur många platser blir det? __' }.text, [50]),
               lt({ text: 'Hur många bord behövs i en enda rad för att 52 personer ska få plats? __' }.text, [25]) ]),
  // [HH 55b, GG 2155b]
  g({ rubrik: 'Talföljden 92\t88\t84\t80 … fortsätter på samma sätt. n är talets nummer.' }.rubrik, [ lt(T.negativ, [-4, 25]) ]),
  // [författad, HH Tillsammans A]
  g({ rubrik: 'Mönster P har uttrycket 3n + 41 och mönster Q har uttrycket 5n + 23. Vilken är den första figuren där Q har fler än P?' }.rubrik,
    [ lt(T.figurNr, [10]) ])
] }; };

BLAD['3B'] = function(){ return { titel: TITEL, grupper: [
  g({ rubrik: 'Omar räknar ut tal nummer 20 i talföljden 6n + 25 så här: 6 · 21 + 25 = 151. Vad är fel?' }.rubrik,
    [ v('', abc('Inget är fel. Talet är 151.', 'Han glömde konstanten. Rätt är 120.', 'Han satte in 21 i stället för 20. Rätt är 145.', 'C')) ]),
  g({ rubrik: 'Elin räknar ut tal nummer 50 i talföljden 8n + 14 så här: 8 · 50 = 400. Vad är fel?' }.rubrik,
    [ v('', abc('Hon glömde konstanten. Rätt är 414.', 'Hon satte in fel n. Rätt är 422.', 'Inget är fel. Talet är 400.', 'A')) ]),
  g({ rubrik: 'Viggo vill veta vilken figur som har 132 i mönstret 4n + 32. Han räknar: 132 ÷ 4 = 33 och 33 − 32 = 1. Figur 1. Vad är fel?' }.rubrik,
    [ v('', abc('Han ska ta bort 32 först. Figur 25.', 'Inget är fel. Det är figur 1.', 'Han ska ta bort 4 först. Figur 32.', 'A')) ]),
  g({ rubrik: 'Mönster P har uttrycket 3n + 31 och mönster Q har uttrycket 5n + 25.' }.rubrik,
    [ v(T.flest, abc('Q', 'P', 'De har lika många.', 'A')),
      tabellrad('P:', [34, 37, 40, 43, 46, 49], T.tabell), tabellrad('Q:', [30, 35, 40, 45, 50, 55], null, true),
      lt(T.likaMånga, [3], null, true) ]),
  g('', [ figur('blaRoda'), lt({ text: 'En figur har 45 röda kulor. Hur många blå kulor har den? __' }.text, [92]),
          figur('ram'), lt({ text: 'En figur har 30 vita rutor. Hur många blå rutor har den? __' }.text, [38]) ]),
  // långbord
  g(T.klass, [ figur('langbord'), lt({ text: 'Hur många platser har en rad med 5 bord? __' }.text, [32]),
               lt({ text: 'Hur många platser har en rad med 8 bord? __' }.text, [50]),
               lt({ text: 'Hur många platser är det i de två raderna tillsammans? __' }.text, [82]),
               lt({ text: 'Borden ställs i stället i en enda lång rad med 13 bord. Hur många platser blir det? __' }.text, [80]),
               lt({ text: 'Hur många bord behövs i en enda rad för att 104 personer ska få plats? __' }.text, [17]) ]),
  g({ rubrik: 'Talföljden 90\t84\t78\t72 … fortsätter på samma sätt. n är talets nummer.' }.rubrik, [ lt(T.negativ, [-6, 17]) ]),
  g({ rubrik: 'Mönster P har uttrycket 2n + 56 och mönster Q har uttrycket 5n + 26. Vilken är den första figuren där Q har fler än P?' }.rubrik,
    [ lt(T.figurNr, [11]) ])
] }; };

/* MOMENTET: Blad 1–3 med varianterna A och B. Spärren (NivaRad, §3): nyckeln k3d2_naddNiva3_rakna. */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'],
  nivaPrefix: 'k3d2', nivaId: 'rakna', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K3_D2_RAKNA = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
