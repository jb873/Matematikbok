/* ak8-tp-alg-8.js — TERMINSPROVET ÅK 8, Algebra, bok 8 "Ekvationer, blandade", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-8-a och ak8-tp-alg-8-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-8-ekvationer-blandade.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-8-a', namn: 'Ekvationer, blandade', titel: 'Plugg till slutprov åk 8 · Algebra · 8 Ekvationer, blandade svårigheter',
  kortTitel: 'Ekvationer, blandade · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 8 Ekvationer, blandade, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-8-ekvationer-blandade.md
  moment: [
    { namn: 'Förenkla först', lov: ['alg-ekv-badaled:rakna'] },
    { namn: 'Flera parenteser', lov: ['alg-ekv-parentes:resonera'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-badaled:rakna', moment: 'Förenkla först', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '3x + 4 + 2x = 29', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x + 4 + 2x', hl: '29' }, minRader: 5, radkravFacit: true, led: [['3x + 4 + 2x', '29'], ['5x + 4', '29'], ['5x + 4 − 4', '29 − 4'], ['5x', '25'], ['5x/5', '25/5'], ['x', '5']] },
        { fraga: '7x − 3 − 2x + 8 = 40', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '7x − 3 − 2x + 8', hl: '40' }, minRader: 5, radkravFacit: true, led: [['7x − 3 − 2x + 8', '40'], ['5x + 5', '40'], ['5x + 5 − 5', '40 − 5'], ['5x', '35'], ['5x/5', '35/5'], ['x', '7']] },
        { fraga: '4x + 9 − x = 2x + 15', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4x + 9 − x', hl: '2x + 15' }, minRader: 5, radkravFacit: true, led: [['4x + 9 − x', '2x + 15'], ['3x + 9', '2x + 15'], ['3x + 9 − 2x', '2x + 15 − 2x'], ['x + 9', '15'], ['x + 9 − 9', '15 − 9'], ['x', '6']] },
        { fraga: '0,5x + 3 + 1,5x = 19 − 2x', svar: 4, rader: 'ekvation', variabel: 'x', ekvation: { vl: '0,5x + 3 + 1,5x', hl: '19 − 2x' }, minRader: 7, radkravFacit: true, led: [['0,5x + 3 + 1,5x', '19 − 2x'], ['2x + 3', '19 − 2x'], ['2x + 3 + 2x', '19 − 2x + 2x'], ['4x + 3', '19'], ['4x + 3 − 3', '19 − 3'], ['4x', '16'], ['4x/4', '16/4'], ['x', '4']] } ] },
    { nr: 2, lov: 'alg-ekv-parentes:resonera', moment: 'Flera parenteser', rubrik: 'Lös ekvationen. Skriv mellanleden. Raden där parentesen med minus framför är borttagen ska stå med.',
      delar: [
        { fraga: '2(x + 4) − (x + 3) = 12', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2(x + 4) − (x + 3)', hl: '12' }, parentesrad: ['2x + 8 − x − 3', '12'], minRader: 3, radkravFacit: true, led: [['2(x + 4) − (x + 3)', '12'], ['2x + 8 − x − 3', '12'], ['x + 5', '12'], ['x + 5 − 5', '12 − 5'], ['x', '7']] },
        { fraga: '3(x + 5) − (2x − 1) = 24', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(x + 5) − (2x − 1)', hl: '24' }, parentesrad: ['3x + 15 − 2x + 1', '24'], minRader: 3, radkravFacit: true, led: [['3(x + 5) − (2x − 1)', '24'], ['3x + 15 − 2x + 1', '24'], ['x + 16', '24'], ['x + 16 − 16', '24 − 16'], ['x', '8']] },
        { fraga: '4(2x − 1) − (3x + 6) = 15', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4(2x − 1) − (3x + 6)', hl: '15' }, parentesrad: ['8x − 4 − 3x − 6', '15'], minRader: 5, radkravFacit: true, led: [['4(2x − 1) − (3x + 6)', '15'], ['8x − 4 − 3x − 6', '15'], ['5x − 10', '15'], ['5x − 10 + 10', '15 + 10'], ['5x', '25'], ['5x/5', '25/5'], ['x', '5']] },
        { fraga: '30 − 2(x + 3) = 4(x − 3)', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '30 − 2(x + 3)', hl: '4(x − 3)' }, parentesrad: ['30 − 2x − 6', '4x − 12'], minRader: 7, radkravFacit: true, led: [['30 − 2(x + 3)', '4(x − 3)'], ['30 − (2x + 6)', '4x − 12'], ['30 − 2x − 6', '4x − 12'], ['24 − 2x', '4x − 12'], ['24 − 2x + 2x', '4x − 12 + 2x'], ['24', '6x − 12'], ['24 + 12', '6x − 12 + 12'], ['36', '6x'], ['36/6', '6x/6'], ['6', 'x'], ['x', '6']] } ] },
    { nr: 3, lov: 'alg-ekv-parentes:resonera', moment: 'Flera parenteser', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '2x + (x + 5) = x + 17', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2x + (x + 5)', hl: 'x + 17' }, minRader: 7, radkravFacit: true, led: [['2x + (x + 5)', 'x + 17'], ['2x + x + 5', 'x + 17'], ['3x + 5', 'x + 17'], ['3x + 5 − x', 'x + 17 − x'], ['2x + 5', '17'], ['2x + 5 − 5', '17 − 5'], ['2x', '12'], ['2x/2', '12/2'], ['x', '6']] },
        { fraga: '3(x + 2) − x = 2(x − 1) + x', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(x + 2) − x', hl: '2(x − 1) + x' }, minRader: 5, radkravFacit: true, led: [['3(x + 2) − x', '2(x − 1) + x'], ['3x + 6 − x', '2x − 2 + x'], ['2x + 6', '3x − 2'], ['2x + 6 − 2x', '3x − 2 − 2x'], ['6', 'x − 2'], ['6 + 2', 'x − 2 + 2'], ['8', 'x'], ['x', '8']] },
        { fraga: '5x − (x − 4) = 3(x + 3)', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x − (x − 4)', hl: '3(x + 3)' }, parentesrad: ['5x − x + 4', '3x + 9'], minRader: 5, radkravFacit: true, led: [['5x − (x − 4)', '3(x + 3)'], ['5x − x + 4', '3x + 9'], ['4x + 4', '3x + 9'], ['4x + 4 − 3x', '3x + 9 − 3x'], ['x + 4', '9'], ['x + 4 − 4', '9 − 4'], ['x', '5']] },
        { fraga: '2(3x − 1) − (x + 4) = 3(x + 2) + 4', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2(3x − 1) − (x + 4)', hl: '3(x + 2) + 4' }, parentesrad: ['6x − 2 − x − 4', '3x + 6 + 4'], minRader: 7, radkravFacit: true, led: [['2(3x − 1) − (x + 4)', '3(x + 2) + 4'], ['6x − 2 − x − 4', '3x + 6 + 4'], ['5x − 6', '3x + 10'], ['5x − 6 − 3x', '3x + 10 − 3x'], ['2x − 6', '10'], ['2x − 6 + 6', '10 + 6'], ['2x', '16'], ['2x/2', '16/2'], ['x', '8']] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-8-b', namn: 'Ekvationer, blandade', titel: 'Plugg till slutprov åk 8 · Algebra · 8 Ekvationer, blandade svårigheter',
  kortTitel: 'Ekvationer, blandade · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 8 Ekvationer, blandade, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-8-ekvationer-blandade-B.md
  moment: [
    { namn: 'Förenkla först', lov: ['alg-ekv-badaled:rakna'] },
    { namn: 'Flera parenteser', lov: ['alg-ekv-parentes:resonera'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-badaled:rakna', moment: 'Förenkla först', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '4x + 6 + 3x = 41', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4x + 6 + 3x', hl: '41' }, minRader: 5, radkravFacit: true, led: [['4x + 6 + 3x', '41'], ['7x + 6', '41'], ['7x + 6 − 6', '41 − 6'], ['7x', '35'], ['7x/7', '35/7'], ['x', '5']] },
        { fraga: '6x − 4 − x + 9 = 45', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x − 4 − x + 9', hl: '45' }, minRader: 5, radkravFacit: true, led: [['6x − 4 − x + 9', '45'], ['5x + 5', '45'], ['5x + 5 − 5', '45 − 5'], ['5x', '40'], ['5x/5', '40/5'], ['x', '8']] },
        { fraga: '5x + 7 − 2x = x + 19', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x + 7 − 2x', hl: 'x + 19' }, minRader: 7, radkravFacit: true, led: [['5x + 7 − 2x', 'x + 19'], ['3x + 7', 'x + 19'], ['3x + 7 − x', 'x + 19 − x'], ['2x + 7', '19'], ['2x + 7 − 7', '19 − 7'], ['2x', '12'], ['2x/2', '12/2'], ['x', '6']] },
        { fraga: '1,5x + 2 + 0,5x = 26 − 2x', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '1,5x + 2 + 0,5x', hl: '26 − 2x' }, minRader: 7, radkravFacit: true, led: [['1,5x + 2 + 0,5x', '26 − 2x'], ['2x + 2', '26 − 2x'], ['2x + 2 + 2x', '26 − 2x + 2x'], ['4x + 2', '26'], ['4x + 2 − 2', '26 − 2'], ['4x', '24'], ['4x/4', '24/4'], ['x', '6']] } ] },
    { nr: 2, lov: 'alg-ekv-parentes:resonera', moment: 'Flera parenteser', rubrik: 'Lös ekvationen. Skriv mellanleden. Raden där parentesen med minus framför är borttagen ska stå med.',
      delar: [
        { fraga: '3(x + 2) − (2x + 1) = 14', svar: 9, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(x + 2) − (2x + 1)', hl: '14' }, parentesrad: ['3x + 6 − 2x − 1', '14'], minRader: 3, radkravFacit: true, led: [['3(x + 2) − (2x + 1)', '14'], ['3x + 6 − 2x − 1', '14'], ['x + 5', '14'], ['x + 5 − 5', '14 − 5'], ['x', '9']] },
        { fraga: '4(x + 3) − (3x − 2) = 21', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4(x + 3) − (3x − 2)', hl: '21' }, parentesrad: ['4x + 12 − 3x + 2', '21'], minRader: 3, radkravFacit: true, led: [['4(x + 3) − (3x − 2)', '21'], ['4x + 12 − 3x + 2', '21'], ['x + 14', '21'], ['x + 14 − 14', '21 − 14'], ['x', '7']] },
        { fraga: '5(2x − 1) − (4x + 7) = 24', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5(2x − 1) − (4x + 7)', hl: '24' }, parentesrad: ['10x − 5 − 4x − 7', '24'], minRader: 5, radkravFacit: true, led: [['5(2x − 1) − (4x + 7)', '24'], ['10x − 5 − 4x − 7', '24'], ['6x − 12', '24'], ['6x − 12 + 12', '24 + 12'], ['6x', '36'], ['6x/6', '36/6'], ['x', '6']] },
        { fraga: '40 − 3(x + 2) = 5(x − 2)', svar: 5.5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '40 − 3(x + 2)', hl: '5(x − 2)' }, parentesrad: ['40 − 3x − 6', '5x − 10'], minRader: 7, radkravFacit: true, led: [['40 − 3(x + 2)', '5(x − 2)'], ['40 − (3x + 6)', '5x − 10'], ['40 − 3x − 6', '5x − 10'], ['34 − 3x', '5x − 10'], ['34 − 3x + 3x', '5x − 10 + 3x'], ['34', '8x − 10'], ['34 + 10', '8x − 10 + 10'], ['44', '8x'], ['44/8', '8x/8'], ['5,5', 'x'], ['x', '5,5']] } ] },
    { nr: 3, lov: 'alg-ekv-parentes:resonera', moment: 'Flera parenteser', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '3x + (x + 4) = 2x + 18', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x + (x + 4)', hl: '2x + 18' }, minRader: 7, radkravFacit: true, led: [['3x + (x + 4)', '2x + 18'], ['3x + x + 4', '2x + 18'], ['4x + 4', '2x + 18'], ['4x + 4 − 2x', '2x + 18 − 2x'], ['2x + 4', '18'], ['2x + 4 − 4', '18 − 4'], ['2x', '14'], ['2x/2', '14/2'], ['x', '7']] },
        { fraga: '4(x + 1) − x = 2(x + 3) + 2x', svar: -2, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4(x + 1) − x', hl: '2(x + 3) + 2x' }, minRader: 5, radkravFacit: true, led: [['4(x + 1) − x', '2(x + 3) + 2x'], ['4x + 4 − x', '2x + 6 + 2x'], ['3x + 4', '4x + 6'], ['3x + 4 − 3x', '4x + 6 − 3x'], ['4', 'x + 6'], ['4 − 6', 'x + 6 − 6'], ['−2', 'x'], ['x', '−2']] },
        { fraga: '6x − (x − 6) = 4(x + 3)', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x − (x − 6)', hl: '4(x + 3)' }, parentesrad: ['6x − x + 6', '4x + 12'], minRader: 5, radkravFacit: true, led: [['6x − (x − 6)', '4(x + 3)'], ['6x − x + 6', '4x + 12'], ['5x + 6', '4x + 12'], ['5x + 6 − 4x', '4x + 12 − 4x'], ['x + 6', '12'], ['x + 6 − 6', '12 − 6'], ['x', '6']] },
        { fraga: '3(2x − 1) − (x + 5) = 2(x + 4) + 2', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(2x − 1) − (x + 5)', hl: '2(x + 4) + 2' }, parentesrad: ['6x − 3 − x − 5', '2x + 8 + 2'], minRader: 7, radkravFacit: true, led: [['3(2x − 1) − (x + 5)', '2(x + 4) + 2'], ['6x − 3 − x − 5', '2x + 8 + 2'], ['5x − 8', '2x + 10'], ['5x − 8 − 2x', '2x + 10 − 2x'], ['3x − 8', '10'], ['3x − 8 + 8', '10 + 8'], ['3x', '18'], ['3x/3', '18/3'], ['x', '6']] } ] }
  ]
});
