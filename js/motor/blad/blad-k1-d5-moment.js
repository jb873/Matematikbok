/* blad-k1-d5-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 5 Multiplikation och division med 10, 100 och 1000 (åk 7):
   Moment 1 Multiplikation med 10, 100 och 1000 och Moment 2 Division med 10, 100 och 1000, Blad 1–4 i A och B, och
   Test 1 för båda momenten (Joachim 2026-12-08).
   KÄLLA: doc/innehall/k1-d5-tiopotenser.md (bladen) och doc/innehall/k1-d5-metodtraning.md (testen), båda
   kontrollräknade av ramverkschatten 2026-12-08. Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] och
   lövtaggen ‹…› står bara i källan. Varje uppgift loggar på momentets löv (mult-rakna:pow10, div-rakna:pow10).
   BESLUTEN i källans avsnitt 4 (godkända 2026-12-08): två moment; divisionsgrundbladets grupp 4 på Blad 4A; inga
   titlar och intron (grundbladens gruppnamn "Beräkna" och "Beräkna – vilket tal saknas?" står kvar i A och B);
   gränsen mot d6/d7 (en siffra skild från noll, bara 0,1 och 0,01); mellanledet rättas på värde (prioKedjan:
   varje led på värde, ett led som redan är svaret underkänns); testen "<momentet>, Test 1" utan 100 · 4,5 och 83 / 100;
   inget enhetsbyte.
   SVARSFORMATEN är bladkärnans (blad-karna-b.js): ruta (enkel), lucka, flerval och sant/falskt (valruta),
   teckenrutan, mellanled (prioKedja), staplat bråk och staplat bråk med lucka (brak, brakLucka), ordna med klick
   (kvoterna som staplade bråk, ordnade på värde), para ihop och lästal med uträkning, svar och enhet (problem).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och 4 vid 80 % rätta svar på bladet före (nyckeln
   k1d5_naddNiva<n>_<moment>). De gamla bladen (blad-k1-d5.js) visas inte längre. Metodträningen:
   blad-k1-d5-metod.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var MULT = 'mult-rakna:pow10', DIV = 'div-rakna:pow10';

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  mult: { titel: 'Multiplikation med 10, 100 och 1000' }.titel,
  div:  { titel: 'Division med 10, 100 och 1000' }.titel
};
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  berakna:   { rubrik: 'Beräkna' }.rubrik,
  saknas:    { rubrik: 'Beräkna – vilket tal saknas?' }.rubrik,
  saknas2:   { rubrik: 'Vilket tal saknas?' }.rubrik,
  tiotal:    { rubrik: 'Multiplicera med tiotal, hundratal och tusental. Skriv mellanledet.' }.rubrik,
  mult01:    { rubrik: 'Multiplicera med 0,1 och 0,01' }.rubrik,
  multNeg:   { rubrik: 'Multiplicera negativa tal med 10, 100 och 1000' }.rubrik,
  tecken:    { rubrik: 'Skriv <, > eller =' }.rubrik,
  forkorta:  { rubrik: 'Förkorta och beräkna. Skriv mellanledet.' }.rubrik,
  div01:     { rubrik: 'Dividera med 0,1 och 0,01. Förläng och skriv mellanledet.' }.rubrik,
  divNeg:    { rubrik: 'Dividera negativa tal med 10, 100 och 1000' }.rubrik,
  ordna:     { rubrik: 'Ordna kvoterna efter storlek. Börja med den minsta.' }.rubrik,
  para:      { rubrik: 'Para ihop uttrycken som har samma värde' }.rubrik,
  tMellan:   { rubrik: 'Skriv mellanledet och beräkna' }.rubrik,
  tForkorta: { rubrik: 'Förkorta, skriv mellanledet och beräkna' }.rubrik,
  tForlang:  { rubrik: 'Förläng, skriv mellanledet och beräkna' }.rubrik
};

/* ── BYGGSTENAR (bladkärnans radtyper, som blad-k1-d1-moment.js) ── */
function enk(text, svar){ return { typ: 'enkel', vansterText: text + ' =', svar: svar }; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(s) }; }
function txt(fraga, svar){ return { typ: 'text', fraga: fraga, svar: svar }; }
function val(fraga, alt, ratt){ var r = { typ: 'valruta', alt: alt, ratt: [].concat(ratt) }; if(fraga) r.fraga = fraga; return r; }
function sf(fraga, ratt){ return val(fraga, ['Sant', 'Falskt'], ratt); }
function abc(fraga, alt, bokstav){ return val(fraga, alt, alt.filter(function(a){ return a.charAt(0) === bokstav; })); }
function tecken(text, ratt){ return { typ: 'tecken', text: text, alt: ['<', '>', '='], ratt: ratt }; }
// Mellanledet på värde: "30 · 400 = ▢ = ▢" — ledet är ett exempel på ett rätt led (facit vid fel).
function kedja(uttryck, led, svar){ return { typ: 'prioKedja', vansterText: uttryck, led: led, svar: svar }; }
function prob(fraga, svar, enhet){ return { typ: 'problem', fraga: fraga, svar: svar, enhet: enhet }; }
function brak(t, n, svar){ return { typ: 'brak', taljare: t, namnare: n, svar: svar }; }
function brakLucka(t, n, pos, hoger, svar){ return { typ: 'brakLucka', taljare: t, namnare: n, luckaPos: pos, hoger: hoger, svar: svar }; }
function ordnaKvoter(par){ return { typ: 'ordnaKlick', storstForst: false, alt: par.map(function(p){ return { t: p[0], n: p[1] }; }) }; }
var ABCD = ['A', 'B', 'C', 'D'];
function para(meningar, par){ return { typ: 'paraihop', meningar: meningar, alt: ABCD, par: par.map(function(x){ return { fraga: x[0], ratt: x[1] }; }) }; }
function g(rubrik, rader, nod){ return { rubrik: rubrik, logg: nod, rader: rader }; }
function m(rubrik, rader){ return g(rubrik, rader, MULT); }
function d(rubrik, rader){ return g(rubrik, rader, DIV); }

