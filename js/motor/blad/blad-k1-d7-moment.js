/* blad-k1-d7-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 7 Division med stora och små tal (åk 7):
   Moment 1 Stora tal, Moment 2 Små tal och Moment 3 Stora och små tal, Blad 1–4 i A och B, och Test 1 för alla tre
   momenten (Joachim 2026-12-10).
   KÄLLA: doc/innehall/k1-d7-division.md (bladen) och doc/innehall/k1-d7-metodtraning.md (testen), båda
   kontrollräknade av ramverkschatten 2026-12-10. Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] och
   lövtaggen ‹…› står bara i källan. Varje uppgift loggar på momentets löv (div-rakna:stora, :sma, :storasma).
   BESLUTEN i källans avsnitt 4 (godkända 2026-12-10, punkt 1–12): tre moment, ett per löv; förlängningsbladets nivåer
   är blad (nivå 1 och 2 Små tal Blad 2, nivå 3 Blad 4), utan lås och utan nyckeln k1d7_naddNiva3_smaforl; Stora tals
   grupp 3 och Små tals 1,5 / 50 på Stora och små tal Blad 1 (punkt 6); raderna av d5:s typ står kvar i A; de två
   multiplikationslästalen är strukna; "Vilket tal saknas?" ersätter "Hur mycket är x?" (också i Små tal, Test 1);
   3,9 ersätter 3,90.
   SVARSFORMATEN är bladkärnans (blad-karna-b.js): ruta (enkel), lucka (också två luckor i samma mening), text med
   ruta, flerval och sant/falskt (valruta), teckenrutan, ordna med klick (kvoterna som vanliga tal, ordnade på värde;
   x-uttrycken staplade som på förlängningsbladet), mellanled på värde (prioKedja), förlängningsraden (brakForl, med
   produktled; rättas på värde, punkt 4), staplat bråk och staplat bråk med lucka (brak, brakLucka), lästal (problem)
   och lästal med timmar och minuter (problemTid). Ordna med klick loggar inte (kärnan), som förlängningsbladet i dag.
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och 4 vid 80 % rätta svar på bladet före (nyckeln
   k1d7_naddNiva<n>_<moment>). Metodträningen: blad-k1-d7-metod.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var STORA = 'div-rakna:stora', SMA = 'div-rakna:sma', STORASMA = 'div-rakna:storasma';

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  stora:    { titel: 'Stora tal' }.titel,
  sma:      { titel: 'Små tal' }.titel,
  storasma: { titel: 'Stora och små tal' }.titel
};
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  berakna:   { rubrik: 'Beräkna' }.rubrik,
  forkorta:  { rubrik: 'Förkorta bort nollorna. Skriv mellanledet.' }.rubrik,
  saknas:    { rubrik: 'Vilket tal saknas?' }.rubrik,
  duVet1A:   { rubrik: 'Du vet att 84 / 12 = 7. Beräkna.' }.rubrik,
  duVet1B:   { rubrik: 'Du vet att 96 / 16 = 6. Beräkna.' }.rubrik,
  duVet3A:   { rubrik: 'Du vet att 72 / 8 = 9. Beräkna.' }.rubrik,
  duVet3B:   { rubrik: 'Du vet att 63 / 7 = 9. Beräkna.' }.rubrik,
  ordna:     { rubrik: 'Ordna kvoterna efter storlek. Börja med den minsta.' }.rubrik,
  utanDec:   { rubrik: 'Räkna utan decimaltecken. Svaret får lika många decimaler som täljaren.' }.rubrik,
  forlang:   { rubrik: 'Beräkna med förlängning' }.rubrik,
  ordnaX:    { rubrik: 'Talet x är större än 1. Ordna uttrycken i storleksordning, börja med det största.' }.rubrik,
  tecken:    { rubrik: 'Skriv <, > eller =' }.rubrik,
  forlHeltal:{ rubrik: 'Förläng så att nämnaren blir ett heltal. Skriv mellanleden.' }.rubrik,
  forkEntaL: { rubrik: 'Förkorta så att nämnaren blir ett ental. Skriv mellanledet.' }.rubrik
};

/* ── BYGGSTENAR (bladkärnans radtyper, som blad-k1-d6-moment.js) ── */
function enk(text, svar){ return { typ: 'enkel', vansterText: text + ' =', svar: svar }; }
// Lucka: en eller flera i samma mening ("Svaret har __ decimaler. 0,84 / 4 = __"); tabbtecknet är talföljdens mellanrum.
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(s) }; }
function txt(fraga, svar){ return { typ: 'text', fraga: fraga, svar: svar }; }
function val(fraga, alt, ratt){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [].concat(ratt) }; if(fraga) r.fraga = fraga; return r; }
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
function sf(fraga, ratt){ return val(fraga, SF, ratt); }
function abc(fraga, alt, bokstav){ return val(fraga, alt, alt.filter(function(a){ return a.charAt(0) === bokstav; })); }
function tecken(text, ratt){ return { typ: 'tecken', text: text, alt: ['<', '>', '='], ratt: ratt }; }
// Mellanledet på värde: "48 000 / 120 = ▢ = ▢" — ledet är ett exempel på ett rätt led (facit vid fel).
function kedja(uttryck, led, svar){ return { typ: 'prioKedja', vansterText: uttryck, led: led, svar: svar }; }
function prob(fraga, svar, enhet){ return { typ: 'problem', fraga: fraga, svar: svar, enhet: enhet }; }
function probTid(fraga, h, min){ return { typ: 'problemTid', fraga: fraga, timmar: h, minuter: min }; }
// Ordna kvoterna: varje alternativ är en kvot som vanligt tal ("24 000 / 80"), ordnad på värdet; minst först.
function ordnaKvot(lista){ return { typ: 'ordnaKlick', storstForst: false, alt: lista.map(function(t){ return { t: t }; }) }; }
// Ordna x-uttrycken (förlängningsbladets nivå 3, ordagrant): x över nämnaren, staplat; störst först.
function ordnaX(namnare){ return { typ: 'ordnaKlick', storstForst: true, alt: namnare.map(function(n){ return { t: 'x', n: n }; }) }; }
// Förlängningsraden: bråket, förlängningen (▢ / ▢), det förlängda bråket, svaret. Faktorn i datan är källans facit
// (den minsta tiopotens som ger ett heltal i nämnaren); kärnan godtar varje faktor som ger ett heltal (punkt 4).
function forl(t, n, faktor, svar){ return { typ: 'brakForl', taljare: t, namnare: n, faktor: faktor, svar: svar }; }
// Med produktled: produkten i täljaren eller nämnaren räknas ut först (förlängningsbladets nivå 3).
function forlP(t, n, faktor, svar){ var r = forl(t, n, faktor, svar); r.prod = true; return r; }
function brak(t, n, svar){ return { typ: 'brak', taljare: t, namnare: n, svar: svar }; }
// Staplat bråk med lucka i täljaren ("__ / 0,1 = 19") eller i nämnaren ("10 / __ = 50").
function lucT(n, hoger, svar){ return { typ: 'brakLucka', luckaPos: 'taljare', taljare: '__', namnare: n, hoger: hoger, svar: svar }; }
function lucN(t, hoger, svar){ return { typ: 'brakLucka', luckaPos: 'namnare', taljare: t, namnare: '__', hoger: hoger, svar: svar }; }
function g(rubrik, rader, nod, extra){ var gr = { rubrik: rubrik, logg: nod, rader: rader }; for(var k in extra) gr[k] = extra[k]; return gr; }
function s1(rubrik, rader){ return g(rubrik, rader, STORA); }
function s2(rubrik, rader, extra){ return g(rubrik, rader, SMA, extra); }
function s3(rubrik, rader, extra){ return g(rubrik, rader, STORASMA, extra); }
var KRAVT = { mellanled: 'kravt' };

