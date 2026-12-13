/* ak8-tp-alg-9.js — TERMINSPROVET ÅK 8, Algebra, bok 9 "Problemlösning 1", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-9-a och ak8-tp-alg-9-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-9-problemlosning-1.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-9-a', namn: 'Problemlösning 1', titel: 'Plugg till slutprov åk 8 · Algebra · 9 Problemlösning 1–5',
  kortTitel: 'Problemlösning 1 · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 9 Problemlösning 1, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-9-problemlosning-1.md
  moment: [
    { namn: 'Följa instruktion', lov: ['alg-prob-instruktion:problem'] },
    { namn: 'Tal som följer varandra', lov: ['alg-prob-foljd:problem'] },
    { namn: 'Flera personer och saker', lov: ['alg-prob-delar:problem'] },
    { namn: 'Omkrets', lov: ['alg-prob-omkrets:problem'] },
    { namn: 'Vinklar', lov: ['alg-prob-vinklar:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Jag tänker på ett tal. Om jag adderar 27 till talet får jag 64. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 37, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['x + 27', '64'], ['x + 27 − 27', '64 − 27'], ['x', '37']] },
        { delBokstav: 'b', deltext: 'Jag tänker på ett tal. Om jag multiplicerar talet med 7 och sedan subtraherar 12 får jag 51. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 9, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['7x − 12', '51'], ['7x − 12 + 12', '51 + 12'], ['7x', '63'], ['7x/7', '63/7'], ['x', '9']] },
        { delBokstav: 'c', deltext: 'Om jag dividerar ett tal med 4, adderar 9 och sedan multiplicerar med 2 får jag 30. Vilket är talet?', fraga: 'Talet:', svar: 24, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['2(x/4 + 9)', '30'], ['x/2 + 18', '30'], ['x/2 + 18 − 18', '30 − 18'], ['x/2', '12'], ['x/2 · 2', '12 · 2'], ['x', '24']] } ] },
    { nr: 2, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Två heltal följer varandra. Summan av dem är 57. Vilka är talen? Kalla det minsta talet x.', fraga: 'Minsta talet:', svar: 28, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 1', '57'], ['2x + 1', '57'], ['2x + 1 − 1', '57 − 1'], ['2x', '56'], ['2x/2', '56/2'], ['x', '28']] },
        { delBokstav: '', fraga: 'Största talet:', svar: 29, rader: 'utrakning', led: [['28 + 1', ''], ['', '29']] },
        { delBokstav: 'b', deltext: 'Tre jämna tal följer varandra. Summan av dem är 96. Vilka är talen? Kalla det minsta talet x.', fraga: 'Minsta talet:', svar: 30, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 2 + x + 4', '96'], ['3x + 6', '96'], ['3x + 6 − 6', '96 − 6'], ['3x', '90'], ['3x/3', '90/3'], ['x', '30']] },
        { delBokstav: '', fraga: 'Mittersta talet:', svar: 32, rader: 'utrakning', led: [['30 + 2', ''], ['', '32']] },
        { delBokstav: '', fraga: 'Största talet:', svar: 34, rader: 'utrakning', led: [['30 + 4', ''], ['', '34']] } ] },
    { nr: 3, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Ida är 5 år äldre än Max. Tillsammans är de 39 år. Hur gamla är de? Kalla Max ålder x.', fraga: 'Max:', svar: 17, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 5', '39'], ['2x + 5', '39'], ['2x + 5 − 5', '39 − 5'], ['2x', '34'], ['2x/2', '34/2'], ['x', '17']], enhet: 'år', svarEnhet: 'år' },
        { delBokstav: '', fraga: 'Ida:', svar: 22, rader: 'utrakning', led: [['17 + 5', ''], ['', '22']], enhet: 'år', svarEnhet: 'år' },
        { delBokstav: 'b', deltext: 'Olle har 3 gånger så mycket pengar som Tove. Tillsammans har de 92 kr. Hur mycket har var och en? Kalla Toves pengar x.', fraga: 'Tove:', svar: 23, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['x + 3x', '92'], ['4x', '92'], ['4x/4', '92/4'], ['x', '23']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Olle:', svar: 69, rader: 'utrakning', led: [['3 · 23', ''], ['', '69']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Sam har 4 kr mer än Lo, och Kim har dubbelt så mycket som Lo. Tillsammans har de 84 kr. Hur mycket har var och en? Kalla Los pengar x.', fraga: 'Lo:', svar: 20, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 4 + 2x', '84'], ['4x + 4', '84'], ['4x + 4 − 4', '84 − 4'], ['4x', '80'], ['4x/4', '80/4'], ['x', '20']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Sam:', svar: 24, rader: 'utrakning', led: [['20 + 4', ''], ['', '24']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Kim:', svar: 40, rader: 'utrakning', led: [['2 · 20', ''], ['', '40']], enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 4, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'En kvadrat har omkretsen 52 cm. Hur lång är sidan? Kalla sidan x.', fraga: 'Sidan:', svar: 13, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['4x', '52'], ['4x/4', '52/4'], ['x', '13']], enhet: 'cm', svarEnhet: 'cm' },
        { delBokstav: 'b', deltext: 'En rektangel har omkretsen 64 cm. Långsidan är 6 cm längre än kortsidan. Hur långa är sidorna? Kalla kortsidan x.', fraga: 'Kortsidan:', svar: 13, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 6 + x + x + 6', '64'], ['4x + 12', '64'], ['4x + 12 − 12', '64 − 12'], ['4x', '52'], ['4x/4', '52/4'], ['x', '13']], enhet: 'cm', svarEnhet: 'cm' },
        { delBokstav: '', fraga: 'Långsidan:', svar: 19, rader: 'utrakning', led: [['13 + 6', ''], ['', '19']], enhet: 'cm', svarEnhet: 'cm' } ] },
    { nr: 5, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'I en triangel är två vinklar lika stora. Den tredje vinkeln är 40°. Hur stora är de lika vinklarna? Kalla en av dem x.', fraga: 'Vinkeln:', svar: 70, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 40', '180'], ['2x + 40', '180'], ['2x + 40 − 40', '180 − 40'], ['2x', '140'], ['2x/2', '140/2'], ['x', '70']], enhet: '°', svarEnhet: '°' },
        { delBokstav: 'b', deltext: 'I en triangel är vinkel B tre gånger så stor som vinkel A, och vinkel C är 20° större än vinkel A. Hur stora är vinklarna? Kalla vinkel A x.', fraga: 'Vinkel A:', svar: 32, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + 3x + x + 20', '180'], ['5x + 20', '180'], ['5x + 20 − 20', '180 − 20'], ['5x', '160'], ['5x/5', '160/5'], ['x', '32']], enhet: '°', svarEnhet: '°' },
        { delBokstav: '', fraga: 'Vinkel B:', svar: 96, rader: 'utrakning', led: [['3 · 32', ''], ['', '96']], enhet: '°', svarEnhet: '°' },
        { delBokstav: '', fraga: 'Vinkel C:', svar: 52, rader: 'utrakning', led: [['32 + 20', ''], ['', '52']], enhet: '°', svarEnhet: '°' } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-9-b', namn: 'Problemlösning 1', titel: 'Plugg till slutprov åk 8 · Algebra · 9 Problemlösning 1–5',
  kortTitel: 'Problemlösning 1 · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 9 Problemlösning 1, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-9-problemlosning-1-B.md
  moment: [
    { namn: 'Följa instruktion', lov: ['alg-prob-instruktion:problem'] },
    { namn: 'Tal som följer varandra', lov: ['alg-prob-foljd:problem'] },
    { namn: 'Flera personer och saker', lov: ['alg-prob-delar:problem'] },
    { namn: 'Omkrets', lov: ['alg-prob-omkrets:problem'] },
    { namn: 'Vinklar', lov: ['alg-prob-vinklar:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Jag tänker på ett tal. Om jag adderar 38 till talet får jag 75. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 37, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['x + 38', '75'], ['x + 38 − 38', '75 − 38'], ['x', '37']] },
        { delBokstav: 'b', deltext: 'Jag tänker på ett tal. Om jag multiplicerar talet med 8 och sedan subtraherar 15 får jag 57. Vilket tal tänker jag på?', fraga: 'Talet:', svar: 9, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['8x − 15', '57'], ['8x − 15 + 15', '57 + 15'], ['8x', '72'], ['8x/8', '72/8'], ['x', '9']] },
        { delBokstav: 'c', deltext: 'Om jag dividerar ett tal med 5, adderar 7 och sedan multiplicerar med 2 får jag 36. Vilket är talet?', fraga: 'Talet:', svar: 55, rader: 'ekvation', variabel: 'x', minRader: 7, radkravFacit: true, led: [['2(x/5 + 7)', '36'], ['2x/5 + 14', '36'], ['2x/5 + 14 − 14', '36 − 14'], ['2x/5', '22'], ['2x/5 · 5', '22 · 5'], ['2x', '110'], ['2x/2', '110/2'], ['x', '55']] } ] },
    { nr: 2, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Två heltal följer varandra. Summan av dem är 71. Vilka är talen? Kalla det minsta talet x.', fraga: 'Minsta talet:', svar: 35, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 1', '71'], ['2x + 1', '71'], ['2x + 1 − 1', '71 − 1'], ['2x', '70'], ['2x/2', '70/2'], ['x', '35']] },
        { delBokstav: '', fraga: 'Största talet:', svar: 36, rader: 'utrakning', led: [['35 + 1', ''], ['', '36']] },
        { delBokstav: 'b', deltext: 'Tre udda tal följer varandra. Summan av dem är 81. Vilka är talen? Kalla det minsta talet x.', fraga: 'Minsta talet:', svar: 25, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 2 + x + 4', '81'], ['3x + 6', '81'], ['3x + 6 − 6', '81 − 6'], ['3x', '75'], ['3x/3', '75/3'], ['x', '25']] },
        { delBokstav: '', fraga: 'Mittersta talet:', svar: 27, rader: 'utrakning', led: [['25 + 2', ''], ['', '27']] },
        { delBokstav: '', fraga: 'Största talet:', svar: 29, rader: 'utrakning', led: [['25 + 4', ''], ['', '29']] } ] },
    { nr: 3, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'Nils är 7 år äldre än Saga. Tillsammans är de 43 år. Hur gamla är de? Kalla Sagas ålder x.', fraga: 'Saga:', svar: 18, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 7', '43'], ['2x + 7', '43'], ['2x + 7 − 7', '43 − 7'], ['2x', '36'], ['2x/2', '36/2'], ['x', '18']], enhet: 'år', svarEnhet: 'år' },
        { delBokstav: '', fraga: 'Nils:', svar: 25, rader: 'utrakning', led: [['18 + 7', ''], ['', '25']], enhet: 'år', svarEnhet: 'år' },
        { delBokstav: 'b', deltext: 'Edvin har 4 gånger så mycket pengar som Lova. Tillsammans har de 115 kr. Hur mycket har var och en? Kalla Lovas pengar x.', fraga: 'Lova:', svar: 23, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['x + 4x', '115'], ['5x', '115'], ['5x/5', '115/5'], ['x', '23']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Edvin:', svar: 92, rader: 'utrakning', led: [['4 · 23', ''], ['', '92']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: 'c', deltext: 'Ali har 6 kr mer än Mira, och Noa har tre gånger så mycket som Mira. Tillsammans har de 116 kr. Hur mycket har var och en? Kalla Miras pengar x.', fraga: 'Mira:', svar: 22, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 6 + 3x', '116'], ['5x + 6', '116'], ['5x + 6 − 6', '116 − 6'], ['5x', '110'], ['5x/5', '110/5'], ['x', '22']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Ali:', svar: 28, rader: 'utrakning', led: [['22 + 6', ''], ['', '28']], enhet: 'kr', svarEnhet: 'kr' },
        { delBokstav: '', fraga: 'Noa:', svar: 66, rader: 'utrakning', led: [['3 · 22', ''], ['', '66']], enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 4, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'En kvadrat har omkretsen 68 cm. Hur lång är sidan? Kalla sidan x.', fraga: 'Sidan:', svar: 17, rader: 'ekvation', variabel: 'x', minRader: 3, radkravFacit: true, led: [['4x', '68'], ['4x/4', '68/4'], ['x', '17']], enhet: 'cm', svarEnhet: 'cm' },
        { delBokstav: 'b', deltext: 'En rektangel har omkretsen 70 cm. Långsidan är 9 cm längre än kortsidan. Hur långa är sidorna? Kalla kortsidan x.', fraga: 'Kortsidan:', svar: 13, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 9 + x + x + 9', '70'], ['4x + 18', '70'], ['4x + 18 − 18', '70 − 18'], ['4x', '52'], ['4x/4', '52/4'], ['x', '13']], enhet: 'cm', svarEnhet: 'cm' },
        { delBokstav: '', fraga: 'Långsidan:', svar: 22, rader: 'utrakning', led: [['13 + 9', ''], ['', '22']], enhet: 'cm', svarEnhet: 'cm' } ] },
    { nr: 5, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', utanBokstav: true,
      delar: [
        { delBokstav: 'a', deltext: 'I en triangel är två vinklar lika stora. Den tredje vinkeln är 70°. Hur stora är de lika vinklarna? Kalla en av dem x.', fraga: 'Vinkeln:', svar: 55, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + x + 70', '180'], ['2x + 70', '180'], ['2x + 70 − 70', '180 − 70'], ['2x', '110'], ['2x/2', '110/2'], ['x', '55']], enhet: '°', svarEnhet: '°' },
        { delBokstav: 'b', deltext: 'I en triangel är vinkel B fyra gånger så stor som vinkel A, och vinkel C är 30° större än vinkel A. Hur stora är vinklarna? Kalla vinkel A x.', fraga: 'Vinkel A:', svar: 25, rader: 'ekvation', variabel: 'x', minRader: 5, radkravFacit: true, led: [['x + 4x + x + 30', '180'], ['6x + 30', '180'], ['6x + 30 − 30', '180 − 30'], ['6x', '150'], ['6x/6', '150/6'], ['x', '25']], enhet: '°', svarEnhet: '°' },
        { delBokstav: '', fraga: 'Vinkel B:', svar: 100, rader: 'utrakning', led: [['4 · 25', ''], ['', '100']], enhet: '°', svarEnhet: '°' },
        { delBokstav: '', fraga: 'Vinkel C:', svar: 55, rader: 'utrakning', led: [['25 + 30', ''], ['', '55']], enhet: '°', svarEnhet: '°' } ] }
  ]
});
