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
   tryckt som radernas första rad (ekvation). led: facits kedja eller rader. svarEnhet: facits enhet ("7 år").
   PROBLEMLÖSNINGEN (lov alg-prob-*, order Joachim 2026-12-15): en del per problem. prob: problemlösningsmotorns modell
   (ProbModell: delar, relationer och villkor, tagna ur facit; probtp.py), ritad med ProbBlad (Följa instruktion: ekvation,
   balansmetoden, svar) eller ProbBlad2 (femstegsformen) och rättad med ProbRattare vid Avsluta och rätta. losning:
   facits rader och uträkningar (grinden och röken rättar dem). */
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
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Jag tänker på ett tal. Om jag multiplicerar talet med 6 och sedan adderar 11 får jag 59. Vilket tal tänker jag på?',
      delar: [
        { fraga: '', prob: { id: 'tp-1', typ: 'instruktion', form: 'ekvation', nod: 'alg-prob-instruktion:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'talet' }], relationer: [], villkor: ['6·A + 11 = 59'], svarDelar: ['A'], facit: [8], losning: { x: 'A', led: [['6x + 11', '59'], ['6x + 11 − 11', '59 − 11'], ['6x', '48'], ['6x/6', '48/6'], ['x', '8']], berakning: {  } } } } ] },
    { nr: 2, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Om jag dividerar ett tal med 5 och sedan minskar med 4 får jag 7. Vilket är talet?',
      delar: [
        { fraga: '', prob: { id: 'tp-2', typ: 'instruktion', form: 'ekvation', nod: 'alg-prob-instruktion:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'talet' }], relationer: [], villkor: ['A/5 − 4 = 7'], svarDelar: ['A'], facit: [55], losning: { x: 'A', led: [['x/5 − 4', '7'], ['x/5 − 4 + 4', '7 + 4'], ['x/5', '11'], ['x/5 · 5', '11 · 5'], ['x', '55']], berakning: {  } } } } ] },
    { nr: 3, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Två heltal följer varandra. Summan av dem är 41. Vilka är talen? Kalla det minsta talet x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-3', typ: 'foljd', form: 'femsteg', nod: 'alg-prob-foljd:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Minsta talet' }, { nyckel: 'B', namn: 'Största talet' }], relationer: ['B = A + 1'], villkor: ['A + A + 1 = 41'], svarDelar: ['A', 'B'], facit: [20, 21], losning: { x: 'A', led: [['x + x + 1', '41'], ['2x + 1', '41'], ['2x + 1 − 1', '41 − 1'], ['2x', '40'], ['2x/2', '40/2'], ['x', '20']], berakning: { B: '20 + 1' } } } } ] },
    { nr: 4, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Tre heltal följer varandra. Summan av dem är 87. Vilka är talen? Kalla det minsta talet x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-4', typ: 'foljd', form: 'femsteg', nod: 'alg-prob-foljd:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Minsta talet' }, { nyckel: 'B', namn: 'Mittersta talet' }, { nyckel: 'C', namn: 'Största talet' }], relationer: ['B = A + 1', 'C = A + 2'], villkor: ['A + A + 1 + A + 2 = 87'], svarDelar: ['A', 'B', 'C'], facit: [28, 29, 30], losning: { x: 'A', led: [['x + x + 1 + x + 2', '87'], ['3x + 3', '87'], ['3x + 3 − 3', '87 − 3'], ['3x', '84'], ['3x/3', '84/3'], ['x', '28']], berakning: { B: '28 + 1', C: '28 + 2' } } } } ] },
    { nr: 5, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Hugo är 8 år äldre än Elsa. Tillsammans är de 46 år. Hur gamla är de? Kalla Elsas ålder x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-5', typ: 'delar', form: 'femsteg', nod: 'alg-prob-delar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Elsa' }, { nyckel: 'B', namn: 'Hugo' }], relationer: ['B = A + 8'], villkor: ['A + A + 8 = 46'], enhet: 'år', svarDelar: ['A', 'B'], facit: [19, 27], losning: { x: 'A', led: [['x + x + 8', '46'], ['2x + 8', '46'], ['2x + 8 − 8', '46 − 8'], ['2x', '38'], ['2x/2', '38/2'], ['x', '19']], berakning: { B: '19 + 8' } } } } ] },
    { nr: 6, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Vincent har 4 gånger så mycket pengar som Saga. Tillsammans har de 65 kr. Hur mycket har var och en? Kalla Sagas pengar x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-6', typ: 'delar', form: 'femsteg', nod: 'alg-prob-delar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Saga' }, { nyckel: 'B', namn: 'Vincent' }], relationer: ['B = 4 · A'], villkor: ['A + 4·A = 65'], enhet: 'kr', svarDelar: ['A', 'B'], facit: [13, 52], losning: { x: 'A', led: [['x + 4x', '65'], ['5x', '65'], ['5x/5', '65/5'], ['x', '13']], berakning: { B: '4 · 13' } } } } ] },
    { nr: 7, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'En kvadrat har sidan (x + 2) cm. Omkretsen är 36 cm. Vilket värde har x?',
      delar: [
        { fraga: '', prob: { id: 'tp-7', typ: 'omkrets', form: 'femsteg', nod: 'alg-prob-omkrets:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'x' }], relationer: [], villkor: ['A + 2 + A + 2 + A + 2 + A + 2 = 36'], svarDelar: ['A'], facit: [7], losning: { x: 'A', led: [['x + 2 + x + 2 + x + 2 + x + 2', '36'], ['4x + 8', '36'], ['4x + 8 − 8', '36 − 8'], ['4x', '28'], ['4x/4', '28/4'], ['x', '7']], berakning: {  } } } } ] },
    { nr: 8, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'En rektangel har omkretsen 58 cm. Långsidan är 7 cm längre än kortsidan. Hur långa är sidorna? Kalla kortsidan x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-8', typ: 'omkrets', form: 'femsteg', nod: 'alg-prob-omkrets:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Kortsidan' }, { nyckel: 'B', namn: 'Långsidan' }], relationer: ['B = A + 7'], villkor: ['A + A + 7 + A + A + 7 = 58'], enhet: 'cm', svarDelar: ['A', 'B'], facit: [11, 18], losning: { x: 'A', led: [['x + x + 7 + x + x + 7', '58'], ['4x + 14', '58'], ['4x + 14 − 14', '58 − 14'], ['4x', '44'], ['4x/4', '44/4'], ['x', '11']], berakning: { B: '11 + 7' } }, fig: { typ: 'rektangel', bredd: '', hojd: '', alt: 'Rektangel med omkretsen 58 cm', under: 'Omkrets 58 cm' } } } ] },
    { nr: 9, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'I triangeln ABC är vinkel A och vinkel B lika stora. Vinkel C är 70°. Hur stor är vinkel A? Kalla vinkel A x.',
      delar: [
        { fraga: '', prob: { id: 'tp-9', typ: 'vinklar', form: 'femsteg', nod: 'alg-prob-vinklar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Vinkel A' }], relationer: [], villkor: ['A + A + 70 = 180'], enhet: 'grader', svarDelar: ['A'], facit: [55], losning: { x: 'A', led: [['x + x + 70', '180'], ['2x + 70', '180'], ['2x + 70 − 70', '180 − 70'], ['2x', '110'], ['2x/2', '110/2'], ['x', '55']], berakning: {  } } } } ] },
    { nr: 10, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'I en triangel är vinkel B dubbelt så stor som vinkel A, och vinkel C är tre gånger så stor som vinkel A. Hur stora är vinklarna? Kalla vinkel A x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-10', typ: 'vinklar', form: 'femsteg', nod: 'alg-prob-vinklar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Vinkel A' }, { nyckel: 'B', namn: 'Vinkel B' }, { nyckel: 'C', namn: 'Vinkel C' }], relationer: ['B = 2 · A', 'C = 3 · A'], villkor: ['A + 2·A + 3·A = 180'], enhet: 'grader', svarDelar: ['A', 'B', 'C'], facit: [30, 60, 90], losning: { x: 'A', led: [['x + 2x + 3x', '180'], ['6x', '180'], ['6x/6', '180/6'], ['x', '30']], berakning: { B: '2 · 30', C: '3 · 30' } }, fig: { typ: 'vinkeltriangel', horn: ['A', 'B', 'C'], vinklar: ['', '', ''] } } } ] }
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
    { nr: 1, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Jag tänker på ett tal. Om jag multiplicerar talet med 7 och sedan adderar 15 får jag 85. Vilket tal tänker jag på?',
      delar: [
        { fraga: '', prob: { id: 'tp-1', typ: 'instruktion', form: 'ekvation', nod: 'alg-prob-instruktion:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'talet' }], relationer: [], villkor: ['7·A + 15 = 85'], svarDelar: ['A'], facit: [10], losning: { x: 'A', led: [['7x + 15', '85'], ['7x + 15 − 15', '85 − 15'], ['7x', '70'], ['7x/7', '70/7'], ['x', '10']], berakning: {  } } } } ] },
    { nr: 2, lov: 'alg-prob-instruktion:problem', moment: 'Följa instruktion', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Om jag dividerar ett tal med 6 och sedan minskar med 3 får jag 8. Vilket är talet?',
      delar: [
        { fraga: '', prob: { id: 'tp-2', typ: 'instruktion', form: 'ekvation', nod: 'alg-prob-instruktion:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'talet' }], relationer: [], villkor: ['A/6 − 3 = 8'], svarDelar: ['A'], facit: [66], losning: { x: 'A', led: [['x/6 − 3', '8'], ['x/6 − 3 + 3', '8 + 3'], ['x/6', '11'], ['x/6 · 6', '11 · 6'], ['x', '66']], berakning: {  } } } } ] },
    { nr: 3, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Två heltal följer varandra. Summan av dem är 67. Vilka är talen? Kalla det minsta talet x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-3', typ: 'foljd', form: 'femsteg', nod: 'alg-prob-foljd:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Minsta talet' }, { nyckel: 'B', namn: 'Största talet' }], relationer: ['B = A + 1'], villkor: ['A + A + 1 = 67'], svarDelar: ['A', 'B'], facit: [33, 34], losning: { x: 'A', led: [['x + x + 1', '67'], ['2x + 1', '67'], ['2x + 1 − 1', '67 − 1'], ['2x', '66'], ['2x/2', '66/2'], ['x', '33']], berakning: { B: '33 + 1' } } } } ] },
    { nr: 4, lov: 'alg-prob-foljd:problem', moment: 'Tal som följer varandra', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Tre heltal följer varandra. Summan av dem är 114. Vilka är talen? Kalla det minsta talet x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-4', typ: 'foljd', form: 'femsteg', nod: 'alg-prob-foljd:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Minsta talet' }, { nyckel: 'B', namn: 'Mittersta talet' }, { nyckel: 'C', namn: 'Största talet' }], relationer: ['B = A + 1', 'C = A + 2'], villkor: ['A + A + 1 + A + 2 = 114'], svarDelar: ['A', 'B', 'C'], facit: [37, 38, 39], losning: { x: 'A', led: [['x + x + 1 + x + 2', '114'], ['3x + 3', '114'], ['3x + 3 − 3', '114 − 3'], ['3x', '111'], ['3x/3', '111/3'], ['x', '37']], berakning: { B: '37 + 1', C: '37 + 2' } } } } ] },
    { nr: 5, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Otto är 10 år äldre än Tilde. Tillsammans är de 52 år. Hur gamla är de? Kalla Tildes ålder x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-5', typ: 'delar', form: 'femsteg', nod: 'alg-prob-delar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Tilde' }, { nyckel: 'B', namn: 'Otto' }], relationer: ['B = A + 10'], villkor: ['A + A + 10 = 52'], enhet: 'år', svarDelar: ['A', 'B'], facit: [21, 31], losning: { x: 'A', led: [['x + x + 10', '52'], ['2x + 10', '52'], ['2x + 10 − 10', '52 − 10'], ['2x', '42'], ['2x/2', '42/2'], ['x', '21']], berakning: { B: '21 + 10' } } } } ] },
    { nr: 6, lov: 'alg-prob-delar:problem', moment: 'Flera personer och saker', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'Alva har 3 gånger så mycket pengar som Nils. Tillsammans har de 84 kr. Hur mycket har var och en? Kalla Nils pengar x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-6', typ: 'delar', form: 'femsteg', nod: 'alg-prob-delar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Nils' }, { nyckel: 'B', namn: 'Alva' }], relationer: ['B = 3 · A'], villkor: ['A + 3·A = 84'], enhet: 'kr', svarDelar: ['A', 'B'], facit: [21, 63], losning: { x: 'A', led: [['x + 3x', '84'], ['4x', '84'], ['4x/4', '84/4'], ['x', '21']], berakning: { B: '3 · 21' } } } } ] },
    { nr: 7, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'En kvadrat har sidan (x + 5) cm. Omkretsen är 52 cm. Vilket värde har x?',
      delar: [
        { fraga: '', prob: { id: 'tp-7', typ: 'omkrets', form: 'femsteg', nod: 'alg-prob-omkrets:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'x' }], relationer: [], villkor: ['A + 5 + A + 5 + A + 5 + A + 5 = 52'], svarDelar: ['A'], facit: [8], losning: { x: 'A', led: [['x + 5 + x + 5 + x + 5 + x + 5', '52'], ['4x + 20', '52'], ['4x + 20 − 20', '52 − 20'], ['4x', '32'], ['4x/4', '32/4'], ['x', '8']], berakning: {  } } } } ] },
    { nr: 8, lov: 'alg-prob-omkrets:problem', moment: 'Omkrets', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'En rektangel har omkretsen 74 cm. Långsidan är 11 cm längre än kortsidan. Hur långa är sidorna? Kalla kortsidan x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-8', typ: 'omkrets', form: 'femsteg', nod: 'alg-prob-omkrets:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Kortsidan' }, { nyckel: 'B', namn: 'Långsidan' }], relationer: ['B = A + 11'], villkor: ['A + A + 11 + A + A + 11 = 74'], enhet: 'cm', svarDelar: ['A', 'B'], facit: [13, 24], losning: { x: 'A', led: [['x + x + 11 + x + x + 11', '74'], ['4x + 22', '74'], ['4x + 22 − 22', '74 − 22'], ['4x', '52'], ['4x/4', '52/4'], ['x', '13']], berakning: { B: '13 + 11' } }, fig: { typ: 'rektangel', bredd: '', hojd: '', alt: 'Rektangel med omkretsen 74 cm', under: 'Omkrets 74 cm' } } } ] },
    { nr: 9, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'I triangeln ABC är vinkel A och vinkel B lika stora. Vinkel C är 40°. Hur stor är vinkel A? Kalla vinkel A x.',
      delar: [
        { fraga: '', prob: { id: 'tp-9', typ: 'vinklar', form: 'femsteg', nod: 'alg-prob-vinklar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Vinkel A' }], relationer: [], villkor: ['A + A + 40 = 180'], enhet: 'grader', svarDelar: ['A'], facit: [70], losning: { x: 'A', led: [['x + x + 40', '180'], ['2x + 40', '180'], ['2x + 40 − 40', '180 − 40'], ['2x', '140'], ['2x/2', '140/2'], ['x', '70']], berakning: {  } } } } ] },
    { nr: 10, lov: 'alg-prob-vinklar:problem', moment: 'Vinklar', rubrik: 'Lös uppgiften med en ekvation och balansmetoden. Skriv uträkningen rad för rad.', intro: 'I en triangel är vinkel B tre gånger så stor som vinkel A, och vinkel C är åtta gånger så stor som vinkel A. Hur stora är vinklarna? Kalla vinkel A x.', utanBokstav: true,
      delar: [
        { fraga: '', prob: { id: 'tp-10', typ: 'vinklar', form: 'femsteg', nod: 'alg-prob-vinklar:problem', variabel: 'x', delar: [{ nyckel: 'A', namn: 'Vinkel A' }, { nyckel: 'B', namn: 'Vinkel B' }, { nyckel: 'C', namn: 'Vinkel C' }], relationer: ['B = 3 · A', 'C = 8 · A'], villkor: ['A + 3·A + 8·A = 180'], enhet: 'grader', svarDelar: ['A', 'B', 'C'], facit: [15, 45, 120], losning: { x: 'A', led: [['x + 3x + 8x', '180'], ['12x', '180'], ['12x/12', '180/12'], ['x', '15']], berakning: { B: '3 · 15', C: '8 · 15' } }, fig: { typ: 'vinkeltriangel', horn: ['A', 'B', 'C'], vinklar: ['', '', ''] } } } ] }
  ]
});
