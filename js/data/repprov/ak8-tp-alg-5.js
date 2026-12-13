/* ak8-tp-alg-5.js — TERMINSPROVET ÅK 8, Algebra, bok 5 "Mönster", variant A och B (order Joachim 2026-12-13, "Terminsprov
   åk 8, del Algebra, tio böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV): ak8-tp-alg-5-a och ak8-tp-alg-5-b,
   öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-algebra-5-monster.md (A) och -B.md (B), kontrollräknade, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN", som åk 7:s Algebra): form: uttryck → uttryck, form: förenklat
   → forenkla (AlgBrak.gradePoly; kedja: facit är en kedja och eleven får skriva den; parentesled: ledet utan parentes
   krävs, rättat av åttans MellanledRattare mot uttrycket), insättning → insatt, radform ekvation och uträkning → rader
   (EkvRattare i läget utskriven; ekvation: ekvationen står tryckt först; parentesrad: raden utan parentes krävs).
   inteForenklat: ett redan förenklat uttryck godtas inte (mellanledsregeln mot förenklingen). potenser: true —
   potensknappen; svar med potenser med högsta graden först (KONVENTIONER §3). */
Repprov.registrera({
  id: 'ak8-tp-alg-5-a', namn: 'Mönster', titel: 'Plugg till slutprov åk 8 · Algebra · 5 Mönster',
  kortTitel: 'Mönster · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 5 Mönster, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-5-monster.md
  moment: [
    { namn: 'Fortsätta talföljder', lov: ['alg-talfoljd:resonera'] },
    { namn: 'Välja och skapa uttryck', lov: ['alg-monster-uttryck:kommunikation'] },
    { namn: 'Räkna med uttryck, talet och numret', lov: ['alg-monster-rakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-talfoljd:resonera', moment: 'Fortsätta talföljder', rubrik: 'Skriv de tre nästa talen.',
      delar: [
        { fraga: '7   13   19   25   ☐   ☐   ☐', luckor: [31, 37, 43] },
        { fraga: '41   34   27   20   ☐   ☐   ☐', luckor: [13, 6, -1] },
        { fraga: '1,6   2,3   3   3,7   ☐   ☐   ☐', luckor: [4.4, 5.1, 5.8] },
        { fraga: '5   6   8   11   ☐   ☐   ☐', luckor: [15, 20, 26] } ] },
    { nr: 2, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Vilket av uttrycken beskriver talföljden? Skriv uttrycket.',
      delar: [
        { fraga: '7   14   21   28   …        Uttryck: 7n,  n + 7,  7n + 7', svar: '7n', uttryck: true, likhet: false },
        { fraga: '9   13   17   21   …        Uttryck: 4n + 5,  9n,  n + 4', svar: '4n + 5', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Skriv ett uttryck för tal nummer n.',
      delar: [
        { fraga: '8   16   24   32   …', svar: '8n', uttryck: true, likhet: false },
        { fraga: '11   18   25   32   …', svar: '7n + 4', uttryck: true, likhet: false },
        { fraga: '21   29   37   45   …', svar: '8n + 13', uttryck: true, likhet: false },
        { fraga: '44   39   34   29   …', svar: ['49 − 5n', '−5n + 49'], uttryck: true, likhet: false } ] },
    { nr: 4, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Skriv ett uttryck för antalet stickor i figur n.',
      delar: [
        { fraga: '(Figur: en figurserie av stickor. Figur 1 har 4 stickor, figur 2 har 7 stickor och figur 3 har 10 stickor.)', svar: '3n + 1', uttryck: true, likhet: false },
        { fraga: '(Figur: en figurserie av stickor. Figur 1 har 8 stickor, figur 2 har 13 stickor och figur 3 har 18 stickor.)', svar: '5n + 3', uttryck: true, likhet: false },
        { fraga: '(Figur: en figurserie av stickor. Figur 1 har 2 stickor, figur 2 har 8 stickor och figur 3 har 14 stickor.)', svar: '6n − 4', uttryck: true, likhet: false } ] },
    { nr: 5, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck, talet och numret', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'Talföljden beskrivs av 3n + 14. Vilket är tal nummer 10?', svar: 44, visa: '44', insatt: { uttryck: '3n + 14', varden: { n: 10 } }, mellanled: true, led: '3 · 10 + 14 = 30 + 14 = 44', likhet: false },
        { fraga: 'Talföljden beskrivs av 8n − 3. Vilket är tal nummer 50?', svar: 397, visa: '397', insatt: { uttryck: '8n − 3', varden: { n: 50 } }, mellanled: true, led: '8 · 50 − 3 = 400 − 3 = 397', likhet: false },
        { fraga: 'Figur n har 6n + 4 rutor. Hur många rutor har figur 85?', svar: 514, visa: '514', insatt: { uttryck: '6n + 4', varden: { n: 85 } }, mellanled: true, led: '6 · 85 + 4 = 510 + 4 = 514', likhet: false },
        { fraga: 'Talföljden beskrivs av 70 − 4n. Vilket är tal nummer 30?', svar: -50, visa: '−50', insatt: { uttryck: '70 − 4n', varden: { n: 30 } }, mellanled: true, led: '70 − 4 · 30 = 70 − 120 = −50', likhet: false } ] },
    { nr: 6, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Skriv ett uttryck för tal nummer n.',
      delar: [
        { fraga: '2,5   5   7,5   10   …', svar: '2,5n', uttryck: true, likhet: false },
        { fraga: '1,5   3,5   5,5   7,5   …', svar: '2n − 0,5', uttryck: true, likhet: false },
        { fraga: '−3   −7   −11   −15   …', svar: ['1 − 4n', '−4n + 1'], uttryck: true, likhet: false },
        { fraga: '0,8   1,1   1,4   1,7   …', svar: '0,3n + 0,5', uttryck: true, likhet: false } ] },
    { nr: 7, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: '', intro: '(Figur: blå plattor i en rad, omgivna av vita plattor. Figur 1 har 1 blå och 8 vita plattor, figur 2 har 2 blå och 10 vita, figur 3 har 3 blå och 12 vita.)',
      delar: [
        { fraga: 'Hur många vita plattor har figur 4?', svar: 14, visa: '14', likhet: false },
        { fraga: 'Skriv ett uttryck för antalet vita plattor i figur n.', svar: '2n + 6', uttryck: true, likhet: false },
        { fraga: 'Skriv ett uttryck för det totala antalet plattor i figur n.', svar: '3n + 6', uttryck: true, likhet: false },
        { fraga: 'Hur många plattor har figur 40 totalt? Skriv mellanleden.', svar: 126, visa: '126', insatt: { uttryck: '3n + 6', varden: { n: 40 } }, mellanled: true, led: '3 · 40 + 6 = 120 + 6 = 126', likhet: false } ] },
    { nr: 8, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Talföljd och uttryck med n².',
      delar: [
        { fraga: 'Skriv de två nästa talen:   1   4   9   16   ☐   ☐', luckor: [25, 36] },
        { fraga: 'Skriv ett uttryck för tal nummer n:   3   12   27   48   …', svar: '3n²', uttryck: true, likhet: false },
        { fraga: 'Skriv ett uttryck för tal nummer n:   2   5   10   17   …', svar: 'n² + 1', uttryck: true, likhet: false },
        { fraga: 'Talföljden beskrivs av n² + 2. Vilket är tal nummer 12? Skriv mellanleden.', svar: 146, visa: '146', insatt: { uttryck: 'n² + 2', varden: { n: 12 } }, metodled: true, led: '12² + 2 = 144 + 2 = 146', likhet: false } ] },
    { nr: 9, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck, talet och numret', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.',
      delar: [
        { deltext: 'Talföljden beskrivs av 4n + 3. Vilket nummer har talet 43? Ställ upp en ekvation och lös den rad för rad.', svar: 10, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['4n + 3', '43'], ['4n + 3 − 3', '43 − 3'], ['4n', '40'], ['4n/4', '40/4'], ['n', '10']] },
        { deltext: 'Talföljden beskrivs av 7n − 5. Vilket nummer har talet 156? Ställ upp en ekvation och lös den rad för rad.', svar: 23, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['7n − 5', '156'], ['7n − 5 + 5', '156 + 5'], ['7n', '161'], ['7n/7', '161/7'], ['n', '23']] },
        { deltext: 'Figur n har 3n + 8 stickor. Vilken figur har 158 stickor? Ställ upp en ekvation och lös den rad för rad.', svar: 50, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['3n + 8', '158'], ['3n + 8 − 8', '158 − 8'], ['3n', '150'], ['3n/3', '150/3'], ['n', '50']] },
        { deltext: 'Talföljden beskrivs av 90 − 6n. Vilket nummer har talet −30? Ställ upp en ekvation och lös den rad för rad.', svar: 20, rader: 'ekvation', variabel: 'n', minRader: 7, radkravFacit: true, led: [['90 − 6n', '−30'], ['90 − 6n + 6n', '−30 + 6n'], ['90', '6n − 30'], ['90 + 30', '6n − 30 + 30'], ['120', '6n'], ['120/6', '6n/6'], ['20', 'n'], ['n', '20']] } ] },
    { nr: 10, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck, talet och numret', rubrik: '', intro: 'Bord ställs på rad. Ett bord har 6 platser, två bord har 10 platser och tre bord har 14 platser.',
      delar: [
        { fraga: 'Skriv ett uttryck för antalet platser vid n bord.', svar: '4n + 2', uttryck: true, likhet: false },
        { deltext: 'Hur många platser blir det vid 30 bord? Skriv uttrycket först och sedan uträkningen rad för rad.', svar: 122, rader: 'utrakning', radUttryck: '4n + 2', led: [['4n + 2', ''], ['4 · 30 + 2', ''], ['', '120 + 2'], ['', '122']] },
        { deltext: 'Hur många bord behövs för 98 platser? Ställ upp en ekvation och lös den rad för rad.', svar: 24, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['4n + 2', '98'], ['4n + 2 − 2', '98 − 2'], ['4n', '96'], ['4n/4', '96/4'], ['n', '24']] } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-alg-5-b', namn: 'Mönster', titel: 'Plugg till slutprov åk 8 · Algebra · 5 Mönster',
  kortTitel: 'Mönster · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 5 Mönster, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-algebra-5-monster-B.md
  moment: [
    { namn: 'Fortsätta talföljder', lov: ['alg-talfoljd:resonera'] },
    { namn: 'Välja och skapa uttryck', lov: ['alg-monster-uttryck:kommunikation'] },
    { namn: 'Räkna med uttryck, talet och numret', lov: ['alg-monster-rakna:rakna'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-talfoljd:resonera', moment: 'Fortsätta talföljder', rubrik: 'Skriv de tre nästa talen.',
      delar: [
        { fraga: '9   16   23   30   ☐   ☐   ☐', luckor: [37, 44, 51] },
        { fraga: '38   32   26   20   ☐   ☐   ☐', luckor: [14, 8, 2] },
        { fraga: '2,2   3,1   4   4,9   ☐   ☐   ☐', luckor: [5.8, 6.7, 7.6] },
        { fraga: '7   8   10   13   ☐   ☐   ☐', luckor: [17, 22, 28] } ] },
    { nr: 2, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Vilket av uttrycken beskriver talföljden? Skriv uttrycket.',
      delar: [
        { fraga: '9   18   27   36   …        Uttryck: 9n,  n + 9,  9n + 9', svar: '9n', uttryck: true, likhet: false },
        { fraga: '11   14   17   20   …        Uttryck: 3n + 8,  11n,  n + 3', svar: '3n + 8', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Skriv ett uttryck för tal nummer n.',
      delar: [
        { fraga: '12   24   36   48   …', svar: '12n', uttryck: true, likhet: false },
        { fraga: '22   31   40   49   …', svar: '9n + 13', uttryck: true, likhet: false },
        { fraga: '13   19   25   31   …', svar: '6n + 7', uttryck: true, likhet: false },
        { fraga: '52   46   40   34   …', svar: ['58 − 6n', '−6n + 58'], uttryck: true, likhet: false } ] },
    { nr: 4, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Skriv ett uttryck för antalet stickor i figur n.',
      delar: [
        { fraga: '(Figur: en figurserie av stickor. Figur 1 har 5 stickor, figur 2 har 9 stickor och figur 3 har 13 stickor.)', svar: '4n + 1', uttryck: true, likhet: false },
        { fraga: '(Figur: en figurserie av stickor. Figur 1 har 9 stickor, figur 2 har 16 stickor och figur 3 har 23 stickor.)', svar: '7n + 2', uttryck: true, likhet: false },
        { fraga: '(Figur: en figurserie av stickor. Figur 1 har 3 stickor, figur 2 har 10 stickor och figur 3 har 17 stickor.)', svar: '7n − 4', uttryck: true, likhet: false } ] },
    { nr: 5, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck, talet och numret', rubrik: 'Beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'Talföljden beskrivs av 4n + 17. Vilket är tal nummer 10?', svar: 57, visa: '57', insatt: { uttryck: '4n + 17', varden: { n: 10 } }, mellanled: true, led: '4 · 10 + 17 = 40 + 17 = 57', likhet: false },
        { fraga: 'Talföljden beskrivs av 9n − 7. Vilket är tal nummer 60?', svar: 533, visa: '533', insatt: { uttryck: '9n − 7', varden: { n: 60 } }, mellanled: true, led: '9 · 60 − 7 = 540 − 7 = 533', likhet: false },
        { fraga: 'Figur n har 5n + 8 rutor. Hur många rutor har figur 95?', svar: 483, visa: '483', insatt: { uttryck: '5n + 8', varden: { n: 95 } }, mellanled: true, led: '5 · 95 + 8 = 475 + 8 = 483', likhet: false },
        { fraga: 'Talföljden beskrivs av 80 − 3n. Vilket är tal nummer 40?', svar: -40, visa: '−40', insatt: { uttryck: '80 − 3n', varden: { n: 40 } }, mellanled: true, led: '80 − 3 · 40 = 80 − 120 = −40', likhet: false } ] },
    { nr: 6, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Skriv ett uttryck för tal nummer n.',
      delar: [
        { fraga: '1,5   3   4,5   6   …', svar: '1,5n', uttryck: true, likhet: false },
        { fraga: '2,5   5,5   8,5   11,5   …', svar: '3n − 0,5', uttryck: true, likhet: false },
        { fraga: '−1   −6   −11   −16   …', svar: ['4 − 5n', '−5n + 4'], uttryck: true, likhet: false },
        { fraga: '0,9   1,3   1,7   2,1   …', svar: '0,4n + 0,5', uttryck: true, likhet: false } ] },
    { nr: 7, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: '', intro: '(Figur: gula plattor i en rad, omgivna av gröna plattor. Figur 1 har 1 gul och 10 gröna plattor, figur 2 har 2 gula och 12 gröna, figur 3 har 3 gula och 14 gröna.)',
      delar: [
        { fraga: 'Hur många gröna plattor har figur 5?', svar: 18, visa: '18', likhet: false },
        { fraga: 'Skriv ett uttryck för antalet gröna plattor i figur n.', svar: '2n + 8', uttryck: true, likhet: false },
        { fraga: 'Skriv ett uttryck för det totala antalet plattor i figur n.', svar: '3n + 8', uttryck: true, likhet: false },
        { fraga: 'Hur många plattor har figur 60 totalt? Skriv mellanleden.', svar: 188, visa: '188', insatt: { uttryck: '3n + 8', varden: { n: 60 } }, mellanled: true, led: '3 · 60 + 8 = 180 + 8 = 188', likhet: false } ] },
    { nr: 8, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja och skapa uttryck', rubrik: 'Talföljd och uttryck med n².',
      delar: [
        { fraga: 'Skriv de två nästa talen:   4   9   16   25   ☐   ☐', luckor: [36, 49] },
        { fraga: 'Skriv ett uttryck för tal nummer n:   2   8   18   32   …', svar: '2n²', uttryck: true, likhet: false },
        { fraga: 'Skriv ett uttryck för tal nummer n:   0   3   8   15   …', svar: 'n² − 1', uttryck: true, likhet: false },
        { fraga: 'Talföljden beskrivs av n² − 3. Vilket är tal nummer 15? Skriv mellanleden.', svar: 222, visa: '222', insatt: { uttryck: 'n² − 3', varden: { n: 15 } }, metodled: true, led: '15² − 3 = 225 − 3 = 222', likhet: false } ] },
    { nr: 9, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck, talet och numret', rubrik: 'Lös uppgiften. Skriv uträkningen rad för rad.',
      delar: [
        { deltext: 'Talföljden beskrivs av 5n + 2. Vilket nummer har talet 62? Ställ upp en ekvation och lös den rad för rad.', svar: 12, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['5n + 2', '62'], ['5n + 2 − 2', '62 − 2'], ['5n', '60'], ['5n/5', '60/5'], ['n', '12']] },
        { deltext: 'Talföljden beskrivs av 8n − 3. Vilket nummer har talet 165? Ställ upp en ekvation och lös den rad för rad.', svar: 21, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['8n − 3', '165'], ['8n − 3 + 3', '165 + 3'], ['8n', '168'], ['8n/8', '168/8'], ['n', '21']] },
        { deltext: 'Figur n har 4n + 9 stickor. Vilken figur har 189 stickor? Ställ upp en ekvation och lös den rad för rad.', svar: 45, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['4n + 9', '189'], ['4n + 9 − 9', '189 − 9'], ['4n', '180'], ['4n/4', '180/4'], ['n', '45']] },
        { deltext: 'Talföljden beskrivs av 100 − 7n. Vilket nummer har talet −40? Ställ upp en ekvation och lös den rad för rad.', svar: 20, rader: 'ekvation', variabel: 'n', minRader: 7, radkravFacit: true, led: [['100 − 7n', '−40'], ['100 − 7n + 7n', '−40 + 7n'], ['100', '7n − 40'], ['100 + 40', '7n − 40 + 40'], ['140', '7n'], ['140/7', '7n/7'], ['20', 'n'], ['n', '20']] } ] },
    { nr: 10, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck, talet och numret', rubrik: '', intro: 'Bord ställs på rad. Ett bord har 8 platser, två bord har 14 platser och tre bord har 20 platser.',
      delar: [
        { fraga: 'Skriv ett uttryck för antalet platser vid n bord.', svar: '6n + 2', uttryck: true, likhet: false },
        { deltext: 'Hur många platser blir det vid 25 bord? Skriv uttrycket först och sedan uträkningen rad för rad.', svar: 152, rader: 'utrakning', radUttryck: '6n + 2', led: [['6n + 2', ''], ['6 · 25 + 2', ''], ['', '150 + 2'], ['', '152']] },
        { deltext: 'Hur många bord behövs för 128 platser? Ställ upp en ekvation och lös den rad för rad.', svar: 21, rader: 'ekvation', variabel: 'n', minRader: 5, radkravFacit: true, led: [['6n + 2', '128'], ['6n + 2 − 2', '128 − 2'], ['6n', '126'], ['6n/6', '126/6'], ['n', '21']] } ] }
  ]
});
