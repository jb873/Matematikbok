/* ak8-tp-proc-5.js — TERMINSPROVET ÅK 8, Procent, bok 5 "Problemlösning", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-5-a och ak8-tp-proc-5-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-5-problemlosning.md (A) och -B.md (B), kontrollräknade, ordagrant:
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
  id: 'ak8-tp-proc-5-a', namn: 'Problemlösning', titel: 'Plugg till slutprov åk 8 · Procent · 5 Problemlösning med miniräknare',
  kortTitel: 'Problemlösning · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 5 Problemlösning, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%', '≈'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-5-problemlosning.md
  moment: [
    { namn: 'Procentuell förändring', lov: ['proc-andelen:rakna'] },
    { namn: 'Upprepade förändringar', lov: ['proc-delen:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', forsokPerRuta: true,
      delar: [
        { fraga: 'Hur många procent är 168 av 120?', svar: 1.4, visa: '140 %', form: 'procent', metodled: true, led: '168/120 = 140/100 = 140 %', likhet: false },
        { fraga: 'En vara kostade 85 kr. Nu kostar den 102 kr. Hur många procent av det gamla priset är det nya priset?', svar: 1.2, visa: '120 %', form: 'procent', metodled: true, led: '102/85 = 120/100 = 120 %', likhet: false },
        { delBokstav: 'c', deltext: 'Hur många procent mer är 196 än 140?', fraga: 'Skillnaden:', svar: 56, visa: '56', form: 'tal', metodled: true, led: '196 − 140 = 56' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.4, visa: '40 %', form: 'procent', metodled: true, led: '56/140 = 40/100 = 40 %' },
        { delBokstav: 'd', deltext: 'En planta var 14 cm. Nu är den 37 cm. Hur många procent längre är den nu? Svara med en decimal.', fraga: 'Skillnaden:', svar: 23, visa: '23', form: 'tal', metodled: true, led: '37 − 14 = 23', enhet: 'cm', svarEnhet: 'cm' },
        { delBokstav: '', fraga: 'Procent:', svar: 1.643, visa: '164,3 %', form: 'procent', decimaler: 1, metodled: true, led: '23/14 ≈ 1,643 = 164,3 %' } ] },
    { nr: 2, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Antalet besökare ökade från 240 till 612. Hur många procent ökade antalet?', fraga: 'Ökningen:', svar: 372, visa: '372', form: 'tal', metodled: true, led: '612 − 240 = 372' },
        { delBokstav: '', fraga: 'Procent:', svar: 1.55, visa: '155 %', form: 'procent', metodled: true, led: '372/240 = 155 %' },
        { delBokstav: 'b', deltext: 'Priset på en aktie steg från 45 kr till tre gånger så mycket. Hur många procent steg priset?', fraga: 'Ökningen:', svar: 90, visa: '90', form: 'tal', metodled: true, led: '135 − 45 = 90', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 2, visa: '200 %', form: 'procent', metodled: true, led: '90/45 = 200 %' },
        { delBokstav: 'c', deltext: 'Antalet följare ökade från 1 250 till 4 380. Hur många procent ökade antalet? Svara med en decimal.', fraga: 'Ökningen:', svar: 3130, visa: '3 130', form: 'tal', metodled: true, led: '4 380 − 1 250 = 3 130' },
        { delBokstav: '', fraga: 'Procent:', svar: 2.504, visa: '250,4 %', form: 'procent', decimaler: 1, metodled: true, led: '3 130/1 250 ≈ 2,504 = 250,4 %' } ] },
    { nr: 3, lov: 'proc-delen:rakna', moment: 'Upprepade förändringar', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En jacka kostar 800 kr. Priset höjs med 10 %, och sedan sänks det nya priset med 10 %. Vad kostar jackan då?', fraga: 'Efter höjningen:', svar: 880, visa: '880', form: 'tal', metodled: true, led: '800 + 0,1 · 800 = 800 + 80 = 880', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Efter sänkningen:', svar: 792, visa: '792', form: 'tal', metodled: true, led: '880 − 0,1 · 880 = 880 − 88 = 792', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'En cykel kostar 1 250 kr. Priset sänks med 20 %, och sedan sänks det nya priset med 15 %. Vad kostar cykeln då, och hur många procent har priset sänkts totalt?', fraga: 'Efter den första sänkningen:', svar: 1000, visa: '1 000', form: 'tal', metodled: true, led: '1 250 − 0,2 · 1 250 = 1 250 − 250 = 1 000', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Efter den andra sänkningen:', svar: 850, visa: '850', form: 'tal', metodled: true, led: '1 000 − 0,15 · 1 000 = 1 000 − 150 = 850', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Sänkningen totalt:', svar: 0.32, visa: '32 %', form: 'procent', metodled: true, led: '400/1 250 = 32/100 = 32 %' } ] },
    { nr: 4, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En tröja kostar 500 kr i butik A och 400 kr i butik B. Hur många procent dyrare är tröjan i A än i B, och hur många procent billigare är den i B än i A?', fraga: 'Dyrare:', svar: 0.25, visa: '25 %', form: 'procent', metodled: true, led: '100/400 = 25/100 = 25 %' },
        { delBokstav: '', fraga: 'Billigare:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '100/500 = 20/100 = 20 %' },
        { delBokstav: 'b', deltext: 'En vara kostar 25 % mer i butik A än i butik B. I butik B kostar den 280 kr. Vad kostar den i A, och hur många procent billigare är den i B än i A?', fraga: 'Pris i A:', svar: 350, visa: '350', form: 'tal', metodled: true, led: '280 + 0,25 · 280 = 280 + 70 = 350', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Billigare:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '70/350 = 20/100 = 20 %' },
        { fraga: 'Ett pris höjs med 25 %. Hur många procent måste det nya priset sänkas för att bli som förut?', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '25/125 = 0,2 = 20 %', likhet: false } ] },
    { nr: 5, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En vara kostade 347 kr. Nu kostar den 412 kr. Hur många procent har priset höjts? Svara med en decimal.', fraga: 'Förändringen:', svar: 65, visa: '65', form: 'tal', metodled: true, led: '412 − 347 = 65', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.187, visa: '18,7 %', form: 'procent', decimaler: 1, metodled: true, led: '65/347 ≈ 0,187 = 18,7 %' },
        { delBokstav: 'b', deltext: 'Ett pris sänktes från 1 895 kr till 1 549 kr. Hur många procent sänktes priset? Svara i hela procent.', fraga: 'Förändringen:', svar: 346, visa: '346', form: 'tal', metodled: true, led: '1 895 − 1 549 = 346', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.18, visa: '18 %', form: 'procent', decimaler: 0, metodled: true, led: '346/1 895 ≈ 0,18 = 18 %' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-5-b', namn: 'Problemlösning', titel: 'Plugg till slutprov åk 8 · Procent · 5 Problemlösning med miniräknare',
  kortTitel: 'Problemlösning · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 5 Problemlösning, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadOps: ['%', '≈'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-5-problemlosning-B.md
  moment: [
    { namn: 'Procentuell förändring', lov: ['proc-andelen:rakna'] },
    { namn: 'Upprepade förändringar', lov: ['proc-delen:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', forsokPerRuta: true,
      delar: [
        { fraga: 'Hur många procent är 234 av 180?', svar: 1.3, visa: '130 %', form: 'procent', metodled: true, led: '234/180 = 130/100 = 130 %', likhet: false },
        { fraga: 'En vara kostade 70 kr. Nu kostar den 119 kr. Hur många procent av det gamla priset är det nya priset?', svar: 1.7, visa: '170 %', form: 'procent', metodled: true, led: '119/70 = 170/100 = 170 %', likhet: false },
        { delBokstav: 'c', deltext: 'Hur många procent mer är 312 än 240?', fraga: 'Skillnaden:', svar: 72, visa: '72', form: 'tal', metodled: true, led: '312 − 240 = 72' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.3, visa: '30 %', form: 'procent', metodled: true, led: '72/240 = 30/100 = 30 %' },
        { delBokstav: 'd', deltext: 'En planta var 17 cm. Nu är den 41 cm. Hur många procent längre är den nu? Svara med en decimal.', fraga: 'Skillnaden:', svar: 24, visa: '24', form: 'tal', metodled: true, led: '41 − 17 = 24', enhet: 'cm', svarEnhet: 'cm' },
        { delBokstav: '', fraga: 'Procent:', svar: 1.412, visa: '141,2 %', form: 'procent', decimaler: 1, metodled: true, led: '24/17 ≈ 1,412 = 141,2 %' } ] },
    { nr: 2, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Antalet besökare ökade från 360 till 828. Hur många procent ökade antalet?', fraga: 'Ökningen:', svar: 468, visa: '468', form: 'tal', metodled: true, led: '828 − 360 = 468' },
        { delBokstav: '', fraga: 'Procent:', svar: 1.3, visa: '130 %', form: 'procent', metodled: true, led: '468/360 = 130 %' },
        { delBokstav: 'b', deltext: 'Priset på en aktie steg från 65 kr till fyra gånger så mycket. Hur många procent steg priset?', fraga: 'Ökningen:', svar: 195, visa: '195', form: 'tal', metodled: true, led: '260 − 65 = 195', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 3, visa: '300 %', form: 'procent', metodled: true, led: '195/65 = 300 %' },
        { delBokstav: 'c', deltext: 'Antalet följare ökade från 1 450 till 5 210. Hur många procent ökade antalet? Svara med en decimal.', fraga: 'Ökningen:', svar: 3760, visa: '3 760', form: 'tal', metodled: true, led: '5 210 − 1 450 = 3 760' },
        { delBokstav: '', fraga: 'Procent:', svar: 2.593, visa: '259,3 %', form: 'procent', decimaler: 1, metodled: true, led: '3 760/1 450 ≈ 2,593 = 259,3 %' } ] },
    { nr: 3, lov: 'proc-delen:rakna', moment: 'Upprepade förändringar', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En väska kostar 600 kr. Priset höjs med 20 %, och sedan sänks det nya priset med 20 %. Vad kostar väskan då?', fraga: 'Efter höjningen:', svar: 720, visa: '720', form: 'tal', metodled: true, led: '600 + 0,2 · 600 = 600 + 120 = 720', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Efter sänkningen:', svar: 576, visa: '576', form: 'tal', metodled: true, led: '720 − 0,2 · 720 = 720 − 144 = 576', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'En soffa kostar 2 500 kr. Priset sänks med 30 %, och sedan sänks det nya priset med 10 %. Vad kostar soffan då, och hur många procent har priset sänkts totalt?', fraga: 'Efter den första sänkningen:', svar: 1750, visa: '1 750', form: 'tal', metodled: true, led: '2 500 − 0,3 · 2 500 = 2 500 − 750 = 1 750', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Efter den andra sänkningen:', svar: 1575, visa: '1 575', form: 'tal', metodled: true, led: '1 750 − 0,1 · 1 750 = 1 750 − 175 = 1 575', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Sänkningen totalt:', svar: 0.37, visa: '37 %', form: 'procent', metodled: true, led: '925/2 500 = 37/100 = 37 %' } ] },
    { nr: 4, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En mössa kostar 450 kr i butik A och 360 kr i butik B. Hur många procent dyrare är mössan i A än i B, och hur många procent billigare är den i B än i A?', fraga: 'Dyrare:', svar: 0.25, visa: '25 %', form: 'procent', metodled: true, led: '90/360 = 25/100 = 25 %' },
        { delBokstav: '', fraga: 'Billigare:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '90/450 = 20/100 = 20 %' },
        { delBokstav: 'b', deltext: 'En vara kostar 25 % mer i butik A än i butik B. I butik B kostar den 640 kr. Vad kostar den i A, och hur många procent billigare är den i B än i A?', fraga: 'Pris i A:', svar: 800, visa: '800', form: 'tal', metodled: true, led: '640 + 0,25 · 640 = 640 + 160 = 800', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Billigare:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '160/800 = 20/100 = 20 %' },
        { fraga: 'Ett pris höjs med 100 %. Hur många procent måste det nya priset sänkas för att bli som förut?', svar: 0.5, visa: '50 %', form: 'procent', metodled: true, led: '100/200 = 0,5 = 50 %', likhet: false } ] },
    { nr: 5, lov: 'proc-andelen:rakna', moment: 'Procentuell förändring', rubrik: 'Lös uppgiften. Skriv uträkningen.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En vara kostade 286 kr. Nu kostar den 339 kr. Hur många procent har priset höjts? Svara med en decimal.', fraga: 'Förändringen:', svar: 53, visa: '53', form: 'tal', metodled: true, led: '339 − 286 = 53', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.185, visa: '18,5 %', form: 'procent', decimaler: 1, metodled: true, led: '53/286 ≈ 0,185 = 18,5 %' },
        { delBokstav: 'b', deltext: 'Ett pris sänktes från 2 145 kr till 1 765 kr. Hur många procent sänktes priset? Svara i hela procent.', fraga: 'Förändringen:', svar: 380, visa: '380', form: 'tal', metodled: true, led: '2 145 − 1 765 = 380', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.18, visa: '18 %', form: 'procent', decimaler: 0, metodled: true, led: '380/2 145 ≈ 0,18 = 18 %' } ] }
  ]
});
