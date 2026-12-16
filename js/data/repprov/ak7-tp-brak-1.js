/* ak7-tp-brak-1.js — TERMINSPROVET, Bråk, bok 1 "Grundförståelse", variant A och B (Joachim 2026-12-10, nattorder del 5).
   Två prov i bokskalet (REPETITIONSPROV): ak7-tp-brak-1-a och ak7-tp-brak-1-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-brak-1-grundforstaelse.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   BRÅKPROV (brak: true, KONVENTIONER "BRÅK I FRIA RUTAN"): rutan tar staplade bråk och blandad form, och svarsformen
   (form) rättas per deluppgift. svar: facits värde (ett bråk står som JS-bråket, 17/5); visa: facit som det står i
   innehållsfilen. Taxonomin är K2, med K1:s delade bråk↔decimal-noder (bd-*), som loggas i k1-storen (STORE-REGELN).
   Rättningen följer facits märkning: mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, annars
   slutsvaret. led: facits kedja (för lästalen: facits uträkning, som inte rättas). */
Repprov.registrera({
  id: 'ak7-tp-brak-1-a', namn: 'Grundförståelse', titel: 'Plugg till slutprov · Bråk · 1 Grundförståelse · variant A',
  kortTitel: 'Grundförståelse · Bok A', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 1 Grundförståelse, variant A.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-1-grundforstaelse.md
  moment: [
    { namn: 'Blandad form och bråkform', lov: ['brak-blandad:rakna'] },
    { namn: 'Bråkform och decimalform', lov: ['bd-vaxla:rakna', 'brak-blandad:dec-blandad', 'bd-tillbrak:rakna', 'bd-hundra:rakna'] },
    { namn: 'Förlänga', lov: ['brak-forlanga:rakna', 'bd-forlang:rakna', 'brak-mgn:rakna', 'brak-likformig:rakna'] },
    { namn: 'Förkorta', lov: ['brak-forkorta:rakna'] },
    { namn: 'Jämföra och storleksordna', lov: ['brak-jmf-lika:begrepp', 'brak-jmf-riktmark:begrepp', 'brak-jmf-ordna:resonera'] },
    { namn: 'Bråk på tallinjen', lov: ['andel-tallinje:begrepp'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'brak-blandad:rakna', moment: 'Blandad form och bråkform', rubrik: 'Skriv i blandad form.',
      delar: [
        { fraga: '13/4', svar: 3 + 1/4, visa: '3 1/4', form: 'blandad form' },
        { fraga: '17/5', svar: 3 + 2/5, visa: '3 2/5', form: 'blandad form' },
        { fraga: '23/6', svar: 3 + 5/6, visa: '3 5/6', form: 'blandad form' },
        { fraga: '31/8', svar: 3 + 7/8, visa: '3 7/8', form: 'blandad form' } ] },
    { nr: 2, lov: 'brak-blandad:rakna', moment: 'Blandad form och bråkform', rubrik: 'Skriv i bråkform.',
      delar: [
        { fraga: '1 1/4', svar: 5/4, visa: '5/4', form: 'bråkform' },
        { fraga: '3 2/9', svar: 29/9, visa: '29/9', form: 'bråkform' },
        { fraga: '4 5/9', svar: 41/9, visa: '41/9', form: 'bråkform' } ] },
    { nr: 3, lov: 'bd-vaxla:rakna', moment: 'Bråkform och decimalform', rubrik: 'Skriv som decimaltal.',
      delar: [
        { fraga: '31/100', svar: 0.31, visa: '0,31', form: 'decimalform' },
        { fraga: '7/20', svar: 0.35, visa: '0,35', form: 'decimalform' },
        { fraga: '2 3/5', svar: 2.6, visa: '2,6', form: 'decimalform' },
        { fraga: '3/8', svar: 0.375, visa: '0,375', form: 'decimalform' } ] },
    { nr: 4, lov: 'bd-tillbrak:rakna', moment: 'Bråkform och decimalform', rubrik: 'Skriv som bråk i enklaste form.',
      delar: [
        { fraga: '0,17', svar: 17/100, visa: '17/100', form: 'enklaste form' },
        { fraga: '0,45', svar: 9/20, visa: '9/20', form: 'enklaste form' },
        { fraga: '0,04', svar: 1/25, visa: '1/25', form: 'enklaste form' },
        { fraga: '0,125', svar: 1/8, visa: '1/8', form: 'enklaste form' } ] },
    { nr: 5, lov: 'brak-forlanga:rakna', moment: 'Förlänga', rubrik: 'Förläng bråket. Vilket tal saknas?',
      delar: [
        { fraga: '1/2 = ☐/8', luckor: [4] },
        { fraga: '5/6 = ☐/30', luckor: [25] },
        { fraga: '7/9 = ☐/63', luckor: [49] },
        { fraga: '3/11 = ☐/44', luckor: [12] } ] },
    { nr: 6, lov: 'brak-mgn:rakna', moment: 'Förlänga', rubrik: 'Förläng bråken till minsta gemensamma nämnare.',
      delar: [
        { fraga: '1/4 = ☐/☐   och   5/8 = ☐/☐', luckor: [2, 8, 5, 8] },
        { fraga: '3/4 = ☐/☐   och   5/6 = ☐/☐', luckor: [9, 12, 10, 12] },
        { fraga: '2/9 = ☐/☐   och   1/6 = ☐/☐', luckor: [4, 18, 3, 18] } ] },
    { nr: 7, lov: 'brak-forkorta:rakna', moment: 'Förkorta', rubrik: 'Förkorta till enklaste form.',
      delar: [
        { fraga: '9/21', svar: 3/7, visa: '3/7', form: 'enklaste form' },
        { fraga: '18/24', svar: 3/4, visa: '3/4', form: 'enklaste form' },
        { fraga: '35/56', svar: 5/8, visa: '5/8', form: 'enklaste form' },
        { fraga: '42/70', svar: 3/5, visa: '3/5', form: 'enklaste form' } ] },
    { nr: 8, lov: 'brak-jmf-lika:begrepp', moment: 'Jämföra och storleksordna', rubrik: 'Vilket bråk är störst? Skriv bråket.',
      delar: [
        { fraga: '7/12 och 11/12', svar: 11/12, visa: '11/12', form: 'bråkform', likhet: false },
        { fraga: '5/9 och 5/7', svar: 5/7, visa: '5/7', form: 'bråkform', likhet: false },
        { fraga: '4/9 och 5/8', svar: 5/8, visa: '5/8', form: 'bråkform', likhet: false } ] },
    { nr: 9, lov: 'brak-jmf-ordna:resonera', moment: 'Jämföra och storleksordna', rubrik: 'Skriv bråken i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '1/5   4/5   2/5', visa: ['1/5', '2/5', '4/5'], ordning: [1/5, 2/5, 4/5] },
        { fraga: '3/5   1/2   2/3   3/10', visa: ['3/10', '1/2', '3/5', '2/3'], ordning: [3/10, 1/2, 3/5, 2/3] } ] },
    { nr: 10, lov: 'andel-tallinje:begrepp', moment: 'Bråk på tallinjen', rubrik: 'Vilket tal pekar pilen på? Svara i bråkform eller blandad form.', utanBokstav: true, radvis: true, bild: 'bilder/tallinje-0-2-fjardedelar.png',
      delar: [
        { fraga: 'A', svar: 3/4, visa: '3/4', form: 'enklaste form' },
        { fraga: 'B', svar: 1 + 1/4, visa: '1 1/4', form: 'blandad form' },
        { fraga: 'C', svar: 1 + 1/2, visa: '1 1/2', form: 'blandad form' } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-brak-1-b', namn: 'Grundförståelse', titel: 'Plugg till slutprov · Bråk · 1 Grundförståelse · variant B',
  kortTitel: 'Grundförståelse · Bok B', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 1 Grundförståelse, variant B.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-1-grundforstaelse-B.md
  moment: [
    { namn: 'Blandad form och bråkform', lov: ['brak-blandad:rakna'] },
    { namn: 'Bråkform och decimalform', lov: ['bd-vaxla:rakna', 'brak-blandad:dec-blandad', 'bd-tillbrak:rakna', 'bd-hundra:rakna'] },
    { namn: 'Förlänga', lov: ['brak-forlanga:rakna', 'bd-forlang:rakna', 'brak-mgn:rakna', 'brak-likformig:rakna'] },
    { namn: 'Förkorta', lov: ['brak-forkorta:rakna'] },
    { namn: 'Jämföra och storleksordna', lov: ['brak-jmf-lika:begrepp', 'brak-jmf-riktmark:begrepp', 'brak-jmf-ordna:resonera'] },
    { namn: 'Bråk på tallinjen', lov: ['andel-tallinje:begrepp'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'brak-blandad:rakna', moment: 'Blandad form och bråkform', rubrik: 'Skriv i blandad form.',
      delar: [
        { fraga: '13/5', svar: 2 + 3/5, visa: '2 3/5', form: 'blandad form' },
        { fraga: '19/4', svar: 4 + 3/4, visa: '4 3/4', form: 'blandad form' },
        { fraga: '29/9', svar: 3 + 2/9, visa: '3 2/9', form: 'blandad form' },
        { fraga: '37/10', svar: 3 + 7/10, visa: '3 7/10', form: 'blandad form' } ] },
    { nr: 2, lov: 'brak-blandad:rakna', moment: 'Blandad form och bråkform', rubrik: 'Skriv i bråkform.',
      delar: [
        { fraga: '1 2/3', svar: 5/3, visa: '5/3', form: 'bråkform' },
        { fraga: '2 4/7', svar: 18/7, visa: '18/7', form: 'bråkform' },
        { fraga: '5 3/10', svar: 53/10, visa: '53/10', form: 'bråkform' } ] },
    { nr: 3, lov: 'bd-vaxla:rakna', moment: 'Bråkform och decimalform', rubrik: 'Skriv som decimaltal.',
      delar: [
        { fraga: '43/100', svar: 0.43, visa: '0,43', form: 'decimalform' },
        { fraga: '9/25', svar: 0.36, visa: '0,36', form: 'decimalform' },
        { fraga: '3 4/25', svar: 3.16, visa: '3,16', form: 'decimalform' },
        { fraga: '5/8', svar: 0.625, visa: '0,625', form: 'decimalform' } ] },
    { nr: 4, lov: 'bd-tillbrak:rakna', moment: 'Bråkform och decimalform', rubrik: 'Skriv som bråk i enklaste form.',
      delar: [
        { fraga: '0,29', svar: 29/100, visa: '29/100', form: 'enklaste form' },
        { fraga: '0,22', svar: 11/50, visa: '11/50', form: 'enklaste form' },
        { fraga: '0,06', svar: 3/50, visa: '3/50', form: 'enklaste form' },
        { fraga: '0,375', svar: 3/8, visa: '3/8', form: 'enklaste form' } ] },
    { nr: 5, lov: 'brak-forlanga:rakna', moment: 'Förlänga', rubrik: 'Förläng bråket. Vilket tal saknas?',
      delar: [
        { fraga: '1/3 = ☐/9', luckor: [3] },
        { fraga: '4/7 = ☐/35', luckor: [20] },
        { fraga: '5/9 = ☐/72', luckor: [40] },
        { fraga: '2/13 = ☐/52', luckor: [8] } ] },
    { nr: 6, lov: 'brak-mgn:rakna', moment: 'Förlänga', rubrik: 'Förläng bråken till minsta gemensamma nämnare.',
      delar: [
        { fraga: '1/3 = ☐/☐   och   7/9 = ☐/☐', luckor: [3, 9, 7, 9] },
        { fraga: '5/8 = ☐/☐   och   1/6 = ☐/☐', luckor: [15, 24, 4, 24] },
        { fraga: '3/10 = ☐/☐   och   4/15 = ☐/☐', luckor: [9, 30, 8, 30] } ] },
    { nr: 7, lov: 'brak-forkorta:rakna', moment: 'Förkorta', rubrik: 'Förkorta till enklaste form.',
      delar: [
        { fraga: '10/14', svar: 5/7, visa: '5/7', form: 'enklaste form' },
        { fraga: '20/32', svar: 5/8, visa: '5/8', form: 'enklaste form' },
        { fraga: '27/45', svar: 3/5, visa: '3/5', form: 'enklaste form' },
        { fraga: '48/60', svar: 4/5, visa: '4/5', form: 'enklaste form' } ] },
    { nr: 8, lov: 'brak-jmf-lika:begrepp', moment: 'Jämföra och storleksordna', rubrik: 'Vilket bråk är störst? Skriv bråket.',
      delar: [
        { fraga: '5/11 och 9/11', svar: 9/11, visa: '9/11', form: 'bråkform', likhet: false },
        { fraga: '3/8 och 3/5', svar: 3/5, visa: '3/5', form: 'bråkform', likhet: false },
        { fraga: '6/13 och 4/7', svar: 4/7, visa: '4/7', form: 'bråkform', likhet: false } ] },
    { nr: 9, lov: 'brak-jmf-ordna:resonera', moment: 'Jämföra och storleksordna', rubrik: 'Skriv bråken i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '3/7   1/7   6/7', visa: ['1/7', '3/7', '6/7'], ordning: [1/7, 3/7, 6/7] },
        { fraga: '3/4   2/5   7/10   1/2', visa: ['2/5', '1/2', '7/10', '3/4'], ordning: [2/5, 1/2, 7/10, 3/4] } ] },
    { nr: 10, lov: 'andel-tallinje:begrepp', moment: 'Bråk på tallinjen', rubrik: 'Vilket tal pekar pilen på? Svara i bråkform eller blandad form.', utanBokstav: true, radvis: true, bild: 'bilder/tallinje-0-2-sjattedelar.png',
      delar: [
        { fraga: 'A', svar: 2/3, visa: '2/3', form: 'enklaste form' },
        { fraga: 'B', svar: 1 + 1/3, visa: '1 1/3', form: 'blandad form' },
        { fraga: 'C', svar: 1 + 1/6, visa: '1 1/6', form: 'blandad form' } ] }
  ]
});
