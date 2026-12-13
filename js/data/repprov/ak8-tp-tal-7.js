/* ak8-tp-tal-7.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 7 "Tiopotenser och kvadratrötter", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-7-a och ak8-tp-tal-7-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-7-tiopotenser-kvadratrotter.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-7-a', namn: 'Tiopotenser och kvadratrötter', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 7 Tiopotenser och kvadratrötter',
  kortTitel: 'Tiopotenser och kvadratrötter · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 7 Tiopotenser och kvadratrötter, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-7-tiopotenser-kvadratrotter.md
  moment: [
    { namn: 'Tiopotenser och prefix', lov: ['tio-rakna:skriva', 'tio-rakna:rakna', 'tio-rakna:prefix'] },
    { namn: 'Grundpotensform', lov: ['gp-rakna:skriva', 'gp-rakna:multdiv', 'gp-rakna:addsub'] },
    { namn: 'Kvadratrötter', lov: ['rot-berakna:rakna', 'rot-uppskatta:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'tio-rakna:skriva', moment: 'Tiopotenser och prefix', rubrik: 'Skriv talet.',
      delar: [
        { fraga: '10⁷ som vanligt tal', svar: 10000000, form: 'tal', likhet: false },
        { fraga: '10⁻² som vanligt tal', svar: 0.01, form: 'tal', likhet: false },
        { fraga: '0,001 som tiopotens', svar: '10⁻³', form: 'potens', likhet: false },
        { fraga: 'en tiotusendel som tiopotens', svar: '10⁻⁴', form: 'potens', likhet: false } ] },
    { nr: 2, lov: 'tio-rakna:rakna', moment: 'Tiopotenser och prefix', rubrik: 'Skriv som en tiopotens.',
      delar: [
        { fraga: '10³ · 10⁵', svar: '10⁸', form: 'potens' },
        { fraga: '10⁹ / 10⁴', svar: '10⁵', form: 'potens' },
        { fraga: '10⁶ · 10⁻²', svar: '10⁴', form: 'potens' },
        { fraga: '10² · 10⁻⁵ / 10⁻⁶', svar: '10³', form: 'potens' } ] },
    { nr: 3, lov: 'gp-rakna:skriva', moment: 'Grundpotensform', rubrik: 'Skriv i grundpotensform.',
      delar: [
        { fraga: '60 000', svar: '6 · 10⁴', form: 'grundpotensform' },
        { fraga: '4 300 000', svar: '4,3 · 10⁶', form: 'grundpotensform' },
        { fraga: '0,0052', svar: '5,2 · 10⁻³', form: 'grundpotensform' },
        { fraga: '38 · 10⁵', svar: '3,8 · 10⁶', form: 'grundpotensform' } ] },
    { nr: 4, lov: 'gp-rakna:skriva', moment: 'Grundpotensform', rubrik: 'Skriv som ett vanligt tal.',
      delar: [
        { fraga: '2 · 10³', svar: 2000, form: 'tal' },
        { fraga: '7,05 · 10⁵', svar: 705000, form: 'tal' },
        { fraga: '3,6 · 10⁻²', svar: 0.036, form: 'tal' },
        { fraga: '9,1 · 10⁻⁴', svar: 0.00091, form: 'tal' } ] },
    { nr: 5, lov: 'gp-rakna:multdiv', moment: 'Grundpotensform', rubrik: 'Beräkna. Skriv mellanleden. Svara i grundpotensform.',
      delar: [
        { fraga: '3 · 10⁴ · 2 · 10⁵', svar: '6 · 10⁹', form: 'grundpotensform', metodled: true, led: '3 · 2 · 10⁴ · 10⁵ = 6 · 10⁹' },
        { fraga: '6 · 10⁷ · 4 · 10³', svar: '2,4 · 10¹¹', form: 'grundpotensform', metodled: true, led: '24 · 10¹⁰ = 2,4 · 10¹¹' },
        { fraga: '8,4 · 10⁹ / (2 · 10³)', svar: '4,2 · 10⁶', form: 'grundpotensform', metodled: true, led: '(8,4 / 2) · (10⁹ / 10³) = 4,2 · 10⁶' },
        { fraga: '5 · 10⁻³ · 3 · 10⁻⁴', svar: '1,5 · 10⁻⁶', form: 'grundpotensform', metodled: true, led: '15 · 10⁻⁷ = 1,5 · 10⁻⁶' } ] },
    { nr: 6, lov: 'gp-rakna:addsub', moment: 'Grundpotensform', rubrik: 'Beräkna. Skriv mellanleden. Svara med ett vanligt tal.',
      delar: [
        { fraga: '5 · 10³ + 2 · 10²', svar: 5200, form: 'tal', metodled: true, led: '5000 + 200 = 5200' },
        { fraga: '4 · 10⁵ − 3 · 10⁴', svar: 370000, form: 'tal', metodled: true, led: '400 000 − 30 000 = 370 000' },
        { fraga: '6,2 · 10⁻² + 5 · 10⁻³', svar: 0.067, form: 'tal', metodled: true, led: '0,062 + 0,005 = 0,067' } ] },
    { nr: 7, lov: 'tio-rakna:prefix', moment: 'Tiopotenser och prefix', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '3 km = ☐ m', luckor: [3000] },
        { fraga: '5 mg = ☐ g', luckor: [0.005] },
        { fraga: '2 MW = 2 · 10☐ W', luckor: [6] },
        { fraga: '45 nm = 4,5 · 10☐ m', luckor: [-8] } ] },
    { nr: 8, lov: 'rot-berakna:rakna', moment: 'Kvadratrötter', rubrik: 'Beräkna. Skriv mellanleden i d.',
      delar: [
        { fraga: '√49', svar: 7, form: 'tal' },
        { fraga: '√0,36', svar: 0.6, form: 'tal' },
        { fraga: '√8 100', svar: 90, form: 'tal' },
        { fraga: '√(5² + 12²)', svar: 13, form: 'tal', metodled: true, led: '√(25 + 144) = √169 = 13' } ] },
    { nr: 9, lov: 'rot-uppskatta:rakna', moment: 'Kvadratrötter', rubrik: 'Mellan vilka heltal ligger kvadratroten?',
      delar: [
        { fraga: '√20 ligger mellan ☐ och ☐', luckor: [4, 5] },
        { fraga: '√70 ligger mellan ☐ och ☐', luckor: [8, 9] },
        { fraga: '√150 ligger mellan ☐ och ☐', luckor: [12, 13] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-7-b', namn: 'Tiopotenser och kvadratrötter', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 7 Tiopotenser och kvadratrötter',
  kortTitel: 'Tiopotenser och kvadratrötter · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 7 Tiopotenser och kvadratrötter, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-7-tiopotenser-kvadratrotter-B.md
  moment: [
    { namn: 'Tiopotenser och prefix', lov: ['tio-rakna:skriva', 'tio-rakna:rakna', 'tio-rakna:prefix'] },
    { namn: 'Grundpotensform', lov: ['gp-rakna:skriva', 'gp-rakna:multdiv', 'gp-rakna:addsub'] },
    { namn: 'Kvadratrötter', lov: ['rot-berakna:rakna', 'rot-uppskatta:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'tio-rakna:skriva', moment: 'Tiopotenser och prefix', rubrik: 'Skriv talet.',
      delar: [
        { fraga: '10⁵ som vanligt tal', svar: 100000, form: 'tal', likhet: false },
        { fraga: '10⁻⁴ som vanligt tal', svar: 0.0001, form: 'tal', likhet: false },
        { fraga: '0,01 som tiopotens', svar: '10⁻²', form: 'potens', likhet: false },
        { fraga: 'en hundratusendel som tiopotens', svar: '10⁻⁵', form: 'potens', likhet: false } ] },
    { nr: 2, lov: 'tio-rakna:rakna', moment: 'Tiopotenser och prefix', rubrik: 'Skriv som en tiopotens.',
      delar: [
        { fraga: '10² · 10⁶', svar: '10⁸', form: 'potens' },
        { fraga: '10⁸ / 10³', svar: '10⁵', form: 'potens' },
        { fraga: '10⁷ · 10⁻⁴', svar: '10³', form: 'potens' },
        { fraga: '10³ · 10⁻⁶ / 10⁻⁷', svar: '10⁴', form: 'potens' } ] },
    { nr: 3, lov: 'gp-rakna:skriva', moment: 'Grundpotensform', rubrik: 'Skriv i grundpotensform.',
      delar: [
        { fraga: '90 000', svar: '9 · 10⁴', form: 'grundpotensform' },
        { fraga: '7 100 000', svar: '7,1 · 10⁶', form: 'grundpotensform' },
        { fraga: '0,0036', svar: '3,6 · 10⁻³', form: 'grundpotensform' },
        { fraga: '0,29 · 10⁴', svar: '2,9 · 10³', form: 'grundpotensform' } ] },
    { nr: 4, lov: 'gp-rakna:skriva', moment: 'Grundpotensform', rubrik: 'Skriv som ett vanligt tal.',
      delar: [
        { fraga: '8 · 10³', svar: 8000, form: 'tal' },
        { fraga: '6,08 · 10⁵', svar: 608000, form: 'tal' },
        { fraga: '2,7 · 10⁻²', svar: 0.027, form: 'tal' },
        { fraga: '5,3 · 10⁻⁴', svar: 0.00053, form: 'tal' } ] },
    { nr: 5, lov: 'gp-rakna:multdiv', moment: 'Grundpotensform', rubrik: 'Beräkna. Skriv mellanleden. Svara i grundpotensform.',
      delar: [
        { fraga: '4 · 10³ · 2 · 10⁶', svar: '8 · 10⁹', form: 'grundpotensform', metodled: true, led: '4 · 2 · 10³ · 10⁶ = 8 · 10⁹' },
        { fraga: '5 · 10⁸ · 6 · 10²', svar: '3 · 10¹¹', form: 'grundpotensform', metodled: true, led: '30 · 10¹⁰ = 3 · 10¹¹' },
        { fraga: '9,6 · 10⁸ / (3 · 10²)', svar: '3,2 · 10⁶', form: 'grundpotensform', metodled: true, led: '(9,6 / 3) · (10⁸ / 10²) = 3,2 · 10⁶' },
        { fraga: '4 · 10⁻² · 5 · 10⁻⁵', svar: '2 · 10⁻⁶', form: 'grundpotensform', metodled: true, led: '20 · 10⁻⁷ = 2 · 10⁻⁶' } ] },
    { nr: 6, lov: 'gp-rakna:addsub', moment: 'Grundpotensform', rubrik: 'Beräkna. Skriv mellanleden. Svara med ett vanligt tal.',
      delar: [
        { fraga: '3 · 10³ + 4 · 10²', svar: 3400, form: 'tal', metodled: true, led: '3000 + 400 = 3400' },
        { fraga: '7 · 10⁵ − 2 · 10⁴', svar: 680000, form: 'tal', metodled: true, led: '700 000 − 20 000 = 680 000' },
        { fraga: '4,5 · 10⁻² + 8 · 10⁻³', svar: 0.053, form: 'tal', metodled: true, led: '0,045 + 0,008 = 0,053' } ] },
    { nr: 7, lov: 'tio-rakna:prefix', moment: 'Tiopotenser och prefix', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '4 kg = ☐ g', luckor: [4000] },
        { fraga: '7 ml = ☐ l', luckor: [0.007] },
        { fraga: '3 GW = 3 · 10☐ W', luckor: [9] },
        { fraga: '25 µm = 2,5 · 10☐ m', luckor: [-5] } ] },
    { nr: 8, lov: 'rot-berakna:rakna', moment: 'Kvadratrötter', rubrik: 'Beräkna. Skriv mellanleden i d.',
      delar: [
        { fraga: '√25', svar: 5, form: 'tal' },
        { fraga: '√0,49', svar: 0.7, form: 'tal' },
        { fraga: '√6 400', svar: 80, form: 'tal' },
        { fraga: '√(6² + 8²)', svar: 10, form: 'tal', metodled: true, led: '√(36 + 64) = √100 = 10' } ] },
    { nr: 9, lov: 'rot-uppskatta:rakna', moment: 'Kvadratrötter', rubrik: 'Mellan vilka heltal ligger kvadratroten?',
      delar: [
        { fraga: '√30 ligger mellan ☐ och ☐', luckor: [5, 6] },
        { fraga: '√85 ligger mellan ☐ och ☐', luckor: [9, 10] },
        { fraga: '√130 ligger mellan ☐ och ☐', luckor: [11, 12] } ] }
  ]
});
