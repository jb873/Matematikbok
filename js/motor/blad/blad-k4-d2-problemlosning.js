/* blad-k4-d2-problemlosning.js — DELKAPITEL 2 PROBLEMLÖSNING (åk 7, kapitel 4 Procent): Blad 1–5, variant A, och Test 1.
   Källa: doc/innehall/k4-d2-procent-problemlosning.md och doc/innehall/k4-d2-procent-problemlosning-test1.md —
   Joachims klartext (version 1, facit kontrollräknat), ordagrant. Hakparenteserna (förlagan, [spiral blad 2], testets
   [Blad n]) visas inte; de står i kommentarerna. Inga hjälptexter.
   BLADEN HAR INGEN TITEL (KONVENTIONER, MOMENT OCH BLAD): momentsidan visar "Blad 1" … "Blad 5", bladets rubrik är
   delkapitlets namn. Typen står aldrig i en rubrik.
   TYPVALET (Joachim 2026-11-28, KONVENTIONER "Typvalet", bladkärnans tillägg i valrutan): "Vad söks?  andelen  delen
   det hela". Blad 1 är bara valet. Blad 2–5 och testet: valet först, och efter rätt val svarsraden som hör till typen —
   Andelens formkedja (blad-k4-d1-andelen.js, TYPER.andel), Delens stegrad (blad-k4-d1-delen.js, TYPER.st) eller Det
   helas spegelvända stegrad med Resten-raden där filen har den (blad-k4-d1-hela.js, TYPER.h och rest). Samma rader och
   samma rättning som i momenten; ingen ny svarsrad.
     · Deluppgifter (Blad 2, Blad 4 nr 11, testets nr 1): valet på raden (rad.typval), efter deluppgiftens fråga.
     · Övriga uppgifter: valet på gruppen (grupp.typval), efter rubriken; alla gruppens rader dolda tills valet är rätt.
     · Blad 5 och testets nr 7–8: efter valet uppgiftens eget format (flerval, tecken, ringa in), utan svarsrad. Där
       uppgiftens innehåll står på egna rader i klartexten (jämförelsen i Blad 5 nr 3 och testets nr 7, påståendena i
       Blad 5 nr 8, uträkningarna i nr 6) står det under rubriken (grupp.meningar) och syns före valet — det är bara
       svarsknapparna som visas efter rätt val.
   MASTERY (kapitel 4:s store): typvalet loggar sitt första val i "Välja metod" (proc-valja:metod); svarsraden — och på
   Blad 5 uppgiftens flerval — loggar till lövet för typen: Andelen, Delen eller Det hela. Blad 1 loggar bara typvalet.
   Spärren: NivaRad (prefix k4d2, id problemlosning). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT, A = window.BLAD_K4_D1_ANDELEN, D = window.BLAD_K4_D1_DELEN, H = window.BLAD_K4_D1_HELA;
if(!P || !A || !D || !H) return;
var Y = P.TYPER, andel = A.TYPER.andel, st = D.TYPER.st, h = H.TYPER.h, rest = H.TYPER.rest;
var VALJA = 'proc-valja:metod';
var NOD = { andelen: A.TYPER.ANDELEN, delen: D.TYPER.DELEN, hela: H.TYPER.HELA };

/* Elevtext i fält (elevtext-låset). Ordagrant ur klartexten. */
var TITEL = { titel: 'Problemlösning' }.titel, TITEL_TEST = { titel: 'Problemlösning, Test 1' }.titel;
var VAL = { fraga: { fraga: 'Vad söks?' }.fraga,
            andelen: { etikett: 'andelen' }.etikett, delen: { etikett: 'delen' }.etikett, hela: { etikett: 'det hela' }.etikett };
var I = {
  b1: { intro: 'Läs uppgiften. Du ska inte räkna. Välj vad uppgiften frågar efter: andelen, delen eller det hela.' }.intro,
  b2: { intro: 'I varje uppgift används samma två tal i alla tre frågorna.' }.intro
};
var E = { kr: 'kr', elever: 'elever', m: 'm', liter: 'liter', mal: 'mål', sidor: 'sidor', medlemmar: 'medlemmar', km: 'km',
          glas: 'glas', platser: 'platser', bilar: 'bilar', flickor: 'flickor' };

