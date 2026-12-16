/* ak7-tp-tal-2.js — TERMINSPROVET, Taluppfattning, bok 2 "Addition och subtraktion", variant A och B (Joachim 2026-12-10, nattorder
   del 3). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-tal-2-a och ak7-tp-tal-2-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-taluppfattning-2-addsub.md (A) och -B.md (B), kontrollerade av Joachim,
   ordagrant: uppgifterna, facit och momenttabellen. Ombyggd med stegringen (Joachim 2026-12-16): grund först, sedan
   provnivå, svårare sist; innehållsfilerna kontrollräknade av ramverkschatten. Filen är genererad ur
   innehållsfilerna; ändra innehållsfilen och generera om, ändra inte här för hand.
   Momenten är innehållsfilens tabell. Samma löv kan stå i flera moment; varje uppgift har därför sitt moment
   (avsnittet i innehållsfilen) och loggar på sitt löv. Rättningen följer facits märkning: mellanled: true →
   mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med intervallet,
   "n decimaler, avrundningsregeln" → decimaler, annars slutsvaret (likvärdiga svar godtas). led: facits kedja. */
Repprov.registrera({
  id: 'ak7-tp-tal-2-a', namn: 'Addition och subtraktion', titel: 'Plugg till slutprov · Taluppfattning · 2 Addition och subtraktion · variant A',
  kortTitel: 'Addition och subtraktion · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 2 Addition och subtraktion, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-2-addsub.md
  moment: [
    { namn: 'Talsorterna var för sig', lov: ['add-metoder:talsorterna'] },
    { namn: 'Flytta över', lov: ['add-metoder:flytta-over'] },
    { namn: 'Räkna smart', lov: ['add-begrepp:rakna'] },
    { namn: 'Öka och minska lika', lov: ['sub-metoder:okaminska'] },
    { namn: 'Addition bakifrån', lov: ['sub-metoder:bakifran'] },
    { namn: 'Huvudräkning med decimaltal', lov: ['add-rakna:rakna', 'sub-rakna:rakna'] },
    { namn: 'Vilket tal saknas?', lov: ['sub-begrepp:rakna'] },
    { namn: 'Du vet att', lov: ['add-rakna:rakna'] },
    { namn: 'Hitta felet', lov: ['add-rakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'add-metoder:talsorterna', moment: 'Talsorterna var för sig', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '23 + 45', svar: 68, mellanled: true, led: '20 + 40 + 3 + 5 = 60 + 8 = 68' },
        { fraga: '58 + 37', svar: 95, mellanled: true, led: '50 + 30 + 8 + 7 = 80 + 15 = 95' },
        { fraga: '246 + 329', svar: 575, mellanled: true, led: '200 + 300 + 40 + 20 + 6 + 9 = 500 + 60 + 15 = 575' },
        { fraga: '4,7 + 3,8', svar: 8.5, mellanled: true, led: '4 + 3 + 0,7 + 0,8 = 7 + 1,5 = 8,5' },
        { fraga: '12,35 + 6,48', svar: 18.83, mellanled: true, led: '12 + 6 + 0,3 + 0,4 + 0,05 + 0,08 = 18 + 0,7 + 0,13 = 18,83' } ] },
    { nr: 2, lov: 'add-metoder:flytta-over', moment: 'Flytta över', rubrik: 'Beräkna med metoden flytta över. Skriv mellanleden.',
      delar: [
        { fraga: '99 + 26', svar: 125, metodled: true, led: '100 + 25 = 125' },
        { fraga: '296 + 147', svar: 443, metodled: true, led: '300 + 143 = 443' },
        { fraga: '1 997 + 386', svar: 2383, metodled: true, led: '2000 + 383 = 2383' },
        { fraga: '3,98 + 2,65', svar: 6.63, metodled: true, led: '4 + 2,63 = 6,63' } ] },
    { nr: 3, lov: 'add-begrepp:rakna', moment: 'Räkna smart', rubrik: 'Beräkna med tiokompisar och hundrakompisar. Skriv mellanleden.',
      delar: [
        { fraga: '6 + 17 + 4', svar: 27, metodled: true, led: '6 + 4 + 17 = 10 + 17 = 27' },
        { fraga: '37 + 48 + 63', svar: 148, metodled: true, led: '37 + 63 + 48 = 100 + 48 = 148' },
        { fraga: '2,6 + 5,9 + 7,4', svar: 15.9, metodled: true, led: '2,6 + 7,4 + 5,9 = 10 + 5,9 = 15,9' } ] },
    { nr: 4, lov: 'sub-metoder:okaminska', moment: 'Öka och minska lika', rubrik: 'Beräkna med metoden öka och minska lika. Skriv mellanleden.',
      delar: [
        { fraga: '52 − 19', svar: 33, metodled: true, led: '53 − 20 = 33' },
        { fraga: '83 − 47', svar: 36, metodled: true, led: '86 − 50 = 36' },
        { fraga: '512 − 198', svar: 314, metodled: true, led: '514 − 200 = 314' },
        { fraga: '6,3 − 2,9', svar: 3.4, metodled: true, led: '6,4 − 3 = 3,4' } ] },
    { nr: 5, lov: 'sub-metoder:bakifran', moment: 'Addition bakifrån', rubrik: 'Beräkna med metoden addition bakifrån. Skriv mellanleden.',
      delar: [
        { fraga: '81 − 77', svar: 4, metodled: true, led: '3 + 1 = 4' },
        { fraga: '403 − 387', svar: 16, metodled: true, led: '3 + 13 = 16' },
        { fraga: '2 004 − 1 968', svar: 36, metodled: true, led: '32 + 4 = 36' },
        { fraga: '5,1 − 4,85', svar: 0.25, metodled: true, led: '0,15 + 0,1 = 0,25' } ] },
    { nr: 6, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,2 + 0,6', svar: 0.8 },
        { fraga: '0,85 + 0,4', svar: 1.25 },
        { fraga: '0,96 + 0,08', svar: 1.04 } ] },
    { nr: 7, lov: 'sub-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,9 − 0,4', svar: 0.5 },
        { fraga: '3 − 0,46', svar: 2.54 },
        { fraga: '7,05 − 2,8', svar: 4.25 } ] },
    { nr: 8, lov: 'sub-begrepp:rakna', moment: 'Vilket tal saknas?', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '60 + ☐ = 100', luckor: [40] },
        { fraga: '347 + ☐ = 1000', luckor: [653] },
        { fraga: '☐ − 2,75 = 4,5', luckor: [7.25] },
        { fraga: '8,06 − ☐ = 7,96', luckor: [0.1] } ] },
    { nr: 9, lov: 'add-rakna:rakna', moment: 'Du vet att', rubrik: 'Du vet att 286 + 457 = 743. Beräkna.',
      delar: [
        { fraga: '743 − 457', svar: 286 },
        { fraga: '286 + 467', svar: 753 },
        { fraga: '2,86 + 4,57', svar: 7.43 } ] },
    { nr: 10, lov: 'add-rakna:rakna', moment: 'Hitta felet', rubrik: 'Ella räknar 4,5 + 0,7 = 4,12. Vilket är det rätta svaret?',
      delar: [
        { fraga: '', svar: 5.2, likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-tal-2-b', namn: 'Addition och subtraktion', titel: 'Plugg till slutprov · Taluppfattning · 2 Addition och subtraktion · variant B',
  kortTitel: 'Addition och subtraktion · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 2 Addition och subtraktion, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-2-addsub-B.md
  moment: [
    { namn: 'Talsorterna var för sig', lov: ['add-metoder:talsorterna'] },
    { namn: 'Flytta över', lov: ['add-metoder:flytta-over'] },
    { namn: 'Räkna smart', lov: ['add-begrepp:rakna'] },
    { namn: 'Öka och minska lika', lov: ['sub-metoder:okaminska'] },
    { namn: 'Addition bakifrån', lov: ['sub-metoder:bakifran'] },
    { namn: 'Huvudräkning med decimaltal', lov: ['add-rakna:rakna', 'sub-rakna:rakna'] },
    { namn: 'Vilket tal saknas?', lov: ['sub-begrepp:rakna'] },
    { namn: 'Du vet att', lov: ['add-rakna:rakna'] },
    { namn: 'Hitta felet', lov: ['add-rakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'add-metoder:talsorterna', moment: 'Talsorterna var för sig', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '34 + 52', svar: 86, mellanled: true, led: '30 + 50 + 4 + 2 = 80 + 6 = 86' },
        { fraga: '67 + 26', svar: 93, mellanled: true, led: '60 + 20 + 7 + 6 = 80 + 13 = 93' },
        { fraga: '358 + 417', svar: 775, mellanled: true, led: '300 + 400 + 50 + 10 + 8 + 7 = 700 + 60 + 15 = 775' },
        { fraga: '5,6 + 2,7', svar: 8.3, mellanled: true, led: '5 + 2 + 0,6 + 0,7 = 7 + 1,3 = 8,3' },
        { fraga: '23,46 + 5,37', svar: 28.83, mellanled: true, led: '23 + 5 + 0,4 + 0,3 + 0,06 + 0,07 = 28 + 0,7 + 0,13 = 28,83' } ] },
    { nr: 2, lov: 'add-metoder:flytta-over', moment: 'Flytta över', rubrik: 'Beräkna med metoden flytta över. Skriv mellanleden.',
      delar: [
        { fraga: '98 + 35', svar: 133, metodled: true, led: '100 + 33 = 133' },
        { fraga: '398 + 256', svar: 654, metodled: true, led: '400 + 254 = 654' },
        { fraga: '2 996 + 487', svar: 3483, metodled: true, led: '3000 + 483 = 3483' },
        { fraga: '4,97 + 3,46', svar: 8.43, metodled: true, led: '5 + 3,43 = 8,43' } ] },
    { nr: 3, lov: 'add-begrepp:rakna', moment: 'Räkna smart', rubrik: 'Beräkna med tiokompisar och hundrakompisar. Skriv mellanleden.',
      delar: [
        { fraga: '8 + 15 + 2', svar: 25, metodled: true, led: '8 + 2 + 15 = 10 + 15 = 25' },
        { fraga: '46 + 29 + 54', svar: 129, metodled: true, led: '46 + 54 + 29 = 100 + 29 = 129' },
        { fraga: '3,7 + 8,4 + 6,3', svar: 18.4, metodled: true, led: '3,7 + 6,3 + 8,4 = 10 + 8,4 = 18,4' } ] },
    { nr: 4, lov: 'sub-metoder:okaminska', moment: 'Öka och minska lika', rubrik: 'Beräkna med metoden öka och minska lika. Skriv mellanleden.',
      delar: [
        { fraga: '64 − 29', svar: 35, metodled: true, led: '65 − 30 = 35' },
        { fraga: '92 − 58', svar: 34, metodled: true, led: '94 − 60 = 34' },
        { fraga: '723 − 297', svar: 426, metodled: true, led: '726 − 300 = 426' },
        { fraga: '8,4 − 3,8', svar: 4.6, metodled: true, led: '8,6 − 4 = 4,6' } ] },
    { nr: 5, lov: 'sub-metoder:bakifran', moment: 'Addition bakifrån', rubrik: 'Beräkna med metoden addition bakifrån. Skriv mellanleden.',
      delar: [
        { fraga: '91 − 86', svar: 5, metodled: true, led: '4 + 1 = 5' },
        { fraga: '602 − 589', svar: 13, metodled: true, led: '11 + 2 = 13' },
        { fraga: '3 005 − 2 971', svar: 34, metodled: true, led: '29 + 5 = 34' },
        { fraga: '7,3 − 6,85', svar: 0.45, metodled: true, led: '0,15 + 0,3 = 0,45' } ] },
    { nr: 6, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,4 + 0,2', svar: 0.6 },
        { fraga: '0,75 + 0,6', svar: 1.35 },
        { fraga: '0,93 + 0,09', svar: 1.02 } ] },
    { nr: 7, lov: 'sub-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,8 − 0,5', svar: 0.3 },
        { fraga: '5 − 0,37', svar: 4.63 },
        { fraga: '9,04 − 3,7', svar: 5.34 } ] },
    { nr: 8, lov: 'sub-begrepp:rakna', moment: 'Vilket tal saknas?', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '70 + ☐ = 100', luckor: [30] },
        { fraga: '586 + ☐ = 1000', luckor: [414] },
        { fraga: '☐ − 3,25 = 5,5', luckor: [8.75] },
        { fraga: '9,07 − ☐ = 8,97', luckor: [0.1] } ] },
    { nr: 9, lov: 'add-rakna:rakna', moment: 'Du vet att', rubrik: 'Du vet att 375 + 268 = 643. Beräkna.',
      delar: [
        { fraga: '643 − 268', svar: 375 },
        { fraga: '375 + 278', svar: 653 },
        { fraga: '3,75 + 2,68', svar: 6.43 } ] },
    { nr: 10, lov: 'add-rakna:rakna', moment: 'Hitta felet', rubrik: 'Omar räknar 6,4 + 0,8 = 6,12. Vilket är det rätta svaret?',
      delar: [
        { fraga: '', svar: 7.2, likhet: false } ] }
  ]
});
