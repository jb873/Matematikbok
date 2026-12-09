/* blad-k1-d6-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 6 Multiplikation med stora och små tal (åk 7):
   Moment 1 Stora tal, Moment 2 Små tal och Moment 3 Stora och små tal, Blad 1–4 i A och B, och Test 1 för alla tre
   momenten (Joachim 2026-12-09).
   KÄLLA: doc/innehall/k1-d6-multiplikation.md (bladen) och doc/innehall/k1-d6-metodtraning.md (testen), båda
   kontrollräknade av ramverkschatten 2026-12-09. Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] och
   lövtaggen ‹…› står bara i källan. Varje uppgift loggar på momentets löv (mult-rakna:stora, :sma, :storasma).
   BESLUTEN i källans avsnitt 4 (godkända 2026-12-09, punkt 1–8): tre moment, ett per löv; nytt mellanled i Stora och
   små tal ("7000 · 0,3 = 7 · 1000 · 3 · 0,1 = 2100"), rättat på värde; Stora tals grupp 2 på Stora och små tal Blad 1;
   raderna av d5:s typ står kvar i A; problemuppgifterna fördelade som källan säger; bladet Decimaltal större än 1 är
   Små tal Blad 2 ordagrant, med sina rubriker (flyttat hit ur blad-k1-d6.js); "Du vet att" står också på Blad 4.
   SVARSFORMATEN är bladkärnans (blad-karna-b.js): ruta (enkel), lucka (också två luckor i samma mening), flerval och
   sant/falskt (valruta), teckenrutan, ordna med klick (produkterna som vanliga tal, ordnade på värde), mellanled på
   värde (prioKedja), stegradens kombinationsrad (Blad 2 och testet) och lästal med uträkning, svar och enhet (problem).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och 4 vid 80 % rätta svar på bladet före (nyckeln
   k1d6_naddNiva<n>_<moment>). Metodträningen: blad-k1-d6-metod.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var STORA = 'mult-rakna:stora', SMA = 'mult-rakna:sma', STORASMA = 'mult-rakna:storasma';

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  stora:    { titel: 'Stora tal' }.titel,
  sma:      { titel: 'Små tal' }.titel,
  storasma: { titel: 'Stora och små tal' }.titel
};
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  berakna:   { rubrik: 'Beräkna' }.rubrik,
  nollor:    { rubrik: 'Räkna utan nollorna och lägg till dem sedan. Skriv mellanledet.' }.rubrik,
  saknasB:   { rubrik: 'Beräkna – vilket tal saknas?' }.rubrik,
  saknas:    { rubrik: 'Vilket tal saknas?' }.rubrik,
  byt:       { rubrik: 'Byt ordning på faktorerna så att det blir lätt att räkna' }.rubrik,
  duVet1A:   { rubrik: 'Du vet att 24 · 35 = 840. Beräkna.' }.rubrik,
  duVet1B:   { rubrik: 'Du vet att 18 · 45 = 810. Beräkna.' }.rubrik,
  duVet2A:   { rubrik: 'Du vet att 36 · 7 = 252. Beräkna.' }.rubrik,
  duVet2B:   { rubrik: 'Du vet att 43 · 6 = 258. Beräkna.' }.rubrik,
  decimaler: { rubrik: 'Räkna utan decimaltecken. Räkna sedan decimalerna i faktorerna.' }.rubrik,
  tecken:    { rubrik: 'Skriv <, > eller =' }.rubrik,
  ordna:     { rubrik: 'Ordna produkterna efter storlek. Börja med den minsta.' }.rubrik,
  mellanled: { rubrik: 'Beräkna med mellanled' }.rubrik,
  decTiotal: { rubrik: 'Decimaltal gånger tiotal, hundratal och tusental. Skriv mellanledet.' }.rubrik,
  dela:      { rubrik: 'Dela upp talet som är större än 1 i ental och tiondelar. Multiplicera varje del och lägg ihop.' }.rubrik
};

/* ── BYGGSTENAR (bladkärnans radtyper, som blad-k1-d5-moment.js) ── */
function enk(text, svar){ return { typ: 'enkel', vansterText: text + ' =', svar: svar }; }
// Lucka: en eller flera i samma mening ("Svaret har __ decimaler. 0,04 · 6 = __"); tabbtecknet är talföljdens mellanrum.
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(s) }; }
function txt(fraga, svar){ return { typ: 'text', fraga: fraga, svar: svar }; }
function val(fraga, alt, ratt){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [].concat(ratt) }; if(fraga) r.fraga = fraga; return r; }
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
function sf(fraga, ratt){ return val(fraga, SF, ratt); }
function abc(fraga, alt, bokstav){ return val(fraga, alt, alt.filter(function(a){ return a.charAt(0) === bokstav; })); }
function tecken(text, ratt){ return { typ: 'tecken', text: text, alt: ['<', '>', '='], ratt: ratt }; }
// Mellanledet på värde: "300 · 2400 = ▢ = ▢" — ledet är ett exempel på ett rätt led (facit vid fel).
function kedja(uttryck, led, svar){ return { typ: 'prioKedja', vansterText: uttryck, led: led, svar: svar }; }
function prob(fraga, svar, enhet){ return { typ: 'problem', fraga: fraga, svar: svar, enhet: enhet }; }
// Ordna produkterna: varje alternativ är ett vanligt tal (ingen nämnare), ordnat på värdet; minst först.
function ordnaProd(lista){ return { typ: 'ordnaKlick', storstForst: false, alt: lista.map(function(t){ return { t: t }; }) }; }
// Stegradens kombinationsrad "a · b = ▢ + ▢ = ▢" (som bladet Decimaltal större än 1).
function kombo(vanster, da, db){ return { typ: 'stegrad', helheter: [], kombo: { tecken: '+', vanster: vanster, a: da, b: db } }; }
function g(rubrik, rader, nod, extra){ var gr = { rubrik: rubrik, logg: nod, rader: rader }; for(var k in extra) gr[k] = extra[k]; return gr; }
function s1(rubrik, rader){ return g(rubrik, rader, STORA); }
function s2(rubrik, rader, extra){ return g(rubrik, rader, SMA, extra); }
function s3(rubrik, rader){ return g(rubrik, rader, STORASMA); }