/* TYPVALET: valrutans data, med typvalets nod. typ = 'andelen' | 'delen' | 'hela'. */
function tv(typ){ return { fraga: VAL.fraga, alt: [VAL.andelen, VAL.delen, VAL.hela], ratt: VAL[typ], logg: VALJA, loggStore: 'k4' }; }
// Uppgift med valet på gruppen: rubriken, valet, och raderna (loggar till typens nod) dolda tills valet är rätt.
function u(rubrik, typ, rader, meningar){
  var gr = { rubrik: rubrik, rader: rader || [], typval: tv(typ), logg: rader && rader.length ? NOD[typ] : VALJA, loggStore: 'k4' };
  if(meningar) gr.meningar = meningar;
  return gr;
}
// Uppgift med deluppgifter, var och en med sitt val (rad.typval) och sin nod (rad.logg).
function ud(rubrik, rader){ return { rubrik: rubrik, rader: rader, logg: VALJA, loggStore: 'k4' }; }
function del(typ, fraga, r){ r.fraga = fraga; r.typval = tv(typ); r.logg = NOD[typ]; r.loggStore = 'k4'; return r; }
// Svarsraderna (momentens): andelen = del/hela, mellanledet ur facit; delen = stegraden; det hela = den spegelvända.
function an(d, hel, mellan){ return andel(null, d, hel, mellan); }
function de(hel, p, steg, enhet){ return st(null, hel, p, steg, enhet || ''); }
function he(p, d, steg, enhet, enhetSvar){ return h(null, p, d, steg, enhet || '', enhetSvar); }
function val(alt, ratt, fraga, flera){
  var r = { typ: 'valruta', matte: true, alt: alt, ratt: [].concat(ratt) };
  if(fraga) r.fraga = fraga;
  if(flera) r.flera = true;
  return r;
}
function dok(blad, tak, kalla){
  return { del: 'Del 2 Problemlösning', moment: 'Problemlösning', blad: blad, arskurs: 7, roll: 'kärna',
           metod: 'Vad söks? Andelen, delen eller det hela — sedan momentets svarsrad', takregel: tak,
           kalla: kalla || 'doc/innehall/k4-d2-procent-problemlosning.md' };
}
var BLAD = {};

/* ── BLAD 1A — Vad söks? (bara valet, ingen svarsrad) ── */
BLAD['1A'] = function(){ return { titel: TITEL, intro: I.b1, dokument: dok('1A', 'golv'), grupper: [
  u({ rubrik: 'En jacka kostar 800 kr. Den säljs med 25 % rabatt. Hur många kronor är rabatten?' }.rubrik, 'delen'),            // [G 4158]
  u({ rubrik: 'En jacka kostade 800 kr. Rabatten var 200 kr. Hur många procent var rabatten?' }.rubrik, 'andelen'),             // [G 4212]
  u({ rubrik: 'En jacka säljs med 25 % rabatt. Rabatten är 200 kr. Vad kostade jackan före rean?' }.rubrik, 'hela'),             // [G 4193]
  u({ rubrik: 'I klass 7B går 25 elever. 8 av eleverna spelar fotboll och 6 spelar handboll. Hur många procent av eleverna spelar fotboll?' }.rubrik, 'andelen'),   // [H 5182]
  u({ rubrik: '40 % av eleverna i en klass har syskon. Det är 10 elever. Hur många elever går i klassen?' }.rubrik, 'hela'),     // [G 4215]
  u({ rubrik: 'En flaska rymmer 50 cl. 20 % av innehållet är saft. Hur många cl saft finns i flaskan?' }.rubrik, 'delen'),       // [H 5147]
  u({ rubrik: 'Ali har sparat 300 kr. Det är 60 % av priset på ett par skor. Vad kostar skorna?' }.rubrik, 'hela'),              // [Y 57]
  u({ rubrik: 'En match är 60 minuter. Elsa spelade i 45 minuter. Hur stor del av matchen spelade hon, i procent?' }.rubrik, 'andelen'),   // [H 5111]
  u({ rubrik: 'På en skola går 400 elever och arbetar 30 lärare. 15 % av eleverna åker buss. Hur många elever åker buss?' }.rubrik, 'delen'),   // [G 4217]
  u({ rubrik: 'Noah läste 120 sidor på lördagen. Det var 30 % av boken. Hur många sidor har boken?' }.rubrik, 'hela'),           // [4.3 nr 43]
  u({ rubrik: 'I ett lotteri fanns 200 lotter. 14 av lotterna gav vinst. Hur många procent av lotterna gav vinst?' }.rubrik, 'andelen'),   // [G 4219]
  u({ rubrik: 'Ett äpple väger 150 g. 85 % av äpplet är vatten. Hur många gram vatten finns i äpplet?' }.rubrik, 'delen')        // [H 5147]
] }; };

