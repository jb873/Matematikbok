/* blad-k1-d2-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 2 Fyra räknesätt (åk 7): fyra moment med Blad 1–4 i
   variant A och B (Joachim 2026-12-07, nattens order punkt 3).
   KÄLLA: doc/innehall/k1-d2-fyra-raknesatt.md (taluppfattningschatten 2026-12-07, v3, kontrollerad av ramverkschatten).
   Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] står bara i källan. Lövtaggarna ‹…› i källan gäller:
   grupp.logg när hela uppgiften har ett löv, rad.logg när deluppgifterna har var sitt. Datan är överförd ur källan med
   skript (moment, blad, uppgift, rad och facit) och granskad rad för rad; mellanleden som stod i den gamla datan
   (blad-k1-d2.js) behåller sina godkända alternativ ("500 + 110 + 13|200 + 300 + 40 + 70 + 5 + 8").
   ÄNDRINGARNA i källans avsnitt 4 (godkända): inga titlar och intron; lästalen ordagrant med "Svara i …"; mellanleden
   i flytta över, addition bakifrån och öka och minska lika står i datan; uppställningen i addition och subtraktion som i
   dag (räkna på papper, svaret i rutan) — räkneytan bara i multiplikation.
   MULTIPLIKATIONENS METODER (Joachim 2026-12-07): dela upp i faktorer (mult-metoder:faktorer) och kompensationsmetoden
   (nytt löv mult-metoder:kompensation) är två metoder.
   SVARSFORMATEN är bladkärnans: ruta (tal eller uttryck), lucka i meningen, flerval, ja/nej (valruta), mellanled
   ('mellan', 'flerled' med två led), uppställning (räkneyta, multiplikation), staplat bråk ('brak', kort och lång
   division), dela upp i termer ('term'), två tal ('tvatal'), uttrycket och svaret ('flerled' med avskrift), lästal med
   uträkning, svar och enhet ('problem'). Ingen fritext.
   ENLIGT KONVENTIONER: bladen har ingen titel, metodrubrikerna bara i den sorterade starten, lästalen och Blad 4 utan
   typrubriker. Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och 4 vid 80 % rätta svar på bladet före
   (nyckeln k1d2_naddNiva<n>_<moment>). B3 LÖST för d2: de genererade bladen (genAddBlad, de slumpade
   subtraktionsgrupperna) är ersatta av skrivna blad; blad-k1-d2.js står kvar för verktygen som läser den.
   Metodträningen: blad-k1-d2-metod.js. Ingen nätväg. */
