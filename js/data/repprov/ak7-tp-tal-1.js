/* ak7-tp-tal-1.js — TERMINSPROVET, Taluppfattning, bok 1 "Positionssystem", variant A och B (Joachim 2026-12-10, nattorder
   del 3). Två prov i bokskalet (REPETITIONSPROV): ak7-tp-tal-1-a och ak7-tp-tal-1-b, öppnade av
   ak7/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B. Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-taluppfattning-1-positionssystem.md (A) och -B.md (B), kontrollerade av Joachim,
   ordagrant: uppgifterna, facit och momenttabellen. Ombyggd med stegringen (Joachim 2026-12-16): grund först, sedan
   provnivå, svårare sist; innehållsfilerna kontrollräknade av ramverkschatten. Filen är genererad ur
   innehållsfilerna; ändra innehållsfilen och generera om, ändra inte här för hand.
   Momenten är innehållsfilens tabell. Samma löv kan stå i flera moment; varje uppgift har därför sitt moment
   (avsnittet i innehållsfilen) och loggar på sitt löv. Rättningen följer facits märkning: mellanled: true →
   mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med intervallet,
   "n decimaler, avrundningsregeln" → decimaler, annars slutsvaret (likvärdiga svar godtas). led: facits kedja. */
Repprov.registrera({
  id: 'ak7-tp-tal-1-a', namn: 'Positionssystem', titel: 'Plugg till slutprov · Taluppfattning · 1 Positionssystem',
  kortTitel: 'Positionssystem · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 1 Positionssystem, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-1-positionssystem.md
  moment: [
    { namn: 'Siffror och talnamn', lov: ['siffror:namn', 'siffror:begrepp'] },
    { namn: 'Siffrans värde och utvecklad form', lov: ['position:begrepp', 'utvecklad:rakna'] },
    { namn: 'Tallinjen och talföljder', lov: ['position:rakna'] },
    { namn: 'Storleksordning och tal mellan', lov: ['position:rakna', 'position:resonera'] },
    { namn: 'Räkna över talsorterna', lov: ['rakneträning:rakna', 'position:enhet'] },
    { namn: 'Delbarhet', lov: ['delbarhet:konstruera'] },
    { namn: 'Primtal och primtalsfaktorisering', lov: ['primtal:begrepp', 'primtal:metod', 'primtal:baklanges', 'primtal:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'siffror:namn', moment: 'Siffror och talnamn', rubrik: 'Skriv med siffror.',
      delar: [
        { fraga: 'sextusen fyrahundratjugo', svar: 6420, likhet: false },
        { fraga: 'tvåhundrafemton tusen fyrtionio', svar: 215049, likhet: false },
        { fraga: 'fyra miljoner sextiotusen', svar: 4060000, likhet: false },
        { fraga: 'sju hela och tre hundradelar', svar: 7.03, likhet: false },
        { fraga: 'arton tusendelar', svar: 0.018, likhet: false } ] },
    { nr: 2, lov: 'siffror:begrepp', moment: 'Siffror och talnamn', rubrik: 'Använd siffrorna 4, 0, 7 och 2 en gång var.',
      delar: [
        { fraga: 'Skriv det största talet.', svar: 7420, likhet: false },
        { fraga: 'Skriv det största udda talet.', svar: 4207, likhet: false },
        { fraga: 'Skriv det minsta jämna talet.', svar: 2074, likhet: false } ] },
    { nr: 3, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vilket värde har siffran 4? Svara med ord, till exempel 4 tiotal.',
      delar: [
        { fraga: '7 438', ord: ['4 hundratal', 'fyra hundratal'], visa: '4 hundratal', likhet: false },
        { fraga: '0,546', ord: ['4 hundradelar', 'fyra hundradelar'], visa: '4 hundradelar', likhet: false },
        { fraga: '42 917', ord: ['4 tiotusental', 'fyra tiotusental'], visa: '4 tiotusental', likhet: false },
        { fraga: '3,0004', ord: ['4 tiotusendelar', 'fyra tiotusendelar'], visa: '4 tiotusendelar', likhet: false } ] },
    { nr: 4, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Siffran 5 flyttas till en annan plats. Hur många gånger större eller mindre blir siffrans värde?',
      delar: [
        { fraga: 'Från entalsplatsen till tiotalsplatsen. Hur många gånger större blir värdet?', svar: 10, likhet: false },
        { fraga: 'Från tiondelsplatsen till tiotalsplatsen. Hur många gånger större blir värdet?', svar: 100, likhet: false },
        { fraga: 'Från hundratalsplatsen till hundradelsplatsen. Hur många gånger mindre blir värdet?', svar: 10000, likhet: false } ] },
    { nr: 5, lov: 'utvecklad:rakna', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '352 = ☐ · 100 + ☐ · 10 + ☐ · 1', luckor: [3, 5, 2] },
        { fraga: '6 208,5 = ☐ · 1000 + ☐ · 100 + ☐ · 1 + ☐ · 0,1', luckor: [6, 2, 8, 5] },
        { fraga: '3 · 10 000 + 4 · 10 + 7 · 0,01 = ☐', luckor: [30040.07] },
        { fraga: '8 · 10 + 15 · 1 + 6 · 0,1 = ☐', luckor: [95.6] } ] },
    { nr: 6, lov: 'position:rakna', moment: 'Tallinjen och talföljder', rubrik: 'Vilka tal pekar pilarna på?', utanBokstav: true, radvis: true, bild: 'bilder/tallinje-3-4-3-52.png',
      delar: [
        { fraga: 'A', svar: 3.43 },
        { fraga: 'B', svar: 3.48 },
        { fraga: 'C', svar: 3.515 } ] },
    { nr: 7, lov: 'position:rakna', moment: 'Tallinjen och talföljder', rubrik: 'Fortsätt talföljden. Vad ska stå i rutorna?',
      delar: [
        { fraga: '3,1   3,3   3,5   ☐   ☐', luckor: [3.7, 3.9] },
        { fraga: '2,96   2,98   ☐   3,02   ☐', luckor: [3, 3.04] },
        { fraga: '0,475   0,48   0,485   ☐   ☐', luckor: [0.49, 0.495] } ] },
    { nr: 8, lov: 'position:rakna', moment: 'Storleksordning och tal mellan', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '0,5   0,35   0,6', ordning: [0.35, 0.5, 0.6] },
        { fraga: '0,707   0,77   0,7   0,077   0,7007', ordning: [0.077, 0.7, 0.7007, 0.707, 0.77] } ] },
    { nr: 9, lov: 'position:resonera', moment: 'Storleksordning och tal mellan', rubrik: 'Skriv ett tal som ligger mellan',
      delar: [
        { fraga: '5 och 6', mellan: [5, 6], likhet: false },
        { fraga: '3,9 och 4', mellan: [3.9, 4], likhet: false },
        { fraga: '0,25 och 0,26', mellan: [0.25, 0.26], likhet: false } ] },
    { nr: 10, lov: 'position:resonera', moment: 'Storleksordning och tal mellan', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '3 och 4', svar: 3.5, likhet: false },
        { fraga: '6,4 och 6,5', svar: 6.45, likhet: false },
        { fraga: '0,1 och 0,13', svar: 0.115, likhet: false } ] },
    { nr: 11, lov: 'rakneträning:rakna', moment: 'Räkna över talsorterna', rubrik: 'Beräkna.',
      delar: [
        { fraga: '2,4 + 0,1', svar: 2.5 },
        { fraga: '39,95 + 0,1', svar: 40.05 },
        { fraga: '7 − 0,001', svar: 6.999 },
        { fraga: 'Skriv talet som är en hundradel större än 2,995.', svar: 3.005, likhet: false },
        { fraga: 'Skriv talet som är en hundradel mindre än 0,1.', svar: 0.09, likhet: false } ] },
    { nr: 12, lov: 'position:enhet', moment: 'Räkna över talsorterna', rubrik: 'Vad ska stå i rutorna?',
      delar: [
        { fraga: '3 tiondelar + 4 tiondelar = ☐ tiondelar = ☐', luckor: [7, 0.7] },
        { fraga: '8 tiondelar + 7 tiondelar = ☐ tiondelar = ☐', luckor: [15, 1.5] },
        { fraga: '2 hela − 3 hundradelar = ☐ hundradelar = ☐', luckor: [197, 1.97] } ] },
    { nr: 13, lov: 'delbarhet:konstruera', moment: 'Delbarhet', rubrik: 'Skriv talet.',
      delar: [
        { fraga: 'det minsta tvåsiffriga tal som är delbart med 6', svar: 12, likhet: false },
        { fraga: 'det minsta tresiffriga tal som är delbart med både 3 och 5', svar: 105, likhet: false },
        { fraga: 'det minsta tal du ska lägga till 241 för att summan ska bli delbar med 3', svar: 2, likhet: false },
        { fraga: 'det största tvåsiffriga tal som är delbart med både 4 och 9', svar: 72, likhet: false } ] },
    { nr: 14, lov: 'primtal:begrepp', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtal.',
      delar: [
        { fraga: 'Vilka är de tre första primtalen?', valfriOrdning: [2, 3, 5], likhet: false },
        { fraga: 'Markera primtalen. Tryck på talen.', markera: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], ratt: [23, 29] },
        { fraga: 'Skriv talet: det enda primtalet mellan 90 och 100', svar: 97, likhet: false },
        { fraga: 'Skriv talet: det största primtalet som är mindre än 60', svar: 59, likhet: false } ] },
    { nr: 15, lov: 'primtal:metod', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtalsfaktorisera talen. Gör faktorträden.',
      delar: [
        { typ: 'faktortrad', tal: 18 },
        { typ: 'faktortrad', tal: 60 },
        { typ: 'faktortrad', tal: 45 },
        { typ: 'faktortrad', tal: 98 },
        { typ: 'faktortrad', tal: 150 } ] },
    { nr: 16, lov: 'primtal:baklanges', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är skrivet i primtalsfaktorer?',
      delar: [
        { fraga: '2 · 2 · 7', svar: 28 },
        { fraga: '2 · 2 · 3 · 13', svar: 156 },
        { fraga: '3 · 5 · 5 · 7', svar: 525 } ] },
    { nr: 17, lov: 'primtal:problem', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är jag?',
      delar: [
        { fraga: 'Jag är ett jämnt tal mellan 30 och 40. Jag är delbart med 9.', svar: 36, likhet: false },
        { fraga: 'Jag är ett tvåsiffrigt udda tal. Jag är delbart med 9. Jag är större än 50 och mindre än 70.', svar: 63, likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak7-tp-tal-1-b', namn: 'Positionssystem', titel: 'Plugg till slutprov · Taluppfattning · 1 Positionssystem · variant B',
  kortTitel: 'Positionssystem · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 1 Positionssystem, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0,
  // innehållet: doc/innehall/plugg-slutprov-taluppfattning-1-positionssystem-B.md
  moment: [
    { namn: 'Siffror och talnamn', lov: ['siffror:namn', 'siffror:begrepp'] },
    { namn: 'Siffrans värde och utvecklad form', lov: ['position:begrepp', 'utvecklad:rakna'] },
    { namn: 'Tallinjen och talföljder', lov: ['position:rakna'] },
    { namn: 'Storleksordning och tal mellan', lov: ['position:rakna', 'position:resonera'] },
    { namn: 'Räkna över talsorterna', lov: ['rakneträning:rakna', 'position:enhet'] },
    { namn: 'Delbarhet', lov: ['delbarhet:konstruera'] },
    { namn: 'Primtal och primtalsfaktorisering', lov: ['primtal:begrepp', 'primtal:metod', 'primtal:baklanges', 'primtal:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'siffror:namn', moment: 'Siffror och talnamn', rubrik: 'Skriv med siffror.',
      delar: [
        { fraga: 'åttatusen sjuhundrafemtio', svar: 8750, likhet: false },
        { fraga: 'trehundrasjuttiotvå tusen nittiofem', svar: 372095, likhet: false },
        { fraga: 'sex miljoner nittiotusen', svar: 6090000, likhet: false },
        { fraga: 'nio hela och fem hundradelar', svar: 9.05, likhet: false },
        { fraga: 'tjugofyra tusendelar', svar: 0.024, likhet: false } ] },
    { nr: 2, lov: 'siffror:begrepp', moment: 'Siffror och talnamn', rubrik: 'Använd siffrorna 5, 0, 8 och 3 en gång var.',
      delar: [
        { fraga: 'Skriv det största talet.', svar: 8530, likhet: false },
        { fraga: 'Skriv det största udda talet.', svar: 8503, likhet: false },
        { fraga: 'Skriv det minsta jämna talet.', svar: 3058, likhet: false } ] },
    { nr: 3, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vilket värde har siffran 7? Svara med ord, till exempel 7 tiotal.',
      delar: [
        { fraga: '3 715', ord: ['7 hundratal', 'sju hundratal'], visa: '7 hundratal', likhet: false },
        { fraga: '0,278', ord: ['7 hundradelar', 'sju hundradelar'], visa: '7 hundradelar', likhet: false },
        { fraga: '75 604', ord: ['7 tiotusental', 'sju tiotusental'], visa: '7 tiotusental', likhet: false },
        { fraga: '5,0007', ord: ['7 tiotusendelar', 'sju tiotusendelar'], visa: '7 tiotusendelar', likhet: false } ] },
    { nr: 4, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Siffran 6 flyttas till en annan plats. Hur många gånger större eller mindre blir siffrans värde?',
      delar: [
        { fraga: 'Från tiotalsplatsen till hundratalsplatsen. Hur många gånger större blir värdet?', svar: 10, likhet: false },
        { fraga: 'Från hundradelsplatsen till hundratalsplatsen. Hur många gånger större blir värdet?', svar: 10000, likhet: false },
        { fraga: 'Från tiotalsplatsen till tiondelsplatsen. Hur många gånger mindre blir värdet?', svar: 100, likhet: false } ] },
    { nr: 5, lov: 'utvecklad:rakna', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '468 = ☐ · 100 + ☐ · 10 + ☐ · 1', luckor: [4, 6, 8] },
        { fraga: '9 407,3 = ☐ · 1000 + ☐ · 100 + ☐ · 1 + ☐ · 0,1', luckor: [9, 4, 7, 3] },
        { fraga: '5 · 10 000 + 6 · 100 + 2 · 0,01 = ☐', luckor: [50600.02] },
        { fraga: '7 · 10 + 13 · 1 + 9 · 0,1 = ☐', luckor: [83.9] } ] },
    { nr: 6, lov: 'position:rakna', moment: 'Tallinjen och talföljder', rubrik: 'Vilka tal pekar pilarna på?', utanBokstav: true, radvis: true, bild: 'bilder/tallinje-5-7-5-82.png',
      delar: [
        { fraga: 'A', svar: 5.72 },
        { fraga: 'B', svar: 5.79 },
        { fraga: 'C', svar: 5.815 } ] },
    { nr: 7, lov: 'position:rakna', moment: 'Tallinjen och talföljder', rubrik: 'Fortsätt talföljden. Vad ska stå i rutorna?',
      delar: [
        { fraga: '6,1   6,3   6,5   ☐   ☐', luckor: [6.7, 6.9] },
        { fraga: '4,94   4,97   ☐   5,03   ☐', luckor: [5, 5.06] },
        { fraga: '0,365   0,37   0,375   ☐   ☐', luckor: [0.38, 0.385] } ] },
    { nr: 8, lov: 'position:rakna', moment: 'Storleksordning och tal mellan', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '0,8   0,65   0,7', ordning: [0.65, 0.7, 0.8] },
        { fraga: '0,505   0,55   0,5   0,055   0,5005', ordning: [0.055, 0.5, 0.5005, 0.505, 0.55] } ] },
    { nr: 9, lov: 'position:resonera', moment: 'Storleksordning och tal mellan', rubrik: 'Skriv ett tal som ligger mellan',
      delar: [
        { fraga: '2 och 3', mellan: [2, 3], likhet: false },
        { fraga: '7,9 och 8', mellan: [7.9, 8], likhet: false },
        { fraga: '0,64 och 0,65', mellan: [0.64, 0.65], likhet: false } ] },
    { nr: 10, lov: 'position:resonera', moment: 'Storleksordning och tal mellan', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '7 och 8', svar: 7.5, likhet: false },
        { fraga: '8,2 och 8,3', svar: 8.25, likhet: false },
        { fraga: '0,3 och 0,36', svar: 0.33, likhet: false } ] },
    { nr: 11, lov: 'rakneträning:rakna', moment: 'Räkna över talsorterna', rubrik: 'Beräkna.',
      delar: [
        { fraga: '5,3 + 0,1', svar: 5.4 },
        { fraga: '59,96 + 0,1', svar: 60.06 },
        { fraga: '4 − 0,001', svar: 3.999 },
        { fraga: 'Skriv talet som är en hundradel större än 4,996.', svar: 5.006, likhet: false },
        { fraga: 'Skriv talet som är en hundradel mindre än 0,3.', svar: 0.29, likhet: false } ] },
    { nr: 12, lov: 'position:enhet', moment: 'Räkna över talsorterna', rubrik: 'Vad ska stå i rutorna?',
      delar: [
        { fraga: '5 tiondelar + 3 tiondelar = ☐ tiondelar = ☐', luckor: [8, 0.8] },
        { fraga: '9 tiondelar + 8 tiondelar = ☐ tiondelar = ☐', luckor: [17, 1.7] },
        { fraga: '3 hela − 5 hundradelar = ☐ hundradelar = ☐', luckor: [295, 2.95] } ] },
    { nr: 13, lov: 'delbarhet:konstruera', moment: 'Delbarhet', rubrik: 'Skriv talet.',
      delar: [
        { fraga: 'det minsta tvåsiffriga tal som är delbart med 7', svar: 14, likhet: false },
        { fraga: 'det minsta tresiffriga tal som är delbart med både 6 och 7', svar: 126, likhet: false },
        { fraga: 'det minsta tal du ska lägga till 358 för att summan ska bli delbar med 9', svar: 2, likhet: false },
        { fraga: 'det största tvåsiffriga tal som är delbart med både 3 och 8', svar: 96, likhet: false } ] },
    { nr: 14, lov: 'primtal:begrepp', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtal.',
      delar: [
        { fraga: 'Vilka är de tre första primtalen?', valfriOrdning: [2, 3, 5], likhet: false },
        { fraga: 'Markera primtalen. Tryck på talen.', markera: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40], ratt: [31, 37] },
        { fraga: 'Skriv talet: det enda primtalet mellan 80 och 88', svar: 83, likhet: false },
        { fraga: 'Skriv talet: det största primtalet som är mindre än 50', svar: 47, likhet: false } ] },
    { nr: 15, lov: 'primtal:metod', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtalsfaktorisera talen. Gör faktorträden.',
      delar: [
        { typ: 'faktortrad', tal: 20 },
        { typ: 'faktortrad', tal: 72 },
        { typ: 'faktortrad', tal: 75 },
        { typ: 'faktortrad', tal: 66 },
        { typ: 'faktortrad', tal: 140 } ] },
    { nr: 16, lov: 'primtal:baklanges', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är skrivet i primtalsfaktorer?',
      delar: [
        { fraga: '3 · 3 · 7', svar: 63 },
        { fraga: '2 · 3 · 5 · 11', svar: 330 },
        { fraga: '2 · 2 · 2 · 17', svar: 136 } ] },
    { nr: 17, lov: 'primtal:problem', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är jag?',
      delar: [
        { fraga: 'Jag är ett udda tal mellan 40 och 50. Jag är delbart med 7.', svar: 49, likhet: false },
        { fraga: 'Jag är ett tvåsiffrigt jämnt tal. Jag är delbart med 7. Jag är större än 60 och mindre än 80.', svar: 70, likhet: false } ] }
  ]
});
