/* ak8-tp-proc-8.js — TERMINSPROVET ÅK 8, Procent, bok 8 "Förändringsfaktor", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-8-a och ak8-tp-proc-8-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-8-forandringsfaktor.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   PROCENT I RUTAN (KONVENTIONER "PROCENT I FRIA RUTAN, ÅK 8"): procent: true — "p %" läses som p/100 i kedjan, formen
   procent (svaret med procenttecken; rätt värde i fel form är fel, med besked), ≈ i kedjan med avrundningsregeln och
   "…" som miniräknarens avkortade visning. Rättningen följer facits märkning: form, enhet (svarEnhet), metodled: true →
   metodledsregeln (fragaUttryck: frågans uttryck, inget metodled), "n decimaler, avrundningsregeln" → decimaler (i
   formen procent: procenttalets decimaler), markera, radform ekvation → rader (EkvRattare, som Algebra), enhet
   procentenheter → procentenheter (5 % − 3 % = 2 godtas, svaret utan %). led: facits kedja.
   Lästal i två led (etikettrutor) loggar ett försök per ruta (forsokPerRuta). miniraknare, keypadOps,
   keypadBokstaver och potenser står som bokens innehållsfil säger. */
Repprov.registrera({
  id: 'ak8-tp-proc-8-a', namn: 'Förändringsfaktor', titel: 'Plugg till slutprov åk 8 · Procent · 8 Förändringsfaktor',
  kortTitel: 'Förändringsfaktor · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 8 Förändringsfaktor, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-8-forandringsfaktor.md
  moment: [
    { namn: 'Förändringsfaktor', lov: ['proc-forandringsfaktor:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Skriv förändringsfaktorn. Skriv mellanleden.',
      delar: [
        { fraga: 'Ett pris höjs med 20 %. Vilken är förändringsfaktorn?', svar: 1.2, visa: '1,2', form: 'decimalform', metodled: true, led: '100 % + 20 % = 120 % = 1,2', likhet: false },
        { fraga: 'Ett pris sänks med 15 %. Vilken är förändringsfaktorn?', svar: 0.85, visa: '0,85', form: 'decimalform', metodled: true, led: '100 % − 15 % = 85 % = 0,85', likhet: false },
        { fraga: 'Ett pris höjs med 4,5 %. Vilken är förändringsfaktorn?', svar: 1.045, visa: '1,045', form: 'decimalform', metodled: true, led: '100 % + 4,5 % = 104,5 % = 1,045', likhet: false },
        { fraga: 'Ett pris sänks med 8 %. Vilken är förändringsfaktorn?', svar: 0.92, visa: '0,92', form: 'decimalform', metodled: true, led: '100 % − 8 % = 92 % = 0,92', likhet: false } ] },
    { nr: 2, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Förändringsfaktorn är 0,8. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset sänkts?', fraga: 'Nya priset:', svar: 0.8, visa: '80 %', form: 'procent', metodled: true, led: '0,8 = 80 %' },
        { delBokstav: '', fraga: 'Sänkningen:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '100 % − 80 % = 20 %' },
        { delBokstav: 'b', deltext: 'Förändringsfaktorn är 1,35. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset höjts?', fraga: 'Nya priset:', svar: 1.35, visa: '135 %', form: 'procent', metodled: true, led: '1,35 = 135 %' },
        { delBokstav: '', fraga: 'Höjningen:', svar: 0.35, visa: '35 %', form: 'procent', metodled: true, led: '135 % − 100 % = 35 %' },
        { delBokstav: 'c', deltext: 'Förändringsfaktorn är 0,96. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset sänkts?', fraga: 'Nya priset:', svar: 0.96, visa: '96 %', form: 'procent', metodled: true, led: '0,96 = 96 %' },
        { delBokstav: '', fraga: 'Sänkningen:', svar: 0.04, visa: '4 %', form: 'procent', metodled: true, led: '100 % − 96 % = 4 %' } ] },
    { nr: 3, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Ett pris höjs först med 10 % och sedan med 30 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?', fraga: 'Förändringsfaktorn:', svar: 1.43, visa: '1,43', form: 'decimalform', metodled: true, led: '1,1 · 1,3 = 1,43' },
        { delBokstav: '', fraga: 'Höjningen totalt:', svar: 0.43, visa: '43 %', form: 'procent', metodled: true, led: '143 % − 100 % = 43 %' },
        { delBokstav: 'b', deltext: 'Ett pris sänks två gånger med 10 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?', fraga: 'Förändringsfaktorn:', svar: 0.81, visa: '0,81', form: 'decimalform', metodled: true, led: '0,9 · 0,9 = 0,81' },
        { delBokstav: '', fraga: 'Sänkningen totalt:', svar: 0.19, visa: '19 %', form: 'procent', metodled: true, led: '100 % − 81 % = 19 %' },
        { delBokstav: 'c', deltext: 'Ett pris höjs först med 25 % och sänks sedan med 20 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?', fraga: 'Förändringsfaktorn:', svar: 1, visa: '1', form: 'decimalform', metodled: true, led: '1,25 · 0,8 = 1' },
        { delBokstav: '', fraga: 'Förändringen totalt:', svar: 0, visa: '0 %', form: 'procent', metodled: true, led: '100 % − 100 % = 0 %' } ] },
    { nr: 4, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Använd förändringsfaktorn. Skriv uträkningen.',
      delar: [
        { fraga: 'En jacka kostar 450 kr. Priset höjs med 12 %. Vad blir det nya priset?', svar: 504, visa: '504', form: 'tal', metodled: true, led: '1,12 · 450 = 504', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'En cykel kostar 3 780 kr. Den säljs med 35 % rabatt. Vad blir det nya priset?', svar: 2457, visa: '2 457', form: 'tal', metodled: true, led: '0,65 · 3 780 = 2 457', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Efter en höjning med 25 % kostar en väska 650 kr. Vad kostade den före höjningen?', svar: 520, visa: '520', form: 'tal', metodled: true, led: '650/1,25 = 520', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Ett pris med 25 % moms är 1 249 kr. Vad är priset utan moms?', svar: 999.2, visa: '999,2', form: 'tal', metodled: true, led: '1 249/1,25 = 999,2', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Priset höjdes från 240 kr till 282 kr. Vilken är förändringsfaktorn, och hur många procent är förändringen?', fraga: 'Förändringsfaktorn:', svar: 1.175, visa: '1,175', form: 'decimalform', metodled: true, led: '282/240 = 1,175' },
        { delBokstav: '', fraga: 'Höjningen:', svar: 0.175, visa: '17,5 %', form: 'procent', metodled: true, led: '117,5 % − 100 % = 17,5 %' },
        { delBokstav: 'b', deltext: 'Priset sänktes från 380 kr till 323 kr. Vilken är förändringsfaktorn, och hur många procent är förändringen?', fraga: 'Förändringsfaktorn:', svar: 0.85, visa: '0,85', form: 'decimalform', metodled: true, led: '323/380 = 0,85' },
        { delBokstav: '', fraga: 'Sänkningen:', svar: 0.15, visa: '15 %', form: 'procent', metodled: true, led: '100 % − 85 % = 15 %' },
        { delBokstav: 'c', deltext: 'Antalet besökare ökade från 150 till 390. Vilken är förändringsfaktorn, och hur många procent är förändringen?', fraga: 'Förändringsfaktorn:', svar: 2.6, visa: '2,6', form: 'decimalform', metodled: true, led: '390/150 = 2,6' },
        { delBokstav: '', fraga: 'Höjningen:', svar: 1.6, visa: '160 %', form: 'procent', metodled: true, led: '260 % − 100 % = 160 %' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-8-b', namn: 'Förändringsfaktor', titel: 'Plugg till slutprov åk 8 · Procent · 8 Förändringsfaktor',
  kortTitel: 'Förändringsfaktor · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 8 Förändringsfaktor, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-8-forandringsfaktor-B.md
  moment: [
    { namn: 'Förändringsfaktor', lov: ['proc-forandringsfaktor:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Skriv förändringsfaktorn. Skriv mellanleden.',
      delar: [
        { fraga: 'Ett pris höjs med 30 %. Vilken är förändringsfaktorn?', svar: 1.3, visa: '1,3', form: 'decimalform', metodled: true, led: '100 % + 30 % = 130 % = 1,3', likhet: false },
        { fraga: 'Ett pris sänks med 25 %. Vilken är förändringsfaktorn?', svar: 0.75, visa: '0,75', form: 'decimalform', metodled: true, led: '100 % − 25 % = 75 % = 0,75', likhet: false },
        { fraga: 'Ett pris höjs med 2,5 %. Vilken är förändringsfaktorn?', svar: 1.025, visa: '1,025', form: 'decimalform', metodled: true, led: '100 % + 2,5 % = 102,5 % = 1,025', likhet: false },
        { fraga: 'Ett pris sänks med 6 %. Vilken är förändringsfaktorn?', svar: 0.94, visa: '0,94', form: 'decimalform', metodled: true, led: '100 % − 6 % = 94 % = 0,94', likhet: false } ] },
    { nr: 2, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Förändringsfaktorn är 0,7. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset sänkts?', fraga: 'Nya priset:', svar: 0.7, visa: '70 %', form: 'procent', metodled: true, led: '0,7 = 70 %' },
        { delBokstav: '', fraga: 'Sänkningen:', svar: 0.3, visa: '30 %', form: 'procent', metodled: true, led: '100 % − 70 % = 30 %' },
        { delBokstav: 'b', deltext: 'Förändringsfaktorn är 1,45. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset höjts?', fraga: 'Nya priset:', svar: 1.45, visa: '145 %', form: 'procent', metodled: true, led: '1,45 = 145 %' },
        { delBokstav: '', fraga: 'Höjningen:', svar: 0.45, visa: '45 %', form: 'procent', metodled: true, led: '145 % − 100 % = 45 %' },
        { delBokstav: 'c', deltext: 'Förändringsfaktorn är 0,93. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset sänkts?', fraga: 'Nya priset:', svar: 0.93, visa: '93 %', form: 'procent', metodled: true, led: '0,93 = 93 %' },
        { delBokstav: '', fraga: 'Sänkningen:', svar: 0.07, visa: '7 %', form: 'procent', metodled: true, led: '100 % − 93 % = 7 %' } ] },
    { nr: 3, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Ett pris höjs först med 20 % och sedan med 10 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?', fraga: 'Förändringsfaktorn:', svar: 1.32, visa: '1,32', form: 'decimalform', metodled: true, led: '1,2 · 1,1 = 1,32' },
        { delBokstav: '', fraga: 'Höjningen totalt:', svar: 0.32, visa: '32 %', form: 'procent', metodled: true, led: '132 % − 100 % = 32 %' },
        { delBokstav: 'b', deltext: 'Ett pris sänks två gånger med 20 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?', fraga: 'Förändringsfaktorn:', svar: 0.64, visa: '0,64', form: 'decimalform', metodled: true, led: '0,8 · 0,8 = 0,64' },
        { delBokstav: '', fraga: 'Sänkningen totalt:', svar: 0.36, visa: '36 %', form: 'procent', metodled: true, led: '100 % − 64 % = 36 %' },
        { delBokstav: 'c', deltext: 'Ett pris höjs först med 50 % och sänks sedan med 40 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?', fraga: 'Förändringsfaktorn:', svar: 0.9, visa: '0,9', form: 'decimalform', metodled: true, led: '1,5 · 0,6 = 0,9' },
        { delBokstav: '', fraga: 'Sänkningen totalt:', svar: 0.1, visa: '10 %', form: 'procent', metodled: true, led: '100 % − 90 % = 10 %' } ] },
    { nr: 4, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Använd förändringsfaktorn. Skriv uträkningen.',
      delar: [
        { fraga: 'En väska kostar 650 kr. Priset höjs med 14 %. Vad blir det nya priset?', svar: 741, visa: '741', form: 'tal', metodled: true, led: '1,14 · 650 = 741', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'En soffa kostar 4 260 kr. Den säljs med 45 % rabatt. Vad blir det nya priset?', svar: 2343, visa: '2 343', form: 'tal', metodled: true, led: '0,55 · 4 260 = 2 343', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Efter en höjning med 25 % kostar en lampa 875 kr. Vad kostade den före höjningen?', svar: 700, visa: '700', form: 'tal', metodled: true, led: '875/1,25 = 700', enhet: 'kr', svarEnhet: 'kr', likhet: false },
        { fraga: 'Ett pris med 25 % moms är 1 499 kr. Vad är priset utan moms?', svar: 1199.2, visa: '1 199,2', form: 'tal', metodled: true, led: '1 499/1,25 = 1 199,2', enhet: 'kr', svarEnhet: 'kr', likhet: false } ] },
    { nr: 5, lov: 'proc-forandringsfaktor:rakna', moment: 'Förändringsfaktor', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Priset höjdes från 260 kr till 299 kr. Vilken är förändringsfaktorn, och hur många procent är förändringen?', fraga: 'Förändringsfaktorn:', svar: 1.15, visa: '1,15', form: 'decimalform', metodled: true, led: '299/260 = 1,15' },
        { delBokstav: '', fraga: 'Höjningen:', svar: 0.15, visa: '15 %', form: 'procent', metodled: true, led: '115 % − 100 % = 15 %' },
        { delBokstav: 'b', deltext: 'Priset sänktes från 420 kr till 336 kr. Vilken är förändringsfaktorn, och hur många procent är förändringen?', fraga: 'Förändringsfaktorn:', svar: 0.8, visa: '0,8', form: 'decimalform', metodled: true, led: '336/420 = 0,8' },
        { delBokstav: '', fraga: 'Sänkningen:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '100 % − 80 % = 20 %' },
        { delBokstav: 'c', deltext: 'Antalet besökare ökade från 120 till 336. Vilken är förändringsfaktorn, och hur många procent är förändringen?', fraga: 'Förändringsfaktorn:', svar: 2.8, visa: '2,8', form: 'decimalform', metodled: true, led: '336/120 = 2,8' },
        { delBokstav: '', fraga: 'Höjningen:', svar: 1.8, visa: '180 %', form: 'procent', metodled: true, led: '280 % − 100 % = 180 %' } ] }
  ]
});