(function(){
'use strict';
// ELEVTEXT som fält (elevtext-låset ser fältnamnen): momentens namn.
var NAMN = {
  addsub: { titel: 'Addition och subtraktion' }.titel,
  mult:   { titel: 'Multiplikation' }.titel,
  div:    { titel: 'Division' }.titel,
  prio:   { titel: 'Prioriteringsregeln' }.titel
};

/* ═════════════ MOMENT 1 ADDITION OCH SUBTRAKTION ═════════════ */
var ADDSUB = {
  '1A': [
    { rubrik: 'Beräkna', rader: [
      { typ: 'text', fraga: 'Differensen mellan 30 och 6', svar: 24, logg: 'sub-begrepp:begrepp' },
      { typ: 'text', fraga: 'Summan av 30 och 6', svar: 36, logg: 'add-begrepp:begrepp' } ] },
    { rubrik: 'Vilka tal?', rader: [
      { typ: 'term', fraga: 'Dela upp 18 i två termer', summa: 18, antal: 2, logg: 'add-begrepp:rakna' },
      { typ: 'tvatal', fraga: 'Summan av två tal är 18 och differensen är 10. Vilka är talen?', tal: [14, 4], logg: 'add-begrepp:begrepp' } ] },
    { rubrik: 'Beräkna med talsorterna var för sig', mellanled: 'kravt', logg: 'add-metoder:talsorterna', rader: [
      { typ: 'mellan', vansterText: '245 + 378 =', mellan: '500 + 110 + 13|200 + 300 + 40 + 70 + 5 + 8', svar: 623 },
      { typ: 'mellan', vansterText: '568 + 79 =', mellan: '500 + 130 + 17|500 + 60 + 70 + 8 + 9', svar: 647 },
      { typ: 'mellan', vansterText: '14,5 + 3,9 =', mellan: '17 + 1,4|14 + 3 + 0,5 + 0,9', svar: 18.4 } ] },
    { rubrik: 'Beräkna med metoden flytta över', logg: 'add-metoder:flytta-over', rader: [
      { typ: 'mellan', vansterText: '59 + 35 =', mellan: '60 + 34', svar: 94 },
      { typ: 'mellan', vansterText: '198 + 467 =', mellan: '200 + 465', svar: 665 },
      { typ: 'mellan', vansterText: '14,5 + 3,9 =', mellan: '14,4 + 4', svar: 18.4 } ] },
    { rubrik: 'Beräkna med uppställning', logg: 'add-metoder:uppstallning', rader: [
      { typ: 'enkel', vansterText: '419 + 145 =', svar: 564 },
      { typ: 'enkel', vansterText: '45,4 + 184,19 =', svar: 229.59 } ] },
    { rubrik: 'Beräkna med metoden flytta över', logg: 'add-metoder:flytta-over', rader: [
      { typ: 'mellan', vansterText: '7,9 + 12,17 =', mellan: '8 + 12,07', svar: 20.07 },
      { typ: 'mellan', vansterText: '16,9 + 29,2 =', mellan: '17 + 29,1', svar: 46.1 },
      { typ: 'mellan', vansterText: '398 + 267 =', mellan: '400 + 265', svar: 665 } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Välj metod och beräkna: 286 + 145 =', svar: 431, logg: 'add-rakna:rakna' },
      { typ: 'lucka', text: '407,8 + __ = 1659,3', svar: 1251.5, logg: 'prio-samband:rakna' },
      { typ: 'lucka', text: '__ + 302,9 = 1121,2', svar: 818.3, logg: 'prio-samband:rakna' },
      { typ: 'text', fraga: 'Summan är 10. Den ena termen är 2,5. Vilken är den andra termen?', svar: 7.5, logg: 'add-begrepp:begrepp' } ] }
  ],
  '1B': [
    { rubrik: 'Beräkna', rader: [
      { typ: 'text', fraga: 'Differensen mellan 45 och 8', svar: 37, logg: 'sub-begrepp:begrepp' },
      { typ: 'text', fraga: 'Summan av 45 och 8', svar: 53, logg: 'add-begrepp:begrepp' } ] },
    { rubrik: 'Vilka tal?', rader: [
      { typ: 'term', fraga: 'Dela upp 24 i två termer', summa: 24, antal: 2, logg: 'add-begrepp:rakna' },
      { typ: 'tvatal', fraga: 'Summan av två tal är 26 och differensen är 8. Vilka är talen?', tal: [17, 9], logg: 'add-begrepp:begrepp' } ] },
    { rubrik: 'Beräkna med talsorterna var för sig', mellanled: 'kravt', logg: 'add-metoder:talsorterna', rader: [
      { typ: 'mellan', vansterText: '356 + 247 =', mellan: '500 + 90 + 13', svar: 603 },
      { typ: 'mellan', vansterText: '487 + 58 =', mellan: '400 + 130 + 15', svar: 545 },
      { typ: 'mellan', vansterText: '23,6 + 4,8 =', mellan: '27 + 1,4', svar: 28.4 } ] },
    { rubrik: 'Beräkna med metoden flytta över', logg: 'add-metoder:flytta-over', rader: [
      { typ: 'mellan', vansterText: '48 + 27 =', mellan: '50 + 25', svar: 75 },
      { typ: 'mellan', vansterText: '297 + 356 =', mellan: '300 + 353', svar: 653 },
      { typ: 'mellan', vansterText: '12,7 + 5,8 =', mellan: '12,5 + 6', svar: 18.5 } ] },
    { rubrik: 'Beräkna med uppställning', logg: 'add-metoder:uppstallning', rader: [
      { typ: 'enkel', vansterText: '538 + 276 =', svar: 814 },
      { typ: 'enkel', vansterText: '63,8 + 207,45 =', svar: 271.25 } ] },
    { rubrik: 'Beräkna med metoden flytta över', logg: 'add-metoder:flytta-over', rader: [
      { typ: 'mellan', vansterText: '5,8 + 14,26 =', mellan: '6 + 14,06', svar: 20.06 },
      { typ: 'mellan', vansterText: '18,7 + 26,5 =', mellan: '19 + 26,2', svar: 45.2 },
      { typ: 'mellan', vansterText: '499 + 238 =', mellan: '500 + 237', svar: 737 } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Välj metod och beräkna: 374 + 158 =', svar: 532, logg: 'add-rakna:rakna' },
      { typ: 'lucka', text: '512,6 + __ = 1438,2', svar: 925.6, logg: 'prio-samband:rakna' },
      { typ: 'lucka', text: '__ + 415,7 = 1203,4', svar: 787.7, logg: 'prio-samband:rakna' },
      { typ: 'text', fraga: 'Summan är 10. Den ena termen är 3,25. Vilken är den andra termen?', svar: 6.75, logg: 'add-begrepp:begrepp' } ] }
  ],
  '2A': [
    { rubrik: 'Beräkna', logg: 'sub-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Differensen mellan 84 och 29', svar: 55 },
      { typ: 'text', fraga: 'Hur mycket större är 62 än 38?', svar: 24 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'sub-begrepp:rakna', rader: [
      { typ: 'lucka', text: '63 = 40 + __', svar: 23 },
      { typ: 'lucka', text: '100 = 64 + __', svar: 36 } ] },
    { rubrik: 'Beräkna med uppställning', logg: 'sub-metoder:uppstallning', rader: [
      { typ: 'enkel', vansterText: '3838 − 1797 =', svar: 2041 },
      { typ: 'enkel', vansterText: '6,7 − 3,62 =', svar: 3.08 },
      { typ: 'enkel', vansterText: '5003 − 2468 =', svar: 2535 } ] },
    { rubrik: 'Beräkna med metoden addition bakifrån', logg: 'sub-metoder:bakifran', rader: [
      { typ: 'mellan', vansterText: '116 − 73 =', mellan: '27 + 16', svar: 43 },
      { typ: 'mellan', vansterText: '268 − 198 =', mellan: '2 + 68', svar: 70 },
      { typ: 'mellan', vansterText: '10,6 − 7,3 =', mellan: '0,7 + 2,6', svar: 3.3 } ] },
    { rubrik: 'Beräkna med metoden öka och minska lika', logg: 'sub-metoder:okaminska', rader: [
      { typ: 'mellan', vansterText: '638 − 396 =', mellan: '642 − 400', svar: 242 },
      { typ: 'mellan', vansterText: '704 − 488 =', mellan: '716 − 500', svar: 216 },
      { typ: 'mellan', vansterText: '99,2 − 10,8 =', mellan: '99,4 − 11', svar: 88.4 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'prio-samband:rakna', rader: [
      { typ: 'lucka', text: '77,3 − __ = 57,7', svar: 19.6 },
      { typ: 'lucka', text: '__ − 66,5 = 57,9', svar: 124.4 },
      { typ: 'lucka', text: '678,3 − __ = 59,7', svar: 618.6 },
      { typ: 'lucka', text: '__ − 706,5 = 157,9', svar: 864.4 } ] },
    { rubrik: '', logg: 'sub-rakna:rakna', rader: [
      { typ: 'text', fraga: 'Välj metod och beräkna: 92 − 47 =', svar: 45 },
      { typ: 'text', fraga: 'Välj metod och beräkna: 5 − 1,4 =', svar: 3.6 },
      { typ: 'text', fraga: 'Välj metod och beräkna: 1000 − 365 =', svar: 635 },
      { typ: 'text', fraga: 'Välj metod och beräkna: 8,3 − 2,75 =', svar: 5.55 } ] }
  ],
  '2B': [
    { rubrik: 'Beräkna', logg: 'sub-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Differensen mellan 93 och 47', svar: 46 },
      { typ: 'text', fraga: 'Hur mycket större är 71 än 46?', svar: 25 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'sub-begrepp:rakna', rader: [
      { typ: 'lucka', text: '87 = 50 + __', svar: 37 },
      { typ: 'lucka', text: '100 = 58 + __', svar: 42 } ] },
    { rubrik: 'Beräkna med uppställning', logg: 'sub-metoder:uppstallning', rader: [
      { typ: 'enkel', vansterText: '4726 − 2859 =', svar: 1867 },
      { typ: 'enkel', vansterText: '8,4 − 5,73 =', svar: 2.67 },
      { typ: 'enkel', vansterText: '6002 − 3547 =', svar: 2455 } ] },
    { rubrik: 'Beräkna med metoden addition bakifrån', logg: 'sub-metoder:bakifran', rader: [
      { typ: 'mellan', vansterText: '124 − 86 =', mellan: '14 + 24', svar: 38 },
      { typ: 'mellan', vansterText: '352 − 297 =', mellan: '3 + 52', svar: 55 },
      { typ: 'mellan', vansterText: '12,4 − 8,6 =', mellan: '1,4 + 2,4', svar: 3.8 } ] },
    { rubrik: 'Beräkna med metoden öka och minska lika', logg: 'sub-metoder:okaminska', rader: [
      { typ: 'mellan', vansterText: '527 − 297 =', mellan: '530 − 300', svar: 230 },
      { typ: 'mellan', vansterText: '812 − 395 =', mellan: '817 − 400', svar: 417 },
      { typ: 'mellan', vansterText: '76,3 − 12,9 =', mellan: '76,4 − 13', svar: 63.4 } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'prio-samband:rakna', rader: [
      { typ: 'lucka', text: '85,4 − __ = 46,8', svar: 38.6 },
      { typ: 'lucka', text: '__ − 54,7 = 68,3', svar: 123 },
      { typ: 'lucka', text: '523,6 − __ = 87,9', svar: 435.7 },
      { typ: 'lucka', text: '__ − 615,8 = 246,7', svar: 862.5 } ] },
    { rubrik: '', logg: 'sub-rakna:rakna', rader: [
      { typ: 'text', fraga: 'Välj metod och beräkna: 83 − 37 =', svar: 46 },
      { typ: 'text', fraga: 'Välj metod och beräkna: 7 − 2,6 =', svar: 4.4 },
      { typ: 'text', fraga: 'Välj metod och beräkna: 1000 − 478 =', svar: 522 },
      { typ: 'text', fraga: 'Välj metod och beräkna: 9,2 − 3,85 =', svar: 5.35 } ] }
  ],
  '3A': [
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'På en skola går 128 elever i årskurs 7 och 115 elever i årskurs 8. Hur många elever är det tillsammans? <em>Svara i antal elever (st).</em>', svar: 243, enhet: 'st' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'En buss har 54 sittplatser. 37 av dem är upptagna. Hur många platser är lediga? <em>Svara i antal (st).</em>', svar: 17, enhet: 'st' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'Anna sparar 45 kr i januari och 68 kr i februari. Hur mycket har hon sparat totalt? <em>Svara i kronor (kr).</em>', svar: 113, enhet: 'kr' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett paket mjölk kostar 14 kr. Du betalar med en 50-lapp. Hur mycket får du tillbaka? <em>Svara i kronor (kr).</em>', svar: 36, enhet: 'kr' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett bibliotek lånade ut 156 böcker på måndagen och 138 på tisdagen. Hur många böcker lånades ut totalt? <em>Svara i antal (st).</em>', svar: 294, enhet: 'st' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'En vattentank rymmer 200 liter. 85 liter har använts. Hur mycket vatten finns kvar? <em>Svara i liter (l).</em>', svar: 115, enhet: 'l' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'På en cykeltur åker Ali 17 km före lunch och 23 km efter lunch. Hur långt cyklar han totalt? <em>Svara i kilometer (km).</em>', svar: 40, enhet: 'km' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'En klass har 250 kr i klasskassan. De köper bollar för 175 kr. Hur mycket finns kvar? <em>Svara i kronor (kr).</em>', svar: 75, enhet: 'kr' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett flygplan flyger på 900 meters höjd och sjunker sedan 350 meter. På vilken höjd är planet nu? <em>Svara i meter (m).</em>', svar: 550, enhet: 'm' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'I en simhall simmar 34 barn och 28 vuxna. Hur många personer simmar totalt? <em>Svara i antal (st).</em>', svar: 62, enhet: 'st' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett fullsatt tåg har 320 platser. Vid en station stiger 145 personer av. Hur många är kvar ombord? <em>Svara i antal (st).</em>', svar: 175, enhet: 'st' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'Elin läser 48 sidor på lördagen och 57 sidor på söndagen. Hur många sidor läser hon under helgen? <em>Svara i antal sidor (st).</em>', svar: 105, enhet: 'st' } ] }
  ],
  '3B': [
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'På en skola går 137 elever i årskurs 8 och 124 elever i årskurs 9. Hur många elever är det tillsammans? <em>Svara i antal elever (st).</em>', svar: 261, enhet: 'st' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'En buss har 62 sittplatser. 48 av dem är upptagna. Hur många platser är lediga? <em>Svara i antal (st).</em>', svar: 14, enhet: 'st' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'Omar sparar 57 kr i mars och 76 kr i april. Hur mycket har han sparat totalt? <em>Svara i kronor (kr).</em>', svar: 133, enhet: 'kr' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'En glass kostar 23 kr. Du betalar med en 100-lapp. Hur mycket får du tillbaka? <em>Svara i kronor (kr).</em>', svar: 77, enhet: 'kr' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett bibliotek lånade ut 167 böcker på onsdagen och 149 på torsdagen. Hur många böcker lånades ut totalt? <em>Svara i antal (st).</em>', svar: 316, enhet: 'st' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'En vattentank rymmer 300 liter. 125 liter har använts. Hur mycket vatten finns kvar? <em>Svara i liter (l).</em>', svar: 175, enhet: 'l' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'På en cykeltur åker Lisa 19 km före lunch och 26 km efter lunch. Hur långt cyklar hon totalt? <em>Svara i kilometer (km).</em>', svar: 45, enhet: 'km' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'En klass har 300 kr i klasskassan. De köper spel för 185 kr. Hur mycket finns kvar? <em>Svara i kronor (kr).</em>', svar: 115, enhet: 'kr' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett flygplan flyger på 1200 meters höjd och sjunker sedan 450 meter. På vilken höjd är planet nu? <em>Svara i meter (m).</em>', svar: 750, enhet: 'm' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'I en simhall simmar 41 barn och 37 vuxna. Hur många personer simmar totalt? <em>Svara i antal (st).</em>', svar: 78, enhet: 'st' } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett fullsatt tåg har 410 platser. Vid en station stiger 165 personer av. Hur många är kvar ombord? <em>Svara i antal (st).</em>', svar: 245, enhet: 'st' } ] },
    { rubrik: '', logg: 'add-problem:problem', rader: [
      { typ: 'problem', fraga: 'Leo läser 63 sidor på lördagen och 49 sidor på söndagen. Hur många sidor läser han under helgen? <em>Svara i antal sidor (st).</em>', svar: 112, enhet: 'st' } ] }
  ],
  '4A': [
    { rubrik: '', logg: 'add-metoder:uppstallning', rader: [
      { typ: 'valruta', fraga: 'Rasmus räknade 45,8 + 8,25 = 12,83. Vilket är det rätta svaret?', alt: ['A) 53,05', 'B) 54,05', 'C) 12,83', 'D) 54,5'], ratt: ['B) 54,05'] } ] },
    { rubrik: 'Du vet att 89,8 + 8,79 = 98,59. Vad är då', logg: 'prio-samband:rakna', rader: [
      { typ: 'enkel', vansterText: '98,59 − 8,79 =', svar: 89.8 },
      { typ: 'enkel', vansterText: '98,59 − 89,8 =', svar: 8.79 },
      { typ: 'enkel', vansterText: '8,79 + 89,8 =', svar: 98.59 } ] },
    { rubrik: '', logg: 'add-begrepp:begrepp', rader: [
      { typ: 'tvatal', fraga: 'Summan av två tal är 50 och differensen är 12. Vilka är talen?', tal: [31, 19] } ] },
    { rubrik: 'Använd siffrorna 2, 5, 7 och 9 en gång var i ▢▢ − ▢▢.', logg: 'sub-rakna:rakna', rader: [
      { typ: 'text', fraga: 'Vilken är den största differensen du kan få?', svar: 72 },
      { typ: 'text', fraga: 'Vilken är den minsta differensen som är större än 0?', svar: 13 } ] },
    { rubrik: 'Beräkna. Räkna ihop de termer som är lätta att räkna ihop först.', logg: 'prio-lagar:kommutativa', rader: [
      { typ: 'enkel', vansterText: '48 − 17 + 52 − 33 =', svar: 50 },
      { typ: 'enkel', vansterText: '7,5 + 2,8 − 1,5 − 0,8 =', svar: 8 } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'Moa har 500 kr. Hon köper en bok för 189 kr och en penna för 27,50 kr. Hur mycket har hon kvar?', svar: 283.5, enhet: 'kr' } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'prio-samband:rakna', rader: [
      { typ: 'lucka', text: '__ − 45 + 12 = 80', svar: 113 },
      { typ: 'lucka', text: '250 − __ − 75 = 100', svar: 75 } ] }
  ],
  '4B': [
    { rubrik: '', logg: 'add-metoder:uppstallning', rader: [
      { typ: 'valruta', fraga: 'Ida räknade 36,7 + 5,48 = 9,15. Vilket är det rätta svaret?', alt: ['A) 41,18', 'B) 9,15', 'C) 42,18', 'D) 42,8'], ratt: ['C) 42,18'] } ] },
    { rubrik: 'Du vet att 67,4 + 5,86 = 73,26. Vad är då', logg: 'prio-samband:rakna', rader: [
      { typ: 'enkel', vansterText: '73,26 − 5,86 =', svar: 67.4 },
      { typ: 'enkel', vansterText: '73,26 − 67,4 =', svar: 5.86 },
      { typ: 'enkel', vansterText: '5,86 + 67,4 =', svar: 73.26 } ] },
    { rubrik: '', logg: 'add-begrepp:begrepp', rader: [
      { typ: 'tvatal', fraga: 'Summan av två tal är 64 och differensen är 18. Vilka är talen?', tal: [41, 23] } ] },
    { rubrik: 'Använd siffrorna 1, 4, 6 och 8 en gång var i ▢▢ − ▢▢.', logg: 'sub-rakna:rakna', rader: [
      { typ: 'text', fraga: 'Vilken är den största differensen du kan få?', svar: 72 },
      { typ: 'text', fraga: 'Vilken är den minsta differensen som är större än 0?', svar: 13 } ] },
    { rubrik: 'Beräkna. Räkna ihop de termer som är lätta att räkna ihop först.', logg: 'prio-lagar:kommutativa', rader: [
      { typ: 'enkel', vansterText: '71 − 24 + 29 − 16 =', svar: 60 },
      { typ: 'enkel', vansterText: '8,6 + 3,7 − 1,6 − 0,7 =', svar: 10 } ] },
    { rubrik: '', logg: 'sub-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ali har 300 kr. Han köper en tröja för 145 kr och en mössa för 38,50 kr. Hur mycket har han kvar?', svar: 116.5, enhet: 'kr' } ] },
    { rubrik: 'Vilket tal saknas?', logg: 'prio-samband:rakna', rader: [
      { typ: 'lucka', text: '__ − 38 + 15 = 70', svar: 93 },
      { typ: 'lucka', text: '400 − __ − 120 = 150', svar: 130 } ] }
  ]
};

