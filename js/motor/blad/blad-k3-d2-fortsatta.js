/* blad-k3-d2-fortsatta.js — MÖNSTER (åk 7, k3 d2), MOMENT 1 "Fortsätta talföljder" (steg 1): Blad 1–3 i variant A och B.
   Källa: doc/innehall/k3-d2-monster-steg1.md (A, version 3) och doc/innehall/k3-d2-monster-steg1-B.md (B), Joachims
   klartext 2026-11-29, facit kontrollräknat. Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] står bara
   här i kommentarerna.
   MOMENT OCH BLAD (KONVENTIONER): bladen har ingen titel — momentsidan visar "Blad 1" … "Blad 3" — och bladets rubrik
   är momentets namn. Bara Blad 1 har rubriker som namnger sorten av talföljd.
   TALFÖLJDER (KONVENTIONER §3 "Talföljder", Joachim 2026-11-29): utan kommatecken och semikolon, med ett fast, längre
   mellanrum mellan talen — bladkärnans talföljdsrad med rad.tabb; i text (frågor, alternativ, para ihop) ett
   tabbtecken mellan talen, ritat av kärnans matteUt. Bråk i talföljden (Blad 2 nr 1e) staplade, rutorna bråkrutor.
   Befintliga komponenter i bladkärnan (blad-karna-b.js):
     foljd / lucka / regel   talföljdsraden (rad.tabb): givna tal och rutor; rutan rättas på värdet
     figur                   mönsterfigurerna (svg-monster.js, treForsta: figur 1, 2 och 3 ur familjens regel)
     para                    para ihop (paraihop): varje post med knapparna 1–4
     val                     flerval med valrutan (matte: talföljden i alternativen med mellanrummet)
   Mastery: alg-talfoljd:resonera ("Fortsätta talföljd", k3-taxonomin), k3-storen.
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på Blad 2A eller 2B.
   Ingen nätväg. */