/* ═════════════ MOMENT 1 STORA TAL ═════════════ */
var STORABLAD = {
  '1A': [
    s1(R.berakna, [ enk('800 · 6', 4800), enk('23 · 2000', 46000), enk('700 · 800', 560000), enk('220 · 5000', 1100000) ]),
    s1(R.nollor, [ kedja('300 · 2400', '3 · 24 · 10 000', 720000), kedja('50 · 160', '5 · 16 · 100', 8000),
                   kedja('120 · 3000', '12 · 3 · 10 000', 360000), kedja('40 · 1500', '4 · 15 · 1000', 60000) ]),
    s1(R.saknasB, [ luc('200 · __ = 60 000', 300), luc('__ · 5000 = 150 000', 30), luc('4 000 000 = 800 · __', 5000) ]),
    s1('', [ abc('Vilken produkt är lika med 48 000?', ['A) 60 · 800', 'B) 6 · 800', 'C) 600 · 800', 'D) 16 · 300'], 'A'),
             enk('25 · 400', 10000), tecken('45 · 200 ___ 90 · 100', '=') ])
  ],
  '1B': [
    s1(R.berakna, [ enk('900 · 7', 6300), enk('34 · 4000', 136000), enk('600 · 300', 180000), enk('340 · 3000', 1020000) ]),
    s1(R.nollor, [ kedja('200 · 3500', '2 · 35 · 10 000', 700000), kedja('60 · 140', '6 · 14 · 100', 8400),
                   kedja('150 · 4000', '15 · 4 · 10 000', 600000), kedja('70 · 1300', '7 · 13 · 1000', 91000) ]),
    s1(R.saknasB, [ luc('300 · __ = 120 000', 400), luc('__ · 6000 = 240 000', 40), luc('3 000 000 = 600 · __', 5000) ]),
    s1('', [ abc('Vilken produkt är lika med 35 000?', ['A) 7 · 500', 'B) 70 · 500', 'C) 14 · 250', 'D) 70 · 5000'], 'B'),
             enk('75 · 120', 9000), tecken('55 · 20 ___ 11 · 1000', '<') ])
  ],
  '2A': [
    s1(R.byt, [ enk('25 · 37 · 4', 3700), enk('5 · 86 · 20', 8600), enk('50 · 13 · 200', 130000) ]),
    s1(R.duVet1A, [ enk('240 · 35', 8400), enk('24 · 3500', 84000), enk('240 · 350', 84000) ]),
    s1('', [ sf('500 · 400 = 20 000', 'Falskt'), luc('__ · 30 = 4 500', 150) ])
  ],
  '2B': [
    s1(R.byt, [ enk('250 · 29 · 4', 29000), enk('2 · 47 · 500', 47000), enk('8 · 19 · 125', 19000) ]),
    s1(R.duVet1B, [ enk('180 · 45', 8100), enk('18 · 4500', 81000), enk('1800 · 450', 810000) ]),
    s1('', [ sf('250 · 40 = 10 000', 'Sant'), luc('__ · 40 = 5 600', 140) ])
  ],
  '3A': [
    s1('', [ prob('Hur många sekunder är 200 minuter? Svara i sekunder (s).', 12000, 's') ]),
    s1('', [ prob('Per gillar att springa. Han springer med en steglängd på 129 cm. Han springer ett löppass med 8000 steg. Hur långt springer han? Svara i meter (m).', 10320, 'm') ]),
    s1('', [ prob('Ett kafé säljer 240 koppar kaffe per dag. Hur många koppar säljer det på 300 dagar?', 72000, 'koppar') ]),
    s1('', [ prob('En skola köper 150 paket papper. Varje paket har 500 ark. Hur många ark är det?', 75000, 'ark') ])
  ],
  '3B': [
    s1('', [ prob('Hur många sekunder är 300 minuter? Svara i sekunder (s).', 18000, 's') ]),
    s1('', [ prob('Lisa går med en steglängd på 75 cm. Hon går 6000 steg. Hur långt går hon? Svara i meter (m).', 4500, 'm') ]),
    s1('', [ prob('Ett bageri bakar 450 bullar per dag. Hur många bullar bakar det på 200 dagar?', 90000, 'bullar') ]),
    s1('', [ prob('En butik får 120 lådor. I varje låda finns 400 pennor. Hur många pennor är det?', 48000, 'pennor') ])
  ],
  '4A': [
    s1('', [ abc('Ella räknar 250 · 400 = 10 000. Vilket är rätt?',
                 ['A) Ella har rätt', 'B) 250 · 400 = 1 000 000', 'C) 250 · 400 = 100 000', 'D) 250 · 400 = 1000'], 'C') ]),
    s1(R.tecken, [ tecken('400 · 150 ___ 60 · 1000', '='), tecken('25 · 800 ___ 250 · 70', '>'), tecken('120 · 500 ___ 1 200 · 60', '<') ]),
    s1(R.ordna, [ ordnaProd(['300 · 300', '3 · 40 000', '30 · 2000', '3000 · 50']) ]),
    s1('', [ prob('Ett tåg har 12 vagnar med 80 platser i varje. Tåget gör 30 turer per dag, och alla platser är fulla. Hur många resenärer reser med tåget per dag?', 28800, 'resenärer') ]),
    s1('', [ txt('Produkten av två tal är 360 000. Det ena talet är 900. Vilket är det andra talet?', 400) ])
  ],
  '4B': [
    s1('', [ abc('Leo räknar 60 · 3500 = 21 000. Vilket är rätt?',
                 ['A) 60 · 3500 = 2100', 'B) Leo har rätt', 'C) 60 · 3500 = 2 100 000', 'D) 60 · 3500 = 210 000'], 'D') ]),
    s1(R.tecken, [ tecken('700 · 140 ___ 98 · 1000', '='), tecken('35 · 600 ___ 350 · 80', '<'), tecken('180 · 40 ___ 1 800 · 3', '>') ]),
    s1(R.ordna, [ ordnaProd(['400 · 400', '4 · 60 000', '40 · 5000', '4000 · 25']) ]),
    s1('', [ prob('En buss har 60 platser. Den kör 15 turer per dag i 20 dagar, och alla platser är fulla. Hur många resenärer reser med bussen?', 18000, 'resenärer') ]),
    s1('', [ txt('Produkten av två tal är 480 000. Det ena talet är 600. Vilket är det andra talet?', 800) ])
  ]
};

