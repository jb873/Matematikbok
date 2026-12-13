/* ak8-tp-alg-3.js — TERMINSPROVET ÅK 8, Algebra, bok 3 "Parenteser", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-3-a och ak8-tp-alg-3-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-3-parentes.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-3-a', namn: 'Parenteser', titel: 'Plugg till slutprov åk 8 · Algebra · 3 Parentes',
  kortTitel: 'Parenteser · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 3 Parenteser, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-3-parentes.md
  moment: [
    { namn: 'Plus och minus framför parentes', lov: ['alg-forenkla-parentes:rakna'] },
    { namn: 'Tal framför parentes', lov: ['alg-multiplicera-parentes:rakna'] },
    { namn: 'Förenkla och beräkna', lov: ['alg-berakna:rakna'] },
    { namn: 'Teckna och förenkla', lov: ['alg-forenkla-parentes:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-forenkla-parentes:rakna', moment: 'Plus och minus framför parentes', rubrik: 'Förenkla.',
      delar: [
        { fraga: '6x + (2x + 9)', svar: '8x + 9', forenkla: true, kedja: true, mellanledValfritt: true, led: '6x + (2x + 9) = 6x + 2x + 9 = 8x + 9' },
        { fraga: '4x + (7 − x)', svar: '3x + 7', forenkla: true, kedja: true, mellanledValfritt: true, led: '4x + (7 − x) = 4x + 7 − x = 3x + 7' },
        { fraga: '(5x + 3) + (2x − 8)', svar: '7x − 5', forenkla: true, kedja: true, mellanledValfritt: true, led: '(5x + 3) + (2x − 8) = 5x + 3 + 2x − 8 = 7x − 5' },
        { fraga: '2,5x + (4 − 1,5x) + 3', svar: 'x + 7', forenkla: true, kedja: true, mellanledValfritt: true, led: '2,5x + (4 − 1,5x) + 3 = 2,5x + 4 − 1,5x + 3 = x + 7' } ] },
    { nr: 2, lov: 'alg-forenkla-parentes:rakna', moment: 'Plus och minus framför parentes', rubrik: 'Förenkla. Skriv mellanledet utan parentes.',
      delar: [
        { fraga: '12x − (5x + 3)', svar: '7x − 3', forenkla: true, kedja: true, parentesled: '12x − (5x + 3)', led: '12x − (5x + 3) = 12x − 5x − 3 = 7x − 3' },
        { fraga: '20 − (x + 6)', svar: '14 − x', forenkla: true, kedja: true, parentesled: '20 − (x + 6)', ocksa: ['−x + 14'], led: '20 − (x + 6) = 20 − x − 6 = 14 − x' },
        { fraga: '9x − (4x − 7)', svar: '5x + 7', forenkla: true, kedja: true, parentesled: '9x − (4x − 7)', led: '9x − (4x − 7) = 9x − 4x + 7 = 5x + 7' },
        { fraga: '15 − (8 − 3x) − 2x', svar: 'x + 7', forenkla: true, kedja: true, parentesled: '15 − (8 − 3x) − 2x', led: '15 − (8 − 3x) − 2x = 15 − 8 + 3x − 2x = x + 7' } ] },
    { nr: 3, lov: 'alg-multiplicera-parentes:rakna', moment: 'Tal framför parentes', rubrik: 'Förenkla.',
      delar: [
        { fraga: '4(x + 5)', svar: '4x + 20', forenkla: true },
        { fraga: '6(2x − 3)', svar: '12x − 18', forenkla: true },
        { fraga: '3(x + 4) + 7', svar: '3x + 19', forenkla: true, kedja: true, mellanledValfritt: true, led: '3(x + 4) + 7 = 3x + 12 + 7 = 3x + 19' },
        { fraga: '5(2x + 1) + 3(x − 4)', svar: '13x − 7', forenkla: true, kedja: true, mellanledValfritt: true, led: '5(2x + 1) + 3(x − 4) = 10x + 5 + 3x − 12 = 13x − 7' } ] },
    { nr: 4, lov: 'alg-forenkla-parentes:rakna', moment: 'Plus och minus framför parentes', rubrik: 'Förenkla. Skriv mellanleden.',
      delar: [
        { fraga: '6(x + 2) + (3x − 4)', svar: '9x + 8', forenkla: true, kedja: true, mellanledValfritt: true, led: '6(x + 2) + (3x − 4) = 6x + 12 + 3x − 4 = 9x + 8' },
        { fraga: '3(2x + 5) − (x + 9)', svar: '5x + 6', forenkla: true, kedja: true, parentesled: '3(2x + 5) − (x + 9)', led: '3(2x + 5) − (x + 9) = 6x + 15 − x − 9 = 5x + 6' },
        { fraga: '(7x + 4) − (2x − 3)', svar: '5x + 7', forenkla: true, kedja: true, parentesled: '(7x + 4) − (2x − 3)', led: '(7x + 4) − (2x − 3) = 7x + 4 − 2x + 3 = 5x + 7' },
        { fraga: '4(x + 2) − (3x − 5) + 2(x − 6)', svar: '3x + 1', forenkla: true, kedja: true, parentesled: '4(x + 2) − (3x − 5) + 2(x − 6)', led: '4(x + 2) − (3x − 5) + 2(x − 6) = 4x + 8 − 3x + 5 + 2x − 12 = 3x + 1' } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Förenkla och beräkna', rubrik: '',
      delar: [
        { fraga: 'Förenkla. 5x − (2x + 4)', svar: '3x − 4', forenkla: true, kedja: true, parentesled: '5x − (2x + 4)', led: '5x − (2x + 4) = 5x − 2x − 4 = 3x − 4' },
        { fraga: 'Beräkna värdet av det förenklade uttrycket när x = 7. Skriv mellanleden.', svar: 17, visa: '17', insatt: { uttryck: '3x − 4', varden: { x: 7 } }, mellanled: true, led: '3 · 7 − 4 = 21 − 4 = 17', likhet: false },
        { fraga: 'Förenkla. 2(3x + 1) − (x + 8)', svar: '5x − 6', forenkla: true, kedja: true, parentesled: '2(3x + 1) − (x + 8)', led: '2(3x + 1) − (x + 8) = 6x + 2 − x − 8 = 5x − 6' },
        { fraga: 'Beräkna värdet av det förenklade uttrycket i c när x = −3. Skriv mellanleden.', svar: -21, visa: '−21', insatt: { uttryck: '5x − 6', varden: { x: -3 } }, mellanled: true, led: '5 · (−3) − 6 = −15 − 6 = −21', likhet: false } ] },
    { nr: 6, lov: 'alg-forenkla-parentes:problem', moment: 'Teckna och förenkla', rubrik: '', intro: 'Ett rep är 30 m långt. Två bitar klipps av. Den ena är x m och den andra är (x + 4) m.',
      delar: [
        { fraga: 'Skriv ett uttryck för hur mycket av repet som är kvar.', svar: ['30 − (x + x + 4)', '30 − x − (x + 4)'], uttryck: true, inteForenklat: '26 − 2x', likhet: false },
        { fraga: 'Förenkla uttrycket. Skriv mellanledet utan parentes.', svar: '26 − 2x', forenkla: true, kedja: true, parentesled: '30 − (x + x + 4)', ocksa: ['−2x + 26'], led: '30 − (x + x + 4) = 30 − x − x − 4 = 26 − 2x', likhet: false },
        { fraga: 'Hur mycket är kvar när x = 6,5? Skriv mellanleden.', svar: 13, visa: '13', insatt: { uttryck: '26 − 2x', varden: { x: 6.5 } }, mellanled: true, led: '26 − 2 · 6,5 = 26 − 13 = 13', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-3-b', namn: 'Parenteser', titel: 'Plugg till slutprov åk 8 · Algebra · 3 Parentes',
  kortTitel: 'Parenteser · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 3 Parenteser, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-3-parentes-B.md
  moment: [
    { namn: 'Plus och minus framför parentes', lov: ['alg-forenkla-parentes:rakna'] },
    { namn: 'Tal framför parentes', lov: ['alg-multiplicera-parentes:rakna'] },
    { namn: 'Förenkla och beräkna', lov: ['alg-berakna:rakna'] },
    { namn: 'Teckna och förenkla', lov: ['alg-forenkla-parentes:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-forenkla-parentes:rakna', moment: 'Plus och minus framför parentes', rubrik: 'Förenkla.',
      delar: [
        { fraga: '5x + (3x + 8)', svar: '8x + 8', forenkla: true, kedja: true, mellanledValfritt: true, led: '5x + (3x + 8) = 5x + 3x + 8 = 8x + 8' },
        { fraga: '6x + (9 − x)', svar: '5x + 9', forenkla: true, kedja: true, mellanledValfritt: true, led: '6x + (9 − x) = 6x + 9 − x = 5x + 9' },
        { fraga: '(4x + 6) + (3x − 10)', svar: '7x − 4', forenkla: true, kedja: true, mellanledValfritt: true, led: '(4x + 6) + (3x − 10) = 4x + 6 + 3x − 10 = 7x − 4' },
        { fraga: '3,5x + (6 − 2,5x) + 2', svar: 'x + 8', forenkla: true, kedja: true, mellanledValfritt: true, led: '3,5x + (6 − 2,5x) + 2 = 3,5x + 6 − 2,5x + 2 = x + 8' } ] },
    { nr: 2, lov: 'alg-forenkla-parentes:rakna', moment: 'Plus och minus framför parentes', rubrik: 'Förenkla. Skriv mellanledet utan parentes.',
      delar: [
        { fraga: '11x − (4x + 6)', svar: '7x − 6', forenkla: true, kedja: true, parentesled: '11x − (4x + 6)', led: '11x − (4x + 6) = 11x − 4x − 6 = 7x − 6' },
        { fraga: '25 − (x + 9)', svar: '16 − x', forenkla: true, kedja: true, parentesled: '25 − (x + 9)', ocksa: ['−x + 16'], led: '25 − (x + 9) = 25 − x − 9 = 16 − x' },
        { fraga: '10x − (3x − 8)', svar: '7x + 8', forenkla: true, kedja: true, parentesled: '10x − (3x − 8)', led: '10x − (3x − 8) = 10x − 3x + 8 = 7x + 8' },
        { fraga: '13 − (9 − 5x) − 4x', svar: 'x + 4', forenkla: true, kedja: true, parentesled: '13 − (9 − 5x) − 4x', led: '13 − (9 − 5x) − 4x = 13 − 9 + 5x − 4x = x + 4' } ] },
    { nr: 3, lov: 'alg-multiplicera-parentes:rakna', moment: 'Tal framför parentes', rubrik: 'Förenkla.',
      delar: [
        { fraga: '3(x + 7)', svar: '3x + 21', forenkla: true },
        { fraga: '5(3x − 2)', svar: '15x − 10', forenkla: true },
        { fraga: '2(x + 6) + 9', svar: '2x + 21', forenkla: true, kedja: true, mellanledValfritt: true, led: '2(x + 6) + 9 = 2x + 12 + 9 = 2x + 21' },
        { fraga: '4(2x + 3) + 2(x − 8)', svar: '10x − 4', forenkla: true, kedja: true, mellanledValfritt: true, led: '4(2x + 3) + 2(x − 8) = 8x + 12 + 2x − 16 = 10x − 4' } ] },
    { nr: 4, lov: 'alg-forenkla-parentes:rakna', moment: 'Plus och minus framför parentes', rubrik: 'Förenkla. Skriv mellanleden.',
      delar: [
        { fraga: '3(x + 2) + (5x − 4)', svar: '8x + 2', forenkla: true, kedja: true, mellanledValfritt: true, led: '3(x + 2) + (5x − 4) = 3x + 6 + 5x − 4 = 8x + 2' },
        { fraga: '4(2x + 3) − (3x + 7)', svar: '5x + 5', forenkla: true, kedja: true, parentesled: '4(2x + 3) − (3x + 7)', led: '4(2x + 3) − (3x + 7) = 8x + 12 − 3x − 7 = 5x + 5' },
        { fraga: '(8x + 5) − (3x − 2)', svar: '5x + 7', forenkla: true, kedja: true, parentesled: '(8x + 5) − (3x − 2)', led: '(8x + 5) − (3x − 2) = 8x + 5 − 3x + 2 = 5x + 7' },
        { fraga: '3(x + 4) − (2x − 6) + 2(x − 9)', svar: '3x', forenkla: true, kedja: true, parentesled: '3(x + 4) − (2x − 6) + 2(x − 9)', led: '3(x + 4) − (2x − 6) + 2(x − 9) = 3x + 12 − 2x + 6 + 2x − 18 = 3x' } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Förenkla och beräkna', rubrik: '',
      delar: [
        { fraga: 'Förenkla. 6x − (2x + 5)', svar: '4x − 5', forenkla: true, kedja: true, parentesled: '6x − (2x + 5)', led: '6x − (2x + 5) = 6x − 2x − 5 = 4x − 5' },
        { fraga: 'Beräkna värdet av det förenklade uttrycket när x = 9. Skriv mellanleden.', svar: 31, visa: '31', insatt: { uttryck: '4x − 5', varden: { x: 9 } }, mellanled: true, led: '4 · 9 − 5 = 36 − 5 = 31', likhet: false },
        { fraga: 'Förenkla. 3(2x + 1) − (x + 9)', svar: '5x − 6', forenkla: true, kedja: true, parentesled: '3(2x + 1) − (x + 9)', led: '3(2x + 1) − (x + 9) = 6x + 3 − x − 9 = 5x − 6' },
        { fraga: 'Beräkna värdet av det förenklade uttrycket i c när x = −4. Skriv mellanleden.', svar: -26, visa: '−26', insatt: { uttryck: '5x − 6', varden: { x: -4 } }, mellanled: true, led: '5 · (−4) − 6 = −20 − 6 = −26', likhet: false } ] },
    { nr: 6, lov: 'alg-forenkla-parentes:problem', moment: 'Teckna och förenkla', rubrik: '', intro: 'En planka är 40 dm lång. Två bitar sågas av. Den ena är x dm och den andra är (x + 6) dm.',
      delar: [
        { fraga: 'Skriv ett uttryck för hur mycket av plankan som är kvar.', svar: ['40 − (x + x + 6)', '40 − x − (x + 6)'], uttryck: true, inteForenklat: '34 − 2x', likhet: false },
        { fraga: 'Förenkla uttrycket. Skriv mellanledet utan parentes.', svar: '34 − 2x', forenkla: true, kedja: true, parentesled: '40 − (x + x + 6)', ocksa: ['−2x + 34'], led: '40 − (x + x + 6) = 40 − x − x − 6 = 34 − 2x', likhet: false },
        { fraga: 'Hur mycket är kvar när x = 8,5? Skriv mellanleden.', svar: 17, visa: '17', insatt: { uttryck: '34 − 2x', varden: { x: 8.5 } }, mellanled: true, led: '34 − 2 · 8,5 = 34 − 17 = 17', likhet: false } ] }
  ]
});
