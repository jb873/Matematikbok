/* ak7-tp-brak-3.js — TERMINSPROVET, Bråk, bok 3 "Multiplikation och division", variant A och B (Joachim 2026-12-10, nattorder del 5).
   Två prov i bokskalet (REPETITIONSPROV): ak7-tp-brak-3-a och ak7-tp-brak-3-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-brak-3-multdiv.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   BRÅKPROV (brak: true, KONVENTIONER "BRÅK I FRIA RUTAN"): rutan tar staplade bråk och blandad form, och svarsformen
   (form) rättas per deluppgift. svar: facits värde (ett bråk står som JS-bråket, 17/5); visa: facit som det står i
   innehållsfilen. Taxonomin är K2, med K1:s delade bråk↔decimal-noder (bd-*), som loggas i k1-storen (STORE-REGELN).
   Rättningen följer facits märkning: mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, annars
   slutsvaret. led: facits kedja (för lästalen: facits uträkning, som inte rättas). */
Repprov.registrera({
  id: 'ak7-tp-brak-3-a', namn: 'Multiplikation och division', titel: 'Plugg till slutprov · Bråk · 3 Multiplikation och division · variant A',
  kortTitel: 'Multiplikation och division · Bok A', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 3 Multiplikation och division, variant A.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-3-multdiv.md
  moment: [
    { namn: 'Heltal och bråk', lov: ['brak-mult-rakna:rakna', 'andel-antal:rakna', 'brak-div-bh:rakna', 'brak-div-hb:rakna'] },
    { namn: 'Bråk med bråk', lov: ['brak-mult-rakna:rakna', 'brak-div-reciprok:rakna', 'brak-div-bb:rakna', 'brak-div-inv:rakna'] },
    { namn: 'Blandad form', lov: ['brak-mult-rakna:rakna', 'brak-div-bh:rakna', 'brak-div-inv:rakna'] },
    { namn: 'Förkorta innan beräkning', lov: ['brak-mult-forkorta:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'brak-mult-rakna:rakna', moment: 'Heltal och bråk', rubrik: 'Multiplicera täljaren med heltalet. Skriv mellanleden.',
      delar: [
        { fraga: '2 · 4/9', svar: 8/9, visa: '8/9', form: 'enklaste form', metodled: true, led: '(2 · 4)/9 = 8/9', enhet: 'Svara i enklaste form.' },
        { fraga: '4 · 5/6', svar: 3 + 1/3, visa: '3 1/3', form: 'blandad form', metodled: true, led: '20/6 = 10/3 = 3 1/3', enhet: 'Svara i blandad form.' },
        { fraga: '5 · 3/10', svar: 1 + 1/2, visa: '1 1/2', form: 'blandad form', metodled: true, led: '15/10 = 3/2 = 1 1/2', enhet: 'Svara i blandad form.' } ] },
    { nr: 2, lov: 'andel-antal:rakna', moment: 'Heltal och bråk', rubrik: 'Dela antalet med nämnaren och multiplicera med täljaren. Skriv mellanleden.',
      delar: [
        { fraga: '1/6 av 30', svar: 5, visa: '5', form: 'tal', metodled: true, led: '30/6 = 5' },
        { fraga: '3/4 av 28', svar: 21, visa: '21', form: 'tal', metodled: true, led: '28/4 · 3 = 7 · 3 = 21' },
        { fraga: '2/5 av 45', svar: 18, visa: '18', form: 'tal', metodled: true, led: '45/5 · 2 = 9 · 2 = 18' },
        { fraga: '5/6 av 42', svar: 35, visa: '35', form: 'tal', metodled: true, led: '42/6 · 5 = 7 · 5 = 35' } ] },
    { nr: 3, lov: 'brak-div-bh:rakna', moment: 'Heltal och bråk', rubrik: 'Multiplicera med det inverterade talet. Skriv mellanleden.',
      delar: [
        { fraga: '(4/5) / 7', svar: 4/35, visa: '4/35', form: 'enklaste form', metodled: true, led: '4/5 · 1/7 = 4/35', enhet: 'Svara i enklaste form.' },
        { fraga: '(6/7) / 4', svar: 3/14, visa: '3/14', form: 'enklaste form', metodled: true, led: '6/7 · 1/4 = 6/28 = 3/14', enhet: 'Svara i enklaste form.' } ] },
    { nr: 4, lov: 'brak-div-hb:rakna', moment: 'Heltal och bråk', rubrik: 'Multiplicera med det inverterade bråket. Skriv mellanleden.',
      delar: [
        { fraga: '2 / (1/4)', svar: 8, visa: '8', form: 'tal', metodled: true, led: '2 · 4 = 8' },
        { fraga: '3 / (2/5)', svar: 7 + 1/2, visa: '7 1/2', form: 'blandad form', metodled: true, led: '3 · 5/2 = 15/2 = 7 1/2', enhet: 'Svara i blandad form.' },
        { fraga: '4 / (6/7)', svar: 4 + 2/3, visa: '4 2/3', form: 'blandad form', metodled: true, led: '4 · 7/6 = 28/6 = 14/3 = 4 2/3', enhet: 'Svara i blandad form.' } ] },
    { nr: 5, lov: 'brak-mult-rakna:rakna', moment: 'Bråk med bråk', rubrik: 'Multiplicera täljare med täljare och nämnare med nämnare. Skriv mellanleden.',
      delar: [
        { fraga: '1/3 · 2/5', svar: 2/15, visa: '2/15', form: 'enklaste form', mellanled: true, led: '(1 · 2)/(3 · 5) = 2/15', enhet: 'Svara i enklaste form.' },
        { fraga: '2/3 · 5/7', svar: 10/21, visa: '10/21', form: 'enklaste form', mellanled: true, led: '(2 · 5)/(3 · 7) = 10/21', enhet: 'Svara i enklaste form.' },
        { fraga: '3/7 · 2/5', svar: 6/35, visa: '6/35', form: 'enklaste form', mellanled: true, led: '(3 · 2)/(7 · 5) = 6/35', enhet: 'Svara i enklaste form.' } ] },
    { nr: 6, lov: 'brak-div-reciprok:rakna', moment: 'Bråk med bråk', rubrik: 'Vilket tal ska bråket multipliceras med för att produkten ska bli 1?',
      delar: [
        { fraga: '4/7', svar: 7/4, visa: '7/4', form: 'bråkform', enhet: 'Svara i bråkform.', likhet: false },
        { fraga: '2/9', svar: 9/2, visa: '9/2', form: 'bråkform', enhet: 'Svara i bråkform.', likhet: false },
        { fraga: '5', svar: 1/5, visa: '1/5', form: 'bråkform', enhet: 'Svara i bråkform.', likhet: false } ] },
    { nr: 7, lov: 'brak-div-bb:rakna', moment: 'Bråk med bråk', rubrik: 'Multiplicera med det inverterade bråket. Skriv mellanleden.',
      delar: [
        { fraga: '(1/4) / (2/3)', svar: 3/8, visa: '3/8', form: 'enklaste form', metodled: true, led: '1/4 · 3/2 = 3/8', enhet: 'Svara i enklaste form.' },
        { fraga: '(2/3) / (8/9)', svar: 3/4, visa: '3/4', form: 'enklaste form', metodled: true, led: '2/3 · 9/8 = 18/24 = 3/4', enhet: 'Svara i enklaste form.' },
        { fraga: '(5/6) / (4/9)', svar: 1 + 7/8, visa: '1 7/8', form: 'blandad form', metodled: true, led: '5/6 · 9/4 = 45/24 = 15/8 = 1 7/8', enhet: 'Svara i blandad form.' } ] },
    { nr: 8, lov: 'brak-mult-rakna:rakna', moment: 'Blandad form', rubrik: 'Skriv talen i bråkform först. Skriv mellanleden.',
      delar: [
        { fraga: '1 3/4 · 2', svar: 3 + 1/2, visa: '3 1/2', form: 'blandad form', metodled: true, led: '7/4 · 2 = 14/4 = 7/2 = 3 1/2', enhet: 'Svara i blandad form.' },
        { fraga: '2 1/2 · 1 2/3', svar: 4 + 1/6, visa: '4 1/6', form: 'blandad form', metodled: true, led: '5/2 · 5/3 = 25/6 = 4 1/6', enhet: 'Svara i blandad form.' } ] },
    { nr: 9, lov: 'brak-div-bh:rakna', moment: 'Blandad form', rubrik: 'Skriv talen i bråkform först och multiplicera med det inverterade talet. Skriv mellanleden.',
      delar: [
        { fraga: '(1 1/2) / 3', svar: 1/2, visa: '1/2', form: 'enklaste form', metodled: true, led: '3/2 · 1/3 = 3/6 = 1/2', enhet: 'Svara i enklaste form.' },
        { fraga: '(2 1/4) / (3/8)', svar: 6, visa: '6', form: 'tal', metodled: true, led: '9/4 · 8/3 = 72/12 = 6' },
        { fraga: '(3 1/3) / (1 1/4)', svar: 2 + 2/3, visa: '2 2/3', form: 'blandad form', metodled: true, led: '10/3 · 4/5 = 40/15 = 8/3 = 2 2/3', enhet: 'Svara i blandad form.' } ] },
    { nr: 10, lov: 'brak-mult-forkorta:rakna', moment: 'Förkorta innan beräkning', rubrik: 'Förkorta innan du multiplicerar. Skriv mellanleden.',
      delar: [
        { fraga: '3/7 · 5/9', svar: 5/21, visa: '5/21', form: 'enklaste form', mellanled: true, led: '(1 · 5)/(7 · 3) = 5/21', enhet: 'Svara i enklaste form.' },
        { fraga: '4/9 · 3/8', svar: 1/6, visa: '1/6', form: 'enklaste form', mellanled: true, led: '(1 · 1)/(3 · 2) = 1/6', enhet: 'Svara i enklaste form.' },
        { fraga: '5/12 · 9/10', svar: 3/8, visa: '3/8', form: 'enklaste form', mellanled: true, led: '(1 · 3)/(4 · 2) = 3/8', enhet: 'Svara i enklaste form.' },
        { fraga: '(4/9) / (8/15)', svar: 5/6, visa: '5/6', form: 'enklaste form', mellanled: true, led: '4/9 · 15/8 = (1 · 5)/(3 · 2) = 5/6', enhet: 'Svara i enklaste form.' } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-brak-3-b', namn: 'Multiplikation och division', titel: 'Plugg till slutprov · Bråk · 3 Multiplikation och division · variant B',
  kortTitel: 'Multiplikation och division · Bok B', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 3 Multiplikation och division, variant B.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-3-multdiv-B.md
  moment: [
    { namn: 'Heltal och bråk', lov: ['brak-mult-rakna:rakna', 'andel-antal:rakna', 'brak-div-bh:rakna', 'brak-div-hb:rakna'] },
    { namn: 'Bråk med bråk', lov: ['brak-mult-rakna:rakna', 'brak-div-reciprok:rakna', 'brak-div-bb:rakna', 'brak-div-inv:rakna'] },
    { namn: 'Blandad form', lov: ['brak-mult-rakna:rakna', 'brak-div-bh:rakna', 'brak-div-inv:rakna'] },
    { namn: 'Förkorta innan beräkning', lov: ['brak-mult-forkorta:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'brak-mult-rakna:rakna', moment: 'Heltal och bråk', rubrik: 'Multiplicera täljaren med heltalet. Skriv mellanleden.',
      delar: [
        { fraga: '5 · 2/11', svar: 10/11, visa: '10/11', form: 'enklaste form', metodled: true, led: '(5 · 2)/11 = 10/11', enhet: 'Svara i enklaste form.' },
        { fraga: '6 · 3/8', svar: 2 + 1/4, visa: '2 1/4', form: 'blandad form', metodled: true, led: '18/8 = 9/4 = 2 1/4', enhet: 'Svara i blandad form.' },
        { fraga: '4 · 7/10', svar: 2 + 4/5, visa: '2 4/5', form: 'blandad form', metodled: true, led: '28/10 = 14/5 = 2 4/5', enhet: 'Svara i blandad form.' } ] },
    { nr: 2, lov: 'andel-antal:rakna', moment: 'Heltal och bråk', rubrik: 'Dela antalet med nämnaren och multiplicera med täljaren. Skriv mellanleden.',
      delar: [
        { fraga: '1/5 av 35', svar: 7, visa: '7', form: 'tal', metodled: true, led: '35/5 = 7' },
        { fraga: '3/8 av 32', svar: 12, visa: '12', form: 'tal', metodled: true, led: '32/8 · 3 = 4 · 3 = 12' },
        { fraga: '4/7 av 63', svar: 36, visa: '36', form: 'tal', metodled: true, led: '63/7 · 4 = 9 · 4 = 36' },
        { fraga: '2/9 av 54', svar: 12, visa: '12', form: 'tal', metodled: true, led: '54/9 · 2 = 6 · 2 = 12' } ] },
    { nr: 3, lov: 'brak-div-bh:rakna', moment: 'Heltal och bråk', rubrik: 'Multiplicera med det inverterade talet. Skriv mellanleden.',
      delar: [
        { fraga: '(3/10) / 4', svar: 3/40, visa: '3/40', form: 'enklaste form', metodled: true, led: '3/10 · 1/4 = 3/40', enhet: 'Svara i enklaste form.' },
        { fraga: '(9/10) / 6', svar: 3/20, visa: '3/20', form: 'enklaste form', metodled: true, led: '9/10 · 1/6 = 9/60 = 3/20', enhet: 'Svara i enklaste form.' } ] },
    { nr: 4, lov: 'brak-div-hb:rakna', moment: 'Heltal och bråk', rubrik: 'Multiplicera med det inverterade bråket. Skriv mellanleden.',
      delar: [
        { fraga: '3 / (1/2)', svar: 6, visa: '6', form: 'tal', metodled: true, led: '3 · 2 = 6' },
        { fraga: '5 / (4/7)', svar: 8 + 3/4, visa: '8 3/4', form: 'blandad form', metodled: true, led: '5 · 7/4 = 35/4 = 8 3/4', enhet: 'Svara i blandad form.' },
        { fraga: '6 / (4/9)', svar: 13 + 1/2, visa: '13 1/2', form: 'blandad form', metodled: true, led: '6 · 9/4 = 54/4 = 27/2 = 13 1/2', enhet: 'Svara i blandad form.' } ] },
    { nr: 5, lov: 'brak-mult-rakna:rakna', moment: 'Bråk med bråk', rubrik: 'Multiplicera täljare med täljare och nämnare med nämnare. Skriv mellanleden.',
      delar: [
        { fraga: '1/2 · 3/7', svar: 3/14, visa: '3/14', form: 'enklaste form', mellanled: true, led: '(1 · 3)/(2 · 7) = 3/14', enhet: 'Svara i enklaste form.' },
        { fraga: '3/4 · 5/11', svar: 15/44, visa: '15/44', form: 'enklaste form', mellanled: true, led: '(3 · 5)/(4 · 11) = 15/44', enhet: 'Svara i enklaste form.' },
        { fraga: '2/5 · 2/9', svar: 4/45, visa: '4/45', form: 'enklaste form', mellanled: true, led: '(2 · 2)/(5 · 9) = 4/45', enhet: 'Svara i enklaste form.' } ] },
    { nr: 6, lov: 'brak-div-reciprok:rakna', moment: 'Bråk med bråk', rubrik: 'Vilket tal ska bråket multipliceras med för att produkten ska bli 1?',
      delar: [
        { fraga: '5/7', svar: 7/5, visa: '7/5', form: 'bråkform', enhet: 'Svara i bråkform.', likhet: false },
        { fraga: '3/10', svar: 10/3, visa: '10/3', form: 'bråkform', enhet: 'Svara i bråkform.', likhet: false },
        { fraga: '4', svar: 1/4, visa: '1/4', form: 'bråkform', enhet: 'Svara i bråkform.', likhet: false } ] },
    { nr: 7, lov: 'brak-div-bb:rakna', moment: 'Bråk med bråk', rubrik: 'Multiplicera med det inverterade bråket. Skriv mellanleden.',
      delar: [
        { fraga: '(2/5) / (3/4)', svar: 8/15, visa: '8/15', form: 'enklaste form', metodled: true, led: '2/5 · 4/3 = 8/15', enhet: 'Svara i enklaste form.' },
        { fraga: '(3/5) / (9/10)', svar: 2/3, visa: '2/3', form: 'enklaste form', metodled: true, led: '3/5 · 10/9 = 30/45 = 2/3', enhet: 'Svara i enklaste form.' },
        { fraga: '(7/6) / (2/3)', svar: 1 + 3/4, visa: '1 3/4', form: 'blandad form', metodled: true, led: '7/6 · 3/2 = 21/12 = 7/4 = 1 3/4', enhet: 'Svara i blandad form.' } ] },
    { nr: 8, lov: 'brak-mult-rakna:rakna', moment: 'Blandad form', rubrik: 'Skriv talen i bråkform först. Skriv mellanleden.',
      delar: [
        { fraga: '2 2/5 · 3', svar: 7 + 1/5, visa: '7 1/5', form: 'blandad form', metodled: true, led: '12/5 · 3 = 36/5 = 7 1/5', enhet: 'Svara i blandad form.' },
        { fraga: '1 1/5 · 2 1/3', svar: 2 + 4/5, visa: '2 4/5', form: 'blandad form', metodled: true, led: '6/5 · 7/3 = 42/15 = 14/5 = 2 4/5', enhet: 'Svara i blandad form.' } ] },
    { nr: 9, lov: 'brak-div-bh:rakna', moment: 'Blandad form', rubrik: 'Skriv talen i bråkform först och multiplicera med det inverterade talet. Skriv mellanleden.',
      delar: [
        { fraga: '(1 1/3) / 2', svar: 2/3, visa: '2/3', form: 'enklaste form', metodled: true, led: '4/3 · 1/2 = 4/6 = 2/3', enhet: 'Svara i enklaste form.' },
        { fraga: '(2 1/2) / (5/6)', svar: 3, visa: '3', form: 'tal', metodled: true, led: '5/2 · 6/5 = 30/10 = 3' },
        { fraga: '(4 1/2) / (1 2/3)', svar: 2 + 7/10, visa: '2 7/10', form: 'blandad form', metodled: true, led: '9/2 · 3/5 = 27/10 = 2 7/10', enhet: 'Svara i blandad form.' } ] },
    { nr: 10, lov: 'brak-mult-forkorta:rakna', moment: 'Förkorta innan beräkning', rubrik: 'Förkorta innan du multiplicerar. Skriv mellanleden.',
      delar: [
        { fraga: '5/6 · 3/7', svar: 5/14, visa: '5/14', form: 'enklaste form', mellanled: true, led: '(5 · 1)/(2 · 7) = 5/14', enhet: 'Svara i enklaste form.' },
        { fraga: '6/7 · 7/9', svar: 2/3, visa: '2/3', form: 'enklaste form', mellanled: true, led: '(2 · 1)/(1 · 3) = 2/3', enhet: 'Svara i enklaste form.' },
        { fraga: '8/15 · 5/12', svar: 2/9, visa: '2/9', form: 'enklaste form', mellanled: true, led: '(2 · 1)/(3 · 3) = 2/9', enhet: 'Svara i enklaste form.' },
        { fraga: '(6/25) / (9/10)', svar: 4/15, visa: '4/15', form: 'enklaste form', mellanled: true, led: '6/25 · 10/9 = (2 · 2)/(5 · 3) = 4/15', enhet: 'Svara i enklaste form.' } ] }
  ]
});