/* ═════════════ MOMENT 2 SMÅ TAL ═════════════ */
/* BLAD 2 = BLADET DECIMALTAL STÖRRE ÄN 1 (Joachim 2026-12-04), variant A och B, ordagrant (flyttat ur blad-k1-d6.js
   2026-12-09, källans avsnitt 4 punkt 6). Källa: doc/innehall/k1-d6-blad-decimaltal-storre-an-1.md, kontrollräknad
   av ramverkschatten 2026-12-04. Hemvist kapitel 1 d6; länkas från procent åk 8 (ak8/k3/d1-grundlaggande).
   MELLANLEDSRADEN "a · b = ▢ + ▢ = ▢" är stegradens kombinationsrad ensam på raden (kombo.vanster, blad-karna-b.js):
   rättas på värde, delprodukterna i valfri ordning och med valfri uppdelning. Facit visar klartextens första
   uppdelning. Sant/falskt och flerval: valrutan. Uppgift 5: valrutan och en fortsättningsrad "Rätt svar: a · b = ▢"
   (rad.forts, ingen egen bokstav). Rubrikerna "Räkna inte …" och "Hitta felet …" står kvar (punkt 6). */
var DECIMAL = (function(){
  var D = {
    sorter1: { rubrik: 'Talsorterna var för sig: ett tal större än 1 gånger ett tal mindre än 1' }.rubrik,
    dela:    { text: 'Dela upp talet som är större än 1 i ental och tiondelar. Multiplicera varje del och lägg ihop.' }.text,
    sorter2: { rubrik: 'Talsorterna var för sig: båda talen är större än 1' }.rubrik,
    sant:    { rubrik: 'Räkna inte. Avgör om påståendet är sant eller falskt.' }.rubrik,
    felet:   { rubrik: 'Hitta felet. Vad har eleven gjort? Skriv sedan det rätta svaret.' }.rubrik
  };
  var FEL = [{ alt: 'A Decimaltecknet står på fel plats.' }.alt, { alt: 'B En delprodukt är fel eller saknas.' }.alt, { alt: 'C Inget är fel.' }.alt];
  var RATT = { etikett: 'Rätt svar:' }.etikett;
  var m = kombo;
  function v1(fraga, alt, ratt){ return { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] }; }
  function fel(fraga, ratt, uttryck, svar){
    return [ { typ: 'valruta', matte: true, fraga: fraga, alt: FEL, ratt: [FEL['ABC'.indexOf(ratt)]] },
             { typ: 'enkel', forts: true, vansterText: RATT + ' ' + uttryck + ' =', svar: svar } ];
  }
  var A = [
    s2(D.sorter1, [ m('2,1 · 0,4', 0.8, 0.04), m('1,3 · 0,6', 0.6, 0.18), m('1,4 · 0,5', 0.5, 0.2),
                    m('3,2 · 0,3', 0.9, 0.06), m('1,6 · 0,7', 0.7, 0.42), m('2,4 · 0,2', 0.4, 0.08) ], { meningar: [D.dela], mellanled: 'kravt' }),
    s2(D.sorter2, [ m('1,5 · 1,3', 1.3, 0.65), m('1,2 · 1,4', 1.4, 0.28), m('2,3 · 1,2', 2.4, 0.36),
                    m('1,6 · 1,1', 1.1, 0.66), m('1,3 · 1,3', 1.3, 0.39), m('1,4 · 1,5', 1.5, 0.6) ], { mellanled: 'kravt' }),
    s2('', [ m('0,9 · 1,7', 0.9, 0.63), m('2,5 · 1,2', 2.4, 0.6), m('1,8 · 0,5', 0.5, 0.4), m('1,2 · 2,2', 2.2, 0.44),
             m('0,6 · 2,6', 1.2, 0.36), m('1,7 · 1,1', 1.1, 0.77), m('4,1 · 0,2', 0.8, 0.02), m('1,9 · 1,2', 1.2, 1.08) ], { mellanled: 'kravt' }),
    s2(D.sant, [ sf('8 · 0,7 är mindre än 8.', 'Sant'), sf('1,3 · 1,1 är mindre än 1,3.', 'Falskt'), sf('0,9 · 0,6 är större än 0,9.', 'Falskt'),
                 sf('1,5 · 0,6 är större än 1.', 'Falskt'), sf('2,4 · 1,0 är lika med 2,4.', 'Sant'), sf('2,5 · 0,4 är lika med 1.', 'Sant'),
                 v1('Vilken produkt är större än 60?', ['A 60 · 0,9', 'B 60 · 1,1', 'C 60 · 1'], 'B 60 · 1,1'),
                 v1('Ett positivt tal multipliceras med 0,8. Vad händer med talet?',
                    ['A Svaret blir större än talet.', 'B Svaret blir mindre än talet.', 'C Svaret blir lika med talet.'], 'B Svaret blir mindre än talet.'),
                 v1('Vilken produkt är mindre än 1?', ['A 1,2 · 0,9', 'B 1,1 · 1,1', 'C 1,4 · 0,7'], 'C 1,4 · 0,7') ]),
    s2(D.felet, [].concat(fel('Ali räknar 1,1 · 1,1 = 12,1.', 'A', '1,1 · 1,1', 1.21), fel('Bea räknar 1,2 · 1,2 = 1,4.', 'B', '1,2 · 1,2', 1.44),
                          fel('Cia räknar 0,8 · 1,5 = 12.', 'A', '0,8 · 1,5', 1.2), fel('Dan räknar 2,3 · 0,5 = 0,15.', 'B', '2,3 · 0,5', 1.15),
                          fel('Eva räknar 1,3 · 1,2 = 1,56.', 'C', '1,3 · 1,2', 1.56)))
  ];
  var B = [
    s2(D.sorter1, [ m('3,1 · 0,4', 1.2, 0.04), m('1,3 · 0,7', 0.7, 0.21), m('2,6 · 0,5', 1, 0.3),
                    m('2,2 · 0,3', 0.6, 0.06), m('1,7 · 0,6', 0.6, 0.42), m('3,4 · 0,2', 0.6, 0.08) ], { meningar: [D.dela], mellanled: 'kravt' }),
    s2(D.sorter2, [ m('1,5 · 1,2', 1.2, 0.6), m('1,3 · 1,4', 1.4, 0.42), m('2,1 · 1,3', 2.6, 0.13),
                    m('1,9 · 1,1', 1.1, 0.99), m('1,4 · 1,4', 1.4, 0.56), m('2,2 · 1,1', 2.2, 0.22) ], { mellanled: 'kravt' }),
    s2('', [ m('0,8 · 1,6', 0.8, 0.48), m('2,5 · 1,4', 2.8, 0.7), m('1,6 · 0,5', 0.5, 0.3), m('1,3 · 2,2', 2.2, 0.66),
             m('0,7 · 2,3', 1.4, 0.21), m('1,8 · 1,1', 1.1, 0.88), m('3,1 · 0,3', 0.9, 0.03), m('1,9 · 1,3', 1.3, 1.17) ], { mellanled: 'kravt' }),
    s2(D.sant, [ sf('6 · 0,8 är mindre än 6.', 'Sant'), sf('1,4 · 1,2 är mindre än 1,4.', 'Falskt'), sf('0,7 · 0,5 är större än 0,7.', 'Falskt'),
                 sf('1,6 · 0,5 är större än 1.', 'Falskt'), sf('3,1 · 1,0 är lika med 3,1.', 'Sant'), sf('0,2 · 5,0 är lika med 1.', 'Sant'),
                 v1('Vilken produkt är större än 40?', ['A 40 · 0,8', 'B 40 · 1', 'C 40 · 1,2'], 'C 40 · 1,2'),
                 v1('Ett positivt tal multipliceras med 1,3. Vad händer med talet?',
                    ['A Svaret blir större än talet.', 'B Svaret blir mindre än talet.', 'C Svaret blir lika med talet.'], 'A Svaret blir större än talet.'),
                 v1('Vilken produkt är mindre än 1?', ['A 1,3 · 0,8', 'B 1,1 · 0,9', 'C 1,2 · 1,1'], 'B 1,1 · 0,9') ]),
    s2(D.felet, [].concat(fel('Ali räknar 1,3 · 1,1 = 14,3.', 'A', '1,3 · 1,1', 1.43), fel('Bea räknar 1,5 · 1,5 = 2,0.', 'B', '1,5 · 1,5', 2.25),
                          fel('Cia räknar 0,6 · 1,5 = 9.', 'A', '0,6 · 1,5', 0.9), fel('Dan räknar 2,1 · 0,5 = 0,05.', 'B', '2,1 · 0,5', 1.05),
                          fel('Eva räknar 1,6 · 1,2 = 1,92.', 'C', '1,6 · 1,2', 1.92)))
  ];
  return { A: A, B: B };
})();

