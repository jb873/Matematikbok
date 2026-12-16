/* ak7-tp-tal-5.js — TERMINSPROVET, Taluppfattning, bok 5 "Avrundning och överslagsräkning", variant A och B (Joachim 2026-12-10, nattorder
   del 3). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-tal-5-a och ak7-tp-tal-5-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-taluppfattning-5-avrundning.md (A) och -B.md (B), kontrollerade av Joachim,
   ordagrant: uppgifterna, facit och momenttabellen. Ombyggd med stegringen (Joachim 2026-12-16): grund först, sedan
   provnivå, svårare sist; innehållsfilerna kontrollräknade av ramverkschatten. Filen är genererad ur
   innehållsfilerna; ändra innehållsfilen och generera om, ändra inte här för hand.
   Momenten är innehållsfilens tabell. Samma löv kan stå i flera moment; varje uppgift har därför sitt moment
   (avsnittet i innehållsfilen) och loggar på sitt löv. Rättningen följer facits märkning: mellanled: true →
   mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med intervallet,
   "n decimaler, avrundningsregeln" → decimaler, annars slutsvaret (likvärdiga svar godtas). led: facits kedja. */
Repprov.registrera({
  id: 'ak7-tp-tal-5-a', namn: 'Avrundning och överslagsräkning', titel: 'Plugg till slutprov · Taluppfattning · 5 Avrundning och överslagsräkning',
  kortTitel: 'Avrundning och överslagsräkning · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 5 Avrundning och överslagsräkning, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-5-avrundning.md
  moment: [
    { namn: 'Avrunda hela tal', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Avrunda decimaltal', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Minsta och största tal', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Hitta felet', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Överslagsräkning', lov: ['avr-overslag:rakna'] },
    { namn: 'Rimlighet', lov: ['avr-overslag:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'avr-avrundning:begrepp', moment: 'Avrunda hela tal', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '64 till tiotal', svar: 60, decimaler: 0, likhet: false },
        { fraga: '58 349 till tiotal', svar: 58350, decimaler: 0, likhet: false },
        { fraga: '58 349 till hundratal', svar: 58300, decimaler: 0, likhet: false },
        { fraga: '58 349 till tusental', svar: 58000, decimaler: 0, likhet: false } ] },
    { nr: 2, lov: 'avr-avrundning:begrepp', moment: 'Avrunda hela tal', rubrik: 'Avrunda 199 960 till tusental.',
      delar: [
        { fraga: '', svar: 200000, decimaler: 0, likhet: false } ] },
    { nr: 3, lov: 'avr-avrundning:begrepp', moment: 'Avrunda decimaltal', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '3,7 till heltal', svar: 4, decimaler: 0, likhet: false },
        { fraga: '4,6372 till heltal', svar: 5, decimaler: 0, likhet: false },
        { fraga: '4,6372 till en decimal', svar: 4.6, decimaler: 1, likhet: false },
        { fraga: '4,6372 till två decimaler', svar: 4.64, decimaler: 2, likhet: false } ] },
    { nr: 4, lov: 'avr-avrundning:begrepp', moment: 'Avrunda decimaltal', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '0,0451 till tre decimaler', svar: 0.045, decimaler: 3, likhet: false },
        { fraga: '9,97 till en decimal', svar: 10.0, decimaler: 1, likhet: false } ] },
    { nr: 5, lov: 'avr-avrundning:begrepp', moment: 'Minsta och största tal', rubrik: 'Skriv det minsta och det största heltalet som avrundas till talet.',
      delar: [
        { fraga: '40 (avrundat till tiotal), minsta', svar: 35, likhet: false },
        { fraga: '40 (avrundat till tiotal), största', svar: 44, likhet: false },
        { fraga: '600 (avrundat till hundratal), minsta', svar: 550, likhet: false },
        { fraga: '600 (avrundat till hundratal), största', svar: 649, likhet: false } ] },
    { nr: 6, lov: 'avr-avrundning:begrepp', moment: 'Hitta felet', rubrik: 'Noah ska avrunda 5,449 till en decimal och skriver 5,449 ≈ 5,45 ≈ 5,5. Vilket är det rätta svaret?',
      delar: [
        { fraga: '', svar: 5.4, decimaler: 1, likhet: false } ] },
    { nr: 7, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Gör en överslagsräkning.',
      delar: [
        { fraga: '39 + 52', intervall: [80, 100], overslag: true, led: '40 + 50 = 90', tecken: '≈' },
        { fraga: '487 + 316', intervall: [700, 900], overslag: true, led: '500 + 300 = 800', tecken: '≈' },
        { fraga: '2 913 − 1 078', intervall: [1700, 2100], overslag: true, led: '3000 − 1000 = 2000', tecken: '≈' },
        { fraga: '42 · 59', intervall: [2000, 3000], overslag: true, led: '40 · 60 = 2400', tecken: '≈' },
        { fraga: '7,9 · 31', intervall: [210, 280], overslag: true, led: '8 · 30 = 240', tecken: '≈' },
        { fraga: '3 516 / 5', intervall: [650, 750], overslag: true, led: '3500 / 5 = 700', tecken: '≈' },
        { fraga: '0,48 · 612', intervall: [240, 330], overslag: true, led: '0,5 · 600 = 300', tecken: '≈' } ] },
    { nr: 8, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Du har 200 kr. Du vill köpa fyra böcker som kostar 47 kr, 52 kr, 38 kr och 61 kr. Gör en överslagsräkning.',
      delar: [
        { fraga: '47 + 52 + 38 + 61', intervall: [180, 220], overslag: true, led: '50 + 50 + 40 + 60 = 200', tecken: '≈' } ] },
    { nr: 9, lov: 'avr-overslag:rakna', moment: 'Rimlighet', rubrik: 'Beräkningarna är inte rätt utförda. Sätt ut decimaltecknet på rätt ställe.',
      delar: [
        { fraga: '2,1 · 3 = 63', svar: 6.3 },
        { fraga: '4,2 · 3,8 = 1596', svar: 15.96 },
        { fraga: '61,2 / 4 = 1530', svar: 15.3 } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-tal-5-b', namn: 'Avrundning och överslagsräkning', titel: 'Plugg till slutprov · Taluppfattning · 5 Avrundning och överslagsräkning · variant B',
  kortTitel: 'Avrundning och överslagsräkning · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 5 Avrundning och överslagsräkning, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-5-avrundning-B.md
  moment: [
    { namn: 'Avrunda hela tal', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Avrunda decimaltal', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Minsta och största tal', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Hitta felet', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Överslagsräkning', lov: ['avr-overslag:rakna'] },
    { namn: 'Rimlighet', lov: ['avr-overslag:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'avr-avrundning:begrepp', moment: 'Avrunda hela tal', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '87 till tiotal', svar: 90, decimaler: 0, likhet: false },
        { fraga: '73 586 till tiotal', svar: 73590, decimaler: 0, likhet: false },
        { fraga: '73 586 till hundratal', svar: 73600, decimaler: 0, likhet: false },
        { fraga: '73 586 till tusental', svar: 74000, decimaler: 0, likhet: false } ] },
    { nr: 2, lov: 'avr-avrundning:begrepp', moment: 'Avrunda hela tal', rubrik: 'Avrunda 299 970 till tusental.',
      delar: [
        { fraga: '', svar: 300000, decimaler: 0, likhet: false } ] },
    { nr: 3, lov: 'avr-avrundning:begrepp', moment: 'Avrunda decimaltal', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '6,2 till heltal', svar: 6, decimaler: 0, likhet: false },
        { fraga: '8,2849 till heltal', svar: 8, decimaler: 0, likhet: false },
        { fraga: '8,2849 till en decimal', svar: 8.3, decimaler: 1, likhet: false },
        { fraga: '8,2849 till två decimaler', svar: 8.28, decimaler: 2, likhet: false } ] },
    { nr: 4, lov: 'avr-avrundning:begrepp', moment: 'Avrunda decimaltal', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '0,0738 till tre decimaler', svar: 0.074, decimaler: 3, likhet: false },
        { fraga: '19,96 till en decimal', svar: 20.0, decimaler: 1, likhet: false } ] },
    { nr: 5, lov: 'avr-avrundning:begrepp', moment: 'Minsta och största tal', rubrik: 'Skriv det minsta och det största heltalet som avrundas till talet.',
      delar: [
        { fraga: '70 (avrundat till tiotal), minsta', svar: 65, likhet: false },
        { fraga: '70 (avrundat till tiotal), största', svar: 74, likhet: false },
        { fraga: '900 (avrundat till hundratal), minsta', svar: 850, likhet: false },
        { fraga: '900 (avrundat till hundratal), största', svar: 949, likhet: false } ] },
    { nr: 6, lov: 'avr-avrundning:begrepp', moment: 'Hitta felet', rubrik: 'Leo ska avrunda 7,348 till en decimal och skriver 7,348 ≈ 7,35 ≈ 7,4. Vilket är det rätta svaret?',
      delar: [
        { fraga: '', svar: 7.3, decimaler: 1, likhet: false } ] },
    { nr: 7, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Gör en överslagsräkning.',
      delar: [
        { fraga: '48 + 31', intervall: [70, 90], overslag: true, led: '50 + 30 = 80', tecken: '≈' },
        { fraga: '623 + 279', intervall: [800, 1000], overslag: true, led: '600 + 300 = 900', tecken: '≈' },
        { fraga: '4 089 − 1 923', intervall: [1800, 2300], overslag: true, led: '4000 − 2000 = 2000', tecken: '≈' },
        { fraga: '38 · 71', intervall: [2400, 3000], overslag: true, led: '40 · 70 = 2800', tecken: '≈' },
        { fraga: '5,9 · 43', intervall: [220, 270], overslag: true, led: '6 · 40 = 240', tecken: '≈' },
        { fraga: '4 512 / 5', intervall: [850, 950], overslag: true, led: '4500 / 5 = 900', tecken: '≈' },
        { fraga: '0,52 · 389', intervall: [180, 220], overslag: true, led: '0,5 · 400 = 200', tecken: '≈' } ] },
    { nr: 8, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Du har 300 kr. Du vill köpa fyra böcker som kostar 68 kr, 73 kr, 89 kr och 58 kr. Gör en överslagsräkning.',
      delar: [
        { fraga: '68 + 73 + 89 + 58', intervall: [270, 310], overslag: true, led: '70 + 70 + 90 + 60 = 290', tecken: '≈' } ] },
    { nr: 9, lov: 'avr-overslag:rakna', moment: 'Rimlighet', rubrik: 'Beräkningarna är inte rätt utförda. Sätt ut decimaltecknet på rätt ställe.',
      delar: [
        { fraga: '1,2 · 4 = 48', svar: 4.8 },
        { fraga: '5,3 · 2,6 = 1378', svar: 13.78 },
        { fraga: '72,8 / 4 = 182', svar: 18.2 } ] }
  ]
});