/* ═════════════ MOMENT 1 MULTIPLIKATION MED 10, 100 OCH 1000 ═════════════ */
var MULTBLAD = {
  '1A': [
    m(R.berakna, [ enk('10 · 5', 50), enk('10 · 6,75', 67.5), enk('100 · 4,5', 450), enk('100 · 7,75', 775) ]),
    m(R.berakna, [ enk('4,05 · 1000', 4050), enk('5,75 · 10', 57.5), enk('1000 · 45,123', 45123) ]),
    m(R.saknas, [ luc('__ · 4,5 = 45', 10), luc('23,5 · __ = 2350', 100), luc('543 = __ · 54,3', 10), luc('1023 = 100 · __', 10.23) ]),
    m('', [ abc('Talet 2,74 multipliceras med 100. Vad är siffran 7 värd i svaret?',
                ['A) 7 tiondelar', 'B) 7 ental', 'C) 7 tiotal', 'D) 7 hundratal'], 'C'),
            enk('1000 · 3', 3000), luc('0,8 · __ = 80', 100) ])
  ],
  '1B': [
    m(R.berakna, [ enk('10 · 8', 80), enk('10 · 3,25', 32.5), enk('100 · 2,7', 270), enk('100 · 9,15', 915) ]),
    m(R.berakna, [ enk('6,08 · 1000', 6080), enk('7,35 · 10', 73.5), enk('1000 · 62,417', 62417) ]),
    m(R.saknas, [ luc('__ · 6,2 = 62', 10), luc('31,7 · __ = 3170', 100), luc('876 = __ · 87,6', 10), luc('2048 = 100 · __', 20.48) ]),
    m('', [ abc('Talet 0,375 multipliceras med 100. Vad är siffran 7 värd i svaret?',
                ['A) 7 tiondelar', 'B) 7 ental', 'C) 7 tiotal', 'D) 7 hundratal'], 'B'),
            enk('1000 · 6', 6000), luc('0,9 · __ = 900', 1000) ])
  ],
  '2A': [
    m(R.tiotal, [ kedja('30 · 400', '3 · 4 · 1000', 12000), kedja('60 · 700', '6 · 7 · 1000', 42000),
                  kedja('500 · 8000', '5 · 8 · 100 000', 4000000), kedja('90 · 50', '9 · 5 · 100', 4500) ]),
    m(R.mult01, [ enk('45 · 0,1', 4.5), enk('0,1 · 7,2', 0.72), enk('360 · 0,01', 3.6), enk('0,01 · 58', 0.58) ]),
    m(R.multNeg, [ enk('−3,8 · 10', -38), enk('100 · (−0,45)', -45), enk('−2,075 · 1000', -2075) ]),
    m('', [ luc('__ · 0,1 = 9', 90), luc('40 · __ = 2800', 70),
            sf('Att multiplicera med 0,1 ger samma svar som att dividera med 10.', 'Sant') ])
  ],
  '2B': [
    m(R.tiotal, [ kedja('40 · 300', '4 · 3 · 1000', 12000), kedja('70 · 200', '7 · 2 · 1000', 14000),
                  kedja('600 · 9000', '6 · 9 · 100 000', 5400000), kedja('80 · 20', '8 · 2 · 100', 1600) ]),
    m(R.mult01, [ enk('83 · 0,1', 8.3), enk('0,1 · 6,4', 0.64), enk('270 · 0,01', 2.7), enk('0,01 · 91', 0.91) ]),
    m(R.multNeg, [ enk('−5,6 · 10', -56), enk('100 · (−0,62)', -62), enk('−4,038 · 1000', -4038) ]),
    m('', [ luc('__ · 0,01 = 3', 300), luc('300 · __ = 24 000', 80),
            sf('Att multiplicera med 0,01 ger samma svar som att dividera med 10.', 'Falskt') ])
  ],
  '3A': [
    m('', [ prob('Elin cyklar 4,7 km till skolan varje dag. Hur långt cyklar hon på 10 dagar?', 47, 'km') ]),
    m('', [ prob('Ett räknehäfte kostar 12,50 kr. Skolan köper 100 häften. Vad kostar de?', 1250, 'kr') ]),
    m('', [ prob('Ett häfte är 2,4 mm tjockt. Hur hög blir en stapel med 1000 häften? Svara i mm.', 2400, 'mm') ]),
    m('', [ prob('En bil drar 0,65 liter bensin per mil. Hur mycket drar den på 100 mil?', 65, 'liter') ]),
    m('', [ prob('En jacka kostar 900 kr. På rean dras en tiondel av priset av. Hur många kronor dras av?', 90, 'kr') ]),
    m('', [ prob('En skola har 30 klasser. Varje klass får 400 kr till en utflykt. Hur mycket pengar är det sammanlagt?', 12000, 'kr') ])
  ],
  '3B': [
    m('', [ prob('Omar går 2,35 km till träningen varje gång. Hur långt går han på 10 gånger?', 23.5, 'km') ]),
    m('', [ prob('En penna kostar 8,90 kr. Hur mycket kostar 100 pennor?', 890, 'kr') ]),
    m('', [ prob('En spelplatta är 1,8 mm tjock. Hur hög blir en stapel med 1000 plattor? Svara i mm.', 1800, 'mm') ]),
    m('', [ prob('En moped drar 0,28 liter bensin per mil. Hur mycket drar den på 100 mil?', 28, 'liter') ]),
    m('', [ prob('En tv kostar 6 500 kr. På rean dras en tiondel av priset av. Hur många kronor dras av?', 650, 'kr') ]),
    m('', [ prob('En arena har 60 sektioner med 700 platser i varje. Hur många platser finns det?', 42000, 'platser') ])
  ],
  '4A': [
    m('', [ abc('Stella räknar 5,3 · 10 = 5,30. Vilket är rätt?',
                ['A) Stella har rätt', 'B) 5,3 · 10 = 53', 'C) 5,3 · 10 = 530', 'D) 5,3 · 10 = 50,3'], 'B') ]),
    m(R.tecken, [ tecken('3,4 · 100 ___ 34 · 10', '='), tecken('0,1 · 80 ___ 0,01 · 900', '<'), tecken('70 · 300 ___ 2 000 · 10', '>') ]),
    m('', [ txt('Ett tal multipliceras med 10 och sedan med 100. Svaret blir 3 700. Vilket var talet?', 3.7) ]),
    m('', [ txt('Amir multiplicerade ett tal med 0,1 och fick 8,6. Vilket var talet?', 86) ]),
    m(R.saknas2, [ luc('10 · __ · 100 = 4 500', 4.5) ]),
    m('', [ prob('En bok väger 0,35 kg. En kartong rymmer 10 böcker. Hur mycket väger 100 kartonger med böcker?', 350, 'kg') ])
  ],
  '4B': [
    m('', [ abc('Leo räknar 0,47 · 100 = 0,4700. Vilket är rätt?',
                ['A) 0,47 · 100 = 4,7', 'B) 0,47 · 100 = 470', 'C) Leo har rätt', 'D) 0,47 · 100 = 47'], 'D') ]),
    m(R.tecken, [ tecken('5,8 · 1000 ___ 580 · 10', '='), tecken('0,01 · 700 ___ 0,1 · 60', '>'), tecken('40 · 500 ___ 3 000 · 10', '<') ]),
    m('', [ txt('Ett tal multipliceras med 100 och sedan med 10. Svaret blir 5 900. Vilket var talet?', 5.9) ]),
    m('', [ txt('Saga multiplicerade ett tal med 0,01 och fick 0,45. Vilket var talet?', 45) ]),
    m(R.saknas2, [ luc('100 · __ · 10 = 7 200', 7.2) ]),
    m('', [ prob('En burk väger 0,48 kg. En back rymmer 10 burkar. Hur mycket väger 100 backar med burkar?', 480, 'kg') ])
  ]
};

