/* ak7-tp-brak-2.js — TERMINSPROVET, Bråk, bok 2 "Addition och subtraktion", variant A och B (Joachim 2026-12-10, nattorder del 5).
   Två prov i bokskalet (REPETITIONSPROV): ak7-tp-brak-2-a och ak7-tp-brak-2-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-brak-2-addsub.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   BRÅKPROV (brak: true, KONVENTIONER "BRÅK I FRIA RUTAN"): rutan tar staplade bråk och blandad form, och svarsformen
   (form) rättas per deluppgift. svar: facits värde (ett bråk står som JS-bråket, 17/5); visa: facit som det står i
   innehållsfilen. Taxonomin är K2, med K1:s delade bråk↔decimal-noder (bd-*), som loggas i k1-storen (STORE-REGELN).
   Rättningen följer facits märkning: mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, annars
   slutsvaret. led: facits kedja (för lästalen: facits uträkning, som inte rättas). */
Repprov.registrera({
  id: 'ak7-tp-brak-2-a', namn: 'Addition och subtraktion', titel: 'Plugg till slutprov · Bråk · 2 Addition och subtraktion · variant A',
  kortTitel: 'Addition och subtraktion · Bok A', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 2 Addition och subtraktion, variant A.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-2-addsub.md
  moment: [
    { namn: 'Naturliga tal och bråk', lov: ['brak-add:rakna', 'brak-sub:heltal'] },
    { namn: 'Bråk med lika nämnare', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Bråk med olika nämnare', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Blandad form', lov: ['brak-add:rakna', 'brak-lana:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'brak-add:rakna', moment: 'Naturliga tal och bråk', rubrik: 'Beräkna. Svara i blandad form.',
      delar: [
        { fraga: '7 + 2/9', svar: 7 + 2/9, visa: '7 2/9', form: 'blandad form' },
        { fraga: '2 + 1 3/4', svar: 3 + 3/4, visa: '3 3/4', form: 'blandad form' } ] },
    { nr: 2, lov: 'brak-sub:heltal', moment: 'Naturliga tal och bråk', rubrik: 'Skriv heltalet som ett bråk med samma nämnare. Skriv mellanleden.',
      delar: [
        { fraga: '1 − 7/12', svar: 5/12, visa: '5/12', form: 'enklaste form', metodled: true, led: '12/12 − 7/12 = 5/12', enhet: 'Svara i enklaste form.' },
        { fraga: '4 − 2/7', svar: 3 + 5/7, visa: '3 5/7', form: 'blandad form', metodled: true, led: '28/7 − 2/7 = 26/7 = 3 5/7', enhet: 'Svara i blandad form.' },
        { fraga: '2 − 7/9', svar: 1 + 2/9, visa: '1 2/9', form: 'blandad form', metodled: true, led: '18/9 − 7/9 = 11/9 = 1 2/9', enhet: 'Svara i blandad form.' },
        { fraga: '5 − 1 3/8', svar: 3 + 5/8, visa: '3 5/8', form: 'blandad form', metodled: true, led: '40/8 − 11/8 = 29/8 = 3 5/8', enhet: 'Svara i blandad form.' } ] },
    { nr: 3, lov: 'brak-add:rakna', moment: 'Bråk med lika nämnare', rubrik: 'Addera eller subtrahera täljarna. Skriv mellanleden.',
      delar: [
        { lov: 'brak-add:rakna', fraga: '2/9 + 5/9', svar: 7/9, visa: '7/9', form: 'enklaste form', metodled: true, led: '(2 + 5)/9 = 7/9', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '5/12 + 1/12', svar: 1/2, visa: '1/2', form: 'enklaste form', metodled: true, led: '6/12 = 1/2', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-sub:rakna', fraga: '9/10 − 3/10', svar: 3/5, visa: '3/5', form: 'enklaste form', metodled: true, led: '6/10 = 3/5', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '7/8 + 5/8', svar: 1 + 1/2, visa: '1 1/2', form: 'blandad form', metodled: true, led: '12/8 = 3/2 = 1 1/2', enhet: 'Svara i blandad form.' } ] },
    { nr: 4, lov: 'brak-add:rakna', moment: 'Bråk med olika nämnare', rubrik: 'Förläng ett av bråken så att nämnarna blir lika. Skriv mellanleden.',
      delar: [
        { fraga: '2/3 + 1/9', svar: 7/9, visa: '7/9', form: 'enklaste form', metodled: true, led: '6/9 + 1/9 = 7/9', enhet: 'Svara i enklaste form.' },
        { fraga: '3/5 + 3/10', svar: 9/10, visa: '9/10', form: 'enklaste form', metodled: true, led: '6/10 + 3/10 = 9/10', enhet: 'Svara i enklaste form.' },
        { fraga: '5/6 − 1/12', svar: 3/4, visa: '3/4', form: 'enklaste form', metodled: true, led: '10/12 − 1/12 = 9/12 = 3/4', enhet: 'Svara i enklaste form.' } ] },
    { nr: 5, lov: 'brak-add:rakna', moment: 'Bråk med olika nämnare', rubrik: 'Förläng båda bråken till en gemensam nämnare. Skriv mellanleden.',
      delar: [
        { lov: 'brak-add:rakna', fraga: '1/2 + 1/5', svar: 7/10, visa: '7/10', form: 'enklaste form', metodled: true, led: '(1 · 5)/(2 · 5) + (1 · 2)/(5 · 2) = 5/10 + 2/10 = 7/10', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '2/7 + 1/3', svar: 13/21, visa: '13/21', form: 'enklaste form', metodled: true, led: '(2 · 3)/(7 · 3) + (1 · 7)/(3 · 7) = 6/21 + 7/21 = 13/21', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-sub:rakna', fraga: '5/6 − 3/8', svar: 11/24, visa: '11/24', form: 'enklaste form', metodled: true, led: '(5 · 4)/(6 · 4) − (3 · 3)/(8 · 3) = 20/24 − 9/24 = 11/24', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '3/4 + 3/5', svar: 1 + 7/20, visa: '1 7/20', form: 'blandad form', metodled: true, led: '(3 · 5)/(4 · 5) + (3 · 4)/(5 · 4) = 15/20 + 12/20 = 27/20 = 1 7/20', enhet: 'Svara i blandad form.' } ] },
    { nr: 6, lov: 'brak-add:rakna', moment: 'Blandad form', rubrik: 'Addera heltalen och bråken var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '1 1/5 + 2 3/5', svar: 3 + 4/5, visa: '3 4/5', form: 'blandad form', mellanled: true, led: '1 + 2 + 1/5 + 3/5 = 3 + 4/5 = 3 4/5', enhet: 'Svara i blandad form.' },
        { fraga: '2 1/4 + 1 3/5', svar: 3 + 17/20, visa: '3 17/20', form: 'blandad form', mellanled: true, led: '2 + 1 + 1/4 + 3/5 = 3 + 5/20 + 12/20 = 3 17/20', enhet: 'Svara i blandad form.' },
        { fraga: '3 2/5 + 1 5/6', svar: 5 + 7/30, visa: '5 7/30', form: 'blandad form', mellanled: true, led: '3 + 1 + 2/5 + 5/6 = 4 + 12/30 + 25/30 = 4 + 37/30 = 5 7/30', enhet: 'Svara i blandad form.' } ] },
    { nr: 7, lov: 'brak-lana:rakna', moment: 'Blandad form', rubrik: 'Låna en hel när bråkdelen inte räcker. Skriv mellanleden.',
      delar: [
        { fraga: '3 4/5 − 1 1/5', svar: 2 + 3/5, visa: '2 3/5', form: 'blandad form', mellanled: true, led: '3 − 1 + 4/5 − 1/5 = 2 + 3/5 = 2 3/5', enhet: 'Svara i blandad form.' },
        { fraga: '5 1/4 − 2 3/4', svar: 2 + 1/2, visa: '2 1/2', form: 'blandad form', mellanled: true, led: '4 + 5/4 − 2 − 3/4 = 2 + 2/4 = 2 1/2', enhet: 'Svara i blandad form.' },
        { fraga: '4 1/6 − 1 1/2', svar: 2 + 2/3, visa: '2 2/3', form: 'blandad form', mellanled: true, led: '3 + 7/6 − 1 − 3/6 = 2 + 4/6 = 2 2/3', enhet: 'Svara i blandad form.' } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-brak-2-b', namn: 'Addition och subtraktion', titel: 'Plugg till slutprov · Bråk · 2 Addition och subtraktion · variant B',
  kortTitel: 'Addition och subtraktion · Bok B', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 2 Addition och subtraktion, variant B.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-2-addsub-B.md
  moment: [
    { namn: 'Naturliga tal och bråk', lov: ['brak-add:rakna', 'brak-sub:heltal'] },
    { namn: 'Bråk med lika nämnare', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Bråk med olika nämnare', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Blandad form', lov: ['brak-add:rakna', 'brak-lana:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'brak-add:rakna', moment: 'Naturliga tal och bråk', rubrik: 'Beräkna. Svara i blandad form.',
      delar: [
        { fraga: '6 + 4/7', svar: 6 + 4/7, visa: '6 4/7', form: 'blandad form' },
        { fraga: '3 + 1 2/9', svar: 4 + 2/9, visa: '4 2/9', form: 'blandad form' } ] },
    { nr: 2, lov: 'brak-sub:heltal', moment: 'Naturliga tal och bråk', rubrik: 'Skriv heltalet som ett bråk med samma nämnare. Skriv mellanleden.',
      delar: [
        { fraga: '1 − 7/10', svar: 3/10, visa: '3/10', form: 'enklaste form', metodled: true, led: '10/10 − 7/10 = 3/10', enhet: 'Svara i enklaste form.' },
        { fraga: '3 − 6/7', svar: 2 + 1/7, visa: '2 1/7', form: 'blandad form', metodled: true, led: '21/7 − 6/7 = 15/7 = 2 1/7', enhet: 'Svara i blandad form.' },
        { fraga: '2 − 4/11', svar: 1 + 7/11, visa: '1 7/11', form: 'blandad form', metodled: true, led: '22/11 − 4/11 = 18/11 = 1 7/11', enhet: 'Svara i blandad form.' },
        { fraga: '4 − 1 5/6', svar: 2 + 1/6, visa: '2 1/6', form: 'blandad form', metodled: true, led: '24/6 − 11/6 = 13/6 = 2 1/6', enhet: 'Svara i blandad form.' } ] },
    { nr: 3, lov: 'brak-add:rakna', moment: 'Bråk med lika nämnare', rubrik: 'Addera eller subtrahera täljarna. Skriv mellanleden.',
      delar: [
        { lov: 'brak-add:rakna', fraga: '3/11 + 5/11', svar: 8/11, visa: '8/11', form: 'enklaste form', metodled: true, led: '(3 + 5)/11 = 8/11', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '7/15 + 3/15', svar: 2/3, visa: '2/3', form: 'enklaste form', metodled: true, led: '10/15 = 2/3', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-sub:rakna', fraga: '11/14 − 5/14', svar: 3/7, visa: '3/7', form: 'enklaste form', metodled: true, led: '6/14 = 3/7', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '5/6 + 5/6', svar: 1 + 2/3, visa: '1 2/3', form: 'blandad form', metodled: true, led: '10/6 = 5/3 = 1 2/3', enhet: 'Svara i blandad form.' } ] },
    { nr: 4, lov: 'brak-add:rakna', moment: 'Bråk med olika nämnare', rubrik: 'Förläng ett av bråken så att nämnarna blir lika. Skriv mellanleden.',
      delar: [
        { fraga: '3/4 + 1/8', svar: 7/8, visa: '7/8', form: 'enklaste form', metodled: true, led: '6/8 + 1/8 = 7/8', enhet: 'Svara i enklaste form.' },
        { fraga: '7/10 − 1/20', svar: 13/20, visa: '13/20', form: 'enklaste form', metodled: true, led: '14/20 − 1/20 = 13/20', enhet: 'Svara i enklaste form.' },
        { fraga: '1/3 + 5/12', svar: 3/4, visa: '3/4', form: 'enklaste form', metodled: true, led: '4/12 + 5/12 = 9/12 = 3/4', enhet: 'Svara i enklaste form.' } ] },
    { nr: 5, lov: 'brak-add:rakna', moment: 'Bråk med olika nämnare', rubrik: 'Förläng båda bråken till en gemensam nämnare. Skriv mellanleden.',
      delar: [
        { lov: 'brak-add:rakna', fraga: '1/3 + 1/5', svar: 8/15, visa: '8/15', form: 'enklaste form', metodled: true, led: '(1 · 5)/(3 · 5) + (1 · 3)/(5 · 3) = 5/15 + 3/15 = 8/15', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '3/8 + 2/9', svar: 43/72, visa: '43/72', form: 'enklaste form', metodled: true, led: '(3 · 9)/(8 · 9) + (2 · 8)/(9 · 8) = 27/72 + 16/72 = 43/72', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-sub:rakna', fraga: '7/10 − 1/6', svar: 8/15, visa: '8/15', form: 'enklaste form', metodled: true, led: '(7 · 3)/(10 · 3) − (1 · 5)/(6 · 5) = 21/30 − 5/30 = 16/30 = 8/15', enhet: 'Svara i enklaste form.' },
        { lov: 'brak-add:rakna', fraga: '5/6 + 4/9', svar: 1 + 5/18, visa: '1 5/18', form: 'blandad form', metodled: true, led: '(5 · 3)/(6 · 3) + (4 · 2)/(9 · 2) = 15/18 + 8/18 = 23/18 = 1 5/18', enhet: 'Svara i blandad form.' } ] },
    { nr: 6, lov: 'brak-add:rakna', moment: 'Blandad form', rubrik: 'Addera heltalen och bråken var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '2 1/7 + 1 4/7', svar: 3 + 5/7, visa: '3 5/7', form: 'blandad form', mellanled: true, led: '2 + 1 + 1/7 + 4/7 = 3 + 5/7 = 3 5/7', enhet: 'Svara i blandad form.' },
        { fraga: '1 1/6 + 2 3/4', svar: 3 + 11/12, visa: '3 11/12', form: 'blandad form', mellanled: true, led: '1 + 2 + 1/6 + 3/4 = 3 + 2/12 + 9/12 = 3 11/12', enhet: 'Svara i blandad form.' },
        { fraga: '4 2/3 + 2 1/2', svar: 7 + 1/6, visa: '7 1/6', form: 'blandad form', mellanled: true, led: '4 + 2 + 2/3 + 1/2 = 6 + 4/6 + 3/6 = 6 + 7/6 = 7 1/6', enhet: 'Svara i blandad form.' } ] },
    { nr: 7, lov: 'brak-lana:rakna', moment: 'Blandad form', rubrik: 'Låna en hel när bråkdelen inte räcker. Skriv mellanleden.',
      delar: [
        { fraga: '4 5/7 − 2 3/7', svar: 2 + 2/7, visa: '2 2/7', form: 'blandad form', mellanled: true, led: '4 − 2 + 5/7 − 3/7 = 2 + 2/7 = 2 2/7', enhet: 'Svara i blandad form.' },
        { fraga: '6 1/5 − 3 3/5', svar: 2 + 3/5, visa: '2 3/5', form: 'blandad form', mellanled: true, led: '5 + 6/5 − 3 − 3/5 = 2 + 3/5 = 2 3/5', enhet: 'Svara i blandad form.' },
        { fraga: '5 1/8 − 2 3/4', svar: 2 + 3/8, visa: '2 3/8', form: 'blandad form', mellanled: true, led: '4 + 9/8 − 2 − 6/8 = 2 + 3/8 = 2 3/8', enhet: 'Svara i blandad form.' } ] }
  ]
});
