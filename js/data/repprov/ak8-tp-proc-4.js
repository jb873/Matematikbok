/* ak8-tp-proc-4.js — TERMINSPROVET ÅK 8, Procent, bok 4 "Miniräknare", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-4-a och ak8-tp-proc-4-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-4-miniraknare.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   PROCENT I RUTAN (KONVENTIONER "PROCENT I FRIA RUTAN, ÅK 8"): procent: true — "p %" läses som p/100 i kedjan, formen
   procent (svaret med procenttecken; rätt värde i fel form är fel, med besked), ≈ i kedjan med avrundningsregeln och
   "…" som miniräknarens avkortade visning. Rättningen följer facits märkning: form, enhet (svarEnhet), metodled: true →
   metodledsregeln (fragaUttryck: frågans uttryck, inget metodled), "n decimaler, avrundningsregeln" → decimaler (i
   formen procent: procenttalets decimaler), markera, radform ekvation → rader (EkvRattare, som Algebra), enhet
   procentenheter → procentenheter (5 % − 3 % = 2 godtas, svaret utan %). led: facits kedja.
   Lästal i två led (etikettrutor) loggar ett försök per ruta (forsokPerRuta). miniraknare, keypadOps,
   keypadBokstaver och potenser står som bokens innehållsfil säger. */
