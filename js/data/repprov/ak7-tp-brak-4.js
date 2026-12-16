/* ak7-tp-brak-4.js — TERMINSPROVET, Bråk, bok 4 "Problemlösning", variant A och B (Joachim 2026-12-10, nattorder del 5).
   Två prov i bokskalet (REPETITIONSPROV): ak7-tp-brak-4-a och ak7-tp-brak-4-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-brak-4-problemlosning.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   BRÅKPROV (brak: true, KONVENTIONER "BRÅK I FRIA RUTAN"): rutan tar staplade bråk och blandad form, och svarsformen
   (form) rättas per deluppgift. svar: facits värde (ett bråk står som JS-bråket, 17/5); visa: facit som det står i
   innehållsfilen. Taxonomin är K2, med K1:s delade bråk↔decimal-noder (bd-*), som loggas i k1-storen (STORE-REGELN).
   Rättningen följer facits märkning: mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, annars
   slutsvaret. led: facits kedja (för lästalen: facits uträkning, som inte rättas). */
Repprov.registrera({
  id: 'ak7-tp-brak-4-a', namn: 'Problemlösning', titel: 'Plugg till slutprov · Bråk · 4 Problemlösning · variant A',
  kortTitel: 'Problemlösning · Bok A', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 4 Problemlösning, variant A.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-4-problemlosning.md
  moment: [
    { namn: 'Delen av ett antal', lov: ['andel-antal:rakna'] },
    { namn: 'Tillsammans och skillnad', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Bråk av en timme', lov: ['brak-tid:rakna'] },
    { namn: 'Hur många ryms?', lov: ['brak-div-hb:rakna'] },
    { namn: 'Det hela ur delen', lov: ['andel-hela:resonera'] },
    { namn: 'Recept', lov: ['brak-mult-rakna:rakna'] },
    { namn: 'Resten', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Hälften av resten', lov: ['brak-mult-rakna:rakna', 'brak-sub:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'andel-antal:rakna', moment: 'Delen av ett antal', rubrik: 'Det går 24 elever i en klass. 1/4 av eleverna har glasögon. Hur många elever har glasögon?',
      delar: [
        { fraga: '', svar: 6, visa: '6', form: 'tal', led: '24 · 1/4 = 6', likhet: false } ] },
    { nr: 2, lov: 'andel-antal:rakna', moment: 'Delen av ett antal', rubrik: 'I en klass går 28 elever. 3/7 av eleverna cyklar till skolan. Hur många elever cyklar?',
      delar: [
        { fraga: '', svar: 12, visa: '12', form: 'tal', led: '28 · 3/7 = 12', likhet: false } ] },
    { nr: 3, lov: 'brak-sub:rakna', moment: 'Tillsammans och skillnad', rubrik: 'Det finns 7/8 liter mjölk i en kanna. Ali dricker 3/8 liter. Hur mycket mjölk finns kvar i kannan? Svara i liter i enklaste form.',
      delar: [
        { fraga: '', svar: 1/2, visa: '1/2', form: 'enklaste form', led: '7/8 − 3/8 = 1/2', likhet: false } ] },
    { nr: 4, lov: 'brak-add:rakna', moment: 'Tillsammans och skillnad', rubrik: 'Två flaskor innehåller 3/4 liter och 2/3 liter saft. Hur mycket saft är det tillsammans? Svara i liter i blandad form.',
      delar: [
        { fraga: '', svar: 1 + 5/12, visa: '1 5/12', form: 'blandad form', led: '3/4 + 2/3 = 1 5/12', likhet: false } ] },
    { nr: 5, lov: 'brak-tid:rakna', moment: 'Bråk av en timme', rubrik: 'En film är 2 3/4 timmar lång. Hur många minuter är filmen?',
      delar: [
        { fraga: '', svar: 165, visa: '165', form: 'tal', led: '2 3/4 · 60 = 165', likhet: false } ] },
    { nr: 6, lov: 'brak-div-hb:rakna', moment: 'Hur många ryms?', rubrik: 'Hur många flaskor på 1/3 liter kan man fylla med 7 liter saft?',
      delar: [
        { fraga: '', svar: 21, visa: '21', form: 'tal', led: '7 / (1/3) = 21', likhet: false } ] },
    { nr: 7, lov: 'andel-hela:resonera', moment: 'Det hela ur delen', rubrik: 'Ella har läst 2/5 av en bok. Det är 84 sidor. Hur många sidor har boken?',
      delar: [
        { fraga: '', svar: 210, visa: '210', form: 'tal', led: '84 / (2/5) = 210', likhet: false } ] },
    { nr: 8, lov: 'brak-mult-rakna:rakna', moment: 'Recept', rubrik: 'Ett recept för 4 personer behöver 3/4 dl grädde. Hur mycket grädde behövs för 6 personer? Svara i dl i blandad form.',
      delar: [
        { fraga: '', svar: 1 + 1/8, visa: '1 1/8', form: 'blandad form', led: '3/4 · 6/4 = 1 1/8', likhet: false } ] },
    { nr: 9, lov: 'brak-add:rakna', moment: 'Resten', rubrik: 'I en låda ligger 60 frukter. 1/3 av dem är äpplen och 1/4 är päron. Resten är apelsiner. Hur många apelsiner ligger i lådan?',
      delar: [
        { fraga: '', svar: 25, visa: '25', form: 'tal', led: '60 − 60 · 1/3 − 60 · 1/4 = 25', likhet: false } ] },
    { nr: 10, lov: 'brak-mult-rakna:rakna', moment: 'Hälften av resten', rubrik: 'Emil har 240 kr. Han köper en bok för 1/4 av pengarna. Sedan använder han hälften av det som är kvar till bio. Hur mycket pengar har han kvar?',
      delar: [
        { fraga: '', svar: 90, visa: '90', form: 'tal', led: '240 · 3/4 · 1/2 = 90', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-brak-4-b', namn: 'Problemlösning', titel: 'Plugg till slutprov · Bråk · 4 Problemlösning · variant B',
  kortTitel: 'Problemlösning · Bok B', overrad: 'Terminsprov · Bråk', rail: 'Terminsprov',
  sub: 'Bok 4 Problemlösning, variant B.',
  taxonomi: 'K2_TAXONOMI', store: 'MasteryK2', brak: true, miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-brak-4-problemlosning-B.md
  moment: [
    { namn: 'Delen av ett antal', lov: ['andel-antal:rakna'] },
    { namn: 'Tillsammans och skillnad', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Bråk av en timme', lov: ['brak-tid:rakna'] },
    { namn: 'Hur många ryms?', lov: ['brak-div-hb:rakna'] },
    { namn: 'Det hela ur delen', lov: ['andel-hela:resonera'] },
    { namn: 'Recept', lov: ['brak-mult-rakna:rakna'] },
    { namn: 'Resten', lov: ['brak-add:rakna', 'brak-sub:rakna'] },
    { namn: 'Hälften av resten', lov: ['brak-mult-rakna:rakna', 'brak-sub:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'andel-antal:rakna', moment: 'Delen av ett antal', rubrik: 'Det går 27 elever i en klass. 1/3 av eleverna sjunger i kör. Hur många elever sjunger i kör?',
      delar: [
        { fraga: '', svar: 9, visa: '9', form: 'tal', led: '27 · 1/3 = 9', likhet: false } ] },
    { nr: 2, lov: 'andel-antal:rakna', moment: 'Delen av ett antal', rubrik: 'I ett lag spelar 36 barn. 5/9 av barnen är flickor. Hur många flickor spelar i laget?',
      delar: [
        { fraga: '', svar: 20, visa: '20', form: 'tal', led: '36 · 5/9 = 20', likhet: false } ] },
    { nr: 3, lov: 'brak-sub:rakna', moment: 'Tillsammans och skillnad', rubrik: 'Det finns 7/10 liter juice i en flaska. Noah dricker 1/10 liter. Hur mycket juice finns kvar i flaskan? Svara i liter i enklaste form.',
      delar: [
        { fraga: '', svar: 3/5, visa: '3/5', form: 'enklaste form', led: '7/10 − 1/10 = 3/5', likhet: false } ] },
    { nr: 4, lov: 'brak-add:rakna', moment: 'Tillsammans och skillnad', rubrik: 'Två kannor innehåller 5/6 liter och 3/4 liter mjölk. Hur mycket mjölk är det tillsammans? Svara i liter i blandad form.',
      delar: [
        { fraga: '', svar: 1 + 7/12, visa: '1 7/12', form: 'blandad form', led: '5/6 + 3/4 = 1 7/12', likhet: false } ] },
    { nr: 5, lov: 'brak-tid:rakna', moment: 'Bråk av en timme', rubrik: 'En tågresa tar 3 2/3 timmar. Hur många minuter tar resan?',
      delar: [
        { fraga: '', svar: 220, visa: '220', form: 'tal', led: '3 2/3 · 60 = 220', likhet: false } ] },
    { nr: 6, lov: 'brak-div-hb:rakna', moment: 'Hur många ryms?', rubrik: 'Hur många glas på 1/4 liter kan man fylla med 3 1/2 liter mjölk?',
      delar: [
        { fraga: '', svar: 14, visa: '14', form: 'tal', led: '3 1/2 / (1/4) = 14', likhet: false } ] },
    { nr: 7, lov: 'andel-hela:resonera', moment: 'Det hela ur delen', rubrik: 'Ali har sprungit 3/4 av ett lopp. Det är 2 400 meter. Hur långt är loppet? Svara i meter.',
      delar: [
        { fraga: '', svar: 3200, visa: '3200', form: 'tal', led: '2400 / (3/4) = 3200', likhet: false } ] },
    { nr: 8, lov: 'brak-mult-rakna:rakna', moment: 'Recept', rubrik: 'Ett recept för 4 personer behöver 2/3 dl socker. Hur mycket socker behövs för 10 personer? Svara i dl i blandad form.',
      delar: [
        { fraga: '', svar: 1 + 2/3, visa: '1 2/3', form: 'blandad form', led: '2/3 · 10/4 = 1 2/3', likhet: false } ] },
    { nr: 9, lov: 'brak-add:rakna', moment: 'Resten', rubrik: 'En skola har 90 elever i årskurs 7. 2/5 av dem spelar fotboll och 1/3 spelar innebandy. Resten dansar. Hur många elever dansar?',
      delar: [
        { fraga: '', svar: 24, visa: '24', form: 'tal', led: '90 − 90 · 2/5 − 90 · 1/3 = 24', likhet: false } ] },
    { nr: 10, lov: 'brak-mult-rakna:rakna', moment: 'Hälften av resten', rubrik: 'Sara har 360 kr. Hon köper skor för 2/3 av pengarna. Sedan använder hon hälften av det som är kvar till en tröja. Hur mycket pengar har hon kvar?',
      delar: [
        { fraga: '', svar: 60, visa: '60', form: 'tal', led: '360 · 1/3 · 1/2 = 60', likhet: false } ] }
  ]
});
