/* ak8-tp-alg-10.js — TERMINSPROVET ÅK 8, Algebra, bok 10 "Problemlösning 2", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-10-a och ak8-tp-alg-10-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-10-problemlosning-2.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-10-a', namn: 'Problemlösning 2', titel: 'Plugg till slutprov åk 8 · Algebra · 10 Problemlösning 6–11',
  kortTitel: 'Problemlösning 2 · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 10 Problemlösning 2, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-10-problemlosning-2.md
  moment: [
    { namn: 'Följa instruktion med parentes', lov: ['alg-prob-instruktion:problem'] },
    { namn: 'Djurpark: vuxna och barn', lov: ['alg-prob-delar:problem'] },
    { namn: 'Procent och förändringsfaktor', lov: ['alg-prob-procent:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion med parentes', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Jag tänker på ett tal. Jag adderar 5 och multiplicerar summan med 3. Då får jag 48. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 11, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['3(x + 5)', '48'], ['3x + 15', '48'], ['3x + 15 − 15', '48 − 15'], ['3x', '33'], ['3x/3', '33/3'], ['x', '11']] },
        { delBokstav: 'b', deltext: 'Jag tänker på ett tal. Jag subtraherar 4, multiplicerar med 6 och adderar sedan 10. Då får jag 70. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 14, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['6(x − 4) + 10', '70'], ['6x − 24 + 10', '70'], ['6x − 14', '70'], ['6x − 14 + 14', '70 + 14'], ['6x', '84'], ['6x/6', '84/6'], ['x', '14']] },
        { delBokstav: 'c', deltext: 'Jag multiplicerar ett tal med 2 och adderar 7. Sedan multiplicerar jag resultatet med 3. Då får jag lika mycket som om jag hade adderat 41 till talet. Vilket är talet?', fraga: 'Talet:', svar: 4, rader: 'ekvation', variabel: 'x', minRader: 7, radkravFacit: true, led: [['3(2x + 7)', 'x + 41'], ['6x + 21', 'x + 41'], ['6x + 21 − x', 'x + 41 − x'], ['5x + 21', '41'], ['5x + 21 − 21', '41 − 21'], ['5x', '20'], ['5x/5', '20/5'], ['x', '4']] } ] },
    { nr: 2, lov: 'alg-prob-delar:problem', moment: 'Djurpark: vuxna och barn', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'En vuxenbiljett till djurparken kostar 120 kr och en barnbiljett 70 kr. En familj köper 3 vuxenbiljetter och några barnbiljetter. De betalar 640 kr. Hur många barnbiljetter köper de? Kalla antalet barnbiljetter x.', fraga: 'Barnbiljetter:', svar: 4, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['3 · 120 + 70x', '640'], ['360 + 70x', '640'], ['360 + 70x − 360', '640 − 360'], ['70x', '280'], ['70x/70', '280/70'], ['x', '4']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: 'b', deltext: '12 personer går till djurparken. En vuxenbiljett kostar 150 kr och en barnbiljett 90 kr. Tillsammans betalar de 1 380 kr. Hur många vuxna och hur många barn är det? Kalla antalet vuxna x.', fraga: 'Vuxna:', svar: 5, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['150x + 90(12 − x)', '1380'], ['150x + 1080 − 90x', '1380'], ['60x + 1080', '1380'], ['60x + 1080 − 1080', '1380 − 1080'], ['60x', '300'], ['60x/60', '300/60'], ['x', '5']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: '', fraga: 'Barn:', svar: 7, rader: 'utrakning', led: [['12 − 5', ''], ['', '7']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: 'c', deltext: 'En skolklass på 20 personer går till djurparken. En vuxenbiljett kostar 85 kr och en barnbiljett 55 kr. Totalt kostar biljetterna 1 340 kr. Hur många vuxna och hur många barn är det? Kalla antalet vuxna x.', fraga: 'Vuxna:', svar: 8, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['85x + 55(20 − x)', '1340'], ['85x + 1100 − 55x', '1340'], ['30x + 1100', '1340'], ['30x + 1100 − 1100', '1340 − 1100'], ['30x', '240'], ['30x/30', '240/30'], ['x', '8']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: '', fraga: 'Barn:', svar: 12, rader: 'utrakning', led: [['20 − 8', ''], ['', '12']], enhet: 'st', svarEnhet: 'st' } ] },
    { nr: 3, lov: 'alg-prob-procent:problem', moment: 'Procent och förändringsfaktor', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Priset på en tröja höjs med 20 %. Nu kostar tröjan 480 kr. Vad kostade den före höjningen? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 400, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,2x', '480'], ['1,2x/1,2', '480/1,2'], ['x', '400']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'En jacka sänks med 30 %. Nu kostar den 560 kr. Vad kostade den före sänkningen? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 800, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,7x', '560'], ['0,7x/0,7', '560/0,7'], ['x', '800']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Ett pris höjs först med 10 % och sedan med 20 %. Nu är priset 330 kr. Vad var priset från början? Kalla det första priset x.', fraga: 'Första priset:', svar: 250, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,1 · 1,2x', '330'], ['1,32x', '330'], ['1,32x/1,32', '330/1,32'], ['x', '250']], enhet: 'kr', svarEnhet: 'kr' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-10-b', namn: 'Problemlösning 2', titel: 'Plugg till slutprov åk 8 · Algebra · 10 Problemlösning 6–11',
  kortTitel: 'Problemlösning 2 · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 10 Problemlösning 2, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-10-problemlosning-2-B.md
  moment: [
    { namn: 'Följa instruktion med parentes', lov: ['alg-prob-instruktion:problem'] },
    { namn: 'Djurpark: vuxna och barn', lov: ['alg-prob-delar:problem'] },
    { namn: 'Procent och förändringsfaktor', lov: ['alg-prob-procent:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion med parentes', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Jag tänker på ett tal. Jag adderar 6 och multiplicerar summan med 4. Då får jag 60. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 9, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['4(x + 6)', '60'], ['4x + 24', '60'], ['4x + 24 − 24', '60 − 24'], ['4x', '36'], ['4x/4', '36/4'], ['x', '9']] },
        { delBokstav: 'b', deltext: 'Jag tänker på ett tal. Jag subtraherar 3, multiplicerar med 5 och adderar sedan 12. Då får jag 87. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 18, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['5(x − 3) + 12', '87'], ['5x − 15 + 12', '87'], ['5x − 3', '87'], ['5x − 3 + 3', '87 + 3'], ['5x', '90'], ['5x/5', '90/5'], ['x', '18']] },
        { delBokstav: 'c', deltext: 'Jag multiplicerar ett tal med 3 och adderar 4. Sedan multiplicerar jag resultatet med 2. Då får jag lika mycket som om jag hade adderat 48 till talet. Vilket är talet?', fraga: 'Talet:', svar: 8, rader: 'ekvation', variabel: 'x', minRader: 7, radkravFacit: true, led: [['2(3x + 4)', 'x + 48'], ['6x + 8', 'x + 48'], ['6x + 8 − x', 'x + 48 − x'], ['5x + 8', '48'], ['5x + 8 − 8', '48 − 8'], ['5x', '40'], ['5x/5', '40/5'], ['x', '8']] } ] },
    { nr: 2, lov: 'alg-prob-delar:problem', moment: 'Djurpark: vuxna och barn', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'En vuxenbiljett till djurparken kostar 140 kr och en barnbiljett 80 kr. En familj köper 2 vuxenbiljetter och några barnbiljetter. De betalar 600 kr. Hur många barnbiljetter köper de? Kalla antalet barnbiljetter x.', fraga: 'Barnbiljetter:', svar: 4, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['2 · 140 + 80x', '600'], ['280 + 80x', '600'], ['280 + 80x − 280', '600 − 280'], ['80x', '320'], ['80x/80', '320/80'], ['x', '4']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: 'b', deltext: '15 personer går till djurparken. En vuxenbiljett kostar 160 kr och en barnbiljett 100 kr. Tillsammans betalar de 1 920 kr. Hur många vuxna och hur många barn är det? Kalla antalet vuxna x.', fraga: 'Vuxna:', svar: 7, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['160x + 100(15 − x)', '1920'], ['160x + 1500 − 100x', '1920'], ['60x + 1500', '1920'], ['60x + 1500 − 1500', '1920 − 1500'], ['60x', '420'], ['60x/60', '420/60'], ['x', '7']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: '', fraga: 'Barn:', svar: 8, rader: 'utrakning', led: [['15 − 7', ''], ['', '8']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: 'c', deltext: 'En skolklass på 25 personer går till djurparken. En vuxenbiljett kostar 95 kr och en barnbiljett 65 kr. Totalt kostar biljetterna 1 775 kr. Hur många vuxna och hur många barn är det? Kalla antalet vuxna x.', fraga: 'Vuxna:', svar: 5, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['95x + 65(25 − x)', '1775'], ['95x + 1625 − 65x', '1775'], ['30x + 1625', '1775'], ['30x + 1625 − 1625', '1775 − 1625'], ['30x', '150'], ['30x/30', '150/30'], ['x', '5']], enhet: 'st', svarEnhet: 'st' },
        { delBokstav: '', fraga: 'Barn:', svar: 20, rader: 'utrakning', led: [['25 − 5', ''], ['', '20']], enhet: 'st', svarEnhet: 'st' } ] },
    { nr: 3, lov: 'alg-prob-procent:problem', moment: 'Procent och förändringsfaktor', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Priset på en cykel höjs med 25 %. Nu kostar cykeln 3 500 kr. Vad kostade den före höjningen? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 2800, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,25x', '3500'], ['1,25x/1,25', '3500/1,25'], ['x', '2800']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'b', deltext: 'Ett par skor sänks med 40 %. Nu kostar de 690 kr. Vad kostade de före sänkningen? Kalla det gamla priset x.', fraga: 'Gamla priset:', svar: 1150, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['0,6x', '690'], ['0,6x/0,6', '690/0,6'], ['x', '1150']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Ett pris höjs först med 20 % och sedan med 25 %. Nu är priset 600 kr. Vad var priset från början? Kalla det första priset x.', fraga: 'Första priset:', svar: 400, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['1,2 · 1,25x', '600'], ['1,5x', '600'], ['1,5x/1,5', '600/1,5'], ['x', '400']], enhet: 'kr', svarEnhet: 'kr' } ] }
  ]
});