/* ── BLAD 2A — Samma tal, tre frågor ── (valet per deluppgift) */
BLAD['2A'] = function(){ return { titel: TITEL, intro: I.b2, dokument: dok('2A', 'golv'), grupper: [
  // [Y 59] c) 20 % är ett steg: mittraden tom.
  ud('', [ del('delen', { fraga: 'Hur mycket är 20 % av 40?' }.fraga, de(40, 20, 10)),
           del('andelen', { fraga: 'Hur många procent är 20 av 40?' }.fraga, an(20, 40, '1/2')),
           del('hela', { fraga: '20 % är 40. Hur mycket är 100 %?' }.fraga, he(20, 40, 20)) ]),
  // [Y 59]
  ud('', [ del('andelen', { fraga: 'Hur många procent är 40 av 50?' }.fraga, an(40, 50, '80/100')),
           del('hela', { fraga: '40 % är 50. Hur mycket är 100 %?' }.fraga, he(40, 50, 20)),
           del('delen', { fraga: 'Hur mycket är 40 % av 50?' }.fraga, de(50, 40, 10)) ]),
  // [Y 59]
  ud('', [ del('hela', { fraga: '16 % är 400. Hur mycket är 100 %?' }.fraga, he(16, 400, 4)),
           del('delen', { fraga: 'Hur mycket är 16 % av 400?' }.fraga, de(400, 16, 1)),
           del('andelen', { fraga: 'Hur många procent är 16 av 400?' }.fraga, an(16, 400, '4/100')) ]),
  // [Y 59, G 4158, G 4193]
  ud('', [ del('andelen', { fraga: 'En lampa kostade 300 kr. Rabatten var 60 kr. Hur många procent var rabatten?' }.fraga, an(60, 300, '1/5')),
           del('hela', { fraga: 'Ett par skidor säljs med 60 % rabatt. Rabatten är 300 kr. Vad kostade skidorna före rean?' }.fraga, he(60, 300, 20, E.kr)),
           del('delen', { fraga: 'En cykelhjälm kostar 300 kr. Den säljs med 60 % rabatt. Hur många kronor är rabatten?' }.fraga, de(300, 60, 10, E.kr)) ]),
  // [Y 59, G 4215] a) 50 % är ett steg: mittraden tom.
  ud('', [ del('hela', { fraga: '50 % av eleverna på en skola åker buss. Det är 200 elever. Hur många elever går på skolan?' }.fraga, he(50, 200, 50, E.elever)),
           del('delen', { fraga: 'På en skola går 200 elever. 50 % av eleverna äter frukost i skolan. Hur många elever äter frukost i skolan?' }.fraga, de(200, 50, 10, E.elever)),
           del('andelen', { fraga: '50 av skolans 200 elever spelar ett instrument. Hur många procent av eleverna spelar ett instrument?' }.fraga, an(50, 200, '1/4')) ]),
  // [Y 59, H 5144] a) 2 %-steget
  ud('', [ del('delen', { fraga: 'Ett rep är 50 m långt. Ella klipper av 8 % av repet. Hur många meter klipper hon av?' }.fraga, de(50, 8, 2, E.m)),
           del('hela', { fraga: 'Leo har gått 8 % av en vandringsled. Det är 50 m. Hur lång är leden?' }.fraga, he(8, 50, 4, E.m)),
           del('andelen', { fraga: '8 m av ett staket som är 50 m långt är målat. Hur många procent av staketet är målat?' }.fraga, an(8, 50, '16/100')) ])
] }; };