/* ═════════════ MOMENT 2 MULTIPLIKATION ═════════════ */
var MULT = {
  '1A': [
    { rubrik: 'Beräkna', logg: 'mult-tabell:rakna', rader: [
      { typ: 'enkel', vansterText: '7 · 8 =', svar: 56 },
      { typ: 'enkel', vansterText: '9 · 6 =', svar: 54 },
      { typ: 'enkel', vansterText: '12 · 4 =', svar: 48 } ] },
    { rubrik: '', logg: 'mult-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Beräkna produkten av 6 och 15.', svar: 90 },
      { typ: 'lucka', text: '7 · __ = 63', svar: 9 } ] },
    { rubrik: 'Beräkna med talsorterna var för sig', mellanled: 'kravt', logg: 'mult-metoder:talsorterna', rader: [
      { typ: 'mellan', vansterText: '67 · 5 =', mellan: '300 + 35|60 · 5 + 7 · 5', svar: 335 },
      { typ: 'mellan', vansterText: '346 · 4 =', mellan: '1200 + 160 + 24|300 · 4 + 40 · 4 + 6 · 4', svar: 1384 },
      { typ: 'mellan', vansterText: '872 · 3 =', mellan: '2400 + 210 + 6|800 · 3 + 70 · 3 + 2 · 3', svar: 2616 },
      { typ: 'mellan', vansterText: '2842 · 6 =', mellan: '12000 + 4800 + 240 + 12', svar: 17052 } ] },
    { rubrik: 'Beräkna med uppställning', logg: 'mult-metoder:uppstallning', rader: [
      { typ: 'uppstallning', vansterText: '321 · 4 =', metod: 'mult', svar: 1284 },
      { typ: 'uppstallning', vansterText: '6,24 · 2 =', metod: 'mult', svar: 12.48 },
      { typ: 'uppstallning', vansterText: '1,91 · 7 =', metod: 'mult', svar: 13.37 },
      { typ: 'uppstallning', vansterText: '0,283 · 3 =', metod: 'mult', svar: 0.849 } ] },
    { rubrik: 'Välj metod och beräkna', rader: [
      { typ: 'enkel', vansterText: '5 · 46 =', svar: 230, logg: 'mult-metoder:dubbla' },
      { typ: 'enkel', vansterText: '4 · 2,3 =', svar: 9.2, logg: 'mult-metoder:talsorterna' },
      { typ: 'enkel', vansterText: '3 · 1,07 =', svar: 3.21, logg: 'mult-metoder:talsorterna' } ] }
  ],
  '1B': [
    { rubrik: 'Beräkna', logg: 'mult-tabell:rakna', rader: [
      { typ: 'enkel', vansterText: '7 · 9 =', svar: 63 },
      { typ: 'enkel', vansterText: '8 · 4 =', svar: 32 },
      { typ: 'enkel', vansterText: '11 · 6 =', svar: 66 } ] },
    { rubrik: '', logg: 'mult-begrepp:begrepp', rader: [
      { typ: 'text', fraga: 'Beräkna produkten av 4 och 25.', svar: 100 },
      { typ: 'lucka', text: '8 · __ = 56', svar: 7 } ] },
    { rubrik: 'Beräkna med talsorterna var för sig', mellanled: 'kravt', logg: 'mult-metoder:talsorterna', rader: [
      { typ: 'mellan', vansterText: '78 · 4 =', mellan: '280 + 32', svar: 312 },
      { typ: 'mellan', vansterText: '257 · 3 =', mellan: '600 + 150 + 21', svar: 771 },
      { typ: 'mellan', vansterText: '693 · 5 =', mellan: '3000 + 450 + 15', svar: 3465 },
      { typ: 'mellan', vansterText: '3164 · 7 =', mellan: '21000 + 700 + 420 + 28', svar: 22148 } ] },
    { rubrik: 'Beräkna med uppställning', logg: 'mult-metoder:uppstallning', rader: [
      { typ: 'uppstallning', vansterText: '412 · 3 =', metod: 'mult', svar: 1236 },
      { typ: 'uppstallning', vansterText: '5,36 · 2 =', metod: 'mult', svar: 10.72 },
      { typ: 'uppstallning', vansterText: '2,83 · 6 =', metod: 'mult', svar: 16.98 },
      { typ: 'uppstallning', vansterText: '0,174 · 4 =', metod: 'mult', svar: 0.696 } ] },
    { rubrik: 'Välj metod och beräkna', rader: [
      { typ: 'enkel', vansterText: '5 · 64 =', svar: 320, logg: 'mult-metoder:dubbla' },
      { typ: 'enkel', vansterText: '3 · 4,2 =', svar: 12.6, logg: 'mult-metoder:talsorterna' },
      { typ: 'enkel', vansterText: '4 · 2,06 =', svar: 8.24, logg: 'mult-metoder:talsorterna' } ] }
  ],
  '2A': [
    { rubrik: 'Beräkna med uppställning', logg: 'mult-metoder:uppstallning-stora', rader: [
      { typ: 'uppstallning', vansterText: '67 · 23 =', metod: 'mult', svar: 1541 },
      { typ: 'uppstallning', vansterText: '36 · 62 =', metod: 'mult', svar: 2232 },
      { typ: 'uppstallning', vansterText: '348 · 52 =', metod: 'mult', svar: 18096 },
      { typ: 'uppstallning', vansterText: '582 · 28 =', metod: 'mult', svar: 16296 } ] },
    { rubrik: 'Beräkna genom att dela upp i faktorer', logg: 'mult-metoder:faktorer', rader: [
      { typ: 'flerled', vansterText: '25 · 24', led: [{ visa: '25 · 4 · 6' }, { visa: '100 · 6' }, { svar: 600 }] },
      { typ: 'flerled', vansterText: '5 · 18', led: [{ visa: '5 · 2 · 9' }, { visa: '10 · 9' }, { svar: 90 }] },
      { typ: 'flerled', vansterText: '15 · 8', led: [{ visa: '15 · 2 · 4' }, { visa: '30 · 4' }, { svar: 120 }] } ] },
    { rubrik: 'Beräkna med dubbla och halvera', mellanled: 'kravt', logg: 'mult-metoder:dubbla', rader: [
      { typ: 'mellan', vansterText: '3 · 16 =', mellan: '6·8', svar: 48 },
      { typ: 'mellan', vansterText: '5 · 28 =', mellan: '10·14', svar: 140 },
      { typ: 'mellan', vansterText: '4 · 18 =', mellan: '8·9', svar: 72 },
      { typ: 'mellan', vansterText: '6,8 · 5 =', mellan: '3,4·10', svar: 34 },
      { typ: 'mellan', vansterText: '4,28 · 5 =', mellan: '2,14·10', svar: 21.4 } ] },
    { rubrik: 'Beräkna med kompensationsmetoden', logg: 'mult-metoder:kompensation', rader: [
      { typ: 'flerled', vansterText: '29 · 4', led: [{ visa: '30 · 4 − 1 · 4' }, { visa: '120 − 4' }, { svar: 116 }] },
      { typ: 'flerled', vansterText: '21 · 8', led: [{ visa: '20 · 8 + 1 · 8' }, { visa: '160 + 8' }, { svar: 168 }] },
      { typ: 'flerled', vansterText: '98 · 3', led: [{ visa: '100 · 3 − 2 · 3' }, { visa: '300 − 6' }, { svar: 294 }] } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Du vet att 13 · 5 = 65. Vad är då 1,3 · 5?', svar: 6.5, logg: 'prio-samband:rakna' },
      { typ: 'text', fraga: 'Välj metod och beräkna: 25 · 12 =', svar: 300, logg: 'mult-metoder:dubbla' },
      { typ: 'text', fraga: 'Välj metod och beräkna: 6 · 175 =', svar: 1050, logg: 'mult-metoder:talsorterna' } ] }
  ],
  '2B': [
    { rubrik: 'Beräkna med uppställning', logg: 'mult-metoder:uppstallning-stora', rader: [
      { typ: 'uppstallning', vansterText: '58 · 34 =', metod: 'mult', svar: 1972 },
      { typ: 'uppstallning', vansterText: '47 · 26 =', metod: 'mult', svar: 1222 },
      { typ: 'uppstallning', vansterText: '263 · 43 =', metod: 'mult', svar: 11309 },
      { typ: 'uppstallning', vansterText: '734 · 38 =', metod: 'mult', svar: 27892 } ] },
    { rubrik: 'Beräkna genom att dela upp i faktorer', logg: 'mult-metoder:faktorer', rader: [
      { typ: 'flerled', vansterText: '50 · 14', led: [{ visa: '50 · 2 · 7' }, { visa: '100 · 7' }, { svar: 700 }] },
      { typ: 'flerled', vansterText: '5 · 16', led: [{ visa: '5 · 2 · 8' }, { visa: '10 · 8' }, { svar: 80 }] },
      { typ: 'flerled', vansterText: '35 · 4', led: [{ visa: '35 · 2 · 2' }, { visa: '70 · 2' }, { svar: 140 }] } ] },
    { rubrik: 'Beräkna med dubbla och halvera', mellanled: 'kravt', logg: 'mult-metoder:dubbla', rader: [
      { typ: 'mellan', vansterText: '3 · 14 =', mellan: '6 · 7', svar: 42 },
      { typ: 'mellan', vansterText: '5 · 36 =', mellan: '10 · 18', svar: 180 },
      { typ: 'mellan', vansterText: '4 · 22 =', mellan: '8 · 11', svar: 88 },
      { typ: 'mellan', vansterText: '7,4 · 5 =', mellan: '3,7 · 10', svar: 37 },
      { typ: 'mellan', vansterText: '6,42 · 5 =', mellan: '3,21 · 10', svar: 32.1 } ] },
    { rubrik: 'Beräkna med kompensationsmetoden', logg: 'mult-metoder:kompensation', rader: [
      { typ: 'flerled', vansterText: '39 · 3', led: [{ visa: '40 · 3 − 1 · 3' }, { visa: '120 − 3' }, { svar: 117 }] },
      { typ: 'flerled', vansterText: '51 · 6', led: [{ visa: '50 · 6 + 1 · 6' }, { visa: '300 + 6' }, { svar: 306 }] },
      { typ: 'flerled', vansterText: '99 · 4', led: [{ visa: '100 · 4 − 1 · 4' }, { visa: '400 − 4' }, { svar: 396 }] } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Du vet att 17 · 4 = 68. Vad är då 1,7 · 4?', svar: 6.8, logg: 'prio-samband:rakna' },
      { typ: 'text', fraga: 'Välj metod och beräkna: 5 · 48 =', svar: 240, logg: 'mult-metoder:dubbla' },
      { typ: 'text', fraga: 'Välj metod och beräkna: 7 · 165 =', svar: 1155, logg: 'mult-metoder:talsorterna' } ] }
  ],
  '3A': [
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En kartong rymmer 8 burkar. Hur många burkar är det i 7 kartonger? <em>Svara i antal burkar (st).</em>', svar: 56, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett lag tränar 3 gånger i veckan, 90 minuter varje gång. Hur många minuter tränar de på en vecka? <em>Svara i minuter (min).</em>', svar: 270, enhet: 'min' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'I en biosalong finns 12 rader med 9 stolar i varje. Hur många stolar finns det? <em>Svara i antal stolar (st).</em>', svar: 108, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En godispåse innehåller 6 kolor. Hur många kolor är det i 9 påsar? <em>Svara i antal (st).</em>', svar: 54, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En förpackning väger 250 gram. Hur mycket väger 4 förpackningar? <em>Svara i gram (g).</em>', svar: 1000, enhet: 'g' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En affär säljer läsk i backar med 24 flaskor. Hur många flaskor är det i 5 backar? <em>Svara i antal flaskor (st).</em>', svar: 120, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'Varje elev behöver 3 pennor. Hur många pennor behövs till 25 elever? <em>Svara i antal (st).</em>', svar: 75, enhet: 'st' } ] }
  ],
  '3B': [
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En kartong rymmer 12 burkar. Hur många burkar är det i 7 kartonger? <em>Svara i antal burkar (st).</em>', svar: 84, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett lag tränar 4 gånger i veckan, 75 minuter varje gång. Hur många minuter tränar de på en vecka? <em>Svara i minuter (min).</em>', svar: 300, enhet: 'min' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'I en aula finns 14 rader med 8 stolar i varje. Hur många stolar finns det? <em>Svara i antal stolar (st).</em>', svar: 112, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En godispåse innehåller 8 kolor. Hur många kolor är det i 7 påsar? <em>Svara i antal (st).</em>', svar: 56, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En förpackning väger 350 gram. Hur mycket väger 3 förpackningar? <em>Svara i gram (g).</em>', svar: 1050, enhet: 'g' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'En affär säljer vatten i backar med 12 flaskor. Hur många flaskor är det i 9 backar? <em>Svara i antal flaskor (st).</em>', svar: 108, enhet: 'st' } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'Varje elev behöver 4 suddgummin. Hur många suddgummin behövs till 28 elever? <em>Svara i antal (st).</em>', svar: 112, enhet: 'st' } ] }
  ],
  '4A': [
    { rubrik: 'Beräkna med dubbelparentes', logg: 'mult-metoder:termer', rader: [
      { typ: 'flerled', vansterText: '21 · 19', led: [{ visa: '(20 + 1) · (20 − 1)' }, { visa: '400 − 20 + 20 − 1' }, { svar: 399 }] },
      { typ: 'flerled', vansterText: '31 · 29', led: [{ visa: '(30 + 1) · (30 − 1)' }, { visa: '900 − 30 + 30 − 1' }, { svar: 899 }] } ] },
    { rubrik: '', logg: 'mult-metoder:talsorterna', rader: [
      { typ: 'valruta', fraga: 'Noah räknade 37 · 4 = 128. Vilket är det rätta svaret?', alt: ['A) 128', 'B) 1228', 'C) 148', 'D) 154'], ratt: ['C) 148'] } ] },
    { rubrik: 'Sätt ut decimaltecknet i svaret', logg: 'mult-metoder:uppstallning', rader: [
      { typ: 'lucka', text: '3,6 · 7 = __  (siffrorna i svaret är 2 5 2)', svar: 25.2 },
      { typ: 'lucka', text: '0,45 · 8 = __  (siffrorna i svaret är 3 6)', svar: 3.6 } ] },
    { rubrik: '', logg: 'mult-begrepp:rakna', rader: [
      { typ: 'uttryck', fraga: 'Skriv 36 som en produkt av tre faktorer som alla är större än 1.', svar: '2 · 2 · 9', accept: ['2·2·9', '2·3·6', '2·6·3', '2·9·2', '3·2·6', '3·3·4', '3·4·3', '3·6·2', '4·3·3', '6·2·3', '6·3·2', '9·2·2'] } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'Klassen säljer 48 korvar för 15 kr styck. Korvarna kostade 360 kr att köpa in. Hur stor blir vinsten?', svar: 360, enhet: 'kr' } ] },
    { rubrik: 'Du vet att 24 · 15 = 360. Vad är då', rader: [
      { typ: 'enkel', vansterText: '24 · 16 =', svar: 384, logg: 'prio-lagar:distributiva' },
      { typ: 'enkel', vansterText: '12 · 15 =', svar: 180, logg: 'mult-metoder:dubbla' },
      { typ: 'enkel', vansterText: '24 · 1,5 =', svar: 36, logg: 'prio-samband:rakna' } ] }
  ],
  '4B': [
    { rubrik: 'Beräkna med dubbelparentes', logg: 'mult-metoder:termer', rader: [
      { typ: 'flerled', vansterText: '41 · 39', led: [{ visa: '(40 + 1) · (40 − 1)' }, { visa: '1600 − 40 + 40 − 1' }, { svar: 1599 }] },
      { typ: 'flerled', vansterText: '22 · 18', led: [{ visa: '(20 + 2) · (20 − 2)' }, { visa: '400 − 40 + 40 − 4' }, { svar: 396 }] } ] },
    { rubrik: '', logg: 'mult-metoder:talsorterna', rader: [
      { typ: 'valruta', fraga: 'Elin räknade 46 · 3 = 1218. Vilket är det rätta svaret?', alt: ['A) 1218', 'B) 134', 'C) 118', 'D) 138'], ratt: ['D) 138'] } ] },
    { rubrik: 'Sätt ut decimaltecknet i svaret', logg: 'mult-metoder:uppstallning', rader: [
      { typ: 'lucka', text: '4,7 · 6 = __  (siffrorna i svaret är 2 8 2)', svar: 28.2 },
      { typ: 'lucka', text: '0,35 · 6 = __  (siffrorna i svaret är 2 1)', svar: 2.1 } ] },
    { rubrik: '', logg: 'mult-begrepp:rakna', rader: [
      { typ: 'uttryck', fraga: 'Skriv 42 som en produkt av tre faktorer som alla är större än 1.', svar: '2 · 3 · 7', accept: ['2·3·7', '2·7·3', '3·2·7', '3·7·2', '7·2·3', '7·3·2'] } ] },
    { rubrik: '', logg: 'mult-problem:problem', rader: [
      { typ: 'problem', fraga: 'Klassen säljer 36 bullar för 12 kr styck. Bullarna kostade 180 kr att köpa in. Hur stor blir vinsten?', svar: 252, enhet: 'kr' } ] },
    { rubrik: 'Du vet att 18 · 25 = 450. Vad är då', rader: [
      { typ: 'enkel', vansterText: '18 · 26 =', svar: 468, logg: 'prio-lagar:distributiva' },
      { typ: 'enkel', vansterText: '9 · 25 =', svar: 225, logg: 'mult-metoder:dubbla' },
      { typ: 'enkel', vansterText: '18 · 2,5 =', svar: 45, logg: 'prio-samband:rakna' } ] }
  ]
};

