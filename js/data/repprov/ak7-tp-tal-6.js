/* ak7-tp-tal-6.js — TERMINSPROVET, Taluppfattning, bok 6 "Problemlösning", variant A och B (Joachim 2026-12-10, nattorder
   del 3). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-tal-6-a och ak7-tp-tal-6-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-taluppfattning-6-problemlosning.md (A) och -B.md (B), kontrollerade av Joachim,
   ordagrant: uppgifterna, facit och momenttabellen. Ombyggd med stegringen (Joachim 2026-12-16): grund först, sedan
   provnivå, svårare sist; innehållsfilerna kontrollräknade av ramverkschatten. Filen är genererad ur
   innehållsfilerna; ändra innehållsfilen och generera om, ändra inte här för hand.
   Momenten är innehållsfilens tabell. Samma löv kan stå i flera moment; varje uppgift har därför sitt moment
   (avsnittet i innehållsfilen) och loggar på sitt löv. Rättningen följer facits märkning: mellanled: true →
   mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med intervallet,
   "n decimaler, avrundningsregeln" → decimaler, annars slutsvaret (likvärdiga svar godtas). led: facits kedja. */
Repprov.registrera({
  id: 'ak7-tp-tal-6-a', namn: 'Problemlösning', titel: 'Plugg till slutprov · Taluppfattning · 6 Problemlösning',
  kortTitel: 'Problemlösning · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 6 Problemlösning, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-6-problemlosning.md
  moment: [
    { namn: 'Positionssystem', lov: ['position:enhet'] },
    { namn: 'Addition och subtraktion', lov: ['add-problem:problem', 'sub-problem:problem'] },
    { namn: 'Multiplikation och division', lov: ['mult-problem:problem', 'div-rakna:pow10', 'mult-rakna:stora', 'mult-rakna:sma', 'div-rakna:sma'] },
    { namn: 'Negativa tal och prioriteringsregeln', lov: ['neg-rakna:addsub', 'prio-prioritering:rakna'] },
    { namn: 'Avrundning och överslag', lov: ['avr-avrundning:begrepp', 'avr-overslag:rakna', 'div-problem:problem'] },
    { namn: 'Flera steg', lov: ['div-problem:problem', 'mult-problem:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'position:enhet', moment: 'Positionssystem', rubrik: 'Ida springer 100 meter på 13,48 sekunder. Moa är 6 hundradelar snabbare. Vilken tid får Moa? Svara i sekunder.',
      delar: [
        { fraga: '', svar: 13.42, likhet: false } ] },
    { nr: 2, lov: 'add-problem:problem', moment: 'Addition och subtraktion', rubrik: 'Du köper en tröja för 249 kr och en mössa för 85 kr. Hur mycket betalar du?',
      delar: [
        { fraga: '', svar: 334, likhet: false } ] },
    { nr: 3, lov: 'sub-problem:problem', moment: 'Addition och subtraktion', rubrik: 'Du köper tre varor för 34,90 kr, 18,50 kr och 26,75 kr. Du betalar med 100 kr. Hur mycket får du tillbaka?',
      delar: [
        { fraga: '', svar: 19.85, likhet: false } ] },
    { nr: 4, lov: 'div-rakna:pow10', moment: 'Multiplikation och division', rubrik: 'Ett paket med 100 servetter kostar 39 kr. Vad kostar en servett?',
      delar: [
        { fraga: '', svar: 0.39, likhet: false } ] },
    { nr: 5, lov: 'mult-problem:problem', moment: 'Multiplikation och division', rubrik: 'En biljett kostar 85 kr. 24 elever ska åka. Hur mycket kostar biljetterna?',
      delar: [
        { fraga: '', svar: 2040, likhet: false } ] },
    { nr: 6, lov: 'mult-rakna:stora', moment: 'Multiplikation och division', rubrik: 'En fabrik tillverkar 2 600 flaskor i timmen. Hur många flaskor tillverkar den på 300 timmar?',
      delar: [
        { fraga: '', svar: 780000, likhet: false } ] },
    { nr: 7, lov: 'mult-rakna:sma', moment: 'Multiplikation och division', rubrik: 'Ost kostar 180 kr per kg. Vad kostar 0,35 kg ost?',
      delar: [
        { fraga: '', svar: 63, likhet: false } ] },
    { nr: 8, lov: 'div-rakna:sma', moment: 'Multiplikation och division', rubrik: 'Hur många glas på 0,25 liter kan man fylla med 4,5 liter saft?',
      delar: [
        { fraga: '', svar: 18, likhet: false } ] },
    { nr: 9, lov: 'neg-rakna:addsub', moment: 'Negativa tal och prioriteringsregeln', rubrik: 'Temperaturen är −4 °C på morgonen och 7 °C på eftermiddagen. Hur många grader har temperaturen stigit?',
      delar: [
        { fraga: '', svar: 11, likhet: false } ] },
    { nr: 10, lov: 'prio-prioritering:rakna', moment: 'Negativa tal och prioriteringsregeln', rubrik: 'Lisa köper tre glassar för 18 kr styck och en dricka för 15 kr. Hon betalar med 100 kr. Hur mycket får hon tillbaka?',
      delar: [
        { fraga: '', svar: 31, likhet: false } ] },
    { nr: 11, lov: 'avr-overslag:rakna', moment: 'Avrundning och överslag', rubrik: 'Ungefär hur mycket kostar 19 biljetter som kostar 48 kr styck? Gör en överslagsräkning.',
      delar: [
        { fraga: '19 · 48', intervall: [850, 1000], overslag: true, led: '20 · 50 = 1000', tecken: '≈' } ] },
    { nr: 12, lov: 'div-problem:problem', moment: 'Avrundning och överslag', rubrik: '125 elever ska åka buss. Varje buss har plats för 48 elever. Hur många bussar behövs?',
      delar: [
        { fraga: '', svar: 3, likhet: false } ] },
    { nr: 13, lov: 'avr-avrundning:begrepp', moment: 'Avrundning och överslag', rubrik: 'En bil körde 43 mil och drog 30 liter bensin. Hur många liter drog den per mil? Avrunda till två decimaler.',
      delar: [
        { fraga: '', svar: 0.7, decimaler: 2, likhet: false } ] },
    { nr: 14, lov: 'mult-problem:problem', moment: 'Flera steg', rubrik: 'Ett äpple kostar 5 kr och en banan kostar 4 kr. Vad kostar 3 äpplen och 2 bananer?',
      delar: [
        { fraga: '', svar: 23, likhet: false } ] },
    { nr: 15, lov: 'mult-problem:problem', moment: 'Flera steg', rubrik: 'En skola köper 16 lådor med 25 pennor i varje och 12 paket med 50 suddgummin i varje. Hur många saker köper skolan sammanlagt?',
      delar: [
        { fraga: '', svar: 1000, likhet: false } ] },
    { nr: 16, lov: 'div-problem:problem', moment: 'Flera steg', rubrik: 'En klass med 28 elever har samlat in 3 640 kr. Hälften av pengarna går till en resa. Resten delas lika mellan eleverna. Hur mycket får varje elev?',
      delar: [
        { fraga: '', svar: 65, likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-tal-6-b', namn: 'Problemlösning', titel: 'Plugg till slutprov · Taluppfattning · 6 Problemlösning · variant B',
  kortTitel: 'Problemlösning · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 6 Problemlösning, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-6-problemlosning-B.md
  moment: [
    { namn: 'Positionssystem', lov: ['position:enhet'] },
    { namn: 'Addition och subtraktion', lov: ['add-problem:problem', 'sub-problem:problem'] },
    { namn: 'Multiplikation och division', lov: ['mult-problem:problem', 'div-rakna:pow10', 'mult-rakna:stora', 'mult-rakna:sma', 'div-rakna:sma'] },
    { namn: 'Negativa tal och prioriteringsregeln', lov: ['neg-rakna:addsub', 'prio-prioritering:rakna'] },
    { namn: 'Avrundning och överslag', lov: ['avr-avrundning:begrepp', 'avr-overslag:rakna', 'div-problem:problem'] },
    { namn: 'Flera steg', lov: ['div-problem:problem', 'mult-problem:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'position:enhet', moment: 'Positionssystem', rubrik: 'Leo springer 100 meter på 14,26 sekunder. Ali är 8 hundradelar snabbare. Vilken tid får Ali? Svara i sekunder.',
      delar: [
        { fraga: '', svar: 14.18, likhet: false } ] },
    { nr: 2, lov: 'add-problem:problem', moment: 'Addition och subtraktion', rubrik: 'Du köper en jacka för 348 kr och en halsduk för 75 kr. Hur mycket betalar du?',
      delar: [
        { fraga: '', svar: 423, likhet: false } ] },
    { nr: 3, lov: 'sub-problem:problem', moment: 'Addition och subtraktion', rubrik: 'Du köper tre varor för 42,90 kr, 27,50 kr och 16,85 kr. Du betalar med 100 kr. Hur mycket får du tillbaka?',
      delar: [
        { fraga: '', svar: 12.75, likhet: false } ] },
    { nr: 4, lov: 'div-rakna:pow10', moment: 'Multiplikation och division', rubrik: 'Ett paket med 100 påsar kostar 47 kr. Vad kostar en påse?',
      delar: [
        { fraga: '', svar: 0.47, likhet: false } ] },
    { nr: 5, lov: 'mult-problem:problem', moment: 'Multiplikation och division', rubrik: 'En biljett kostar 65 kr. 28 elever ska åka. Hur mycket kostar biljetterna?',
      delar: [
        { fraga: '', svar: 1820, likhet: false } ] },
    { nr: 6, lov: 'mult-rakna:stora', moment: 'Multiplikation och division', rubrik: 'En fabrik tillverkar 3 200 burkar i timmen. Hur många burkar tillverkar den på 400 timmar?',
      delar: [
        { fraga: '', svar: 1280000, likhet: false } ] },
    { nr: 7, lov: 'mult-rakna:sma', moment: 'Multiplikation och division', rubrik: 'Skinka kostar 160 kr per kg. Vad kostar 0,45 kg skinka?',
      delar: [
        { fraga: '', svar: 72, likhet: false } ] },
    { nr: 8, lov: 'div-rakna:sma', moment: 'Multiplikation och division', rubrik: 'Hur många muggar på 0,3 liter kan man fylla med 5,4 liter te?',
      delar: [
        { fraga: '', svar: 18, likhet: false } ] },
    { nr: 9, lov: 'neg-rakna:addsub', moment: 'Negativa tal och prioriteringsregeln', rubrik: 'Temperaturen är −9 °C på natten och 4 °C mitt på dagen. Hur många grader har temperaturen stigit?',
      delar: [
        { fraga: '', svar: 13, likhet: false } ] },
    { nr: 10, lov: 'prio-prioritering:rakna', moment: 'Negativa tal och prioriteringsregeln', rubrik: 'Ali köper fyra korvar för 16 kr styck och en dricka för 12 kr. Han betalar med 100 kr. Hur mycket får han tillbaka?',
      delar: [
        { fraga: '', svar: 24, likhet: false } ] },
    { nr: 11, lov: 'avr-overslag:rakna', moment: 'Avrundning och överslag', rubrik: 'Ungefär hur mycket kostar 21 biljetter som kostar 52 kr styck? Gör en överslagsräkning.',
      delar: [
        { fraga: '21 · 52', intervall: [950, 1150], overslag: true, led: '20 · 50 = 1000', tecken: '≈' } ] },
    { nr: 12, lov: 'div-problem:problem', moment: 'Avrundning och överslag', rubrik: '214 elever ska åka buss. Varje buss har plats för 52 elever. Hur många bussar behövs?',
      delar: [
        { fraga: '', svar: 5, likhet: false } ] },
    { nr: 13, lov: 'avr-avrundning:begrepp', moment: 'Avrundning och överslag', rubrik: 'En bil körde 38 mil och drog 27 liter bensin. Hur många liter drog den per mil? Avrunda till två decimaler.',
      delar: [
        { fraga: '', svar: 0.71, decimaler: 2, likhet: false } ] },
    { nr: 14, lov: 'mult-problem:problem', moment: 'Flera steg', rubrik: 'En penna kostar 7 kr och ett sudd kostar 3 kr. Vad kostar 4 pennor och 2 sudd?',
      delar: [
        { fraga: '', svar: 34, likhet: false } ] },
    { nr: 15, lov: 'mult-problem:problem', moment: 'Flera steg', rubrik: 'En skola köper 18 lådor med 20 pennor i varje och 14 paket med 40 suddgummin i varje. Hur många saker köper skolan sammanlagt?',
      delar: [
        { fraga: '', svar: 920, likhet: false } ] },
    { nr: 16, lov: 'div-problem:problem', moment: 'Flera steg', rubrik: 'En klass med 25 elever har samlat in 4 250 kr. Hälften av pengarna går till en resa. Resten delas lika mellan eleverna. Hur mycket får varje elev?',
      delar: [
        { fraga: '', svar: 85, likhet: false } ] }
  ]
});
