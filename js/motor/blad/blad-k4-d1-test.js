/* blad-k4-d1-test.js — TESTEN I PROCENT (åk 7, kapitel 4 Del 1): listan över alla "<Moment>, Test 1" i avsnitten Grunder,
   Andelen, Delen, Det hela, Förändring och Procentenheter (uppgiftssidans ?test=<id>). Testen står i momentfilerna
   (blad-k4-grunder-moment.js, blad-k4-andelen-moment.js, -delen-, -hela-, -forandring- och -procentenheter-moment.js);
   här delegeras de, så att uppgiftssidan hittar dem. GRUNDER I K1-FORMATET (order Joachim 2026-12-22): dagens "Procent och
   byta form, Test 1" (test1, doc/innehall/k4-d1-procent-moment1-test1.md) är fördelat på de sex momentens test; den gamla
   adressen ?test=test1 visar "Tre former, Test 1" (det första momentet, där testets uppgift 1 och 8 a och e står).
   Ingen nätväg. */
(function(){
'use strict';
var TITEL_ANDELEN = { titel: 'Lästal, Test 1' }.titel;
var TEST = {};

/* GRUNDER I K1-FORMATET (order Joachim 2026-12-22): avsnitt 1 har sex moment och ett Test 1 per moment — "Tre former,
   Test 1" (treformer1), "Standardbråk, Test 1" (standardbrak1), "Enklaste form, Test 1" (formenklast1), "Hundradelar,
   Test 1" (hundradelar1), "Från procent, Test 1" (franprocent1) och "Det hela är 100 %, Test 1" (hundraprocent1), i
   momentfilen blad-k4-grunder-moment.js (ur doc/innehall/ak7-procent-grunder-k1.md). test1 är den gamla adressen. */
var TITEL_G = { treformer1: { titel: 'Tre former, Test 1' }.titel, standardbrak1: { titel: 'Standardbråk, Test 1' }.titel,
                formenklast1: { titel: 'Enklaste form, Test 1' }.titel, hundradelar1: { titel: 'Hundradelar, Test 1' }.titel,
                franprocent1: { titel: 'Från procent, Test 1' }.titel, hundraprocent1: { titel: 'Det hela är 100 %, Test 1' }.titel };
function grTest(id){ return function(){ var GT = window.BLAD_K4_GR; return GT ? GT.test(id) : null; }; }
Object.keys(TITEL_G).forEach(function(id){ TEST[id] = grTest(id); });
TEST.test1 = grTest('treformer1');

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

var TESTER = Object.keys(TITEL_G).map(function(id){ return { id: id, titel: TITEL_G[id] }; }).concat([ { id: 'forlanga1', titel: TITEL_FORLANGA }, { id: 'forkorta1', titel: TITEL_FORKORTA },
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
               { id: 'jamforandelar1', titel: TITEL_JAMFORANDELAR } ]);
window.BLAD_K4_D1_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