/* ═════════════ MOMENT 2 DIVISION MED 10, 100 OCH 1000 ═════════════ */
var DIVBLAD = {
  '1A': [
    d(R.berakna, [ enk('40 / 10', 4), enk('45 / 10', 4.5), enk('750 / 100', 7.5), enk('83 / 100', 0.83) ]),
    d(R.berakna, [ enk('0,5 / 10', 0.05), enk('5,5 / 100', 0.055), enk('703,8 / 1000', 0.7038), enk('67 / 1000', 0.067) ]),
    d(R.saknas, [ luc('450 / __ = 45', 10), luc('550 / __ = 55', 10), luc('25 / __ = 0,25', 100), luc('250 / __ = 2,5', 100) ]),
    d('', [ abc('Talet 76 divideras med 100. Vad är siffran 7 värd i svaret?',
                ['A) 7 hundradelar', 'B) 7 tiondelar', 'C) 7 ental', 'D) 7 tiotal'], 'B'),
            enk('3000 / 1000', 3), luc('__ / 10 = 0,9', 9) ])
  ],
  '1B': [
    d(R.berakna, [ enk('60 / 10', 6), enk('37 / 10', 3.7), enk('920 / 100', 9.2), enk('64 / 100', 0.64) ]),
    d(R.berakna, [ enk('0,8 / 10', 0.08), enk('3,9 / 100', 0.039), enk('512,6 / 1000', 0.5126), enk('29 / 1000', 0.029) ]),
    d(R.saknas, [ luc('380 / __ = 38', 10), luc('670 / __ = 67', 10), luc('19 / __ = 0,19', 100), luc('840 / __ = 8,4', 100) ]),
    d('', [ abc('Talet 4700 divideras med 1000. Vad är siffran 7 värd i svaret?',
                ['A) 7 tiondelar', 'B) 7 hundradelar', 'C) 7 ental', 'D) 7 tiotal'], 'A'),
            enk('8000 / 100', 80), luc('__ / 100 = 0,3', 30) ])
  ],
  '2A': [
    d(R.forkorta, [ kedja('6000 / 30', '600 / 3', 200), kedja('800 / 40', '80 / 4', 20),
                    kedja('4500 / 500', '45 / 5', 9), kedja('60 000 / 400', '600 / 4', 150) ]),
    d(R.div01, [ kedja('5 / 0,1', '50 / 1', 50), kedja('3,2 / 0,1', '32 / 1', 32),
                 kedja('7 / 0,01', '700 / 1', 700), kedja('0,48 / 0,01', '48 / 1', 48) ]),
    d(R.divNeg, [ enk('−36 / 10', -3.6), enk('−4,5 / 100', -0.045), enk('−820 / 1000', -0.82) ]),
    d('', [ luc('__ / 0,1 = 50', 5), luc('70 / __ = 700', 0.1),
            sf('Att dividera med 0,1 ger samma svar som att multiplicera med 10.', 'Sant') ])
  ],
  '2B': [
    d(R.forkorta, [ kedja('2400 / 60', '240 / 6', 40), kedja('600 / 20', '60 / 2', 30),
                    kedja('3500 / 700', '35 / 7', 5), kedja('80 000 / 200', '800 / 2', 400) ]),
    d(R.div01, [ kedja('9 / 0,1', '90 / 1', 90), kedja('6,5 / 0,1', '65 / 1', 65),
                 kedja('4 / 0,01', '400 / 1', 400), kedja('0,83 / 0,01', '83 / 1', 83) ]),
    d(R.divNeg, [ enk('−58 / 10', -5.8), enk('−7,2 / 100', -0.072), enk('−640 / 1000', -0.64) ]),
    d('', [ luc('__ / 0,1 = 80', 8), luc('40 / __ = 4 000', 0.01),
            sf('Att dividera med 0,01 ger samma svar som att multiplicera med 10.', 'Falskt') ])
  ],
  '3A': [
    d('', [ prob('Ett tiopack glassar kostar 129 kr. Vad kostar en glass?', 12.9, 'kr') ]),
    d('', [ prob('1000 pennor kostar 2 350 kr. Vad kostar en penna?', 2.35, 'kr') ]),
    d('', [ prob('En bräda är 2,4 m lång. Den sågas i bitar som är 0,1 m långa. Hur många bitar blir det?', 24, 'bitar') ]),
    d('', [ prob('En moped körde 100 mil och drog 23 liter bensin. Hur mycket drog den per mil?', 0.23, 'liter') ]),
    d('', [ prob('Tio vänner delar lika på 4 750 kr. Hur mycket får var och en?', 475, 'kr') ]),
    d('', [ prob('En fabrik packar 6 000 ägg i kartonger med 30 ägg i varje. Hur många kartonger blir det?', 200, 'kartonger') ])
  ],
  '3B': [
    d('', [ prob('Ett tiopack batterier kostar 79 kr. Vad kostar ett batteri?', 7.9, 'kr') ]),
    d('', [ prob('1000 suddgummin kostar 1 870 kr. Vad kostar ett suddgummi?', 1.87, 'kr') ]),
    d('', [ prob('Ett rep är 3,6 m långt. Det klipps i bitar som är 0,1 m långa. Hur många bitar blir det?', 36, 'bitar') ]),
    d('', [ prob('En bil körde 100 mil och drog 58 liter bensin. Hur mycket drog den per mil?', 0.58, 'liter') ]),
    d('', [ prob('Hundra elever delar lika på 3 900 kr. Hur mycket får var och en?', 39, 'kr') ]),
    d('', [ prob('Ett lager har 8 000 skruvar i påsar med 40 skruvar i varje. Hur många påsar blir det?', 200, 'påsar') ])
  ],
  '4A': [
    d(R.berakna, [ brak('2,7 · 10', '1000', 0.027), brak('0,607 · 100', '10', 6.07),
                   brakLucka('706 · __', '100 000', 'taljare', '0,0706', 10), brakLucka('78 · 100', '__', 'namnare', '7,8', 1000) ]),
    d('', [ abc('Lukas ska räkna ut en tiondel av 50. Han skriver 50 / 0,1 = 500. Vilket är rätt?',
                ['A) Lukas har rätt', 'B) 50 / 0,1 = 5', 'C) 50 · 0,1 = 5', 'D) 50 / 0,1 = 0,5'], 'C') ]),
    d(R.ordna, [ ordnaKvoter([['30', '10'], ['30', '0,1'], ['30', '100'], ['30', '0,01']]) ]),
    d('', [ txt('Ebba dividerade ett tal med 100 och fick 0,64. Vilket var talet?', 64) ]),
    d('', [ txt('Kim skulle dividera ett tal med 10 men multiplicerade med 10 i stället. Hur många gånger för stort blev svaret?', 100) ]),
    d(R.para, [ para(['A) 4 / 0,01', 'B) 4 / 10', 'C) 4 · 0,01', 'D) 4 · 10'],
                     [['1) 4 · 0,1', 'B'], ['2) 4 / 0,1', 'D'], ['3) 4 / 100', 'C'], ['4) 4 · 100', 'A']]) ]),
    d('', [ prob('Ett paket med 100 servetter kostar 45 kr. Vad kostar 10 servetter?', 4.5, 'kr') ])
  ],
  '4B': [
    d(R.berakna, [ brak('3,9 · 10', '1000', 0.039), brak('0,508 · 100', '10', 5.08),
                   brakLucka('804 · __', '100 000', 'taljare', '0,0804', 10), brakLucka('65 · 100', '__', 'namnare', '6,5', 1000) ]),
    d('', [ abc('Mia ska räkna ut en hundradel av 300. Hon skriver 300 / 0,01 = 30 000. Vilket är rätt?',
                ['A) Mia har rätt', 'B) 300 / 0,01 = 3', 'C) 300 · 0,01 = 30', 'D) 300 · 0,01 = 3'], 'D') ]),
    d(R.ordna, [ ordnaKvoter([['70', '1000'], ['70', '0,1'], ['70', '10'], ['70', '0,01']]) ]),
    d('', [ txt('Noah dividerade ett tal med 1000 och fick 0,0352. Vilket var talet?', 35.2) ]),
    d('', [ txt('Alva skulle dividera ett tal med 100 men multiplicerade med 100 i stället. Hur många gånger för stort blev svaret?', 10000) ]),
    d(R.para, [ para(['A) 7 · 0,01', 'B) 7 · 100', 'C) 7 / 10', 'D) 7 · 10'],
                     [['1) 7 / 0,01', 'B'], ['2) 7 · 0,1', 'C'], ['3) 7 / 0,1', 'D'], ['4) 7 / 100', 'A']]) ]),
    d('', [ prob('En ask med 1000 gem kostar 62 kr. Vad kostar 100 gem?', 6.2, 'kr') ])
  ]
};

