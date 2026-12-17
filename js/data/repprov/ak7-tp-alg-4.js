/* ak7-tp-alg-4.js — TERMINSPROVET, Algebra, bok 4 "Balansmetoden", variant A och B (Joachim 2026-12-11, order Terminsprov, del
   Algebra). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-alg-4-a och ak7-tp-alg-4-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-algebra-4-ekvationer.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN"): bokstäverna x, y och n på knappsatsen (keypadBokstaver).
   Rättningen följer facits märkning: form: uttryck → uttryck (bladens uttrycksrättning), form: förenklat → forenkla
   (AlgBrak.gradePoly), insättning med mellanled/metodled → insatt (bladens insättning, leden på värde), radform
   ekvation och uträkning → rader (ekvationssidans radfunktion; EkvRattare i läget utskriven). Bok 4: ekvationen står
   tryckt som radernas första rad (ekvation). led: facits kedja eller rader. svarEnhet: facits enhet ("7 år"). */
Repprov.registrera({
  id: 'ak7-tp-alg-4-a', namn: 'Balansmetoden', titel: 'Plugg till slutprov · Algebra · 4 Balansmetoden · variant A',
  kortTitel: 'Balansmetoden · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 4 Balansmetoden, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-4-ekvationer.md
  moment: [
    { namn: 'Ett steg', lov: ['alg-ekv-ensidig:rakna'] },
    { namn: 'Två steg', lov: ['alg-ekv-ensidig:rakna'] },
    { namn: 'Variabel i båda leden', lov: ['alg-ekv-badaled:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-ensidig:rakna', moment: 'Ett steg', rubrik: 'Lös ekvationen med balansmetoden. Gör samma sak i båda leden. Skriv raderna.',
      delar: [
        { fraga: 'x + 7 = 19', svar: 12, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x + 7', hl: '19' }, minRader: 3, led: [['x + 7', '19'], ['x + 7 − 7', '19 − 7'], ['x', '12']] },
        { fraga: 'x − 6 = 15', svar: 21, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x − 6', hl: '15' }, minRader: 3, led: [['x − 6', '15'], ['x − 6 + 6', '15 + 6'], ['x', '21']] },
        { fraga: '3x = 24', svar: 8, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x', hl: '24' }, minRader: 3, led: [['3x', '24'], ['3x/3', '24/3'], ['x', '8']] },
        { fraga: 'x/4 = 6', svar: 24, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/4', hl: '6' }, minRader: 3, led: [['x/4', '6'], ['x/4 · 4', '6 · 4'], ['x', '24']] } ] },
    { nr: 2, lov: 'alg-ekv-ensidig:rakna', moment: 'Två steg', rubrik: 'Lös ekvationen med balansmetoden. Ta först bort talet som läggs till eller dras bort, och dela sedan. Skriv raderna.',
      delar: [
        { fraga: '3x + 1 = 10', svar: 3, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x + 1', hl: '10' }, minRader: 5, led: [['3x + 1', '10'], ['3x + 1 − 1', '10 − 1'], ['3x', '9'], ['3x/3', '9/3'], ['x', '3']] },
        { fraga: '3x + 5 = 26', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x + 5', hl: '26' }, minRader: 5, led: [['3x + 5', '26'], ['3x + 5 − 5', '26 − 5'], ['3x', '21'], ['3x/3', '21/3'], ['x', '7']] },
        { fraga: '4x − 7 = 21', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4x − 7', hl: '21' }, minRader: 5, led: [['4x − 7', '21'], ['4x − 7 + 7', '21 + 7'], ['4x', '28'], ['4x/4', '28/4'], ['x', '7']] },
        { fraga: 'x/3 + 2 = 9', svar: 21, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/3 + 2', hl: '9' }, minRader: 5, led: [['x/3 + 2', '9'], ['x/3 + 2 − 2', '9 − 2'], ['x/3', '7'], ['x/3 · 3', '7 · 3'], ['x', '21']] } ] },
    { nr: 3, lov: 'alg-ekv-badaled:rakna', moment: 'Variabel i båda leden', rubrik: 'Lös ekvationen med balansmetoden. Samla x i ett led först. Skriv raderna.',
      delar: [
        { fraga: '3x = x + 8', svar: 4, rader: 'ekvation', variabel: 'x', ekvation: { vl: '3x', hl: 'x + 8' }, minRader: 5, led: [['3x', 'x + 8'], ['3x − x', 'x + 8 − x'], ['2x', '8'], ['2x/2', '8/2'], ['x', '4']] },
        { fraga: '4x + 9 = 3x + 15', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4x + 9', hl: '3x + 15' }, minRader: 5, led: [['4x + 9', '3x + 15'], ['4x + 9 − 3x', '3x + 15 − 3x'], ['x + 9', '15'], ['x + 9 − 9', '15 − 9'], ['x', '6']] },
        { fraga: '5x + 3 = 2x + 18', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x + 3', hl: '2x + 18' }, minRader: 7, led: [['5x + 3', '2x + 18'], ['5x + 3 − 2x', '2x + 18 − 2x'], ['3x + 3', '18'], ['3x + 3 − 3', '18 − 3'], ['3x', '15'], ['3x/3', '15/3'], ['x', '5']] },
        { fraga: '6x − 4 = 2x + 16', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x − 4', hl: '2x + 16' }, minRader: 7, led: [['6x − 4', '2x + 16'], ['6x − 4 − 2x', '2x + 16 − 2x'], ['4x − 4', '16'], ['4x − 4 + 4', '16 + 4'], ['4x', '20'], ['4x/4', '20/4'], ['x', '5']] } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-alg-4-b', namn: 'Balansmetoden', titel: 'Plugg till slutprov · Algebra · 4 Balansmetoden · variant B',
  kortTitel: 'Balansmetoden · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 4 Balansmetoden, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-4-ekvationer-B.md
  moment: [
    { namn: 'Ett steg', lov: ['alg-ekv-ensidig:rakna'] },
    { namn: 'Två steg', lov: ['alg-ekv-ensidig:rakna'] },
    { namn: 'Variabel i båda leden', lov: ['alg-ekv-badaled:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-ekv-ensidig:rakna', moment: 'Ett steg', rubrik: 'Lös ekvationen med balansmetoden. Gör samma sak i båda leden. Skriv raderna.',
      delar: [
        { fraga: 'x + 9 = 23', svar: 14, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x + 9', hl: '23' }, minRader: 3, led: [['x + 9', '23'], ['x + 9 − 9', '23 − 9'], ['x', '14']] },
        { fraga: 'x − 8 = 17', svar: 25, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x − 8', hl: '17' }, minRader: 3, led: [['x − 8', '17'], ['x − 8 + 8', '17 + 8'], ['x', '25']] },
        { fraga: '7x = 42', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '7x', hl: '42' }, minRader: 3, led: [['7x', '42'], ['7x/7', '42/7'], ['x', '6']] },
        { fraga: 'x/5 = 9', svar: 45, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/5', hl: '9' }, minRader: 3, led: [['x/5', '9'], ['x/5 · 5', '9 · 5'], ['x', '45']] } ] },
    { nr: 2, lov: 'alg-ekv-ensidig:rakna', moment: 'Två steg', rubrik: 'Lös ekvationen med balansmetoden. Ta först bort talet som läggs till eller dras bort, och dela sedan. Skriv raderna.',
      delar: [
        { fraga: '2x + 9 = 15', svar: 3, rader: 'ekvation', variabel: 'x', ekvation: { vl: '2x + 9', hl: '15' }, minRader: 5, led: [['2x + 9', '15'], ['2x + 9 − 9', '15 − 9'], ['2x', '6'], ['2x/2', '6/2'], ['x', '3']] },
        { fraga: '5x + 4 = 39', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x + 4', hl: '39' }, minRader: 5, led: [['5x + 4', '39'], ['5x + 4 − 4', '39 − 4'], ['5x', '35'], ['5x/5', '35/5'], ['x', '7']] },
        { fraga: '6x − 9 = 33', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x − 9', hl: '33' }, minRader: 5, led: [['6x − 9', '33'], ['6x − 9 + 9', '33 + 9'], ['6x', '42'], ['6x/6', '42/6'], ['x', '7']] },
        { fraga: 'x/2 + 5 = 13', svar: 16, rader: 'ekvation', variabel: 'x', ekvation: { vl: 'x/2 + 5', hl: '13' }, minRader: 5, led: [['x/2 + 5', '13'], ['x/2 + 5 − 5', '13 − 5'], ['x/2', '8'], ['x/2 · 2', '8 · 2'], ['x', '16']] } ] },
    { nr: 3, lov: 'alg-ekv-badaled:rakna', moment: 'Variabel i båda leden', rubrik: 'Lös ekvationen med balansmetoden. Samla x i ett led först. Skriv raderna.',
      delar: [
        { fraga: '4x = 2x + 10', svar: 5, rader: 'ekvation', variabel: 'x', ekvation: { vl: '4x', hl: '2x + 10' }, minRader: 5, led: [['4x', '2x + 10'], ['4x − 2x', '2x + 10 − 2x'], ['2x', '10'], ['2x/2', '10/2'], ['x', '5']] },
        { fraga: '6x + 4 = 5x + 13', svar: 9, rader: 'ekvation', variabel: 'x', ekvation: { vl: '6x + 4', hl: '5x + 13' }, minRader: 5, led: [['6x + 4', '5x + 13'], ['6x + 4 − 5x', '5x + 13 − 5x'], ['x + 4', '13'], ['x + 4 − 4', '13 − 4'], ['x', '9']] },
        { fraga: '7x + 3 = 3x + 27', svar: 6, rader: 'ekvation', variabel: 'x', ekvation: { vl: '7x + 3', hl: '3x + 27' }, minRader: 7, led: [['7x + 3', '3x + 27'], ['7x + 3 − 3x', '3x + 27 − 3x'], ['4x + 3', '27'], ['4x + 3 − 3', '27 − 3'], ['4x', '24'], ['4x/4', '24/4'], ['x', '6']] },
        { fraga: '5x − 4 = 2x + 17', svar: 7, rader: 'ekvation', variabel: 'x', ekvation: { vl: '5x − 4', hl: '2x + 17' }, minRader: 7, led: [['5x − 4', '2x + 17'], ['5x − 4 − 2x', '2x + 17 − 2x'], ['3x − 4', '17'], ['3x − 4 + 4', '17 + 4'], ['3x', '21'], ['3x/3', '21/3'], ['x', '7']] } ] }
  ]
});
