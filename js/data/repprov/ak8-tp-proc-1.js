/* ak8-tp-proc-1.js — TERMINSPROVET ÅK 8, Procent, bok 1 "Grunder", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-1-a och ak8-tp-proc-1-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-1-grunder.md (A) och -B.md (B), kontrollräknade, ordagrant:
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
  id: 'ak8-tp-proc-1-a', namn: 'Grunder', titel: 'Plugg till slutprov åk 8 · Procent · 1 Grunder',
  kortTitel: 'Grunder · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 1 Grunder, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%', '≈'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-1-grunder.md
  moment: [
    { namn: 'Till procentform', lov: ['proc-tillprocent:rakna'] },
    { namn: 'Från procentform', lov: ['proc-franprocent:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv talet i procentform.',
      delar: [
        { fraga: '0,49', svar: 0.49, visa: '49 %', form: 'procent', led: '0,49 = 49/100 = 49 %' },
        { fraga: '0,07', svar: 0.07, visa: '7 %', form: 'procent', led: '0,07 = 7/100 = 7 %' },
        { fraga: '1,35', svar: 1.35, visa: '135 %', form: 'procent', led: '1,35 = 135/100 = 135 %' },
        { fraga: '0,275', svar: 0.275, visa: '27,5 %', form: 'procent', led: '0,275 = 27,5 %' } ] },
    { nr: 2, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform.',
      delar: [
        { fraga: '1/4', svar: 0.25, visa: '25 %', form: 'procent', led: '1/4 = 25/100 = 25 %' },
        { fraga: '3/10', svar: 0.3, visa: '30 %', form: 'procent', led: '3/10 = 30/100 = 30 %' },
        { fraga: '2/5', svar: 0.4, visa: '40 %', form: 'procent', led: '2/5 = 40/100 = 40 %' },
        { fraga: '2/3 (svara i hela procent)', svar: 0.67, visa: '67 %', form: 'procent', decimaler: 0, led: '2/3 ≈ 0,67 = 67 %', likhet: false } ] },
    { nr: 3, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform. Skriv mellanleden.',
      delar: [
        { fraga: '6/75', svar: 0.08, visa: '8 %', form: 'procent', metodled: true, led: '6/75 = 2/25 = 8/100 = 8 %' },
        { fraga: '70/125', svar: 0.56, visa: '56 %', form: 'procent', metodled: true, led: '70/125 = 14/25 = 56/100 = 56 %' },
        { fraga: '24/150', svar: 0.16, visa: '16 %', form: 'procent', metodled: true, led: '24/150 = 4/25 = 16/100 = 16 %' },
        { fraga: '115/250', svar: 0.46, visa: '46 %', form: 'procent', metodled: true, led: '115/250 = 23/50 = 46/100 = 46 %' } ] },
    { nr: 4, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform. Skriv mellanleden.',
      delar: [
        { fraga: '86/200', svar: 0.43, visa: '43 %', form: 'procent', metodled: true, led: '86/200 = 43/100 = 43 %' },
        { fraga: '549/900', svar: 0.61, visa: '61 %', form: 'procent', metodled: true, led: '549/900 = 61/100 = 61 %' },
        { fraga: '84/400', svar: 0.21, visa: '21 %', form: 'procent', metodled: true, led: '84/400 = 21/100 = 21 %' } ] },
    { nr: 5, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform. Skriv mellanleden.',
      delar: [
        { fraga: '30/60', svar: 0.5, visa: '50 %', form: 'procent', metodled: true, led: '30/60 = 1/2 = 0,5 = 50 %' },
        { fraga: '72/90', svar: 0.8, visa: '80 %', form: 'procent', metodled: true, led: '72/90 = 4/5 = 0,8 = 80 %' },
        { fraga: '20/80', svar: 0.25, visa: '25 %', form: 'procent', metodled: true, led: '20/80 = 1/4 = 0,25 = 25 %' } ] },
    { nr: 6, lov: 'proc-franprocent:rakna', moment: 'Från procentform', rubrik: 'Skriv procenten i den form som står. Skriv mellanleden.',
      delar: [
        { fraga: '22 % i decimalform', fragaUttryck: '22 %', svar: 0.22, visa: '0,22', form: 'decimalform', mellanledValfritt: true, led: '22 % = 0,22', likhet: false },
        { fraga: '62 % i bråkform i enklaste form', fragaUttryck: '62 %', svar: 0.62, visa: '31/50', form: 'enklaste form', brak: true, metodled: true, led: '62 % = 62/100 = 31/50', likhet: false },
        { fraga: '92 % i bråkform i enklaste form', fragaUttryck: '92 %', svar: 0.92, visa: '23/25', form: 'enklaste form', brak: true, metodled: true, led: '92 % = 92/100 = 23/25', likhet: false },
        { fraga: '12,5 % i bråkform i enklaste form', fragaUttryck: '12,5 %', svar: 0.125, visa: '1/8', form: 'enklaste form', brak: true, metodled: true, led: '12,5 % = 0,125 = 1/8', likhet: false } ] },
    { nr: 7, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Lös uppgiften. Skriv mellanleden.',
      delar: [
        { fraga: 'Av eleverna i en klass har 38 % en katt. Hur många procent har ingen katt?', svar: 0.62, visa: '62 %', form: 'procent', metodled: true, led: '100 % − 38 % = 62 %', likhet: false },
        { fraga: 'På en skolgård är 26 % av eleverna i åk 7 och 41 % i åk 8. Resten går i åk 9. Hur många procent går i åk 9?', svar: 0.33, visa: '33 %', form: 'procent', metodled: true, led: '100 % − 26 % − 41 % = 33 %', likhet: false },
        { fraga: 'Av en tårta äter Ali 1/4 och Ella 0,3. Hur många procent av tårtan är kvar?', svar: 0.45, visa: '45 %', form: 'procent', metodled: true, led: '100 % − 25 % − 30 % = 45 %', likhet: false } ] },
    { nr: 8, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Markera talen.',
      delar: [
        { fraga: 'Markera alla tal som är större än 50 %.', markera: ['3/5', '0,48', '52 %', '9/20', '0,7'], ratt: ['3/5', '52 %', '0,7'], likhet: false },
        { fraga: 'Markera alla tal som är lika med 40 %.', markera: ['2/5', '0,04', '4/10', '40/1000', '0,40'], ratt: ['2/5', '4/10', '0,40'], likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-1-b', namn: 'Grunder', titel: 'Plugg till slutprov åk 8 · Procent · 1 Grunder',
  kortTitel: 'Grunder · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 1 Grunder, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%', '≈'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-1-grunder-B.md
  moment: [
    { namn: 'Till procentform', lov: ['proc-tillprocent:rakna'] },
    { namn: 'Från procentform', lov: ['proc-franprocent:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv talet i procentform.',
      delar: [
        { fraga: '0,93', svar: 0.93, visa: '93 %', form: 'procent', led: '0,93 = 93/100 = 93 %' },
        { fraga: '0,03', svar: 0.03, visa: '3 %', form: 'procent', led: '0,03 = 3/100 = 3 %' },
        { fraga: '1,08', svar: 1.08, visa: '108 %', form: 'procent', led: '1,08 = 108/100 = 108 %' },
        { fraga: '0,625', svar: 0.625, visa: '62,5 %', form: 'procent', led: '0,625 = 62,5 %' } ] },
    { nr: 2, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform.',
      delar: [
        { fraga: '3/4', svar: 0.75, visa: '75 %', form: 'procent', led: '3/4 = 75/100 = 75 %' },
        { fraga: '7/10', svar: 0.7, visa: '70 %', form: 'procent', led: '7/10 = 70/100 = 70 %' },
        { fraga: '4/5', svar: 0.8, visa: '80 %', form: 'procent', led: '4/5 = 80/100 = 80 %' },
        { fraga: '1/3 (svara i hela procent)', svar: 0.33, visa: '33 %', form: 'procent', decimaler: 0, led: '1/3 ≈ 0,33 = 33 %', likhet: false } ] },
    { nr: 3, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform. Skriv mellanleden.',
      delar: [
        { fraga: '66/75', svar: 0.88, visa: '88 %', form: 'procent', metodled: true, led: '66/75 = 22/25 = 88/100 = 88 %' },
        { fraga: '9/150', svar: 0.06, visa: '6 %', form: 'procent', metodled: true, led: '9/150 = 3/50 = 6/100 = 6 %' },
        { fraga: '42/150', svar: 0.28, visa: '28 %', form: 'procent', metodled: true, led: '42/150 = 7/25 = 28/100 = 28 %' },
        { fraga: '105/250', svar: 0.42, visa: '42 %', form: 'procent', metodled: true, led: '105/250 = 21/50 = 42/100 = 42 %' } ] },
    { nr: 4, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform. Skriv mellanleden.',
      delar: [
        { fraga: '82/200', svar: 0.41, visa: '41 %', form: 'procent', metodled: true, led: '82/200 = 41/100 = 41 %' },
        { fraga: '204/400', svar: 0.51, visa: '51 %', form: 'procent', metodled: true, led: '204/400 = 51/100 = 51 %' },
        { fraga: '159/300', svar: 0.53, visa: '53 %', form: 'procent', metodled: true, led: '159/300 = 53/100 = 53 %' } ] },
    { nr: 5, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Skriv bråket i procentform. Skriv mellanleden.',
      delar: [
        { fraga: '22/44', svar: 0.5, visa: '50 %', form: 'procent', metodled: true, led: '22/44 = 1/2 = 0,5 = 50 %' },
        { fraga: '18/90', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '18/90 = 1/5 = 0,2 = 20 %' },
        { fraga: '68/85', svar: 0.8, visa: '80 %', form: 'procent', metodled: true, led: '68/85 = 4/5 = 0,8 = 80 %' } ] },
    { nr: 6, lov: 'proc-franprocent:rakna', moment: 'Från procentform', rubrik: 'Skriv procenten i den form som står. Skriv mellanleden.',
      delar: [
        { fraga: '56 % i decimalform', fragaUttryck: '56 %', svar: 0.56, visa: '0,56', form: 'decimalform', mellanledValfritt: true, led: '56 % = 0,56', likhet: false },
        { fraga: '14 % i bråkform i enklaste form', fragaUttryck: '14 %', svar: 0.14, visa: '7/50', form: 'enklaste form', brak: true, metodled: true, led: '14 % = 14/100 = 7/50', likhet: false },
        { fraga: '48 % i bråkform i enklaste form', fragaUttryck: '48 %', svar: 0.48, visa: '12/25', form: 'enklaste form', brak: true, metodled: true, led: '48 % = 48/100 = 12/25', likhet: false },
        { fraga: '37,5 % i bråkform i enklaste form', fragaUttryck: '37,5 %', svar: 0.375, visa: '3/8', form: 'enklaste form', brak: true, metodled: true, led: '37,5 % = 0,375 = 3/8', likhet: false } ] },
    { nr: 7, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Lös uppgiften. Skriv mellanleden.',
      delar: [
        { fraga: 'Av eleverna i en klass har 43 % en hund. Hur många procent har ingen hund?', svar: 0.57, visa: '57 %', form: 'procent', metodled: true, led: '100 % − 43 % = 57 %', likhet: false },
        { fraga: 'Av pengarna i en klasskassa går 37 % till en resa och 22 % till ett disco. Resten sparas. Hur många procent sparas?', svar: 0.41, visa: '41 %', form: 'procent', metodled: true, led: '100 % − 37 % − 22 % = 41 %', likhet: false },
        { fraga: 'Av en pizza äter Omar 1/5 och Maja 0,35. Hur många procent av pizzan är kvar?', svar: 0.45, visa: '45 %', form: 'procent', metodled: true, led: '100 % − 20 % − 35 % = 45 %', likhet: false } ] },
    { nr: 8, lov: 'proc-tillprocent:rakna', moment: 'Till procentform', rubrik: 'Markera talen.',
      delar: [
        { fraga: 'Markera alla tal som är större än 50 %.', markera: ['4/5', '0,46', '55 %', '11/25', '0,6'], ratt: ['4/5', '55 %', '0,6'], likhet: false },
        { fraga: 'Markera alla tal som är lika med 75 %.', markera: ['3/4', '0,075', '75/100', '7,5/10', '0,57'], ratt: ['3/4', '75/100', '7,5/10'], likhet: false } ] }
  ]
});
