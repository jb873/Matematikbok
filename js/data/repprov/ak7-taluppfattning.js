/* ak7-taluppfattning.js — REPETITIONSPROVET "Repetition · Taluppfattning åk 7" (Joachim 2026-12-05).
   Repetition av kapitel 1, sist på kapitel 3:s sida. Data till js/repprov/repprov-karna.js (formatet står där).

   EXEMPELUPPGIFTER: provets 20 uppgifter kommer som en innehållsfil (doc/innehall/). Tills dess bär provet
   fem exempeluppgifter som prövar mekanismen: ett tal mellan två tal, beräkningar, avrundning med decimaler,
   överslag med intervall och faktorträdet. De byts mot innehållsfilens uppgifter ordagrant.

   Varje uppgift är taggad med ett befintligt löv i kapitel 1:s taxonomi (lov). Taggen styr innehållet,
   poängen per moment och den formativa texten. */
Repprov.registrera({
  id: 'ak7-taluppfattning',
  titel: 'Repetition · Taluppfattning åk 7',
  sub: 'Tallinjer, mult/div med 10–100–1000, talsorterna var för sig, avrundning, överslag och primtalsfaktorisering.',
  taxonomi: 'K1_TAXONOMI',
  store: 'Mastery',
  miniraknare: false,
  sparrTimmar: 24,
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
