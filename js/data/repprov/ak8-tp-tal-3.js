/* ak8-tp-tal-3.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 3 "Multiplikation och division", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-3-a och ak8-tp-tal-3-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-3-multdiv.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-3-a', namn: 'Multiplikation och division', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 3 Multiplikation och division',
  kortTitel: 'Multiplikation och division · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 3 Multiplikation och division, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-3-multdiv.md
  moment: [
    { namn: 'Talsorterna var för sig och dubbla och halvera', lov: ['mult-metoder:talsorterna', 'mult-metoder:dubbla'] },
    { namn: 'Multiplikation och division med 10, 100 och 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] },
    { namn: 'Stora tal', lov: ['mult-rakna:stora', 'div-rakna:stora'] },
    { namn: 'Små tal', lov: ['mult-rakna:sma', 'div-rakna:sma'] },
    { namn: 'Stora och små tal', lov: ['mult-rakna:storasma', 'div-rakna:storasma'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'mult-metoder:talsorterna', moment: 'Talsorterna var för sig och dubbla och halvera', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '3 · 23', svar: 69, form: 'tal', mellanled: true, led: '3 · 20 + 3 · 3 = 60 + 9 = 69' },
        { fraga: '8 · 67', svar: 536, form: 'tal', mellanled: true, led: '8 · 60 + 8 · 7 = 480 + 56 = 536' },
        { fraga: '6 · 4,8', svar: 28.8, form: 'tal', mellanled: true, led: '6 · 4 + 6 · 0,8 = 24 + 4,8 = 28,8' },
        { fraga: '7 · 3,46', svar: 24.22, form: 'tal', mellanled: true, led: '7 · 3 + 7 · 0,4 + 7 · 0,06 = 21 + 2,8 + 0,42 = 24,22' } ] },
    { nr: 2, lov: 'mult-metoder:dubbla', moment: 'Talsorterna var för sig och dubbla och halvera', rubrik: 'Beräkna med metoden dubbla och halvera. Skriv mellanleden.',
      delar: [
        { fraga: '5 · 58', svar: 290, form: 'tal', metodled: true, led: '10 · 29 = 290' },
        { fraga: '25 · 68', svar: 1700, form: 'tal', metodled: true, led: '50 · 34 = 100 · 17 = 1700' },
        { fraga: '2,5 · 64', svar: 160, form: 'tal', metodled: true, led: '5 · 32 = 10 · 16 = 160' } ] },
    { nr: 3, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '10 · 4,6', svar: 46, form: 'tal' },
        { fraga: '1000 · 0,0807', svar: 80.7, form: 'tal' },
        { fraga: '100 · 0,00305', svar: 0.305, form: 'tal' } ] },
    { nr: 4, lov: 'div-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '58 / 10', svar: 5.8, form: 'tal' },
        { fraga: '3,6 / 100', svar: 0.036, form: 'tal' },
        { fraga: '0,9 / 1000', svar: 0.0009, form: 'tal' } ] },
    { nr: 5, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ · 10 = 73', luckor: [7.3] },
        { fraga: '560 / ☐ = 0,56', luckor: [1000] },
        { fraga: '☐ / 100 = 0,0042', luckor: [0.42] } ] },
    { nr: 6, lov: 'mult-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '20 · 900', svar: 18000, form: 'tal', mellanled: true, led: '2 · 9 · 1000 = 18 000' },
        { fraga: '70 · 2 500', svar: 175000, form: 'tal', mellanled: true, led: '7 · 25 · 1000 = 175 000' },
        { fraga: '2 500 · 1 200', svar: 3000000, form: 'tal', mellanled: true, led: '25 · 12 · 10 000 = 3 000 000' } ] },
    { nr: 7, lov: 'div-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '9 000 / 30', svar: 300, form: 'tal', metodled: true, led: '900 / 3 = 300' },
        { fraga: '84 000 / 120', svar: 700, form: 'tal', metodled: true, led: '8 400 / 12 = 700' },
        { fraga: '1 350 000 / 4 500', svar: 300, form: 'tal', metodled: true, led: '13 500 / 45 = 300' } ] },
    { nr: 8, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,2 · 4', svar: 0.8, form: 'tal' },
        { fraga: '0,07 · 0,9', svar: 0.063, form: 'tal' },
        { fraga: '1,5 · 0,3', svar: 0.45, form: 'tal' },
        { fraga: '0,025 · 0,04', svar: 0.001, form: 'tal' } ] },
    { nr: 9, lov: 'div-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '8 / 0,2', svar: 40, form: 'tal', metodled: true, led: '80 / 2 = 40' },
        { fraga: '5,6 / 0,07', svar: 80, form: 'tal', metodled: true, led: '560 / 7 = 80' },
        { fraga: '0,95 / 5', svar: 0.19, form: 'tal', mellanled: true, led: '0,9 / 5 + 0,05 / 5 = 0,18 + 0,01 = 0,19' },
        { fraga: '0,072 / 0,008', svar: 9, form: 'tal', metodled: true, led: '72 / 8 = 9' } ] },
    { nr: 10, lov: 'mult-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '700 · 0,3', svar: 210, form: 'tal', mellanled: true, led: '7 · 100 · 3 · 0,1 = 210' },
        { fraga: '9 000 · 0,04', svar: 360, form: 'tal', mellanled: true, led: '9 · 1000 · 4 · 0,01 = 360' },
        { fraga: '0,0035 · 40 000', svar: 140, form: 'tal', mellanled: true, led: '35 · 0,0001 · 4 · 10 000 = 140' } ] },
    { nr: 11, lov: 'div-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '4 / 0,1', svar: 40, form: 'tal', metodled: true, led: '40 / 1 = 40' },
        { fraga: '1 500 / 0,03', svar: 50000, form: 'tal', metodled: true, led: '150 000 / 3 = 50 000' },
        { fraga: '0,48 / 600', svar: 0.0008, form: 'tal', metodled: true, led: '0,0048 / 6 = 0,0008' } ] },
    { nr: 12, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Du vet att 47 · 23 = 1 081. Beräkna.',
      delar: [
        { fraga: '23 · 47', svar: 1081, form: 'tal' },
        { fraga: '4,7 · 23', svar: 108.1, form: 'tal' },
        { fraga: '1 081 / 47', svar: 23, form: 'tal' },
        { fraga: '10,81 / 2,3', svar: 4.7, form: 'tal' } ] },
    { nr: 13, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Hitta felet.',
      delar: [
        { fraga: 'Leo räknar 0,4 · 2 = 0,08. Vilket är det rätta svaret?', svar: 0.8, form: 'tal', likhet: false },
        { fraga: 'Leo räknar 0,3 · 0,5 = 1,5. Vilket är det rätta svaret?', svar: 0.15, form: 'tal', likhet: false },
        { fraga: 'Leo räknar 2,4 / 0,6 = 0,4. Vilket är det rätta svaret?', svar: 4, form: 'tal', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-3-b', namn: 'Multiplikation och division', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 3 Multiplikation och division',
  kortTitel: 'Multiplikation och division · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 3 Multiplikation och division, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-3-multdiv-B.md
  moment: [
    { namn: 'Talsorterna var för sig och dubbla och halvera', lov: ['mult-metoder:talsorterna', 'mult-metoder:dubbla'] },
    { namn: 'Multiplikation och division med 10, 100 och 1000', lov: ['mult-rakna:pow10', 'div-rakna:pow10'] },
    { namn: 'Stora tal', lov: ['mult-rakna:stora', 'div-rakna:stora'] },
    { namn: 'Små tal', lov: ['mult-rakna:sma', 'div-rakna:sma'] },
    { namn: 'Stora och små tal', lov: ['mult-rakna:storasma', 'div-rakna:storasma'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'mult-metoder:talsorterna', moment: 'Talsorterna var för sig och dubbla och halvera', rubrik: 'Beräkna med talsorterna var för sig. Skriv mellanleden.',
      delar: [
        { fraga: '2 · 34', svar: 68, form: 'tal', mellanled: true, led: '2 · 30 + 2 · 4 = 60 + 8 = 68' },
        { fraga: '7 · 58', svar: 406, form: 'tal', mellanled: true, led: '7 · 50 + 7 · 8 = 350 + 56 = 406' },
        { fraga: '8 · 3,7', svar: 29.6, form: 'tal', mellanled: true, led: '8 · 3 + 8 · 0,7 = 24 + 5,6 = 29,6' },
        { fraga: '6 · 5,27', svar: 31.62, form: 'tal', mellanled: true, led: '6 · 5 + 6 · 0,2 + 6 · 0,07 = 30 + 1,2 + 0,42 = 31,62' } ] },
    { nr: 2, lov: 'mult-metoder:dubbla', moment: 'Talsorterna var för sig och dubbla och halvera', rubrik: 'Beräkna med metoden dubbla och halvera. Skriv mellanleden.',
      delar: [
        { fraga: '5 · 54', svar: 270, form: 'tal', metodled: true, led: '10 · 27 = 270' },
        { fraga: '25 · 76', svar: 1900, form: 'tal', metodled: true, led: '50 · 38 = 100 · 19 = 1900' },
        { fraga: '1,5 · 48', svar: 72, form: 'tal', metodled: true, led: '3 · 24 = 72' } ] },
    { nr: 3, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '10 · 3,8', svar: 38, form: 'tal' },
        { fraga: '1000 · 0,0609', svar: 60.9, form: 'tal' },
        { fraga: '100 · 0,00407', svar: 0.407, form: 'tal' } ] },
    { nr: 4, lov: 'div-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Beräkna.',
      delar: [
        { fraga: '67 / 10', svar: 6.7, form: 'tal' },
        { fraga: '4,2 / 100', svar: 0.042, form: 'tal' },
        { fraga: '0,7 / 1000', svar: 0.0007, form: 'tal' } ] },
    { nr: 5, lov: 'mult-rakna:pow10', moment: 'Multiplikation och division med 10, 100 och 1000', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '☐ · 10 = 86', luckor: [8.6] },
        { fraga: '730 / ☐ = 0,73', luckor: [1000] },
        { fraga: '☐ / 100 = 0,0058', luckor: [0.58] } ] },
    { nr: 6, lov: 'mult-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '30 · 200', svar: 6000, form: 'tal', mellanled: true, led: '3 · 2 · 1000 = 6000' },
        { fraga: '80 · 4 500', svar: 360000, form: 'tal', mellanled: true, led: '8 · 45 · 1000 = 360 000' },
        { fraga: '1 500 · 1 400', svar: 2100000, form: 'tal', mellanled: true, led: '15 · 14 · 10 000 = 2 100 000' } ] },
    { nr: 7, lov: 'div-rakna:stora', moment: 'Stora tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '12 000 / 40', svar: 300, form: 'tal', metodled: true, led: '1 200 / 4 = 300' },
        { fraga: '96 000 / 160', svar: 600, form: 'tal', metodled: true, led: '9 600 / 16 = 600' },
        { fraga: '1 440 000 / 3 600', svar: 400, form: 'tal', metodled: true, led: '14 400 / 36 = 400' } ] },
    { nr: 8, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna.',
      delar: [
        { fraga: '0,1 · 7', svar: 0.7, form: 'tal' },
        { fraga: '0,09 · 0,8', svar: 0.072, form: 'tal' },
        { fraga: '2,5 · 0,3', svar: 0.75, form: 'tal' },
        { fraga: '0,075 · 0,04', svar: 0.003, form: 'tal' } ] },
    { nr: 9, lov: 'div-rakna:sma', moment: 'Små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '12 / 0,3', svar: 40, form: 'tal', metodled: true, led: '120 / 3 = 40' },
        { fraga: '7,2 / 0,09', svar: 80, form: 'tal', metodled: true, led: '720 / 9 = 80' },
        { fraga: '0,96 / 6', svar: 0.16, form: 'tal', mellanled: true, led: '0,6 / 6 + 0,36 / 6 = 0,1 + 0,06 = 0,16' },
        { fraga: '0,054 / 0,006', svar: 9, form: 'tal', metodled: true, led: '54 / 6 = 9' } ] },
    { nr: 10, lov: 'mult-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '700 · 0,2', svar: 140, form: 'tal', mellanled: true, led: '7 · 100 · 2 · 0,1 = 140' },
        { fraga: '8 000 · 0,07', svar: 560, form: 'tal', mellanled: true, led: '8 · 1000 · 7 · 0,01 = 560' },
        { fraga: '0,0025 · 60 000', svar: 150, form: 'tal', mellanled: true, led: '25 · 0,0001 · 6 · 10 000 = 150' } ] },
    { nr: 11, lov: 'div-rakna:storasma', moment: 'Stora och små tal', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: '3 / 0,1', svar: 30, form: 'tal', metodled: true, led: '30 / 1 = 30' },
        { fraga: '1 400 / 0,02', svar: 70000, form: 'tal', metodled: true, led: '140 000 / 2 = 70 000' },
        { fraga: '0,35 / 700', svar: 0.0005, form: 'tal', metodled: true, led: '0,0035 / 7 = 0,0005' } ] },
    { nr: 12, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Du vet att 38 · 27 = 1 026. Beräkna.',
      delar: [
        { fraga: '27 · 38', svar: 1026, form: 'tal' },
        { fraga: '3,8 · 27', svar: 102.6, form: 'tal' },
        { fraga: '1 026 / 38', svar: 27, form: 'tal' },
        { fraga: '10,26 / 2,7', svar: 3.8, form: 'tal' } ] },
    { nr: 13, lov: 'mult-rakna:sma', moment: 'Små tal', rubrik: 'Hitta felet.',
      delar: [
        { fraga: 'Leo räknar 0,3 · 3 = 0,09. Vilket är det rätta svaret?', svar: 0.9, form: 'tal', likhet: false },
        { fraga: 'Leo räknar 0,2 · 0,7 = 1,4. Vilket är det rätta svaret?', svar: 0.14, form: 'tal', likhet: false },
        { fraga: 'Leo räknar 3,2 / 0,8 = 0,4. Vilket är det rätta svaret?', svar: 4, form: 'tal', likhet: false } ] }
  ]
});
