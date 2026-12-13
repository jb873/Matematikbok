/* ak8-tp-tal-5.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 5 "Avrundning och överslagsräkning", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-5-a och ak8-tp-tal-5-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-5-avrundning.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-5-a', namn: 'Avrundning och överslagsräkning', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 5 Avrundning och överslagsräkning · variant A',
  kortTitel: 'Avrundning och överslagsräkning · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 5 Avrundning och överslagsräkning, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-5-avrundning.md
  moment: [
    { namn: 'Avrundning', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Överslagsräkning', lov: ['avr-overslag:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '73 586 till tiotal', svar: 73590, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '73 586 till hundratal', svar: 73600, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '73 586 till tusental', svar: 74000, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '349 951 till hundratal', svar: 350000, form: 'tal', decimaler: 0, likhet: false } ] },
    { nr: 2, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '6,2839 till heltal', svar: 6, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '6,2839 till en decimal', svar: 6.3, form: 'tal', decimaler: 1, likhet: false },
        { fraga: '6,2839 till två decimaler', svar: 6.28, form: 'tal', decimaler: 2, likhet: false },
        { fraga: '4,996 till två decimaler', svar: 5.0, form: 'tal', decimaler: 2, likhet: false } ] },
    { nr: 3, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '0,47 till en decimal', svar: 0.5, form: 'tal', decimaler: 1, likhet: false },
        { fraga: '0,0638 till tre decimaler', svar: 0.064, form: 'tal', decimaler: 3, likhet: false },
        { fraga: '0,0995 till två decimaler', svar: 0.1, form: 'tal', decimaler: 2, likhet: false } ] },
    { nr: 4, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Skriv talet.',
      delar: [
        { fraga: 'Du ska avrunda till hundratal. Skriv det minsta heltalet som avrundas till 800.', svar: 750, form: 'tal', likhet: false },
        { fraga: 'Du ska avrunda till hundratal. Skriv det största heltalet som avrundas till 800.', svar: 849, form: 'tal', likhet: false },
        { fraga: 'Du ska avrunda till en decimal. Skriv det minsta talet med två decimaler som avrundas till 3,4.', svar: 3.35, form: 'tal', likhet: false } ] },
    { nr: 5, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Hitta felet.',
      delar: [
        { fraga: 'Ali avrundar 2,46 till en decimal och skriver 2,4. Vilket är det rätta svaret?', svar: 2.5, form: 'tal', decimaler: 1, likhet: false },
        { fraga: 'Noah avrundar 7,449 till en decimal och skriver 7,449 ≈ 7,45 ≈ 7,5. Vilket är det rätta svaret?', svar: 7.4, form: 'tal', decimaler: 1, likhet: false },
        { fraga: 'Lina avrundar 19 960 till hundratal och skriver 19 100. Vilket är det rätta svaret?', svar: 20000, form: 'tal', decimaler: 0, likhet: false } ] },
    { nr: 6, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Beräkna och avrunda.',
      delar: [
        { fraga: '13 / 3 avrundat till en decimal', svar: 4.3, form: 'tal', decimaler: 1, likhet: false },
        { fraga: '7 / 11 avrundat till två decimaler', svar: 0.64, form: 'tal', decimaler: 2, likhet: false },
        { fraga: '22 / 7 avrundat till två decimaler', svar: 3.14, form: 'tal', decimaler: 2, likhet: false } ] },
    { nr: 7, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Gör en överslagsräkning.',
      delar: [
        { fraga: '512 + 389', intervall: [800, 1000], form: 'tal', overslag: true, led: '500 + 400 = 900', tecken: '≈' },
        { fraga: '6 087 − 2 912', intervall: [2800, 3400], form: 'tal', overslag: true, led: '6000 − 3000 = 3000', tecken: '≈' },
        { fraga: '4,85 + 12,1 + 7,96', intervall: [23, 27], form: 'tal', overslag: true, led: '5 + 12 + 8 = 25', tecken: '≈' } ] },
    { nr: 8, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Gör en överslagsräkning.',
      delar: [
        { fraga: '38 · 21', intervall: [700, 900], form: 'tal', overslag: true, led: '40 · 20 = 800', tecken: '≈' },
        { fraga: '6,2 · 49', intervall: [270, 330], form: 'tal', overslag: true, led: '6 · 50 = 300', tecken: '≈' },
        { fraga: '4 175 / 9,8', intervall: [380, 450], form: 'tal', overslag: true, led: '4000 / 10 = 400', tecken: '≈' },
        { fraga: '0,52 · 1 980', intervall: [900, 1100], form: 'tal', overslag: true, led: '0,5 · 2000 = 1000', tecken: '≈' } ] },
    { nr: 9, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Ungefär hur mycket kostar det? Gör en överslagsräkning.',
      delar: [
        { fraga: 'Du har 100 kr. Du köper två varor för 38 kr och 54 kr.   38 + 54', intervall: [80, 100], form: 'tal', overslag: true, led: '40 + 50 = 90', tecken: '≈' },
        { fraga: 'Du har 500 kr. Du köper fyra varor för 129 kr, 87 kr, 162 kr och 98 kr.   129 + 87 + 162 + 98', intervall: [440, 520], form: 'tal', overslag: true, led: '130 + 90 + 160 + 100 = 480', tecken: '≈' },
        { fraga: 'Du köper 9 burkar som kostar 49,90 kr styck.   9 · 49,90', intervall: [430, 520], form: 'tal', overslag: true, led: '10 · 50 = 500', tecken: '≈' } ] },
    { nr: 10, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Beräkningarna är inte rätt utförda. Sätt ut decimaltecknet på rätt ställe.',
      delar: [
        { fraga: '3,1 · 2 = 62', svar: 6.2, form: 'tal', likhet: false },
        { fraga: '5,3 · 4,1 = 2173', svar: 21.73, form: 'tal', likhet: false },
        { fraga: '9,45 / 0,35 = 270', svar: 27, form: 'tal', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-5-b', namn: 'Avrundning och överslagsräkning', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 5 Avrundning och överslagsräkning · variant B',
  kortTitel: 'Avrundning och överslagsräkning · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 5 Avrundning och överslagsräkning, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-5-avrundning-B.md
  moment: [
    { namn: 'Avrundning', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Överslagsräkning', lov: ['avr-overslag:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '64 728 till tiotal', svar: 64730, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '64 728 till hundratal', svar: 64700, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '64 728 till tusental', svar: 65000, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '259 962 till hundratal', svar: 260000, form: 'tal', decimaler: 0, likhet: false } ] },
    { nr: 2, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '8,4721 till heltal', svar: 8, form: 'tal', decimaler: 0, likhet: false },
        { fraga: '8,4721 till en decimal', svar: 8.5, form: 'tal', decimaler: 1, likhet: false },
        { fraga: '8,4721 till två decimaler', svar: 8.47, form: 'tal', decimaler: 2, likhet: false },
        { fraga: '2,997 till två decimaler', svar: 3.0, form: 'tal', decimaler: 2, likhet: false } ] },
    { nr: 3, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Avrunda talet.',
      delar: [
        { fraga: '0,64 till en decimal', svar: 0.6, form: 'tal', decimaler: 1, likhet: false },
        { fraga: '0,0472 till tre decimaler', svar: 0.047, form: 'tal', decimaler: 3, likhet: false },
        { fraga: '0,0596 till två decimaler', svar: 0.06, form: 'tal', decimaler: 2, likhet: false } ] },
    { nr: 4, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Skriv talet.',
      delar: [
        { fraga: 'Du ska avrunda till hundratal. Skriv det minsta heltalet som avrundas till 500.', svar: 450, form: 'tal', likhet: false },
        { fraga: 'Du ska avrunda till hundratal. Skriv det största heltalet som avrundas till 500.', svar: 549, form: 'tal', likhet: false },
        { fraga: 'Du ska avrunda till en decimal. Skriv det minsta talet med två decimaler som avrundas till 2,7.', svar: 2.65, form: 'tal', likhet: false } ] },
    { nr: 5, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Hitta felet.',
      delar: [
        { fraga: 'Ali avrundar 3,57 till en decimal och skriver 3,5. Vilket är det rätta svaret?', svar: 3.6, form: 'tal', decimaler: 1, likhet: false },
        { fraga: 'Noah avrundar 4,349 till en decimal och skriver 4,349 ≈ 4,35 ≈ 4,4. Vilket är det rätta svaret?', svar: 4.3, form: 'tal', decimaler: 1, likhet: false },
        { fraga: 'Lina avrundar 29 970 till hundratal och skriver 29 100. Vilket är det rätta svaret?', svar: 30000, form: 'tal', decimaler: 0, likhet: false } ] },
    { nr: 6, lov: 'avr-avrundning:begrepp', moment: 'Avrundning', rubrik: 'Beräkna och avrunda.',
      delar: [
        { fraga: '20 / 3 avrundat till en decimal', svar: 6.7, form: 'tal', decimaler: 1, likhet: false },
        { fraga: '8 / 11 avrundat till två decimaler', svar: 0.73, form: 'tal', decimaler: 2, likhet: false },
        { fraga: '19 / 6 avrundat till två decimaler', svar: 3.17, form: 'tal', decimaler: 2, likhet: false } ] },
    { nr: 7, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Gör en överslagsräkning.',
      delar: [
        { fraga: '287 + 614', intervall: [800, 1000], form: 'tal', overslag: true, led: '300 + 600 = 900', tecken: '≈' },
        { fraga: '8 094 − 3 921', intervall: [3800, 4400], form: 'tal', overslag: true, led: '8000 − 4000 = 4000', tecken: '≈' },
        { fraga: '3,96 + 15,1 + 6,85', intervall: [24, 28], form: 'tal', overslag: true, led: '4 + 15 + 7 = 26', tecken: '≈' } ] },
    { nr: 8, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Gör en överslagsräkning.',
      delar: [
        { fraga: '29 · 42', intervall: [1100, 1300], form: 'tal', overslag: true, led: '30 · 40 = 1200', tecken: '≈' },
        { fraga: '7,9 · 51', intervall: [360, 440], form: 'tal', overslag: true, led: '8 · 50 = 400', tecken: '≈' },
        { fraga: '6 120 / 2,9', intervall: [1900, 2200], form: 'tal', overslag: true, led: '6000 / 3 = 2000', tecken: '≈' },
        { fraga: '0,48 · 3 020', intervall: [1350, 1650], form: 'tal', overslag: true, led: '0,5 · 3000 = 1500', tecken: '≈' } ] },
    { nr: 9, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Ungefär hur mycket kostar det? Gör en överslagsräkning.',
      delar: [
        { fraga: 'Du har 100 kr. Du köper två varor för 48 kr och 34 kr.   48 + 34', intervall: [70, 90], form: 'tal', overslag: true, led: '50 + 30 = 80', tecken: '≈' },
        { fraga: 'Du har 500 kr. Du köper fyra varor för 118 kr, 93 kr, 176 kr och 82 kr.   118 + 93 + 176 + 82', intervall: [430, 510], form: 'tal', overslag: true, led: '120 + 90 + 180 + 80 = 470', tecken: '≈' },
        { fraga: 'Du köper 19 burkar som kostar 29,90 kr styck.   19 · 29,90', intervall: [540, 620], form: 'tal', overslag: true, led: '20 · 30 = 600', tecken: '≈' } ] },
    { nr: 10, lov: 'avr-overslag:rakna', moment: 'Överslagsräkning', rubrik: 'Beräkningarna är inte rätt utförda. Sätt ut decimaltecknet på rätt ställe.',
      delar: [
        { fraga: '4,2 · 2 = 84', svar: 8.4, form: 'tal', likhet: false },
        { fraga: '6,2 · 3,1 = 1922', svar: 19.22, form: 'tal', likhet: false },
        { fraga: '8,75 / 0,25 = 350', svar: 35, form: 'tal', likhet: false } ] }
  ]
});