/* ── BLAD 3A — Blandade lästal, ett steg ── */
BLAD['3A'] = function(){ return { titel: TITEL, dokument: dok('3A', 'mellan'), grupper: [
  u({ rubrik: 'På en skola går 600 elever. 7 % av eleverna spelar i skolans orkester. Hur många elever spelar i orkestern?' }.rubrik, 'delen', [ de(600, 7, 1, E.elever) ]),   // [G 4213]
  u({ rubrik: '24 av 25 elever klarade provet. Hur många procent av eleverna klarade provet?' }.rubrik, 'andelen', [ an(24, 25, '96/100') ]),   // [G 4212]
  u({ rubrik: '30 % av en cykelväg är asfalterad. Det är 360 m. Hur lång är cykelvägen?' }.rubrik, 'hela', [ he(30, 360, 10, E.m) ]),   // [G 4216]
  u({ rubrik: 'Maja svarade rätt på 24 av 30 frågor. Hur många procent av frågorna svarade hon rätt på?' }.rubrik, 'andelen', [ an(24, 30, '4/5') ]),   // [H 5182]
  u({ rubrik: 'En tröja kostar 340 kr. Den säljs med 25 % rabatt. Hur många kronor är rabatten?' }.rubrik, 'delen', [ de(340, 25, 25, E.kr) ]),   // [G 4158]
  u({ rubrik: 'Leo har sparat 8 % av priset på en dator. Han har sparat 320 kr. Vad kostar datorn?' }.rubrik, 'hela', [ he(8, 320, 1, E.kr) ]),   // [Y 57]
  u({ rubrik: 'En tank rymmer 60 liter. Den är fylld till 35 %. Hur många liter finns i tanken?' }.rubrik, 'delen', [ de(60, 35, 5, E.liter) ]),   // [H 5117]
  u({ rubrik: 'En konsert hade 900 besökare. 36 av besökarna var barn. Hur många procent av besökarna var barn?' }.rubrik, 'andelen', [ an(36, 900, '4/100') ]),   // [H 5185]
  u({ rubrik: 'Sara har läst 75 % av en bok. Det är 225 sidor. Hur många sidor har boken?' }.rubrik, 'hela', [ he(75, 225, 25, E.sidor) ]),   // [4.3 nr 43]
  u({ rubrik: 'I ett lopp startade 200 löpare. 22 av löparna kom från Västervik. Hur många procent av löparna kom från Västervik?' }.rubrik, 'andelen', [ an(22, 200, '11/100') ]),   // [G 4219]
  u({ rubrik: 'Ett lag gjorde 80 mål under en säsong. Ida gjorde 15 % av målen. Hur många mål gjorde Ida?' }.rubrik, 'delen', [ de(80, 15, 5, E.mal) ]),   // [H 5190]
  u({ rubrik: '20 % av medlemmarna i en klubb är under 10 år. Det är 32 medlemmar. Hur många medlemmar har klubben?' }.rubrik, 'hela', [ he(20, 32, 20, E.medlemmar) ])   // [H 5188] mittraden tom
] }; };

/* ── BLAD 4A — Blandade lästal, två steg ── (det som är kvar: det hela med Resten-raden, eller delen med procenten för
   det som är kvar; andelen: det hela räknas först) */
function flickor(r){ r.enhetRest = E.flickor; return r; }
BLAD['4A'] = function(){ return { titel: TITEL, dokument: dok('4A', 'mellan'), grupper: [
  u({ rubrik: 'På en träning var 8 pojkar och 32 flickor. Hur många procent av dem som tränade var pojkar?' }.rubrik, 'andelen', [ an(8, 40, '1/5') ]),   // [A 89, G 4105]
  u({ rubrik: 'En bok har 240 sidor. Liv har läst 35 % av boken. Hur många sidor har hon kvar att läsa?' }.rubrik, 'delen', [ de(240, 65, 5, E.sidor) ]),   // [G 4163]
  // [4.3 Starter] Resten = 60 − 18 = 42 flickor
  u({ rubrik: '30 % av medlemmarna i en klubb är pojkar. Det är 18 pojkar. Resten är flickor. Hur många flickor finns i klubben?' }.rubrik, 'hela', [ flickor(rest(he(30, 18, 10, E.medlemmar))) ]),
  u({ rubrik: 'I en burk finns 300 knappar. 180 är röda och 111 är blå. Resten är gula. Hur många procent av knapparna är gula?' }.rubrik, 'andelen', [ an(9, 300, '3/100') ]),   // [G 4120, H 5147]
  u({ rubrik: 'En klass har 20 elever. 45 % av eleverna åker buss och 35 % cyklar. Resten går. Hur många elever går till skolan?' }.rubrik, 'delen', [ de(20, 20, 10, E.elever) ]),   // [H 5147, H 5190]
  u({ rubrik: 'Tova har cyklat 40 % av en tur. Det är 14 km. Hur många kilometer har hon kvar?' }.rubrik, 'hela', [ rest(he(40, 14, 20, E.km)) ]),   // [H 5020, 4.3 nr 51]
  u({ rubrik: 'En dag var 9 elever sjuka och 36 elever var i skolan. Hur många procent av eleverna var sjuka?' }.rubrik, 'andelen', [ an(9, 45, '1/5') ]),   // [H 5042–5043]
  u({ rubrik: 'En leverans innehåller 500 glas. 6 % av glasen är trasiga. Hur många glas är hela?' }.rubrik, 'delen', [ de(500, 94, 1, E.glas) ]),   // [G 4220]
  u({ rubrik: 'Mira har betalat 45 % av en resa. Hon har betalat 360 kr. Hur mycket har hon kvar att betala?' }.rubrik, 'hela', [ rest(he(45, 360, 5, E.kr)) ]),   // [4.3 nr 49]
  u({ rubrik: 'Ett lag vann 12 matcher, spelade oavgjort i 20 och förlorade 16. Hur många procent av matcherna vann laget?' }.rubrik, 'andelen', [ an(12, 48, '1/4') ]),   // [H 5047]
  // [spiral blad 2]
  ud('', [ del('hela', { fraga: '75 % är 300. Hur mycket är 100 %?' }.fraga, he(75, 300, 25)),
           del('andelen', { fraga: 'Hur många procent är 75 av 300?' }.fraga, an(75, 300, '1/4')),
           del('delen', { fraga: 'Hur mycket är 75 % av 300?' }.fraga, de(300, 75, 25)) ])
] }; };