Repprov.registrera({
  id: 'ak8-tp-proc-4-a', namn: 'Miniräknare', titel: 'Plugg till slutprov åk 8 · Procent · 4 Andel, del och hela med miniräknare',
  kortTitel: 'Miniräknare · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 4 Miniräknare, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%', '≈'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-4-miniraknare.md
  moment: [
    { namn: 'Andelen', lov: ['proc-andelen:rakna'] },
    { namn: 'Delen', lov: ['proc-delen:rakna'] },
    { namn: 'Det hela', lov: ['proc-hela:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv uträkningen.',
      delar: [
        { fraga: '23 av 41? Svara i hela procent.', fragaUttryck: '23/41', svar: 0.56, visa: '56 %', form: 'procent', decimaler: 0, metodled: true, led: '23/41 ≈ 0,56 = 56 %', likhet: false },
        { fraga: '17 av 58? Svara i procent med en decimal.', fragaUttryck: '17/58', svar: 0.293, visa: '29,3 %', form: 'procent', decimaler: 1, metodled: true, led: '17/58 ≈ 0,293 = 29,3 %', likhet: false },
        { fraga: '385 g av 2,4 kg? Svara i hela procent.', svar: 0.16, visa: '16 %', form: 'procent', decimaler: 0, metodled: true, led: '385/2 400 ≈ 0,16 = 16 %', likhet: false },
        { fraga: '1 347 av 8 920? Svara i procent med en decimal.', fragaUttryck: '1 347/8 920', svar: 0.151, visa: '15,1 %', form: 'procent', decimaler: 1, metodled: true, led: '1 347/8 920 ≈ 0,151 = 15,1 %', likhet: false } ] },
    { nr: 2, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv uträkningen.',
      delar: [
        { fraga: '19 % av 437 kr? Svara i hela kronor.', fragaUttryck: '19 % av 437', svar: 83, visa: '83', form: 'tal', decimaler: 0, metodled: true, led: '0,19 · 437 = 83,03 ≈ 83', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '4,5 % av 1 268 kr? Svara i hela kronor.', fragaUttryck: '4,5 % av 1 268', svar: 57, visa: '57', form: 'tal', decimaler: 0, metodled: true, led: '0,045 · 1 268 = 57,06 ≈ 57', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '23 % av 87,5 kg? Svara med en decimal.', svar: 20.1, visa: '20,1', form: 'tal', decimaler: 1, metodled: true, led: '0,23 · 87,5 = 20,125 ≈ 20,1', enhet: 'kg', svarEnhet: 'kg', likhet: false },
        { fraga: '0,8 % av 34 650 kr? Svara i hela kronor.', fragaUttryck: '0,8 % av 34 650', svar: 277, visa: '277', form: 'tal', decimaler: 0, metodled: true, led: '0,008 · 34 650 = 277,2 ≈ 277', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 3, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv uträkningen.',
      delar: [
        { fraga: '23 % är 194 kr. Svara i hela kronor.', svar: 843, visa: '843', form: 'tal', decimaler: 0, metodled: true, led: '194/0,23 = 843,478… ≈ 843', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '6,5 % är 47 kr. Svara i hela kronor.', svar: 723, visa: '723', form: 'tal', decimaler: 0, metodled: true, led: '47/0,065 = 723,076… ≈ 723', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '38 % är 91 kg. Svara med en decimal.', svar: 239.5, visa: '239,5', form: 'tal', decimaler: 1, metodled: true, led: '91/0,38 = 239,473… ≈ 239,5', enhet: 'kg', svarEnhet: 'kg', likhet: false },
        { fraga: '0,3 % är 13 kr. Svara i hela kronor.', svar: 4333, visa: '4 333', form: 'tal', decimaler: 0, metodled: true, led: '13/0,003 = 4 333,333… ≈ 4 333', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 4, lov: 'proc-andelen:rakna', moment: 'Andelen', avsnitt: 'Lästal i ett steg', rubrik: 'Lös uppgiften. Skriv uträkningen.',
      delar: [
        { fraga: 'På en skola går 537 elever. 214 av dem har lunch i första sittningen. Hur många procent av eleverna har lunch i första sittningen? Svara i hela procent.', svar: 0.4, visa: '40 %', form: 'procent', decimaler: 0, metodled: true, led: '214/537 ≈ 0,40 = 40 %', likhet: false },
        { lov: 'proc-delen:rakna', fraga: 'En lägenhet kostar 8 470 kr i månaden. 13 % av hyran är för värme. Hur många kronor är det? Svara i hela kronor.', svar: 1101, visa: '1 101', form: 'tal', decimaler: 0, metodled: true, led: '0,13 · 8 470 = 1 101,1 ≈ 1 101', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { lov: 'proc-hela:rakna', fraga: 'Ali får 268 kr i rabatt på en cykel. Rabatten är 17 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.', svar: 1576, visa: '1 576', form: 'tal', decimaler: 0, metodled: true, led: '268/0,17 = 1 576,470… ≈ 1 576', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'proc-delen:rakna', moment: 'Delen', avsnitt: 'Lästal i två steg', rubrik: 'Lös uppgiften. Skriv uträkningen.', forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En tank rymmer 63 liter. 37 % av bensinen har gått åt. Hur många liter finns kvar? Svara med en decimal.', fraga: 'Gått åt:', svar: 23.31, visa: '23,31', form: 'tal', metodled: true, led: '0,37 · 63 = 23,31', enhet: 'liter', svarEnhet: 'liter' },
        { delBokstav: '', fraga: 'Kvar:', svar: 39.7, visa: '39,7', form: 'tal', decimaler: 1, metodled: true, led: '63 − 23,31 = 39,69 ≈ 39,7', enhet: 'liter', svarEnhet: 'liter' },
        { lov: 'proc-hela:rakna', fraga: 'Efter 23 % rabatt kostar en mobil 2 945 kr. Vad var ordinarie pris? Svara i hela kronor.', svar: 3825, visa: '3 825', form: 'tal', decimaler: 0, metodled: true, led: '2 945/0,77 = 3 824,675… ≈ 3 825', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { lov: 'proc-andelen:rakna', delBokstav: 'c', deltext: 'I en klass finns 11 elever som cyklar, 14 som åker buss och 6 som går till skolan. Hur många procent av eleverna åker buss? Svara i procent med en decimal.', fraga: 'Det hela:', svar: 31, visa: '31', form: 'tal', metodled: true, led: '11 + 14 + 6 = 31', enhet: 'elever', svarEnhet: 'elever' },
        { lov: 'proc-andelen:rakna', delBokstav: '', fraga: 'Andelen:', svar: 0.452, visa: '45,2 %', form: 'procent', decimaler: 1, metodled: true, led: '14/31 ≈ 0,452 = 45,2 %' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-4-b', namn: 'Miniräknare', titel: 'Plugg till slutprov åk 8 · Procent · 4 Andel, del och hela med miniräknare',
  kortTitel: 'Miniräknare · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 4 Miniräknare, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%', '≈'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-4-miniraknare-B.md
  moment: [
    { namn: 'Andelen', lov: ['proc-andelen:rakna'] },
    { namn: 'Delen', lov: ['proc-delen:rakna'] },
    { namn: 'Det hela', lov: ['proc-hela:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv uträkningen.',
      delar: [
        { fraga: '19 av 37? Svara i hela procent.', fragaUttryck: '19/37', svar: 0.51, visa: '51 %', form: 'procent', decimaler: 0, metodled: true, led: '19/37 ≈ 0,51 = 51 %', likhet: false },
        { fraga: '23 av 61? Svara i procent med en decimal.', fragaUttryck: '23/61', svar: 0.377, visa: '37,7 %', form: 'procent', decimaler: 1, metodled: true, led: '23/61 ≈ 0,377 = 37,7 %', likhet: false },
        { fraga: '465 g av 2,8 kg? Svara i hela procent.', svar: 0.17, visa: '17 %', form: 'procent', decimaler: 0, metodled: true, led: '465/2 800 ≈ 0,17 = 17 %', likhet: false },
        { fraga: '2 381 av 9 470? Svara i procent med en decimal.', fragaUttryck: '2 381/9 470', svar: 0.251, visa: '25,1 %', form: 'procent', decimaler: 1, metodled: true, led: '2 381/9 470 ≈ 0,251 = 25,1 %', likhet: false } ] },
    { nr: 2, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv uträkningen.',
      delar: [
        { fraga: '21 % av 463 kr? Svara i hela kronor.', fragaUttryck: '21 % av 463', svar: 97, visa: '97', form: 'tal', decimaler: 0, metodled: true, led: '0,21 · 463 = 97,23 ≈ 97', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '3,5 % av 1 384 kr? Svara i hela kronor.', fragaUttryck: '3,5 % av 1 384', svar: 48, visa: '48', form: 'tal', decimaler: 0, metodled: true, led: '0,035 · 1 384 = 48,44 ≈ 48', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '27 % av 64,5 kg? Svara med en decimal.', svar: 17.4, visa: '17,4', form: 'tal', decimaler: 1, metodled: true, led: '0,27 · 64,5 = 17,415 ≈ 17,4', enhet: 'kg', svarEnhet: 'kg', likhet: false },
        { fraga: '0,6 % av 47 350 kr? Svara i hela kronor.', fragaUttryck: '0,6 % av 47 350', svar: 284, visa: '284', form: 'tal', decimaler: 0, metodled: true, led: '0,006 · 47 350 = 284,1 ≈ 284', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 3, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv uträkningen.',
      delar: [
        { fraga: '27 % är 211 kr. Svara i hela kronor.', svar: 781, visa: '781', form: 'tal', decimaler: 0, metodled: true, led: '211/0,27 = 781,481… ≈ 781', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '4,5 % är 58 kr. Svara i hela kronor.', svar: 1289, visa: '1 289', form: 'tal', decimaler: 0, metodled: true, led: '58/0,045 = 1 288,888… ≈ 1 289', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '43 % är 97 kg. Svara med en decimal.', svar: 225.6, visa: '225,6', form: 'tal', decimaler: 1, metodled: true, led: '97/0,43 = 225,581… ≈ 225,6', enhet: 'kg', svarEnhet: 'kg', likhet: false },
        { fraga: '0,7 % är 17 kr. Svara i hela kronor.', svar: 2429, visa: '2 429', form: 'tal', decimaler: 0, metodled: true, led: '17/0,007 = 2 428,571… ≈ 2 429', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 4, lov: 'proc-andelen:rakna', moment: 'Andelen', avsnitt: 'Lästal i ett steg', rubrik: 'Lös uppgiften. Skriv uträkningen.',
      delar: [
        { fraga: 'På en skola går 619 elever. 251 av dem spelar ett instrument. Hur många procent av eleverna spelar ett instrument? Svara i hela procent.', svar: 0.41, visa: '41 %', form: 'procent', decimaler: 0, metodled: true, led: '251/619 ≈ 0,41 = 41 %', likhet: false },
        { lov: 'proc-delen:rakna', fraga: 'En lägenhet kostar 9 270 kr i månaden. 11 % av hyran är för el. Hur många kronor är det? Svara i hela kronor.', svar: 1020, visa: '1 020', form: 'tal', decimaler: 0, metodled: true, led: '0,11 · 9 270 = 1 019,7 ≈ 1 020', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { lov: 'proc-hela:rakna', fraga: 'Vera får 342 kr i rabatt på en dator. Rabatten är 19 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.', svar: 1800, visa: '1 800', form: 'tal', decimaler: 0, metodled: true, led: '342/0,19 = 1 800,000… ≈ 1 800', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'proc-delen:rakna', moment: 'Delen', avsnitt: 'Lästal i två steg', rubrik: 'Lös uppgiften. Skriv uträkningen.', forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En tunna rymmer 87 liter. 43 % av vattnet har gått åt. Hur många liter finns kvar? Svara med en decimal.', fraga: 'Gått åt:', svar: 37.41, visa: '37,41', form: 'tal', metodled: true, led: '0,43 · 87 = 37,41', enhet: 'liter', svarEnhet: 'liter' },
        { delBokstav: '', fraga: 'Kvar:', svar: 49.6, visa: '49,6', form: 'tal', decimaler: 1, metodled: true, led: '87 − 37,41 = 49,59 ≈ 49,6', enhet: 'liter', svarEnhet: 'liter' },
        { lov: 'proc-hela:rakna', fraga: 'Efter 21 % rabatt kostar en tv 4 385 kr. Vad var ordinarie pris? Svara i hela kronor.', svar: 5551, visa: '5 551', form: 'tal', decimaler: 0, metodled: true, led: '4 385/0,79 = 5 550,632… ≈ 5 551', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { lov: 'proc-andelen:rakna', delBokstav: 'c', deltext: 'I en klass finns 9 elever som cyklar, 13 som åker buss och 7 som går till skolan. Hur många procent av eleverna går till skolan? Svara i procent med en decimal.', fraga: 'Det hela:', svar: 29, visa: '29', form: 'tal', metodled: true, led: '9 + 13 + 7 = 29', enhet: 'elever', svarEnhet: 'elever' },
        { lov: 'proc-andelen:rakna', delBokstav: '', fraga: 'Andelen:', svar: 0.241, visa: '24,1 %', form: 'procent', decimaler: 1, metodled: true, led: '7/29 ≈ 0,241 = 24,1 %' } ] }
  ]
});
