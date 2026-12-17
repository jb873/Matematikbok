/* ak8-tp-tal-2.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 2 "Addition och subtraktion", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-2-a och ak8-tp-tal-2-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-2-addsub.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-2-a', namn: 'Addition och subtraktion', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 2 Addition och subtraktion',
  kortTitel: 'Addition och subtraktion · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 2 Addition och subtraktion, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-2-addsub.md
  moment: [
    { namn: 'Talsorterna var för sig', lov: ['add-metoder:talsorterna'] },
    { namn: 'Flytta över och räkna smart', lov: ['add-metoder:flytta-over', 'add-begrepp:rakna'] },
    { namn: 'Öka och minska lika och addition bakifrån', lov: ['sub-metoder:okaminska', 'sub-metoder:bakifran'] },
    { namn: 'Huvudräkning med decimaltal', lov: ['add-rakna:rakna', 'sub-rakna:rakna'] },
    { namn: 'Vilket tal saknas?', lov: ['sub-begrepp:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'add-metoder:talsorterna', moment: 'Talsorterna var för sig', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '64 + 25', svar: 89, form: 'tal', mellanled: true, led: '60 + 20 + 4 + 5 = 80 + 9 = 89' },
        { fraga: '378 + 456', svar: 834, form: 'tal', mellanled: true, led: '300 + 400 + 70 + 50 + 8 + 6 = 700 + 120 + 14 = 834' },
        { fraga: '6,8 + 5,7', svar: 12.5, form: 'tal', mellanled: true, led: '6 + 5 + 0,8 + 0,7 = 11 + 1,5 = 12,5' },
        { fraga: '23,47 + 8,96', svar: 32.43, form: 'tal', mellanled: true, led: '23 + 8 + 0,4 + 0,9 + 0,07 + 0,06 = 31 + 1,3 + 0,13 = 32,43' } ] },
    { nr: 2, lov: 'add-metoder:flytta-over', moment: 'Flytta över och räkna smart', rubrik: 'Beräkna med metoden flytta över. Skriv mellanleden.',
      delar: [
        { fraga: '99 + 36', svar: 135, form: 'tal', metodled: true, led: '100 + 35 = 135' },
        { fraga: '2 998 + 457', svar: 3455, form: 'tal', metodled: true, led: '3000 + 455 = 3455' },
        { fraga: '5,97 + 3,48', svar: 9.45, form: 'tal', metodled: true, led: '6 + 3,45 = 9,45' } ] },
    { nr: 3, lov: 'add-begrepp:rakna', moment: 'Flytta över och räkna smart', rubrik: 'Beräkna med tiokompisar och hundrakompisar. Skriv mellanleden.',
      delar: [
        { fraga: '25 + 38 + 75', svar: 138, form: 'tal', metodled: true, led: '25 + 75 + 38 = 100 + 38 = 138' },
        { fraga: '4,3 + 8,8 + 5,7', svar: 18.8, form: 'tal', metodled: true, led: '4,3 + 5,7 + 8,8 = 10 + 8,8 = 18,8' },
        { fraga: '1,25 + 3,6 + 0,75 + 2,4', svar: 8, form: 'tal', metodled: true, led: '1,25 + 0,75 + 3,6 + 2,4 = 2 + 6 = 8' } ] },
    { nr: 4, lov: 'sub-metoder:okaminska', moment: 'Öka och minska lika och addition bakifrån', rubrik: 'Beräkna med metoden öka och minska lika. Skriv mellanleden.',
      delar: [
        { fraga: '72 − 29', svar: 43, form: 'tal', metodled: true, led: '73 − 30 = 43' },
        { fraga: '634 − 297', svar: 337, form: 'tal', metodled: true, led: '637 − 300 = 337' },
        { fraga: '8,2 − 3,97', svar: 4.23, form: 'tal', metodled: true, led: '8,23 − 4 = 4,23' } ] },
    { nr: 5, lov: 'sub-metoder:bakifran', moment: 'Öka och minska lika och addition bakifrån', rubrik: 'Beräkna med metoden addition bakifrån. Skriv mellanleden.',
      delar: [
        { fraga: '302 − 296', svar: 6, form: 'tal', metodled: true, led: '4 + 2 = 6' },
        { fraga: '3 005 − 2 978', svar: 27, form: 'tal', metodled: true, led: '22 + 5 = 27' },
        { fraga: '7,02 − 6,87', svar: 0.15, form: 'tal', metodled: true, led: '0,13 + 0,02 = 0,15' } ] },
    { nr: 6, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,6 + 0,9', svar: 1.5, form: 'tal' },
        { fraga: '0,78 + 0,5', svar: 1.28, form: 'tal' },
        { fraga: '2,996 + 0,07', svar: 3.066, form: 'tal' } ] },
    { nr: 7, lov: 'sub-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '1 − 0,6', svar: 0.4, form: 'tal' },
        { fraga: '5 − 0,73', svar: 4.27, form: 'tal' },
        { fraga: '8,04 − 2,9', svar: 5.14, form: 'tal' } ] },
    { nr: 8, lov: 'sub-begrepp:rakna', moment: 'Vilket tal saknas?', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '64 + ☐ = 100', luckor: [36] },
        { fraga: '☐ − 3,25 = 6,5', luckor: [9.75] },
        { fraga: '5 000 − ☐ = 4 750,5', luckor: [249.5] } ] },
    { nr: 9, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Du vet att 358 + 427 = 785. Beräkna.',
      delar: [
        { fraga: '785 − 427', svar: 358, form: 'tal' },
        { fraga: '358 + 437', svar: 795, form: 'tal' },
        { fraga: '3,58 + 4,27', svar: 7.85, form: 'tal' } ] },
    { nr: 10, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Hitta felet.',
      delar: [
        { fraga: 'Alva räknar 0,5 + 0,5 = 0,10. Vilket är det rätta svaret?', svar: 1, form: 'tal', likhet: false },
        { fraga: 'Ella räknar 6,3 + 0,9 = 6,12. Vilket är det rätta svaret?', svar: 7.2, form: 'tal', likhet: false },
        { fraga: 'Noa räknar 4 − 0,25 = 4,25. Vilket är det rätta svaret?', svar: 3.75, form: 'tal', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-2-b', namn: 'Addition och subtraktion', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 2 Addition och subtraktion',
  kortTitel: 'Addition och subtraktion · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 2 Addition och subtraktion, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-2-addsub-B.md
  moment: [
    { namn: 'Talsorterna var för sig', lov: ['add-metoder:talsorterna'] },
    { namn: 'Flytta över och räkna smart', lov: ['add-metoder:flytta-over', 'add-begrepp:rakna'] },
    { namn: 'Öka och minska lika och addition bakifrån', lov: ['sub-metoder:okaminska', 'sub-metoder:bakifran'] },
    { namn: 'Huvudräkning med decimaltal', lov: ['add-rakna:rakna', 'sub-rakna:rakna'] },
    { namn: 'Vilket tal saknas?', lov: ['sub-begrepp:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'add-metoder:talsorterna', moment: 'Talsorterna var för sig', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '53 + 34', svar: 87, form: 'tal', mellanled: true, led: '50 + 30 + 3 + 4 = 80 + 7 = 87' },
        { fraga: '467 + 285', svar: 752, form: 'tal', mellanled: true, led: '400 + 200 + 60 + 80 + 7 + 5 = 600 + 140 + 12 = 752' },
        { fraga: '7,6 + 4,9', svar: 12.5, form: 'tal', mellanled: true, led: '7 + 4 + 0,6 + 0,9 = 11 + 1,5 = 12,5' },
        { fraga: '34,58 + 7,85', svar: 42.43, form: 'tal', mellanled: true, led: '34 + 7 + 0,5 + 0,8 + 0,08 + 0,05 = 41 + 1,3 + 0,13 = 42,43' } ] },
    { nr: 2, lov: 'add-metoder:flytta-over', moment: 'Flytta över och räkna smart', rubrik: 'Beräkna med metoden flytta över. Skriv mellanleden.',
      delar: [
        { fraga: '98 + 47', svar: 145, form: 'tal', metodled: true, led: '100 + 45 = 145' },
        { fraga: '3 997 + 268', svar: 4265, form: 'tal', metodled: true, led: '4000 + 265 = 4265' },
        { fraga: '7,98 + 4,36', svar: 12.34, form: 'tal', metodled: true, led: '8 + 4,34 = 12,34' } ] },
    { nr: 3, lov: 'add-begrepp:rakna', moment: 'Flytta över och räkna smart', rubrik: 'Beräkna med tiokompisar och hundrakompisar. Skriv mellanleden.',
      delar: [
        { fraga: '35 + 46 + 65', svar: 146, form: 'tal', metodled: true, led: '35 + 65 + 46 = 100 + 46 = 146' },
        { fraga: '3,6 + 9,7 + 6,4', svar: 19.7, form: 'tal', metodled: true, led: '3,6 + 6,4 + 9,7 = 10 + 9,7 = 19,7' },
        { fraga: '2,35 + 4,8 + 0,65 + 1,2', svar: 9, form: 'tal', metodled: true, led: '2,35 + 0,65 + 4,8 + 1,2 = 3 + 6 = 9' } ] },
    { nr: 4, lov: 'sub-metoder:okaminska', moment: 'Öka och minska lika och addition bakifrån', rubrik: 'Beräkna med metoden öka och minska lika. Skriv mellanleden.',
      delar: [
        { fraga: '91 − 38', svar: 53, form: 'tal', metodled: true, led: '93 − 40 = 53' },
        { fraga: '825 − 396', svar: 429, form: 'tal', metodled: true, led: '829 − 400 = 429' },
        { fraga: '9,4 − 5,98', svar: 3.42, form: 'tal', metodled: true, led: '9,42 − 6 = 3,42' } ] },
    { nr: 5, lov: 'sub-metoder:bakifran', moment: 'Öka och minska lika och addition bakifrån', rubrik: 'Beräkna med metoden addition bakifrån. Skriv mellanleden.',
      delar: [
        { fraga: '504 − 497', svar: 7, form: 'tal', metodled: true, led: '3 + 4 = 7' },
        { fraga: '6 003 − 5 984', svar: 19, form: 'tal', metodled: true, led: '16 + 3 = 19' },
        { fraga: '9,03 − 8,76', svar: 0.27, form: 'tal', metodled: true, led: '0,24 + 0,03 = 0,27' } ] },
    { nr: 6, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,8 + 0,5', svar: 1.3, form: 'tal' },
        { fraga: '0,64 + 0,7', svar: 1.34, form: 'tal' },
        { fraga: '4,995 + 0,08', svar: 5.075, form: 'tal' } ] },
    { nr: 7, lov: 'sub-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '1 − 0,8', svar: 0.2, form: 'tal' },
        { fraga: '8 − 0,46', svar: 7.54, form: 'tal' },
        { fraga: '6,03 − 3,7', svar: 2.33, form: 'tal' } ] },
    { nr: 8, lov: 'sub-begrepp:rakna', moment: 'Vilket tal saknas?', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '27 + ☐ = 100', luckor: [73] },
        { fraga: '☐ − 4,75 = 3,5', luckor: [8.25] },
        { fraga: '3 000 − ☐ = 2 840,5', luckor: [159.5] } ] },
    { nr: 9, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Du vet att 469 + 316 = 785. Beräkna.',
      delar: [
        { fraga: '785 − 316', svar: 469, form: 'tal' },
        { fraga: '479 + 316', svar: 795, form: 'tal' },
        { fraga: '4,69 + 3,16', svar: 7.85, form: 'tal' } ] },
    { nr: 10, lov: 'add-rakna:rakna', moment: 'Huvudräkning med decimaltal', rubrik: 'Hitta felet.',
      delar: [
        { fraga: 'Alva räknar 0,4 + 0,6 = 0,10. Vilket är det rätta svaret?', svar: 1, form: 'tal', likhet: false },
        { fraga: 'Ella räknar 5,4 + 0,8 = 5,12. Vilket är det rätta svaret?', svar: 6.2, form: 'tal', likhet: false },
        { fraga: 'Noa räknar 6 − 0,75 = 6,75. Vilket är det rätta svaret?', svar: 5.25, form: 'tal', likhet: false } ] }
  ]
});