var SMABLAD = {
  '1A': [
    s2(R.berakna, [ enk('0,5 · 12', 6), enk('0,1 · 24', 2.4), enk('0,5 · 36', 18), enk('0,1 · 72', 7.2), enk('0,5 · 17', 8.5) ]),
    s2(R.decimaler, [ luc('0,04 · 6:\t4 · 6 = 24. Svaret har __ decimaler. 0,04 · 6 = __', [2, 0.24]),
                      luc('0,3 · 0,2:\t3 · 2 = 6. Svaret har __ decimaler. 0,3 · 0,2 = __', [2, 0.06]),
                      luc('0,05 · 0,7:\t5 · 7 = 35. Svaret har __ decimaler. 0,05 · 0,7 = __', [3, 0.035]) ]),
    s2(R.berakna, [ enk('0,2 · 0,7', 0.14), enk('0,3 · 0,4', 0.12), enk('0,4 · 0,02', 0.008), enk('6 · 0,007', 0.042) ]),
    s2(R.berakna, [ enk('0,3 · 2 · 0,6', 0.36), enk('7 · 0,4 · 0,2', 0.56), enk('0,3 · 0,5 · 0,4', 0.06) ]),
    s2('', [ abc('Hur många decimaler har produkten 0,6 · 0,07?', ['A) 1', 'B) 2', 'C) 3', 'D) 4'], 'C'), enk('0,02 · 0,9', 0.018) ])
  ],
  '1B': [
    s2(R.berakna, [ enk('0,5 · 14', 7), enk('0,1 · 53', 5.3), enk('0,5 · 28', 14), enk('0,1 · 46', 4.6), enk('0,5 · 19', 9.5) ]),
    s2(R.decimaler, [ luc('0,07 · 3:\t7 · 3 = 21. Svaret har __ decimaler. 0,07 · 3 = __', [2, 0.21]),
                      luc('0,9 · 0,4:\t9 · 4 = 36. Svaret har __ decimaler. 0,9 · 0,4 = __', [2, 0.36]),
                      luc('0,08 · 0,6:\t8 · 6 = 48. Svaret har __ decimaler. 0,08 · 0,6 = __', [3, 0.048]) ]),
    s2(R.berakna, [ enk('0,6 · 0,8', 0.48), enk('0,9 · 0,5', 0.45), enk('0,8 · 0,03', 0.024), enk('9 · 0,005', 0.045) ]),
    s2(R.berakna, [ enk('0,9 · 2 · 0,8', 1.44), enk('5 · 0,7 · 0,8', 2.8), enk('0,7 · 0,9 · 0,8', 0.504) ]),
    s2('', [ abc('Hur många decimaler har produkten 0,3 · 0,003?', ['A) 4', 'B) 3', 'C) 2', 'D) 1'], 'A'), enk('0,03 · 0,3', 0.009) ])
  ],
  '2A': DECIMAL.A,
  '2B': DECIMAL.B,
  '3A': [
    s2('', [ prob('Köttfärs kostar 90 kr per kg. Vad kostar 0,5 kg?', 45, 'kr') ]),
    s2('', [ prob('En bil drar 0,7 liter bensin per mil. Hur mycket drar den på 8 mil?', 5.6, 'liter') ]),
    s2('', [ prob('Lösgodis kostar 80 kr per kg. Mia tar 0,25 kg. Vad kostar det?', 20, 'kr') ]),
    s2('', [ prob('Ett tuggummi väger 0,003 kg. Hur mycket väger 40 tuggummin?', 0.12, 'kg') ])
  ],
  '3B': [
    s2('', [ prob('Ost kostar 120 kr per kg. Vad kostar 0,3 kg?', 36, 'kr') ]),
    s2('', [ prob('En moped drar 0,3 liter bensin per mil. Hur mycket drar den på 9 mil?', 2.7, 'liter') ]),
    s2('', [ prob('Nötter kostar 140 kr per kg. Ali tar 0,15 kg. Vad kostar det?', 21, 'kr') ]),
    s2('', [ prob('Ett frimärke väger 0,006 kg. Hur mycket väger 30 frimärken?', 0.18, 'kg') ])
  ],
  '4A': [
    s2('', [ abc('Moa räknar 0,7 · 0,7 = 4,9. Vilket är rätt?',
                 ['A) Moa har rätt', 'B) 0,7 · 0,7 = 0,49', 'C) 0,7 · 0,7 = 0,049', 'D) 0,7 · 0,7 = 1,4'], 'B') ]),
    s2(R.tecken, [ tecken('0,5 · 9 ___ 9', '<'), tecken('0,4 · 0,2 ___ 0,08', '='), tecken('20 · 0,6 ___ 100 · 0,11', '>') ]),
    s2(R.ordna, [ ordnaProd(['0,4 · 0,3', '0,4 · 3', '0,04 · 0,3', '40 · 0,3']) ]),
    s2(R.saknas, [ luc('0,06 · __ = 0,3', 5), luc('__ · 0,4 = 0,08', 0.2) ]),
    s2(R.duVet2A, [ enk('3,6 · 0,7', 2.52), enk('0,36 · 7', 2.52), enk('0,036 · 0,7', 0.0252) ]),
    s2('', [ prob('Ett glas rymmer 0,2 liter. Leo dricker 3 glas mjölk om dagen. Hur mycket mjölk dricker han på en vecka?', 4.2, 'liter') ])
  ],
  '4B': [
    s2('', [ abc('Noah räknar 0,04 · 0,2 = 0,08. Vilket är rätt?',
                 ['A) 0,04 · 0,2 = 0,8', 'B) Noah har rätt', 'C) 0,04 · 0,2 = 0,008', 'D) 0,04 · 0,2 = 0,0008'], 'C') ]),
    s2(R.tecken, [ tecken('0,9 · 7 ___ 7', '<'), tecken('0,7 · 0,9 ___ 0,63', '='), tecken('60 · 0,07 ___ 100 · 0,04', '>') ]),
    s2(R.ordna, [ ordnaProd(['0,7 · 0,2', '7 · 0,2', '0,07 · 0,2', '70 · 0,2']) ]),
    s2(R.saknas, [ luc('0,07 · __ = 0,35', 5), luc('__ · 0,7 = 0,21', 0.3) ]),
    s2(R.duVet2B, [ enk('4,3 · 0,6', 2.58), enk('0,43 · 6', 2.58), enk('0,043 · 0,6', 0.0258) ]),
    s2('', [ prob('En kopp rymmer 0,15 liter. Sara dricker 2 koppar te om dagen. Hur mycket te dricker hon på en vecka?', 2.1, 'liter') ])
  ]
};

