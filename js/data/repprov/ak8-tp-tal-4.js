/* ak8-tp-tal-4.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 4 "Negativa tal och prioriteringsregeln", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-4-a och ak8-tp-tal-4-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-4-negativa-prio.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-4-a', namn: 'Negativa tal och prioriteringsregeln', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 4 Negativa tal och prioriteringsregeln · variant A',
  kortTitel: 'Negativa tal och prioriteringsregeln · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 4 Negativa tal och prioriteringsregeln, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-4-negativa-prio.md
  moment: [
    { namn: 'Negativa tal: storlek', lov: ['neg-begrepp:begrepp'] },
    { namn: 'Addition och subtraktion med negativa tal', lov: ['neg-rakna:addsub'] },
    { namn: 'Multiplikation och division med negativa tal', lov: ['neg-rakna:multdiv'] },
    { namn: 'Prioriteringsregeln', lov: ['prio-prioritering:rakna', 'prio-prioritering:metod'] },
    { namn: 'Prioriteringsregeln med negativa tal', lov: ['prio-negativt'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '−2   5   −6', ordning: [-6, -2, 5] },
        { fraga: '−4   1   −9   0   −2,5', ordning: [-9, -4, -2.5, 0, 1] },
        { fraga: '−0,3   −0,03   −3   0,3   −0,33', ordning: [-3, -0.33, -0.3, -0.03, 0.3] } ] },
    { nr: 2, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '−2 och 2', svar: 0, form: 'tal', likhet: false },
        { fraga: '−7 och 3', svar: -2, form: 'tal', likhet: false },
        { fraga: '−8,5 och −2,5', svar: -5.5, form: 'tal', likhet: false } ] },
    { nr: 3, lov: 'neg-rakna:addsub', moment: 'Addition och subtraktion med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−11 + 6', svar: -5, form: 'tal' },
        { fraga: '2 − 11', svar: -9, form: 'tal' },
        { fraga: '−7 − 9', svar: -16, form: 'tal' },
        { fraga: '−3,7 + 1,9', svar: -1.8, form: 'tal' } ] },
    { nr: 4, lov: 'neg-rakna:addsub', moment: 'Addition och subtraktion med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '6 + (−2)', svar: 4, form: 'tal' },
        { fraga: '5 + (−14)', svar: -9, form: 'tal' },
        { fraga: '−6 − (−14)', svar: 8, form: 'tal' },
        { fraga: '−2,5 − (−6,25)', svar: 3.75, form: 'tal' } ] },
    { nr: 5, lov: 'neg-rakna:multdiv', moment: 'Multiplikation och division med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−7 · 3', svar: -21, form: 'tal' },
        { fraga: '(−7) · (−8)', svar: 56, form: 'tal' },
        { fraga: '4 · (−1,5)', svar: -6, form: 'tal' },
        { fraga: '−2 · (−0,5) · (−6)', svar: -6, form: 'tal' } ] },
    { nr: 6, lov: 'neg-rakna:multdiv', moment: 'Multiplikation och division med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−20 / 4', svar: -5, form: 'tal' },
        { fraga: '−63 / (−9)', svar: 7, form: 'tal' },
        { fraga: '4,8 / (−0,6)', svar: -8, form: 'tal' },
        { fraga: '(−36) / (−4) / (−3)', svar: -3, form: 'tal' } ] },
    { nr: 7, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '(9 + 3) · 4', svar: 48, form: 'tal', metodled: true, led: '12 · 4 = 48' },
        { fraga: '72 / (15 − 6)', svar: 8, form: 'tal', metodled: true, led: '72 / 9 = 8' },
        { fraga: '(17 − 9) · (3 + 4,5)', svar: 60, form: 'tal', metodled: true, led: '8 · 7,5 = 60' } ] },
    { nr: 8, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '7 + 3 · 5', svar: 22, form: 'tal', metodled: true, led: '7 + 15 = 22' },
        { fraga: '45 − 24 / 6', svar: 41, form: 'tal', metodled: true, led: '45 − 4 = 41' },
        { fraga: '6 · 8 − 3 · 7', svar: 27, form: 'tal', metodled: true, led: '48 − 21 = 27' },
        { fraga: '63 / 9 + 4 · 2,5', svar: 17, form: 'tal', metodled: true, led: '7 + 10 = 17' } ] },
    { nr: 9, lov: 'prio-prioritering:metod', moment: 'Prioriteringsregeln', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '4 · (5 + 3) − 10', svar: 22, form: 'tal', metodled: true, led: '4 · 8 − 10 = 32 − 10 = 22' },
        { fraga: '60 − 3 · (8 + 7)', svar: 15, form: 'tal', metodled: true, led: '60 − 3 · 15 = 60 − 45 = 15' },
        { fraga: '(48 − 8) / 5 + 3 · 6', svar: 26, form: 'tal', metodled: true, led: '40 / 5 + 3 · 6 = 8 + 18 = 26' },
        { fraga: '1,5 · (12 − 4) + 2,5', svar: 14.5, form: 'tal', metodled: true, led: '1,5 · 8 + 2,5 = 12 + 2,5 = 14,5' } ] },
    { nr: 10, lov: 'prio-negativt', moment: 'Prioriteringsregeln med negativa tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '3 · 4 − 20', svar: -8, form: 'tal', metodled: true, led: '12 − 20 = −8' },
        { fraga: '2 · 5 − 4 · 6', svar: -14, form: 'tal', metodled: true, led: '10 − 24 = −14' },
        { fraga: '−3 · 6 + 8', svar: -10, form: 'tal', metodled: true, led: '−18 + 8 = −10' },
        { fraga: '5 − 2 · (−4) · 3', svar: 29, form: 'tal', metodled: true, led: '5 − (−24) = 29' } ] },
    { nr: 11, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ + 3 · 10 = 50', luckor: [20] },
        { fraga: '(☐ − 4) · 6 = 42', luckor: [11] },
        { fraga: '2 · ☐ − 15 = −3', luckor: [6] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-4-b', namn: 'Negativa tal och prioriteringsregeln', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 4 Negativa tal och prioriteringsregeln · variant B',
  kortTitel: 'Negativa tal och prioriteringsregeln · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 4 Negativa tal och prioriteringsregeln, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-4-negativa-prio-B.md
  moment: [
    { namn: 'Negativa tal: storlek', lov: ['neg-begrepp:begrepp'] },
    { namn: 'Addition och subtraktion med negativa tal', lov: ['neg-rakna:addsub'] },
    { namn: 'Multiplikation och division med negativa tal', lov: ['neg-rakna:multdiv'] },
    { namn: 'Prioriteringsregeln', lov: ['prio-prioritering:rakna', 'prio-prioritering:metod'] },
    { namn: 'Prioriteringsregeln med negativa tal', lov: ['prio-negativt'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '−3   4   −8', ordning: [-8, -3, 4] },
        { fraga: '−5   2   −7   0   −1,5', ordning: [-7, -5, -1.5, 0, 2] },
        { fraga: '−0,6   −0,06   −6   0,6   −0,66', ordning: [-6, -0.66, -0.6, -0.06, 0.6] } ] },
    { nr: 2, lov: 'neg-begrepp:begrepp', moment: 'Negativa tal: storlek', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '−4 och 4', svar: 0, form: 'tal', likhet: false },
        { fraga: '−9 och 5', svar: -2, form: 'tal', likhet: false },
        { fraga: '−7,5 och −1,5', svar: -4.5, form: 'tal', likhet: false } ] },
    { nr: 3, lov: 'neg-rakna:addsub', moment: 'Addition och subtraktion med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−9 + 5', svar: -4, form: 'tal' },
        { fraga: '4 − 13', svar: -9, form: 'tal' },
        { fraga: '−6 − 8', svar: -14, form: 'tal' },
        { fraga: '−4,6 + 2,8', svar: -1.8, form: 'tal' } ] },
    { nr: 4, lov: 'neg-rakna:addsub', moment: 'Addition och subtraktion med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '9 + (−3)', svar: 6, form: 'tal' },
        { fraga: '4 + (−15)', svar: -11, form: 'tal' },
        { fraga: '−5 − (−13)', svar: 8, form: 'tal' },
        { fraga: '−3,5 − (−5,75)', svar: 2.25, form: 'tal' } ] },
    { nr: 5, lov: 'neg-rakna:multdiv', moment: 'Multiplikation och division med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−4 · 6', svar: -24, form: 'tal' },
        { fraga: '(−6) · (−9)', svar: 54, form: 'tal' },
        { fraga: '6 · (−2,5)', svar: -15, form: 'tal' },
        { fraga: '−4 · (−0,25) · (−7)', svar: -7, form: 'tal' } ] },
    { nr: 6, lov: 'neg-rakna:multdiv', moment: 'Multiplikation och division med negativa tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '−35 / 7', svar: -5, form: 'tal' },
        { fraga: '−56 / (−8)', svar: 7, form: 'tal' },
        { fraga: '3,6 / (−0,4)', svar: -9, form: 'tal' },
        { fraga: '(−48) / (−6) / (−2)', svar: -4, form: 'tal' } ] },
    { nr: 7, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '(8 + 2) · 7', svar: 70, form: 'tal', metodled: true, led: '10 · 7 = 70' },
        { fraga: '56 / (11 − 4)', svar: 8, form: 'tal', metodled: true, led: '56 / 7 = 8' },
        { fraga: '(16 − 6) · (2 + 3,5)', svar: 55, form: 'tal', metodled: true, led: '10 · 5,5 = 55' } ] },
    { nr: 8, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '9 + 4 · 5', svar: 29, form: 'tal', metodled: true, led: '9 + 20 = 29' },
        { fraga: '52 − 35 / 7', svar: 47, form: 'tal', metodled: true, led: '52 − 5 = 47' },
        { fraga: '7 · 9 − 4 · 8', svar: 31, form: 'tal', metodled: true, led: '63 − 32 = 31' },
        { fraga: '54 / 6 + 8 · 1,5', svar: 21, form: 'tal', metodled: true, led: '9 + 12 = 21' } ] },
    { nr: 9, lov: 'prio-prioritering:metod', moment: 'Prioriteringsregeln', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '5 · (2 + 4) − 12', svar: 18, form: 'tal', metodled: true, led: '5 · 6 − 12 = 30 − 12 = 18' },
        { fraga: '70 − 4 · (6 + 9)', svar: 10, form: 'tal', metodled: true, led: '70 − 4 · 15 = 70 − 60 = 10' },
        { fraga: '(42 − 6) / 4 + 2 · 9', svar: 27, form: 'tal', metodled: true, led: '36 / 4 + 2 · 9 = 9 + 18 = 27' },
        { fraga: '2,5 · (9 − 3) + 3,5', svar: 18.5, form: 'tal', metodled: true, led: '2,5 · 6 + 3,5 = 15 + 3,5 = 18,5' } ] },
    { nr: 10, lov: 'prio-negativt', moment: 'Prioriteringsregeln med negativa tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '2 · 6 − 18', svar: -6, form: 'tal', metodled: true, led: '12 − 18 = −6' },
        { fraga: '3 · 2 − 5 · 4', svar: -14, form: 'tal', metodled: true, led: '6 − 20 = −14' },
        { fraga: '−4 · 7 + 9', svar: -19, form: 'tal', metodled: true, led: '−28 + 9 = −19' },
        { fraga: '7 − 3 · (−2) · 4', svar: 31, form: 'tal', metodled: true, led: '7 − (−24) = 31' } ] },
    { nr: 11, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ + 4 · 10 = 65', luckor: [25] },
        { fraga: '(☐ − 3) · 7 = 56', luckor: [11] },
        { fraga: '3 · ☐ − 20 = −2', luckor: [6] } ] }
  ]
});
