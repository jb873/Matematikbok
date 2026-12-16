/* ak7-tp-tal-4.js — TERMINSPROVET, Taluppfattning, bok 4 "Negativa tal och prioriteringsregeln", variant A och B (Joachim 2026-12-10, nattorder
   del 3). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-tal-4-a och ak7-tp-tal-4-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-taluppfattning-4-negativa-prio.md (A) och -B.md (B), kontrollerade av Joachim,
   ordagrant: uppgifterna, facit och momenttabellen. Ombyggd med stegringen (Joachim 2026-12-16): grund först, sedan
   provnivå, svårare sist; innehållsfilerna kontrollräknade av ramverkschatten. Filen är genererad ur
   innehållsfilerna; ändra innehållsfilen och generera om, ändra inte här för hand.
   Momenten är innehållsfilens tabell. Samma löv kan stå i flera moment; varje uppgift har därför sitt moment
   (avsnittet i innehållsfilen) och loggar på sitt löv. Rättningen följer facits märkning: mellanled: true →
   mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med intervallet,
   "n decimaler, avrundningsregeln" → decimaler, annars slutsvaret (likvärdiga svar godtas). led: facits kedja. */
Repprov.registrera({
  id: 'ak7-tp-tal-4-a', namn: 'Negativa tal och prioriteringsregeln', titel: 'Plugg till slutprov · Taluppfattning · 4 Negativa tal och prioriteringsregeln · variant A',
  kortTitel: 'Negativa tal och prioriteringsregeln · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 4 Negativa tal och prioriteringsregeln, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-4-negativa-prio.md
  moment: [
    { namn: 'Negativa tal: storlek', lov: ['neg-begrepp:begrepp'] },
    { namn: 'Addition och subtraktion med negativa tal', lov: ['neg-rakna:addsub'] },
    { namn: 'Multiplikation och division med negativa tal', lov: ['neg-rakna:multdiv'] },
    { namn: 'Parentes först', lov: ['prio-prioritering:rakna'] },
    { namn: 'Multiplikation och division före addition och subtraktion', lov: ['prio-prioritering:rakna'] },
    { namn: 'Alla tre stegen', lov: ['prio-prioritering:metod', 'prio-prioritering:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '3   −4   −1', ordning: [-4, -1, 3] },
        { fraga: '−3   2   −7   0   −0,5', ordning: [-7, -3, -0.5, 0, 2] } ] },
    { nr: 2, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '−2 och 2', svar: 0, likhet: false },
        { fraga: '−4 och 2', svar: -1, likhet: false },
        { fraga: '−9 och −3', svar: -6, likhet: false } ] },
    { nr: 3, lov: 'neg-rakna:addsub', moment: 'Addition och subtraktion med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '1 − 6', svar: -5 },
        { fraga: '−8 + 13', svar: 5 },
        { fraga: '4 − 11', svar: -7 },
        { fraga: '−5 − 8', svar: -13 },
        { fraga: '7 + (−12)', svar: -5 },
        { fraga: '−3 − (−10)', svar: 7 },
        { fraga: '−2,5 + 1,8', svar: -0.7 } ] },
    { nr: 4, lov: 'neg-rakna:multdiv', moment: 'Multiplikation och division med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−2 · 4', svar: -8 },
        { fraga: '−6 · 7', svar: -42 },
        { fraga: '(−8) · (−5)', svar: 40 },
        { fraga: '−45 / 9', svar: -5 },
        { fraga: '−36 / (−4)', svar: 9 },
        { fraga: '3 · (−2) · (−5)', svar: 30 } ] },
    { nr: 5, lov: 'prio-prioritering:rakna', moment: 'Parentes först', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '(3 + 2) · 4', svar: 20, metodled: true, led: '5 · 4 = 20' },
        { fraga: '(14 + 6) · 3', svar: 60, metodled: true, led: '20 · 3 = 60' },
        { fraga: '48 / (8 − 2)', svar: 8, metodled: true, led: '48 / 6 = 8' },
        { fraga: '(13 − 5) · (2 + 4)', svar: 48, metodled: true, led: '8 · 6 = 48' } ] },
    { nr: 6, lov: 'prio-prioritering:rakna', moment: 'Multiplikation och division före addition och subtraktion', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '5 + 6 · 4', svar: 29, metodled: true, led: '5 + 24 = 29' },
        { fraga: '30 − 18 / 3', svar: 24, metodled: true, led: '30 − 6 = 24' },
        { fraga: '4 · 7 − 2 · 9', svar: 10, metodled: true, led: '28 − 18 = 10' },
        { fraga: '40 / 5 + 3 · 6', svar: 26, metodled: true, led: '8 + 18 = 26' } ] },
    { nr: 7, lov: 'prio-prioritering:metod', moment: 'Alla tre stegen', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '2 · (1 + 4) − 3', svar: 7, metodled: true, led: '2 · 5 − 3 = 10 − 3 = 7' },
        { fraga: '3 · (4 + 6) − 12', svar: 18, metodled: true, led: '3 · 10 − 12 = 30 − 12 = 18' },
        { fraga: '50 − 2 · (9 + 11)', svar: 10, metodled: true, led: '50 − 2 · 20 = 50 − 40 = 10' },
        { fraga: '(36 − 6) / 5 + 2 · 7', svar: 20, metodled: true, led: '30 / 5 + 2 · 7 = 6 + 14 = 20' },
        { fraga: '2,5 · (8 − 4) + 1,5', svar: 11.5, metodled: true, led: '2,5 · 4 + 1,5 = 10 + 1,5 = 11,5' } ] },
    { nr: 8, lov: 'prio-prioritering:rakna', moment: 'Alla tre stegen', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ + 2 · 3 = 10', luckor: [4] },
        { fraga: '☐ + 4 · 15 = 75', luckor: [15] },
        { fraga: '(☐ − 2) · 5 = 35', luckor: [9] } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-tal-4-b', namn: 'Negativa tal och prioriteringsregeln', titel: 'Plugg till slutprov · Taluppfattning · 4 Negativa tal och prioriteringsregeln · variant B',
  kortTitel: 'Negativa tal och prioriteringsregeln · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 4 Negativa tal och prioriteringsregeln, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-4-negativa-prio-B.md
  moment: [
    { namn: 'Negativa tal: storlek', lov: ['neg-begrepp:begrepp'] },
    { namn: 'Addition och subtraktion med negativa tal', lov: ['neg-rakna:addsub'] },
    { namn: 'Multiplikation och division med negativa tal', lov: ['neg-rakna:multdiv'] },
    { namn: 'Parentes först', lov: ['prio-prioritering:rakna'] },
    { namn: 'Multiplikation och division före addition och subtraktion', lov: ['prio-prioritering:rakna'] },
    { namn: 'Alla tre stegen', lov: ['prio-prioritering:metod', 'prio-prioritering:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '2   −5   −3', ordning: [-5, -3, 2] },
        { fraga: '−4   3   −9   0   −0,2', ordning: [-9, -4, -0.2, 0, 3] } ] },
    { nr: 2, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '−5 och 5', svar: 0, likhet: false },
        { fraga: '−8 och 2', svar: -3, likhet: false },
        { fraga: '−10 och −4', svar: -7, likhet: false } ] },
    { nr: 3, lov: 'neg-rakna:addsub', moment: 'Addition och subtraktion med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '4 − 9', svar: -5 },
        { fraga: '−7 + 15', svar: 8 },
        { fraga: '5 − 12', svar: -7 },
        { fraga: '−6 − 9', svar: -15 },
        { fraga: '8 + (−14)', svar: -6 },
        { fraga: '−4 − (−11)', svar: 7 },
        { fraga: '−3,5 + 2,1', svar: -1.4 } ] },
    { nr: 4, lov: 'neg-rakna:multdiv', moment: 'Multiplikation och division med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−3 · 5', svar: -15 },
        { fraga: '−8 · 6', svar: -48 },
        { fraga: '(−9) · (−4)', svar: 36 },
        { fraga: '−56 / 8', svar: -7 },
        { fraga: '−42 / (−6)', svar: 7 },
        { fraga: '2 · (−3) · (−7)', svar: 42 } ] },
    { nr: 5, lov: 'prio-prioritering:rakna', moment: 'Parentes först', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '(4 + 1) · 6', svar: 30, metodled: true, led: '5 · 6 = 30' },
        { fraga: '(16 + 4) · 5', svar: 100, metodled: true, led: '20 · 5 = 100' },
        { fraga: '63 / (11 − 4)', svar: 9, metodled: true, led: '63 / 7 = 9' },
        { fraga: '(15 − 7) · (3 + 6)', svar: 72, metodled: true, led: '8 · 9 = 72' } ] },
    { nr: 6, lov: 'prio-prioritering:rakna', moment: 'Multiplikation och division före addition och subtraktion', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '7 + 8 · 3', svar: 31, metodled: true, led: '7 + 24 = 31' },
        { fraga: '45 − 24 / 4', svar: 39, metodled: true, led: '45 − 6 = 39' },
        { fraga: '6 · 5 − 3 · 8', svar: 6, metodled: true, led: '30 − 24 = 6' },
        { fraga: '56 / 7 + 4 · 5', svar: 28, metodled: true, led: '8 + 20 = 28' } ] },
    { nr: 7, lov: 'prio-prioritering:metod', moment: 'Alla tre stegen', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '3 · (2 + 3) − 5', svar: 10, metodled: true, led: '3 · 5 − 5 = 15 − 5 = 10' },
        { fraga: '4 · (5 + 7) − 15', svar: 33, metodled: true, led: '4 · 12 − 15 = 48 − 15 = 33' },
        { fraga: '70 − 3 · (8 + 12)', svar: 10, metodled: true, led: '70 − 3 · 20 = 70 − 60 = 10' },
        { fraga: '(48 − 8) / 4 + 3 · 9', svar: 37, metodled: true, led: '40 / 4 + 3 · 9 = 10 + 27 = 37' },
        { fraga: '3,5 · (9 − 5) + 0,5', svar: 14.5, metodled: true, led: '3,5 · 4 + 0,5 = 14 + 0,5 = 14,5' } ] },
    { nr: 8, lov: 'prio-prioritering:rakna', moment: 'Alla tre stegen', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ + 4 · 2 = 13', luckor: [5] },
        { fraga: '☐ + 3 · 17 = 70', luckor: [19] },
        { fraga: '(☐ − 16) · 7 = 28', luckor: [20] } ] }
  ]
});
