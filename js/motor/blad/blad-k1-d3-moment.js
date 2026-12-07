/* blad-k1-d3-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 3 Negativa tal (åk 7): Moment 1 Negativa tal med Blad 1–5
   och Moment 2 Multiplikation och division med negativa tal (märkt F i åk 7) med Blad 1–4, i variant A och B
   (Joachim 2026-12-07, nattens order punkt 4).
   KÄLLA: doc/innehall/k1-d3-negativa-tal.md (v2, taluppfattningschatten 2026-12-07; v1 används inte).
   Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] står bara i källan. Lövtaggarna ‹…› i källan gäller:
   grupp.logg när hela uppgiften har ett löv, rad.logg när deluppgifterna har var sitt (Moment 1 Blad 5 uppgift 5).
   Decimalgruppen (Moment 2 Blad 2 uppgift 4) loggar till neg-rakna:multdiv (källans avsnitt 4 punkt 4). Datan är
   överförd ur källan med skript (moment, blad, uppgift, rad och facit) och granskad rad för rad.
   ÄNDRINGARNA i källans avsnitt 4 (beslutade 2026-12-07): inga titlar och intron; reglerna står som metodrubriker i
   den sorterade starten ("Att subtrahera ett negativt tal är samma sak som att addera", "Multiplikation. Lika tecken
   ger plus. Olika tecken ger minus." …), inte på lästalsbladen eller bladen med ökad svårighet; talföljderna med fast
   mellanrum utan kommatecken; Fördjupning 1 och 2 blir Moment 2 Blad 1 och 2.
   SVARSFORMATEN är bladkärnans: ruta, lucka i meningen, flerval och sant/falskt (valruta), teckenrutan, ordna,
   talföljd, tallinje, staplat bråk, två tal, lästal med uträkning, svar och enhet ('problem'; hisslästalet har ingen
   enhet i källan och står utan enhetsruta). Ingen fritext.
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och uppåt vid 80 % rätta svar på bladet före (nyckeln
   k1d3_naddNiva<n>_<moment>). B6 STÄNGT för d3: de gamla bladen (blad-k1-d3.js) visas inte längre; filen står kvar.
   Metodträningen: blad-k1-d3-metod.js. Ingen nätväg. */
