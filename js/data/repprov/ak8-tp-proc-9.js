/* ak8-tp-proc-9.js — TERMINSPROVET ÅK 8, Procent, bok 9 "Procent och ekvationer", variant A och B (order Joachim 2026-12-14, "Terminsprov
   åk 8, del Procent, nio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-proc-9-a och ak8-tp-proc-9-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-procent-9-ekvationer.md (A) och -B.md (B), kontrollräknade, ordagrant:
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
  id: 'ak8-tp-proc-9-a', namn: 'Procent och ekvationer', titel: 'Plugg till slutprov åk 8 · Procent · 9 Procent och ekvationer',
  kortTitel: 'Procent och ekvationer · Bok A', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 9 Procent och ekvationer, variant A.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadBokstaver: 'x',
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-9-ekvationer.md
  moment: [
    { namn: 'Procent och ekvationer', lov: ['proc-ekvationer:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-ekvationer:rakna', moment: 'Procent och ekvationer', rubrik: 'Lös uppgiften med en ekvation. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: '35 % av ett tal är 70. Vilket är talet? Kalla talet x.', fraga: 'Talet:', svar: 200, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,35x', '70'], ['0,35x/0,35', '70/0,35'], ['x', '200']] },
        { delBokstav: 'b', deltext: '12 % av en summa är 96 kr. Hur stor är summan? Kalla summan x.', fraga: 'Summan:', svar: 800, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,12x', '96'], ['0,12x/0,12', '96/0,12'], ['x', '800']] },
        { delBokstav: 'c', deltext: 'Ali har läst 65 % av en bok. Det är 234 sidor. Hur många sidor har boken? Kalla antalet sidor x.', fraga: 'Sidor:', svar: 360, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,65x', '234'], ['0,65x/0,65', '234/0,65'], ['x', '360']] } ] },
    { nr: 2, lov: 'proc-ekvationer:rakna', moment: 'Procent och ekvationer', rubrik: 'Lös uppgiften med en ekvation. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Efter en höjning med 15 % kostar en tröja 437 kr. Vad kostade den före höjningen? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 380, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,15x', '437'], ['1,15x/1,15', '437/1,15'], ['x', '380']] },
        { delBokstav: 'b', deltext: 'Efter 35 % rabatt kostar en jacka 546 kr. Vad kostade den före rabatten? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 840, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,65x', '546'], ['0,65x/0,65', '546/0,65'], ['x', '840']] },
        { delBokstav: 'c', deltext: 'Ett pris höjs först med 10 % och sedan med 40 %. Nu är priset 770 kr. Vad var priset från början? Kalla det första priset x.', fraga: 'Gamla priset:', svar: 500, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,54x', '770'], ['1,54x/1,54', '770/1,54'], ['x', '500']] } ] },
    { nr: 3, lov: 'proc-ekvationer:rakna', moment: 'Procent och ekvationer', rubrik: 'Lös uppgiften med en ekvation. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Ali betalar 25 % av en present och 60 kr till. Han betalar 160 kr. Vad kostar presenten? Kalla priset x.', fraga: 'Priset:', svar: 400, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['0,25x + 60', '160'], ['0,25x + 60 − 60', '160 − 60'], ['0,25x', '100'], ['0,25x/0,25', '100/0,25'], ['x', '400']] },
        { delBokstav: 'b', deltext: 'En säljare får 2 000 kr i månaden plus 5 % av det hon säljer för. En månad fick hon 6 500 kr. Hur mycket sålde hon för? Kalla beloppet x.', fraga: 'Sålt för:', svar: 90000, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['0,05x + 2 000', '6 500'], ['0,05x + 2 000 − 2 000', '6 500 − 2 000'], ['0,05x', '4 500'], ['0,05x/0,05', '4 500/0,05'], ['x', '90 000']] },
        { delBokstav: 'c', deltext: 'Ella och Omar delar 1 100 kr. Omar får 20 % mer än Ella. Hur mycket får Ella? Kalla Ellas del x.', fraga: 'Ellas del:', svar: 500, rader: 'ekvation', variabel: 'x', minRader: 4, radkravFacit: true, led: [['x + 1,2x', '1 100'], ['2,2x', '1 100'], ['2,2x/2,2', '1 100/2,2'], ['x', '500']] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-proc-9-b', namn: 'Procent och ekvationer', titel: 'Plugg till slutprov åk 8 · Procent · 9 Procent och ekvationer',
  kortTitel: 'Procent och ekvationer · Bok B', overrad: 'Terminsprov · Procent', rail: 'Terminsprov',
  sub: 'Bok 9 Procent och ekvationer, variant B.',
  taxonomi: 'K4_TAXONOMI', store: 'MasteryK4', procent: true, miniraknare: true, sparrTimmar: 0, keypadBokstaver: 'x',
  // innehållet: doc/innehall/plugg-slutprov-ak8-procent-9-ekvationer-B.md
  moment: [
    { namn: 'Procent och ekvationer', lov: ['proc-ekvationer:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'proc-ekvationer:rakna', moment: 'Procent och ekvationer', rubrik: 'Lös uppgiften med en ekvation. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: '45 % av ett tal är 90. Vilket är talet? Kalla talet x.', fraga: 'Talet:', svar: 200, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,45x', '90'], ['0,45x/0,45', '90/0,45'], ['x', '200']] },
        { delBokstav: 'b', deltext: '16 % av en summa är 112 kr. Hur stor är summan? Kalla summan x.', fraga: 'Summan:', svar: 700, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,16x', '112'], ['0,16x/0,16', '112/0,16'], ['x', '700']] },
        { delBokstav: 'c', deltext: 'Maja har läst 85 % av en bok. Det är 306 sidor. Hur många sidor har boken? Kalla antalet sidor x.', fraga: 'Sidor:', svar: 360, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,85x', '306'], ['0,85x/0,85', '306/0,85'], ['x', '360']] } ] },
    { nr: 2, lov: 'proc-ekvationer:rakna', moment: 'Procent och ekvationer', rubrik: 'Lös uppgiften med en ekvation. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Efter en höjning med 35 % kostar en lampa 594 kr. Vad kostade den före höjningen? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 440, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,35x', '594'], ['1,35x/1,35', '594/1,35'], ['x', '440']] },
        { delBokstav: 'b', deltext: 'Efter 15 % rabatt kostar en väska 731 kr. Vad kostade den före rabatten? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 860, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,85x', '731'], ['0,85x/0,85', '731/0,85'], ['x', '860']] },
        { delBokstav: 'c', deltext: 'Ett pris höjs först med 20 % och sedan med 30 %. Nu är priset 1 248 kr. Vad var priset från början? Kalla det första priset x.', fraga: 'Gamla priset:', svar: 800, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,56x', '1 248'], ['1,56x/1,56', '1 248/1,56'], ['x', '800']] } ] },
    { nr: 3, lov: 'proc-ekvationer:rakna', moment: 'Procent och ekvationer', rubrik: 'Lös uppgiften med en ekvation. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Vera betalar 20 % av en cykel och 150 kr till. Hon betalar 790 kr. Vad kostar cykeln? Kalla priset x.', fraga: 'Priset:', svar: 3200, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['0,2x + 150', '790'], ['0,2x + 150 − 150', '790 − 150'], ['0,2x', '640'], ['0,2x/0,2', '640/0,2'], ['x', '3 200']] },
        { delBokstav: 'b', deltext: 'En säljare får 3 000 kr i månaden plus 4 % av det han säljer för. En månad fick han 7 800 kr. Hur mycket sålde han för? Kalla beloppet x.', fraga: 'Sålt för:', svar: 120000, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['0,04x + 3 000', '7 800'], ['0,04x + 3 000 − 3 000', '7 800 − 3 000'], ['0,04x', '4 800'], ['0,04x/0,04', '4 800/0,04'], ['x', '120 000']] },
        { delBokstav: 'c', deltext: 'Elias och Ida delar 1 380 kr. Ida får 30 % mer än Elias. Hur mycket får Elias? Kalla Elias del x.', fraga: 'Elias del:', svar: 600, rader: 'ekvation', variabel: 'x', minRader: 4, radkravFacit: true, led: [['x + 1,3x', '1 380'], ['2,3x', '1 380'], ['2,3x/2,3', '1 380/2,3'], ['x', '600']] } ] }
  ]
});
