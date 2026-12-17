/* ak7-tp-alg-2.js — TERMINSPROVET, Algebra, bok 2 "Mönster", variant A och B (Joachim 2026-12-11, order Terminsprov, del
   Algebra). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-alg-2-a och ak7-tp-alg-2-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-algebra-2-monster.md (A) och -B.md (B), kontrollerade av Joachim, ordagrant:
   uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och generera
   om, ändra inte här för hand.
   ALGEBRA I RUTAN (KONVENTIONER "ALGEBRA I FRIA RUTAN"): bokstäverna x, y och n på knappsatsen (keypadBokstaver).
   Rättningen följer facits märkning: form: uttryck → uttryck (bladens uttrycksrättning), form: förenklat → forenkla
   (AlgBrak.gradePoly), insättning med mellanled/metodled → insatt (bladens insättning, leden på värde), radform
   ekvation och uträkning → rader (ekvationssidans radfunktion; EkvRattare i läget utskriven). Bok 4: ekvationen står
   tryckt som radernas första rad (ekvation). led: facits kedja eller rader. svarEnhet: facits enhet ("7 år"). */
Repprov.registrera({
  id: 'ak7-tp-alg-2-a', namn: 'Mönster', titel: 'Plugg till slutprov · Algebra · 2 Mönster · variant A',
  kortTitel: 'Mönster · Bok A', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 2 Mönster, variant A.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-2-monster.md
  moment: [
    { namn: 'Fortsätta talföljder', lov: ['alg-talfoljd:resonera'] },
    { namn: 'Välja uttryck', lov: ['alg-monster-uttryck:kommunikation'] },
    { namn: 'Skapa uttryck', lov: ['alg-monster-uttryck:kommunikation'] },
    { namn: 'Räkna med uttryck', lov: ['alg-monster-rakna:rakna', 'alg-monster-uttryck:kommunikation'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-talfoljd:resonera', moment: 'Fortsätta talföljder', rubrik: 'Skriv de tre nästa talen. Räkna först ut hur mycket talföljden ändras varje gång.',
      delar: [
        { fraga: '4   6   8   10   ☐   ☐   ☐', luckor: [12, 14, 16] },
        { fraga: '11   20   29   38   ☐   ☐   ☐', luckor: [47, 56, 65] },
        { fraga: '29   23   17   11   ☐   ☐   ☐', luckor: [5, -1, -7] },
        { fraga: '2,4   3,1   3,8   4,5   ☐   ☐   ☐', luckor: [5.2, 5.9, 6.6] },
        { fraga: '30   31   33   36   ☐   ☐   ☐', luckor: [40, 45, 51] } ] },
    { nr: 2, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja uttryck', rubrik: 'Sätt in n = 1, 2 och 3 i uttrycken. Skriv det uttryck som ger talföljden.',
      delar: [
        { fraga: '7   12   17   22   …        Uttryck: 5n + 2,  7n,  n + 5', svar: '5n + 2', uttryck: true, likhet: false },
        { fraga: '8   13   18   23   …        Uttryck: 8n,  5n + 3,  n + 5', svar: '5n + 3', uttryck: true, likhet: false },
        { fraga: '2   5   8   11   …        Uttryck: 3n − 1,  2n,  n + 3', svar: '3n − 1', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-monster-uttryck:kommunikation', moment: 'Skapa uttryck', rubrik: 'Skriv ett uttryck för tal nummer n. Använd differensen och tal nummer 0.',
      delar: [
        { fraga: '11   22   33   44   …', svar: '11n', uttryck: true, likhet: false },
        { fraga: '5   14   23   32   …', svar: '9n − 4', uttryck: true, likhet: false },
        { fraga: '9   17   25   33   …', svar: '8n + 1', uttryck: true, likhet: false },
        { fraga: '30   26   22   18   …', svar: '34 − 4n', uttryck: true, likhet: false } ] },
    { nr: 4, lov: 'alg-monster-uttryck:kommunikation', moment: 'Skapa uttryck', rubrik: 'Skriv ett uttryck för antalet stickor i figur n. Använd hur många stickor som kommer till och hur många figur 0 har.',
      delar: [
        { figur: { typ: 'stickor', familj: 'trianglar', start: 2, antal: [5, 7, 9] }, fraga: '', svar: '2n + 3', uttryck: true, likhet: false },
        { figur: { typ: 'stickor', familj: 'sexhorningar', start: 3, antal: [16, 21, 26] }, fraga: '', svar: '5n + 11', uttryck: true, likhet: false } ] },
    { nr: 5, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Sätt in talet i stället för n och beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'Talföljden beskrivs av 3n. Vilket är tal nummer 20?', svar: 60, visa: '60', insatt: { uttryck: '3n', varden: { n: 20 } }, metodled: true, led: '3 · 20 = 60', likhet: false },
        { fraga: 'Talföljden beskrivs av 6n − 5. Vilket är tal nummer 40?', svar: 235, visa: '235', insatt: { uttryck: '6n − 5', varden: { n: 40 } }, mellanled: true, led: '6 · 40 − 5 = 240 − 5 = 235', likhet: false },
        { fraga: 'Figur n har 4n + 9 rutor. Hur många rutor har figur 75?', svar: 309, visa: '309', insatt: { uttryck: '4n + 9', varden: { n: 75 } }, mellanled: true, led: '4 · 75 + 9 = 300 + 9 = 309', likhet: false } ] },
    { nr: 6, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Ställ upp en ekvation och lös den med balansmetoden. Skriv raderna.',
      delar: [
        { fraga: 'Talföljden beskrivs av 6n. Vilket nummer har talet 54 i talföljden?', svar: 9, rader: 'ekvation', variabel: 'n', minRader: 3, led: [['6n', '54'], ['6n/6', '54/6'], ['n', '9']] },
        { fraga: 'Talföljden beskrivs av 5n + 3. Vilket nummer har talet 103 i talföljden?', svar: 20, rader: 'ekvation', variabel: 'n', minRader: 5, led: [['5n + 3', '103'], ['5n + 3 − 3', '103 − 3'], ['5n', '100'], ['5n/5', '100/5'], ['n', '20']] } ] },
    { nr: 7, lov: 'alg-monster-uttryck:kommunikation', moment: 'Räkna med uttryck', rubrik: 'Skriv ett uttryck och sätt sedan in talet. Skriv uträkningen rad för rad.', intro: 'Bord ställs på rad. Ett bord har 9 platser, två bord har 13 platser och tre bord har 17 platser. Skriv ett uttryck för antalet platser vid n bord. Beräkna sedan hur många platser det blir med 25 bord.',
      delar: [
        { fraga: '', svar: 105, rader: 'utrakning', radUttryck: '4n + 5', led: [['4n + 5', ''], ['4 · 25 + 5', ''], ['', '100 + 5'], ['', '105']], svarEnhet: 'platser' } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-alg-2-b', namn: 'Mönster', titel: 'Plugg till slutprov · Algebra · 2 Mönster · variant B',
  kortTitel: 'Mönster · Bok B', overrad: 'Terminsprov · Algebra', rail: 'Terminsprov',
  sub: 'Bok 2 Mönster, variant B.',
  taxonomi: 'K3_TAXONOMI', store: 'MasteryK3', keypadBokstaver: 'xyn', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-algebra-2-monster-B.md
  moment: [
    { namn: 'Fortsätta talföljder', lov: ['alg-talfoljd:resonera'] },
    { namn: 'Välja uttryck', lov: ['alg-monster-uttryck:kommunikation'] },
    { namn: 'Skapa uttryck', lov: ['alg-monster-uttryck:kommunikation'] },
    { namn: 'Räkna med uttryck', lov: ['alg-monster-rakna:rakna', 'alg-monster-uttryck:kommunikation'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'alg-talfoljd:resonera', moment: 'Fortsätta talföljder', rubrik: 'Skriv de tre nästa talen. Räkna först ut hur mycket talföljden ändras varje gång.',
      delar: [
        { fraga: '7   11   15   19   ☐   ☐   ☐', luckor: [23, 27, 31] },
        { fraga: '16   25   34   43   ☐   ☐   ☐', luckor: [52, 61, 70] },
        { fraga: '35   28   21   14   ☐   ☐   ☐', luckor: [7, 0, -7] },
        { fraga: '1,7   2,5   3,3   4,1   ☐   ☐   ☐', luckor: [4.9, 5.7, 6.5] },
        { fraga: '70   71   73   76   ☐   ☐   ☐', luckor: [80, 85, 91] } ] },
    { nr: 2, lov: 'alg-monster-uttryck:kommunikation', moment: 'Välja uttryck', rubrik: 'Sätt in n = 1, 2 och 3 i uttrycken. Skriv det uttryck som ger talföljden.',
      delar: [
        { fraga: '14   19   24   29   …        Uttryck: 14n,  5n + 9,  n + 5', svar: '5n + 9', uttryck: true, likhet: false },
        { fraga: '12   20   28   36   …        Uttryck: 12n,  8n + 4,  n + 8', svar: '8n + 4', uttryck: true, likhet: false },
        { fraga: '10   19   28   37   …        Uttryck: 10n,  9n + 1,  n + 9', svar: '9n + 1', uttryck: true, likhet: false } ] },
    { nr: 3, lov: 'alg-monster-uttryck:kommunikation', moment: 'Skapa uttryck', rubrik: 'Skriv ett uttryck för tal nummer n. Använd differensen och tal nummer 0.',
      delar: [
        { fraga: '13   26   39   52   …', svar: '13n', uttryck: true, likhet: false },
        { fraga: '28   37   46   55   …', svar: '9n + 19', uttryck: true, likhet: false },
        { fraga: '1   5   9   13   …', svar: '4n − 3', uttryck: true, likhet: false },
        { fraga: '43   39   35   31   …', svar: '47 − 4n', uttryck: true, likhet: false } ] },
    { nr: 4, lov: 'alg-monster-uttryck:kommunikation', moment: 'Skapa uttryck', rubrik: 'Skriv ett uttryck för antalet stickor i figur n. Använd hur många stickor som kommer till och hur många figur 0 har.',
      delar: [
        { fraga: 'Figur 1 har 8 stickor, figur 2 har 11 stickor och figur 3 har 14 stickor.', svar: '3n + 5', uttryck: true, likhet: false },
        { figur: { typ: 'stickor', familj: 'triangelremsa', start: 3, antal: [11, 15, 19] }, fraga: '', svar: '4n + 7', uttryck: true, likhet: false } ] },
    { nr: 5, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Sätt in talet i stället för n och beräkna. Skriv mellanleden.',
      delar: [
        { fraga: 'Talföljden beskrivs av 4n. Vilket är tal nummer 30?', svar: 120, visa: '120', insatt: { uttryck: '4n', varden: { n: 30 } }, metodled: true, led: '4 · 30 = 120', likhet: false },
        { fraga: 'Talföljden beskrivs av 7n − 6. Vilket är tal nummer 30?', svar: 204, visa: '204', insatt: { uttryck: '7n − 6', varden: { n: 30 } }, mellanled: true, led: '7 · 30 − 6 = 210 − 6 = 204', likhet: false },
        { fraga: 'Figur n har 3n + 11 rutor. Hur många rutor har figur 90?', svar: 281, visa: '281', insatt: { uttryck: '3n + 11', varden: { n: 90 } }, mellanled: true, led: '3 · 90 + 11 = 270 + 11 = 281', likhet: false } ] },
    { nr: 6, lov: 'alg-monster-rakna:rakna', moment: 'Räkna med uttryck', rubrik: 'Ställ upp en ekvation och lös den med balansmetoden. Skriv raderna.',
      delar: [
        { fraga: 'Talföljden beskrivs av 7n. Vilket nummer har talet 63 i talföljden?', svar: 9, rader: 'ekvation', variabel: 'n', minRader: 3, led: [['7n', '63'], ['7n/7', '63/7'], ['n', '9']] },
        { fraga: 'Talföljden beskrivs av 4n + 6. Vilket nummer har talet 98 i talföljden?', svar: 23, rader: 'ekvation', variabel: 'n', minRader: 5, led: [['4n + 6', '98'], ['4n + 6 − 6', '98 − 6'], ['4n', '92'], ['4n/4', '92/4'], ['n', '23']] } ] },
    { nr: 7, lov: 'alg-monster-uttryck:kommunikation', moment: 'Räkna med uttryck', rubrik: 'Skriv ett uttryck och sätt sedan in talet. Skriv uträkningen rad för rad.', intro: 'Bord ställs på rad. Ett bord har 11 platser, två bord har 16 platser och tre bord har 21 platser. Skriv ett uttryck för antalet platser vid n bord. Beräkna sedan hur många platser det blir med 15 bord.',
      delar: [
        { fraga: '', svar: 81, rader: 'utrakning', radUttryck: '5n + 6', led: [['5n + 6', ''], ['5 · 15 + 6', ''], ['', '75 + 6'], ['', '81']], svarEnhet: 'platser' } ] }
  ]
});
