/* ak7-tp-alg-5.js — TERMINSPROVET, Algebra, bok 5 "Problemlösning", variant A och B (Joachim 2026-12-11, order Terminsprov, del
   Algebra). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-alg-5-a och ak7-tp-alg-5-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-algebra-5-problemlosning.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN"): bokstäverna x, y och n på knappsatsen (keypadBokstaver).
   Rättningen följer facits märkning: form: uttryck → uttryck (bladens uttrycksrättning), form: förenklat → forenkla
   (AlgBrak.gradePoly), insättning med mellanled/metodled → insatt (bladens insättning, leden på värde), radform
   ekvation och uträkning → rader (ekvationssidans radfunktion; EkvRattare i läget utskriven). Bok 4: ekvationen står
   tryckt som radernas första rad (ekvation). led: facits kedja eller rader. svarEnhet: facits enhet ("7 år"). */
Repprov.registrera({
  id: 'ak7-tp-alg-5-a', namn: 'Problemlösning', titel: 'Plugg till slutprov · Algebra · 5 Problemlösning · variant A',
  kortTitel: 'Problemlösning · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 5 Problemlösning, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-5-problemlosning.md
  moment: [
    { namn: 'Följa instruktion', lov: ['alg-prob-instruktion:problem'] },
    { namn: 'Tal som följer varandra', lov: ['alg-prob-foljd:problem'] },
    { namn: 'Flera personer och saker', lov: ['alg-prob-delar:problem'] },
    { namn: 'Omkrets', lov: ['alg-prob-omkrets:problem'] },
    { namn: 'Vinklar', lov: ['alg-prob-vinklar:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Jag tänker på ett tal. Om jag multiplicerar talet med 6 och sedan adderar 11 får jag 59. Vilket tal tänker jag på?',
      delar: [
        { fraga: '', svar: 8, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['6x + 11', '59'], ['6x + 11 − 11', '59 − 11'], ['6x', '48'], ['6x/6', '48/6'], ['x', '8']] } ] },
    { nr: 2, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Om jag dividerar ett tal med 5 och sedan minskar med 4 får jag 7. Vilket är talet?',
      delar: [
        { fraga: '', svar: 55, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x/5 − 4', '7'], ['x/5 − 4 + 4', '7 + 4'], ['x/5', '11'], ['x/5 · 5', '11 · 5'], ['x', '55']] } ] },
    { nr: 3, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Tre heltal följer varandra. Summan av dem är 87. Vilka är talen? Kalla det minsta talet x.', utanBokstav: true,
      delar: [
        { fraga: 'Minsta talet:', svar: 28, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x + x + 1 + x + 2', '87'], ['3x + 3', '87'], ['3x + 3 − 3', '87 − 3'], ['3x', '84'], ['3x/3', '84/3'], ['x', '28']] },
        { fraga: 'Mittersta talet:', svar: 29, rader: 'utrakning', led: [['28 + 1', ''], ['', '29']] },
        { fraga: 'Största talet:', svar: 30, rader: 'utrakning', led: [['28 + 2', ''], ['', '30']] } ] },
    { nr: 4, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Hugo är 8 år äldre än Elsa. Tillsammans är de 46 år. Hur gamla är de? Kalla Elsas ålder x.', utanBokstav: true,
      delar: [
        { fraga: 'Elsa:', svar: 19, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x + x + 8', '46'], ['2x + 8', '46'], ['2x + 8 − 8', '46 − 8'], ['2x', '38'], ['2x/2', '38/2'], ['x', '19']], enhet: 'år', svarEnhet: 'år' },
        { fraga: 'Hugo:', svar: 27, rader: 'utrakning', led: [['19 + 8', ''], ['', '27']], enhet: 'år', svarEnhet: 'år' } ] },
    { nr: 5, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Vincent har 4 gånger så mycket pengar som Saga. Tillsammans har de 65 kr. Hur mycket har var och en? Kalla Sagas pengar x.', utanBokstav: true,
      delar: [
        { fraga: 'Saga:', svar: 13, rader: 'ekvation', variabel: 'x', minRader: 3, led: [['x + 4x', '65'], ['5x', '65'], ['5x/5', '65/5'], ['x', '13']], enhet: 'kr', svarEnhet: 'kr' },
        { fraga: 'Vincent:', svar: 52, rader: 'utrakning', led: [['4 · 13', ''], ['', '52']], enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 6, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'En rektangel har omkretsen 58 cm. Långsidan är 7 cm längre än kortsidan. Hur långa är sidorna? Kalla kortsidan x.', utanBokstav: true,
      delar: [
        { fraga: 'Kortsidan:', svar: 11, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x + x + 7 + x + x + 7', '58'], ['4x + 14', '58'], ['4x + 14 − 14', '58 − 14'], ['4x', '44'], ['4x/4', '44/4'], ['x', '11']], enhet: 'cm', svarEnhet: 'cm' },
        { fraga: 'Långsidan:', svar: 18, rader: 'utrakning', led: [['11 + 7', ''], ['', '18']], enhet: 'cm', svarEnhet: 'cm' } ] },
    { nr: 7, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'I en triangel är vinkel B dubbelt så stor som vinkel A, och vinkel C är tre gånger så stor som vinkel A. Hur stora är vinklarna? Kalla vinkel A x.', utanBokstav: true,
      delar: [
        { fraga: 'Vinkel A:', svar: 30, rader: 'ekvation', variabel: 'x', minRader: 3, led: [['x + 2x + 3x', '180'], ['6x', '180'], ['6x/6', '180/6'], ['x', '30']], enhet: '°', svarEnhet: '°' },
        { fraga: 'Vinkel B:', svar: 60, rader: 'utrakning', led: [['2 · 30', ''], ['', '60']], enhet: '°', svarEnhet: '°' },
        { fraga: 'Vinkel C:', svar: 90, rader: 'utrakning', led: [['3 · 30', ''], ['', '90']], enhet: '°', svarEnhet: '°' } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-alg-5-b', namn: 'Problemlösning', titel: 'Plugg till slutprov · Algebra · 5 Problemlösning · variant B',
  kortTitel: 'Problemlösning · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 5 Problemlösning, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-5-problemlosning-B.md
  moment: [
    { namn: 'Följa instruktion', lov: ['alg-prob-instruktion:problem'] },
    { namn: 'Tal som följer varandra', lov: ['alg-prob-foljd:problem'] },
    { namn: 'Flera personer och saker', lov: ['alg-prob-delar:problem'] },
    { namn: 'Omkrets', lov: ['alg-prob-omkrets:problem'] },
    { namn: 'Vinklar', lov: ['alg-prob-vinklar:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Jag tänker på ett tal. Om jag multiplicerar talet med 7 och sedan adderar 15 får jag 85. Vilket tal tänker jag på?',
      delar: [
        { fraga: '', svar: 10, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['7x + 15', '85'], ['7x + 15 − 15', '85 − 15'], ['7x', '70'], ['7x/7', '70/7'], ['x', '10']] } ] },
    { nr: 2, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Om jag dividerar ett tal med 6 och sedan minskar med 3 får jag 8. Vilket är talet?',
      delar: [
        { fraga: '', svar: 66, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x/6 − 3', '8'], ['x/6 − 3 + 3', '8 + 3'], ['x/6', '11'], ['x/6 · 6', '11 · 6'], ['x', '66']] } ] },
    { nr: 3, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Tre heltal följer varandra. Summan av dem är 114. Vilka är talen? Kalla det minsta talet x.', utanBokstav: true,
      delar: [
        { fraga: 'Minsta talet:', svar: 37, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x + x + 1 + x + 2', '114'], ['3x + 3', '114'], ['3x + 3 − 3', '114 − 3'], ['3x', '111'], ['3x/3', '111/3'], ['x', '37']] },
        { fraga: 'Mittersta talet:', svar: 38, rader: 'utrakning', led: [['37 + 1', ''], ['', '38']] },
        { fraga: 'Största talet:', svar: 39, rader: 'utrakning', led: [['37 + 2', ''], ['', '39']] } ] },
    { nr: 4, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Otto är 10 år äldre än Tilde. Tillsammans är de 52 år. Hur gamla är de? Kalla Tildes ålder x.', utanBokstav: true,
      delar: [
        { fraga: 'Tilde:', svar: 21, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x + x + 10', '52'], ['2x + 10', '52'], ['2x + 10 − 10', '52 − 10'], ['2x', '42'], ['2x/2', '42/2'], ['x', '21']], enhet: 'år', svarEnhet: 'år' },
        { fraga: 'Otto:', svar: 31, rader: 'utrakning', led: [['21 + 10', ''], ['', '31']], enhet: 'år', svarEnhet: 'år' } ] },
    { nr: 5, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'Alva har 3 gånger så mycket pengar som Nils. Tillsammans har de 84 kr. Hur mycket har var och en? Kalla Nils pengar x.', utanBokstav: true,
      delar: [
        { fraga: 'Nils:', svar: 21, rader: 'ekvation', variabel: 'x', minRader: 3, led: [['x + 3x', '84'], ['4x', '84'], ['4x/4', '84/4'], ['x', '21']], enhet: 'kr', svarEnhet: 'kr' },
        { fraga: 'Alva:', svar: 63, rader: 'utrakning', led: [['3 · 21', ''], ['', '63']], enhet: 'kr', svarEnhet: 'kr' } ] },
    { nr: 6, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'En rektangel har omkretsen 74 cm. Långsidan är 11 cm längre än kortsidan. Hur långa är sidorna? Kalla kortsidan x.', utanBokstav: true,
      delar: [
        { fraga: 'Kortsidan:', svar: 13, rader: 'ekvation', variabel: 'x', minRader: 5, led: [['x + x + 11 + x + x + 11', '74'], ['4x + 22', '74'], ['4x + 22 − 22', '74 − 22'], ['4x', '52'], ['4x/4', '52/4'], ['x', '13']], enhet: 'cm', svarEnhet: 'cm' },
        { fraga: 'Långsidan:', svar: 24, rader: 'utrakning', led: [['13 + 11', ''], ['', '24']], enhet: 'cm', svarEnhet: 'cm' } ] },
    { nr: 7, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.', intro: 'I en triangel är vinkel B tre gånger så stor som vinkel A, och vinkel C är åtta gånger så stor som vinkel A. Hur stora är vinklarna? Kalla vinkel A x.', utanBokstav: true,
      delar: [
        { fraga: 'Vinkel A:', svar: 15, rader: 'ekvation', variabel: 'x', minRader: 3, led: [['x + 3x + 8x', '180'], ['12x', '180'], ['12x/12', '180/12'], ['x', '15']], enhet: '°', svarEnhet: '°' },
        { fraga: 'Vinkel B:', svar: 45, rader: 'utrakning', led: [['3 · 15', ''], ['', '45']], enhet: '°', svarEnhet: '°' },
        { fraga: 'Vinkel C:', svar: 120, rader: 'utrakning', led: [['8 · 15', ''], ['', '120']], enhet: '°', svarEnhet: '°' } ] }
  ]
});
