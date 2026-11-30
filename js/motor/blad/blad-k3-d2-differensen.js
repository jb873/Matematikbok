/* blad-k3-d2-differensen.js — MÖNSTER (åk 7, k3 d2), MOMENT 2 "Hitta differensen" (steg 2): Blad 1–3 i variant A och B.
   Källa: doc/innehall/k3-d2-monster-steg2.md (A) och doc/innehall/k3-d2-monster-steg2-B.md (B), mönsterchatten
   2026-11-30, kontrollräknade av ramverkschatten. Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] står
   bara här i kommentarerna.
   Byggt som steg 1 (blad-k3-d2-fortsatta.js): bladen har ingen titel, bladets rubrik är momentets namn, och bara Blad 1
   har rubriker för den sorterade starten (med instruktionen under rubriken, grupp.meningar).
   TALFÖLJDER (KONVENTIONER §3): utan kommatecken, med det fasta mellanrummet — talföljdsraden (rad.tabb) och luckan i
   mening med rad.tabb ("8   11   14   17   Differensen är ▢"), i alternativ och para ihop ett tabbtecken mellan talen.
   Befintliga svarsformat: rutor (talföljdsraden), lucka i mening, flerval (valrutan), figurerna ur svg-monster.js.
   En fortsättningsrad (rad.forts) hör till deluppgiften före och tar ingen egen bokstav (Blad 2 nr 7: "Differens:").
   MASTERY: k3-taxonomin har inget löv för differensen (alg-talfoljd:resonera är "Fortsätta talföljd"). Bladen loggar
   därför inte än (loggarEj med skälet); noden föreslås i rapporten (Joachim 2026-11-30: "låt loggningen vänta").
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på Blad 2A eller 2B.
   Ingen nätväg. */
