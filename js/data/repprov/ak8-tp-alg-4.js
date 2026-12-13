/* ak8-tp-alg-4.js — TERMINSPROVET ÅK 8, Algebra, bok 4 "Parenteser, svårare", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-4-a och ak8-tp-alg-4-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-4-parentes-svarare.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-4-a', namn: 'Parenteser, svårare', titel: 'Plugg till slutprov åk 8 · Algebra · 4 Parentes, svårare',
  kortTitel: 'Parenteser, svårare · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 4 Parenteser, svårare, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xynab', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-4-parentes-svarare.md
  moment: [
    { namn: 'Negativt tal framför parentes', lov: ['alg-multiplicera-parentes:rakna'] },
    { namn: 'Två variabler', lov: ['alg-forenkla-parentes:rakna'] },
    { namn: 'Uttryck som ger potenser', lov: ['alg-samla-faktor:rakna'] },
    { namn: 'Beräkna uttryck', lov: ['alg-berakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-multiplicera-parentes:rakna', moment: 'Negativt tal framför parentes', rubrik: 'Förenkla. Skriv mellanleden.',
      delar: [
        { fraga: '−3(x + 4)', svar: '−3x − 12', forenkla: true },
        { fraga: '−2(5x − 3)', svar: '6 − 10x', forenkla: true, ocksa: ['−10x + 6'] },
        { fraga: '20 − 4(x + 2)', svar: '12 − 4x', forenkla: true, kedja: true, parentesled: '20 − 4(x + 2)', ocksa: ['−4x + 12'], led: '20 − 4(x + 2) = 20 − (4x + 8) = 20 − 4x − 8 = 12 − 4x' },
        { fraga: '6x − 3(2x − 5) + 4', svar: '19', forenkla: true, kedja: true, parentesled: '6x − 3(2x − 5) + 4', led: '6x − 3(2x − 5) + 4 = 6x − (6x − 15) + 4 = 6x − 6x + 15 + 4 = 19' } ] },
    { nr: 2, lov: 'alg-forenkla-parentes:rakna', moment: 'Två variabler', rubrik: 'Förenkla. Skriv mellanleden.',
      delar: [
        { fraga: '(4x + 3y) + (2x − y)', svar: '6x + 2y', forenkla: true, kedja: true, mellanledValfritt: true, led: '(4x + 3y) + (2x − y) = 4x + 3y + 2x − y = 6x + 2y' },
        { fraga: '(5a + 2b) − (3a − 4b)', svar: '2a + 6b', forenkla: true, kedja: true, parentesled: '(5a + 2b) − (3a − 4b)', led: '(5a + 2b) − (3a − 4b) = 5a + 2b − 3a + 4b = 2a + 6b' },
        { fraga: '3(2x − y) + 4y', svar: '6x + y', forenkla: true, kedja: true, mellanledValfritt: true, led: '3(2x − y) + 4y = 6x − 3y + 4y = 6x + y' },
        { fraga: '2(3a + b) − (a − 5b)', svar: '5a + 7b', forenkla: true, kedja: true, parentesled: '2(3a + b) − (a − 5b)', led: '2(3a + b) − (a − 5b) = 6a + 2b − a + 5b = 5a + 7b' } ] },
    { nr: 3, lov: 'alg-samla-faktor:rakna', moment: 'Uttryck som ger potenser', rubrik: 'Förenkla. Skriv potenser med potensknappen.',
      delar: [
        { fraga: 'x · x', svar: 'x²', forenkla: true, potens: true },
        { fraga: '4x · 3x', svar: '12x²', forenkla: true, potens: true },
        { fraga: 'x(x + 5)', svar: 'x² + 5x', forenkla: true, potens: true },
        { figur: { typ: 'rektangel', bredd: '3x cm', hojd: '(2x + 5) cm' }, fraga: 'Skriv ett förenklat uttryck för rektangelns area.', svar: '6x² + 15x', forenkla: true, kedja: true, uppstallning: '3x(2x + 5)', potens: true, likhet: false } ] },
    { nr: 4, lov: 'alg-berakna:rakna', moment: 'Beräkna uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'x² + 4 när x = 6', svar: 40, visa: '40', insatt: { uttryck: 'x² + 4', varden: { x: 6 } }, metodled: true, led: '6² + 4 = 36 + 4 = 40', likhet: false },
        { fraga: '−2(x − 5) när x = 3', svar: 4, visa: '4', insatt: { uttryck: '−2(x − 5)', varden: { x: 3 } }, metodled: true, led: '−2 · (3 − 5) = −2 · (−2) = 4', likhet: false },
        { fraga: '3a − 2b när a = 4 och b = −3', svar: 18, visa: '18', insatt: { uttryck: '3a − 2b', varden: { a: 4, b: -3 } }, mellanled: true, led: '3 · 4 − 2 · (−3) = 12 − (−6) = 18', likhet: false },
        { fraga: '2x² − 3x när x = −2', svar: 14, visa: '14', insatt: { uttryck: '2x² − 3x', varden: { x: -2 } }, mellanled: true, led: '2 · (−2)² − 3 · (−2) = 2 · 4 + 6 = 8 + 6 = 14', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-4-b', namn: 'Parenteser, svårare', titel: 'Plugg till slutprov åk 8 · Algebra · 4 Parentes, svårare',
  kortTitel: 'Parenteser, svårare · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 4 Parenteser, svårare, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xynab', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-4-parentes-svarare-B.md
  moment: [
    { namn: 'Negativt tal framför parentes', lov: ['alg-multiplicera-parentes:rakna'] },
    { namn: 'Två variabler', lov: ['alg-forenkla-parentes:rakna'] },
    { namn: 'Uttryck som ger potenser', lov: ['alg-samla-faktor:rakna'] },
    { namn: 'Beräkna uttryck', lov: ['alg-berakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-multiplicera-parentes:rakna', moment: 'Negativt tal framför parentes', rubrik: 'Förenkla. Skriv mellanleden.',
      delar: [
        { fraga: '−4(x + 3)', svar: '−4x − 12', forenkla: true },
        { fraga: '−3(4x − 5)', svar: '15 − 12x', forenkla: true, ocksa: ['−12x + 15'] },
        { fraga: '30 − 5(x + 3)', svar: '15 − 5x', forenkla: true, kedja: true, parentesled: '30 − 5(x + 3)', ocksa: ['−5x + 15'], led: '30 − 5(x + 3) = 30 − (5x + 15) = 30 − 5x − 15 = 15 − 5x' },
        { fraga: '8x − 4(2x − 3) + 5', svar: '17', forenkla: true, kedja: true, parentesled: '8x − 4(2x − 3) + 5', led: '8x − 4(2x − 3) + 5 = 8x − (8x − 12) + 5 = 8x − 8x + 12 + 5 = 17' } ] },
    { nr: 2, lov: 'alg-forenkla-parentes:rakna', moment: 'Två variabler', rubrik: 'Förenkla. Skriv mellanleden.',
      delar: [
        { fraga: '(5x + 2y) + (3x − y)', svar: '8x + y', forenkla: true, kedja: true, mellanledValfritt: true, led: '(5x + 2y) + (3x − y) = 5x + 2y + 3x − y = 8x + y' },
        { fraga: '(6a + 3b) − (2a − 5b)', svar: '4a + 8b', forenkla: true, kedja: true, parentesled: '(6a + 3b) − (2a − 5b)', led: '(6a + 3b) − (2a − 5b) = 6a + 3b − 2a + 5b = 4a + 8b' },
        { fraga: '4(2x − y) + 7y', svar: '8x + 3y', forenkla: true, kedja: true, mellanledValfritt: true, led: '4(2x − y) + 7y = 8x − 4y + 7y = 8x + 3y' },
        { fraga: '3(2a + b) − (a − 4b)', svar: '5a + 7b', forenkla: true, kedja: true, parentesled: '3(2a + b) − (a − 4b)', led: '3(2a + b) − (a − 4b) = 6a + 3b − a + 4b = 5a + 7b' } ] },
    { nr: 3, lov: 'alg-samla-faktor:rakna', moment: 'Uttryck som ger potenser', rubrik: 'Förenkla. Skriv potenser med potensknappen.',
      delar: [
        { fraga: 'y · y', svar: 'y²', forenkla: true, potens: true },
        { fraga: '5x · 2x', svar: '10x²', forenkla: true, potens: true },
        { fraga: 'x(x + 7)', svar: 'x² + 7x', forenkla: true, potens: true },
        { figur: { typ: 'rektangel', bredd: '2x cm', hojd: '(3x + 4) cm' }, fraga: 'Skriv ett förenklat uttryck för rektangelns area.', svar: '6x² + 8x', forenkla: true, kedja: true, uppstallning: '2x(3x + 4)', potens: true, likhet: false } ] },
    { nr: 4, lov: 'alg-berakna:rakna', moment: 'Beräkna uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'x² + 9 när x = 7', svar: 58, visa: '58', insatt: { uttryck: 'x² + 9', varden: { x: 7 } }, metodled: true, led: '7² + 9 = 49 + 9 = 58', likhet: false },
        { fraga: '−3(x − 4) när x = 2', svar: 6, visa: '6', insatt: { uttryck: '−3(x − 4)', varden: { x: 2 } }, metodled: true, led: '−3 · (2 − 4) = −3 · (−2) = 6', likhet: false },
        { fraga: '4a − 3b när a = 5 och b = −2', svar: 26, visa: '26', insatt: { uttryck: '4a − 3b', varden: { a: 5, b: -2 } }, mellanled: true, led: '4 · 5 − 3 · (−2) = 20 − (−6) = 26', likhet: false },
        { fraga: '3x² − 2x när x = −3', svar: 33, visa: '33', insatt: { uttryck: '3x² − 2x', varden: { x: -3 } }, mellanled: true, led: '3 · (−3)² − 2 · (−3) = 3 · 9 + 6 = 27 + 6 = 33', likhet: false } ] }
  ]
});
