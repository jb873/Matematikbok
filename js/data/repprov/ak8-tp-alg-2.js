/* ak8-tp-alg-2.js — TERMINSPROVET ÅK 8, Algebra, bok 2 "Förenkla uttryck", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-2-a och ak8-tp-alg-2-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-2-forenkla.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-2-a', namn: 'Förenkla uttryck', titel: 'Plugg till slutprov åk 8 · Algebra · 2 Förenkla uttryck',
  kortTitel: 'Förenkla uttryck · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 2 Förenkla uttryck, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-2-forenkla.md
  moment: [
    { namn: 'Samla termer', lov: ['alg-samla:rakna'] },
    { namn: 'Multiplicera och dela en term', lov: ['alg-samla-faktor:rakna'] },
    { namn: 'Förenkla och beräkna', lov: ['alg-berakna:rakna'] },
    { namn: 'Tillämpning', lov: ['alg-skriva:kommunikation'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-samla:rakna', moment: 'Samla termer', rubrik: 'Förenkla.',
      delar: [
        { fraga: 'x + x + x + x + x + x + x', svar: '7x', forenkla: true },
        { fraga: '8x + 3x − 5x', svar: '6x', forenkla: true },
        { fraga: '13y − y', svar: '12y', forenkla: true },
        { fraga: '4,5x − 1,5x + x', svar: '4x', forenkla: true } ] },
    { nr: 2, lov: 'alg-samla-faktor:rakna', moment: 'Multiplicera och dela en term', rubrik: 'Förenkla.',
      delar: [
        { fraga: '2 · 7x', svar: '14x', forenkla: true },
        { fraga: '7y · 5', svar: '35y', forenkla: true },
        { fraga: '28x/7', svar: '4x', forenkla: true },
        { fraga: '1,5 · 8x', svar: '12x', forenkla: true } ] },
    { nr: 3, lov: 'alg-samla:rakna', moment: 'Samla termer', rubrik: 'Förenkla.',
      delar: [
        { fraga: '3x + 4 + 5x + 2', svar: '8x + 6', forenkla: true },
        { fraga: '7x + 2 + 3x − 9', svar: '10x − 7', forenkla: true },
        { fraga: '5x + 4y + 2x − 3y', svar: '7x + y', forenkla: true },
        { fraga: '4x + 7y + 6 + 3x − 10y − 8', svar: '7x − 3y − 2', forenkla: true } ] },
    { nr: 4, lov: 'alg-samla:rakna', moment: 'Samla termer', rubrik: 'Förenkla.',
      delar: [
        { fraga: '5x − 12x', svar: '−7x', forenkla: true },
        { fraga: '11 + 2x − 8x', svar: '11 − 6x', forenkla: true, ocksa: ['−6x + 11'] },
        { fraga: '0,8x + 2,5x', svar: '3,3x', forenkla: true },
        { fraga: '2,5x − 4 − 3,5x + 1,5', svar: '−x − 2,5', forenkla: true } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Förenkla och beräkna', rubrik: '',
      delar: [
        { fraga: 'Förenkla. 3x + 7 + 4x − 2', svar: '7x + 5', forenkla: true },
        { fraga: 'Beräkna värdet av det förenklade uttrycket när x = 6. Skriv mellanleden.', svar: 47, visa: '47', insatt: { uttryck: '7x + 5', varden: { x: 6 } }, mellanled: true, led: '7 · 6 + 5 = 42 + 5 = 47', likhet: false },
        { fraga: 'Förenkla. 6x − 4 − 2x + 10', svar: '4x + 6', forenkla: true },
        { fraga: 'Beräkna värdet av det förenklade uttrycket i c när x = −3. Skriv mellanleden.', svar: -6, visa: '−6', insatt: { uttryck: '4x + 6', varden: { x: -3 } }, mellanled: true, led: '4 · (−3) + 6 = −12 + 6 = −6', likhet: false } ] },
    { nr: 6, lov: 'alg-skriva:kommunikation', moment: 'Tillämpning', rubrik: '', figur: { typ: 'sidtriangel', sidor: ['x cm', '(x + 5) cm', '3x cm'] },
      delar: [
        { fraga: 'Skriv ett uttryck för omkretsen.', svar: 'x + x + 5 + 3x', uttryck: true, inteForenklat: '5x + 5', likhet: false },
        { fraga: 'Förenkla uttrycket.', svar: '5x + 5', forenkla: true, likhet: false },
        { fraga: 'Beräkna omkretsen när x = 4,5. Skriv mellanleden.', svar: 27.5, visa: '27,5', insatt: { uttryck: '5x + 5', varden: { x: 4.5 } }, mellanled: true, led: '5 · 4,5 + 5 = 22,5 + 5 = 27,5', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-2-b', namn: 'Förenkla uttryck', titel: 'Plugg till slutprov åk 8 · Algebra · 2 Förenkla uttryck',
  kortTitel: 'Förenkla uttryck · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 2 Förenkla uttryck, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-2-forenkla-B.md
  moment: [
    { namn: 'Samla termer', lov: ['alg-samla:rakna'] },
    { namn: 'Multiplicera och dela en term', lov: ['alg-samla-faktor:rakna'] },
    { namn: 'Förenkla och beräkna', lov: ['alg-berakna:rakna'] },
    { namn: 'Tillämpning', lov: ['alg-skriva:kommunikation'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-samla:rakna', moment: 'Samla termer', rubrik: 'Förenkla.',
      delar: [
        { fraga: 'y + y + y + y + y + y', svar: '6y', forenkla: true },
        { fraga: '7x + 8x − 9x', svar: '6x', forenkla: true },
        { fraga: '21x − x', svar: '20x', forenkla: true },
        { fraga: '3,5y − 0,5y + y', svar: '4y', forenkla: true } ] },
    { nr: 2, lov: 'alg-samla-faktor:rakna', moment: 'Multiplicera och dela en term', rubrik: 'Förenkla.',
      delar: [
        { fraga: '4 · 6x', svar: '24x', forenkla: true },
        { fraga: '8y · 6', svar: '48y', forenkla: true },
        { fraga: '36x/9', svar: '4x', forenkla: true },
        { fraga: '2,5 · 6x', svar: '15x', forenkla: true } ] },
    { nr: 3, lov: 'alg-samla:rakna', moment: 'Samla termer', rubrik: 'Förenkla.',
      delar: [
        { fraga: '2x + 7 + 6x + 1', svar: '8x + 8', forenkla: true },
        { fraga: '5x + 4 + 3x − 11', svar: '8x − 7', forenkla: true },
        { fraga: '6x + 5y + 3x − 4y', svar: '9x + y', forenkla: true },
        { fraga: '5x + 8y + 4 + 2x − 11y − 9', svar: '7x − 3y − 5', forenkla: true } ] },
    { nr: 4, lov: 'alg-samla:rakna', moment: 'Samla termer', rubrik: 'Förenkla.',
      delar: [
        { fraga: '6x − 11x', svar: '−5x', forenkla: true },
        { fraga: '8 + 2x − 7x', svar: '8 − 5x', forenkla: true, ocksa: ['−5x + 8'] },
        { fraga: '1,4x + 0,9x', svar: '2,3x', forenkla: true },
        { fraga: '1,5x − 3 − 2,5x + 0,5', svar: '−x − 2,5', forenkla: true } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Förenkla och beräkna', rubrik: '',
      delar: [
        { fraga: 'Förenkla. 5x + 9 + 2x − 6', svar: '7x + 3', forenkla: true },
        { fraga: 'Beräkna värdet av det förenklade uttrycket när x = 8. Skriv mellanleden.', svar: 59, visa: '59', insatt: { uttryck: '7x + 3', varden: { x: 8 } }, mellanled: true, led: '7 · 8 + 3 = 56 + 3 = 59', likhet: false },
        { fraga: 'Förenkla. 8x − 5 − 3x + 12', svar: '5x + 7', forenkla: true },
        { fraga: 'Beräkna värdet av det förenklade uttrycket i c när x = −2. Skriv mellanleden.', svar: -3, visa: '−3', insatt: { uttryck: '5x + 7', varden: { x: -2 } }, mellanled: true, led: '5 · (−2) + 7 = −10 + 7 = −3', likhet: false } ] },
    { nr: 6, lov: 'alg-skriva:kommunikation', moment: 'Tillämpning', rubrik: '', figur: { typ: 'sidtriangel', sidor: ['x cm', '(x + 7) cm', '2x cm'] },
      delar: [
        { fraga: 'Skriv ett uttryck för omkretsen.', svar: 'x + x + 7 + 2x', uttryck: true, inteForenklat: '4x + 7', likhet: false },
        { fraga: 'Förenkla uttrycket.', svar: '4x + 7', forenkla: true, likhet: false },
        { fraga: 'Beräkna omkretsen när x = 5,5. Skriv mellanleden.', svar: 29, visa: '29', insatt: { uttryck: '4x + 7', varden: { x: 5.5 } }, mellanled: true, led: '4 · 5,5 + 7 = 22 + 7 = 29', likhet: false } ] }
  ]
});
