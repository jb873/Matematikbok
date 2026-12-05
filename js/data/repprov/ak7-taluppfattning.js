/* ak7-taluppfattning.js — REPETITIONSPROVET "Repetition · Taluppfattning åk 7" (Joachim 2026-12-05).
   Repetition av kapitel 1, sist på kapitel 3:s sida. Data till js/repprov/repprov-karna.js (formatet står där).

   EXEMPELUPPGIFTER: provets 20 uppgifter kommer som en innehållsfil (doc/innehall/). Tills dess bär provet
   fem exempeluppgifter som prövar mekanismen: ett tal mellan två tal, beräkningar, avrundning med decimaler,
   överslag med intervall och faktorträdet. De byts mot innehållsfilens uppgifter ordagrant.

   Varje uppgift är taggad med ett befintligt löv i kapitel 1:s taxonomi (lov) och loggar där. Momenten är mockupens
   sex, var och ett en grupp av befintliga löv (Joachim 2026-12-05); poängen summeras per moment. Mult/div,
   Talsorterna och Primtalsfaktorisering har Joachims löv. De tre andra har de löv exempeluppgifterna använder,
   plus position:rakna (Tallinje, talföljder & storleksordna) i Tallinjer och decimaltal; de stäms av mot
   innehållsfilen. */
Repprov.registrera({
  id: 'ak7-taluppfattning',
  titel: 'Repetition · Taluppfattning åk 7',
  sub: 'Tallinjer, mult/div med 10–100–1000, talsorterna var för sig, avrundning, överslag och primtalsfaktorisering.',
  taxonomi: 'K1_TAXONOMI',
  store: 'Mastery',
  miniraknare: false,
  sparrTimmar: 24,
  moment: [
    { namn: 'Tallinjer och decimaltal', lov: ['position:rakna', 'position:resonera'] },
    { namn: 'Mult/div med 10, 100, 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] },
    { namn: 'Talsorterna var för sig', lov: ['add-metoder:talsorterna', 'mult-metoder:talsorterna'] },
    { namn: 'Avrundning', lov: ['avr-avrundning:begrepp'] },
    { namn: 'Överslagsräkning', lov: ['avr-overslag:rakna'] },
    { namn: 'Primtalsfaktorisering', lov: ['primtal:metod', 'primtal:kommunikation'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'position:resonera', rubrik: 'Skriv ett tal som ligger mellan 0,4 och 0,5.',
      delar: [ { fraga: '', mellan: [0.4, 0.5], likhet: false } ] },
    { nr: 2, lov: 'mult-rakna:pow10', rubrik: 'Beräkna.',
      delar: [ { fraga: '10 · 4,25', svar: 42.5 }, { fraga: '100 · 0,98', svar: 98 }, { fraga: '1 000 · 0,789', svar: 789 } ] },
    { nr: 3, lov: 'avr-avrundning:begrepp', rubrik: 'Avrunda till en decimal.',
      delar: [ { fraga: '3,846', svar: 3.8, decimaler: 1, tecken: '≈' }, { fraga: '12,96', svar: 13.0, decimaler: 1, tecken: '≈' } ] },
    { nr: 4, lov: 'avr-overslag:rakna', rubrik: 'Gör ett överslag.',
      delar: [ { fraga: '49 · 21', intervall: [900, 1100], tecken: '≈' } ] },
    { nr: 5, lov: 'primtal:metod', rubrik: 'Primtalsfaktorisera med ett faktorträd.',
      delar: [ { typ: 'faktortrad', tal: 18 } ] }
  ]
});