/* ═════════════ MOMENT 1 STORA TAL ═════════════ */
var STORABLAD = {
  '1A': [
    s1(R.berakna, [ enk('90 000 / 300', 300), enk('600 000 / 200', 3000), enk('120 000 000 / 40 000', 3000) ]),
    s1(R.forkorta, [ kedja('48 000 / 120', '4800 / 12', 400), kedja('7200 / 240', '720 / 24', 30),
                     kedja('84 000 / 2100', '840 / 21', 40), kedja('15 000 / 250', '1500 / 25', 60) ]),
    s1(R.berakna, [ enk('750 000 / 300', 2500), enk('72 000 / 900', 80), enk('33 000 000 / 11 000', 3000), enk('1 208 000 / 200', 6040) ]),
    s1('', [ abc('Vilken kvot är lika med 40?', ['A) 3600 / 90', 'B) 360 / 90', 'C) 36 000 / 90', 'D) 3600 / 9'], 'A'),
             luc('__ / 60 = 400', 24000), sf('5600 / 80 = 7', 'Falskt') ])
  ],
  '1B': [
    s1(R.berakna, [ enk('80 000 / 400', 200), enk('800 000 / 500', 1600), enk('160 000 000 / 80 000', 2000) ]),
    s1(R.forkorta, [ kedja('36 000 / 180', '3600 / 18', 200), kedja('9600 / 320', '960 / 32', 30),
                     kedja('65 000 / 1300', '650 / 13', 50), kedja('22 000 / 550', '2200 / 55', 40) ]),
    s1(R.berakna, [ enk('840 000 / 400', 2100), enk('56 000 / 700', 80), enk('26 000 000 / 13 000', 2000), enk('1 506 000 / 500', 3012) ]),
    s1('', [ abc('Vilken kvot är lika med 30?', ['A) 2100 / 7', 'B) 210 / 70', 'C) 21 000 / 7', 'D) 2100 / 70'], 'D'),
             luc('__ / 70 = 300', 21000), sf('3500 / 50 = 70', 'Sant') ])
  ],
  '2A': [
    s1(R.duVet1A, [ enk('840 / 12', 70), enk('8400 / 120', 70), enk('84 000 / 12', 7000), enk('840 / 120', 7) ]),
    s1(R.saknas, [ luc('36 000 / __ = 120', 300), luc('__ / 250 = 40', 10000) ]),
    s1('', [ tecken('4800 / 30 ___ 480 / 3', '='), tecken('8000 / 40 ___ 8000 / 400', '>'), enk('25 000 / 125', 200) ])
  ],
  '2B': [
    s1(R.duVet1B, [ enk('960 / 16', 60), enk('9600 / 160', 60), enk('96 000 / 16', 6000), enk('960 / 160', 6) ]),
    s1(R.saknas, [ luc('56 000 / __ = 140', 400), luc('__ / 150 = 60', 9000) ]),
    s1('', [ tecken('9000 / 60 ___ 900 / 6', '='), tecken('5000 / 250 ___ 50 000 / 250', '<'), enk('45 000 / 150', 300) ])
  ],
  '3A': [
    s1('', [ probTid('Hur lång tid tar det att fylla en pool på 35 000 liter om den fylls med 100 liter per minut? Svara i timmar och minuter.', 5, 50) ]),
    s1('', [ prob('Ett kort på gymmet kostar 570 kronor i månaden. Under två månader tränar du 30 gånger. Vad blir kostnaden per träningspass? Svara i kronor (kr).', 38, 'kr') ]),
    s1('', [ prob('En skola betalar 18 000 kr för 120 ordböcker. Vad kostar en ordbok?', 150, 'kr') ]),
    s1('', [ prob('En vinst på 96 000 kr delas lika mellan 160 personer. Hur mycket får var och en?', 600, 'kr') ]),
    s1('', [ prob('En löparbana är 400 m. Hur många varv är 12 000 m?', 30, 'varv') ])
  ],
  '3B': [
    s1('', [ probTid('Hur lång tid tar det att fylla en damm på 27 000 liter om den fylls med 100 liter per minut? Svara i timmar och minuter.', 4, 30) ]),
    s1('', [ prob('Ett kort till simhallen kostar 480 kronor i månaden. Under tre månader simmar du 40 gånger. Vad blir kostnaden per simtur? Svara i kronor (kr).', 36, 'kr') ]),
    s1('', [ prob('En klubb betalar 24 500 kr för 350 tröjor. Vad kostar en tröja?', 70, 'kr') ]),
    s1('', [ prob('En vinst på 81 000 kr delas lika mellan 270 personer. Hur mycket får var och en?', 300, 'kr') ]),
    s1('', [ prob('En simbassäng är 25 m lång. Hur många längder är 1 500 m?', 60, 'längder') ])
  ],
  '4A': [
    s1('', [ abc('Felix räknar 4800 / 60 = 8. Vilket är rätt?',
                 ['A) Felix har rätt', 'B) 4800 / 60 = 800', 'C) 4800 / 60 = 80', 'D) 4800 / 60 = 0,8'], 'C') ]),
    s1(R.ordna, [ ordnaKvot(['24 000 / 80', '2400 / 80', '24 000 / 8', '240 / 80']) ]),
    s1('', [ sf('Om täljaren och nämnaren delas med samma tal ändras inte kvoten.', 'Sant') ]),
    s1('', [ txt('Kvoten av två tal är 40. Nämnaren är 350. Vilken är täljaren?', 14000) ]),
    s1('', [ prob('En skola har 1 200 elever. Varje elev får 3 böcker. Böckerna packas i lådor med 40 böcker i varje. Hur många lådor behövs?', 90, 'lådor') ])
  ],
  '4B': [
    s1('', [ abc('Elsa räknar 36 000 / 900 = 400. Vilket är rätt?',
                 ['A) 36 000 / 900 = 40', 'B) Elsa har rätt', 'C) 36 000 / 900 = 4', 'D) 36 000 / 900 = 4000'], 'A') ]),
    s1(R.ordna, [ ordnaKvot(['35 000 / 70', '3500 / 70', '35 000 / 7', '350 / 70']) ]),
    s1('', [ sf('Om man stryker en nolla bara i täljaren ändras inte kvoten.', 'Falskt') ]),
    s1('', [ txt('Kvoten av två tal är 60. Nämnaren är 250. Vilken är täljaren?', 15000) ]),
    s1('', [ prob('En festival har 2 400 besökare. Varje besökare får 2 armband. Armbanden säljs i påsar med 150 i varje. Hur många påsar behövs?', 32, 'påsar') ])
  ]
};

