/* ak8-tp-proc-6.js — TERMINSPROVET ÅK 8, Procent, bok 6 "Procentenheter", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-6-a och ak8-tp-proc-6-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-6-procentenheter.md (A) och -B.md (B), kontrollräknade, ordagrant:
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
  id: 'ak8-tp-proc-6-a', namn: 'Procentenheter', titel: 'Plugg till slutprov åk 8 · Procent · 6 Procentenheter',
  kortTitel: 'Procentenheter · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 6 Procentenheter, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-6-procentenheter.md
  moment: [
    { namn: 'Procentenheter och jämförelser', lov: ['proc-procentenheter:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden.',
      delar: [
        { fraga: 'Räntan på ett lån ökade från 3 % till 5 %. Hur många procentenheter ökade räntan?', svar: 2, visa: '2', form: 'tal', metodled: true, led: '5 − 3 = 2', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false },
        { fraga: 'Andelen elever som cyklar minskade från 42 % till 36 %. Hur många procentenheter minskade andelen?', svar: 6, visa: '6', form: 'tal', metodled: true, led: '42 − 36 = 6', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false },
        { fraga: 'Momsen på en vara sänktes från 12 % till 6 %. Hur många procentenheter sänktes momsen?', svar: 6, visa: '6', form: 'tal', metodled: true, led: '12 − 6 = 6', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false },
        { fraga: 'Räntan ökade från 2,5 % till 4,25 %. Hur många procentenheter ökade räntan?', svar: 1.75, visa: '1,75', form: 'tal', metodled: true, led: '4,25 − 2,5 = 1,75', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false } ] },
    { nr: 2, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Andelen som åker buss ökade från 10 % till 12 %. Hur många procentenheter ökade den, och hur många procent?', fraga: 'Procentenheter:', svar: 2, visa: '2', form: 'tal', metodled: true, led: '12 − 10 = 2', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '2/10 = 0,2 = 20 %' },
        { delBokstav: 'b', deltext: 'Andelen som röstade på ett parti minskade från 40 % till 30 %. Hur många procentenheter minskade den, och hur många procent?', fraga: 'Procentenheter:', svar: 10, visa: '10', form: 'tal', metodled: true, led: '40 − 30 = 10', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.25, visa: '25 %', form: 'procent', metodled: true, led: '10/40 = 0,25 = 25 %' },
        { delBokstav: 'c', deltext: 'Andelen som har en hund ökade från 25 % till 35 %. Hur många procentenheter ökade den, och hur många procent?', fraga: 'Procentenheter:', svar: 10, visa: '10', form: 'tal', metodled: true, led: '35 − 25 = 10', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.4, visa: '40 %', form: 'procent', metodled: true, led: '10/25 = 0,4 = 40 %' },
        { delBokstav: 'd', deltext: 'Räntan sänktes från 2,5 % till 2 %. Hur många procentenheter minskade den, och hur många procent?', fraga: 'Procentenheter:', svar: 0.5, visa: '0,5', form: 'tal', metodled: true, led: '2,5 − 2 = 0,5', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '0,5/2,5 = 0,2 = 20 %' } ] },
    { nr: 3, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden.', forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'På skola A är 123 av 300 elever med i en förening. På skola B är 88 av 400 elever med i en förening. Hur många procentenheter större är andelen på skola A?', fraga: 'Skola A:', svar: 0.41, visa: '41 %', form: 'procent', metodled: true, led: '123/300 = 41/100 = 41 %' },
        { delBokstav: '', fraga: 'Skola B:', svar: 0.22, visa: '22 %', form: 'procent', metodled: true, led: '88/400 = 22/100 = 22 %' },
        { delBokstav: '', fraga: 'Skillnaden:', svar: 19, visa: '19', form: 'tal', metodled: true, led: '41 − 22 = 19', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: 'b', deltext: 'Förra året klarade 186 av 600 elever på en skola simprovet. I år klarade 459 av 900 elever det. Hur många procentenheter större är andelen i år?', fraga: 'I år:', svar: 0.51, visa: '51 %', form: 'procent', metodled: true, led: '459/900 = 51/100 = 51 %' },
        { delBokstav: '', fraga: 'Förra året:', svar: 0.31, visa: '31 %', form: 'procent', metodled: true, led: '186/600 = 31/100 = 31 %' },
        { delBokstav: '', fraga: 'Skillnaden:', svar: 20, visa: '20', form: 'tal', metodled: true, led: '51 − 31 = 20', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { fraga: 'Andelen elever som äter frukost ökade med 6 procentenheter till 74 %. Hur stor var andelen före?', svar: 0.68, visa: '68 %', form: 'procent', metodled: true, led: '74 % − 6 % = 68 %', likhet: false } ] },
    { nr: 4, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden. Dela med det du jämför med.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Ali har 150 kr och Ella har 186 kr. Hur många procent mer har Ella än Ali?', fraga: 'Skillnaden:', svar: 36, visa: '36', form: 'tal', metodled: true, led: '186 − 150 = 36' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.24, visa: '24 %', form: 'procent', metodled: true, led: '36/150 = 6/25 = 24/100 = 24 %' },
        { delBokstav: 'b', deltext: 'En bok har 85 sidor och en annan har 125 sidor. Hur många procent färre sidor har den första boken än den andra?', fraga: 'Skillnaden:', svar: 40, visa: '40', form: 'tal', metodled: true, led: '125 − 85 = 40' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.32, visa: '32 %', form: 'procent', metodled: true, led: '40/125 = 8/25 = 32/100 = 32 %' },
        { delBokstav: 'c', deltext: 'Ett tåg kör 234 km/h och en bil kör 150 km/h. Hur många procent snabbare kör tåget än bilen?', fraga: 'Skillnaden:', svar: 84, visa: '84', form: 'tal', metodled: true, led: '234 − 150 = 84' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.56, visa: '56 %', form: 'procent', metodled: true, led: '84/150 = 14/25 = 56/100 = 56 %' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-6-b', namn: 'Procentenheter', titel: 'Plugg till slutprov åk 8 · Procent · 6 Procentenheter',
  kortTitel: 'Procentenheter · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 6 Procentenheter, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: false, sparrTimmar: 0, keypadOps: ['%'],
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-6-procentenheter-B.md
  moment: [
    { namn: 'Procentenheter och jämförelser', lov: ['proc-procentenheter:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden.',
      delar: [
        { fraga: 'Räntan på ett lån ökade från 4 % till 7 %. Hur många procentenheter ökade räntan?', svar: 3, visa: '3', form: 'tal', metodled: true, led: '7 − 4 = 3', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false },
        { fraga: 'Andelen elever som går till skolan minskade från 38 % till 31 %. Hur många procentenheter minskade andelen?', svar: 7, visa: '7', form: 'tal', metodled: true, led: '38 − 31 = 7', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false },
        { fraga: 'Rabatten i en butik sänktes från 15 % till 9 %. Hur många procentenheter sänktes rabatten?', svar: 6, visa: '6', form: 'tal', metodled: true, led: '15 − 9 = 6', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false },
        { fraga: 'Räntan ökade från 1,75 % till 3,5 %. Hur många procentenheter ökade räntan?', svar: 1.75, visa: '1,75', form: 'tal', metodled: true, led: '3,5 − 1,75 = 1,75', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true, likhet: false } ] },
    { nr: 2, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Andelen som spelar ett instrument ökade från 20 % till 24 %. Hur många procentenheter ökade den, och hur många procent?', fraga: 'Procentenheter:', svar: 4, visa: '4', form: 'tal', metodled: true, led: '24 − 20 = 4', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '4/20 = 0,2 = 20 %' },
        { delBokstav: 'b', deltext: 'Andelen som åker bil minskade från 50 % till 35 %. Hur många procentenheter minskade den, och hur många procent?', fraga: 'Procentenheter:', svar: 15, visa: '15', form: 'tal', metodled: true, led: '50 − 35 = 15', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.3, visa: '30 %', form: 'procent', metodled: true, led: '15/50 = 0,3 = 30 %' },
        { delBokstav: 'c', deltext: 'Andelen som har en katt ökade från 20 % till 30 %. Hur många procentenheter ökade den, och hur många procent?', fraga: 'Procentenheter:', svar: 10, visa: '10', form: 'tal', metodled: true, led: '30 − 20 = 10', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.5, visa: '50 %', form: 'procent', metodled: true, led: '10/20 = 0,5 = 50 %' },
        { delBokstav: 'd', deltext: 'Räntan sänktes från 1,5 % till 1,2 %. Hur många procentenheter minskade den, och hur många procent?', fraga: 'Procentenheter:', svar: 0.3, visa: '0,3', form: 'tal', metodled: true, led: '1,5 − 1,2 = 0,3', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: '', fraga: 'Procent:', svar: 0.2, visa: '20 %', form: 'procent', metodled: true, led: '0,3/1,5 = 0,2 = 20 %' } ] },
    { nr: 3, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden.', forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'På skola A är 305 av 500 elever med i en förening. På skola B är 147 av 700 elever med i en förening. Hur många procentenheter större är andelen på skola A?', fraga: 'Skola A:', svar: 0.61, visa: '61 %', form: 'procent', metodled: true, led: '305/500 = 61/100 = 61 %' },
        { delBokstav: '', fraga: 'Skola B:', svar: 0.21, visa: '21 %', form: 'procent', metodled: true, led: '147/700 = 21/100 = 21 %' },
        { delBokstav: '', fraga: 'Skillnaden:', svar: 40, visa: '40', form: 'tal', metodled: true, led: '61 − 21 = 40', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { delBokstav: 'b', deltext: 'Förra året klarade 64 av 200 elever på en skola simprovet. I år klarade 287 av 700 elever det. Hur många procentenheter större är andelen i år?', fraga: 'I år:', svar: 0.41, visa: '41 %', form: 'procent', metodled: true, led: '287/700 = 41/100 = 41 %' },
        { delBokstav: '', fraga: 'Förra året:', svar: 0.32, visa: '32 %', form: 'procent', metodled: true, led: '64/200 = 32/100 = 32 %' },
        { delBokstav: '', fraga: 'Skillnaden:', svar: 9, visa: '9', form: 'tal', metodled: true, led: '41 − 32 = 9', enhet: 'procentenheter', svarEnhet: 'procentenheter', procentenheter: true },
        { fraga: 'Andelen elever som cyklar minskade med 8 procentenheter till 27 %. Hur stor var andelen före?', svar: 0.35, visa: '35 %', form: 'procent', metodled: true, led: '27 % + 8 % = 35 %', likhet: false } ] },
    { nr: 4, lov: 'proc-procentenheter:rakna', moment: 'Procentenheter och jämförelser', rubrik: 'Lös uppgiften. Skriv mellanleden. Dela med det du jämför med.', utanBokstav: true, forsokPerRuta: true,
      delar: [
        { delBokstav: 'a', deltext: 'Omar har 150 kr och Maja har 204 kr. Hur många procent mer har Maja än Omar?', fraga: 'Skillnaden:', svar: 54, visa: '54', form: 'tal', metodled: true, led: '204 − 150 = 54' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.36, visa: '36 %', form: 'procent', metodled: true, led: '54/150 = 9/25 = 36/100 = 36 %' },
        { delBokstav: 'b', deltext: 'En film är 65 minuter och en annan är 125 minuter. Hur många procent kortare är den första filmen än den andra?', fraga: 'Skillnaden:', svar: 60, visa: '60', form: 'tal', metodled: true, led: '125 − 65 = 60' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.48, visa: '48 %', form: 'procent', metodled: true, led: '60/125 = 12/25 = 48/100 = 48 %' },
        { delBokstav: 'c', deltext: 'Ett tåg åker 222 km och en buss åker 120 km. Hur många procent längre åker tåget än bussen?', fraga: 'Skillnaden:', svar: 102, visa: '102', form: 'tal', metodled: true, led: '222 − 120 = 102' },
        { delBokstav: '', fraga: 'Procent:', svar: 0.85, visa: '85 %', form: 'procent', metodled: true, led: '102/120 = 17/20 = 85/100 = 85 %' } ] }
  ]
});
