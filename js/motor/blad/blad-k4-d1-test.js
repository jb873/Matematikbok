/* blad-k4-d1-test.js — TESTEN I PROCENT (åk 7, kapitel 4 Del 1): Test 1 i moment 1 (Procent och byta form), 2 (Andelen),
   3 (Delen) och 4 (Det hela), och Förändring, Test 1 (avsnitt 5, 2026-12-18); se varje test nedan.
   Källa: doc/innehall/k4-d1-procent-moment1-test1.md (Joachims test 2026-11-26, facit kontrollräknat). Uppgifter, tal och
   facit ordagrant; hakparentesen (vilket blad uppgiften liknar) står bara här i kommentarerna.
   Samma komponenter och samma rättning som bladen (blad-k4-d1-procent.js, TYPER): formkedjan, figurerna, svaret med
   enheten efter rutan. Uppgift 8 är flerval med valrutan (ett rätt alternativ per deluppgift).
   Mastery (kapitel 4:s store): uppgift 1–5 och 8 a, b, d, e "Från bråk och decimalform till procentform", uppgift 6–7 och
   8 c "Från procentform till bråk och decimalform". Öppnas på uppgiftssidan: uppgift.html?test=test1. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, A = window.SvgAndel;
var g = Y.g, br = Y.br, dec = Y.dec, pro = Y.pro, ca = Y.ca, kedja = Y.kedja, upp = Y.upp, rest = Y.rest,
    dp = Y.dp, edp = Y.edp, hp = Y.hp, pk = Y.pk;
function gn(rubrik, nod, rader){ var gr = g(rubrik, rader); gr.logg = nod; gr.loggStore = 'k4'; return gr; }
// Flerval med valrutan: frågan (matematik) och alternativen "A. 60 %", ett rätt.
function val(fraga, alt, ratt, nod){ var r = { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] }; if(nod){ r.logg = nod; r.loggStore = 'k4'; } return r; }
// Elevtext i fält (elevtext-låset). Rubrikerna ordagrant ur testet.
var RT = {
  n2: { rubrik: 'Skriv bråket i decimalform och sedan i procentform.' }.rubrik,
  n3: { rubrik: 'Skriv bråket i enklaste form. Skriv det sedan i decimalform och procentform.' }.rubrik,
  n4: { rubrik: 'Skriv bråket i hundradelar. Skriv det sedan i decimalform och procentform.' }.rubrik,
  n6: { rubrik: 'Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik,
  n8: { rubrik: 'Välj rätt alternativ.' }.rubrik
};
/* TESTENS NAMN (Joachim 2026-11-27, gäller alla test i kapitel 4): "<momentet>, Test <n>" — listan på momentsidan
   förblir en lista. */
var TITEL = { titel: 'Procent och byta form, Test 1' }.titel, TITEL_ANDELEN = { titel: 'Lästal, Test 1' }.titel;
var TEST = {};
TEST.test1 = function(){ return { titel: TITEL, grupper: [
  // [Blad 1]
  gn(Y.R.b1n1, Y.TILL, [
    kedja(null, [br('3/5'), dec(0.6), pro(60)], { svg: A.delStrip(5, upp(3)) }),
    kedja(null, [br('19/100'), dec(0.19), pro(19)], { svg: A.delRuta(10, 10, upp(19)) }) ]),
  // [Blad 2]
  gn(RT.n2, Y.TILL, [ dp('3/4', 0.75, 75), dp('7/10', 0.7, 70), kedja('2/3', [ca(dec(0.67)), pro(67)]), dp('9/100', 0.09, 9) ]),
  // [Blad 3]
  gn(RT.n3, Y.TILL, [ edp('22/55', '2/5', 0.4, 40), edp('16/64', '1/4', 0.25, 25), edp('36/48', '3/4', 0.75, 75) ]),
  // [Blad 4, förlänga]
  gn(RT.n4, Y.TILL, [ hp('7/25', 28), hp('11/50', 22), hp('17/50', 34) ]),
  // [Blad 4, förkorta]
  gn(RT.n4, Y.TILL, [ hp('48/600', 8), hp('99/1100', 9), hp('189/900', 21) ]),
  // [Blad 5]
  gn(RT.n6, Y.FRAN, [ pk(65, '13/20'), pk(32, '8/25'), pk(70, '7/10') ]),
  // [Blad 5]
  gn(Y.R.hela, Y.FRAN, [
    rest({ fraga: '58 % av eleverna går till skolan. Hur många procent går inte till skolan?' }.fraga, 42),
    rest({ fraga: '2/5 av klassen spelar ett instrument. Hur många procent spelar inte ett instrument?' }.fraga, 60) ]),
  // [Blad 1, Blad 2, Blad 5 – vanliga fel]
  gn(RT.n8, Y.TILL, [
    val('0,6 =', ['A. 60 %', 'B. 6 %', 'C. 0,6 %'], 'A. 60 %'),
    val('1/4 =', ['A. 4 %', 'B. 14 %', 'C. 25 %'], 'C. 25 %'),
    val('5 % =', ['A. 0,5', 'B. 5,0', 'C. 0,05'], 'C. 0,05', Y.FRAN),
    val('3/5 =', ['A. 35 %', 'B. 60 %', 'C. 0,35'], 'B. 60 %'),
    val('0,08 =', ['A. 8 %', 'B. 80 %', 'C. 0,8 %'], 'A. 8 %') ])
] }; };

