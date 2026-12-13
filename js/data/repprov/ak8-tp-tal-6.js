/* ak8-tp-tal-6.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 6 "Potenser", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-6-a och ak8-tp-tal-6-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-6-potenser.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-6-a', namn: 'Potenser', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 6 Potenser · variant A',
  kortTitel: 'Potenser · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 6 Potenser, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-6-potenser.md
  moment: [
    { namn: 'Potenser', lov: ['pot-begrepp:skriva', 'pot-begrepp:evaluera', 'prio-potenser'] },
    { namn: 'Potenslagarna', lov: ['pot-multdiv:rakna', 'pot-multdiv:losut'] },
    { namn: 'Primtalsfaktorer med potenser', lov: ['primtal:kommunikation'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'pot-begrepp:skriva', moment: 'Potenser', rubrik: 'Skriv som en potens.',
      delar: [
        { fraga: '6 · 6 · 6', svar: '6³', form: 'potens' },
        { fraga: '0,4 · 0,4 · 0,4 · 0,4', svar: '0,4⁴', form: 'potens' },
        { fraga: 'nio upphöjt till fem', svar: '9⁵', form: 'potens', likhet: false },
        { fraga: '(−2) · (−2) · (−2)', svar: '(−2)³', form: 'potens' } ] },
    { nr: 2, lov: 'pot-begrepp:evaluera', moment: 'Potenser', rubrik: 'Beräkna.',
      delar: [
        { fraga: '9²', svar: 81, form: 'tal' },
        { fraga: '2⁶', svar: 64, form: 'tal' },
        { fraga: '0,3³', svar: 0.027, form: 'tal' },
        { fraga: '−3⁴', svar: -81, form: 'tal' } ] },
    { nr: 3, lov: 'prio-potenser', moment: 'Potenser', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '2³ + 6', svar: 14, form: 'tal', metodled: true, led: '8 + 6 = 14' },
        { fraga: '4 · 3³', svar: 108, form: 'tal', metodled: true, led: '4 · 27 = 108' },
        { fraga: '5² − 2⁴', svar: 9, form: 'tal', metodled: true, led: '25 − 16 = 9' },
        { fraga: '(6 − 2)³ − 3 · 2⁴', svar: 16, form: 'tal', metodled: true, led: '4³ − 3 · 16 = 64 − 48 = 16' } ] },
    { nr: 4, lov: 'pot-multdiv:rakna', moment: 'Potenslagarna', rubrik: 'Skriv som en potens.',
      delar: [
        { fraga: '5³ · 5⁴', svar: '5⁷', form: 'potens' },
        { fraga: '2⁶ · 2⁹', svar: '2¹⁵', form: 'potens' },
        { fraga: '8 · 8⁵', svar: '8⁶', form: 'potens' },
        { fraga: '3² · 3⁴ · 3', svar: '3⁷', form: 'potens' } ] },
    { nr: 5, lov: 'pot-multdiv:rakna', moment: 'Potenslagarna', rubrik: 'Skriv som en potens.',
      delar: [
        { fraga: '4⁹ / 4³', svar: '4⁶', form: 'potens' },
        { fraga: '7¹¹ / 7⁵', svar: '7⁶', form: 'potens' },
        { fraga: '9⁵ / 9⁵', svar: '9⁰', ocksa: ['1'], form: 'potens' },
        { fraga: '2³ · 2⁸ / 2⁶', svar: '2⁵', form: 'potens' } ] },
    { nr: 6, lov: 'pot-multdiv:losut', moment: 'Potenslagarna', rubrik: 'Vilket tal är x?',
      delar: [
        { fraga: 'x² = 64,   x =', svar: 8, ocksa: ['−8'], form: 'tal', likhet: false },
        { fraga: '3ˣ = 81,   x =', svar: 4, form: 'tal', likhet: false },
        { fraga: '10ˣ = 100 000,   x =', svar: 5, form: 'tal', likhet: false },
        { fraga: '2ˣ = 4³,   x =', svar: 6, form: 'tal', likhet: false } ] },
    { nr: 7, lov: 'primtal:kommunikation', moment: 'Primtalsfaktorer med potenser', rubrik: 'Skriv talet som en produkt av primtal. Använd potenser där det går.',
      delar: [
        { fraga: '12', svar: '2² · 3', form: 'primtalsfaktorer i potensform' },
        { fraga: '108', svar: '2² · 3³', form: 'primtalsfaktorer i potensform' },
        { fraga: '90', svar: '2 · 3² · 5', form: 'primtalsfaktorer i potensform' },
        { fraga: '540', svar: '2² · 3³ · 5', form: 'primtalsfaktorer i potensform' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-6-b', namn: 'Potenser', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 6 Potenser · variant B',
  kortTitel: 'Potenser · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 6 Potenser, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-6-potenser-B.md
  moment: [
    { namn: 'Potenser', lov: ['pot-begrepp:skriva', 'pot-begrepp:evaluera', 'prio-potenser'] },
    { namn: 'Potenslagarna', lov: ['pot-multdiv:rakna', 'pot-multdiv:losut'] },
    { namn: 'Primtalsfaktorer med potenser', lov: ['primtal:kommunikation'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'pot-begrepp:skriva', moment: 'Potenser', rubrik: 'Skriv som en potens.',
      delar: [
        { fraga: '7 · 7 · 7 · 7', svar: '7⁴', form: 'potens' },
        { fraga: '0,6 · 0,6 · 0,6', svar: '0,6³', form: 'potens' },
        { fraga: 'åtta upphöjt till sex', svar: '8⁶', form: 'potens', likhet: false },
        { fraga: '(−5) · (−5) · (−5) · (−5)', svar: '(−5)⁴', form: 'potens' } ] },
    { nr: 2, lov: 'pot-begrepp:evaluera', moment: 'Potenser', rubrik: 'Beräkna.',
      delar: [
        { fraga: '8²', svar: 64, form: 'tal' },
        { fraga: '3⁴', svar: 81, form: 'tal' },
        { fraga: '0,2⁴', svar: 0.0016, form: 'tal' },
        { fraga: '−2⁶', svar: -64, form: 'tal' } ] },
    { nr: 3, lov: 'prio-potenser', moment: 'Potenser', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '3² + 7', svar: 16, form: 'tal', metodled: true, led: '9 + 7 = 16' },
        { fraga: '5 · 2³', svar: 40, form: 'tal', metodled: true, led: '5 · 8 = 40' },
        { fraga: '6² − 3³', svar: 9, form: 'tal', metodled: true, led: '36 − 27 = 9' },
        { fraga: '(9 − 4)² − 2 · 3²', svar: 7, form: 'tal', metodled: true, led: '5² − 2 · 9 = 25 − 18 = 7' } ] },
    { nr: 4, lov: 'pot-multdiv:rakna', moment: 'Potenslagarna', rubrik: 'Skriv som en potens.',
      delar: [
        { fraga: '4² · 4⁵', svar: '4⁷', form: 'potens' },
        { fraga: '3⁷ · 3⁸', svar: '3¹⁵', form: 'potens' },
        { fraga: '6 · 6⁴', svar: '6⁵', form: 'potens' },
        { fraga: '2³ · 2⁵ · 2', svar: '2⁹', form: 'potens' } ] },
    { nr: 5, lov: 'pot-multdiv:rakna', moment: 'Potenslagarna', rubrik: 'Skriv som en potens.',
      delar: [
        { fraga: '5⁸ / 5²', svar: '5⁶', form: 'potens' },
        { fraga: '6¹² / 6⁷', svar: '6⁵', form: 'potens' },
        { fraga: '8⁴ / 8⁴', svar: '8⁰', ocksa: ['1'], form: 'potens' },
        { fraga: '3⁵ · 3⁶ / 3⁴', svar: '3⁷', form: 'potens' } ] },
    { nr: 6, lov: 'pot-multdiv:losut', moment: 'Potenslagarna', rubrik: 'Vilket tal är x?',
      delar: [
        { fraga: 'x² = 49,   x =', svar: 7, ocksa: ['−7'], form: 'tal', likhet: false },
        { fraga: '2ˣ = 32,   x =', svar: 5, form: 'tal', likhet: false },
        { fraga: '10ˣ = 1 000 000,   x =', svar: 6, form: 'tal', likhet: false },
        { fraga: '3ˣ = 9²,   x =', svar: 4, form: 'tal', likhet: false } ] },
    { nr: 7, lov: 'primtal:kommunikation', moment: 'Primtalsfaktorer med potenser', rubrik: 'Skriv talet som en produkt av primtal. Använd potenser där det går.',
      delar: [
        { fraga: '18', svar: '2 · 3²', form: 'primtalsfaktorer i potensform' },
        { fraga: '200', svar: '2³ · 5²', form: 'primtalsfaktorer i potensform' },
        { fraga: '84', svar: '2² · 3 · 7', form: 'primtalsfaktorer i potensform' },
        { fraga: '720', svar: '2⁴ · 3² · 5', form: 'primtalsfaktorer i potensform' } ] }
  ]
});
