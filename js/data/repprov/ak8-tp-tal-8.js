/* ak8-tp-tal-8.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 8 "Problemlösning", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-8-a och ak8-tp-tal-8-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-8-problemlosning.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-8-a', namn: 'Problemlösning', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 8 Problemlösning · variant A',
  kortTitel: 'Problemlösning · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 8 Problemlösning, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-8-problemlosning.md
  moment: [
    { namn: 'Addition och subtraktion', lov: ['sub-problem:problem'] },
    { namn: 'Multiplikation och division', lov: ['mult-problem:problem'] },
    { namn: 'Negativa tal', lov: ['neg-rakna:addsub'] },
    { namn: 'Prioriteringsregeln', lov: ['prio-prioritering:rakna'] },
    { namn: 'Avrundning och överslag', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Potenser och kvadratrötter', lov: ['pot-begrepp:evaluera'] },
    { namn: 'Tiopotenser och grundpotensform', lov: ['gp-rakna:multdiv'] },
    { namn: 'Flera steg', lov: ['div-problem:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'sub-problem:problem', moment: 'Addition och subtraktion', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Du köper en bok för 149 kr och en penna för 24 kr. Hur mycket betalar du?', svar: 173, form: 'tal', likhet: false },
        { fraga: 'Du köper tre varor för 42,50 kr, 17,90 kr och 36,75 kr. Du betalar med 200 kr. Hur mycket får du tillbaka?', svar: 102.85, form: 'tal', likhet: false },
        { fraga: 'Ett tåg avgår 13.48 och kommer fram 16.12. Hur många minuter tar resan?', svar: 144, form: 'tal', likhet: false } ] },
    { nr: 2, lov: 'mult-problem:problem', moment: 'Multiplikation och division', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'En biljett kostar 45 kr. Vad kostar 6 biljetter?', svar: 270, form: 'tal', likhet: false },
        { fraga: 'Ost kostar 160 kr per kg. Vad kostar 0,45 kg ost?', svar: 72, form: 'tal', likhet: false },
        { fraga: 'Hur många flaskor på 0,33 liter kan man fylla med 9,9 liter saft?', svar: 30, form: 'tal', likhet: false },
        { fraga: 'Ett paket med 1 000 ark kostar 85 kr. Vad kostar 40 ark?', svar: 3.4, form: 'tal', likhet: false } ] },
    { nr: 3, lov: 'neg-rakna:addsub', moment: 'Negativa tal', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Temperaturen är −5 °C. Den stiger 8 grader. Vilken temperatur blir det? Svara i °C.', svar: 3, form: 'tal', likhet: false },
        { fraga: 'Temperaturen var 6 °C på dagen och −9 °C på natten. Hur många grader sjönk temperaturen?', svar: 15, form: 'tal', likhet: false },
        { fraga: 'Under fyra nätter var temperaturen −3 °C, −7 °C, −2 °C och −8 °C. Vilken var medeltemperaturen? Svara i °C.', svar: -5, form: 'tal', likhet: false } ] },
    { nr: 4, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Lisa köper 4 bullar för 12 kr styck och en dricka för 18 kr. Hur mycket betalar hon?', svar: 66, form: 'tal', likhet: false },
        { fraga: 'Ali köper 3 glassar för 22 kr styck och 2 läsk för 15 kr styck. Han betalar med 200 kr. Hur mycket får han tillbaka?', svar: 104, form: 'tal', likhet: false },
        { fraga: 'En klass på 26 elever betalar 35 kr var för en utflykt. Bussen kostar 650 kr. Resten går till inträde, som kostar lika mycket för alla. Vad kostar ett inträde?', svar: 10, form: 'tal', likhet: false } ] },
    { nr: 5, lov: 'avr-avrundning:begrepp', moment: 'Avrundning och överslag', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Tre vänner delar 100 kr lika. Hur mycket får var och en? Avrunda till hela kronor.', svar: 33, form: 'tal', decimaler: 0, likhet: false },
        { fraga: 'En bil körde 37 mil och drog 26 liter bensin. Hur många liter drog den per mil? Avrunda till två decimaler.', svar: 0.7, form: 'tal', decimaler: 2, likhet: false },
        { fraga: 'Ungefär hur mycket kostar 21 böcker som kostar 395 kr styck? Gör en överslagsräkning.   21 · 395', intervall: [7500, 8400], form: 'tal', overslag: true, led: '20 · 400 = 8000', tecken: '≈' } ] },
    { nr: 6, lov: 'pot-begrepp:evaluera', moment: 'Potenser och kvadratrötter', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'En kvadrat har sidan 9 cm. Hur stor är arean? Svara i cm².', svar: 81, form: 'tal', likhet: false },
        { fraga: 'En kvadratisk gräsmatta har arean 144 m². Hur lång är sidan? Svara i m.', svar: 12, form: 'tal', likhet: false },
        { fraga: 'Antalet bakterier fördubblas varje timme. Från början finns 1 bakterie. Hur många finns det efter 10 timmar?', svar: 1024, ocksa: ['2¹⁰'], form: 'tal', likhet: false },
        { fraga: 'Ett papper är 0,1 mm tjockt. Det viks på mitten 7 gånger. Hur tjock blir bunten? Svara i mm.', svar: 12.8, form: 'tal', likhet: false } ] },
    { nr: 7, lov: 'gp-rakna:multdiv', moment: 'Tiopotenser och grundpotensform', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Sveriges befolkning är ungefär 10 600 000. Skriv talet i grundpotensform.', svar: '1,06 · 10⁷', form: 'grundpotensform', likhet: false },
        { fraga: 'Ljuset färdas 3 · 10⁵ km på en sekund. Hur långt färdas det på 2 · 10³ sekunder? Svara i grundpotensform.', svar: '6 · 10⁸', form: 'grundpotensform', likhet: false },
        { fraga: 'Ett hårstrå är 0,00008 m tjockt. Skriv tjockleken i meter i grundpotensform.', svar: '8 · 10⁻⁵', form: 'grundpotensform', likhet: false },
        { fraga: 'Jorden har ungefär 8 · 10⁹ invånare. Landytan är ungefär 1,5 · 10⁸ km². Hur många invånare är det per km²? Avrunda till heltal.', svar: 53, form: 'tal', decimaler: 0, likhet: false } ] },
    { nr: 8, lov: 'div-problem:problem', moment: 'Flera steg', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'En skola köper 12 lådor med 24 pennor i varje. 50 pennor delas ut. Hur många pennor är kvar?', svar: 238, form: 'tal', likhet: false },
        { fraga: 'En klass med 25 elever samlar in 4 500 kr. En tredjedel går till en resa. Resten delas lika mellan eleverna. Hur mycket får varje elev?', svar: 120, form: 'tal', likhet: false },
        { fraga: 'Ett mobilabonnemang kostar 149 kr per månad och 0,49 kr per sms. Under ett år skickar Ali 400 sms. Hur mycket betalar han för hela året?', svar: 1984, form: 'tal', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-8-b', namn: 'Problemlösning', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 8 Problemlösning · variant B',
  kortTitel: 'Problemlösning · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 8 Problemlösning, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-8-problemlosning-B.md
  moment: [
    { namn: 'Addition och subtraktion', lov: ['sub-problem:problem'] },
    { namn: 'Multiplikation och division', lov: ['mult-problem:problem'] },
    { namn: 'Negativa tal', lov: ['neg-rakna:addsub'] },
    { namn: 'Prioriteringsregeln', lov: ['prio-prioritering:rakna'] },
    { namn: 'Avrundning och överslag', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Potenser och kvadratrötter', lov: ['pot-begrepp:evaluera'] },
    { namn: 'Tiopotenser och grundpotensform', lov: ['gp-rakna:multdiv'] },
    { namn: 'Flera steg', lov: ['div-problem:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'sub-problem:problem', moment: 'Addition och subtraktion', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Du köper en tröja för 238 kr och en mössa för 59 kr. Hur mycket betalar du?', svar: 297, form: 'tal', likhet: false },
        { fraga: 'Du köper tre varor för 28,90 kr, 45,50 kr och 19,75 kr. Du betalar med 200 kr. Hur mycket får du tillbaka?', svar: 105.85, form: 'tal', likhet: false },
        { fraga: 'En buss avgår 10.37 och kommer fram 13.05. Hur många minuter tar resan?', svar: 148, form: 'tal', likhet: false } ] },
    { nr: 2, lov: 'mult-problem:problem', moment: 'Multiplikation och division', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'En biljett kostar 55 kr. Vad kostar 7 biljetter?', svar: 385, form: 'tal', likhet: false },
        { fraga: 'Skinka kostar 240 kr per kg. Vad kostar 0,35 kg skinka?', svar: 84, form: 'tal', likhet: false },
        { fraga: 'Hur många glas på 0,15 liter kan man fylla med 4,5 liter juice?', svar: 30, form: 'tal', likhet: false },
        { fraga: 'Ett paket med 1 000 pappersmuggar kostar 95 kr. Vad kostar 60 muggar?', svar: 5.7, form: 'tal', likhet: false } ] },
    { nr: 3, lov: 'neg-rakna:addsub', moment: 'Negativa tal', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Temperaturen är −6 °C. Den stiger 9 grader. Vilken temperatur blir det? Svara i °C.', svar: 3, form: 'tal', likhet: false },
        { fraga: 'Temperaturen var 4 °C på dagen och −11 °C på natten. Hur många grader sjönk temperaturen?', svar: 15, form: 'tal', likhet: false },
        { fraga: 'Under fyra nätter var temperaturen −5 °C, −1 °C, −9 °C och −4 °C. Vilken var medeltemperaturen? Svara i °C.', svar: -4.75, form: 'tal', likhet: false } ] },
    { nr: 4, lov: 'prio-prioritering:rakna', moment: 'Prioriteringsregeln', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Sam köper 5 bullar för 14 kr styck och en dricka för 16 kr. Hur mycket betalar han?', svar: 86, form: 'tal', likhet: false },
        { fraga: 'Mira köper 4 glassar för 18 kr styck och 3 läsk för 12 kr styck. Hon betalar med 200 kr. Hur mycket får hon tillbaka?', svar: 92, form: 'tal', likhet: false },
        { fraga: 'En klass på 24 elever betalar 40 kr var för en utflykt. Bussen kostar 720 kr. Resten går till inträde, som kostar lika mycket för alla. Vad kostar ett inträde?', svar: 10, form: 'tal', likhet: false } ] },
    { nr: 5, lov: 'avr-avrundning:begrepp', moment: 'Avrundning och överslag', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Sex vänner delar 250 kr lika. Hur mycket får var och en? Avrunda till hela kronor.', svar: 42, form: 'tal', decimaler: 0, likhet: false },
        { fraga: 'En bil körde 43 mil och drog 31 liter bensin. Hur många liter drog den per mil? Avrunda till två decimaler.', svar: 0.72, form: 'tal', decimaler: 2, likhet: false },
        { fraga: 'Ungefär hur mycket kostar 19 lampor som kostar 305 kr styck? Gör en överslagsräkning.   19 · 305', intervall: [5500, 6200], form: 'tal', overslag: true, led: '20 · 300 = 6000', tecken: '≈' } ] },
    { nr: 6, lov: 'pot-begrepp:evaluera', moment: 'Potenser och kvadratrötter', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'En kvadrat har sidan 11 cm. Hur stor är arean? Svara i cm².', svar: 121, form: 'tal', likhet: false },
        { fraga: 'En kvadratisk altan har arean 169 m². Hur lång är sidan? Svara i m.', svar: 13, form: 'tal', likhet: false },
        { fraga: 'Antalet celler fördubblas varje dygn. Från början finns 1 cell. Hur många finns det efter 9 dygn?', svar: 512, ocksa: ['2⁹'], form: 'tal', likhet: false },
        { fraga: 'Ett papper är 0,1 mm tjockt. Det viks på mitten 6 gånger. Hur tjock blir bunten? Svara i mm.', svar: 6.4, form: 'tal', likhet: false } ] },
    { nr: 7, lov: 'gp-rakna:multdiv', moment: 'Tiopotenser och grundpotensform', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'Norges befolkning är ungefär 5 600 000. Skriv talet i grundpotensform.', svar: '5,6 · 10⁶', form: 'grundpotensform', likhet: false },
        { fraga: 'En satellit färdas 8 · 10³ m på en sekund. Hur långt färdas den på 4 · 10⁴ sekunder? Svara i grundpotensform.', svar: '3,2 · 10⁸', form: 'grundpotensform', likhet: false },
        { fraga: 'Ett sandkorn väger 0,00006 kg. Skriv vikten i kg i grundpotensform.', svar: '6 · 10⁻⁵', form: 'grundpotensform', likhet: false },
        { fraga: 'Ett land har ungefär 6 · 10⁷ invånare. Landytan är ungefär 4,5 · 10⁵ km². Hur många invånare är det per km²? Avrunda till heltal.', svar: 133, form: 'tal', decimaler: 0, likhet: false } ] },
    { nr: 8, lov: 'div-problem:problem', moment: 'Flera steg', rubrik: 'Lös uppgiften.',
      delar: [
        { fraga: 'En skola köper 15 lådor med 32 kritor i varje. 80 kritor delas ut. Hur många kritor är kvar?', svar: 400, form: 'tal', likhet: false },
        { fraga: 'En klass med 24 elever samlar in 3 600 kr. En fjärdedel går till en resa. Resten delas lika mellan eleverna. Hur mycket får varje elev?', svar: 112.5, form: 'tal', likhet: false },
        { fraga: 'Ett abonnemang kostar 179 kr per månad och 0,39 kr per sms. Under ett år skickar Moa 500 sms. Hur mycket betalar hon för hela året?', svar: 2343, form: 'tal', likhet: false } ] }
  ]
});
