/* ak7-taluppfattning.js — REPETITIONSPROVET "Repetition · Taluppfattning åk 7" (Joachim 2026-12-05).
   Repetition av kapitel 1, sist på kapitel 3:s sida. Data till js/repprov/repprov-karna.js (formatet står där).

   INNEHÅLLET: Repetition-taluppfattning-ak7-v2.docx (doc/innehall/repetition-taluppfattning-ak7/), ordagrant: 20
   uppgifter i fem avsnitt, de två exemplen och facit ("facit är kontrollerat av chatten som byggde det", Joachim
   2026-12-05). Facit säger: "Likvärdiga svar godkänns, till exempel ett annat tal mellan två tal eller ett annat
   rimligt överslag." Därför har uppgift 4 ett tal mellan (mellan) och överslagen ett intervall. Tallinjerna i
   uppgift 1 och 2 är innehållsfilens bilder (bilder/ bredvid provets sida).

   Det som står här men inte i innehållsfilens uppgiftstext: "Minsta" och "Största" i uppgift 16 (facits ord, en
   etikett per ruta) och "38 + 26 + 29" före rutan i uppgift 19 (överslaget rättas, inte "ja").
   Uppgift 12: "Gör faktorträden." i stället för "Gör faktorträden i din anteckningsbok.", eftersom träden görs här
   (Joachim 2026-12-05). Överslagen (18, 19) kräver ett led med avrundade tal före svaret (overslag, Joachim 2026-12-05).

   Varje uppgift är taggad med ett befintligt löv i kapitel 1:s taxonomi (lov) och loggar där; i uppgift 7 och 8
   har delarna egna löv (multiplikation och division). Momenten är mockupens sex, var och ett en grupp av
   befintliga löv (Joachim 2026-12-05), i innehållsfilens ordning; poängen summeras per moment. */
