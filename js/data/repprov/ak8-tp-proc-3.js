/* ak8-tp-proc-3.js — TERMINSPROVET ÅK 8, Procent, bok 3 "Lästal", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-3-a och ak8-tp-proc-3-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-3-lastal.md (A) och -B.md (B), kontrollräknade, ordagrant:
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
  id: 'ak8-tp-proc-3-a', namn: 'Lästal', titel: 'Plugg till slutprov åk 8 · Procent · 3 Lästal',
  kortTitel: 'Lästal · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 3 Lästal, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-3-lastal.md
  moment: [
    { namn: 'Andelen', lov: ['proc-andelen:rakna'] },
    { namn: 'Delen', lov: ['proc-delen:rakna'] },
    { namn: 'Det hela', lov: ['proc-hela:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Lös uppgiften. Skriv mellanleden.', forsokPerRuta: true,
      delar: [
        { fraga: 'I en kör sjunger 75 personer. 33 av dem sjunger tenor. Hur många procent sjunger tenor?', svar: 0.44, visa: '44 %', form: 'procent', metodled: true, led: '33/75 = 11/25 = 44/100 = 44 %', likhet: false },
        { delBokstav: 'b', deltext: 'I en påse finns 19 röda och 57 gröna kulor. Hur många procent av kulorna är röda?', fraga: 'Det hela:', svar: 76, visa: '76', form: 'tal', metodled: true, led: '19 + 57 = 76' },
        { delBokstav: '', fraga: 'Andelen:', svar: 0.25, visa: '25 %', form: 'procent', metodled: true, led: '19/76 = 1/4 = 0,25 = 25 %' },
        { delBokstav: 'c', deltext: 'På en skola går 150 elever. 96 av dem cyklar till skolan och 42 åker buss. Resten går. Hur många procent av eleverna går till skolan?', fraga: 'Går:', svar: 12, visa: '12', form: 'tal', metodled: true, led: '150 − 96 − 42 = 12', enhet: 'elever', svarEnhet: 'elever' },
        { delBokstav: '', fraga: 'Andelen:', svar: 0.08, visa: '8 %', form: 'procent', metodled: true, led: '12/150 = 2/25 = 8/100 = 8 %' } ] },
    { nr: 2, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En tröja kostade 125 kr. Nu kostar den 90 kr. Hur många procent har priset sänkts?', fraga: 'Förändringen:', svar: 35, visa: '35', form: 'tal', metodled: true, led: '125 − 90 = 35', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.28, visa: '28 %', form: 'procent', metodled: true, led: '35/125 = 7/25 = 28/100 = 28 %' },
        { delBokstav: 'b', deltext: 'En biljett kostade 250 kr. Nu kostar den 315 kr. Hur många procent har priset höjts?', fraga: 'Förändringen:', svar: 65, visa: '65', form: 'tal', metodled: true, led: '315 − 250 = 65', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.26, visa: '26 %', form: 'procent', metodled: true, led: '65/250 = 13/50 = 26/100 = 26 %' },
        { delBokstav: 'c', deltext: 'Antalet elever på en skola ökade från 300 till 366. Hur många procent ökade antalet?', fraga: 'Förändringen:', svar: 66, visa: '66', form: 'tal', metodled: true, led: '366 − 300 = 66' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.22, visa: '22 %', form: 'procent', metodled: true, led: '66/300 = 22/100 = 22 %' },
        { delBokstav: 'd', deltext: 'Ett pris sänktes från 84 kr till 63 kr. Hur många procent sänktes priset?', fraga: 'Förändringen:', svar: 21, visa: '21', form: 'tal', metodled: true, led: '84 − 63 = 21', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.25, visa: '25 %', form: 'procent', metodled: true, led: '21/84 = 1/4 = 0,25 = 25 %' } ] },
    { nr: 3, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En jacka kostar 400 kr. Priset höjs med 15 %. Vad blir det nya priset?', fraga: 'Höjningen:', svar: 60, visa: '60', form: 'tal', metodled: true, led: '400/100 · 15 = 4 · 15 = 60', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 460, visa: '460', form: 'tal', metodled: true, led: '400 + 60 = 460', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'En cykel kostar 2 400 kr. Den säljs med 30 % rabatt. Vad blir det nya priset?', fraga: 'Rabatten:', svar: 720, visa: '720', form: 'tal', metodled: true, led: '2 400/10 · 3 = 240 · 3 = 720', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 1680, visa: '1 680', form: 'tal', metodled: true, led: '2 400 − 720 = 1 680', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Elias får 1 800 kr i månaden för ett jobb. Han får 4 % mer från nästa månad. Hur mycket får han då?', fraga: 'Höjningen:', svar: 72, visa: '72', form: 'tal', metodled: true, led: '1 800/100 · 4 = 18 · 4 = 72', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ny lön:', svar: 1872, visa: '1 872', form: 'tal', metodled: true, led: '1 800 + 72 = 1 872', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'd', deltext: 'En lampa kostar 320 kr. Priset sänks med 25 %. Vad blir det nya priset?', fraga: 'Sänkningen:', svar: 80, visa: '80', form: 'tal', metodled: true, led: '320/4 = 80', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 240, visa: '240', form: 'tal', metodled: true, led: '320 − 80 = 240', enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 4, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'På en skola går 400 elever. 35 % av eleverna åker buss. Hur många elever åker inte buss?', fraga: 'Procent som inte gör det:', svar: 0.65, visa: '65 %', form: 'procent', mellanledValfritt: true, led: '100 % − 35 % = 65 %' },
        { delBokstav: '', fraga: 'Antal:', svar: 260, visa: '260', form: 'tal', metodled: true, led: '400/100 · 65 = 4 · 65 = 260', enhet: 'elever', svarEnhet: 'elever' },
        { delBokstav: 'b', deltext: 'En tank rymmer 60 liter. 40 % av bensinen har gått åt. Hur många liter finns kvar?', fraga: 'Procent som är kvar:', svar: 0.6, visa: '60 %', form: 'procent', mellanledValfritt: true, led: '100 % − 40 % = 60 %' },
        { delBokstav: '', fraga: 'Kvar:', svar: 36, visa: '36', form: 'tal', metodled: true, led: '60/10 · 6 = 6 · 6 = 36', enhet: 'liter', svarEnhet: 'liter' },
        { delBokstav: 'c', deltext: 'En påse mjöl väger 750 g. 24 % av mjölet har använts. Hur många gram finns kvar?', fraga: 'Procent som är kvar:', svar: 0.76, visa: '76 %', form: 'procent', mellanledValfritt: true, led: '100 % − 24 % = 76 %' },
        { delBokstav: '', fraga: 'Kvar:', svar: 570, visa: '570', form: 'tal', metodled: true, led: '750/100 · 76 = 7,5 · 76 = 570', enhet: 'g', svarEnhet: 'g' } ] },
    { nr: 5, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Rabatten på en tröja är 20 %. Det är 31 kr. Vad är ordinarie pris, och vad blir det nya priset?', fraga: 'Ordinarie pris:', svar: 155, visa: '155', form: 'tal', metodled: true, led: '31 · 5 = 155', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 124, visa: '124', form: 'tal', metodled: true, led: '155 − 31 = 124', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'Efter 25 % rabatt kostar ett par skor 360 kr. Vad var ordinarie pris, och hur många kronor var rabatten?', fraga: 'Ordinarie pris:', svar: 480, visa: '480', form: 'tal', metodled: true, led: '360/3 · 4 = 120 · 4 = 480', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Rabatten:', svar: 120, visa: '120', form: 'tal', metodled: true, led: '480 − 360 = 120', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: '80 % av en summa är 104 kr. Hur mycket är 40 % av summan?', fraga: '100 %:', svar: 130, visa: '130', form: 'tal', metodled: true, led: '104/8 · 10 = 13 · 10 = 130', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: '40 %:', svar: 52, visa: '52', form: 'tal', metodled: true, led: '130/10 · 4 = 13 · 4 = 52', enhet: 'kr', svarEnhet: 'kr' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-3-b', namn: 'Lästal', titel: 'Plugg till slutprov åk 8 · Procent · 3 Lästal',
  kortTitel: 'Lästal · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 3 Lästal, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-3-lastal-B.md
  moment: [
    { namn: 'Andelen', lov: ['proc-andelen:rakna'] },
    { namn: 'Delen', lov: ['proc-delen:rakna'] },
    { namn: 'Det hela', lov: ['proc-hela:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Lös uppgiften. Skriv mellanleden.', forsokPerRuta: true,
      delar: [
        { fraga: 'I en kör sjunger 150 personer. 78 av dem sjunger sopran. Hur många procent sjunger sopran?', svar: 0.52, visa: '52 %', form: 'procent', metodled: true, led: '78/150 = 13/25 = 52/100 = 52 %', likhet: false },
        { delBokstav: 'b', deltext: 'I ett bibliotek finns 62 deckare och 138 andra böcker på en hylla. Hur många procent av böckerna är deckare?', fraga: 'Det hela:', svar: 200, visa: '200', form: 'tal', metodled: true, led: '62 + 138 = 200' },
        { delBokstav: '', fraga: 'Andelen:', svar: 0.31, visa: '31 %', form: 'procent', metodled: true, led: '62/200 = 31/100 = 31 %' },
        { delBokstav: 'c', deltext: 'På en skola går 150 elever. 87 av dem cyklar till skolan och 42 åker buss. Resten går. Hur många procent av eleverna går till skolan?', fraga: 'Går:', svar: 21, visa: '21', form: 'tal', metodled: true, led: '150 − 87 − 42 = 21', enhet: 'elever', svarEnhet: 'elever' },
        { delBokstav: '', fraga: 'Andelen:', svar: 0.14, visa: '14 %', form: 'procent', metodled: true, led: '21/150 = 7/50 = 14/100 = 14 %' } ] },
    { nr: 2, lov: 'proc-andelen:rakna', moment: 'Andelen', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En mössa kostade 125 kr. Nu kostar den 110 kr. Hur många procent har priset sänkts?', fraga: 'Förändringen:', svar: 15, visa: '15', form: 'tal', metodled: true, led: '125 − 110 = 15', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.12, visa: '12 %', form: 'procent', metodled: true, led: '15/125 = 3/25 = 12/100 = 12 %' },
        { delBokstav: 'b', deltext: 'En konsertbiljett kostade 450 kr. Nu kostar den 522 kr. Hur många procent har priset höjts?', fraga: 'Förändringen:', svar: 72, visa: '72', form: 'tal', metodled: true, led: '522 − 450 = 72', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.16, visa: '16 %', form: 'procent', metodled: true, led: '72/450 = 4/25 = 16/100 = 16 %' },
        { delBokstav: 'c', deltext: 'Antalet medlemmar i en klubb ökade från 200 till 238. Hur många procent ökade antalet?', fraga: 'Förändringen:', svar: 38, visa: '38', form: 'tal', metodled: true, led: '238 − 200 = 38' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.19, visa: '19 %', form: 'procent', metodled: true, led: '38/200 = 19/100 = 19 %' },
        { delBokstav: 'd', deltext: 'Ett pris sänktes från 115 kr till 92 kr. Hur många procent sänktes priset?', fraga: 'Förändringen:', svar: 23, visa: '23', form: 'tal', metodled: true, led: '115 − 92 = 23', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '23/115 = 1/5 = 0,2 = 20 %' } ] },
    { nr: 3, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'En väska kostar 300 kr. Priset höjs med 16 %. Vad blir det nya priset?', fraga: 'Höjningen:', svar: 48, visa: '48', form: 'tal', metodled: true, led: '300/100 · 16 = 3 · 16 = 48', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 348, visa: '348', form: 'tal', metodled: true, led: '300 + 48 = 348', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'En dator kostar 6 300 kr. Den säljs med 30 % rabatt. Vad blir det nya priset?', fraga: 'Rabatten:', svar: 1890, visa: '1 890', form: 'tal', metodled: true, led: '6 300/10 · 3 = 630 · 3 = 1 890', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 4410, visa: '4 410', form: 'tal', metodled: true, led: '6 300 − 1 890 = 4 410', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Maja får 2 400 kr i månaden för ett jobb. Hon får 3 % mer från nästa månad. Hur mycket får hon då?', fraga: 'Höjningen:', svar: 72, visa: '72', form: 'tal', metodled: true, led: '2 400/100 · 3 = 24 · 3 = 72', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ny lön:', svar: 2472, visa: '2 472', form: 'tal', metodled: true, led: '2 400 + 72 = 2 472', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'd', deltext: 'En matta kostar 520 kr. Priset sänks med 25 %. Vad blir det nya priset?', fraga: 'Sänkningen:', svar: 130, visa: '130', form: 'tal', metodled: true, led: '520/4 = 130', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 390, visa: '390', form: 'tal', metodled: true, led: '520 − 130 = 390', enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 4, lov: 'proc-delen:rakna', moment: 'Delen', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'På en skola går 600 elever. 45 % av eleverna cyklar. Hur många elever cyklar inte?', fraga: 'Procent som inte gör det:', svar: 0.55, visa: '55 %', form: 'procent', mellanledValfritt: true, led: '100 % − 45 % = 55 %' },
        { delBokstav: '', fraga: 'Antal:', svar: 330, visa: '330', form: 'tal', metodled: true, led: '600/100 · 55 = 6 · 55 = 330', enhet: 'elever', svarEnhet: 'elever' },
        { delBokstav: 'b', deltext: 'En dunk rymmer 80 liter. 35 % av vattnet har gått åt. Hur många liter finns kvar?', fraga: 'Procent som är kvar:', svar: 0.65, visa: '65 %', form: 'procent', mellanledValfritt: true, led: '100 % − 35 % = 65 %' },
        { delBokstav: '', fraga: 'Kvar:', svar: 52, visa: '52', form: 'tal', metodled: true, led: '80/100 · 65 = 0,8 · 65 = 52', enhet: 'liter', svarEnhet: 'liter' },
        { delBokstav: 'c', deltext: 'En påse socker väger 850 g. 22 % av sockret har använts. Hur många gram finns kvar?', fraga: 'Procent som är kvar:', svar: 0.78, visa: '78 %', form: 'procent', mellanledValfritt: true, led: '100 % − 22 % = 78 %' },
        { delBokstav: '', fraga: 'Kvar:', svar: 663, visa: '663', form: 'tal', metodled: true, led: '850/100 · 78 = 8,5 · 78 = 663', enhet: 'g', svarEnhet: 'g' } ] },
    { nr: 5, lov: 'proc-hela:rakna', moment: 'Det hela', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Rabatten på en jacka är 20 %. Det är 65 kr. Vad är ordinarie pris, och vad blir det nya priset?', fraga: 'Ordinarie pris:', svar: 325, visa: '325', form: 'tal', metodled: true, led: '65 · 5 = 325', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Nya priset:', svar: 260, visa: '260', form: 'tal', metodled: true, led: '325 − 65 = 260', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'Efter 25 % rabatt kostar ett par byxor 420 kr. Vad var ordinarie pris, och hur många kronor var rabatten?', fraga: 'Ordinarie pris:', svar: 560, visa: '560', form: 'tal', metodled: true, led: '420/3 · 4 = 140 · 4 = 560', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Rabatten:', svar: 140, visa: '140', form: 'tal', metodled: true, led: '560 − 420 = 140', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: '80 % av en summa är 112 kr. Hur mycket är 60 % av summan?', fraga: '100 %:', svar: 140, visa: '140', form: 'tal', metodled: true, led: '112/8 · 10 = 14 · 10 = 140', enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: '60 %:', svar: 84, visa: '84', form: 'tal', metodled: true, led: '140/10 · 6 = 14 · 6 = 84', enhet: 'kr', svarEnhet: 'kr' } ] }
  ]
});
