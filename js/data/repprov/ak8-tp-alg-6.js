/* ak8-tp-alg-6.js — TERMINSPROVET ÅK 8, Algebra, bok 6 "Ekvationer", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-6-a och ak8-tp-alg-6-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-6-ekvationer.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-6-a', namn: 'Ekvationer', titel: 'Plugg till slutprov åk 8 · Algebra · 6 Ekvationer',
  kortTitel: 'Ekvationer · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 6 Ekvationer, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-6-ekvationer.md
  moment: [
    { namn: 'Ett och två steg', lov: ['alg-ekv-ensidig:rakna'] },
    { namn: 'Variabel i båda leden', lov: ['alg-ekv-badaled:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-ensidig:rakna', moment: 'Ett och två steg', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: 'x + 19 = 47', svar: 28, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x + 19', hl: '47' }, minRader: 3, radkravFacit: true, led: [['x + 19', '47'], ['x + 19 − 19', '47 − 19'], ['x', '28']] },
        { fraga: 'x − 18 = 27', svar: 45, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x − 18', hl: '27' }, minRader: 3, radkravFacit: true, led: [['x − 18', '27'], ['x − 18 + 18', '27 + 18'], ['x', '45']] },
        { fraga: '6x = 96', svar: 16, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x', hl: '96' }, minRader: 3, radkravFacit: true, led: [['6x', '96'], ['6x/6', '96/6'], ['x', '16']] },
        { fraga: 'x/5 = 3,2', svar: 16, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/5', hl: '3,2' }, minRader: 3, radkravFacit: true, led: [['x/5', '3,2'], ['x/5 · 5', '3,2 · 5'], ['x', '16']] } ] },
    { nr: 2, lov: 'alg-ekv-ensidig:rakna', moment: 'Ett och två steg', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '2x + 3 = 15', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2x + 3', hl: '15' }, minRader: 5, radkravFacit: true, led: [['2x + 3', '15'], ['2x + 3 − 3', '15 − 3'], ['2x', '12'], ['2x/2', '12/2'], ['x', '6']] },
        { fraga: '5x − 4 = 31', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x − 4', hl: '31' }, minRader: 5, radkravFacit: true, led: [['5x − 4', '31'], ['5x − 4 + 4', '31 + 4'], ['5x', '35'], ['5x/5', '35/5'], ['x', '7']] },
        { fraga: 'x/4 + 6 = 11', svar: 20, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/4 + 6', hl: '11' }, minRader: 5, radkravFacit: true, led: [['x/4 + 6', '11'], ['x/4 + 6 − 6', '11 − 6'], ['x/4', '5'], ['x/4 · 4', '5 · 4'], ['x', '20']] },
        { fraga: '78 = 6x − 9', svar: 14.5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '78', hl: '6x − 9' }, minRader: 5, radkravFacit: true, led: [['78', '6x − 9'], ['78 + 9', '6x − 9 + 9'], ['87', '6x'], ['87/6', '6x/6'], ['14,5', 'x'], ['x', '14,5']] } ] },
    { nr: 3, lov: 'alg-ekv-badaled:rakna', moment: 'Variabel i båda leden', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '4x = x + 18', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4x', hl: 'x + 18' }, minRader: 5, radkravFacit: true, led: [['4x', 'x + 18'], ['4x − x', 'x + 18 − x'], ['3x', '18'], ['3x/3', '18/3'], ['x', '6']] },
        { fraga: '7x + 2 = 3x + 22', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '7x + 2', hl: '3x + 22' }, minRader: 7, radkravFacit: true, led: [['7x + 2', '3x + 22'], ['7x + 2 − 3x', '3x + 22 − 3x'], ['4x + 2', '22'], ['4x + 2 − 2', '22 − 2'], ['4x', '20'], ['4x/4', '20/4'], ['x', '5']] },
        { fraga: '8x − 5 = 5x + 16', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '8x − 5', hl: '5x + 16' }, minRader: 7, radkravFacit: true, led: [['8x − 5', '5x + 16'], ['8x − 5 − 5x', '5x + 16 − 5x'], ['3x − 5', '16'], ['3x − 5 + 5', '16 + 5'], ['3x', '21'], ['3x/3', '21/3'], ['x', '7']] },
        { fraga: '2x + 15 = 7x − 10', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2x + 15', hl: '7x − 10' }, minRader: 7, radkravFacit: true, led: [['2x + 15', '7x − 10'], ['2x + 15 − 2x', '7x − 10 − 2x'], ['15', '5x − 10'], ['15 + 10', '5x − 10 + 10'], ['25', '5x'], ['25/5', '5x/5'], ['5', 'x'], ['x', '5']] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-6-b', namn: 'Ekvationer', titel: 'Plugg till slutprov åk 8 · Algebra · 6 Ekvationer',
  kortTitel: 'Ekvationer · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 6 Ekvationer, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-6-ekvationer-B.md
  moment: [
    { namn: 'Ett och två steg', lov: ['alg-ekv-ensidig:rakna'] },
    { namn: 'Variabel i båda leden', lov: ['alg-ekv-badaled:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-ensidig:rakna', moment: 'Ett och två steg', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: 'x + 8 = 31', svar: 23, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x + 8', hl: '31' }, minRader: 3, radkravFacit: true, led: [['x + 8', '31'], ['x + 8 − 8', '31 − 8'], ['x', '23']] },
        { fraga: 'x − 7 = 26', svar: 33, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x − 7', hl: '26' }, minRader: 3, radkravFacit: true, led: [['x − 7', '26'], ['x − 7 + 7', '26 + 7'], ['x', '33']] },
        { fraga: '7x = 63', svar: 9, rader: 'ekvation', variabel: 'x', ekvation: { vl: '7x', hl: '63' }, minRader: 3, radkravFacit: true, led: [['7x', '63'], ['7x/7', '63/7'], ['x', '9']] },
        { fraga: 'x/4 = 2,5', svar: 10, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/4', hl: '2,5' }, minRader: 3, radkravFacit: true, led: [['x/4', '2,5'], ['x/4 · 4', '2,5 · 4'], ['x', '10']] } ] },
    { nr: 2, lov: 'alg-ekv-ensidig:rakna', moment: 'Ett och två steg', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '3x + 2 = 20', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x + 2', hl: '20' }, minRader: 5, radkravFacit: true, led: [['3x + 2', '20'], ['3x + 2 − 2', '20 − 2'], ['3x', '18'], ['3x/3', '18/3'], ['x', '6']] },
        { fraga: '6x − 5 = 37', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x − 5', hl: '37' }, minRader: 5, radkravFacit: true, led: [['6x − 5', '37'], ['6x − 5 + 5', '37 + 5'], ['6x', '42'], ['6x/6', '42/6'], ['x', '7']] },
        { fraga: 'x/6 + 5 = 9', svar: 24, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/6 + 5', hl: '9' }, minRader: 5, radkravFacit: true, led: [['x/6 + 5', '9'], ['x/6 + 5 − 5', '9 − 5'], ['x/6', '4'], ['x/6 · 6', '4 · 6'], ['x', '24']] },
        { fraga: '61 = 4x − 3', svar: 16, rader: 'ekvation', variabel: 'x', ekvation: { vl: '61', hl: '4x − 3' }, minRader: 5, radkravFacit: true, led: [['61', '4x − 3'], ['61 + 3', '4x − 3 + 3'], ['64', '4x'], ['64/4', '4x/4'], ['16', 'x'], ['x', '16']] } ] },
    { nr: 3, lov: 'alg-ekv-badaled:rakna', moment: 'Variabel i båda leden', rubrik: 'Lös ekvationen. Skriv mellanleden.',
      delar: [
        { fraga: '5x = x + 24', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x', hl: 'x + 24' }, minRader: 5, radkravFacit: true, led: [['5x', 'x + 24'], ['5x − x', 'x + 24 − x'], ['4x', '24'], ['4x/4', '24/4'], ['x', '6']] },
        { fraga: '8x + 3 = 5x + 27', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '8x + 3', hl: '5x + 27' }, minRader: 7, radkravFacit: true, led: [['8x + 3', '5x + 27'], ['8x + 3 − 5x', '5x + 27 − 5x'], ['3x + 3', '27'], ['3x + 3 − 3', '27 − 3'], ['3x', '24'], ['3x/3', '24/3'], ['x', '8']] },
        { fraga: '9x − 4 = 6x + 17', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '9x − 4', hl: '6x + 17' }, minRader: 7, radkravFacit: true, led: [['9x − 4', '6x + 17'], ['9x − 4 − 6x', '6x + 17 − 6x'], ['3x − 4', '17'], ['3x − 4 + 4', '17 + 4'], ['3x', '21'], ['3x/3', '21/3'], ['x', '7']] },
        { fraga: '3x + 22 = 8x − 13', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x + 22', hl: '8x − 13' }, minRader: 7, radkravFacit: true, led: [['3x + 22', '8x − 13'], ['3x + 22 − 3x', '8x − 13 − 3x'], ['22', '5x − 13'], ['22 + 13', '5x − 13 + 13'], ['35', '5x'], ['35/5', '5x/5'], ['7', 'x'], ['x', '7']] } ] }
  ]
});