/* ═════════════ MOMENT 3 DIVISION ═════════════ */
var DIV = {
  '1A': [
    { rubrik: 'Beräkna', logg: 'div-tabell:rakna', rader: [
      { typ: 'brak', taljare: '56', namnare: '7', svar: 8 },
      { typ: 'brak', taljare: '63', namnare: '9', svar: 7 },
      { typ: 'brak', taljare: '54', namnare: '6', svar: 9 } ] },
    { rubrik: '', logg: 'div-begrepp:begrepp', rader: [
      { typ: 'valruta', fraga: 'Vad kallas 5 i 45 / 9 = 5?', alt: ['A) täljare', 'B) nämnare', 'C) kvot'], ratt: ['C) kvot'] },
      { typ: 'text', fraga: 'Beräkna kvoten av 84 och 4.', svar: 21 } ] },
    { rubrik: 'Kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '84,6', namnare: '3', svar: 28.2 },
      { typ: 'brak', taljare: '96', namnare: '2', svar: 48 },
      { typ: 'brak', taljare: '8,72', namnare: '4', svar: 2.18 },
      { typ: 'brak', taljare: '935', namnare: '5', svar: 187 } ] },
    { rubrik: 'Kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '24,5', namnare: '5', svar: 4.9 },
      { typ: 'brak', taljare: '13,2', namnare: '6', svar: 2.2 },
      { typ: 'brak', taljare: '4096', namnare: '8', svar: 512 },
      { typ: 'brak', taljare: '4,212', namnare: '9', svar: 0.468 } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Du vet att 8 · 12 = 96. Vad är då 96 / 8?', svar: 12, logg: 'prio-samband:rakna' },
      { typ: 'brak', fraga: 'Beräkna med kort division:', taljare: '2406', namnare: '6', svar: 401, logg: 'div-metoder:kort' },
      { typ: 'valruta', fraga: 'Går 4536 att dela jämnt med 9?', alt: ['Ja', 'Nej'], ratt: ['Ja'], logg: 'div-begrepp:rakna' } ] }
  ],
  '1B': [
    { rubrik: 'Beräkna', logg: 'div-tabell:rakna', rader: [
      { typ: 'brak', taljare: '42', namnare: '7', svar: 6 },
      { typ: 'brak', taljare: '81', namnare: '9', svar: 9 },
      { typ: 'brak', taljare: '32', namnare: '4', svar: 8 } ] },
    { rubrik: '', logg: 'div-begrepp:begrepp', rader: [
      { typ: 'valruta', fraga: 'Vad kallas 7 i 56 / 7 = 8?', alt: ['A) kvot', 'B) nämnare', 'C) täljare'], ratt: ['B) nämnare'] },
      { typ: 'text', fraga: 'Beräkna kvoten av 96 och 3.', svar: 32 } ] },
    { rubrik: 'Kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '75,3', namnare: '3', svar: 25.1 },
      { typ: 'brak', taljare: '78', namnare: '2', svar: 39 },
      { typ: 'brak', taljare: '9,68', namnare: '4', svar: 2.42 },
      { typ: 'brak', taljare: '845', namnare: '5', svar: 169 } ] },
    { rubrik: 'Kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '31,5', namnare: '5', svar: 6.3 },
      { typ: 'brak', taljare: '16,8', namnare: '6', svar: 2.8 },
      { typ: 'brak', taljare: '3576', namnare: '8', svar: 447 },
      { typ: 'brak', taljare: '5,103', namnare: '9', svar: 0.567 } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Du vet att 7 · 14 = 98. Vad är då 98 / 7?', svar: 14, logg: 'prio-samband:rakna' },
      { typ: 'brak', fraga: 'Beräkna med kort division:', taljare: '3618', namnare: '6', svar: 603, logg: 'div-metoder:kort' },
      { typ: 'valruta', fraga: 'Går 2735 att dela jämnt med 3?', alt: ['Ja', 'Nej'], ratt: ['Nej'], logg: 'div-begrepp:rakna' } ] }
  ],
  '2A': [
    { rubrik: 'Kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '348', namnare: '4', svar: 87 },
      { typ: 'brak', taljare: '348,8', namnare: '8', svar: 43.6 },
      { typ: 'brak', taljare: '1926', namnare: '5', svar: 385.2 },
      { typ: 'brak', taljare: '152,4', namnare: '8', svar: 19.05 } ] },
    { rubrik: 'Beräkna med kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '2,7', namnare: '5', svar: 0.54 },
      { typ: 'brak', taljare: '3', namnare: '8', svar: 0.375 },
      { typ: 'brak', taljare: '0,4', namnare: '5', svar: 0.08 },
      { typ: 'brak', taljare: '0,6', namnare: '4', svar: 0.15 } ] },
    { rubrik: 'Beräkna med kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '775,2', namnare: '4', svar: 193.8 },
      { typ: 'brak', taljare: '1,85', namnare: '4', svar: 0.4625 },
      { typ: 'brak', taljare: '169', namnare: '13', svar: 13 },
      { typ: 'brak', taljare: '4536', namnare: '14', svar: 324 } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Du vet att 2406 / 6 = 401. Vad är då 24,06 / 6?', svar: 4.01, logg: 'prio-samband:rakna' },
      { typ: 'brak', fraga: 'Beräkna med kort division:', taljare: '116', namnare: '8', svar: 14.5, logg: 'div-metoder:kort' },
      { typ: 'lucka', text: '__ / 4 = 2,5', svar: 10, logg: 'prio-samband:rakna' } ] }
  ],
  '2B': [
    { rubrik: 'Kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '276', namnare: '4', svar: 69 },
      { typ: 'brak', taljare: '265,6', namnare: '8', svar: 33.2 },
      { typ: 'brak', taljare: '2143', namnare: '5', svar: 428.6 },
      { typ: 'brak', taljare: '176,4', namnare: '8', svar: 22.05 } ] },
    { rubrik: 'Beräkna med kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '3,8', namnare: '5', svar: 0.76 },
      { typ: 'brak', taljare: '5', namnare: '8', svar: 0.625 },
      { typ: 'brak', taljare: '0,3', namnare: '5', svar: 0.06 },
      { typ: 'brak', taljare: '0,9', namnare: '4', svar: 0.225 } ] },
    { rubrik: 'Beräkna med kort division', logg: 'div-metoder:kort', rader: [
      { typ: 'brak', taljare: '865,6', namnare: '4', svar: 216.4 },
      { typ: 'brak', taljare: '2,35', namnare: '4', svar: 0.5875 },
      { typ: 'brak', taljare: '204', namnare: '12', svar: 17 },
      { typ: 'brak', taljare: '4410', namnare: '15', svar: 294 } ] },
    { rubrik: '', rader: [
      { typ: 'text', fraga: 'Du vet att 3618 / 6 = 603. Vad är då 36,18 / 6?', svar: 6.03, logg: 'prio-samband:rakna' },
      { typ: 'brak', fraga: 'Beräkna med kort division:', taljare: '132', namnare: '8', svar: 16.5, logg: 'div-metoder:kort' },
      { typ: 'lucka', text: '__ / 5 = 3,4', svar: 17, logg: 'prio-samband:rakna' } ] }
  ],
  '3A': [
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: '72 pennor delas lika i 6 lådor. Hur många pennor blir det i varje låda? <em>Svara i antal (st).</em>', svar: 12, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'En sträcka på 96 km delas i 4 lika långa etapper. Hur lång är varje etapp? <em>Svara i kilometer (km).</em>', svar: 24, enhet: 'km' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: '45 elever delas in i grupper med 5 elever i varje. Hur många grupper blir det? <em>Svara i antal grupper (st).</em>', svar: 9, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: '84 äpplen packas i påsar med 7 äpplen i varje. Hur många påsar behövs? <em>Svara i antal påsar (st).</em>', svar: 12, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Tre pizzor delas i 8 bitar var. Alla bitarna delas sedan lika mellan 6 personer. Hur många bitar får var och en? <em>Svara i antal bitar (st).</em>', svar: 4, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett rep är 7,5 m långt. Det klipps i 3 lika långa bitar. Hur lång blir varje bit?', svar: 2.5, enhet: 'm' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Fem kompisar delar lika på en vinst på 1240 kr. Hur mycket får var och en?', svar: 248, enhet: 'kr' } ] }
  ],
  '3B': [
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: '90 pennor delas lika i 6 lådor. Hur många pennor blir det i varje låda? <em>Svara i antal (st).</em>', svar: 15, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'En sträcka på 108 km delas i 4 lika långa etapper. Hur lång är varje etapp? <em>Svara i kilometer (km).</em>', svar: 27, enhet: 'km' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: '56 elever delas in i grupper med 7 elever i varje. Hur många grupper blir det? <em>Svara i antal grupper (st).</em>', svar: 8, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: '96 äpplen packas i påsar med 8 äpplen i varje. Hur många påsar behövs? <em>Svara i antal påsar (st).</em>', svar: 12, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Fyra pizzor delas i 6 bitar var. Alla bitarna delas sedan lika mellan 8 personer. Hur många bitar får var och en? <em>Svara i antal bitar (st).</em>', svar: 3, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Ett rep är 9,6 m långt. Det klipps i 4 lika långa bitar. Hur lång blir varje bit?', svar: 2.4, enhet: 'm' } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Sex kompisar delar lika på en vinst på 1470 kr. Hur mycket får var och en?', svar: 245, enhet: 'kr' } ] }
  ],
  '4A': [
    { rubrik: 'Beräkna med lång division', logg: 'div-metoder:lang', rader: [
      { typ: 'brak', taljare: '672', namnare: '12', svar: 56 },
      { typ: 'brak', taljare: '1035', namnare: '15', svar: 69 } ] },
    { rubrik: '', logg: 'div-metoder:kort', rader: [
      { typ: 'valruta', fraga: 'Leo räknade 8,4 / 4 = 21. Vilket är det rätta svaret?', alt: ['A) 21', 'B) 0,21', 'C) 2,4', 'D) 2,1'], ratt: ['D) 2,1'] } ] },
    { rubrik: '', logg: 'prio-samband:rakna', rader: [
      { typ: 'text', fraga: 'Jag tänker på ett tal. Jag dividerar det med 6 och får 4,5. Vilket är talet?', svar: 27 } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'text', fraga: 'En buss tar 48 personer. Hur många bussar behövs för 250 elever?', svar: 6, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-begrepp:begrepp', rader: [
      { typ: 'tvatal', fraga: 'Produkten av två tal är 36 och kvoten är 4. Vilka är talen?', tal: [12, 3] } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Fyra kompisar köper en pizza för 136 kr och läsk för 64 kr. De delar lika på kostnaden. Hur mycket betalar var och en?', svar: 50, enhet: 'kr' } ] },
    { rubrik: '', logg: 'div-begrepp:begrepp', rader: [
      { typ: 'valruta', fraga: 'Vilken kvot är störst? Svara utan att räkna.', alt: ['A) 96 / 6', 'B) 96 / 4', 'C) 96 / 2', 'D) 96 / 3'], ratt: ['C) 96 / 2'] } ] }
  ],
  '4B': [
    { rubrik: 'Beräkna med lång division', logg: 'div-metoder:lang', rader: [
      { typ: 'brak', taljare: '728', namnare: '14', svar: 52 },
      { typ: 'brak', taljare: '1088', namnare: '16', svar: 68 } ] },
    { rubrik: '', logg: 'div-metoder:kort', rader: [
      { typ: 'valruta', fraga: 'Mia räknade 9,6 / 3 = 32. Vilket är det rätta svaret?', alt: ['A) 0,32', 'B) 3,2', 'C) 3,6', 'D) 32'], ratt: ['B) 3,2'] } ] },
    { rubrik: '', logg: 'prio-samband:rakna', rader: [
      { typ: 'text', fraga: 'Jag tänker på ett tal. Jag dividerar det med 8 och får 3,5. Vilket är talet?', svar: 28 } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'text', fraga: 'En båt tar 35 personer. Hur många turer behövs för 160 personer?', svar: 5, enhet: 'st' } ] },
    { rubrik: '', logg: 'div-begrepp:begrepp', rader: [
      { typ: 'tvatal', fraga: 'Produkten av två tal är 50 och kvoten är 2. Vilka är talen?', tal: [10, 5] } ] },
    { rubrik: '', logg: 'div-problem:problem', rader: [
      { typ: 'problem', fraga: 'Fem kompisar köper biobiljetter för 475 kr och popcorn för 125 kr. De delar lika på kostnaden. Hur mycket betalar var och en?', svar: 120, enhet: 'kr' } ] },
    { rubrik: '', logg: 'div-begrepp:begrepp', rader: [
      { typ: 'valruta', fraga: 'Vilken kvot är minst? Svara utan att räkna.', alt: ['A) 120 / 3', 'B) 120 / 8', 'C) 120 / 5', 'D) 120 / 4'], ratt: ['B) 120 / 8'] } ] }
  ]
};

