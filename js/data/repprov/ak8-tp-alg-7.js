/* ak8-tp-alg-7.js — TERMINSPROVET ÅK 8, Algebra, bok 7 "Ekvationer med parentes", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-7-a och ak8-tp-alg-7-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-7-ekvationer-parentes.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-7-a', namn: 'Ekvationer med parentes', titel: 'Plugg till slutprov åk 8 · Algebra · 7 Ekvationer med parentes',
  kortTitel: 'Ekvationer med parentes · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 7 Ekvationer med parentes, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-7-ekvationer-parentes.md
  moment: [
    { namn: 'Ekvationer med parentes', lov: ['alg-ekv-parentes:resonera'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-parentes:resonera', moment: 'Ekvationer med parentes', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '3(x + 2) = 21', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(x + 2)', hl: '21' }, minRader: 5, radkravFacit: true, led: [['3(x + 2)', '21'], ['3x + 6', '21'], ['3x + 6 − 6', '21 − 6'], ['3x', '15'], ['3x/3', '15/3'], ['x', '5']] },
        { fraga: '4(x − 3) = 28', svar: 10, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4(x − 3)', hl: '28' }, minRader: 5, radkravFacit: true, led: [['4(x − 3)', '28'], ['4x − 12', '28'], ['4x − 12 + 12', '28 + 12'], ['4x', '40'], ['4x/4', '40/4'], ['x', '10']] },
        { fraga: '5(2x + 1) = 45', svar: 4, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5(2x + 1)', hl: '45' }, minRader: 5, radkravFacit: true, led: [['5(2x + 1)', '45'], ['10x + 5', '45'], ['10x + 5 − 5', '45 − 5'], ['10x', '40'], ['10x/10', '40/10'], ['x', '4']] },
        { fraga: '2(3x − 4) = 3x + 7', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2(3x − 4)', hl: '3x + 7' }, minRader: 7, radkravFacit: true, led: [['2(3x − 4)', '3x + 7'], ['6x − 8', '3x + 7'], ['6x − 8 − 3x', '3x + 7 − 3x'], ['3x − 8', '7'], ['3x − 8 + 8', '7 + 8'], ['3x', '15'], ['3x/3', '15/3'], ['x', '5']] } ] },
    { nr: 2, lov: 'alg-ekv-parentes:resonera', moment: 'Ekvationer med parentes', rubrik: 'Lös ekvationen. Skriv mellanleden. Står det minus framför parentesen ska raden utan parentes stå med.',
      delar: [
        { fraga: 'x + (x + 6) = 30', svar: 12, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x + (x + 6)', hl: '30' }, minRader: 5, radkravFacit: true, led: [['x + (x + 6)', '30'], ['x + x + 6', '30'], ['2x + 6', '30'], ['2x + 6 − 6', '30 − 6'], ['2x', '24'], ['2x/2', '24/2'], ['x', '12']] },
        { fraga: '20 − (x + 4) = 9', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '20 − (x + 4)', hl: '9' }, parentesrad: ['20 − x − 4', '9'], minRader: 5, radkravFacit: true, led: [['20 − (x + 4)', '9'], ['20 − x − 4', '9'], ['16 − x', '9'], ['16 − x + x', '9 + x'], ['16', 'x + 9'], ['16 − 9', 'x + 9 − 9'], ['7', 'x'], ['x', '7']] },
        { fraga: '5x − (2x − 9) = 39', svar: 10, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x − (2x − 9)', hl: '39' }, parentesrad: ['5x − 2x + 9', '39'], minRader: 5, radkravFacit: true, led: [['5x − (2x − 9)', '39'], ['5x − 2x + 9', '39'], ['3x + 9', '39'], ['3x + 9 − 9', '39 − 9'], ['3x', '30'], ['3x/3', '30/3'], ['x', '10']] },
        { fraga: '6x − (2x + 5) = 2x + 9', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x − (2x + 5)', hl: '2x + 9' }, parentesrad: ['6x − 2x − 5', '2x + 9'], minRader: 7, radkravFacit: true, led: [['6x − (2x + 5)', '2x + 9'], ['6x − 2x − 5', '2x + 9'], ['4x − 5', '2x + 9'], ['4x − 5 − 2x', '2x + 9 − 2x'], ['2x − 5', '9'], ['2x − 5 + 5', '9 + 5'], ['2x', '14'], ['2x/2', '14/2'], ['x', '7']] } ] },
    { nr: 3, lov: 'alg-ekv-parentes:resonera', moment: 'Ekvationer med parentes', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '2(x + 3) = x + 10', svar: 4, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2(x + 3)', hl: 'x + 10' }, minRader: 5, radkravFacit: true, led: [['2(x + 3)', 'x + 10'], ['2x + 6', 'x + 10'], ['2x + 6 − x', 'x + 10 − x'], ['x + 6', '10'], ['x + 6 − 6', '10 − 6'], ['x', '4']] },
        { fraga: '3(x + 1) = 2(x + 4)', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(x + 1)', hl: '2(x + 4)' }, minRader: 5, radkravFacit: true, led: [['3(x + 1)', '2(x + 4)'], ['3x + 3', '2x + 8'], ['3x + 3 − 2x', '2x + 8 − 2x'], ['x + 3', '8'], ['x + 3 − 3', '8 − 3'], ['x', '5']] },
        { fraga: '5(x − 2) = 3(x + 2)', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5(x − 2)', hl: '3(x + 2)' }, minRader: 7, radkravFacit: true, led: [['5(x − 2)', '3(x + 2)'], ['5x − 10', '3x + 6'], ['5x − 10 − 3x', '3x + 6 − 3x'], ['2x − 10', '6'], ['2x − 10 + 10', '6 + 10'], ['2x', '16'], ['2x/2', '16/2'], ['x', '8']] },
        { fraga: '4(2x − 1) = 2(3x + 5)', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4(2x − 1)', hl: '2(3x + 5)' }, minRader: 7, radkravFacit: true, led: [['4(2x − 1)', '2(3x + 5)'], ['8x − 4', '6x + 10'], ['8x − 4 − 6x', '6x + 10 − 6x'], ['2x − 4', '10'], ['2x − 4 + 4', '10 + 4'], ['2x', '14'], ['2x/2', '14/2'], ['x', '7']] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-7-b', namn: 'Ekvationer med parentes', titel: 'Plugg till slutprov åk 8 · Algebra · 7 Ekvationer med parentes',
  kortTitel: 'Ekvationer med parentes · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 7 Ekvationer med parentes, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-7-ekvationer-parentes-B.md
  moment: [
    { namn: 'Ekvationer med parentes', lov: ['alg-ekv-parentes:resonera'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-parentes:resonera', moment: 'Ekvationer med parentes', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '4(x + 3) = 32', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4(x + 3)', hl: '32' }, minRader: 5, radkravFacit: true, led: [['4(x + 3)', '32'], ['4x + 12', '32'], ['4x + 12 − 12', '32 − 12'], ['4x', '20'], ['4x/4', '20/4'], ['x', '5']] },
        { fraga: '5(x − 2) = 35', svar: 9, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5(x − 2)', hl: '35' }, minRader: 5, radkravFacit: true, led: [['5(x − 2)', '35'], ['5x − 10', '35'], ['5x − 10 + 10', '35 + 10'], ['5x', '45'], ['5x/5', '45/5'], ['x', '9']] },
        { fraga: '3(2x + 5) = 51', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(2x + 5)', hl: '51' }, minRader: 5, radkravFacit: true, led: [['3(2x + 5)', '51'], ['6x + 15', '51'], ['6x + 15 − 15', '51 − 15'], ['6x', '36'], ['6x/6', '36/6'], ['x', '6']] },
        { fraga: '3(2x − 5) = 4x + 9', svar: 12, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(2x − 5)', hl: '4x + 9' }, minRader: 7, radkravFacit: true, led: [['3(2x − 5)', '4x + 9'], ['6x − 15', '4x + 9'], ['6x − 15 − 4x', '4x + 9 − 4x'], ['2x − 15', '9'], ['2x − 15 + 15', '9 + 15'], ['2x', '24'], ['2x/2', '24/2'], ['x', '12']] } ] },
    { nr: 2, lov: 'alg-ekv-parentes:resonera', moment: 'Ekvationer med parentes', rubrik: 'Lös ekvationen. Skriv mellanleden. Står det minus framför parentesen ska raden utan parentes stå med.',
      delar: [
        { fraga: 'x + (x + 8) = 36', svar: 14, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x + (x + 8)', hl: '36' }, minRader: 5, radkravFacit: true, led: [['x + (x + 8)', '36'], ['x + x + 8', '36'], ['2x + 8', '36'], ['2x + 8 − 8', '36 − 8'], ['2x', '28'], ['2x/2', '28/2'], ['x', '14']] },
        { fraga: '25 − (x + 6) = 11', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '25 − (x + 6)', hl: '11' }, parentesrad: ['25 − x − 6', '11'], minRader: 5, radkravFacit: true, led: [['25 − (x + 6)', '11'], ['25 − x − 6', '11'], ['19 − x', '11'], ['19 − x + x', '11 + x'], ['19', 'x + 11'], ['19 − 11', 'x + 11 − 11'], ['8', 'x'], ['x', '8']] },
        { fraga: '6x − (2x − 7) = 43', svar: 9, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x − (2x − 7)', hl: '43' }, parentesrad: ['6x − 2x + 7', '43'], minRader: 5, radkravFacit: true, led: [['6x − (2x − 7)', '43'], ['6x − 2x + 7', '43'], ['4x + 7', '43'], ['4x + 7 − 7', '43 − 7'], ['4x', '36'], ['4x/4', '36/4'], ['x', '9']] },
        { fraga: '7x − (3x + 4) = 2x + 12', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '7x − (3x + 4)', hl: '2x + 12' }, parentesrad: ['7x − 3x − 4', '2x + 12'], minRader: 7, radkravFacit: true, led: [['7x − (3x + 4)', '2x + 12'], ['7x − 3x − 4', '2x + 12'], ['4x − 4', '2x + 12'], ['4x − 4 − 2x', '2x + 12 − 2x'], ['2x − 4', '12'], ['2x − 4 + 4', '12 + 4'], ['2x', '16'], ['2x/2', '16/2'], ['x', '8']] } ] },
    { nr: 3, lov: 'alg-ekv-parentes:resonera', moment: 'Ekvationer med parentes', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '3(x + 2) = x + 14', svar: 4, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(x + 2)', hl: 'x + 14' }, minRader: 7, radkravFacit: true, led: [['3(x + 2)', 'x + 14'], ['3x + 6', 'x + 14'], ['3x + 6 − x', 'x + 14 − x'], ['2x + 6', '14'], ['2x + 6 − 6', '14 − 6'], ['2x', '8'], ['2x/2', '8/2'], ['x', '4']] },
        { fraga: '4(x + 2) = 3(x + 5)', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4(x + 2)', hl: '3(x + 5)' }, minRader: 5, radkravFacit: true, led: [['4(x + 2)', '3(x + 5)'], ['4x + 8', '3x + 15'], ['4x + 8 − 3x', '3x + 15 − 3x'], ['x + 8', '15'], ['x + 8 − 8', '15 − 8'], ['x', '7']] },
        { fraga: '6(x − 3) = 4(x + 1)', svar: 11, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6(x − 3)', hl: '4(x + 1)' }, minRader: 7, radkravFacit: true, led: [['6(x − 3)', '4(x + 1)'], ['6x − 18', '4x + 4'], ['6x − 18 − 4x', '4x + 4 − 4x'], ['2x − 18', '4'], ['2x − 18 + 18', '4 + 18'], ['2x', '22'], ['2x/2', '22/2'], ['x', '11']] },
        { fraga: '3(3x − 2) = 2(3x + 6)', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3(3x − 2)', hl: '2(3x + 6)' }, minRader: 7, radkravFacit: true, led: [['3(3x − 2)', '2(3x + 6)'], ['9x − 6', '6x + 12'], ['9x − 6 − 6x', '6x + 12 − 6x'], ['3x − 6', '12'], ['3x − 6 + 6', '12 + 6'], ['3x', '18'], ['3x/3', '18/3'], ['x', '6']] } ] }
  ]
});