/* ANDELEN I K1-FORMATET (order Joachim 2026-12-22): avsnitt 2 har sex moment och ett Test 1 per moment — "Förlänga,
   Test 1" (forlanga1), "Förkorta, Test 1" (forkorta1), "Enklaste form, Test 1" (enklast1), "Lästal, Test 1" (andelen1,
   samma id som förut, nytt innehåll), "Jämföra och hitta felet, Test 1" (andeljamfor1) och "Andelen med miniräknare,
   Test 1" (andelmr1). Testen står i momentfilen blad-k4-andelen-moment.js (ur doc/innehall/ak7-procent-andelen-k1.md;
   dagens Test 1, doc/innehall/k4-d1-procent-moment2-test1.md, är fördelat på momenten); här listas de, så att
   uppgiftssidans ?test= hittar dem. */
var TITEL_FORLANGA = { titel: 'Förlänga, Test 1' }.titel;
var TITEL_FORKORTA = { titel: 'Förkorta, Test 1' }.titel;
var TITEL_ENKLAST = { titel: 'Enklaste form, Test 1' }.titel;
var TITEL_ANDELJAMFOR = { titel: 'Jämföra och hitta felet, Test 1' }.titel;
var TITEL_ANDELMR = { titel: 'Andelen med miniräknare, Test 1' }.titel;
function anTest(id){ return function(){ var AT = window.BLAD_K4_AN; return AT ? AT.test(id) : null; }; }
TEST.forlanga1 = anTest('forlanga1');
TEST.forkorta1 = anTest('forkorta1');
TEST.enklast1 = anTest('enklast1');
TEST.andelen1 = anTest('andelen1');
TEST.andeljamfor1 = anTest('andeljamfor1');
TEST.andelmr1 = anTest('andelmr1');

/* DELEN OCH DET HELA I K1-FORMATET (order Joachim 2026-12-22): avsnitt 3 och 4 har sex moment var och ett Test 1 per
   moment — Delen: "1 %-steget, Test 1" (delenenprocent1), "10 %-steget, Test 1" (delentioprocent1), "Procent som bråk,
   Test 1" (delenbrak1), "Lästal, Test 1" (delen1, samma id som förut, nytt innehåll), "Jämföra och hitta felet, Test 1"
   (delenjamfor1) och "Delen med miniräknare, Test 1" (delenmr1); Det hela likadant med helaenprocent1, helatioprocent1,
   helabrak1, hela1, helajamfor1 och helamr1. Testen står i momentfilerna blad-k4-delen-moment.js och
   blad-k4-hela-moment.js (ur doc/innehall/ak7-procent-delen-k1.md och ak7-procent-hela-k1.md; dagens Test 1 är fördelat
   på momenten); här listas de, så att uppgiftssidans ?test= hittar dem. */
var TITEL_D = { enprocent: { titel: '1 %-steget, Test 1' }.titel, tioprocent: { titel: '10 %-steget, Test 1' }.titel,
                brak: { titel: 'Procent som bråk, Test 1' }.titel, lastal: { titel: 'Lästal, Test 1' }.titel,
                jamfor: { titel: 'Jämföra och hitta felet, Test 1' }.titel };
var TITEL_DELENMR = { titel: 'Delen med miniräknare, Test 1' }.titel, TITEL_HELAMR = { titel: 'Det hela med miniräknare, Test 1' }.titel;
function deTest(id){ return function(){ var DT = window.BLAD_K4_DE; return DT ? DT.test(id) : null; }; }
function heTest(id){ return function(){ var HT = window.BLAD_K4_HE; return HT ? HT.test(id) : null; }; }
TEST.delenenprocent1 = deTest('delenenprocent1');
TEST.delentioprocent1 = deTest('delentioprocent1');
TEST.delenbrak1 = deTest('delenbrak1');
TEST.delen1 = deTest('delen1');
TEST.delenjamfor1 = deTest('delenjamfor1');
TEST.delenmr1 = deTest('delenmr1');
TEST.helaenprocent1 = heTest('helaenprocent1');
TEST.helatioprocent1 = heTest('helatioprocent1');
TEST.helabrak1 = heTest('helabrak1');
TEST.hela1 = heTest('hela1');
TEST.helajamfor1 = heTest('helajamfor1');
TEST.helamr1 = heTest('helamr1');

