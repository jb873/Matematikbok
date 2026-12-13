/* ak8-tp-alg-1.js — TERMINSPROVET ÅK 8, Algebra, bok 1 "Uttryck", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-1-a och ak8-tp-alg-1-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-1-uttryck.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-1-a', namn: 'Uttryck', titel: 'Plugg till slutprov åk 8 · Algebra · 1 Uttryck',
  kortTitel: 'Uttryck · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 1 Uttryck, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-1-uttryck.md
  moment: [
    { namn: 'Begreppen', lov: ['alg-tolka:begrepp'] },
    { namn: 'Teckna uttryck', lov: ['alg-skriva:kommunikation'] },
    { namn: 'Räkna med uttryck', lov: ['alg-berakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-tolka:begrepp', moment: 'Begreppen', rubrik: 'Svara med ett tal.',
      delar: [
        { fraga: 'Hur många termer har uttrycket 3x + 8?', svar: 2, visa: '2', likhet: false },
        { fraga: 'Vilken koefficient har x i uttrycket 9 − 7x?', svar: -7, visa: '−7', likhet: false },
        { fraga: 'Vilken är konstanttermen i uttrycket 5x − 9?', svar: -9, visa: '−9', likhet: false },
        { fraga: 'Hur många termer har uttrycket 4x − 3 + 2y − x + 6 när det är förenklat?', svar: 3, visa: '3', likhet: false } ] },
    { nr: 2, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'Nora har x kr. Hon får 48 kr av mormor. Hur mycket har hon nu?', svar: 'x + 48', uttryck: true, likhet: false },
        { fraga: 'En låda väger y kg. Hur mycket väger 7 lådor?', svar: '7y', uttryck: true, likhet: false },
        { fraga: 'Liam är x år. Hans syster är 5 år yngre. Hur gammal är systern?', svar: 'x − 5', uttryck: true, likhet: false },
        { fraga: 'Fyra kompisar har x kr. De får 20 kr till och delar sedan allt lika. Hur mycket får var och en?', svar: '(x + 20)/4', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'En glass kostar 22 kr. Vad kostar x glassar?', svar: '22x', uttryck: true, likhet: false },
        { fraga: 'En konsertbiljett kostar 340 kr. Ali köper x biljetter och betalar med 2 000 kr. Hur mycket får han tillbaka?', svar: '2000 − 340x', uttryck: true, likhet: false },
        { fraga: 'Moa har 250 kr. Varje vecka sparar hon 40 kr och köper en tidning för 15 kr. Hur mycket har hon efter x veckor?', svar: ['250 + 25x', '250 + 40x − 15x'], uttryck: true, likhet: false } ] },
    { nr: 4, lov: 'alg-tolka:begrepp', moment: 'Begreppen', rubrik: 'Svara med ett tal.',
      delar: [
        { fraga: 'Leo är x år. Hans kusin är (x + 9) år. Hur många år äldre än Leo är kusinen?', svar: 9, visa: '9 år', svarEnhet: 'år', likhet: false },
        { fraga: 'En smoothie kostar 39 kr och en macka 45 kr. Sara betalar (2 · 39 + 45) kr. Hur många smoothies köper hon?', svar: 2, visa: '2 smoothies', svarEnhet: 'smoothies', likhet: false },
        { fraga: 'Ett gym kostar (300 + 120x) kr för x månader. Hur mycket kostar gymmet varje månad?', svar: 120, visa: '120 kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '6x när x = 7', svar: 42, visa: '42', insatt: { uttryck: '6x', varden: { x: 7 } }, metodled: true, led: '6 · 7 = 42', likhet: false },
        { fraga: '9x + 14 när x = 6', svar: 68, visa: '68', insatt: { uttryck: '9x + 14', varden: { x: 6 } }, mellanled: true, led: '9 · 6 + 14 = 54 + 14 = 68', likhet: false },
        { fraga: '68 − 3x när x = 9', svar: 41, visa: '41', insatt: { uttryck: '68 − 3x', varden: { x: 9 } }, mellanled: true, led: '68 − 3 · 9 = 68 − 27 = 41', likhet: false },
        { fraga: '3x − 11 när x = −4', svar: -23, visa: '−23', insatt: { uttryck: '3x − 11', varden: { x: -4 } }, mellanled: true, led: '3 · (−4) − 11 = −12 − 11 = −23', likhet: false } ] },
    { nr: 6, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '3x när x = 2,5', svar: 7.5, visa: '7,5', insatt: { uttryck: '3x', varden: { x: 2.5 } }, metodled: true, led: '3 · 2,5 = 7,5', likhet: false },
        { fraga: 'x/6 + 2x när x = 12', svar: 26, visa: '26', insatt: { uttryck: 'x/6 + 2x', varden: { x: 12 } }, mellanled: true, led: '12/6 + 2 · 12 = 2 + 24 = 26', likhet: false },
        { fraga: '4 · (x − 3) när x = 8', svar: 20, visa: '20', insatt: { uttryck: '4 · (x − 3)', varden: { x: 8 } }, metodled: true, led: '4 · (8 − 3) = 4 · 5 = 20', likhet: false },
        { fraga: '(x + 6)/4 − x när x = 10', svar: -6, visa: '−6', insatt: { uttryck: '(x + 6)/4 − x', varden: { x: 10 } }, metodled: true, led: '(10 + 6)/4 − 10 = 16/4 − 10 = 4 − 10 = −6', likhet: false } ] },
    { nr: 7, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'x + y + 5 när x = 6 och y = 9', svar: 20, visa: '20', insatt: { uttryck: 'x + y + 5', varden: { x: 6, y: 9 } }, metodled: true, led: '6 + 9 + 5 = 20', likhet: false },
        { fraga: '6x + 7y när x = 7 och y = 3', svar: 63, visa: '63', insatt: { uttryck: '6x + 7y', varden: { x: 7, y: 3 } }, mellanled: true, led: '6 · 7 + 7 · 3 = 42 + 21 = 63', likhet: false },
        { fraga: '8x − 2y när x = 3 och y = 5', svar: 14, visa: '14', insatt: { uttryck: '8x − 2y', varden: { x: 3, y: 5 } }, mellanled: true, led: '8 · 3 − 2 · 5 = 24 − 10 = 14', likhet: false },
        { fraga: '50 − (2x + 3y) när x = 4 och y = 6', svar: 24, visa: '24', insatt: { uttryck: '50 − (2x + 3y)', varden: { x: 4, y: 6 } }, mellanled: true, led: '50 − (2 · 4 + 3 · 6) = 50 − (8 + 18) = 50 − 26 = 24', likhet: false } ] },
    { nr: 8, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: '', intro: 'En cykeluthyrning kostar 60 kr plus 15 kr per timme.',
      delar: [
        { fraga: 'Skriv ett uttryck för priset för x timmar.', svar: '60 + 15x', uttryck: true, likhet: false },
        { fraga: 'Beräkna priset för 6 timmar. Skriv mellanleden.', svar: 150, visa: '150', insatt: { uttryck: '60 + 15x', varden: { x: 6 } }, mellanled: true, led: '60 + 15 · 6 = 60 + 90 = 150', likhet: false },
        { deltext: 'Hur många timmar kan man hyra för 240 kr? Ställ upp en ekvation och lös den rad för rad.', svar: 12, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['60 + 15x', '240'], ['60 + 15x − 60', '240 − 60'], ['15x', '180'], ['15x/15', '180/15'], ['x', '12']] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-1-b', namn: 'Uttryck', titel: 'Plugg till slutprov åk 8 · Algebra · 1 Uttryck',
  kortTitel: 'Uttryck · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 1 Uttryck, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-1-uttryck-B.md
  moment: [
    { namn: 'Begreppen', lov: ['alg-tolka:begrepp'] },
    { namn: 'Teckna uttryck', lov: ['alg-skriva:kommunikation'] },
    { namn: 'Räkna med uttryck', lov: ['alg-berakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-tolka:begrepp', moment: 'Begreppen', rubrik: 'Svara med ett tal.',
      delar: [
        { fraga: 'Hur många termer har uttrycket 5y + 2?', svar: 2, visa: '2', likhet: false },
        { fraga: 'Vilken koefficient har x i uttrycket 4 − 6x?', svar: -6, visa: '−6', likhet: false },
        { fraga: 'Vilken är konstanttermen i uttrycket 8x − 3?', svar: -3, visa: '−3', likhet: false },
        { fraga: 'Hur många termer har uttrycket 6y + 5 − 2x − y − 1 när det är förenklat?', svar: 3, visa: '3', likhet: false } ] },
    { nr: 2, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'Elis har x kr. Han får 65 kr av morfar. Hur mycket har han nu?', svar: 'x + 65', uttryck: true, likhet: false },
        { fraga: 'En säck väger y kg. Hur mycket väger 9 säckar?', svar: '9y', uttryck: true, likhet: false },
        { fraga: 'Alma är x år. Hennes bror är 6 år yngre. Hur gammal är brodern?', svar: 'x − 6', uttryck: true, likhet: false },
        { fraga: 'Tre syskon har x kr. De får 30 kr till och delar sedan allt lika. Hur mycket får var och en?', svar: '(x + 30)/3', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: 'Skriv ett uttryck.',
      delar: [
        { fraga: 'En läsk kostar 18 kr. Vad kostar x läsk?', svar: '18x', uttryck: true, likhet: false },
        { fraga: 'En teaterbiljett kostar 260 kr. Ebba köper x biljetter och betalar med 1 500 kr. Hur mycket får hon tillbaka?', svar: '1500 − 260x', uttryck: true, likhet: false },
        { fraga: 'Hugo har 180 kr. Varje vecka sparar han 50 kr och köper ett mellanmål för 20 kr. Hur mycket har han efter x veckor?', svar: ['180 + 30x', '180 + 50x − 20x'], uttryck: true, likhet: false } ] },
    { nr: 4, lov: 'alg-tolka:begrepp', moment: 'Begreppen', rubrik: 'Svara med ett tal.',
      delar: [
        { fraga: 'Vera är x år. Hennes moster är (x + 23) år. Hur många år äldre än Vera är mostern?', svar: 23, visa: '23 år', svarEnhet: 'år', likhet: false },
        { fraga: 'En bulle kostar 14 kr och en kaffe 28 kr. Ivar betalar (3 · 14 + 28) kr. Hur många bullar köper han?', svar: 3, visa: '3 bullar', svarEnhet: 'bullar', likhet: false },
        { fraga: 'En mobil kostar (450 + 99x) kr för x månader. Hur mycket kostar abonnemanget varje månad?', svar: 99, visa: '99 kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '8x när x = 9', svar: 72, visa: '72', insatt: { uttryck: '8x', varden: { x: 9 } }, metodled: true, led: '8 · 9 = 72', likhet: false },
        { fraga: '8x + 17 när x = 4', svar: 49, visa: '49', insatt: { uttryck: '8x + 17', varden: { x: 4 } }, mellanled: true, led: '8 · 4 + 17 = 32 + 17 = 49', likhet: false },
        { fraga: '90 − 6x när x = 8', svar: 42, visa: '42', insatt: { uttryck: '90 − 6x', varden: { x: 8 } }, mellanled: true, led: '90 − 6 · 8 = 90 − 48 = 42', likhet: false },
        { fraga: '4x − 13 när x = −2', svar: -21, visa: '−21', insatt: { uttryck: '4x − 13', varden: { x: -2 } }, mellanled: true, led: '4 · (−2) − 13 = −8 − 13 = −21', likhet: false } ] },
    { nr: 6, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '5x när x = 3,5', svar: 17.5, visa: '17,5', insatt: { uttryck: '5x', varden: { x: 3.5 } }, metodled: true, led: '5 · 3,5 = 17,5', likhet: false },
        { fraga: 'x/5 + 3x när x = 10', svar: 32, visa: '32', insatt: { uttryck: 'x/5 + 3x', varden: { x: 10 } }, mellanled: true, led: '10/5 + 3 · 10 = 2 + 30 = 32', likhet: false },
        { fraga: '5 · (x − 4) när x = 11', svar: 35, visa: '35', insatt: { uttryck: '5 · (x − 4)', varden: { x: 11 } }, metodled: true, led: '5 · (11 − 4) = 5 · 7 = 35', likhet: false },
        { fraga: '(x + 9)/3 − x när x = 6', svar: -1, visa: '−1', insatt: { uttryck: '(x + 9)/3 − x', varden: { x: 6 } }, metodled: true, led: '(6 + 9)/3 − 6 = 15/3 − 6 = 5 − 6 = −1', likhet: false } ] },
    { nr: 7, lov: 'alg-berakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'x + y + 7 när x = 8 och y = 7', svar: 22, visa: '22', insatt: { uttryck: 'x + y + 7', varden: { x: 8, y: 7 } }, metodled: true, led: '8 + 7 + 7 = 22', likhet: false },
        { fraga: '5x + 9y när x = 5 och y = 9', svar: 106, visa: '106', insatt: { uttryck: '5x + 9y', varden: { x: 5, y: 9 } }, mellanled: true, led: '5 · 5 + 9 · 9 = 25 + 81 = 106', likhet: false },
        { fraga: '11x − 4y när x = 4 och y = 6', svar: 20, visa: '20', insatt: { uttryck: '11x − 4y', varden: { x: 4, y: 6 } }, mellanled: true, led: '11 · 4 − 4 · 6 = 44 − 24 = 20', likhet: false },
        { fraga: '60 − (4x + 2y) när x = 7 och y = 5', svar: 22, visa: '22', insatt: { uttryck: '60 − (4x + 2y)', varden: { x: 7, y: 5 } }, mellanled: true, led: '60 − (4 · 7 + 2 · 5) = 60 − (28 + 10) = 60 − 38 = 22', likhet: false } ] },
    { nr: 8, lov: 'alg-skriva:kommunikation', moment: 'Teckna uttryck', rubrik: '', intro: 'En kanotuthyrning kostar 80 kr plus 25 kr per timme.',
      delar: [
        { fraga: 'Skriv ett uttryck för priset för x timmar.', svar: '80 + 25x', uttryck: true, likhet: false },
        { fraga: 'Beräkna priset för 5 timmar. Skriv mellanleden.', svar: 205, visa: '205', insatt: { uttryck: '80 + 25x', varden: { x: 5 } }, mellanled: true, led: '80 + 25 · 5 = 80 + 125 = 205', likhet: false },
        { deltext: 'Hur många timmar kan man hyra för 330 kr? Ställ upp en ekvation och lös den rad för rad.', svar: 10, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['80 + 25x', '330'], ['80 + 25x − 80', '330 − 80'], ['25x', '250'], ['25x/25', '250/25'], ['x', '10']] } ] }
  ]
});
