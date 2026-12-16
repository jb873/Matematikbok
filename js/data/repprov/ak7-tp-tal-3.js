/* ak7-tp-tal-3.js — TERMINSPROVET, Taluppfattning, bok 3 "Multiplikation och division", variant A och B (Joachim 2026-12-10, nattorder
   del 3). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-tal-3-a och ak7-tp-tal-3-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-taluppfattning-3-multdiv.md (A) och -B.md (B), kontrollerade av Joachim,
   ordagrant: uppgifterna, facit och momenttabellen. Ombyggd med stegringen (Joachim 2026-12-16): grund först, sedan
   provnivå, svårare sist; innehållsfilerna kontrollräknade av ramverkschatten. Filen är genererad ur
   innehållsfilerna; ändra innehållsfilen och generera om, ändra inte här för hand.
   Momenten är innehållsfilens tabell. Samma löv kan stå i flera moment; varje uppgift har därför sitt moment
   (avsnittet i innehållsfilen) och loggar på sitt löv. Rättningen följer facits märkning: mellanled: true →
   mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med intervallet,
   "n decimaler, avrundningsregeln" → decimaler, annars slutsvaret (likvärdiga svar godtas). led: facits kedja. */
Repprov.registrera({
  id: 'ak7-tp-tal-3-a', namn: 'Multiplikation och division', titel: 'Plugg till slutprov · Taluppfattning · 3 Multiplikation och division · variant A',
  kortTitel: 'Multiplikation och division · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 3 Multiplikation och division, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-3-multdiv.md
  moment: [
    { namn: 'Talsorterna var för sig', lov: ['mult-metoder:talsorterna'] },
    { namn: 'Dubbla och halvera', lov: ['mult-metoder:dubbla'] },
    { namn: 'Multiplikation och division med 10, 100 och 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] },
    { namn: 'Stora tal', lov: ['mult-rakna:stora', 'div-rakna:stora'] },
    { namn: 'Små tal', lov: ['mult-rakna:sma', 'div-rakna:sma'] },
    { namn: 'Stora och små tal', lov: ['mult-rakna:storasma', 'div-rakna:storasma'] },
    { namn: 'Du vet att', lov: ['mult-rakna:sma'] },
    { namn: 'Hitta felet', lov: ['mult-rakna:sma'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'mult-metoder:talsorterna', moment: 'Talsorterna var för sig', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '2 · 43', svar: 86, mellanled: true, led: '2 · 40 + 2 · 3 = 80 + 6 = 86' },
        { fraga: '7 · 46', svar: 322, mellanled: true, led: '7 · 40 + 7 · 6 = 280 + 42 = 322' },
        { fraga: '6 · 38', svar: 228, mellanled: true, led: '6 · 30 + 6 · 8 = 180 + 48 = 228' },
        { fraga: '4 · 2,7', svar: 10.8, mellanled: true, led: '4 · 2 + 4 · 0,7 = 8 + 2,8 = 10,8' },
        { fraga: '3 · 125', svar: 375, mellanled: true, led: '3 · 100 + 3 · 20 + 3 · 5 = 300 + 60 + 15 = 375' } ] },
    { nr: 2, lov: 'mult-metoder:dubbla', moment: 'Dubbla och halvera', rubrik: 'Beräkna med metoden dubbla och halvera. Skriv mellanleden.',
      delar: [
        { fraga: '4 · 12', svar: 48, metodled: true, led: '8 · 6 = 48' },
        { fraga: '3 · 18', svar: 54, metodled: true, led: '6 · 9 = 54' },
        { fraga: '5 · 86', svar: 430, metodled: true, led: '10 · 43 = 430' },
        { fraga: '3,5 · 6', svar: 21, metodled: true, led: '7 · 3 = 21' },
        { fraga: '50 · 4,6', svar: 230, metodled: true, led: '100 · 2,3 = 230' },
        { fraga: '25 · 36', svar: 900, metodled: true, led: '50 · 18 = 100 · 9 = 900' } ] },
    { nr: 3, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '10 · 56', svar: 560 },
        { fraga: '100 · 8,9', svar: 890 },
        { fraga: '100 · 0,507', svar: 50.7 },
        { fraga: '1000 · 3,08', svar: 3080 } ] },
    { nr: 4, lov: 'div-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '67 / 10', svar: 6.7 },
        { fraga: '438 / 100', svar: 4.38 },
        { fraga: '46,2 / 100', svar: 0.462 },
        { fraga: '7 / 1000', svar: 0.007 } ] },
    { nr: 5, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ · 10 = 460', luckor: [46] },
        { fraga: '☐ · 100 = 3,4', luckor: [0.034] },
        { fraga: '820 / ☐ = 0,82', luckor: [1000] } ] },
    { nr: 6, lov: 'mult-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '400 · 30 000', svar: 12000000, mellanled: true, led: '4 · 3 · 1 000 000 = 12 000 000' },
        { fraga: '40 · 2 600', svar: 104000, mellanled: true, led: '4 · 26 · 1000 = 104 000' },
        { fraga: '300 · 150', svar: 45000, mellanled: true, led: '3 · 15 · 1000 = 45 000' } ] },
    { nr: 7, lov: 'div-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '120 000 / 3 000', svar: 40, metodled: true, led: '120 / 3 = 40' },
        { fraga: '72 000 / 180', svar: 400, metodled: true, led: '7200 / 18 = 400' },
        { fraga: '56 000 / 1 400', svar: 40, metodled: true, led: '560 / 14 = 40' } ] },
    { nr: 8, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,2 · 3', svar: 0.6 },
        { fraga: '0,04 · 9', svar: 0.36 },
        { fraga: '1,2 · 0,4', svar: 0.48 },
        { fraga: '0,3 · 0,07', svar: 0.021 } ] },
    { nr: 9, lov: 'div-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '4 / 0,2', svar: 20, metodled: true, led: '40 / 2 = 20' },
        { fraga: '2,1 / 0,7', svar: 3, metodled: true, led: '21 / 7 = 3' },
        { fraga: '0,84 / 7', svar: 0.12, mellanled: true, led: '0,7 / 7 + 0,14 / 7 = 0,1 + 0,02 = 0,12' },
        { fraga: '3,6 / 0,09', svar: 40, metodled: true, led: '360 / 9 = 40' } ] },
    { nr: 10, lov: 'mult-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '400 · 0,3', svar: 120, mellanled: true, led: '4 · 100 · 3 · 0,1 = 120' },
        { fraga: '6000 · 0,04', svar: 240, mellanled: true, led: '6 · 1000 · 4 · 0,01 = 240' },
        { fraga: '0,25 · 800', svar: 200, mellanled: true, led: '25 · 0,01 · 8 · 100 = 200' } ] },
    { nr: 11, lov: 'div-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '400 / 0,2', svar: 2000, metodled: true, led: '4000 / 2 = 2000' },
        { fraga: '800 / 0,04', svar: 20000, metodled: true, led: '80 000 / 4 = 20 000' },
        { fraga: '5,4 / 900', svar: 0.006, metodled: true, led: '0,054 / 9 = 0,006' } ] },
    { nr: 12, lov: 'mult-rakna:sma', moment: 'Du vet att', rubrik: 'Du vet att 34 · 26 = 884. Beräkna.',
      delar: [
        { fraga: '3,4 · 26', svar: 88.4 },
        { fraga: '340 · 2,6', svar: 884 },
        { fraga: '884 / 26', svar: 34 },
        { fraga: '88,4 / 3,4', svar: 26 } ] },
    { nr: 13, lov: 'mult-rakna:sma', moment: 'Hitta felet', rubrik: 'Leo räknar 0,6 · 0,3 = 1,8. Vilket är det rätta svaret?',
      delar: [
        { fraga: '', svar: 0.18, likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-tal-3-b', namn: 'Multiplikation och division', titel: 'Plugg till slutprov · Taluppfattning · 3 Multiplikation och division · variant B',
  kortTitel: 'Multiplikation och division · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 3 Multiplikation och division, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-3-multdiv-B.md
  moment: [
    { namn: 'Talsorterna var för sig', lov: ['mult-metoder:talsorterna'] },
    { namn: 'Dubbla och halvera', lov: ['mult-metoder:dubbla'] },
    { namn: 'Multiplikation och division med 10, 100 och 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] },
    { namn: 'Stora tal', lov: ['mult-rakna:stora', 'div-rakna:stora'] },
    { namn: 'Små tal', lov: ['mult-rakna:sma', 'div-rakna:sma'] },
    { namn: 'Stora och små tal', lov: ['mult-rakna:storasma', 'div-rakna:storasma'] },
    { namn: 'Du vet att', lov: ['mult-rakna:sma'] },
    { namn: 'Hitta felet', lov: ['mult-rakna:sma'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'mult-metoder:talsorterna', moment: 'Talsorterna var för sig', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '3 · 31', svar: 93, mellanled: true, led: '3 · 30 + 3 · 1 = 90 + 3 = 93' },
        { fraga: '8 · 37', svar: 296, mellanled: true, led: '8 · 30 + 8 · 7 = 240 + 56 = 296' },
        { fraga: '9 · 54', svar: 486, mellanled: true, led: '9 · 50 + 9 · 4 = 450 + 36 = 486' },
        { fraga: '6 · 3,4', svar: 20.4, mellanled: true, led: '6 · 3 + 6 · 0,4 = 18 + 2,4 = 20,4' },
        { fraga: '4 · 213', svar: 852, mellanled: true, led: '4 · 200 + 4 · 10 + 4 · 3 = 800 + 40 + 12 = 852' } ] },
    { nr: 2, lov: 'mult-metoder:dubbla', moment: 'Dubbla och halvera', rubrik: 'Beräkna med metoden dubbla och halvera. Skriv mellanleden.',
      delar: [
        { fraga: '4 · 14', svar: 56, metodled: true, led: '8 · 7 = 56' },
        { fraga: '3 · 24', svar: 72, metodled: true, led: '6 · 12 = 72' },
        { fraga: '5 · 74', svar: 370, metodled: true, led: '10 · 37 = 370' },
        { fraga: '4,5 · 8', svar: 36, metodled: true, led: '9 · 4 = 36' },
        { fraga: '500 · 2,6', svar: 1300, metodled: true, led: '1000 · 1,3 = 1300' },
        { fraga: '35 · 14', svar: 490, metodled: true, led: '70 · 7 = 490' } ] },
    { nr: 3, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '10 · 74', svar: 740 },
        { fraga: '100 · 5,3', svar: 530 },
        { fraga: '100 · 0,309', svar: 30.9 },
        { fraga: '1000 · 5,06', svar: 5060 } ] },
    { nr: 4, lov: 'div-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '83 / 10', svar: 8.3 },
        { fraga: '726 / 100', svar: 7.26 },
        { fraga: '73,8 / 100', svar: 0.738 },
        { fraga: '9 / 1000', svar: 0.009 } ] },
    { nr: 5, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ · 10 = 380', luckor: [38] },
        { fraga: '☐ · 100 = 5,7', luckor: [0.057] },
        { fraga: '640 / ☐ = 0,64', luckor: [1000] } ] },
    { nr: 6, lov: 'mult-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '300 · 20 000', svar: 6000000, mellanled: true, led: '3 · 2 · 1 000 000 = 6 000 000' },
        { fraga: '60 · 1 300', svar: 78000, mellanled: true, led: '6 · 13 · 1000 = 78 000' },
        { fraga: '200 · 350', svar: 70000, mellanled: true, led: '2 · 35 · 1000 = 70 000' } ] },
    { nr: 7, lov: 'div-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '150 000 / 5 000', svar: 30, metodled: true, led: '150 / 5 = 30' },
        { fraga: '84 000 / 210', svar: 400, metodled: true, led: '8400 / 21 = 400' },
        { fraga: '63 000 / 1 500', svar: 42, metodled: true, led: '630 / 15 = 42' } ] },
    { nr: 8, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,5 · 3', svar: 1.5 },
        { fraga: '0,06 · 8', svar: 0.48 },
        { fraga: '1,6 · 0,2', svar: 0.32 },
        { fraga: '0,6 · 0,09', svar: 0.054 } ] },
    { nr: 9, lov: 'div-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '12 / 0,4', svar: 30, metodled: true, led: '120 / 4 = 30' },
        { fraga: '2,8 / 0,4', svar: 7, metodled: true, led: '28 / 4 = 7' },
        { fraga: '0,78 / 6', svar: 0.13, mellanled: true, led: '0,6 / 6 + 0,18 / 6 = 0,1 + 0,03 = 0,13' },
        { fraga: '4,8 / 0,06', svar: 80, metodled: true, led: '480 / 6 = 80' } ] },
    { nr: 10, lov: 'mult-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '200 · 0,4', svar: 80, mellanled: true, led: '2 · 100 · 4 · 0,1 = 80' },
        { fraga: '7000 · 0,03', svar: 210, mellanled: true, led: '7 · 1000 · 3 · 0,01 = 210' },
        { fraga: '0,75 · 400', svar: 300, mellanled: true, led: '75 · 0,01 · 4 · 100 = 300' } ] },
    { nr: 11, lov: 'div-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '600 / 0,3', svar: 2000, metodled: true, led: '6000 / 3 = 2000' },
        { fraga: '600 / 0,02', svar: 30000, metodled: true, led: '60 000 / 2 = 30 000' },
        { fraga: '5,6 / 700', svar: 0.008, metodled: true, led: '0,056 / 7 = 0,008' } ] },
    { nr: 12, lov: 'mult-rakna:sma', moment: 'Du vet att', rubrik: 'Du vet att 43 · 17 = 731. Beräkna.',
      delar: [
        { fraga: '4,3 · 17', svar: 73.1 },
        { fraga: '430 · 1,7', svar: 731 },
        { fraga: '731 / 17', svar: 43 },
        { fraga: '73,1 / 4,3', svar: 17 } ] },
    { nr: 13, lov: 'mult-rakna:sma', moment: 'Hitta felet', rubrik: 'Moa räknar 0,7 · 0,4 = 2,8. Vilket är det rätta svaret?',
      delar: [
        { fraga: '', svar: 0.28, likhet: false } ] }
  ]
});
