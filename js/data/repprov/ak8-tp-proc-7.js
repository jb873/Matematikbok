/* ak8-tp-proc-7.js — TERMINSPROVET ÅK 8, Procent, bok 7 "Ränta", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-7-a och ak8-tp-proc-7-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-7-ranta.md (A) och -B.md (B), kontrollräknade, ordagrant:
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
  id: 'ak8-tp-proc-7-a', namn: 'Ränta', titel: 'Plugg till slutprov åk 8 · Procent · 7 Ränta',
  kortTitel: 'Ränta · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 7 Ränta, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%', '≈'], potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-7-ranta.md
  moment: [
    { namn: 'Ränta', lov: ['proc-ranta:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.',
      delar: [
        { fraga: 'Du sätter in 4 000 kr på ett konto. Räntesatsen är 2 %. Hur mycket ränta får du efter ett år?', svar: 80, visa: '80', form: 'tal', metodled: true, led: '0,02 · 4 000 = 80', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du sätter in 12 500 kr på ett konto. Räntesatsen är 1,5 %. Hur mycket ränta får du efter ett år?', svar: 187.5, visa: '187,5', form: 'tal', metodled: true, led: '0,015 · 12 500 = 187,5', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du sätter in 7 850 kr på ett konto. Räntesatsen är 3,2 %. Hur mycket ränta får du efter ett år?', svar: 251.2, visa: '251,2', form: 'tal', metodled: true, led: '0,032 · 7 850 = 251,2', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du lånar 25 000 kr. Räntesatsen är 6,5 %. Hur mycket ränta betalar du för ett år?', svar: 1625, visa: '1 625', form: 'tal', metodled: true, led: '0,065 · 25 000 = 1 625', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 2, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Du sätter in 8 000 kr. Räntesatsen är 3 %. Hur mycket ränta får du efter 4 månader?', fraga: 'Ränta för ett år:', svar: 240, visa: '240', form: 'tal', metodled: true, led: '0,03 · 8 000 = 240', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ränta för 4 månader:', svar: 80, visa: '80', form: 'tal', metodled: true, led: '240 · 4/12 = 80', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'Du sätter in 12 000 kr. Räntesatsen är 2,5 %. Hur mycket ränta får du efter 9 månader?', fraga: 'Ränta för ett år:', svar: 300, visa: '300', form: 'tal', metodled: true, led: '0,025 · 12 000 = 300', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ränta för 9 månader:', svar: 225, visa: '225', form: 'tal', metodled: true, led: '300 · 9/12 = 225', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Du sätter in 10 000 kr. Räntesatsen är 4 %. Hur mycket ränta får du efter 73 dagar? Ett år har 365 dagar.', fraga: 'Ränta för ett år:', svar: 400, visa: '400', form: 'tal', metodled: true, led: '0,04 · 10 000 = 400', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ränta för 73 dagar:', svar: 80, visa: '80', form: 'tal', metodled: true, led: '400 · 73/365 = 80', enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 3, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Du sätter in 6 500 kr. Räntesatsen är 2,4 %. Hur mycket finns på kontot efter ett år?', fraga: 'Räntan:', svar: 156, visa: '156', form: 'tal', metodled: true, led: '0,024 · 6 500 = 156', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'På kontot:', svar: 6656, visa: '6 656', form: 'tal', metodled: true, led: '6 500 + 156 = 6 656', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'Du sätter in 15 200 kr. Räntesatsen är 1,25 %. Hur mycket finns på kontot efter ett år?', fraga: 'Räntan:', svar: 190, visa: '190', form: 'tal', metodled: true, led: '0,0125 · 15 200 = 190', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'På kontot:', svar: 15390, visa: '15 390', form: 'tal', metodled: true, led: '15 200 + 190 = 15 390', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Du lånar 30 000 kr. Efter ett år amorterar du 5 000 kr. Räntesatsen är 5 % på det du har kvar att betala. Hur mycket ränta betalar du det andra året?', fraga: 'Kvar att betala:', svar: 25000, visa: '25 000', form: 'tal', metodled: true, led: '30 000 − 5 000 = 25 000', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Räntan:', svar: 1250, visa: '1 250', form: 'tal', metodled: true, led: '0,05 · 25 000 = 1 250', enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 4, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.',
      delar: [
        { fraga: 'Du har 8 000 kr på ett konto och får 180 kr i ränta efter ett år. Vilken är räntesatsen?', svar: 0.0225, visa: '2,25 %', form: 'procent', metodled: true, led: '180/8 000 = 0,0225 = 2,25 %', likhet: false },
        { fraga: 'Räntesatsen är 3 %. Efter ett år har du fått 270 kr i ränta. Hur mycket satte du in?', svar: 9000, visa: '9 000', form: 'tal', metodled: true, led: '270/0,03 = 9 000', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du har 4 800 kr på ett konto och får 115 kr i ränta efter ett år. Vilken är räntesatsen? Svara i procent med en decimal.', svar: 0.024, visa: '2,4 %', form: 'procent', decimaler: 1, metodled: true, led: '115/4 800 ≈ 0,024 = 2,4 %', likhet: false } ] },
    { nr: 5, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Använd förändringsfaktorn. Skriv uträkningen.',
      delar: [
        { fraga: 'Du sätter in 10 000 kr. Räntesatsen är 3 %. Hur mycket finns på kontot efter 2 år?', svar: 10609, visa: '10 609', form: 'tal', metodled: true, led: '10 000 · 1,03 · 1,03 = 10 609', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du sätter in 5 000 kr. Räntesatsen är 4 %. Hur mycket finns på kontot efter 5 år? Svara i hela kronor.', svar: 6083, visa: '6 083', form: 'tal', decimaler: 0, metodled: true, led: '5 000 · 1,04⁵ = 6 083,264… ≈ 6 083', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-7-b', namn: 'Ränta', titel: 'Plugg till slutprov åk 8 · Procent · 7 Ränta',
  kortTitel: 'Ränta · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 7 Ränta, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%', '≈'], potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-7-ranta-B.md
  moment: [
    { namn: 'Ränta', lov: ['proc-ranta:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.',
      delar: [
        { fraga: 'Du sätter in 6 000 kr på ett konto. Räntesatsen är 3 %. Hur mycket ränta får du efter ett år?', svar: 180, visa: '180', form: 'tal', metodled: true, led: '0,03 · 6 000 = 180', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du sätter in 14 500 kr på ett konto. Räntesatsen är 2,5 %. Hur mycket ränta får du efter ett år?', svar: 362.5, visa: '362,5', form: 'tal', metodled: true, led: '0,025 · 14 500 = 362,5', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du sätter in 9 250 kr på ett konto. Räntesatsen är 1,8 %. Hur mycket ränta får du efter ett år?', svar: 166.5, visa: '166,5', form: 'tal', metodled: true, led: '0,018 · 9 250 = 166,5', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du lånar 35 000 kr. Räntesatsen är 7,5 %. Hur mycket ränta betalar du för ett år?', svar: 2625, visa: '2 625', form: 'tal', metodled: true, led: '0,075 · 35 000 = 2 625', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 2, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Du sätter in 9 000 kr. Räntesatsen är 2 %. Hur mycket ränta får du efter 8 månader?', fraga: 'Ränta för ett år:', svar: 180, visa: '180', form: 'tal', metodled: true, led: '0,02 · 9 000 = 180', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ränta för 8 månader:', svar: 120, visa: '120', form: 'tal', metodled: true, led: '180 · 8/12 = 120', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'Du sätter in 16 000 kr. Räntesatsen är 1,5 %. Hur mycket ränta får du efter 3 månader?', fraga: 'Ränta för ett år:', svar: 240, visa: '240', form: 'tal', metodled: true, led: '0,015 · 16 000 = 240', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ränta för 3 månader:', svar: 60, visa: '60', form: 'tal', metodled: true, led: '240 · 3/12 = 60', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Du sätter in 20 000 kr. Räntesatsen är 3 %. Hur mycket ränta får du efter 146 dagar? Ett år har 365 dagar.', fraga: 'Ränta för ett år:', svar: 600, visa: '600', form: 'tal', metodled: true, led: '0,03 · 20 000 = 600', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ränta för 146 dagar:', svar: 240, visa: '240', form: 'tal', metodled: true, led: '600 · 146/365 = 240', enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 3, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Du sätter in 7 500 kr. Räntesatsen är 2,8 %. Hur mycket finns på kontot efter ett år?', fraga: 'Räntan:', svar: 210, visa: '210', form: 'tal', metodled: true, led: '0,028 · 7 500 = 210', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'På kontot:', svar: 7710, visa: '7 710', form: 'tal', metodled: true, led: '7 500 + 210 = 7 710', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'Du sätter in 18 400 kr. Räntesatsen är 1,75 %. Hur mycket finns på kontot efter ett år?', fraga: 'Räntan:', svar: 322, visa: '322', form: 'tal', metodled: true, led: '0,0175 · 18 400 = 322', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'På kontot:', svar: 18722, visa: '18 722', form: 'tal', metodled: true, led: '18 400 + 322 = 18 722', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Du lånar 40 000 kr. Efter ett år amorterar du 8 000 kr. Räntesatsen är 6 % på det du har kvar att betala. Hur mycket ränta betalar du det andra året?', fraga: 'Kvar att betala:', svar: 32000, visa: '32 000', form: 'tal', metodled: true, led: '40 000 − 8 000 = 32 000', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Räntan:', svar: 1920, visa: '1 920', form: 'tal', metodled: true, led: '0,06 · 32 000 = 1 920', enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 4, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Skriv uträkningen.',
      delar: [
        { fraga: 'Du har 6 000 kr på ett konto och får 165 kr i ränta efter ett år. Vilken är räntesatsen?', svar: 0.0275, visa: '2,75 %', form: 'procent', metodled: true, led: '165/6 000 = 0,0275 = 2,75 %', likhet: false },
        { fraga: 'Räntesatsen är 4 %. Efter ett år har du fått 340 kr i ränta. Hur mycket satte du in?', svar: 8500, visa: '8 500', form: 'tal', metodled: true, led: '340/0,04 = 8 500', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du har 5 600 kr på ett konto och får 129 kr i ränta efter ett år. Vilken är räntesatsen? Svara i procent med en decimal.', svar: 0.023, visa: '2,3 %', form: 'procent', decimaler: 1, metodled: true, led: '129/5 600 ≈ 0,023 = 2,3 %', likhet: false } ] },
    { nr: 5, lov: 'proc-ranta:rakna', moment: 'Ränta', rubrik: 'Lös uppgiften. Använd förändringsfaktorn. Skriv uträkningen.',
      delar: [
        { fraga: 'Du sätter in 20 000 kr. Räntesatsen är 2 %. Hur mycket finns på kontot efter 2 år?', svar: 20808, visa: '20 808', form: 'tal', metodled: true, led: '20 000 · 1,02 · 1,02 = 20 808', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Du sätter in 8 000 kr. Räntesatsen är 3 %. Hur mycket finns på kontot efter 4 år? Svara i hela kronor.', svar: 9004, visa: '9 004', form: 'tal', decimaler: 0, metodled: true, led: '8 000 · 1,03⁴ = 9 004,070… ≈ 9 004', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] }
  ]
});