/* ═════════════ MOMENT 3 STORA OCH SMÅ TAL ═════════════ */
var STORASMABLAD = {
  '1A': [
    s3(R.mellanled, [ kedja('60 · 0,3', '6 · 10 · 3 · 0,1', 18), kedja('300 · 0,02', '3 · 100 · 2 · 0,01', 6),
                      kedja('500 · 0,07', '5 · 100 · 7 · 0,01', 35), kedja('7000 · 0,3', '7 · 1000 · 3 · 0,1', 2100) ]),
    s3(R.mellanled, [ kedja('11 000 · 0,07', '11 · 1000 · 7 · 0,01', 770), kedja('9 000 000 · 0,006', '9 · 1 000 000 · 6 · 0,001', 54000),
                      kedja('17 000 · 0,02', '17 · 1000 · 2 · 0,01', 340) ]),
    s3(R.berakna, [ enk('6000 · 900', 5400000), enk('4,5 · 20 000', 90000), enk('3000 · 7,2', 21600) ]),
    s3('', [ abc('Vilket mellanled passar till 2000 · 0,04?',
                 ['A) 2 · 4 · 1000', 'B) 2 · 1000 · 4 · 0,01', 'C) 2 · 4 · 0,01', 'D) 2 · 4 · 100'], 'B'),
             enk('250 · 0,4', 100), luc('200 · __ = 6', 0.03) ])
  ],
  '1B': [
    s3(R.mellanled, [ kedja('40 · 0,7', '4 · 10 · 7 · 0,1', 28), kedja('600 · 0,03', '6 · 100 · 3 · 0,01', 18),
                      kedja('800 · 0,09', '8 · 100 · 9 · 0,01', 72), kedja('5000 · 0,4', '5 · 1000 · 4 · 0,1', 2000) ]),
    s3(R.mellanled, [ kedja('13 000 · 0,04', '13 · 1000 · 4 · 0,01', 520), kedja('8 000 000 · 0,007', '8 · 1 000 000 · 7 · 0,001', 56000),
                      kedja('19 000 · 0,03', '19 · 1000 · 3 · 0,01', 570) ]),
    s3(R.berakna, [ enk('7000 · 800', 5600000), enk('3,5 · 40 000', 140000), enk('2000 · 8,4', 16800) ]),
    s3('', [ abc('Vilket mellanled passar till 3000 · 0,05?',
                 ['A) 3 · 5 · 1000', 'B) 3 · 5 · 0,01', 'C) 3 · 1000 · 5 · 0,01', 'D) 3 · 5 · 100'], 'C'),
             enk('450 · 0,2', 90), luc('400 · __ = 12', 0.03) ])
  ],
  '2A': [
    s3(R.decTiotal, [ kedja('40 · 0,35', '4 · 10 · 35 · 0,01', 14), kedja('1,5 · 4000', '15 · 0,1 · 4 · 1000', 6000),
                      kedja('200 · 0,45', '2 · 100 · 45 · 0,01', 90), kedja('0,12 · 5000', '12 · 0,01 · 5 · 1000', 600) ]),
    s3(R.byt, [ enk('0,25 · 37 · 400', 3700), enk('0,5 · 64 · 20', 640) ]),
    s3('', [ sf('4000 · 0,03 = 1200', 'Falskt'), luc('__ · 0,05 = 30', 600) ])
  ],
  '2B': [
    s3(R.decTiotal, [ kedja('60 · 0,15', '6 · 10 · 15 · 0,01', 9), kedja('2,5 · 8000', '25 · 0,1 · 8 · 1000', 20000),
                      kedja('300 · 0,24', '3 · 100 · 24 · 0,01', 72), kedja('0,16 · 3000', '16 · 0,01 · 3 · 1000', 480) ]),
    s3(R.byt, [ enk('0,2 · 83 · 500', 8300), enk('0,4 · 58 · 25', 580) ]),
    s3('', [ sf('5000 · 0,02 = 100', 'Sant'), luc('__ · 0,04 = 20', 500) ])
  ],
  '3A': [
    s3('', [ prob('Ett rockband har gjort en hit. Deras låt har spelats 800 miljoner gånger. Bandet tjänar 0,06 kr per gång som låten spelats. Hur mycket pengar tjänar bandet på låten? Svara i kronor (kr).', 48000000, 'kr') ]),
    s3('', [ prob('Ett kilo potatis kostar 15,95 kr. På en skola gör man av med 30 kg potatis under en vecka. Hur mycket betalar man för potatisen under 10 veckor? Svara i kronor (kr).', 4785, 'kr') ]),
    s3('', [ prob('Att trycka ett frimärke kostar 0,85 kr. Posten trycker 20 000 frimärken. Vad kostar det?', 17000, 'kr') ]),
    s3('', [ prob('En sedel väger 0,9 g. Hur mycket väger 5 000 sedlar? Svara i gram (g).', 4500, 'g') ]),
    s3('', [ prob('En lampa drar 0,06 kWh i timmen. Den lyser 3 000 timmar per år. Hur mycket el drar den på ett år?', 180, 'kWh') ])
  ],
  '3B': [
    s3('', [ prob('En artist har en låt som har spelats 300 miljoner gånger. Artisten tjänar 0,04 kr per gång som låten spelats. Hur mycket pengar tjänar artisten på låten? Svara i kronor (kr).', 12000000, 'kr') ]),
    s3('', [ prob('Ett kilo morötter kostar 12,45 kr. På en skola gör man av med 20 kg morötter under en vecka. Hur mycket betalar man för morötterna under 10 veckor? Svara i kronor (kr).', 2490, 'kr') ]),
    s3('', [ prob('En skruv kostar 0,35 kr. En fabrik köper 40 000 skruvar. Vad kostar de?', 14000, 'kr') ]),
    s3('', [ prob('Ett papper väger 4,5 g. Hur mycket väger 2 000 papper? Svara i gram (g).', 9000, 'g') ]),
    s3('', [ prob('En laddare drar 0,08 kWh i timmen. Den står på 7 000 timmar per år. Hur mycket el drar den på ett år?', 560, 'kWh') ])
  ],
  '4A': [
    s3('', [ abc('Stina skriver 0,04 · 7000 = 4 · 7000 = 28 000. Vilket är rätt?',
                 ['A) Stina har rätt', 'B) 0,04 · 7000 = 280', 'C) 0,04 · 7000 = 2800', 'D) 0,04 · 7000 = 28'], 'B') ]),
    s3(R.tecken, [ tecken('30 · 0,4 ___ 200 · 0,05', '>'), tecken('0,02 · 3000 ___ 600 · 0,1', '='), tecken('0,5 · 400 ___ 4000 · 0,06', '<') ]),
    s3(R.ordna, [ ordnaProd(['0,3 · 2000', '30 · 0,02', '3000 · 0,002', '300 · 0,2']) ]),
    s3('', [ txt('Produkten av två tal är 36. Det ena talet är 0,04. Vilket är det andra talet?', 900) ]),
    s3('', [ prob('Att tillverka en tvål kostar 0,75 kr. En fabrik gör 4 000 tvålar om dagen i 20 dagar. Vad kostar tillverkningen?', 60000, 'kr') ])
  ],
  '4B': [
    s3('', [ abc('Omar skriver 0,05 · 8000 = 5 · 8000 = 40 000. Vilket är rätt?',
                 ['A) 0,05 · 8000 = 4000', 'B) Omar har rätt', 'C) 0,05 · 8000 = 40', 'D) 0,05 · 8000 = 400'], 'D') ]),
    s3(R.tecken, [ tecken('70 · 0,3 ___ 300 · 0,08', '<'), tecken('0,04 · 2000 ___ 800 · 0,1', '='), tecken('0,9 · 700 ___ 7000 · 0,07', '>') ]),
    s3(R.ordna, [ ordnaProd(['0,4 · 5000', '40 · 0,05', '4000 · 0,005', '400 · 0,5']) ]),
    s3('', [ txt('Produkten av två tal är 42. Det ena talet är 0,06. Vilket är det andra talet?', 700) ]),
    s3('', [ prob('Att tillverka en penna kostar 0,45 kr. En fabrik gör 2 000 pennor om dagen i 30 dagar. Vad kostar tillverkningen?', 27000, 'kr') ])
  ]
};