(function(){
'use strict';
// ELEVTEXT som fält (elevtext-låset ser fältnamnen): momentens namn.
var NAMN = {
  negativa: { titel: 'Negativa tal' }.titel,
  multdiv:  { titel: 'Multiplikation och division med negativa tal' }.titel
};
function rund(v){ return Math.round(v * 1e6) / 1e6; }
/* Tallinjen (som blad-k1-d1-moment.js): streck vid varje steg från min till max; de märkta strecken är långa och har
   talet under sig; pilarna A, B, C. */
function linje(min, max, steg, marken, pilar){
  var n = Math.round((max - min) / steg), streck = [];
  for(var i = 0; i <= n; i++){
    var v = rund(min + i * steg), s = { v: v };
    if(marken.some(function(m){ return Math.abs(m - v) < 1e-9; })){ s.lang = true; s.etikett = v; }
    streck.push(s);
  }
  return { typ: 'tallinje', min: min, max: max, streck: streck,
           pilar: pilar.map(function(v, i){ return { namn: 'ABC'.charAt(i), v: v }; }) };
}

/* ═════════════ MOMENT 1 NEGATIVA TAL ═════════════ */
var NEGATIVA = {
  '1A': [
    { rubrik: 'Skriv det motsatta talet', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'lucka', tabb: true, text: 'Motsatta talet till −5 är __', svar: [5] },
      { typ: 'lucka', tabb: true, text: 'Motsatta talet till 8 är __', svar: [-8] },
      { typ: 'lucka', tabb: true, text: 'Motsatta talet till −12 är __', svar: [12] } ] },
    { rubrik: 'Storleksordna talen från minst till störst', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'ordna', tal: [-3, 5, -8, 1, -1] } ] },
    { rubrik: 'Skriv de två tal som saknas i talföljden', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'talfoljd', tabb: true, termer: [-8, -6, -4, null, null], facit: [null, null, null, -2, 0] },
      { typ: 'talfoljd', tabb: true, termer: [5, 2, -1, null, null], facit: [null, null, null, -4, -7] } ] },
    { rubrik: 'Storleksordna talen från minst till störst', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'ordna', tal: [2, -4, 0, -7, 3] } ] },
    { rubrik: 'Skriv de två tal som saknas i talföljden', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'talfoljd', tabb: true, termer: [-10, -7, -4, null, null], facit: [null, null, null, -1, 2] },
      { typ: 'talfoljd', tabb: true, termer: [9, 5, 1, null, null], facit: [null, null, null, -3, -7] } ] },
    { rubrik: 'Sätt in < eller >', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'tecken', text: '−3 ___ −8', alt: ['<', '>'], ratt: '>' },
      { typ: 'tecken', text: '−1 ___ 0', alt: ['<', '>'], ratt: '<' },
      { typ: 'tecken', text: '−12 ___ −2', alt: ['<', '>'], ratt: '<' } ] },
    { rubrik: 'Vilka tal pekar pilarna på?', logg: 'neg-begrepp:begrepp', rader: [
      linje(-10, 10, 1, [-10, -5, 0, 5, 10], [-7, -2, 4]) ] },
    { rubrik: '', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Vilket är det största negativa heltalet?', svar: -1 },
      { typ: 'text', fraga: 'Vilket tal ligger mitt emellan −6 och 2?', svar: -2 },
      { typ: 'valruta', fraga: 'Vilket tal är störst?', alt: ['A) −15', 'B) −51', 'C) −1,5', 'D) −5,1'], ratt: ['C) −1,5'] } ] }
  ],
  '1B': [
    { rubrik: 'Skriv det motsatta talet', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'lucka', tabb: true, text: 'Motsatta talet till −7 är __', svar: [7] },
      { typ: 'lucka', tabb: true, text: 'Motsatta talet till 3 är __', svar: [-3] },
      { typ: 'lucka', tabb: true, text: 'Motsatta talet till −15 är __', svar: [15] } ] },
    { rubrik: 'Storleksordna talen från minst till störst', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'ordna', tal: [4, -6, -1, 7, -9] } ] },
    { rubrik: 'Skriv de två tal som saknas i talföljden', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'talfoljd', tabb: true, termer: [-9, -7, -5, null, null], facit: [null, null, null, -3, -1] },
      { typ: 'talfoljd', tabb: true, termer: [6, 3, 0, null, null], facit: [null, null, null, -3, -6] } ] },
    { rubrik: 'Storleksordna talen från minst till störst', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'ordna', tal: [1, -3, 0, -8, 5] } ] },
    { rubrik: 'Skriv de två tal som saknas i talföljden', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'talfoljd', tabb: true, termer: [-11, -8, -5, null, null], facit: [null, null, null, -2, 1] },
      { typ: 'talfoljd', tabb: true, termer: [8, 4, 0, null, null], facit: [null, null, null, -4, -8] } ] },
    { rubrik: 'Sätt in < eller >', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'tecken', text: '−4 ___ −9', alt: ['<', '>'], ratt: '>' },
      { typ: 'tecken', text: '0 ___ −2', alt: ['<', '>'], ratt: '>' },
      { typ: 'tecken', text: '−15 ___ −5', alt: ['<', '>'], ratt: '<' } ] },
    { rubrik: 'Vilka tal pekar pilarna på?', logg: 'neg-begrepp:begrepp', rader: [
      linje(-20, 20, 2, [-20, -10, 0, 10, 20], [-14, -6, 8]) ] },
    { rubrik: '', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Vilket är det minsta positiva heltalet?', svar: 1 },
      { typ: 'text', fraga: 'Vilket tal ligger mitt emellan −9 och 3?', svar: -3 },
      { typ: 'valruta', fraga: 'Vilket tal är minst?', alt: ['A) −2,7', 'B) −27', 'C) −7,2', 'D) −72'], ratt: ['D) −72'] } ] }
  ],
  '2A': [
    { rubrik: 'Addition', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−3 + 5 =', svar: 2 },
      { typ: 'enkel', vansterText: '−7 + 4 =', svar: -3 },
      { typ: 'enkel', vansterText: '−2 + 9 =', svar: 7 },
      { typ: 'enkel', vansterText: '−5 + 5 =', svar: 0 } ] },
    { rubrik: 'Subtraktion', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '3 − 8 =', svar: -5 },
      { typ: 'enkel', vansterText: '−4 − 2 =', svar: -6 },
      { typ: 'enkel', vansterText: '6 − 9 =', svar: -3 },
      { typ: 'enkel', vansterText: '−1 − 7 =', svar: -8 } ] },
    { rubrik: 'Blandat', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−5 + 8 =', svar: 3 },
      { typ: 'enkel', vansterText: '2 − 6 =', svar: -4 },
      { typ: 'enkel', vansterText: '−9 + 3 =', svar: -6 },
      { typ: 'enkel', vansterText: '7 − 10 =', svar: -3 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:addsub', rader: [
      { typ: 'lucka', tabb: true, text: '−3 + __ = 2', svar: [5] },
      { typ: 'lucka', tabb: true, text: '__ − 4 = −6', svar: [-2] },
      { typ: 'lucka', tabb: true, text: '5 + __ = −1', svar: [-6] } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'text', fraga: 'Vilket tal är 6 mindre än −3?', svar: -9 },
      { typ: 'text', fraga: 'Vilket tal är 8 större än −5?', svar: 3 } ] }
  ],
  '2B': [
    { rubrik: 'Addition', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−6 + 9 =', svar: 3 },
      { typ: 'enkel', vansterText: '−8 + 3 =', svar: -5 },
      { typ: 'enkel', vansterText: '−1 + 7 =', svar: 6 },
      { typ: 'enkel', vansterText: '−9 + 9 =', svar: 0 } ] },
    { rubrik: 'Subtraktion', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '2 − 7 =', svar: -5 },
      { typ: 'enkel', vansterText: '−3 − 5 =', svar: -8 },
      { typ: 'enkel', vansterText: '4 − 10 =', svar: -6 },
      { typ: 'enkel', vansterText: '−2 − 6 =', svar: -8 } ] },
    { rubrik: 'Blandat', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−6 + 10 =', svar: 4 },
      { typ: 'enkel', vansterText: '3 − 8 =', svar: -5 },
      { typ: 'enkel', vansterText: '−8 + 2 =', svar: -6 },
      { typ: 'enkel', vansterText: '5 − 9 =', svar: -4 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:addsub', rader: [
      { typ: 'lucka', tabb: true, text: '−4 + __ = 3', svar: [7] },
      { typ: 'lucka', tabb: true, text: '__ − 5 = −8', svar: [-3] },
      { typ: 'lucka', tabb: true, text: '6 + __ = −2', svar: [-8] } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'text', fraga: 'Vilket tal är 9 mindre än −1?', svar: -10 },
      { typ: 'text', fraga: 'Vilket tal är 6 större än −8?', svar: -2 } ] }
  ],
  '3A': [
    { rubrik: 'Addition med negativa tal', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−12 + (−8) =', svar: -20 },
      { typ: 'enkel', vansterText: '15 + (−9) =', svar: 6 },
      { typ: 'enkel', vansterText: '−20 + (−5) =', svar: -25 },
      { typ: 'enkel', vansterText: '−14 + 30 =', svar: 16 } ] },
    { rubrik: 'Att subtrahera ett negativt tal är samma sak som att addera', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '8 − (−6) =', svar: 14 },
      { typ: 'enkel', vansterText: '−10 − (−4) =', svar: -6 },
      { typ: 'enkel', vansterText: '12 − (−15) =', svar: 27 },
      { typ: 'enkel', vansterText: '−20 − (−25) =', svar: 5 } ] },
    { rubrik: 'Blandat med större tal', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−18 + (−14) =', svar: -32 },
      { typ: 'enkel', vansterText: '25 − (−13) =', svar: 38 },
      { typ: 'enkel', vansterText: '−30 − (−12) =', svar: -18 },
      { typ: 'enkel', vansterText: '−16 + 40 =', svar: 24 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:addsub', rader: [
      { typ: 'lucka', tabb: true, text: '13 + __ = 5', svar: [-8] },
      { typ: 'lucka', tabb: true, text: '__ − (−6) = 10', svar: [4] },
      { typ: 'lucka', tabb: true, text: '−15 − __ = −20', svar: [5] } ] },
    { rubrik: 'Förenkla tecknen och beräkna', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−(−7) =', svar: 7 },
      { typ: 'enkel', vansterText: '−4 + 7 − 9 =', svar: -6 },
      { typ: 'enkel', vansterText: '5 − (−3) + (−10) =', svar: -2 } ] }
  ],
  '3B': [
    { rubrik: 'Addition med negativa tal', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−11 + (−9) =', svar: -20 },
      { typ: 'enkel', vansterText: '17 + (−8) =', svar: 9 },
      { typ: 'enkel', vansterText: '−25 + (−5) =', svar: -30 },
      { typ: 'enkel', vansterText: '−13 + 40 =', svar: 27 } ] },
    { rubrik: 'Att subtrahera ett negativt tal är samma sak som att addera', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '7 − (−5) =', svar: 12 },
      { typ: 'enkel', vansterText: '−9 − (−3) =', svar: -6 },
      { typ: 'enkel', vansterText: '11 − (−14) =', svar: 25 },
      { typ: 'enkel', vansterText: '−18 − (−22) =', svar: 4 } ] },
    { rubrik: 'Blandat med större tal', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−17 + (−19) =', svar: -36 },
      { typ: 'enkel', vansterText: '24 − (−17) =', svar: 41 },
      { typ: 'enkel', vansterText: '−35 − (−15) =', svar: -20 },
      { typ: 'enkel', vansterText: '−19 + 50 =', svar: 31 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:addsub', rader: [
      { typ: 'lucka', tabb: true, text: '11 + __ = 4', svar: [-7] },
      { typ: 'lucka', tabb: true, text: '__ − (−7) = 12', svar: [5] },
      { typ: 'lucka', tabb: true, text: '−14 − __ = −21', svar: [7] } ] },
    { rubrik: 'Förenkla tecknen och beräkna', logg: 'neg-rakna:addsub', rader: [
      { typ: 'enkel', vansterText: '−(−9) =', svar: 9 },
      { typ: 'enkel', vansterText: '−6 + 10 − 8 =', svar: -4 },
      { typ: 'enkel', vansterText: '7 − (−2) + (−12) =', svar: -3 } ] }
  ],
  '4A': [
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'På morgonen var det −6 grader. Till lunch steg temperaturen 9 grader. Hur varmt var det vid lunch?', svar: 3, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'På kvällen var det 4 grader. Under natten sjönk temperaturen 11 grader. Vilken temperatur var det på natten?', svar: -7, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'I Kiruna var det −18 grader och i Malmö 3 grader. Hur många grader varmare var det i Malmö?', svar: 21, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'En hiss står på våning 5. Den åker 7 våningar ner. På vilken våning står hissen nu?', svar: -2, enhet: '' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'Saldot på Emils konto är 150 kr. Han köper ett spel för 230 kr. Vad blir saldot?', svar: -80, enhet: 'kr' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'Döda havets yta ligger 430 m under havsytan. Ett berg i närheten är 520 m högt. Hur stor är höjdskillnaden?', svar: 950, enhet: 'm' } ] }
  ],
  '4B': [
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'På morgonen var det −8 grader. Till lunch steg temperaturen 13 grader. Hur varmt var det vid lunch?', svar: 5, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'På kvällen var det 2 grader. Under natten sjönk temperaturen 10 grader. Vilken temperatur var det på natten?', svar: -8, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'I Haparanda var det −22 grader och i Göteborg 4 grader. Hur många grader varmare var det i Göteborg?', svar: 26, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'En hiss står på våning 3. Den åker 6 våningar ner. På vilken våning står hissen nu?', svar: -3, enhet: '' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'Saldot på Saras konto är 200 kr. Hon köper skor för 275 kr. Vad blir saldot?', svar: -75, enhet: 'kr' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'En ubåt är 120 m under havsytan. En helikopter flyger 350 m över havsytan. Hur stor är höjdskillnaden?', svar: 470, enhet: 'm' } ] }
  ],
  '5A': [
    { rubrik: 'Sätt in <, > eller =', logg: 'neg-rakna:addsub', rader: [
      { typ: 'tecken', text: '−3 + 5 ___ −3 − 5', alt: ['<', '>', '='], ratt: '>' },
      { typ: 'tecken', text: '−2 − (−2) ___ 0', alt: ['<', '>', '='], ratt: '=' },
      { typ: 'tecken', text: '−7 + 4 ___ −4 + 7', alt: ['<', '>', '='], ratt: '<' } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:addsub', rader: [
      { typ: 'lucka', tabb: true, text: '__ + 3 − 9 = −5', svar: [1] },
      { typ: 'lucka', tabb: true, text: '−4 − __ = 6', svar: [-10] } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'valruta', fraga: 'Ali räknade −7 − (−3) = −10. Vilket är det rätta svaret?', alt: ['A) −10', 'B) 4', 'C) −4', 'D) 10'], ratt: ['C) −4'] } ] },
    { rubrik: '', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Vilket tal ligger mitt emellan −54 och 36?', svar: -9 } ] },
    { rubrik: 'Stämmer det? Markera Sant eller Falskt.', rader: [
      { typ: 'valruta', fraga: 'Alla heltal är naturliga tal.', alt: ['Sant', 'Falskt'], ratt: ['Falskt'], logg: 'neg-begrepp:begrepp' },
      { typ: 'valruta', fraga: 'Summan av två negativa tal är alltid negativ.', alt: ['Sant', 'Falskt'], ratt: ['Sant'], logg: 'neg-rakna:addsub' },
      { typ: 'valruta', fraga: '−0,5 är ett heltal.', alt: ['Sant', 'Falskt'], ratt: ['Falskt'], logg: 'neg-begrepp:begrepp' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'tvatal', fraga: 'Två tal har summan −10 och differensen 4. Vilka är talen?', tal: [-3, -7] } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'En dykare är 12 m under ytan (−12 m). Hon dyker 7 m djupare och stiger sedan 10 m. På vilket djup är hon nu?', svar: -9, enhet: 'm' } ] }
  ],
  '5B': [
    { rubrik: 'Sätt in <, > eller =', logg: 'neg-rakna:addsub', rader: [
      { typ: 'tecken', text: '−4 + 6 ___ −4 − 6', alt: ['<', '>', '='], ratt: '>' },
      { typ: 'tecken', text: '−5 − (−5) ___ 0', alt: ['<', '>', '='], ratt: '=' },
      { typ: 'tecken', text: '−9 + 2 ___ −2 + 9', alt: ['<', '>', '='], ratt: '<' } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:addsub', rader: [
      { typ: 'lucka', tabb: true, text: '__ + 4 − 10 = −3', svar: [3] },
      { typ: 'lucka', tabb: true, text: '−5 − __ = 8', svar: [-13] } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'valruta', fraga: 'Bea räknade −8 − (−5) = −13. Vilket är det rätta svaret?', alt: ['A) −3', 'B) 13', 'C) −13', 'D) 3'], ratt: ['A) −3'] } ] },
    { rubrik: '', logg: 'neg-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Vilket tal ligger mitt emellan −42 och 30?', svar: -6 } ] },
    { rubrik: 'Stämmer det? Markera Sant eller Falskt.', rader: [
      { typ: 'valruta', fraga: 'Alla naturliga tal är heltal.', alt: ['Sant', 'Falskt'], ratt: ['Sant'], logg: 'neg-begrepp:begrepp' },
      { typ: 'valruta', fraga: 'Differensen mellan två negativa tal är alltid negativ.', alt: ['Sant', 'Falskt'], ratt: ['Falskt'], logg: 'neg-rakna:addsub' },
      { typ: 'valruta', fraga: '0 är ett negativt tal.', alt: ['Sant', 'Falskt'], ratt: ['Falskt'], logg: 'neg-begrepp:begrepp' } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'tvatal', fraga: 'Två tal har summan −12 och differensen 6. Vilka är talen?', tal: [-3, -9] } ] },
    { rubrik: '', logg: 'neg-rakna:addsub', rader: [
      { typ: 'problem', fraga: 'En dykare är 15 m under ytan (−15 m). Hon dyker 6 m djupare och stiger sedan 14 m. På vilket djup är hon nu?', svar: -7, enhet: 'm' } ] }
  ]
};