/* ═════════════ MOMENT 2 SMÅ TAL ═════════════ */
/* BLAD 2 och uppgift 1 och 3 på Blad 4 = förlängningsbladets nivå 1–3, ordagrant i A (punkt 3); rubriken
   "Vilket tal saknas?" i stället för "Hur mycket är x?" (punkt 9) och 3,9 i stället för 3,90 (punkt 10). */
var SMABLAD = {
  '1A': [
    s2(R.utanDec, [ luc('0,84 / 4:\t84 / 4 = 21. Svaret har __ decimaler. 0,84 / 4 = __', [2, 0.21]),
                    luc('0,36 / 6:\t36 / 6 = 6. Svaret har __ decimaler. 0,36 / 6 = __', [2, 0.06]),
                    luc('2,8 / 7:\t28 / 7 = 4. Svaret har __ decimaler. 2,8 / 7 = __', [1, 0.4]) ]),
    s2(R.berakna, [ enk('12 / 0,1', 120), enk('7 / 0,5', 14), enk('19,76 / 0,1', 197.6), enk('34 / 0,5', 68), enk('43 / 0,01', 4300) ]),
    s2(R.berakna, [ enk('6 / 0,2', 30), enk('4 / 0,25', 16), enk('9 / 0,2', 45), enk('7 / 0,25', 28), enk('3 / 0,02', 150) ]),
    s2(R.berakna, [ enk('7 / 0,2', 35), enk('7,6 / 0,1', 76), enk('0,6 / 0,1', 6), enk('0,08 / 0,001', 80) ]),
    s2('', [ abc('Vilken kvot är lika med 8?', ['A) 0,4 / 0,5', 'B) 4 / 0,5', 'C) 40 / 0,5', 'D) 4 / 5'], 'B'),
             enk('1,2 / 4', 0.3) ])
  ],
  '1B': [
    s2(R.utanDec, [ luc('0,96 / 3:\t96 / 3 = 32. Svaret har __ decimaler. 0,96 / 3 = __', [2, 0.32]),
                    luc('0,45 / 5:\t45 / 5 = 9. Svaret har __ decimaler. 0,45 / 5 = __', [2, 0.09]),
                    luc('4,9 / 7:\t49 / 7 = 7. Svaret har __ decimaler. 4,9 / 7 = __', [1, 0.7]) ]),
    s2(R.berakna, [ enk('15 / 0,1', 150), enk('9 / 0,5', 18), enk('28,45 / 0,1', 284.5), enk('26 / 0,5', 52), enk('57 / 0,01', 5700) ]),
    s2(R.berakna, [ enk('13 / 0,4', 32.5), enk('6 / 0,75', 8), enk('11 / 0,4', 27.5), enk('9 / 0,75', 12), enk('7 / 0,04', 175) ]),
    s2(R.berakna, [ enk('9 / 0,4', 22.5), enk('8,3 / 0,1', 83), enk('0,9 / 0,1', 9), enk('0,05 / 0,001', 50) ]),
    s2('', [ abc('Vilken kvot är lika med 30?', ['A) 0,9 / 0,3', 'B) 9 / 0,3', 'C) 90 / 0,3', 'D) 9 / 3'], 'B'),
             enk('3,5 / 7', 0.5) ])
  ],
  '2A': [
    s2(R.forlang, [ forl('55,2', '0,3', 10, 184), forl('328', '0,4', 10, 820), forl('44,1', '0,03', 100, 1470), forl('52,4', '0,04', 100, 1310) ], KRAVT),
    s2(R.forlang, [ forl('8,75', '0,7', 10, 12.5), forl('2,268', '0,09', 100, 25.2), forl('72,6', '0,06', 100, 1210), forl('5,04', '0,08', 100, 63) ], KRAVT),
    s2(R.forlang, [ forl('20', '0,8', 10, 25), forl('24,56', '0,4', 10, 61.4), forl('3,15', '0,003', 1000, 1050), forl('0,63', '0,7', 10, 0.9) ], KRAVT),
    s2(R.forlang, [ forl('3,9', '0,13', 100, 30), forl('0,64', '0,016', 1000, 40), forl('480', '0,12', 100, 4000), forl('90', '0,15', 100, 600) ], KRAVT),
    s2(R.saknas, [ lucT('0,1', '19', 1.9), lucT('0,5', '2', 1), lucN('10', '50', 0.2), lucT('0,3', '16', 4.8) ])
  ],
  '2B': [
    s2(R.forlang, [ forl('73,8', '0,6', 10, 123), forl('245', '0,5', 10, 490), forl('25,2', '0,07', 100, 360), forl('61,6', '0,08', 100, 770) ], KRAVT),
    s2(R.forlang, [ forl('9,45', '0,3', 10, 31.5), forl('3,276', '0,07', 100, 46.8), forl('84,6', '0,02', 100, 4230), forl('5,22', '0,03', 100, 174) ], KRAVT),
    s2(R.forlang, [ forl('30', '0,6', 10, 50), forl('18,48', '0,3', 10, 61.6), forl('4,25', '0,005', 1000, 850), forl('0,72', '0,9', 10, 0.8) ], KRAVT),
    s2(R.forlang, [ forl('4,8', '0,16', 100, 30), forl('0,72', '0,018', 1000, 40), forl('560', '0,14', 100, 4000), forl('75', '0,25', 100, 300) ], KRAVT),
    s2(R.saknas, [ lucT('0,1', '27', 2.7), lucT('0,2', '6', 1.2), lucN('12', '60', 0.2), lucT('0,4', '15', 6) ])
  ],
  '3A': [
    s2('', [ prob('Algot har plockat 9 liter lingon. Han vill lägga bären i påsar som rymmer 0,5 liter. Hur många påsar behöver Algot? Svara i antal påsar.', 18, 'påsar') ]),
    s2('', [ prob('Josefine ska hälla upp 18 liter saft i flaskor som rymmer 0,3 liter. Hur många flaskor behöver hon? Svara i antal flaskor.', 60, 'flaskor') ]),
    s2('', [ prob('4 liter mjölk kostar 51,60 kr. Vad kostar en liter?', 12.9, 'kr') ]),
    s2('', [ prob('En ståltråd är 7,2 m lång. Den klipps i bitar som är 0,8 m långa. Hur många bitar blir det?', 9, 'bitar') ]),
    s2('', [ prob('En flaska rymmer 1,5 liter saft. Hur många glas på 0,25 liter kan man hälla upp?', 6, 'glas') ])
  ],
  '3B': [
    s2('', [ prob('Sara har plockat 6 liter blåbär. Hon vill lägga bären i burkar som rymmer 0,4 liter. Hur många burkar behöver Sara? Svara i antal burkar.', 15, 'burkar') ]),
    s2('', [ prob('Omar ska hälla upp 14 liter juice i glas som rymmer 0,2 liter. Hur många glas behöver han? Svara i antal glas.', 70, 'glas') ]),
    s2('', [ prob('6 meter tyg kostar 88,20 kr. Vad kostar en meter?', 14.7, 'kr') ]),
    s2('', [ prob('Ett rep är 8,4 m långt. Det klipps i bitar som är 0,6 m långa. Hur många bitar blir det?', 14, 'bitar') ]),
    s2('', [ prob('En kanna rymmer 2,4 liter. Hur många glas på 0,3 liter kan man hälla upp?', 8, 'glas') ])
  ],
  '4A': [
    s2(R.forlang, [ forlP('900 · 0,4', '0,03', 100, 12000), forlP('0,04 · 0,4', '0,02', 100, 0.8),
                    forlP('0,1 · 6,3', '0,3 · 0,3', 100, 7), forlP('0,0001', '0,5 · 0,05', 1000, 0.004) ], KRAVT),
    s2(R.berakna, [ brak('0,8 · 0,4', '0,2', 1.6), brak('0,8 · 0,3', '0,1', 2.4) ]),
    s2(R.ordnaX, [ ordnaX(['0,5', '10', '0,25', '0,02']) ]),
    s2('', [ abc('Adam räknar 1,8 / 0,06 = 3. Vilket är rätt?',
                 ['A) 1,8 / 0,06 = 0,3', 'B) 1,8 / 0,06 = 30', 'C) Adam har rätt', 'D) 1,8 / 0,06 = 300'], 'B') ]),
    s2(R.tecken, [ tecken('12 / 0,5 ___ 12', '>'), tecken('3,6 / 0,9 ___ 0,36 / 0,09', '='), tecken('8 / 4 ___ 8 / 0,4', '<') ]),
    s2('', [ prob('En påse ris väger 2 kg. En portion är 0,08 kg. Hur många portioner räcker 3 påsar till?', 75, 'portioner') ])
  ],
  '4B': [
    s2(R.forlang, [ forlP('700 · 0,6', '0,07', 100, 6000), forlP('0,06 · 0,9', '0,09', 100, 0.6),
                    forlP('0,2 · 5,4', '0,6 · 0,6', 100, 3), forlP('0,0003', '0,6 · 0,025', 1000, 0.02) ], KRAVT),
    s2(R.berakna, [ brak('0,6 · 0,7', '0,5', 0.84), brak('0,9 · 0,6', '0,1', 5.4) ]),
    s2(R.ordnaX, [ ordnaX(['0,4', '5', '0,04', '0,8']) ]),
    s2('', [ abc('Theo räknar 2,8 / 0,07 = 400. Vilket är rätt?',
                 ['A) Theo har rätt', 'B) 2,8 / 0,07 = 4', 'C) 2,8 / 0,07 = 40', 'D) 2,8 / 0,07 = 0,4'], 'C') ]),
    s2(R.tecken, [ tecken('2,8 / 0,7 ___ 0,28 / 0,07', '='), tecken('16 / 0,8 ___ 16', '>'), tecken('6 / 3 ___ 6 / 0,3', '<') ]),
    s2('', [ prob('En säck mjöl väger 5 kg. En limpa behöver 0,4 kg mjöl. Hur många limpor räcker 2 säckar till?', 25, 'limpor') ])
  ]
};