/* ═════════════ TESTEN (doc/innehall/k1-d6-metodtraning.md) ═════════════ */
var TEST = {
  'stora-test1': function(){ return { titel: NAMN.stora + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    s1(R.berakna, [ enk('600 · 7', 4200), enk('31 · 2000', 62000), enk('900 · 400', 360000) ]),
    s1(R.nollor, [ kedja('30 · 2200', '3 · 22 · 1000', 66000) ]),
    s1(R.saknas, [ luc('500 · __ = 150 000', 300) ]),
    s1(R.berakna, [ enk('25 · 19 · 4', 1900) ]),
    s1('', [ sf('600 · 500 = 30 000', 'Falskt') ]),
    s1('', [ abc('Vilken produkt är lika med 120 000?', ['A) 30 · 400', 'B) 40 · 300', 'C) 300 · 400', 'D) 3 · 4000'], 'C') ]),
    s1('', [ prob('En flygplats har 250 avgångar per dag. Hur många avgångar blir det på 300 dagar?', 75000, 'avgångar') ])
  ] }; },
  'sma-test1': function(){ return { titel: NAMN.sma + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    s2(R.berakna, [ enk('0,5 · 18', 9), enk('0,3 · 0,3', 0.09), enk('0,6 · 0,04', 0.024) ]),
    s2(R.decimaler, [ luc('0,09 · 4:\t9 · 4 = 36. Svaret har __ decimaler. 0,09 · 4 = __', [2, 0.36]) ]),
    s2(R.berakna, [ enk('0,2 · 5 · 0,3', 0.3) ]),
    s2(R.dela, [ kombo('1,2 · 0,6', 0.6, 0.12) ], { mellanled: 'kravt' }),
    s2('', [ abc('Ida räknar 0,3 · 0,04 = 0,12. Vilket är rätt?',
                 ['A) 0,3 · 0,04 = 1,2', 'B) 0,3 · 0,04 = 0,0012', 'C) Ida har rätt', 'D) 0,3 · 0,04 = 0,012'], 'D') ]),
    s2(R.tecken, [ tecken('0,7 · 5 ___ 5', '<') ]),
    s2('', [ prob('Ost kostar 160 kr per kg. Vad kostar 0,4 kg?', 64, 'kr') ])
  ] }; },
  'storasma-test1': function(){ return { titel: NAMN.storasma + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    s3(R.mellanled, [ kedja('80 · 0,6', '8 · 10 · 6 · 0,1', 48), kedja('400 · 0,03', '4 · 100 · 3 · 0,01', 12),
                      kedja('6000 · 0,07', '6 · 1000 · 7 · 0,01', 420) ]),
    s3(R.mellanled, [ kedja('200 · 0,35', '2 · 100 · 35 · 0,01', 70) ]),
    s3(R.saknas, [ luc('__ · 0,03 = 90', 3000) ]),
    s3('', [ sf('3000 · 0,04 = 1200', 'Falskt') ]),
    s3(R.tecken, [ tecken('0,06 · 500 ___ 300 · 0,1', '=') ]),
    s3('', [ abc('Vilket mellanled passar till 5000 · 0,06?',
                 ['A) 5 · 6 · 100', 'B) 5 · 6 · 1000', 'C) 5 · 1000 · 6 · 0,01', 'D) 5 · 6 · 0,01'], 'C') ]),
    s3('', [ prob('En tiokrona väger 6,6 g. Hur mycket väger 3 000 tiokronor? Svara i gram (g).', 19800, 'g') ])
  ] }; }
};
var TESTER = [ { id: 'stora-test1', moment: 'stora' }, { id: 'sma-test1', moment: 'sma' }, { id: 'storasma-test1', moment: 'storasma' } ].map(function(t){
  return { id: t.id, titel: NAMN[t.moment] + ', ' + TESTNAMN.test, moment: t.moment };
});

/* ── MOMENTET: Blad 1–4 i A och B. Varje grupp har ett löv. ── */
function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg) throw new Error('blad-k1-d6-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har inget löv');
    });
  });
  var antal = Object.keys(B).length / 2, nr = [];
  for(var k = 1; k <= antal; k++) nr.push(k);
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d6', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: nr.map(function(n){ return { nr: n, titel: '' }; }) },
    blad: function(bid){
      var dd = B[String(bid || '').toUpperCase()]; if(!dd) return null;
      return { titel: titel, stegvis: false, grupper: JSON.parse(JSON.stringify(dd)) };
    },
    idn: function(){ return Object.keys(B); }
  };
}
W.BLAD_K1_D6_STORA    = moment('stora',    NAMN.stora,    STORABLAD);
W.BLAD_K1_D6_SMA      = moment('sma',      NAMN.sma,      SMABLAD);
W.BLAD_K1_D6_STORASMA = moment('storasma', NAMN.storasma, STORASMABLAD);
W.BLAD_K1_D6_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