Repprov.registrera({
  id: 'ak7-taluppfattning',
  namn: 'Taluppfattning',
  titel: 'Repetition · Taluppfattning åk 7',
  sub: 'Tallinjer, mult/div med 10–100–1000, talsorterna var för sig, avrundning, överslag och primtalsfaktorisering.',
  taxonomi: 'K1_TAXONOMI',
  store: 'Mastery',
  miniraknare: false,
  sparrTimmar: 24,
  moment: [
    { namn: 'Tallinjer och decimaltal', lov: ['position:rakna', 'position:resonera', 'position:enhet', 'position:begrepp'] },
    { namn: 'Mult/div med 10, 100, 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] },
    { namn: 'Talsorterna var för sig', lov: ['add-metoder:talsorterna', 'mult-metoder:talsorterna'] },
    { namn: 'Primtalsfaktorisering', lov: ['primtal:metod', 'primtal:kommunikation'] },
    { namn: 'Avrundning', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Överslagsräkning', lov: ['avr-overslag:rakna'] }
  ],
  uppgifter: [
    // 1  Tallinjer och decimaltal
    { nr: 1, lov: 'position:rakna', rubrik: 'Vilka tal pekar pilarna på?', bild: 'bilder/tallinje-2-3.png',
      utanBokstav: true, radvis: true,
      delar: [ { fraga: 'A', svar: 2.2 }, { fraga: 'B', svar: 2.6 }, { fraga: 'C', svar: 2.9 } ] },
    { nr: 2, lov: 'position:rakna', rubrik: 'Vilka tal pekar pilarna på?', bild: 'bilder/tallinje-0-9-1-1.png',
      utanBokstav: true, radvis: true,
      delar: [ { fraga: 'A', svar: 0.94 }, { fraga: 'B', svar: 1.02 }, { fraga: 'C', svar: 1.08 } ] },
    { nr: 3, lov: 'position:rakna', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      intro: '1,1      1,09      1,123      1,019      1,089',
      delar: [ { ordning: [1.019, 1.089, 1.09, 1.1, 1.123] } ] },
    { nr: 4, lov: 'position:resonera', rubrik: 'Skriv ett tal som ligger mellan',
      delar: [ { fraga: '4,9 och 5', mellan: [4.9, 5], likhet: false }, { fraga: '0,11 och 0,12', mellan: [0.11, 0.12], likhet: false } ] },
    { nr: 5, lov: 'position:enhet', rubrik: 'Vad ska stå i rutan?',
      delar: [ { fraga: '7 tiondelar + 5 tiondelar = ☐ tiondelar = ☐', luckor: [12, 1.2] },
               { fraga: '1 hel − 6 hundradelar = ☐ hundradelar = ☐', luckor: [94, 0.94] } ] },
    { nr: 6, lov: 'position:begrepp', rubrik: 'Räkna över talsorterna.',
      delar: [ { fraga: '29,94 + 0,1', svar: 30.04 }, { fraga: '8 − 0,01', svar: 7.99 }, { fraga: '4,98 + 0,03', svar: 5.01 },
               { fraga: '6,05 − 0,1', svar: 5.95 },
               { fraga: 'Skriv talet som är en tiondel större än 9,96.', svar: 10.06 },
               { fraga: 'Skriv talet som är en hundradel mindre än 5.', svar: 4.99 } ] },

    // 2  Multiplicera och dividera med 10, 100 och 1 000
    { nr: 7, lov: 'mult-rakna:pow10', rubrik: 'Beräkna.',
      delar: [ { fraga: '10 · 4,25', svar: 42.5 }, { fraga: '100 · 0,98', svar: 98 }, { fraga: '1 000 · 0,789', svar: 789 },
               { fraga: '100 · 6,05', svar: 605 },
               { fraga: '408 / 10', svar: 40.8, lov: 'div-rakna:pow10' }, { fraga: '39,5 / 100', svar: 0.395, lov: 'div-rakna:pow10' },
               { fraga: '85 / 1 000', svar: 0.085, lov: 'div-rakna:pow10' }, { fraga: '2,3 / 100', svar: 0.023, lov: 'div-rakna:pow10' } ] },
    { nr: 8, lov: 'mult-rakna:pow10', rubrik: 'Vad ska stå i rutan?',
      delar: [ { fraga: '☐ · 4,5 = 45', luckor: [10] }, { fraga: '543 = ☐ · 100', luckor: [5.43] },
               { fraga: '65 / ☐ = 6,5', luckor: [10], lov: 'div-rakna:pow10' }, { fraga: '☐ / 100 = 2,05', luckor: [205], lov: 'div-rakna:pow10' } ] },
    { nr: 9, lov: 'mult-rakna:pow10', rubrik: 'Vera säger att 10 · 6,75 = 60,75. Vilket är det rätta svaret?',
      delar: [ { fraga: '', svar: 67.5, likhet: false } ] },

    // 3  Talsorterna var för sig och primtalsfaktorisering
    { nr: 10, lov: 'add-metoder:talsorterna', rubrik: 'Räkna med talsorterna var för sig. Skriv mellanleden.',
      exempel: ['46 + 37 = 40 + 30 + 6 + 7 = 70 + 13 = 83', '6 · 23 = 6 · 20 + 6 · 3 = 120 + 18 = 138'],
      delar: [ { fraga: '47 + 38', svar: 85, mellanled: true, led: '40 + 30 + 7 + 8 = 70 + 15 = 85' },
               { fraga: '156 + 237', svar: 393, mellanled: true, led: '100 + 200 + 50 + 30 + 6 + 7 = 300 + 80 + 13 = 393' },
               { fraga: '3,6 + 2,7', svar: 6.3, mellanled: true, led: '3 + 2 + 0,6 + 0,7 = 5 + 1,3 = 6,3' } ] },
    { nr: 11, lov: 'mult-metoder:talsorterna', rubrik: 'Räkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [ { fraga: '4 · 27', svar: 108, mellanled: true, led: '4 · 20 + 4 · 7 = 80 + 28 = 108' },
               { fraga: '8 · 34', svar: 272, mellanled: true, led: '8 · 30 + 8 · 4 = 240 + 32 = 272' },
               { fraga: '5 · 3,2', svar: 16, mellanled: true, led: '5 · 3 + 5 · 0,2 = 15 + 1 = 16' },
               { fraga: '3 · 4,6', svar: 13.8, mellanled: true, led: '3 · 4 + 3 · 0,6 = 12 + 1,8 = 13,8' } ] },
    { nr: 12, lov: 'primtal:metod', rubrik: 'Primtalsfaktorisera talen. Gör faktorträden.',
      delar: [ { typ: 'faktortrad', tal: 12 }, { typ: 'faktortrad', tal: 18 }, { typ: 'faktortrad', tal: 40 }, { typ: 'faktortrad', tal: 84 } ] },

    // 4  Avrundning
    { nr: 13, lov: 'avr-avrundning:begrepp', rubrik: 'Avrunda 38 450 till',
      delar: [ { fraga: 'tiotusental', svar: 40000, decimaler: 0, likhet: false }, { fraga: 'tusental', svar: 38000, decimaler: 0, likhet: false },
               { fraga: 'hundratal', svar: 38500, decimaler: 0, likhet: false } ] },
    { nr: 14, lov: 'avr-avrundning:begrepp', rubrik: 'Avrunda 2,365 till',
      delar: [ { fraga: 'en decimal', svar: 2.4, decimaler: 1, likhet: false }, { fraga: 'två decimaler', svar: 2.37, decimaler: 2, likhet: false },
               { fraga: 'ental', svar: 2, decimaler: 0, likhet: false } ] },
    { nr: 15, lov: 'avr-avrundning:begrepp', rubrik: 'Avrunda 0,875897 till två decimaler.',
      delar: [ { fraga: '', svar: 0.88, decimaler: 2, likhet: false } ] },
    { nr: 16, lov: 'avr-avrundning:begrepp', rubrik: 'Du ska avrunda till tiotal. Skriv det minsta och det största heltalet som avrundas till 70.',
      utanBokstav: true,
      delar: [ { fraga: 'Minsta', svar: 65, likhet: false }, { fraga: 'Största', svar: 74, likhet: false } ] },
    { nr: 17, lov: 'avr-avrundning:begrepp', rubrik: 'Petra ska avrunda 37,46 till ental och skriver 37,46 ≈ 37,5 ≈ 38. Vilket är det rätta svaret?',
      delar: [ { fraga: '', svar: 37, decimaler: 0, likhet: false } ] },

    // 5  Överslagsräkning (intervallen: ett rimligt överslag; facit står i intervallet; ett led med avrundade tal krävs)
    { nr: 18, lov: 'avr-overslag:rakna', rubrik: 'Gör en överslagsräkning. Avrunda först så att du kan räkna med huvudräkning.',
      exempel: ['31 · 58 ≈ 30 · 60 = 1 800'],
      delar: [ { fraga: '623 + 875', intervall: [1400, 1600], tecken: '≈', overslag: true, led: '600 + 900 = 1 500' },
               { fraga: '18 · 32', intervall: [500, 700], tecken: '≈', overslag: true, led: '20 · 30 = 600' },
               { fraga: '27 · 498', intervall: [12500, 15000], tecken: '≈', overslag: true, led: '30 · 500 = 15 000' },
               { fraga: '2 987 / 5', intervall: [560, 640], tecken: '≈', overslag: true, led: '3 000 / 5 = 600' } ] },
    { nr: 19, lov: 'avr-overslag:rakna', rubrik: 'Du har 100 kr. Kan du köpa tre varor som kostar 38 kr, 26 kr och 29 kr? Gör en överslagsräkning.',
      delar: [ { fraga: '38 + 26 + 29', intervall: [90, 100], tecken: '≈', overslag: true, led: '40 + 30 + 30 = 100' } ] },
    { nr: 20, lov: 'avr-overslag:rakna', rubrik: 'Beräkningarna är inte rätt utförda. Sätt ut decimaltecknet på rätt ställe.',
      delar: [ { fraga: '3 · 4,5 = 135', svar: 13.5, likhet: false }, { fraga: '36,4 / 7 = 520', svar: 5.2, likhet: false } ] }
  ]
});
