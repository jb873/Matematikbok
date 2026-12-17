/* ak7-tp-alg-3.js — TERMINSPROVET, Algebra, bok 3 "Förenkla", variant A och B (Joachim 2026-12-11, order Terminsprov, del
   Algebra). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-alg-3-a och ak7-tp-alg-3-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-algebra-3-forenkla.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN"): bokstäverna x, y och n på knappsatsen (keypadBokstaver).
   Rättningen följer facits märkning: form: uttryck → uttryck (bladens uttrycksrättning), form: förenklat → forenkla
   (AlgBrak.gradePoly), insättning med mellanled/metodled → insatt (bladens insättning, leden på värde), radform
   ekvation och uträkning → rader (ekvationssidans radfunktion; EkvRattare i läget utskriven). Bok 4: ekvationen står
   tryckt som radernas första rad (ekvation). led: facits kedja eller rader. svarEnhet: facits enhet ("7 år"). */
Repprov.registrera({
  id: 'ak7-tp-alg-3-a', namn: 'Förenkla', titel: 'Plugg till slutprov · Algebra · 3 Förenkla uttryck · variant A',
  kortTitel: 'Förenkla · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 3 Förenkla, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-3-forenkla.md
  moment: [
    { namn: 'Samma variabel', lov: ['alg-samla:rakna', 'alg-samla-faktor:rakna'] },
    { namn: 'Siffertermer och två variabler', lov: ['alg-samla:rakna'] },
    { namn: 'Negativa termer och decimaltal', lov: ['alg-samla:rakna'] },
    { namn: 'Förenkla och beräkna', lov: ['alg-samla:rakna', 'alg-berakna:rakna'] },
    { namn: 'Tillämpning', lov: ['alg-skriva:kommunikation', 'alg-samla:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-samla:rakna', moment: 'Samma variabel', rubrik: 'Förenkla. Räkna ihop x-termerna.',
      delar: [
        { fraga: '4x + 5x', svar: '9x', forenkla: true },
        { fraga: 'x + x + x + x + x + x + x + x', svar: '8x', forenkla: true },
        { fraga: '17x − x', svar: '16x', forenkla: true },
        { fraga: '8x + 5x − 3x', svar: '10x', forenkla: true } ] },
    { nr: 2, lov: 'alg-samla-faktor:rakna', moment: 'Samma variabel', rubrik: 'Förenkla. Multiplicera eller dividera talen och behåll x.',
      delar: [
        { fraga: '6 · 3x', svar: '18x', forenkla: true },
        { fraga: '4x · 6', svar: '24x', forenkla: true },
        { fraga: '18x/6', svar: '3x', forenkla: true } ] },
    { nr: 3, lov: 'alg-samla:rakna', moment: 'Siffertermer och två variabler', rubrik: 'Förenkla. Samla termerna med samma variabel och siffertermerna var för sig.',
      delar: [
        { fraga: '2x + 7 + 4x', svar: '6x + 7', forenkla: true },
        { fraga: '6x + 9 + 2x + 5', svar: '8x + 14', forenkla: true },
        { fraga: '4x + 7 + 3x − 10', svar: '7x − 3', forenkla: true },
        { fraga: '3x + 5y + 4x − 2y', svar: '7x + 3y', forenkla: true },
        { fraga: '2x + 6y + 8 + 5x − 9y − 3', svar: '7x − 3y + 5', forenkla: true } ] },
    { nr: 4, lov: 'alg-samla:rakna', moment: 'Negativa termer och decimaltal', rubrik: 'Förenkla. Räkna med tecknet framför varje term.',
      delar: [
        { fraga: '5x − 11x', svar: '−6x', forenkla: true },
        { fraga: '0,6x + 1,7x', svar: '2,3x', forenkla: true },
        { fraga: '7 + 2x − 6x', svar: '7 − 4x', forenkla: true } ] },
    { nr: 5, lov: 'alg-samla:rakna', moment: 'Förenkla och beräkna', rubrik: 'Förenkla först och sätt sedan in talet.',
      delar: [
        { fraga: 'Förenkla. 9x + 3x', svar: '12x', forenkla: true },
        { lov: 'alg-berakna:rakna', fraga: 'Sätt in x = 4 i det förenklade uttrycket och beräkna. Skriv mellanleden.', svar: 48, visa: '48', insatt: { uttryck: '12x', varden: { x: 4 } }, metodled: true, led: '12 · 4 = 48', likhet: false } ] },
    { nr: 6, lov: 'alg-samla:rakna', moment: 'Förenkla och beräkna', rubrik: 'Förenkla först och sätt sedan in talet.',
      delar: [
        { fraga: 'Förenkla. 2x + 9 + 6x − 4', svar: '8x + 5', forenkla: true },
        { lov: 'alg-berakna:rakna', fraga: 'Beräkna värdet av det förenklade uttrycket när x = 5. Skriv mellanleden.', svar: 45, visa: '45', insatt: { uttryck: '8x + 5', varden: { x: 5 } }, mellanled: true, led: '8 · 5 + 5 = 40 + 5 = 45', likhet: false } ] },
    { nr: 7, lov: 'alg-skriva:kommunikation', moment: 'Tillämpning', rubrik: 'Skriv ett uttryck för omkretsen och förenkla det.', intro: '(Figur: en kvadrat med sidan x cm.)',
      delar: [
        { fraga: 'Skriv ett uttryck för omkretsen.', svar: 'x + x + x + x', uttryck: true, likhet: false },
        { lov: 'alg-samla:rakna', fraga: 'Förenkla uttrycket.', svar: '4x', forenkla: true, likhet: false } ] },
    { nr: 8, lov: 'alg-skriva:kommunikation', moment: 'Tillämpning', rubrik: 'Skriv ett uttryck för omkretsen och förenkla det.', figur: { typ: 'sidtriangel', sidor: ['x cm', 'x + 4 cm', '2x cm'] },
      delar: [
        { fraga: 'Skriv ett uttryck för omkretsen.', svar: 'x + x + 4 + 2x', uttryck: true, likhet: false },
        { lov: 'alg-samla:rakna', fraga: 'Förenkla uttrycket.', svar: '4x + 4', forenkla: true, likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-alg-3-b', namn: 'Förenkla', titel: 'Plugg till slutprov · Algebra · 3 Förenkla uttryck · variant B',
  kortTitel: 'Förenkla · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 3 Förenkla, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-3-forenkla-B.md
  moment: [
    { namn: 'Samma variabel', lov: ['alg-samla:rakna', 'alg-samla-faktor:rakna'] },
    { namn: 'Siffertermer och två variabler', lov: ['alg-samla:rakna'] },
    { namn: 'Negativa termer och decimaltal', lov: ['alg-samla:rakna'] },
    { namn: 'Förenkla och beräkna', lov: ['alg-samla:rakna', 'alg-berakna:rakna'] },
    { namn: 'Tillämpning', lov: ['alg-skriva:kommunikation', 'alg-samla:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-samla:rakna', moment: 'Samma variabel', rubrik: 'Förenkla. Räkna ihop x-termerna.',
      delar: [
        { fraga: '2x + 6x', svar: '8x', forenkla: true },
        { fraga: 'x + x + x + x + x + x + x + x + x', svar: '9x', forenkla: true },
        { fraga: '15x − x', svar: '14x', forenkla: true },
        { fraga: '9x + 4x − 6x', svar: '7x', forenkla: true } ] },
    { nr: 2, lov: 'alg-samla-faktor:rakna', moment: 'Samma variabel', rubrik: 'Förenkla. Multiplicera eller dividera talen och behåll x.',
      delar: [
        { fraga: '7 · 2x', svar: '14x', forenkla: true },
        { fraga: '9x · 3', svar: '27x', forenkla: true },
        { fraga: '20x/4', svar: '5x', forenkla: true } ] },
    { nr: 3, lov: 'alg-samla:rakna', moment: 'Siffertermer och två variabler', rubrik: 'Förenkla. Samla termerna med samma variabel och siffertermerna var för sig.',
      delar: [
        { fraga: '5x + 3 + 3x', svar: '8x + 3', forenkla: true },
        { fraga: '5x + 8 + 4x + 9', svar: '9x + 17', forenkla: true },
        { fraga: '2x + 9 + 6x − 12', svar: '8x − 3', forenkla: true },
        { fraga: '6x + 2y + x − 7y', svar: '7x − 5y', forenkla: true },
        { fraga: '4x + 3y + 9 + 2x − 8y − 4', svar: '6x − 5y + 5', forenkla: true } ] },
    { nr: 4, lov: 'alg-samla:rakna', moment: 'Negativa termer och decimaltal', rubrik: 'Förenkla. Räkna med tecknet framför varje term.',
      delar: [
        { fraga: '4x − 11x', svar: '−7x', forenkla: true },
        { fraga: '1,4x + 0,8x', svar: '2,2x', forenkla: true },
        { fraga: '9 + 3x − 7x', svar: '9 − 4x', forenkla: true } ] },
    { nr: 5, lov: 'alg-samla:rakna', moment: 'Förenkla och beräkna', rubrik: 'Förenkla först och sätt sedan in talet.',
      delar: [
        { fraga: 'Förenkla. 6x + 3x', svar: '9x', forenkla: true },
        { lov: 'alg-berakna:rakna', fraga: 'Sätt in x = 5 i det förenklade uttrycket och beräkna. Skriv mellanleden.', svar: 45, visa: '45', insatt: { uttryck: '9x', varden: { x: 5 } }, metodled: true, led: '9 · 5 = 45', likhet: false } ] },
    { nr: 6, lov: 'alg-samla:rakna', moment: 'Förenkla och beräkna', rubrik: 'Förenkla först och sätt sedan in talet.',
      delar: [
        { fraga: 'Förenkla. 3x + 13 + 6x − 5', svar: '9x + 8', forenkla: true },
        { lov: 'alg-berakna:rakna', fraga: 'Beräkna värdet av det förenklade uttrycket när x = 6. Skriv mellanleden.', svar: 62, visa: '62', insatt: { uttryck: '9x + 8', varden: { x: 6 } }, mellanled: true, led: '9 · 6 + 8 = 54 + 8 = 62', likhet: false } ] },
    { nr: 7, lov: 'alg-skriva:kommunikation', moment: 'Tillämpning', rubrik: 'Skriv ett uttryck för omkretsen och förenkla det.', intro: '(Figur: en liksidig triangel med sidan x cm.)',
      delar: [
        { fraga: 'Skriv ett uttryck för omkretsen.', svar: 'x + x + x', uttryck: true, likhet: false },
        { lov: 'alg-samla:rakna', fraga: 'Förenkla uttrycket.', svar: '3x', forenkla: true, likhet: false } ] },
    { nr: 8, lov: 'alg-skriva:kommunikation', moment: 'Tillämpning', rubrik: 'Skriv ett uttryck för omkretsen och förenkla det.', figur: { typ: 'sidtriangel', sidor: ['x cm', 'x + 6 cm', '3x cm'] },
      delar: [
        { fraga: 'Skriv ett uttryck för omkretsen.', svar: 'x + x + 6 + 3x', uttryck: true, likhet: false },
        { lov: 'alg-samla:rakna', fraga: 'Förenkla uttrycket.', svar: '5x + 6', forenkla: true, likhet: false } ] }
  ]
});
