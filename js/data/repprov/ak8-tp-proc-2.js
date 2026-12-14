/* ak8-tp-proc-2.js — TERMINSPROVET ÅK 8, Procent, bok 2 "Huvudräkningsmetoderna", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-2-a och ak8-tp-proc-2-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-2-huvudrakning.md (A) och -B.md (B), kontrollräknade, ordagrant:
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
  id: 'ak8-tp-proc-2-a', namn: 'Huvudräkningsmetoderna', titel: 'Plugg till slutprov åk 8 · Procent · 2 Huvudräkningsmetoderna',
  kortTitel: 'Huvudräkningsmetoderna · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 2 Huvudräkningsmetoderna, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-2-huvudrakning.md
  moment: [
    { namn: 'Andelen', lov: ['proc-andelen:rakna'] },
    { namn: 'Delen', lov: ['proc-delen:rakna'] },
    { namn: 'Det hela', lov: ['proc-hela:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv mellanleden.',
      delar: [
        { fraga: '42 av 75', fragaUttryck: '42/75', svar: 0.56, visa: '56 %', form: 'procent', metodled: true, led: '42/75 = 14/25 = 56/100 = 56 %', likhet: false },
        { fraga: '65 av 125', fragaUttryck: '65/125', svar: 0.52, visa: '52 %', form: 'procent', metodled: true, led: '65/125 = 13/25 = 52/100 = 52 %', likhet: false },
        { fraga: '48 av 75', fragaUttryck: '48/75', svar: 0.64, visa: '64 %', form: 'procent', metodled: true, led: '48/75 = 16/25 = 64/100 = 64 %', likhet: false },
        { fraga: '165 av 250', fragaUttryck: '165/250', svar: 0.66, visa: '66 %', form: 'procent', metodled: true, led: '165/250 = 33/50 = 66/100 = 66 %', likhet: false } ] },
    { nr: 2, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv mellanleden.',
      delar: [
        { fraga: '124 av 200', fragaUttryck: '124/200', svar: 0.62, visa: '62 %', form: 'procent', metodled: true, led: '124/200 = 62/100 = 62 %', likhet: false },
        { fraga: '427 av 700', fragaUttryck: '427/700', svar: 0.61, visa: '61 %', form: 'procent', metodled: true, led: '427/700 = 61/100 = 61 %', likhet: false },
        { fraga: '126 av 300', fragaUttryck: '126/300', svar: 0.42, visa: '42 %', form: 'procent', metodled: true, led: '126/300 = 42/100 = 42 %', likhet: false } ] },
    { nr: 3, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv mellanleden.',
      delar: [
        { fraga: '28 av 56', fragaUttryck: '28/56', svar: 0.5, visa: '50 %', form: 'procent', metodled: true, led: '28/56 = 1/2 = 0,5 = 50 %', likhet: false },
        { fraga: '17 av 68', fragaUttryck: '17/68', svar: 0.25, visa: '25 %', form: 'procent', metodled: true, led: '17/68 = 1/4 = 0,25 = 25 %', likhet: false },
        { fraga: '38 av 95', fragaUttryck: '38/95', svar: 0.4, visa: '40 %', form: 'procent', metodled: true, led: '38/95 = 2/5 = 0,4 = 40 %', likhet: false } ] },
    { nr: 4, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv mellanleden.',
      delar: [
        { fraga: '8 % av 200 kr', fragaUttryck: '8 % av 200', svar: 16, visa: '16', form: 'tal', metodled: true, led: '200/100 · 8 = 2 · 8 = 16', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '14 % av 200 kr', fragaUttryck: '14 % av 200', svar: 28, visa: '28', form: 'tal', metodled: true, led: '200/100 · 14 = 2 · 14 = 28', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '12 % av 200 kr', fragaUttryck: '12 % av 200', svar: 24, visa: '24', form: 'tal', metodled: true, led: '200/100 · 12 = 2 · 12 = 24', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '9 % av 350 kr', fragaUttryck: '9 % av 350', svar: 31.5, visa: '31,5', form: 'tal', metodled: true, led: '350/100 · 9 = 3,5 · 9 = 31,5', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv mellanleden.',
      delar: [
        { fraga: '30 % av 210 kr', fragaUttryck: '30 % av 210', svar: 63, visa: '63', form: 'tal', metodled: true, led: '210/10 · 3 = 21 · 3 = 63', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '60 % av 190 kr', fragaUttryck: '60 % av 190', svar: 114, visa: '114', form: 'tal', metodled: true, led: '190/10 · 6 = 19 · 6 = 114', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '40 % av 180 kr', fragaUttryck: '40 % av 180', svar: 72, visa: '72', form: 'tal', metodled: true, led: '180/10 · 4 = 18 · 4 = 72', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 6, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv mellanleden.',
      delar: [
        { fraga: '50 % av 400 kr', fragaUttryck: '50 % av 400', svar: 200, visa: '200', form: 'tal', metodled: true, led: '400/2 = 200', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '25 % av 152 kr', fragaUttryck: '25 % av 152', svar: 38, visa: '38', form: 'tal', metodled: true, led: '152/4 = 38', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '20 % av 200 kr', fragaUttryck: '20 % av 200', svar: 40, visa: '40', form: 'tal', metodled: true, led: '200/5 = 40', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '75 % av 640 kr', fragaUttryck: '75 % av 640', svar: 480, visa: '480', form: 'tal', metodled: true, led: '3/4 · 640 = 3 · 160 = 480', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 7, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv mellanleden.',
      delar: [
        { fraga: '3 % är 18 kr', svar: 600, visa: '600', form: 'tal', metodled: true, led: '18/3 · 100 = 6 · 100 = 600', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '15 % är 75 kr', svar: 500, visa: '500', form: 'tal', metodled: true, led: '75/15 · 100 = 5 · 100 = 500', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '9 % är 81 kr', svar: 900, visa: '900', form: 'tal', metodled: true, led: '81/9 · 100 = 9 · 100 = 900', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 8, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv mellanleden.',
      delar: [
        { fraga: '20 % är 8 kr', svar: 40, visa: '40', form: 'tal', metodled: true, led: '8/2 · 10 = 4 · 10 = 40', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '90 % är 198 kr', svar: 220, visa: '220', form: 'tal', metodled: true, led: '198/9 · 10 = 22 · 10 = 220', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '40 % är 56 kr', svar: 140, visa: '140', form: 'tal', metodled: true, led: '56/4 · 10 = 14 · 10 = 140', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 9, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv mellanleden.',
      delar: [
        { fraga: '50 % är 10 kr', svar: 20, visa: '20', form: 'tal', metodled: true, led: '10 · 2 = 20', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '25 % är 131 kr', svar: 524, visa: '524', form: 'tal', metodled: true, led: '131 · 4 = 524', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '75 % är 144 kr', svar: 192, visa: '192', form: 'tal', metodled: true, led: '144/3 · 4 = 48 · 4 = 192', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '80 % är 148 kr', svar: 185, visa: '185', form: 'tal', metodled: true, led: '148/4 · 5 = 37 · 5 = 185', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-2-b', namn: 'Huvudräkningsmetoderna', titel: 'Plugg till slutprov åk 8 · Procent · 2 Huvudräkningsmetoderna',
  kortTitel: 'Huvudräkningsmetoderna · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 2 Huvudräkningsmetoderna, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-2-huvudrakning-B.md
  moment: [
    { namn: 'Andelen', lov: ['proc-andelen:rakna'] },
    { namn: 'Delen', lov: ['proc-delen:rakna'] },
    { namn: 'Det hela', lov: ['proc-hela:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv mellanleden.',
      delar: [
        { fraga: '63 av 75', fragaUttryck: '63/75', svar: 0.84, visa: '84 %', form: 'procent', metodled: true, led: '63/75 = 21/25 = 84/100 = 84 %', likhet: false },
        { fraga: '20 av 125', fragaUttryck: '20/125', svar: 0.16, visa: '16 %', form: 'procent', metodled: true, led: '20/125 = 4/25 = 16/100 = 16 %', likhet: false },
        { fraga: '132 av 150', fragaUttryck: '132/150', svar: 0.88, visa: '88 %', form: 'procent', metodled: true, led: '132/150 = 22/25 = 88/100 = 88 %', likhet: false },
        { fraga: '145 av 250', fragaUttryck: '145/250', svar: 0.58, visa: '58 %', form: 'procent', metodled: true, led: '145/250 = 29/50 = 58/100 = 58 %', likhet: false } ] },
    { nr: 2, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv mellanleden.',
      delar: [
        { fraga: '126 av 200', fragaUttryck: '126/200', svar: 0.63, visa: '63 %', form: 'procent', metodled: true, led: '126/200 = 63/100 = 63 %', likhet: false },
        { fraga: '369 av 900', fragaUttryck: '369/900', svar: 0.41, visa: '41 %', form: 'procent', metodled: true, led: '369/900 = 41/100 = 41 %', likhet: false },
        { fraga: '153 av 300', fragaUttryck: '153/300', svar: 0.51, visa: '51 %', form: 'procent', metodled: true, led: '153/300 = 51/100 = 51 %', likhet: false } ] },
    { nr: 3, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Hur många procent är …? Skriv mellanleden.',
      delar: [
        { fraga: '26 av 52', fragaUttryck: '26/52', svar: 0.5, visa: '50 %', form: 'procent', metodled: true, led: '26/52 = 1/2 = 0,5 = 50 %', likhet: false },
        { fraga: '51 av 85', fragaUttryck: '51/85', svar: 0.6, visa: '60 %', form: 'procent', metodled: true, led: '51/85 = 3/5 = 0,6 = 60 %', likhet: false },
        { fraga: '24 av 48', fragaUttryck: '24/48', svar: 0.5, visa: '50 %', form: 'procent', metodled: true, led: '24/48 = 1/2 = 0,5 = 50 %', likhet: false } ] },
    { nr: 4, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv mellanleden.',
      delar: [
        { fraga: '4 % av 400 kr', fragaUttryck: '4 % av 400', svar: 16, visa: '16', form: 'tal', metodled: true, led: '400/100 · 4 = 4 · 4 = 16', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '6 % av 300 kr', fragaUttryck: '6 % av 300', svar: 18, visa: '18', form: 'tal', metodled: true, led: '300/100 · 6 = 3 · 6 = 18', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '13 % av 200 kr', fragaUttryck: '13 % av 200', svar: 26, visa: '26', form: 'tal', metodled: true, led: '200/100 · 13 = 2 · 13 = 26', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '7 % av 550 kr', fragaUttryck: '7 % av 550', svar: 38.5, visa: '38,5', form: 'tal', metodled: true, led: '550/100 · 7 = 5,5 · 7 = 38,5', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv mellanleden.',
      delar: [
        { fraga: '30 % av 40 kr', fragaUttryck: '30 % av 40', svar: 12, visa: '12', form: 'tal', metodled: true, led: '40/10 · 3 = 4 · 3 = 12', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '40 % av 500 kr', fragaUttryck: '40 % av 500', svar: 200, visa: '200', form: 'tal', metodled: true, led: '500/10 · 4 = 50 · 4 = 200', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '80 % av 200 kr', fragaUttryck: '80 % av 200', svar: 160, visa: '160', form: 'tal', metodled: true, led: '200/10 · 8 = 20 · 8 = 160', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 6, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Hur mycket är …? Skriv mellanleden.',
      delar: [
        { fraga: '50 % av 76 kr', fragaUttryck: '50 % av 76', svar: 38, visa: '38', form: 'tal', metodled: true, led: '76/2 = 38', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '25 % av 164 kr', fragaUttryck: '25 % av 164', svar: 41, visa: '41', form: 'tal', metodled: true, led: '164/4 = 41', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '20 % av 75 kr', fragaUttryck: '20 % av 75', svar: 15, visa: '15', form: 'tal', metodled: true, led: '75/5 = 15', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '75 % av 480 kr', fragaUttryck: '75 % av 480', svar: 360, visa: '360', form: 'tal', metodled: true, led: '3/4 · 480 = 3 · 120 = 360', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 7, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv mellanleden.',
      delar: [
        { fraga: '3 % är 30 kr', svar: 1000, visa: '1 000', form: 'tal', metodled: true, led: '30/3 · 100 = 10 · 100 = 1 000', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '16 % är 96 kr', svar: 600, visa: '600', form: 'tal', metodled: true, led: '96/16 · 100 = 6 · 100 = 600', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '17 % är 34 kr', svar: 200, visa: '200', form: 'tal', metodled: true, led: '34/17 · 100 = 2 · 100 = 200', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 8, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv mellanleden.',
      delar: [
        { fraga: '30 % är 57 kr', svar: 190, visa: '190', form: 'tal', metodled: true, led: '57/3 · 10 = 19 · 10 = 190', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '40 % är 100 kr', svar: 250, visa: '250', form: 'tal', metodled: true, led: '100/4 · 10 = 25 · 10 = 250', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '90 % är 135 kr', svar: 150, visa: '150', form: 'tal', metodled: true, led: '135/9 · 10 = 15 · 10 = 150', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 9, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Hur mycket är 100 %? Skriv mellanleden.',
      delar: [
        { fraga: '50 % är 49 kr', svar: 98, visa: '98', form: 'tal', metodled: true, led: '49 · 2 = 98', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '25 % är 56 kr', svar: 224, visa: '224', form: 'tal', metodled: true, led: '56 · 4 = 224', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '75 % är 102 kr', svar: 136, visa: '136', form: 'tal', metodled: true, led: '102/3 · 4 = 34 · 4 = 136', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: '40 % är 62 kr', svar: 155, visa: '155', form: 'tal', metodled: true, led: '62/2 · 5 = 31 · 5 = 155', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] }
  ]
});