/* ═════════════ MOMENT 3 STORA OCH SMÅ TAL ═════════════ */
/* Blad 1 uppgift 2 a) och 3 i A: Små tals 1,5 / 50 (nu med mellanled) och Stora tals grupp 3, ordagrant (punkt 6).
   Blad 2 uppgift 2: mellanledet på värde, eleven väljer själv att förkorta eller förlänga (punkt 5). */
var STORASMABLAD = {
  '1A': [
    s3(R.forlHeltal, [ forl('600', '0,03', 100, 20000), forl('4500', '0,9', 10, 5000), forl('1200', '0,04', 100, 30000), forl('360', '0,12', 100, 3000) ], KRAVT),
    s3(R.forkEntaL, [ kedja('1,5 / 50', '0,15 / 5', 0.03), kedja('2,4 / 60', '0,24 / 6', 0.04),
                      kedja('4,5 / 500', '0,045 / 5', 0.009), kedja('0,36 / 300', '0,0036 / 3', 0.0012) ]),
    s3(R.berakna, [ brak('0,5 · 8', '0,25', 16), brak('300 · 100', '0,5', 60000), brak('90 000 · 0,05', '45', 100), brak('30 · 1000', '20', 1500) ]),
    s3('', [ abc('Vilket mellanled passar till 900 / 0,03?', ['A) 9000 / 3', 'B) 90 000 / 3', 'C) 900 / 3', 'D) 90 / 3'], 'B'),
             enk('2000 / 0,4', 5000), luc('__ / 0,04 = 500', 20) ])
  ],
  '1B': [
    s3(R.forlHeltal, [ forl('800', '0,02', 100, 40000), forl('5600', '0,7', 10, 8000), forl('2700', '0,09', 100, 30000), forl('480', '0,16', 100, 3000) ], KRAVT),
    s3(R.forkEntaL, [ kedja('2,1 / 70', '0,21 / 7', 0.03), kedja('3,6 / 400', '0,036 / 4', 0.009),
                      kedja('5,6 / 80', '0,56 / 8', 0.07), kedja('0,48 / 200', '0,0048 / 2', 0.0024) ]),
    s3(R.berakna, [ brak('0,4 · 9', '0,12', 30), brak('200 · 100', '0,4', 50000), brak('80 000 · 0,03', '40', 60), brak('40 · 1000', '25', 1600) ]),
    s3('', [ abc('Vilket mellanled passar till 700 / 0,02?', ['A) 7000 / 2', 'B) 70 000 / 2', 'C) 700 / 2', 'D) 70 / 2'], 'B'),
             enk('3000 / 0,6', 5000), luc('__ / 0,05 = 600', 30) ])
  ],
  '2A': [
    s3(R.duVet3A, [ enk('7200 / 0,8', 9000), enk('0,72 / 80', 0.009), enk('720 / 0,08', 9000), enk('7,2 / 800', 0.009) ]),
    s3('', [ kedja('65 000 / 0,5', '650 000 / 5', 130000), kedja('3,2 / 400', '0,032 / 4', 0.008), kedja('840 / 0,7', '8400 / 7', 1200) ]),
    s3('', [ sf('600 / 0,2 = 120', 'Falskt') ])
  ],
  '2B': [
    s3(R.duVet3B, [ enk('6300 / 0,7', 9000), enk('0,63 / 70', 0.009), enk('630 / 0,07', 9000), enk('6,3 / 700', 0.009) ]),
    s3('', [ kedja('45 000 / 0,9', '450 000 / 9', 50000), kedja('2,8 / 700', '0,028 / 7', 0.004), kedja('960 / 0,8', '9600 / 8', 1200) ]),
    s3('', [ sf('800 / 0,4 = 2000', 'Sant') ])
  ],
  '3A': [
    s3('', [ prob('Ett frimärke väger 0,04 g. Hur många frimärken väger tillsammans 200 g?', 5000, 'frimärken') ]),
    s3('', [ prob('En enkrona är 1,8 mm tjock. Hur många enkronor ligger i en stapel som är 900 mm hög?', 500, 'enkronor') ]),
    s3('', [ prob('Ett staket är 1 500 m långt. Det byggs av sektioner som är 2,5 m långa. Hur många sektioner behövs?', 600, 'sektioner') ]),
    s3('', [ prob('En euro kostar 11,5 kr. Hur många euro får man för 4 600 kr?', 400, 'euro') ]),
    s3('', [ prob('Ett band tjänar 0,05 kr varje gång deras låt spelas. Bandet har tjänat 400 000 kr på låten. Hur många gånger har den spelats?', 8000000, 'gånger') ])
  ],
  '3B': [
    s3('', [ prob('Ett blomblad väger 0,02 g. Hur många blomblad väger tillsammans 150 g?', 7500, 'blomblad') ]),
    s3('', [ prob('En tiokrona är 2,5 mm tjock. Hur många tiokronor ligger i en stapel som är 600 mm hög?', 240, 'tiokronor') ]),
    s3('', [ prob('En mur är 900 m lång. Den byggs av block som är 1,2 m långa. Hur många block behövs?', 750, 'block') ]),
    s3('', [ prob('En dollar kostar 10,4 kr. Hur många dollar får man för 5 200 kr?', 500, 'dollar') ]),
    s3('', [ prob('En artist tjänar 0,03 kr varje gång hennes låt spelas. Hon har tjänat 600 000 kr på låten. Hur många gånger har den spelats?', 20000000, 'gånger') ])
  ],
  '4A': [
    s3('', [ abc('Nora räknar 300 / 0,06 = 18. Vilket är rätt?',
                 ['A) 300 / 0,06 = 50', 'B) Nora har rätt', 'C) 300 / 0,06 = 5000', 'D) 300 / 0,06 = 500'], 'C') ]),
    s3(R.tecken, [ tecken('400 / 0,8 ___ 4000 / 8', '='), tecken('60 / 0,3 ___ 6000 / 300', '>'), tecken('2,4 / 600 ___ 0,24 / 6', '<') ]),
    s3(R.ordna, [ ordnaKvot(['600 / 0,2', '600 / 20', '6 / 200', '60 / 0,002']) ]),
    s3('', [ txt('Ett tal dividerades med 0,04 och svaret blev 2 500. Vilket var talet?', 100) ]),
    s3('', [ prob('En tusenlapp väger 0,8 g. En väska med tusenlappar väger 2 400 g. Väskan väger 400 g när den är tom. Hur många tusenlappar ligger i väskan?', 2500, 'tusenlappar') ])
  ],
  '4B': [
    s3('', [ abc('Vide räknar 700 / 0,04 = 28. Vilket är rätt?',
                 ['A) 700 / 0,04 = 17 500', 'B) 700 / 0,04 = 1750', 'C) Vide har rätt', 'D) 700 / 0,04 = 175'], 'A') ]),
    s3(R.tecken, [ tecken('900 / 0,9 ___ 9000 / 9', '='), tecken('3,6 / 900 ___ 0,36 / 9', '<'), tecken('80 / 0,2 ___ 8000 / 200', '>') ]),
    s3(R.ordna, [ ordnaKvot(['800 / 0,4', '800 / 40', '8 / 400', '80 / 0,004']) ]),
    s3('', [ txt('Ett tal dividerades med 0,05 och svaret blev 1 800. Vilket var talet?', 90) ]),
    s3('', [ prob('Ett mynt väger 2,5 g. En påse med mynt väger 1 600 g. Påsen väger 100 g när den är tom. Hur många mynt ligger i påsen?', 600, 'mynt') ])
  ]
};