/* FÖRÄNDRING I K1-FORMATET (order Joachim 2026-12-22): avsnitt 5 har tre moment och ett Test 1 per moment —
   "Procentuell förändring, Test 1" (forandring1, samma id som förut, nytt innehåll), "Nytt värde, Test 1" (nyttvarde1)
   och "Mer än 100 %, Test 1" (overhundra1). Testen står i momentfilen blad-k4-forandring-moment.js (ur
   doc/innehall/ak8-procent-moment4-forandring-k1.md; dagens Test 1 är fördelat på de tre); här listas de, så att
   uppgiftssidans ?test= hittar dem. */
var TITEL_FORANDRING = { titel: 'Procentuell förändring, Test 1' }.titel;
var TITEL_NYTTVARDE = { titel: 'Nytt värde, Test 1' }.titel;
var TITEL_OVERHUNDRA = { titel: 'Mer än 100 %, Test 1' }.titel;
function foTest(id){ return function(){ var FT = window.BLAD_K4_FO; return FT ? FT.test(id) : null; }; }
TEST.forandring1 = foTest('forandring1');
TEST.nyttvarde1 = foTest('nyttvarde1');
TEST.overhundra1 = foTest('overhundra1');

/* PROCENTENHETER I K1-FORMATET (order Joachim 2026-12-21): avsnitt 6 har tre moment och ett Test 1 per moment —
   "Jämför med procent, Test 1" (jamfor1), "Procentenheter, Test 1" (procentenheter1, samma id som förut, nytt innehåll)
   och "Jämföra andelar, Test 1" (jamforandelar1). Testen står i momentfilen blad-k4-procentenheter-moment.js (GENERERAD
   ur doc/innehall/ak8-procent-moment5-procentenheter-k1.md); här listas de, så att uppgiftssidans ?test= hittar dem. */
var TITEL_JAMFOR = { titel: 'Jämför med procent, Test 1' }.titel;
var TITEL_PROCENTENHETER = { titel: 'Procentenheter, Test 1' }.titel;
var TITEL_JAMFORANDELAR = { titel: 'Jämföra andelar, Test 1' }.titel;
function peTest(id){ return function(){ var PT = window.BLAD_K4_PE; return PT ? PT.test(id) : null; }; }
TEST.jamfor1 = peTest('jamfor1');
TEST.procentenheter1 = peTest('procentenheter1');
TEST.jamforandelar1 = peTest('jamforandelar1');

var TESTER = [ { id: 'test1', titel: TITEL }, { id: 'forlanga1', titel: TITEL_FORLANGA }, { id: 'forkorta1', titel: TITEL_FORKORTA },
               { id: 'enklast1', titel: TITEL_ENKLAST }, { id: 'andelen1', titel: TITEL_ANDELEN },
               { id: 'andeljamfor1', titel: TITEL_ANDELJAMFOR }, { id: 'andelmr1', titel: TITEL_ANDELMR }, { id: 'delenenprocent1', titel: TITEL_D.enprocent },
               { id: 'delentioprocent1', titel: TITEL_D.tioprocent }, { id: 'delenbrak1', titel: TITEL_D.brak },
               { id: 'delen1', titel: TITEL_D.lastal }, { id: 'delenjamfor1', titel: TITEL_D.jamfor },
               { id: 'delenmr1', titel: TITEL_DELENMR }, { id: 'helaenprocent1', titel: TITEL_D.enprocent },
               { id: 'helatioprocent1', titel: TITEL_D.tioprocent }, { id: 'helabrak1', titel: TITEL_D.brak },
               { id: 'hela1', titel: TITEL_D.lastal }, { id: 'helajamfor1', titel: TITEL_D.jamfor },
               { id: 'helamr1', titel: TITEL_HELAMR }, { id: 'forandring1', titel: TITEL_FORANDRING },
               { id: 'nyttvarde1', titel: TITEL_NYTTVARDE }, { id: 'overhundra1', titel: TITEL_OVERHUNDRA },
               { id: 'jamfor1', titel: TITEL_JAMFOR }, { id: 'procentenheter1', titel: TITEL_PROCENTENHETER },
               { id: 'jamforandelar1', titel: TITEL_JAMFORANDELAR } ];
window.BLAD_K4_D1_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