/* ── BLAD 5A — Jämföra och hitta felet ── (valet, sedan uppgiftens flerval, tecken eller ringa in) */
BLAD['5A'] = function(){ return { titel: TITEL, dokument: dok('5A', 'tak'), grupper: [
  // [4.3 Starter, Y 56]
  u({ rubrik: '35 % av eleverna på en skola går i sjuan. Det är 70 elever. Hur många elever går på skolan?' }.rubrik, 'hela', [
    val(['A 24,5', 'B 105', 'C 200', 'D 2 450'], 'C 200') ]),
  // [H 5041, H 5042–5043, E 16]
  u({ rubrik: 'En dag var 7 elever i en klass sjuka och 28 elever var i skolan. Kim räknade ut andelen sjuka så här: 7/28 = 1/4 = 0,25 = 25 %.' }.rubrik, 'andelen', [
    val(['A Kim har delat med eleverna som var i skolan i stället för med alla elever.', 'B Kim har förkortat fel.', 'C Inget är fel.'],
        'A Kim har delat med eleverna som var i skolan i stället för med alla elever.', { fraga: 'Vad har Kim gjort fel?' }.fraga),
    val(['A 25 %', 'B 20 %', 'C 28 %'], 'B 20 %', { fraga: 'Hur många procent av eleverna var sjuka?' }.fraga) ]),
  // [H 5113]
  u({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, 'delen', [ val(['<', '=', '>'], '=') ],
    [ { fraga: '15 % av 60  □  20 % av 45' }.fraga ]),
  // [G 4140, H 5031–5032]
  u({ rubrik: 'Liam satte 24 av 40 straffar. Moa satte 33 av 55 straffar. Vem satte störst andel av sina straffar?' }.rubrik, 'andelen', [
    val(['A Liam', 'B Moa', 'C Lika stor andel'], 'C Lika stor andel') ]),
  // [H 5116]
  u({ rubrik: 'Ett par skor kostar 600 kr. Vilken rabatt är störst?' }.rubrik, 'delen', [
    val(['A 15 % rabatt', 'B 80 kr i rabatt', 'C 1/5 av priset i rabatt'], 'C 1/5 av priset i rabatt') ]),
  // [4.3 nr 50]
  u({ rubrik: 'Elias köper en jacka med 20 % rabatt. Rabatten är 45 kr. Tre kompisar räknar ut vad jackan kostade före rean.' }.rubrik, 'hela', [
    val(['A Ida', 'B Tom', 'C Lo'], 'A Ida', { fraga: 'Vem har räknat rätt?' }.fraga) ],
    [ { fraga: 'Ida: 20 % = 45 kr, 100 % = 5 · 45 = 225 kr' }.fraga, { fraga: 'Tom: 20 % av 45 kr = 9 kr, 45 + 9 = 54 kr' }.fraga,
      { fraga: 'Lo: 20 % = 45 kr, 100 % = 20 · 45 = 900 kr' }.fraga ]),
  // [G 4269]
  u({ rubrik: 'Lag A vann 39 av 52 matcher. Lag B vann 18 av 25 matcher. Vilket lag vann störst andel av sina matcher?' }.rubrik, 'andelen', [
    val(['A Lag A', 'B Lag B', 'C Lika stor andel'], 'A Lag A') ]),
  // [H 5139] påståendena under rubriken, svarsknapparna A, B, C efter valet
  u({ rubrik: 'Vilka påståenden stämmer? Ringa in alla som stämmer.' }.rubrik, 'hela', [ val(['A', 'B', 'C'], ['A', 'C'], null, true) ],
    [ { fraga: 'A Om 30 % är 33 är 100 % 110.' }.fraga, { fraga: 'B Om 5 % är 9 är 100 % 45.' }.fraga, { fraga: 'C Om 60 % är 30 är 100 % 50.' }.fraga ])
] }; };

/* ── TEST 1 (doc/innehall/k4-d2-procent-problemlosning-test1.md) ── */
var TEST = {};
TEST.test1 = function(){ return { titel: TITEL_TEST, dokument: dok('Test 1', 'tak', 'doc/innehall/k4-d2-procent-problemlosning-test1.md'), grupper: [
  // [Blad 2] c) 20 % är ett steg: mittraden tom.
  ud('', [ del('delen', { fraga: 'Hur mycket är 20 % av 500?' }.fraga, de(500, 20, 10)),
           del('andelen', { fraga: 'Hur många procent är 20 av 500?' }.fraga, an(20, 500, '4/100')),
           del('hela', { fraga: '20 % är 500. Hur mycket är 100 %?' }.fraga, he(20, 500, 20)) ]),
  u({ rubrik: 'På en skola går 300 elever. 33 av eleverna har en hund. Hur många procent av eleverna har en hund?' }.rubrik, 'andelen', [ an(33, 300, '11/100') ]),   // [Blad 3]
  u({ rubrik: 'En konsertsal har 900 platser. 7 % av platserna är reserverade för en skolklass. Hur många platser är reserverade?' }.rubrik, 'delen', [ de(900, 7, 1, E.platser) ]),   // [Blad 3]
  u({ rubrik: 'Hugo har cyklat 70 % av vägen till sin morfar. Det är 21 km. Hur lång är vägen?' }.rubrik, 'hela', [ he(70, 21, 10, E.km) ]),   // [Blad 3]
  u({ rubrik: 'I en kör sjunger 5 tjejer och 20 killar. Hur många procent av dem som sjunger i kören är killar?' }.rubrik, 'andelen', [ an(20, 25, '80/100') ]),   // [Blad 4]
  u({ rubrik: '15 % av bilarna på en parkering är röda. Det är 9 bilar. Hur många bilar är inte röda?' }.rubrik, 'hela', [ rest(he(15, 9, 5, E.bilar)) ]),   // [Blad 4]
  // [Blad 5] jämförelsen under rubriken, tecknet efter valet
  u({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, 'delen', [ val(['<', '=', '>'], '<') ], [ { fraga: '25 % av 48  □  30 % av 50' }.fraga ]),
  // [Blad 5]
  u({ rubrik: '40 % av medlemmarna i en klubb spelar basket. Det är 16 medlemmar. Hur många medlemmar spelar inte basket?' }.rubrik, 'hela', [
    val(['A 6,4', 'B 40', 'C 24', 'D 56'], 'C 24') ])
] }; };

/* DELKAPITLET: ett moment, Problemlösning, med Blad 1–5 (variant A) och Test 1. Spärren: NivaRad, krav 80 % rätta
   rutor på bladet före. Bladen utan titel. */
var MOMENT = { titel: 'Problemlösning', varianter: ['A'],
  nivaPrefix: 'k4d2', nivaId: 'problemlosning', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' }, { nr: 4, titel: '' }, { nr: 5, titel: '' } ] };
var TESTER = [ { id: 'test1', titel: TITEL_TEST } ];

window.BLAD_K4_D2_PROBLEMLOSNING = {
  MOMENT: MOMENT,
  blad: function(id){ var b = BLAD[String(id || '').toUpperCase()]; return b ? b() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
window.BLAD_K4_D2_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