/* ═════════════ MOMENT 4 PRIORITERINGSREGELN ═════════════ */
var PRIO = {
  '1A': [
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '2 + 5 · 6 =', mellan: '2+30', svar: 32 },
      { typ: 'mellan', vansterText: '(12 + 8) · 4 − 3 =', mellan: '80-3', svar: 77 },
      { typ: 'mellan', vansterText: '7 · 3 + 4 · 2 =', mellan: '21+8', svar: 29 },
      { typ: 'mellan', vansterText: '27 / 3 − 3 · 2 =', mellan: '9-6', svar: 3 } ] },
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '12 − 2 · 3 + 8 / 2 =', mellan: '12-6+4', svar: 10 },
      { typ: 'mellan', vansterText: '(32 − 8) / (4 + 6) =', mellan: '24/10', svar: 2.4 },
      { typ: 'mellan', vansterText: '32 − 8 / 4 + 6 =', mellan: '32-2+6', svar: 36 },
      { typ: 'mellan', vansterText: '(9 − 4) / 2 + 7 =', mellan: '2,5+7', svar: 9.5 } ] },
    { rubrik: 'Räkna smart. Byt ordning på termerna eller faktorerna.', rader: [
      { typ: 'mellan', vansterText: '17 + 46 + 3 =', mellan: '20 + 46', svar: 66, logg: 'prio-lagar:kommutativa' },
      { typ: 'mellan', vansterText: '4 · 37 · 25 =', mellan: '100 · 37', svar: 3700, logg: 'prio-lagar:associativa' },
      { typ: 'mellan', vansterText: '5 · 13 · 2 =', mellan: '10 · 13', svar: 130, logg: 'prio-lagar:associativa' } ] },
    { rubrik: 'Vilket tal ska stå i rutan?', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'lucka', text: '__ + 4 · 5 = 26', svar: 6 },
      { typ: 'lucka', text: '30 − __ · 4 = 10', svar: 5 } ] }
  ],
  '1B': [
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '3 + 4 · 7 =', mellan: '3 + 28', svar: 31 },
      { typ: 'mellan', vansterText: '(15 + 5) · 3 − 4 =', mellan: '60 − 4', svar: 56 },
      { typ: 'mellan', vansterText: '6 · 4 + 3 · 5 =', mellan: '24 + 15', svar: 39 },
      { typ: 'mellan', vansterText: '32 / 4 − 2 · 3 =', mellan: '8 − 6', svar: 2 } ] },
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '15 − 3 · 4 + 12 / 3 =', mellan: '15 − 12 + 4', svar: 7 },
      { typ: 'mellan', vansterText: '(28 − 4) / (3 + 5) =', mellan: '24 / 8', svar: 3 },
      { typ: 'mellan', vansterText: '30 − 9 / 3 + 4 =', mellan: '30 − 3 + 4', svar: 31 },
      { typ: 'mellan', vansterText: '(11 − 6) / 2 + 4 =', mellan: '2,5 + 4', svar: 6.5 } ] },
    { rubrik: 'Räkna smart. Byt ordning på termerna eller faktorerna.', rader: [
      { typ: 'mellan', vansterText: '28 + 55 + 2 =', mellan: '30 + 55', svar: 85, logg: 'prio-lagar:kommutativa' },
      { typ: 'mellan', vansterText: '20 · 19 · 5 =', mellan: '100 · 19', svar: 1900, logg: 'prio-lagar:associativa' },
      { typ: 'mellan', vansterText: '2 · 27 · 5 =', mellan: '10 · 27', svar: 270, logg: 'prio-lagar:associativa' } ] },
    { rubrik: 'Vilket tal ska stå i rutan?', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'lucka', text: '__ + 3 · 6 = 25', svar: 7 },
      { typ: 'lucka', text: '40 − __ · 6 = 16', svar: 4 } ] }
  ],
  '2A': [
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '20 + 8,3 · 100 =', mellan: '20+830', svar: 850 },
      { typ: 'mellan', vansterText: '100 − 270 / 9 =', mellan: '100-30', svar: 70 },
      { typ: 'mellan', vansterText: '5 · 8 + 10 · 2,1 =', mellan: '40+21', svar: 61 },
      { typ: 'mellan', vansterText: '4 + 4 · 25 − 5 =', mellan: '4+100-5', svar: 99 } ] },
    { rubrik: 'Beräkna med distributiva lagen', logg: 'prio-lagar:distributiva', rader: [
      { typ: 'mellan', vansterText: '6 · (10 + 4) =', mellan: '60 + 24', svar: 84 },
      { typ: 'flerled', vansterText: '102 · 7', led: [{ visa: '100 · 7 + 2 · 7' }, { visa: '700 + 14' }, { svar: 714 }] },
      { typ: 'mellan', vansterText: '93 · 4 + 7 · 4 =', mellan: '100 · 4', svar: 400 } ] },
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '(12 + 18) / (2 + 4) =', mellan: '30 / 6', svar: 5 },
      { typ: 'mellan', vansterText: '(7 · 4) / (10 − 3) =', mellan: '28 / 7', svar: 4 } ] },
    { rubrik: '', rader: [
      { typ: 'flerled', fraga: 'Skriv ett uttryck och beräkna: Multiplicera summan av 4 och 6 med 3.', avskrift: { visa: '(4 + 6) · 3' }, led: [{ svar: 30 }], logg: 'prio-prioritering:metod' },
      { typ: 'valruta', fraga: 'Vilket uttryck har värdet 20?', alt: ['A) 2 + 3 · 4', 'B) (2 + 3) · 4', 'C) 2 · 3 + 4', 'D) 2 + 3 + 4'], ratt: ['B) (2 + 3) · 4'], logg: 'prio-prioritering:rakna' } ] }
  ],
  '2B': [
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '30 + 6,4 · 100 =', mellan: '30 + 640', svar: 670 },
      { typ: 'mellan', vansterText: '200 − 360 / 9 =', mellan: '200 − 40', svar: 160 },
      { typ: 'mellan', vansterText: '4 · 9 + 10 · 3,2 =', mellan: '36 + 32', svar: 68 },
      { typ: 'mellan', vansterText: '6 + 6 · 15 − 6 =', mellan: '6 + 90 − 6', svar: 90 } ] },
    { rubrik: 'Beräkna med distributiva lagen', logg: 'prio-lagar:distributiva', rader: [
      { typ: 'mellan', vansterText: '7 · (10 + 3) =', mellan: '70 + 21', svar: 91 },
      { typ: 'flerled', vansterText: '103 · 6', led: [{ visa: '100 · 6 + 3 · 6' }, { visa: '600 + 18' }, { svar: 618 }] },
      { typ: 'mellan', vansterText: '86 · 5 + 14 · 5 =', mellan: '100 · 5', svar: 500 } ] },
    { rubrik: 'Beräkna – visa mellanled', mellanled: 'kravt', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'mellan', vansterText: '(14 + 22) / (5 + 4) =', mellan: '36 / 9', svar: 4 },
      { typ: 'mellan', vansterText: '(6 · 9) / (11 − 5) =', mellan: '54 / 6', svar: 9 } ] },
    { rubrik: '', rader: [
      { typ: 'flerled', fraga: 'Skriv ett uttryck och beräkna: Multiplicera differensen av 9 och 4 med 7.', avskrift: { visa: '(9 − 4) · 7' }, led: [{ svar: 35 }], logg: 'prio-prioritering:metod' },
      { typ: 'valruta', fraga: 'Vilket uttryck har värdet 18?', alt: ['A) 1 + 5 · 3', 'B) 1 · 5 + 3', 'C) (1 + 5) · 3', 'D) 1 + 5 + 3'], ratt: ['C) (1 + 5) · 3'], logg: 'prio-prioritering:rakna' } ] }
  ],
  '3A': [
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Elsa köper 3 tröjor för 120 kr styck och en mössa för 85 kr. Hur mycket betalar hon?', svar: 445, enhet: 'kr' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Ett motionsspår är 2,5 km. Ali springer det 3 gånger i veckan och Bea 4 gånger. Hur långt springer de tillsammans på en vecka?', svar: 17.5, enhet: 'km' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Klassen har 500 kr. De köper 6 fotbollar för 65 kr styck. Hur mycket pengar finns kvar?', svar: 110, enhet: 'kr' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Leo köper 2 kg äpplen för 24 kr/kg och 3 kg päron för 30 kr/kg. Hur mycket betalar han?', svar: 138, enhet: 'kr' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Nora ska åka 20 km skidor. Ett varv i spåret är 2,5 km. Hon har åkt 5 varv. Hur många varv har hon kvar?', svar: 3, enhet: 'varv' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'En biobiljett kostar 110 kr för vuxna och 70 kr för barn. Vad kostar det för 2 vuxna och 3 barn?', svar: 430, enhet: 'kr' } ] }
  ],
  '3B': [
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Omar köper 4 skjortor för 150 kr styck och en keps för 95 kr. Hur mycket betalar han?', svar: 695, enhet: 'kr' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Ett motionsspår är 3,5 km. Cem springer det 2 gånger i veckan och Dana 4 gånger. Hur långt springer de tillsammans på en vecka?', svar: 21, enhet: 'km' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Klassen har 800 kr. De köper 7 innebandyklubbor för 85 kr styck. Hur mycket pengar finns kvar?', svar: 205, enhet: 'kr' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Mia köper 3 kg tomater för 28 kr/kg och 2 kg gurka för 19 kr/kg. Hur mycket betalar hon?', svar: 122, enhet: 'kr' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Tim ska åka 30 km skidor. Ett varv i spåret är 3 km. Han har åkt 6 varv. Hur många varv har han kvar?', svar: 4, enhet: 'varv' } ] },
    { rubrik: '', logg: 'prio-prioritering:metod', rader: [
      { typ: 'problem', fraga: 'Ett museum tar 140 kr för vuxna och 60 kr för barn. Vad kostar det för 2 vuxna och 4 barn?', svar: 520, enhet: 'kr' } ] }
  ],
  '4A': [
    { rubrik: '', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'valruta', fraga: 'Vem har räknat rätt?', alt: ['A) Ali: 10 − 4 · 2 = 6 · 2 = 12', 'B) Bea: 10 − 4 · 2 = 10 − 8 = 2'], ratt: ['B) Bea: 10 − 4 · 2 = 10 − 8 = 2'] } ] },
    { rubrik: 'Var ska parenteserna stå för att värdet ska bli 25?', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'valruta', fraga: '2 + 3 · 4 + 1', alt: ['A) (2 + 3) · 4 + 1', 'B) 2 + 3 · (4 + 1)', 'C) (2 + 3) · (4 + 1)', 'D) (2 + 3 · 4) + 1'], ratt: ['C) (2 + 3) · (4 + 1)'] } ] },
    { rubrik: 'Samma tal med olika parenteser. Beräkna.', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'enkel', vansterText: '3 · 4 + 5 · 2 =', svar: 22 },
      { typ: 'enkel', vansterText: '(3 · 4 + 5) · 2 =', svar: 34 },
      { typ: 'enkel', vansterText: '3 · (4 + 5) · 2 =', svar: 54 } ] },
    { rubrik: '', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'valruta', fraga: 'Leo räknade 16 − 3 · 4 och fick 52. Vad gjorde han för fel?', alt: ['A) Han räknade 16 − 3 först.', 'B) Han räknade 3 · 4 först.', 'C) Han adderade i stället för att subtrahera.'], ratt: ['A) Han räknade 16 − 3 först.'] } ] },
    { rubrik: 'Vilket tal ska stå i rutan?', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'lucka', text: '(__ + 4) · 3 = 27', svar: 5 },
      { typ: 'lucka', text: '48 / (__ − 2) = 8', svar: 8 } ] },
    { rubrik: 'Beräkna. Bryt ut den gemensamma faktorn.', logg: 'prio-lagar:distributiva', rader: [
      { typ: 'mellan', vansterText: '37 · 6 + 63 · 6 =', mellan: '100 · 6', svar: 600 },
      { typ: 'mellan', vansterText: '125 / 5 − 75 / 5 =', mellan: '50 / 5', svar: 10 } ] }
  ],
  '4B': [
    { rubrik: '', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'valruta', fraga: 'Vem har räknat rätt?', alt: ['A) Cem: 15 + 3 · 10 = 15 + 30 = 45', 'B) Dana: 15 + 3 · 10 = 18 · 10 = 180'], ratt: ['A) Cem: 15 + 3 · 10 = 15 + 30 = 45'] } ] },
    { rubrik: 'Var ska parenteserna stå för att värdet ska bli 20?', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'valruta', fraga: '3 + 5 · 2 + 4', alt: ['A) (3 + 5) · 2 + 4', 'B) 3 + 5 · (2 + 4)', 'C) (3 + 5 · 2) + 4', 'D) (3 + 5) · (2 + 4)'], ratt: ['A) (3 + 5) · 2 + 4'] } ] },
    { rubrik: 'Samma tal med olika parenteser. Beräkna.', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'enkel', vansterText: '2 · 6 + 3 · 4 =', svar: 24 },
      { typ: 'enkel', vansterText: '(2 · 6 + 3) · 4 =', svar: 60 },
      { typ: 'enkel', vansterText: '2 · (6 + 3) · 4 =', svar: 72 } ] },
    { rubrik: '', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'valruta', fraga: 'Ella räknade 20 − 8 / 2 och fick 6. Vad gjorde hon för fel?', alt: ['A) Hon räknade 8 / 2 först.', 'B) Hon räknade 20 − 8 först.', 'C) Hon adderade i stället för att subtrahera.'], ratt: ['B) Hon räknade 20 − 8 först.'] } ] },
    { rubrik: 'Vilket tal ska stå i rutan?', logg: 'prio-prioritering:rakna', rader: [
      { typ: 'lucka', text: '(__ + 5) · 4 = 36', svar: 4 },
      { typ: 'lucka', text: '42 / (__ − 3) = 7', svar: 9 } ] },
    { rubrik: 'Beräkna. Bryt ut den gemensamma faktorn.', logg: 'prio-lagar:distributiva', rader: [
      { typ: 'mellan', vansterText: '48 · 7 + 52 · 7 =', mellan: '100 · 7', svar: 700 },
      { typ: 'mellan', vansterText: '170 / 5 − 70 / 5 =', mellan: '100 / 5', svar: 20 } ] }
  ]
};
/* ── MOMENTET: Blad 1–4 i A och B. Varje blad loggar: varje grupp eller varje rad har ett löv. ── */
function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg && gr.rader.some(function(r){ return !r.logg; }))
        throw new Error('blad-k1-d2-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har en rad utan löv');
    });
  });
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d2', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: [1, 2, 3, 4].map(function(nr){ return { nr: nr, titel: '' }; }) },
    blad: function(bid){
      var d = B[String(bid || '').toUpperCase()]; if(!d) return null;
      return { titel: titel, stegvis: false, grupper: JSON.parse(JSON.stringify(d)) };
    },
    idn: function(){ return Object.keys(B); }
  };
}
var w = window;
w.BLAD_K1_D2_ADDSUB = moment('addsub', NAMN.addsub, ADDSUB);
w.BLAD_K1_D2_MULT   = moment('mult',   NAMN.mult,   MULT);
w.BLAD_K1_D2_DIV    = moment('div',    NAMN.div,    DIV);
w.BLAD_K1_D2_PRIO   = moment('prio',   NAMN.prio,   PRIO);
})();