/* ═════════════ TESTEN (doc/innehall/k1-d7-metodtraning.md) ═════════════ */
var TEST = {
  'stora-test1': function(){ return { titel: NAMN.stora + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    s1(R.berakna, [ enk('700 000 / 350', 2000), enk('64 000 / 1600', 40) ]),
    s1(R.forkorta, [ kedja('18 000 / 360', '1800 / 36', 50) ]),
    s1(R.saknas, [ luc('__ / 90 = 700', 63000) ]),
    s1('', [ sf('7200 / 60 = 12', 'Falskt') ]),
    s1('', [ abc('Vilken kvot är lika med 50?', ['A) 4500 / 9', 'B) 450 / 90', 'C) 45 000 / 90', 'D) 4500 / 90'], 'D') ]),
    s1(R.tecken, [ tecken('8400 / 70 ___ 840 / 7', '=') ]),
    s1('', [ prob('120 elever delar lika på 54 000 kr. Hur mycket får var och en?', 450, 'kr') ])
  ] }; },
  'sma-test1': function(){ return { titel: NAMN.sma + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    s2(R.utanDec, [ luc('0,72 / 9:\t72 / 9 = 8. Svaret har __ decimaler. 0,72 / 9 = __', [2, 0.08]) ]),
    s2(R.berakna, [ enk('8 / 0,5', 16), enk('21 / 0,25', 84), enk('5 / 0,02', 250) ]),
    s2(R.forlang, [ forl('6,3', '0,09', 100, 70) ], KRAVT),
    s2(R.saknas, [ lucT('0,4', '20', 8) ]),
    s2('', [ abc('Mia räknar 3,6 / 0,4 = 0,9. Vilket är rätt?',
                 ['A) 3,6 / 0,4 = 90', 'B) Mia har rätt', 'C) 3,6 / 0,4 = 9', 'D) 3,6 / 0,4 = 0,09'], 'C') ]),
    s2(R.tecken, [ tecken('5 / 0,5 ___ 10', '=') ]),
    s2('', [ prob('Hur många glas på 0,2 liter kan man fylla med 3 liter saft?', 15, 'glas') ])
  ] }; },
  'storasma-test1': function(){ return { titel: NAMN.storasma + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    s3(R.forlHeltal, [ forl('1200', '0,06', 100, 20000) ], KRAVT),
    s3(R.forkEntaL, [ kedja('2,7 / 900', '0,027 / 9', 0.003) ]),
    s3(R.berakna, [ brak('0,5 · 600', '0,03', 10000) ]),
    s3(R.saknas, [ luc('__ / 0,2 = 4500', 900) ]),
    s3('', [ sf('400 / 0,05 = 800', 'Falskt') ]),
    s3('', [ abc('Vilket mellanled passar till 600 / 0,04?', ['A) 6000 / 4', 'B) 60 000 / 4', 'C) 600 / 4', 'D) 60 / 4'], 'B') ]),
    s3('', [ prob('Ett gem väger 0,4 g. Hur många gem väger tillsammans 1 000 g?', 2500, 'gem') ])
  ] }; }
};
var TESTER = [ { id: 'stora-test1', moment: 'stora' }, { id: 'sma-test1', moment: 'sma' }, { id: 'storasma-test1', moment: 'storasma' } ].map(function(t){
  return { id: t.id, titel: NAMN[t.moment] + ', ' + TESTNAMN.test, moment: t.moment };
});

/* ── MOMENTET: Blad 1–4 i A och B. Varje grupp har ett löv. ── */
function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg) throw new Error('blad-k1-d7-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har inget löv');
    });
  });
  var antal = Object.keys(B).length / 2, nr = [];
  for(var k = 1; k <= antal; k++) nr.push(k);
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d7', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: nr.map(function(n){ return { nr: n, titel: '' }; }) },
    blad: function(bid){
      var dd = B[String(bid || '').toUpperCase()]; if(!dd) return null;
      return { titel: titel, stegvis: false, grupper: JSON.parse(JSON.stringify(dd)) };
    },
    idn: function(){ return Object.keys(B); }
  };
}
W.BLAD_K1_D7_STORA    = moment('stora',    NAMN.stora,    STORABLAD);
W.BLAD_K1_D7_SMA      = moment('sma',      NAMN.sma,      SMABLAD);
W.BLAD_K1_D7_STORASMA = moment('storasma', NAMN.storasma, STORASMABLAD);
W.BLAD_K1_D7_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
