/* ak7-tp-alg-1.js — TERMINSPROVET, Algebra, bok 1 "Uttryck", variant A och B (Joachim 2026-12-11, order Terminsprov, del
   Algebra). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-alg-1-a och ak7-tp-alg-1-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-algebra-1-uttryck.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN"): bokstäverna x, y och n på knappsatsen (keypadBokstaver).
   Rättningen följer facits märkning: form: uttryck → uttryck (bladens uttrycksrättning), form: förenklat → forenkla
   (AlgBrak.gradePoly), insättning med mellanled/metodled → insatt (bladens insättning, leden på värde), radform
   ekvation och uträkning → rader (ekvationssidans radfunktion; EkvRattare i läget utskriven). Bok 4: ekvationen står
   tryckt som radernas första rad (ekvation). led: facits kedja eller rader. svarEnhet: facits enhet ("7 år"). */
Repprov.registrera({
  id: 'ak7-tp-alg-1-a', namn: 'Uttryck', titel: 'Plugg till slutprov · Algebra · 1 Tolka, teckna och räkna med uttryck · variant A',
  kortTitel: 'Uttryck · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 1 Uttryck, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-1-uttryck.md
  moment: [
    { namn: 'Teckna uttryck', lov: ['alg-skriva:kommunikation'] },
    { namn: 'Tolka uttryck', lov: ['alg-tolka:begrepp'] },
    { namn: 'Räkna med uttryck', lov: ['alg-berakna:rakna'] },
    { namn: 'Teckna och beräkna', lov: ['alg-skriva:kommunikation', 'alg-berakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'Ella har x kr. Hon får 35 kr till. Hur mycket har hon nu?', svar: 'x + 35', uttryck: true, likhet: false },
        { fraga: 'En påse väger y gram. Hur mycket väger 6 påsar?', svar: '6y', uttryck: true, likhet: false },
        { fraga: 'Moa är x år. Hennes bror är 4 år yngre. Hur gammal är brodern?', svar: 'x − 4', uttryck: true, likhet: false },
        { fraga: 'x kakor delas lika mellan 3 barn. Hur många kakor får varje barn?', svar: 'x/3', uttryck: true, likhet: false } ] },
    { nr: 2, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'En biobiljett kostar 85 kr. Sara köper x biljetter och betalar med en 500-lapp. Hur mycket får hon tillbaka?', svar: '500 − 85x', uttryck: true, likhet: false },
        { fraga: 'Nora har 120 kr. Hon sparar 30 kr i veckan. Hur mycket har hon efter x veckor?', svar: '120 + 30x', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-tolka:begrepp', moment: 'Tolka uttryck', rubrik: 'Svara med ett tal.',
      delar: [
        { fraga: 'Vera är x år. Hennes bror Max är (x + 7) år. Hur många år äldre än Vera är Max?', svar: 7, visa: '7 år', svarEnhet: 'år', likhet: false },
        { fraga: 'En bulle kostar 12 kr och en saft 9 kr. Ida betalar (3 · 12 + 9) kr. Hur många bullar köper hon?', svar: 3, visa: '3 bullar', svarEnhet: 'bullar', likhet: false } ] },
    { nr: 4, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '4x + 11 när x = 7', svar: 39, visa: '39', insatt: { uttryck: '4x + 11', varden: { x: 7 } }, mellanled: true, led: '4 · 7 + 11 = 28 + 11 = 39', likhet: false },
        { fraga: '60 − 5x när x = 7', svar: 25, visa: '25', insatt: { uttryck: '60 − 5x', varden: { x: 7 } }, mellanled: true, led: '60 − 5 · 7 = 60 − 35 = 25', likhet: false },
        { fraga: '3 · (x − 2) när x = 7', svar: 15, visa: '15', insatt: { uttryck: '3 · (x − 2)', varden: { x: 7 } }, metodled: true, led: '3 · (7 − 2) = 3 · 5 = 15', likhet: false } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '6x − 11 när x = 2,5', svar: 4, visa: '4', insatt: { uttryck: '6x − 11', varden: { x: 2.5 } }, mellanled: true, led: '6 · 2,5 − 11 = 15 − 11 = 4', likhet: false },
        { fraga: 'x/4 + 5x när x = 8', svar: 42, visa: '42', insatt: { uttryck: 'x/4 + 5x', varden: { x: 8 } }, mellanled: true, led: '8/4 + 5 · 8 = 2 + 40 = 42', likhet: false } ] },
    { nr: 6, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '3x + 7y när x = 5 och y = 4', svar: 43, visa: '43', insatt: { uttryck: '3x + 7y', varden: { x: 5, y: 4 } }, mellanled: true, led: '3 · 5 + 7 · 4 = 15 + 28 = 43', likhet: false },
        { fraga: '7x − 3y när x = 5 och y = 4', svar: 23, visa: '23', insatt: { uttryck: '7x − 3y', varden: { x: 5, y: 4 } }, mellanled: true, led: '7 · 5 − 3 · 4 = 35 − 12 = 23', likhet: false },
        { fraga: '40 − (x + 4y) när x = 5 och y = 4', svar: 19, visa: '19', insatt: { uttryck: '40 − (x + 4y)', varden: { x: 5, y: 4 } }, mellanled: true, led: '40 − (5 + 4 · 4) = 40 − (5 + 16) = 40 − 21 = 19', likhet: false } ] },
    { nr: 7, lov: 'alg-skriva:kommunikation', moment: 'Teckna och beräkna', rubrik: '', intro: 'En taxiresa kostar 45 kr plus 12 kr per kilometer.',
      delar: [
        { fraga: 'Skriv ett uttryck för priset för x km.', svar: '45 + 12x', uttryck: true, likhet: false },
        { lov: 'alg-berakna:rakna', fraga: 'Beräkna priset för 8 km. Skriv mellanleden.', svar: 141, visa: '141', insatt: { uttryck: '45 + 12x', varden: { x: 8 } }, mellanled: true, led: '45 + 12 · 8 = 45 + 96 = 141', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-alg-1-b', namn: 'Uttryck', titel: 'Plugg till slutprov · Algebra · 1 Tolka, teckna och räkna med uttryck · variant B',
  kortTitel: 'Uttryck · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 1 Uttryck, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-1-uttryck-B.md
  moment: [
    { namn: 'Teckna uttryck', lov: ['alg-skriva:kommunikation'] },
    { namn: 'Tolka uttryck', lov: ['alg-tolka:begrepp'] },
    { namn: 'Räkna med uttryck', lov: ['alg-berakna:rakna'] },
    { namn: 'Teckna och beräkna', lov: ['alg-skriva:kommunikation', 'alg-berakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'Leo har x kulor. Han får 18 kulor till. Hur många har han nu?', svar: 'x + 18', uttryck: true, likhet: false },
        { fraga: 'En biljett kostar y kr. Hur mycket kostar 8 biljetter?', svar: '8y', uttryck: true, likhet: false },
        { fraga: 'Ali är x år. Hans syster är 7 år yngre. Hur gammal är systern?', svar: 'x − 7', uttryck: true, likhet: false },
        { fraga: 'x äpplen delas lika i 5 påsar. Hur många äpplen hamnar i varje påse?', svar: 'x/5', uttryck: true, likhet: false } ] },
    { nr: 2, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'En glass kostar 25 kr. Omar köper x glassar och betalar med en 200-lapp. Hur mycket får han tillbaka?', svar: '200 − 25x', uttryck: true, likhet: false },
        { fraga: 'Ida har 80 kr. Hon sparar 45 kr i veckan. Hur mycket har hon efter x veckor?', svar: '80 + 45x', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-tolka:begrepp', moment: 'Tolka uttryck', rubrik: 'Svara med ett tal.',
      delar: [
        { fraga: 'Sam är x år. Hans mamma är (x + 26) år. Hur många år äldre än Sam är mamman?', svar: 26, visa: '26 år', svarEnhet: 'år', likhet: false },
        { fraga: 'En macka kostar 28 kr och en mjölk 7 kr. Leo betalar (2 · 7 + 28) kr. Hur många mjölk köper han?', svar: 2, visa: '2 mjölk', svarEnhet: 'mjölk', likhet: false } ] },
    { nr: 4, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '6x + 13 när x = 9', svar: 67, visa: '67', insatt: { uttryck: '6x + 13', varden: { x: 9 } }, mellanled: true, led: '6 · 9 + 13 = 54 + 13 = 67', likhet: false },
        { fraga: '70 − 4x när x = 9', svar: 34, visa: '34', insatt: { uttryck: '70 − 4x', varden: { x: 9 } }, mellanled: true, led: '70 − 4 · 9 = 70 − 36 = 34', likhet: false },
        { fraga: '5 · (x − 3) när x = 9', svar: 30, visa: '30', insatt: { uttryck: '5 · (x − 3)', varden: { x: 9 } }, metodled: true, led: '5 · (9 − 3) = 5 · 6 = 30', likhet: false } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '8x − 3 när x = 1,5', svar: 9, visa: '9', insatt: { uttryck: '8x − 3', varden: { x: 1.5 } }, mellanled: true, led: '8 · 1,5 − 3 = 12 − 3 = 9', likhet: false },
        { fraga: 'x/3 + 4x när x = 12', svar: 52, visa: '52', insatt: { uttryck: 'x/3 + 4x', varden: { x: 12 } }, mellanled: true, led: '12/3 + 4 · 12 = 4 + 48 = 52', likhet: false } ] },
    { nr: 6, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '4x + 9y när x = 6 och y = 2', svar: 42, visa: '42', insatt: { uttryck: '4x + 9y', varden: { x: 6, y: 2 } }, mellanled: true, led: '4 · 6 + 9 · 2 = 24 + 18 = 42', likhet: false },
        { fraga: '9x − 4y när x = 6 och y = 2', svar: 46, visa: '46', insatt: { uttryck: '9x − 4y', varden: { x: 6, y: 2 } }, mellanled: true, led: '9 · 6 − 4 · 2 = 54 − 8 = 46', likhet: false },
        { fraga: '50 − (2x + y) när x = 6 och y = 2', svar: 36, visa: '36', insatt: { uttryck: '50 − (2x + y)', varden: { x: 6, y: 2 } }, mellanled: true, led: '50 − (2 · 6 + 2) = 50 − (12 + 2) = 50 − 14 = 36', likhet: false } ] },
    { nr: 7, lov: 'alg-skriva:kommunikation', moment: 'Teckna och beräkna', rubrik: '', intro: 'Att hyra en kanot kostar 60 kr plus 15 kr per timme.',
      delar: [
        { fraga: 'Skriv ett uttryck för priset för x timmar.', svar: '60 + 15x', uttryck: true, likhet: false },
        { lov: 'alg-berakna:rakna', fraga: 'Beräkna priset för 6 timmar. Skriv mellanleden.', svar: 150, visa: '150', insatt: { uttryck: '60 + 15x', varden: { x: 6 } }, mellanled: true, led: '60 + 15 · 6 = 60 + 90 = 150', likhet: false } ] }
  ]
});