(function(){
'use strict';
var NOD = 'alg-talfoljd:resonera';
function M(){ return window.SvgMonster; }
function g(rubrik, rader){ return { rubrik: rubrik, logg: NOD, loggStore: 'k3', rader: rader }; }
// Talföljd med svarsrutor efter de givna talen: foljd([3, 7, 11, 15], [19, 23, 27]).
function foljd(givna, svar){
  return { typ: 'talfoljd', tabb: true, termer: givna.concat(svar.map(function(){ return null; })),
           facit: givna.map(function(){ return null; }).concat(svar) };
}
// Tal som saknas: null i följden är en ruta; svaren i ordning: lucka([6, null, 20, 27, null, 41], [13, 34]).
function lucka(foljden, svar){
  var i = 0, facit = foljden.map(function(t){ return t === null ? svar[i++] : null; });
  return { typ: 'talfoljd', tabb: true, termer: foljden, facit: facit };
}
// Bara rutor, med texten före: "Figur 1–6:" och "Börja på 4. Öka med 6 varje gång.".
function regel(fraga, svar){
  return { typ: 'talfoljd', tabb: true, fraga: fraga, termer: svar.map(function(){ return null; }), facit: svar };
}
// Figurseriens svarsrad: "Figur 1–6:" på samma rad som rutorna.
function figurRad(svar){
  return { typ: 'talfoljd', tabb: true, fore: T.figur16, termer: svar.map(function(){ return null; }), facit: svar };
}
function figur(familj){ return { typ: 'figur', familj: familj }; }
function val(fraga, alt, ratt, familj){
  var r = { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] };
  if(familj) r.svg = M() ? M().treForsta(familj) : '';
  return r;
}
// Para ihop: talföljderna A–D och reglerna 1)–4) överst, sedan varje talföljd med knapparna 1–4.
function para(foljder, regler, ratt){
  return { typ: 'paraihop', matte: true, meningar: foljder.concat([''], regler), alt: ['1', '2', '3', '4'],
           par: ['A', 'B', 'C', 'D'].map(function(b, k){ return { fraga: b, ratt: ratt[k] }; }) };
}
// Elevtext i fält (elevtext-låset ser bara kända fält). Ordagrant ur klartexten.
var TITEL = { titel: 'Fortsätta talföljder' }.titel;
var T = {
  intro: { intro: 'Skriv de tre nästa talen i talföljden.' }.intro,
  okar: { rubrik: 'Talföljder som ökar' }.rubrik,
  minskar: { rubrik: 'Talföljder som minskar' }.rubrik,
  ganger: { rubrik: 'Gånger och delat' }.rubrik,
  vaxer: { rubrik: 'Ökningen växer' }.rubrik,
  blandat: { rubrik: 'Blandat' }.rubrik,
  nasta: { rubrik: 'Skriv de tre nästa talen i talföljden.' }.rubrik,
  saknas: { rubrik: 'Vilka tal saknas i talföljderna?' }.rubrik,
  stickor: { rubrik: 'Skriv antalet stickor i figur 1–3 och fortsätt talföljden till figur 6.' }.rubrik,
  kulor: { rubrik: 'Skriv antalet kulor i figur 1–3 och fortsätt talföljden till figur 6.' }.rubrik,
  bollar: { rubrik: 'Skriv antalet bollar i figur 1–3 och fortsätt talföljden till figur 6.' }.rubrik,
  knappar: { rubrik: 'Skriv antalet knappar i figur 1–3 och fortsätt talföljden till figur 6.' }.rubrik,
  blaRoda: { rubrik: 'Skriv antalet kulor (blå och röda tillsammans) i figur 1–3 och fortsätt talföljden till figur 6.' }.rubrik,
  figur16: { fraga: 'Figur 1–6:' }.fraga,
  para: { rubrik: 'Para ihop talföljden med rätt regel.' }.rubrik,
  monstret: { rubrik: 'Vilken talföljd passar ihop med mönstret?' }.rubrik,
  fem: { rubrik: 'Skriv de fem första talen i talföljden.' }.rubrik,
  fel: { rubrik: 'Vilken av talföljderna är fel?' }.rubrik
};
var BLAD = {};

/* ══ BLAD 1 — metoden: sorterad start (ökar, minskar, gånger och delat, ökningen växer), sedan blandat ══ */
BLAD['1A'] = function(){ return { titel: TITEL, intro: T.intro, grupper: [
  // [GG 2151, LL 1012, 1016, Mönster N2]
  g(T.okar, [ foljd([3, 7, 11, 15], [19, 23, 27]), foljd([12, 18, 24, 30], [36, 42, 48]),
              foljd([7, 16, 25, 34], [43, 52, 61]), foljd([45, 57, 69, 81], [93, 105, 117]) ]),
  // [GG 2151b, 2155b, JJ 75c]
  g(T.minskar, [ foljd([50, 44, 38, 32], [26, 20, 14]), foljd([81, 74, 67, 60], [53, 46, 39]),
                 foljd([22, 16, 10, 4], [-2, -8, -14]), foljd([9, 5, 1, -3], [-7, -11, -15]) ]),
  // [GG 2161b, KK 83b, 90b]
  g(T.ganger, [ foljd([3, 6, 12, 24], [48, 96, 192]), foljd([0.004, 0.04, 0.4, 4], [40, 400, 4000]),
                foljd([64000, 6400, 640, 64], [6.4, 0.64, 0.064]), foljd([800, 400, 200, 100], [50, 25, 12.5]) ]),
  // [LL 1018, KK 90a]
  g(T.vaxer, [ foljd([2, 3, 5, 8], [12, 17, 23]), foljd([1, 3, 6, 10], [15, 21, 28]),
               foljd([5, 7, 11, 17], [25, 35, 47]), foljd([50, 49, 47, 44], [40, 35, 29]) ]),
  // [GG 2155, 2171, KK 77, 89, LL 1012, 1018]
  g(T.blandat, [ foljd([1.2, 1.8, 2.4, 3], [3.6, 4.2, 4.8]), foljd([40, 33, 26, 19], [12, 5, -2]),
                 foljd([7, 14, 28, 56], [112, 224, 448]), foljd([0.9, 0.7, 0.5, 0.3], [0.1, -0.1, -0.3]),
                 foljd([4, 5, 7, 10], [14, 19, 25]), foljd([3, 30, 300, 3000], [30000, 300000, 3000000]) ])
] }; };

BLAD['1B'] = function(){ return { titel: TITEL, intro: T.intro, grupper: [
  // [GG 2151, LL 1012, 1016, Mönster N2]
  g(T.okar, [ foljd([2, 7, 12, 17], [22, 27, 32]), foljd([13, 20, 27, 34], [41, 48, 55]),
              foljd([4, 12, 20, 28], [36, 44, 52]), foljd([36, 47, 58, 69], [80, 91, 102]) ]),
  // [GG 2151b, 2155b, JJ 75c]
  g(T.minskar, [ foljd([60, 53, 46, 39], [32, 25, 18]), foljd([92, 84, 76, 68], [60, 52, 44]),
                 foljd([25, 18, 11, 4], [-3, -10, -17]), foljd([7, 4, 1, -2], [-5, -8, -11]) ]),
  // [GG 2161b, KK 83b, 90b]
  g(T.ganger, [ foljd([6, 12, 24, 48], [96, 192, 384]), foljd([0.007, 0.07, 0.7, 7], [70, 700, 7000]),
                foljd([38000, 3800, 380, 38], [3.8, 0.38, 0.038]), foljd([480, 240, 120, 60], [30, 15, 7.5]) ]),
  // [LL 1018, KK 90a]
  g(T.vaxer, [ foljd([3, 4, 6, 9], [13, 18, 24]), foljd([2, 4, 7, 11], [16, 22, 29]),
               foljd([4, 6, 10, 16], [24, 34, 46]), foljd([70, 69, 67, 64], [60, 55, 49]) ]),
  // [GG 2155, 2171, KK 77, 89, LL 1012, 1018]
  g(T.blandat, [ foljd([1.5, 2.2, 2.9, 3.6], [4.3, 5, 5.7]), foljd([30, 24, 18, 12], [6, 0, -6]),
                 foljd([9, 18, 36, 72], [144, 288, 576]), foljd([0.8, 0.5, 0.2, -0.1], [-0.4, -0.7, -1]),
                 foljd([6, 7, 9, 12], [16, 21, 27]), foljd([4, 40, 400, 4000], [40000, 400000, 4000000]) ])
] }; };

/* ══ BLAD 2 — blandat: talföljder, tal som saknas, figurserier, para ihop, välja talföljd till figur ══ */
BLAD['2A'] = function(){ return { titel: TITEL, grupper: [
  // [JJ 75, KK 77, LL 1003, 1018, JJ 85]
  g(T.nasta, [ foljd([14, 22, 30, 38], [46, 54, 62]), foljd([33, 28, 23, 18], [13, 8, 3]),
               foljd([2.5, 4, 5.5, 7], [8.5, 10, 11.5]), foljd([3, 5, 9, 15], [23, 33, 45]),
               foljd(['1/17', '3/17', '5/17', '7/17'], ['9/17', '11/17', '13/17']) ]),
  // [JJ 76, KK 83, 88, LL P5]
  g(T.saknas, [ lucka([6, null, 20, 27, null, 41], [13, 34]), lucka([90, 81, null, 63, 54, null], [72, 45]),
                lucka([5, null, 500, null, 50000], [50, 5000]), lucka([null, 2.1, 2.8, null, 4.2], [1.4, 3.5]) ]),
  // [LL A1, B1, JJ 73, GG 2154] trianglar av stickor
  g(T.stickor, [ figur('trianglar'), figurRad([3, 5, 7, 9, 11, 13]) ]),
  // [LL 1011a] kulor i block om 2 · 2
  g(T.kulor, [ figur('kulorBlock'), figurRad([4, 8, 12, 16, 20, 24]) ]),
  // [LL 1015a] bollar i två rader
  g(T.bollar, [ figur('bollarTva'), figurRad([5, 8, 11, 14, 17, 20]) ]),
  // [LL 1005, KK 87] sexhörningar av stickor
  g(T.stickor, [ figur('sexhorningar'), figurRad([6, 11, 16, 21, 26, 31]) ]),
  // [GG 2160, 2162]
  g(T.para, [ para(['A\t6\t13\t20\t27', 'B\t2 000\t200\t20\t2', 'C\t45\t38\t31\t24', 'D\t0,6\t6\t60\t600'],
                   ['1) Addera 7.', '2) Subtrahera 7.', '3) Multiplicera med 10.', '4) Dividera med 10.'], ['1', '4', '2', '3']) ]),
  // [LL 1004a, 1005a] knappar som formar en fyra
  g(T.monstret, [ val('', ['A.\t5\t9\t13\t17', 'B.\t4\t8\t12\t16', 'C.\t5\t10\t15\t20'], 'A.\t5\t9\t13\t17', 'knappar4') ])
] }; };

BLAD['2B'] = function(){ return { titel: TITEL, grupper: [
  // [JJ 75, KK 77, LL 1003, 1018, JJ 85]
  g(T.nasta, [ foljd([17, 26, 35, 44], [53, 62, 71]), foljd([41, 35, 29, 23], [17, 11, 5]),
               foljd([0.8, 2, 3.2, 4.4], [5.6, 6.8, 8]), foljd([1, 4, 10, 19], [31, 46, 64]),
               foljd(['2/23', '5/23', '8/23', '11/23'], ['14/23', '17/23', '20/23']) ]),
  // [JJ 76, KK 83, 88, LL P5]
  g(T.saknas, [ lucka([9, null, 25, 33, null, 49], [17, 41]), lucka([88, 77, null, 55, 44, null], [66, 33]),
                lucka([7, null, 700, null, 70000], [70, 7000]), lucka([null, 1.9, 2.5, null, 3.7], [1.3, 3.1]) ]),
  // [LL A1, B1, KK 79] kulor i rad
  g(T.kulor, [ figur('kulorRad'), figurRad([1, 3, 5, 7, 9, 11]) ]),
  // [LL 1002a] kvadrater av stickor
  g(T.stickor, [ figur('kvadrater'), figurRad([4, 7, 10, 13, 16, 19]) ]),
  // [LL 1006] blå och röda kulor
  g(T.blaRoda, [ figur('blaRoda'), figurRad([5, 11, 17, 23, 29, 35]) ]),
  // [GG 2176] kvadrater av stickor med diagonaler (Joachim 2026-11-30: ersätter knappfyran, som står kvar i A Blad 2
  // nr 8 — doc/innehall/k3-d2-monster-figurfamiljer.md, "Ersättning av knappfyran i variant B, Blad 2 nr 6")
  g(T.stickor, [ figur('kvadraterDiagonal'), figurRad([5, 10, 15, 20, 25, 30]) ]),
  // [GG 2160, 2162]
  g(T.para, [ para(['A\t50\t41\t32\t23', 'B\t0,03\t0,3\t3\t30', 'C\t8\t17\t26\t35', 'D\t9 000\t900\t90\t9'],
                   ['1) Addera 9.', '2) Subtrahera 9.', '3) Multiplicera med 10.', '4) Dividera med 10.'], ['2', '3', '1', '4']) ]),
  // [LL 1004a, 1005a] långa sexhörningar
  g(T.monstret, [ val('', ['A.\t1\t6\t11\t16', 'B.\t16\t21\t26\t31', 'C.\t6\t11\t16\t21'], 'C.\t6\t11\t16\t21', 'langaSexhorningar') ])
] }; };

/* ══ BLAD 3 — ökad svårighet: tal som saknas i början, talföljd ur en regel, första tal över en gräns, hitta felet ══ */
BLAD['3A'] = function(){ return { titel: TITEL, grupper: [
  // [JJ 76b, GG 2168a, HH 38]
  g(T.saknas, [ lucka([null, null, 15, 19, 23, 27], [7, 11]), lucka([null, null, 54, 46, 38], [70, 62]),
                lucka([null, null, -1, 3, 7, null], [-9, -5, 11]), lucka([null, null, 0.1, 1, 10], [0.001, 0.01]) ]),
  // [GG 2158, 2159, LL 1024a]
  g(T.fem, [ regel({ fraga: 'Börja på 4. Öka med 6 varje gång.' }.fraga, [4, 10, 16, 22, 28]),
             regel({ fraga: 'Börja på 40. Minska med 6 varje gång.' }.fraga, [40, 34, 28, 22, 16]),
             regel({ fraga: 'Börja på 3. Nästa tal är dubbelt så stort som talet före, plus 1.' }.fraga, [3, 7, 15, 31, 63]),
             regel({ fraga: 'Börja på 0,5. Öka med 0,25 varje gång.' }.fraga, [0.5, 0.75, 1, 1.25, 1.5]),
             regel({ fraga: 'Sara springer 6 km första veckan. Varje vecka springer hon 2 km mer än veckan före. Hur långt springer hon varje vecka de fem första veckorna?' }.fraga, [6, 8, 10, 12, 14]) ]),
  // [LL C, GG 2155b]
  g('', [ regel({ fraga: 'Talföljden 3\t8\t13\t18\t… fortsätter på samma sätt. Vilket är det första talet som är större än 30?' }.fraga, [33]),
          regel({ fraga: 'Talföljden 100\t93\t86\t79\t… fortsätter på samma sätt. Vilket är det första negativa talet?' }.fraga, [-5]) ]),
  // [GG 2163, KK 85]
  g({ rubrik: 'Ida fortsatte talföljden 6\t11\t16\t21 så här: 25\t30\t35. Vad har hon gjort fel?' }.rubrik, [ val('',
              ['A. Hon har ökat med 4 i det första steget i stället för med 5.', 'B. Hon har ökat med 5 hela tiden.', 'C. Inget är fel.'],
              'A. Hon har ökat med 4 i det första steget i stället för med 5.') ]),
  // [GG 2163, LL 1018]
  g({ rubrik: 'Omar fortsatte talföljden 10\t11\t13\t16 så här: 19\t22\t25. Vad har han gjort fel?' }.rubrik, [ val('',
              ['A. Inget är fel.', 'B. Han har ökat med 3 hela tiden, men ökningen växer med 1 för varje steg.', 'C. Han har gångrat med 2.'],
              'B. Han har ökat med 3 hela tiden, men ökningen växer med 1 för varje steg.') ]),
  // [GG 2160, KK 85]
  g({ rubrik: 'Vilken talföljd minskar med 3 varje gång?' }.rubrik, [ val('',
              ['A.\t20\t17\t13\t10', 'B.\t5\t2\t−1\t−4', 'C.\t3\t6\t9\t12'], 'B.\t5\t2\t−1\t−4') ]),
  // [GG 2163, KK 85]
  g(T.fel, [ val('', ['A.\t2,7\t2,8\t2,9\t3,0', 'B.\t2,7\t2,8\t2,9\t2,10', 'C.\t2,7\t2,9\t3,1\t3,3'], 'B.\t2,7\t2,8\t2,9\t2,10') ]),
  // [LL 1002, GG 2163] kvadrater av stickor
  g({ rubrik: 'Leo säger att figur 5 har 20 stickor, eftersom varje kvadrat har 4 stickor. Stämmer det?' }.rubrik, [ val('',
              ['A. Ja, 5 · 4 = 20.', 'B. Nej, figur 5 har 16 stickor, eftersom kvadraterna delar stickor.', 'C. Nej, figur 5 har 15 stickor.'],
              'B. Nej, figur 5 har 16 stickor, eftersom kvadraterna delar stickor.', 'kvadrater') ])
] }; };

BLAD['3B'] = function(){ return { titel: TITEL, grupper: [
  // [JJ 76b, GG 2168a, HH 38]
  g(T.saknas, [ lucka([null, null, 17, 22, 27, 32], [7, 12]), lucka([null, null, 61, 54, 47], [75, 68]),
                lucka([null, null, -2, 1, 4, null], [-8, -5, 7]), lucka([null, null, 0.2, 2, 20], [0.002, 0.02]) ]),
  // [GG 2158, 2159, LL 1024a]
  g(T.fem, [ regel({ fraga: 'Börja på 3. Öka med 7 varje gång.' }.fraga, [3, 10, 17, 24, 31]),
             regel({ fraga: 'Börja på 50. Minska med 8 varje gång.' }.fraga, [50, 42, 34, 26, 18]),
             regel({ fraga: 'Börja på 4. Nästa tal är dubbelt så stort som talet före, minus 1.' }.fraga, [4, 7, 13, 25, 49]),
             regel({ fraga: 'Börja på 0,75. Öka med 0,5 varje gång.' }.fraga, [0.75, 1.25, 1.75, 2.25, 2.75]),
             regel({ fraga: 'Malte sparar 12 kr första veckan. Varje vecka sparar han 4 kr mer än veckan före. Hur mycket sparar han varje vecka de fem första veckorna?' }.fraga, [12, 16, 20, 24, 28]) ]),
  // [LL C, GG 2155b]
  g('', [ regel({ fraga: 'Talföljden 4\t11\t18\t25\t… fortsätter på samma sätt. Vilket är det första talet som är större än 50?' }.fraga, [53]),
          regel({ fraga: 'Talföljden 80\t71\t62\t53\t… fortsätter på samma sätt. Vilket är det första negativa talet?' }.fraga, [-1]) ]),
  // [GG 2163, KK 85]
  g({ rubrik: 'Elias fortsatte talföljden 7\t15\t23\t31 så här: 38\t46\t54. Vad har han gjort fel?' }.rubrik, [ val('',
              ['A. Han har ökat med 7 i det första steget i stället för med 8.', 'B. Han har ökat med 8 hela tiden.', 'C. Inget är fel.'],
              'A. Han har ökat med 7 i det första steget i stället för med 8.') ]),
  // [GG 2163, LL 1018]
  g({ rubrik: 'Maja fortsatte talföljden 3\t5\t8\t12 så här: 16\t20\t24. Vad har hon gjort fel?' }.rubrik, [ val('',
              ['A. Inget är fel.', 'B. Hon har ökat med 4 hela tiden, men ökningen växer med 1 för varje steg.', 'C. Hon har gångrat med 2.'],
              'B. Hon har ökat med 4 hela tiden, men ökningen växer med 1 för varje steg.') ]),
  // [GG 2160, KK 85]
  g({ rubrik: 'Vilken talföljd minskar med 4 varje gång?' }.rubrik, [ val('',
              ['A.\t3\t−1\t−5\t−9', 'B.\t24\t20\t15\t11', 'C.\t9\t12\t15\t18'], 'A.\t3\t−1\t−5\t−9') ]),
  // [GG 2163, KK 85]
  g(T.fel, [ val('', ['A.\t4,6\t4,7\t4,8\t4,9', 'B.\t4,6\t4,8\t5,0\t5,2', 'C.\t4,6\t4,8\t4,10\t4,12'], 'C.\t4,6\t4,8\t4,10\t4,12') ]),
  // [LL B, GG 2163] trianglar av stickor
  g({ rubrik: 'Nora säger att figur 6 har 18 stickor, eftersom varje triangel har 3 stickor. Stämmer det?' }.rubrik, [ val('',
              ['A. Ja, 6 · 3 = 18.', 'B. Nej, figur 6 har 12 stickor.', 'C. Nej, figur 6 har 13 stickor, eftersom trianglarna delar stickor.'],
              'C. Nej, figur 6 har 13 stickor, eftersom trianglarna delar stickor.', 'trianglar') ])
] }; };

/* MOMENTET: Blad 1–3 med varianterna A och B. Spärren (NivaRad, §3): Blad 1 och 2 alltid öppna, Blad 3 vid 80 % på
   Blad 2A eller 2B — nyckeln k3d2_naddNiva3_fortsatta. */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'],
  nivaPrefix: 'k3d2', nivaId: 'fortsatta', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K3_D2_FORTSATTA = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