/* ═════════════ MOMENT 2 MULTIPLIKATION OCH DIVISION MED NEGATIVA TAL (F I ÅK 7) ═════════════ */
var MULTDIV = {
  '1A': [
    { rubrik: 'Multiplikation. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−4 · 3 =', svar: -12 },
      { typ: 'enkel', vansterText: '6 · (−5) =', svar: -30 },
      { typ: 'enkel', vansterText: '−7 · (−2) =', svar: 14 },
      { typ: 'enkel', vansterText: '−8 · 4 =', svar: -32 } ] },
    { rubrik: 'Division. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−12 / 3 =', svar: -4 },
      { typ: 'enkel', vansterText: '20 / (−4) =', svar: -5 },
      { typ: 'enkel', vansterText: '−18 / (−6) =', svar: 3 },
      { typ: 'enkel', vansterText: '−24 / 8 =', svar: -3 } ] },
    { rubrik: 'Multiplikation och division blandat', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−5 · 4 =', svar: -20 },
      { typ: 'enkel', vansterText: '−30 / (−6) =', svar: 5 },
      { typ: 'enkel', vansterText: '9 · (−3) =', svar: -27 },
      { typ: 'enkel', vansterText: '−28 / 7 =', svar: -4 } ] },
    { rubrik: 'Använd prioriteringsregeln', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−3 + 4 · (−2) =', svar: -11 },
      { typ: 'enkel', vansterText: '(−5) · 2 − 6 =', svar: -16 },
      { typ: 'enkel', vansterText: '10 + (−12) / 3 =', svar: 6 },
      { typ: 'enkel', vansterText: '−20 / (−4) − 3 =', svar: 2 } ] },
    { rubrik: 'Flera faktorer', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−2 · 3 · (−4) =', svar: 24 },
      { typ: 'enkel', vansterText: '−1 · (−2) · (−5) =', svar: -10 },
      { typ: 'enkel', vansterText: '2 · (−3) · (−1) · 4 =', svar: 24 },
      { typ: 'enkel', vansterText: '(−1) · (−1) · (−1) · (−1) =', svar: 1 } ] }
  ],
  '1B': [
    { rubrik: 'Multiplikation. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−3 · 5 =', svar: -15 },
      { typ: 'enkel', vansterText: '7 · (−4) =', svar: -28 },
      { typ: 'enkel', vansterText: '−6 · (−3) =', svar: 18 },
      { typ: 'enkel', vansterText: '−9 · 2 =', svar: -18 } ] },
    { rubrik: 'Division. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−15 / 5 =', svar: -3 },
      { typ: 'enkel', vansterText: '21 / (−7) =', svar: -3 },
      { typ: 'enkel', vansterText: '−16 / (−4) =', svar: 4 },
      { typ: 'enkel', vansterText: '−32 / 8 =', svar: -4 } ] },
    { rubrik: 'Multiplikation och division blandat', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−6 · 3 =', svar: -18 },
      { typ: 'enkel', vansterText: '−35 / (−7) =', svar: 5 },
      { typ: 'enkel', vansterText: '8 · (−4) =', svar: -32 },
      { typ: 'enkel', vansterText: '−27 / 9 =', svar: -3 } ] },
    { rubrik: 'Använd prioriteringsregeln', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−4 + 3 · (−2) =', svar: -10 },
      { typ: 'enkel', vansterText: '(−6) · 2 − 5 =', svar: -17 },
      { typ: 'enkel', vansterText: '12 + (−15) / 3 =', svar: 7 },
      { typ: 'enkel', vansterText: '−24 / (−6) − 5 =', svar: -1 } ] },
    { rubrik: 'Flera faktorer', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '−3 · 2 · (−5) =', svar: 30 },
      { typ: 'enkel', vansterText: '−1 · (−3) · (−4) =', svar: -12 },
      { typ: 'enkel', vansterText: '3 · (−2) · (−1) · 5 =', svar: 30 },
      { typ: 'enkel', vansterText: '(−1) · (−1) · (−1) =', svar: -1 } ] }
  ],
  '2A': [
    { rubrik: 'Multiplikation. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '5 · (−8) =', svar: -40 },
      { typ: 'enkel', vansterText: '4 · (−6) =', svar: -24 },
      { typ: 'enkel', vansterText: '(−9) · (−3) =', svar: 27 },
      { typ: 'enkel', vansterText: '(−2) · 12 =', svar: -24 },
      { typ: 'enkel', vansterText: '(−7) · (−11) =', svar: 77 } ] },
    { rubrik: 'Division. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'brak', taljare: '36', namnare: '−4', svar: -9 },
      { typ: 'brak', taljare: '−18', namnare: '3', svar: -6 },
      { typ: 'brak', taljare: '−24', namnare: '−4', svar: 6 },
      { typ: 'brak', taljare: '48', namnare: '−8', svar: -6 },
      { typ: 'brak', taljare: '−81', namnare: '−9', svar: 9 } ] },
    { rubrik: 'Multiplikation och division blandat', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '6 · (−3) =', svar: -18 },
      { typ: 'brak', taljare: '72', namnare: '−9', svar: -8 },
      { typ: 'enkel', vansterText: '(−11) · (−5) =', svar: 55 },
      { typ: 'brak', taljare: '−45', namnare: '−5', svar: 9 } ] },
    { rubrik: 'Med decimaltal', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '(−0,2) · (−9) =', svar: 1.8 },
      { typ: 'brak', taljare: '7', namnare: '−2', svar: -3.5 },
      { typ: 'enkel', vansterText: '0,3 · (−8) =', svar: -2.4 },
      { typ: 'brak', taljare: '−12', namnare: '−0,5', svar: 24 } ] }
  ],
  '2B': [
    { rubrik: 'Multiplikation. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '4 · (−7) =', svar: -28 },
      { typ: 'enkel', vansterText: '3 · (−8) =', svar: -24 },
      { typ: 'enkel', vansterText: '(−6) · (−4) =', svar: 24 },
      { typ: 'enkel', vansterText: '(−3) · 11 =', svar: -33 },
      { typ: 'enkel', vansterText: '(−8) · (−9) =', svar: 72 } ] },
    { rubrik: 'Division. Lika tecken ger plus. Olika tecken ger minus.', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'brak', taljare: '42', namnare: '−6', svar: -7 },
      { typ: 'brak', taljare: '−21', namnare: '3', svar: -7 },
      { typ: 'brak', taljare: '−32', namnare: '−4', svar: 8 },
      { typ: 'brak', taljare: '56', namnare: '−8', svar: -7 },
      { typ: 'brak', taljare: '−64', namnare: '−8', svar: 8 } ] },
    { rubrik: 'Multiplikation och division blandat', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '7 · (−4) =', svar: -28 },
      { typ: 'brak', taljare: '63', namnare: '−9', svar: -7 },
      { typ: 'enkel', vansterText: '(−12) · (−3) =', svar: 36 },
      { typ: 'brak', taljare: '−40', namnare: '−5', svar: 8 } ] },
    { rubrik: 'Med decimaltal', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '(−0,4) · (−7) =', svar: 2.8 },
      { typ: 'brak', taljare: '9', namnare: '−2', svar: -4.5 },
      { typ: 'enkel', vansterText: '0,6 · (−5) =', svar: -3 },
      { typ: 'brak', taljare: '−18', namnare: '−0,25', svar: 72 } ] }
  ],
  '3A': [
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'Temperaturen sjunker 3 grader varje timme i 5 timmar. Hur mycket har temperaturen ändrats?', svar: -15, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'En dykare är på −6 m. Hennes vän dyker dubbelt så djupt. På vilket djup är vännen?', svar: -12, enhet: 'm' } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'En dykare är på −18 m. Hon stiger till hälften så djupt. På vilket djup är hon nu?', svar: -9, enhet: 'm' } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'Temperaturen sjönk från 0 grader till −12 grader på 4 timmar, lika mycket varje timme. Hur mycket ändrades temperaturen varje timme?', svar: -3, enhet: 'grader' } ] }
  ],
  '3B': [
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'Temperaturen sjunker 2 grader varje timme i 7 timmar. Hur mycket har temperaturen ändrats?', svar: -14, enhet: 'grader' } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'En dykare är på −8 m. Hennes vän dyker tre gånger så djupt. På vilket djup är vännen?', svar: -24, enhet: 'm' } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'En dykare är på −30 m. Hon stiger till en tredjedel så djupt. På vilket djup är hon nu?', svar: -10, enhet: 'm' } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'problem', fraga: 'Temperaturen sjönk från 0 grader till −15 grader på 5 timmar, lika mycket varje timme. Hur mycket ändrades temperaturen varje timme?', svar: -3, enhet: 'grader' } ] }
  ],
  '4A': [
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'lucka', tabb: true, text: '4 · __ = −24', svar: [-6] },
      { typ: 'lucka', tabb: true, text: '__ / (−3) = 5', svar: [-15] } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'valruta', fraga: 'Vilken produkt är positiv?', alt: ['A) (−1) · (−1) · (−1)', 'B) (−2) · 3 · (−4)', 'C) 2 · (−3) · 4', 'D) (−1) · 2 · 3'], ratt: ['B) (−2) · 3 · (−4)'] } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'valruta', fraga: 'Ola räknade −24 / (−6) = −4. Vilket är det rätta svaret?', alt: ['A) −4', 'B) 4', 'C) −18', 'D) 18'], ratt: ['B) 4'] } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'text', fraga: 'Produkten av två tal är −36. Det ena talet är 4. Vilket är det andra?', svar: -9 } ] },
    { rubrik: 'Beräkna', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '(−4) · 6 / 3 · (−2) =', svar: 16 } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '(−1) · (−1) · (−1) · (−1) · (−1) =', svar: -1 } ] }
  ],
  '4B': [
    { rubrik: 'Vilket tal saknas?', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'lucka', tabb: true, text: '6 · __ = −42', svar: [-7] },
      { typ: 'lucka', tabb: true, text: '__ / (−4) = 6', svar: [-24] } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'valruta', fraga: 'Vilken produkt är negativ?', alt: ['A) (−2) · (−5)', 'B) (−1) · (−1) · (−1) · (−1)', 'C) 3 · (−2) · (−1)', 'D) (−4) · 2 · 5'], ratt: ['D) (−4) · 2 · 5'] } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'valruta', fraga: 'Pia räknade −35 / (−5) = −7. Vilket är det rätta svaret?', alt: ['A) −30', 'B) −7', 'C) 30', 'D) 7'], ratt: ['D) 7'] } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'text', fraga: 'Produkten av två tal är −45. Det ena talet är 9. Vilket är det andra?', svar: -5 } ] },
    { rubrik: 'Beräkna', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '(−3) · 8 / 4 · (−5) =', svar: 30 } ] },
    { rubrik: '', logg: 'neg-rakna:multdiv', rader: [
      { typ: 'enkel', vansterText: '(−1) · (−1) · (−1) · (−1) · (−1) · (−1) =', svar: 1 } ] }
  ]
};
/* ── MOMENTET: Blad 1–n i A och B. Varje blad loggar: varje grupp eller varje rad har ett löv. ── */
function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg && gr.rader.some(function(r){ return !r.logg; }))
        throw new Error('blad-k1-d3-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har en rad utan löv');
    });
  });
  var antal = Object.keys(B).length / 2, nr = [];
  for(var k = 1; k <= antal; k++) nr.push(k);
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d3', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: nr.map(function(n){ return { nr: n, titel: '' }; }) },
    blad: function(bid){
      var d = B[String(bid || '').toUpperCase()]; if(!d) return null;
      return { titel: titel, stegvis: false, grupper: JSON.parse(JSON.stringify(d)) };
    },
    idn: function(){ return Object.keys(B); }
  };
}
var w = typeof window !== 'undefined' ? window : global;
w.BLAD_K1_D3_NEGATIVA = moment('negativa', NAMN.negativa, NEGATIVA);
w.BLAD_K1_D3_MULTDIV  = moment('multdiv',  NAMN.multdiv,  MULTDIV);
})();