(function(){
'use strict';
var VANTAR = 'väntar på ett löv för differensen i k3-taxonomin (förslag i rapporten 2026-11-30)';
function M(){ return window.SvgMonster; }
function g(rubrik, rader, meningar){
  var gr = { rubrik: rubrik, loggarEj: VANTAR, rader: rader };
  if(meningar) gr.meningar = meningar;
  return gr;
}
// Lucka i mening med talföljdens mellanrum: tabbtecken mellan talen, "__" är rutan.
function lt(text, svar){ return { typ: 'lucka', tabb: true, text: text, svar: svar }; }
// Lucka i en vanlig mening (utan talföljd).
function lm(text, svar){ return { typ: 'lucka', text: text, svar: svar }; }
// Bara rutor efter en etikett på samma rad: "Antal platser:   ▢   ▢   ▢".
function rutor(fore, svar, forts){
  var r = { typ: 'talfoljd', tabb: true, fore: fore, termer: svar.map(function(){ return null; }), facit: svar };
  if(forts) r.forts = true;
  return r;
}
function figur(familj){ return { typ: 'figur', familj: familj }; }
function val(fraga, alt, ratt, familj){
  var r = { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] };
  if(familj) r.svg = M() ? M().treForsta(familj) : '';
  return r;
}
// Elevtext i fält (elevtext-låset ser bara kända fält). Ordagrant ur klartexten.
var TITEL = { titel: 'Hitta differensen' }.titel;
var D = { text: 'Differensen är __' }.text, MI = { text: 'Talföljden minskar med __ varje gång.' }.text;
var T = {
  okar: { rubrik: 'Talföljder som ökar' }.rubrik,
  minskar: { rubrik: 'Talföljder som minskar' }.rubrik,
  decimal: { rubrik: 'Talföljder med decimaltal' }.rubrik,
  figurer: { rubrik: 'Differensen mellan figurer' }.rubrik,
  blandat: { rubrik: 'Blandat' }.rubrik,
  skrivDiff: { mening: 'Skriv differensen i talföljden.' }.mening,
  hurMycket: { mening: 'Hur mycket minskar talföljden varje gång?' }.mening,
  antalDiff: { mening: 'Skriv antalet i figur 1–3 och differensen.' }.mening,
  saknas: { rubrik: 'Skriv talen som saknas och differensen.' }.rubrik,
  horInte: { rubrik: 'Ett tal i varje talföljd hör inte hemma. Skriv talet.' }.rubrik,
  mening: { rubrik: 'Fyll i meningen.' }.rubrik,
  beskrivning: { rubrik: 'Vilken beskrivning passar mönstret?' }.rubrik,
  samma: { rubrik: 'Vilken talföljd har samma differens hela tiden?' }.rubrik,
  jamfor: { rubrik: 'Jämför talföljderna.' }.rubrik,
  pastaende: { fraga: 'Vilket påstående stämmer?' }.fraga,
  okarMest: { fraga: 'Vilken talföljd ökar mest för varje steg?' }.fraga,
  sammaDiff: { rubrik: 'Talföljderna har samma differens hela tiden.' }.rubrik,
  sammaSaknas: { rubrik: 'Talföljderna har samma differens hela tiden. Skriv talen som saknas och differensen.' }.rubrik,
  stickor: { fraga: 'Antal stickor:' }.fraga, kulor: { fraga: 'Antal kulor:' }.fraga, knappar: { fraga: 'Antal knappar:' }.fraga,
  lavendel: { fraga: 'Antal lavendelplantor:' }.fraga, platser: { fraga: 'Antal platser:' }.fraga, differens: { fraga: 'Differens:' }.fraga
};
function antalDiff(fore, svar){ return lt(fore + '\t__\t__\t__\t' + D, svar); }
var BLAD = {};

/* ══ BLAD 1 — sorterad start (ökar, minskar, decimaltal, figurer), sedan blandat ══ */
BLAD['1A'] = function(){ return { titel: TITEL, grupper: [
  // [HH 40a, 41a, 45a, 46a]
  g(T.okar, [ lt('8\t11\t14\t17\t' + D, 3), lt('12\t19\t26\t33\t' + D, 7), lt('3\t12\t21\t30\t' + D, 9), lt('25\t37\t49\t61\t' + D, 12) ], [T.skrivDiff]),
  // [HH 34b, GG 2169b, JJ 75c]
  g(T.minskar, [ lt('40\t35\t30\t25\t' + MI, 5), lt('63\t55\t47\t39\t' + MI, 8), lt('17\t11\t5\t−1\t' + MI, 6), lt('2\t−1\t−4\t−7\t' + MI, 3) ], [T.hurMycket]),
  // [GG 2171, KK 89]
  g(T.decimal, [ lt('0,3\t0,7\t1,1\t1,5\t' + D, 0.4), lt('2,5\t3,25\t4\t4,75\t' + D, 0.75), lt('3,6\t4,5\t5,4\t6,3\t' + D, 0.9), lt('1,05\t1,15\t1,25\t1,35\t' + D, 0.1) ], [T.skrivDiff]),
  // [GG 2167b, 2168b, JJ 77b, HH 39a]
  g(T.figurer, [ figur('trianglar'), antalDiff(T.stickor, [3, 5, 7, 2]), figur('kvadrater'), antalDiff(T.stickor, [4, 7, 10, 3]),
                 figur('kulorBlock'), antalDiff(T.kulor, [4, 8, 12, 4]), figur('sexhorningar'), antalDiff(T.stickor, [6, 11, 16, 5]) ], [T.antalDiff]),
  // [HH 40a, 46a, JJ 75c, KK 89]
  g(T.blandat, [ lt('21\t30\t39\t48\t' + D, 9), lt('90\t82\t74\t66\t' + MI, 8), lt('0,2\t0,45\t0,7\t0,95\t' + D, 0.25),
                 lt('13\t24\t35\t46\t' + D, 11), lt('7\t2\t−3\t−8\t' + MI, 5), lt('1,4\t1,1\t0,8\t0,5\t' + MI, 0.3) ])
] }; };

BLAD['1B'] = function(){ return { titel: TITEL, grupper: [
  g(T.okar, [ lt('6\t15\t24\t33\t' + D, 9), lt('14\t18\t22\t26\t' + D, 4), lt('5\t13\t21\t29\t' + D, 8), lt('32\t43\t54\t65\t' + D, 11) ], [T.skrivDiff]),
  g(T.minskar, [ lt('71\t63\t55\t47\t' + MI, 8), lt('48\t43\t38\t33\t' + MI, 5), lt('20\t13\t6\t−1\t' + MI, 7), lt('5\t1\t−3\t−7\t' + MI, 4) ], [T.hurMycket]),
  g(T.decimal, [ lt('0,5\t0,8\t1,1\t1,4\t' + D, 0.3), lt('1,25\t2\t2,75\t3,5\t' + D, 0.75), lt('4,1\t4,9\t5,7\t6,5\t' + D, 0.8), lt('2,02\t2,12\t2,22\t2,32\t' + D, 0.1) ], [T.skrivDiff]),
  g(T.figurer, [ figur('knapparVinkel'), antalDiff(T.knappar, [2, 4, 6, 2]), figur('fristaendeTrianglar'), antalDiff(T.stickor, [3, 6, 9, 3]),
                 figur('rosor'), antalDiff(T.lavendel, [6, 10, 14, 4]), figur('kvadraterDiagonal'), antalDiff(T.stickor, [5, 10, 15, 5]) ], [T.antalDiff]),
  g(T.blandat, [ lt('18\t25\t32\t39\t' + D, 7), lt('85\t76\t67\t58\t' + MI, 9), lt('0,3\t0,55\t0,8\t1,05\t' + D, 0.25),
                 lt('11\t23\t35\t47\t' + D, 12), lt('9\t3\t−3\t−9\t' + MI, 6), lt('2,6\t2,2\t1,8\t1,4\t' + MI, 0.4) ])
] }; };

/* ══ BLAD 2 — blandat: differensen, tal som saknas, talet som inte hör hemma, figurer, samma differens ══ */
BLAD['2A'] = function(){ return { titel: TITEL, grupper: [
  // [HH 40a, 46a, KK 89]
  g('', [ lt('16\t23\t30\t37\t' + D, 7), lt('4,2\t4,8\t5,4\t6\t' + D, 0.6), lt('55\t48\t41\t34\t' + MI, 7), lt('−10\t−6\t−2\t2\t' + D, 4) ]),
  // [JJ 76a, KK 88a, GG 2161a]
  g(T.saknas, [ lt('11\t__\t25\t32\t__\t46\t' + D, [18, 39, 7]), lt('72\t__\t58\t__\t44\t' + MI, [65, 51, 7]),
                lt('0,6\t__\t1,6\t2,1\t__\t' + D, [1.1, 2.6, 0.5]), lt('−7\t__\t1\t5\t' + D, [-3, 4]) ]),
  // [författad, GG 2163]
  g(T.horInte, [ lt('8\t12\t16\t21\t24\t28\t__', 21), lt('47\t41\t35\t30\t23\t__', 30), lt('1,5\t2\t2,6\t3\t3,5\t__', 2.6) ]),
  // [GG 2153c, LL A2, KK 79d]
  g(T.mening, [ figur('kulorRad'), lm({ text: 'Figur 1 har __ kulor. I varje ny figur kommer __ kulor till.' }.text, [1, 2]),
                figur('femkronor'), lm({ text: 'Figur 1 har __ mynt. I varje ny figur kommer __ mynt till.' }.text, [1, 3]) ]),
  // [II 15, KK 79d] triangelremsa
  g(T.beskrivning, [ val('', ['A. Figur 1 har 3 stickor. I varje ny figur kommer 3 stickor till.',
                              'B. Figur 1 har 4 stickor. I varje ny figur kommer 4 stickor till.',
                              'C. Figur 1 har 3 stickor. I varje ny figur kommer 4 stickor till.'],
                         'C. Figur 1 har 3 stickor. I varje ny figur kommer 4 stickor till.', 'triangelremsa') ]),
  // [GG 2167b, LL 1006] blå och röda kulor
  g('', [ figur('blaRoda'), lm({ text: 'Hur många blå kulor kommer till i varje ny figur? __' }.text, 4),
          lm({ text: 'Hur många röda kulor kommer till i varje ny figur? __' }.text, 2),
          lm({ text: 'Hur många kulor kommer till totalt i varje ny figur? __' }.text, 6) ]),
  // [GG 2178a, KK 93a, GG Exempel 19] långbord
  g({ rubrik: 'Skriv antalet platser i figur 1–5 och differensen mellan figurerna.' }.rubrik,
    [ figur('langbord'), rutor(T.platser, [8, 14, 20, 26, 32]), rutor(T.differens, [6, 6, 6, 6], true) ]),
  // [JJ Starter]
  g(T.samma, [ val('', ['A.\t11\t22\t44\t88', 'B.\t2\t5\t9\t14', 'C.\t2,4\t3\t3,6\t4,2'], 'C.\t2,4\t3\t3,6\t4,2') ])
] }; };

BLAD['2B'] = function(){ return { titel: TITEL, grupper: [
  g('', [ lt('19\t27\t35\t43\t' + D, 8), lt('3,3\t3,8\t4,3\t4,8\t' + D, 0.5), lt('66\t57\t48\t39\t' + MI, 9), lt('−11\t−8\t−5\t−2\t' + D, 3) ]),
  g(T.saknas, [ lt('13\t__\t29\t37\t__\t53\t' + D, [21, 45, 8]), lt('84\t__\t68\t__\t52\t' + MI, [76, 60, 8]),
                lt('0,4\t__\t1,6\t2,2\t__\t' + D, [1, 2.8, 0.6]), lt('−13\t__\t−5\t−1\t' + D, [-9, 4]) ]),
  g(T.horInte, [ lt('12\t20\t28\t35\t44\t52\t__', 35), lt('64\t57\t51\t43\t36\t__', 51), lt('2,5\t3\t3,5\t4,1\t4,5\t__', 4.1) ]),
  g(T.mening, [ figur('prickarTriangel'), lm({ text: 'Figur 1 har __ prickar. I varje ny figur kommer __ prickar till.' }.text, [3, 2]),
                figur('bollarTva'), lm({ text: 'Figur 1 har __ bollar. I varje ny figur kommer __ bollar till.' }.text, [5, 3]) ]),
  g(T.beskrivning, [ val('', ['A. Figur 1 har 5 knappar. I varje ny figur kommer 4 knappar till.',
                              'B. Figur 1 har 4 knappar. I varje ny figur kommer 5 knappar till.',
                              'C. Figur 1 har 5 knappar. I varje ny figur kommer 5 knappar till.'],
                         'A. Figur 1 har 5 knappar. I varje ny figur kommer 4 knappar till.', 'knappar4') ]),
  // [GG 2167b] ram av blå rutor runt vita
  g('', [ figur('ram'), lm({ text: 'Hur många vita rutor kommer till i varje ny figur? __' }.text, 2),
          lm({ text: 'Hur många blå rutor kommer till i varje ny figur? __' }.text, 2),
          lm({ text: 'Hur många rutor kommer till totalt i varje ny figur? __' }.text, 4) ]),
  g({ rubrik: 'Skriv antalet stickor i figur 1–5 och differensen mellan figurerna.' }.rubrik,
    [ figur('langaSexhorningar'), rutor(T.stickor, [6, 11, 16, 21, 26]), rutor(T.differens, [5, 5, 5, 5], true) ]),
  g(T.samma, [ val('', ['A.\t2,1\t2,8\t3,5\t4,2', 'B.\t13\t26\t52\t104', 'C.\t20\t21\t23\t26'], 'A.\t2,1\t2,8\t3,5\t4,2') ])
] }; };

/* ══ BLAD 3 — ökad svårighet: jämföra följder, ett tal ur differensen, saknade tal, hitta felet ══ */
BLAD['3A'] = function(){ return { titel: TITEL, grupper: [
  // [författad, JJ Starter, HH 45a]
  g(T.jamfor, [ val({ fraga: 'P:\t9\t15\t21\t27\t\tQ:\t60\t55\t50\t45' }.fraga + '<br>' + T.pastaende,
                    ['A. P ökar med 6 och Q minskar med 5 varje gång.', 'B. Både P och Q ändras med 6 varje gång.', 'C. P ökar med 9 och Q minskar med 60 varje gång.'],
                    'A. P ökar med 6 och Q minskar med 5 varje gång.'),
                val(T.okarMest, ['A.\t3\t11\t19\t27', 'B.\t100\t107\t114\t121', 'C.\t0,5\t9,5\t18,5\t27,5'], 'C.\t0,5\t9,5\t18,5\t27,5') ]),
  // [HH 38]
  g(T.sammaDiff, [ lm({ text: 'Det tredje talet är 19 och differensen är 6. Vilket är det första talet? __' }.text, 7),
                   lm({ text: 'Det andra talet är 20 och differensen är 6. Vilket är det femte talet? __' }.text, 38),
                   lm({ text: 'Det första talet är 4 och differensen är 9. Vilket är det sjätte talet? __' }.text, 49),
                   lm({ text: 'Det fjärde talet är 2 och differensen är 0,4. Vilket är det första talet? __' }.text, 0.8) ]),
  // [JJ 76, KK 88a]
  g(T.sammaSaknas, [ lt('2\t__\t__\t20\t' + D, [8, 14, 6]), lt('30\t__\t__\t__\t10\t' + MI, [25, 20, 15, 5]), lt('1,2\t__\t2\t' + D, [1.6, 0.4]) ]),
  // [HH 38, 56]
  g({ rubrik: 'Figur 2 i ett mönster med knappar har 9 knappar, och figur 5 har 21 knappar. Lika många knappar kommer till i varje ny figur. Hur många knappar kommer till i varje ny figur?' }.rubrik,
    [ lm('__', 4) ]),
  // [GG 2163, KK 85]
  g({ rubrik: 'Alva säger att differensen i talföljden 5\t12\t19\t26 är 5, eftersom det första talet är 5. Stämmer det?' }.rubrik, [ val('',
      ['A. Ja, differensen är det första talet.', 'B. Nej, differensen är 26.', 'C. Nej, differensen är 7, eftersom talen ökar med 7 varje gång.'],
      'C. Nej, differensen är 7, eftersom talen ökar med 7 varje gång.') ]),
  // [GG 2163, KK 90a]
  g({ rubrik: 'Hugo säger att differensen i talföljden 10\t13\t17\t22 är 3. Vad har han missat?' }.rubrik, [ val('',
      ['A. Talföljden ökar inte lika mycket varje gång, så den har ingen differens som är lika hela tiden.', 'B. Inget, differensen är 3.', 'C. Differensen är 12.'],
      'A. Talföljden ökar inte lika mycket varje gång, så den har ingen differens som är lika hela tiden.') ]),
  // [GG 2163, LL 1004] fristående sexhörningar
  g({ rubrik: 'Sara säger att det kommer 5 stickor till i varje ny figur, eftersom sexhörningarna delar en sticka. Stämmer det?' }.rubrik, [ val('',
      ['A. Ja, sexhörningarna delar en sticka.', 'B. Nej, det kommer 6 stickor till, eftersom sexhörningarna inte delar någon sticka.', 'C. Nej, det kommer 12 stickor till.'],
      'B. Nej, det kommer 6 stickor till, eftersom sexhörningarna inte delar någon sticka.', 'fristaendeSexhorningar') ]),
  // [GG 2163, KK 85]
  g({ rubrik: 'Vilken talföljd har differensen 0,2?' }.rubrik, [ val('',
      ['A.\t1,6\t1,8\t2\t2,2', 'B.\t1,6\t1,8\t1,10\t1,12', 'C.\t0,2\t0,4\t0,8\t1,6'], 'A.\t1,6\t1,8\t2\t2,2') ])
] }; };

BLAD['3B'] = function(){ return { titel: TITEL, grupper: [
  g(T.jamfor, [ val({ fraga: 'P:\t8\t15\t22\t29\t\tQ:\t75\t69\t63\t57' }.fraga + '<br>' + T.pastaende,
                    ['A. P ökar med 8 och Q minskar med 75 varje gång.', 'B. P ökar med 7 och Q minskar med 6 varje gång.', 'C. Både P och Q ändras med 7 varje gång.'],
                    'B. P ökar med 7 och Q minskar med 6 varje gång.'),
                val(T.okarMest, ['A.\t250\t256\t262\t268', 'B.\t1\t9\t17\t25', 'C.\t0,4\t7,4\t14,4\t21,4'], 'B.\t1\t9\t17\t25') ]),
  g(T.sammaDiff, [ lm({ text: 'Det fjärde talet är 23 och differensen är 4. Vilket är det första talet? __' }.text, 11),
                   lm({ text: 'Det andra talet är 17 och differensen är 7. Vilket är det sjätte talet? __' }.text, 45),
                   lm({ text: 'Det första talet är 6 och differensen är 8. Vilket är det femte talet? __' }.text, 38),
                   lm({ text: 'Det tredje talet är 3 och differensen är 0,5. Vilket är det första talet? __' }.text, 2) ]),
  g(T.sammaSaknas, [ lt('1\t__\t__\t22\t' + D, [8, 15, 7]), lt('45\t__\t__\t__\t25\t' + MI, [40, 35, 30, 5]), lt('0,9\t__\t1,7\t' + D, [1.3, 0.4]) ]),
  g({ rubrik: 'Figur 2 i ett mönster med bord har 14 platser, och figur 6 har 38 platser. Lika många platser kommer till i varje ny figur. Hur många platser kommer till i varje ny figur?' }.rubrik,
    [ lm('__', 6) ]),
  g({ rubrik: 'Viktor säger att differensen i talföljden 2\t11\t20\t29 är 2, eftersom det första talet är 2. Stämmer det?' }.rubrik, [ val('',
      ['A. Ja, differensen är det första talet.', 'B. Nej, differensen är 29.', 'C. Nej, differensen är 9, eftersom talen ökar med 9 varje gång.'],
      'C. Nej, differensen är 9, eftersom talen ökar med 9 varje gång.') ]),
  g({ rubrik: 'Ella säger att differensen i talföljden 20\t22\t26\t32 är 2. Vad har hon missat?' }.rubrik, [ val('',
      ['A. Talföljden ökar inte lika mycket varje gång, så den har ingen differens som är lika hela tiden.', 'B. Inget, differensen är 2.', 'C. Differensen är 12.'],
      'A. Talföljden ökar inte lika mycket varje gång, så den har ingen differens som är lika hela tiden.') ]),
  // [GG 2163, LL Aktivitet 1:1 A] fristående trianglar
  g({ rubrik: 'Nils säger att det kommer 2 stickor till i varje ny figur, eftersom trianglarna delar en sticka. Stämmer det?' }.rubrik, [ val('',
      ['A. Ja, trianglarna delar en sticka.', 'B. Nej, det kommer 3 stickor till, eftersom trianglarna inte delar någon sticka.', 'C. Nej, det kommer 6 stickor till.'],
      'B. Nej, det kommer 3 stickor till, eftersom trianglarna inte delar någon sticka.', 'fristaendeTrianglar') ]),
  g({ rubrik: 'Vilken talföljd har differensen 0,3?' }.rubrik, [ val('',
      ['A.\t0,3\t0,6\t1,2\t2,4', 'B.\t2,7\t3\t3,3\t3,6', 'C.\t2,7\t2,10\t2,13\t2,16'], 'B.\t2,7\t3\t3,3\t3,6') ])
] }; };

/* MOMENTET: Blad 1–3 med varianterna A och B. Spärren (NivaRad, §3): nyckeln k3d2_naddNiva3_differensen. */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'],
  nivaPrefix: 'k3d2', nivaId: 'differensen', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K3_D2_DIFFERENSEN = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