/* ═════════════ TESTEN (doc/innehall/k1-d5-metodtraning.md) ═════════════ */
var TEST = {
  'mult-test1': function(){ return { titel: NAMN.mult + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    m(R.berakna, [ enk('7,2 · 1000', 7200), enk('10 · 6,38', 63.8), enk('0,25 · 100', 25) ]),
    m(R.saknas2, [ luc('__ · 3,4 = 340', 100), luc('8,1 · __ = 8100', 1000) ]),
    m(R.tMellan, [ kedja('20 · 700', '2 · 7 · 1000', 14000) ]),
    m(R.berakna, [ enk('0,1 · 38', 3.8), enk('560 · 0,01', 5.6) ]),
    m(R.berakna, [ enk('−1,7 · 100', -170) ]),
    m('', [ abc('Noa räknar 2,6 · 100 = 2,600. Vilket är rätt?',
                ['A) 2,6 · 100 = 26', 'B) Noa har rätt', 'C) 2,6 · 100 = 2,06', 'D) 2,6 · 100 = 260'], 'D') ]),
    m('', [ prob('En flaska rymmer 0,33 liter. Hur många liter rymmer 100 flaskor?', 33, 'liter') ]),
    m('', [ txt('Ett tal multipliceras med 0,1 och sedan med 100. Svaret blir 52. Vilket var talet?', 5.2) ])
  ] }; },
  'div-test1': function(){ return { titel: NAMN.div + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    d(R.berakna, [ enk('450 / 10', 45), enk('6,7 / 100', 0.067), enk('1200 / 1000', 1.2) ]),
    d(R.saknas2, [ luc('56 / __ = 0,56', 100), luc('250 / __ = 25', 10) ]),
    d(R.tForkorta, [ kedja('7200 / 80', '720 / 8', 90) ]),
    d(R.tForlang, [ kedja('2,4 / 0,1', '24 / 1', 24), kedja('0,7 / 0,01', '70 / 1', 70) ]),
    d(R.berakna, [ enk('−5,3 / 10', -0.53) ]),
    d('', [ sf('8 / 0,1 = 0,8', 'Falskt') ]),
    d('', [ prob('Ett hundrapack muttrar kostar 89 kr. Vad kostar en mutter?', 0.89, 'kr') ]),
    d('', [ txt('Ett tal divideras med 10 och sedan med 100. Svaret blir 0,047. Vilket var talet?', 47) ])
  ] }; }
};
var TESTER = [ { id: 'mult-test1', moment: 'mult' }, { id: 'div-test1', moment: 'div' } ].map(function(t){
  return { id: t.id, titel: NAMN[t.moment] + ', ' + TESTNAMN.test, moment: t.moment };
});

/* ── MOMENTET: Blad 1–4 i A och B. Varje grupp har ett löv. ── */
function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg) throw new Error('blad-k1-d5-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har inget löv');
    });
  });
  var antal = Object.keys(B).length / 2, nr = [];
  for(var k = 1; k <= antal; k++) nr.push(k);
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d5', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: nr.map(function(n){ return { nr: n, titel: '' }; }) },
    blad: function(bid){
      var dd = B[String(bid || '').toUpperCase()]; if(!dd) return null;
      return { titel: titel, stegvis: false, grupper: JSON.parse(JSON.stringify(dd)) };
    },
    idn: function(){ return Object.keys(B); }
  };
}
W.BLAD_K1_D5_MULT = moment('mult', NAMN.mult, MULTBLAD);
W.BLAD_K1_D5_DIV  = moment('div',  NAMN.div,  DIVBLAD);
W.BLAD_K1_D5_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
