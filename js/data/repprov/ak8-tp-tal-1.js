/* ak8-tp-tal-1.js — TERMINSPROVET ÅK 8, Taluppfattning, bok 1 "Positionssystem", variant A och B (order Joachim 2026-12-13,
   "Terminsprov åk 8, del Taluppfattning, åtta böcker i A och B"). Två prov i bokskalet (REPETITIONSPROV):
   ak8-tp-tal-1-a och ak8-tp-tal-1-b, öppnade av ak8/terminsprov/bok.html?prov=<id> med växeln Bok A / Bok B.
   Ingen spärr (sparrTimmar: 0).

   INNEHÅLLET: doc/innehall/plugg-slutprov-ak8-taluppfattning-1-positionssystem.md (A) och -B.md (B), kontrollräknade,
   ordagrant: uppgifterna, facit och momenttabellen. Filen är genererad ur innehållsfilerna; ändra innehållsfilen och
   generera om, ändra inte här för hand.
   Varje uppgift loggar på sitt löv och står i det moment i tabellen som har lövet. Rättningen följer facits märkning:
   form (tal, ord, potens, grundpotensform, primtalsfaktorer i potensform; rätt värde i fel form är fel),
   mellanled: true → mellanledsregeln, metodled: true → metodledsregeln, "godtas: a–b" → överslagsregeln med
   intervallet, "n decimaler, avrundningsregeln" → decimaler, "godtas också" → ocksa. led: facits kedja.
   potenser: true — rutorna läser potenser (2³, 2^3, 4,7 · 10⁵) och √ (KONVENTIONER, POTENSER I FRIA RUTAN). */
Repprov.registrera({
  id: 'ak8-tp-tal-1-a', namn: 'Positionssystem', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 1 Positionssystem · variant A',
  kortTitel: 'Positionssystem · Bok A', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 1 Positionssystem, variant A.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-1-positionssystem.md
  moment: [
    { namn: 'Siffror och talnamn', lov: ['siffror:namn', 'siffror:begrepp'] },
    { namn: 'Siffrans värde och utvecklad form', lov: ['position:begrepp', 'utvecklad:rakna'] },
    { namn: 'Tallinjen, talföljder och storleksordning', lov: ['position:rakna', 'position:resonera'] },
    { namn: 'Räkna över talsorterna', lov: ['rakneträning:rakna', 'position:enhet'] },
    { namn: 'Delbarhet', lov: ['delbarhet:konstruera'] },
    { namn: 'Primtal och primtalsfaktorisering', lov: ['primtal:begrepp', 'primtal:metod', 'primtal:baklanges', 'primtal:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'siffror:namn', moment: 'Siffror och talnamn', rubrik: 'Skriv med siffror.',
      delar: [
        { fraga: 'fyrtiotusen sexhundra', svar: 40600, form: 'tal', likhet: false },
        { fraga: 'tre miljoner femtiotusen åtta', svar: 3050008, form: 'tal', likhet: false },
        { fraga: 'nio hela och fyra tusendelar', svar: 9.004, form: 'tal', likhet: false },
        { fraga: 'tjugosju tiotusendelar', svar: 0.0027, form: 'tal', likhet: false } ] },
    { nr: 2, lov: 'siffror:begrepp', moment: 'Siffror och talnamn', rubrik: 'Använd siffrorna 6, 1, 0, 9 och 3 en gång var.',
      delar: [
        { fraga: 'Skriv det största talet.', svar: 96310, form: 'tal', likhet: false },
        { fraga: 'Skriv det minsta udda talet.', svar: 10369, form: 'tal', likhet: false },
        { fraga: 'Skriv det jämna tal som ligger närmast 50 000.', svar: 39610, form: 'tal', likhet: false } ] },
    { nr: 3, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vilket värde har siffran 6? Svara med ord, till exempel 6 tiotal.',
      delar: [
        { fraga: '3 652', ord: ['6 hundratal', 'sex hundratal'], visa: '6 hundratal', likhet: false },
        { fraga: '0,068', ord: ['6 hundradelar', 'sex hundradelar'], visa: '6 hundradelar', likhet: false },
        { fraga: '61 305', ord: ['6 tiotusental', 'sex tiotusental'], visa: '6 tiotusental', likhet: false },
        { fraga: '0,00063', ord: ['6 tiotusendelar', 'sex tiotusendelar'], visa: '6 tiotusendelar', likhet: false } ] },
    { nr: 4, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Siffran 5 flyttas till en annan plats.',
      delar: [
        { fraga: 'Från entalsplatsen till tiotalsplatsen. Hur många gånger större blir värdet?', svar: 10, form: 'tal', likhet: false },
        { fraga: 'Från hundradelsplatsen till tiotalsplatsen. Hur många gånger större blir värdet?', svar: 1000, form: 'tal', likhet: false },
        { fraga: 'Från tusentalsplatsen till tusendelsplatsen. Hur många gånger mindre blir värdet?', svar: 1000000, ocksa: ['10⁶'], form: 'tal', likhet: false } ] },
    { nr: 5, lov: 'utvecklad:rakna', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '4 307 = ☐ · 1000 + ☐ · 100 + ☐ · 1', luckor: [4, 3, 7] },
        { fraga: '5 · 1000 + 2 · 10 + 9 · 0,01 = ☐', luckor: [5020.09] },
        { fraga: '9 · 100 + 14 · 10 + 3 · 0,1 = ☐', luckor: [1040.3] },
        { fraga: '7 · 10⁴ + 6 · 10² + 5 · 10⁻² = ☐', luckor: [70600.05] } ] },
    { nr: 6, lov: 'position:rakna', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Vilka tal pekar pilarna på?', bild: 'bilder/tallinje-7-2-7-32.png',
      delar: [
        { fraga: 'Pil A', svar: 7.25, form: 'tal', likhet: false },
        { fraga: 'Pil B', svar: 7.28, form: 'tal', likhet: false },
        { fraga: 'Pil C', svar: 7.315, form: 'tal', likhet: false } ] },
    { nr: 7, lov: 'position:rakna', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Fortsätt talföljden. Vad ska stå i rutorna?',
      delar: [
        { fraga: '4,6   4,8   5   ☐   ☐', luckor: [5.2, 5.4] },
        { fraga: '9,97   9,99   ☐   10,03   ☐', luckor: [10.01, 10.05] },
        { fraga: '0,125   0,15   0,175   ☐   ☐', luckor: [0.2, 0.225] } ] },
    { nr: 8, lov: 'position:rakna', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '0,5   0,35   0,4', ordning: [0.35, 0.4, 0.5] },
        { fraga: '0,606   0,66   0,6   0,066   0,6006', ordning: [0.066, 0.6, 0.6006, 0.606, 0.66] },
        { fraga: '4 · 10⁻²   0,5   3,5 · 10⁻¹   0,045', ordning: [0.04, 0.045, 0.35, 0.5] } ] },
    { nr: 9, lov: 'position:resonera', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Skriv ett tal som ligger mellan',
      delar: [
        { fraga: '6,2 och 6,3', mellan: [6.2, 6.3], form: 'tal', likhet: false },
        { fraga: '0,47 och 0,48', mellan: [0.47, 0.48], form: 'tal', likhet: false },
        { fraga: '1,999 och 2', mellan: [1.999, 2], form: 'tal', likhet: false } ] },
    { nr: 10, lov: 'position:resonera', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '3 och 4', svar: 3.5, form: 'tal', likhet: false },
        { fraga: '0,7 och 0,74', svar: 0.72, form: 'tal', likhet: false },
        { fraga: '0,09 och 0,1', svar: 0.095, form: 'tal', likhet: false } ] },
    { nr: 11, lov: 'rakneträning:rakna', moment: 'Räkna över talsorterna', rubrik: 'Beräkna.',
      delar: [
        { fraga: '6,9 + 0,1', svar: 7, form: 'tal' },
        { fraga: '39,97 + 0,05', svar: 40.02, form: 'tal' },
        { fraga: 'Skriv talet som är en tusendel mindre än 8.', svar: 7.999, form: 'tal', likhet: false },
        { fraga: 'Skriv talet som är 7 hundradelar större än 3,96.', svar: 4.03, form: 'tal', likhet: false } ] },
    { nr: 12, lov: 'position:enhet', moment: 'Räkna över talsorterna', rubrik: 'Vad ska stå i rutorna?',
      delar: [
        { fraga: '6 tiondelar + 5 tiondelar = ☐ tiondelar = ☐', luckor: [11, 1.1] },
        { fraga: '3 hela − 4 hundradelar = ☐ hundradelar = ☐', luckor: [296, 2.96] },
        { fraga: '2 hela − 15 tusendelar = ☐ tusendelar = ☐', luckor: [1985, 1.985] } ] },
    { nr: 13, lov: 'delbarhet:konstruera', moment: 'Delbarhet', rubrik: 'Skriv talet.',
      delar: [
        { fraga: 'det minsta tresiffriga tal som är delbart med 5', svar: 100, form: 'tal', likhet: false },
        { fraga: 'det största tresiffriga tal som är delbart med både 2 och 9', svar: 990, form: 'tal', likhet: false },
        { fraga: 'det minsta tal du ska lägga till 1 234 för att summan ska bli delbar med 9', svar: 8, form: 'tal', likhet: false } ] },
    { nr: 14, lov: 'primtal:begrepp', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtal.',
      delar: [
        { fraga: 'Vilka är primtalen mellan 10 och 20?', valfriOrdning: [11, 13, 17, 19], likhet: false },
        { fraga: 'Markera primtalen. Tryck på talen.', markera: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40], ratt: [31, 37] },
        { fraga: 'Skriv talet: det minsta primtalet som är större än 100', svar: 101, form: 'tal', likhet: false } ] },
    { nr: 15, lov: 'primtal:metod', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtalsfaktorisera talen. Gör faktorträden.',
      delar: [
        { typ: 'faktortrad', tal: 28 },
        { typ: 'faktortrad', tal: 132 },
        { typ: 'faktortrad', tal: 189 },
        { typ: 'faktortrad', tal: 420 } ] },
    { nr: 16, lov: 'primtal:baklanges', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är skrivet i primtalsfaktorer?',
      delar: [
        { fraga: '2 · 3 · 13', svar: 78, form: 'tal' },
        { fraga: '2 · 2 · 7 · 11', svar: 308, form: 'tal' },
        { fraga: '3 · 3 · 7 · 13', svar: 819, form: 'tal' } ] },
    { nr: 17, lov: 'primtal:problem', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är jag?',
      delar: [
        { fraga: 'Jag är ett tvåsiffrigt tal. Jag är delbart med 10. Jag är större än 25 och mindre än 35.', svar: 30, form: 'tal', likhet: false },
        { fraga: 'Jag är ett tvåsiffrigt udda tal. Jag är delbart med 7. Jag är större än 40 och mindre än 60.', svar: 49, form: 'tal', likhet: false },
        { fraga: 'Jag är ett tresiffrigt tal med tre likadana siffror. Jag är delbart med både 3 och 4. Jag är mindre än 500.', svar: 444, form: 'tal', likhet: false } ] }
  ]
});

Repprov.registrera({
  id: 'ak8-tp-tal-1-b', namn: 'Positionssystem', titel: 'Plugg till slutprov åk 8 · Taluppfattning · 1 Positionssystem · variant B',
  kortTitel: 'Positionssystem · Bok B', overrad: 'Terminsprov · Taluppfattning', rail: 'Terminsprov',
  sub: 'Bok 1 Positionssystem, variant B.',
  taxonomi: 'K1_TAXONOMI', store: 'Mastery', miniraknare: false, sparrTimmar: 0, potenser: true,
  // innehållet: doc/innehall/plugg-slutprov-ak8-taluppfattning-1-positionssystem-B.md
  moment: [
    { namn: 'Siffror och talnamn', lov: ['siffror:namn', 'siffror:begrepp'] },
    { namn: 'Siffrans värde och utvecklad form', lov: ['position:begrepp', 'utvecklad:rakna'] },
    { namn: 'Tallinjen, talföljder och storleksordning', lov: ['position:rakna', 'position:resonera'] },
    { namn: 'Räkna över talsorterna', lov: ['rakneträning:rakna', 'position:enhet'] },
    { namn: 'Delbarhet', lov: ['delbarhet:konstruera'] },
    { namn: 'Primtal och primtalsfaktorisering', lov: ['primtal:begrepp', 'primtal:metod', 'primtal:baklanges', 'primtal:problem'] }
  ],
  uppgifter: [
    { nr: 1, lov: 'siffror:namn', moment: 'Siffror och talnamn', rubrik: 'Skriv med siffror.',
      delar: [
        { fraga: 'sjuttiotusen trehundra', svar: 70300, form: 'tal', likhet: false },
        { fraga: 'fem miljoner trettiotusen nio', svar: 5030009, form: 'tal', likhet: false },
        { fraga: 'sex hela och åtta tusendelar', svar: 6.008, form: 'tal', likhet: false },
        { fraga: 'fyrtiotre tiotusendelar', svar: 0.0043, form: 'tal', likhet: false } ] },
    { nr: 2, lov: 'siffror:begrepp', moment: 'Siffror och talnamn', rubrik: 'Använd siffrorna 8, 2, 0, 5 och 7 en gång var.',
      delar: [
        { fraga: 'Skriv det största talet.', svar: 87520, form: 'tal', likhet: false },
        { fraga: 'Skriv det minsta udda talet.', svar: 20587, form: 'tal', likhet: false },
        { fraga: 'Skriv det jämna tal som ligger närmast 50 000.', svar: 50278, form: 'tal', likhet: false } ] },
    { nr: 3, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vilket värde har siffran 3? Svara med ord, till exempel 3 tiotal.',
      delar: [
        { fraga: '7 381', ord: ['3 hundratal', 'tre hundratal'], visa: '3 hundratal', likhet: false },
        { fraga: '0,037', ord: ['3 hundradelar', 'tre hundradelar'], visa: '3 hundradelar', likhet: false },
        { fraga: '35 120', ord: ['3 tiotusental', 'tre tiotusental'], visa: '3 tiotusental', likhet: false },
        { fraga: '0,00038', ord: ['3 tiotusendelar', 'tre tiotusendelar'], visa: '3 tiotusendelar', likhet: false } ] },
    { nr: 4, lov: 'position:begrepp', moment: 'Siffrans värde och utvecklad form', rubrik: 'Siffran 5 flyttas till en annan plats.',
      delar: [
        { fraga: 'Från tiondelsplatsen till entalsplatsen. Hur många gånger större blir värdet?', svar: 10, form: 'tal', likhet: false },
        { fraga: 'Från tusendelsplatsen till tiotalsplatsen. Hur många gånger större blir värdet?', svar: 10000, form: 'tal', likhet: false },
        { fraga: 'Från tiotusentalsplatsen till tiondelsplatsen. Hur många gånger mindre blir värdet?', svar: 100000, ocksa: ['10⁵'], form: 'tal', likhet: false } ] },
    { nr: 5, lov: 'utvecklad:rakna', moment: 'Siffrans värde och utvecklad form', rubrik: 'Vad ska stå i rutan?',
      delar: [
        { fraga: '8 042 = ☐ · 1000 + ☐ · 10 + ☐ · 1', luckor: [8, 4, 2] },
        { fraga: '3 · 1000 + 6 · 10 + 4 · 0,01 = ☐', luckor: [3060.04] },
        { fraga: '7 · 100 + 16 · 10 + 9 · 0,1 = ☐', luckor: [860.9] },
        { fraga: '4 · 10⁴ + 8 · 10¹ + 3 · 10⁻³ = ☐', luckor: [40080.003] } ] },
    { nr: 6, lov: 'position:rakna', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Vilka tal pekar pilarna på?', bild: 'bilder/tallinje-0-04-0-056.png',
      delar: [
        { fraga: 'Pil A', svar: 0.045, form: 'tal', likhet: false },
        { fraga: 'Pil B', svar: 0.047, form: 'tal', likhet: false },
        { fraga: 'Pil C', svar: 0.0535, form: 'tal', likhet: false } ] },
    { nr: 7, lov: 'position:rakna', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Fortsätt talföljden. Vad ska stå i rutorna?',
      delar: [
        { fraga: '2,3   2,6   2,9   ☐   ☐', luckor: [3.2, 3.5] },
        { fraga: '5,97   5,99   ☐   6,03   ☐', luckor: [6.01, 6.05] },
        { fraga: '0,375   0,35   0,325   ☐   ☐', luckor: [0.3, 0.275] } ] },
    { nr: 8, lov: 'position:rakna', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Skriv talen i storleksordning. Börja med det minsta.',
      delar: [
        { fraga: '0,8   0,65   0,7', ordning: [0.65, 0.7, 0.8] },
        { fraga: '0,404   0,44   0,4   0,044   0,4004', ordning: [0.044, 0.4, 0.4004, 0.404, 0.44] },
        { fraga: '6 · 10⁻²   0,7   5,5 · 10⁻¹   0,065', ordning: [0.06, 0.065, 0.55, 0.7] } ] },
    { nr: 9, lov: 'position:resonera', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Skriv ett tal som ligger mellan',
      delar: [
        { fraga: '8,6 och 8,7', mellan: [8.6, 8.7], form: 'tal', likhet: false },
        { fraga: '0,83 och 0,84', mellan: [0.83, 0.84], form: 'tal', likhet: false },
        { fraga: '2,999 och 3', mellan: [2.999, 3], form: 'tal', likhet: false } ] },
    { nr: 10, lov: 'position:resonera', moment: 'Tallinjen, talföljder och storleksordning', rubrik: 'Vilket tal ligger mitt emellan?',
      delar: [
        { fraga: '8 och 9', svar: 8.5, form: 'tal', likhet: false },
        { fraga: '0,5 och 0,56', svar: 0.53, form: 'tal', likhet: false },
        { fraga: '0,07 och 0,08', svar: 0.075, form: 'tal', likhet: false } ] },
    { nr: 11, lov: 'rakneträning:rakna', moment: 'Räkna över talsorterna', rubrik: 'Beräkna.',
      delar: [
        { fraga: '4,9 + 0,1', svar: 5, form: 'tal' },
        { fraga: '59,96 + 0,07', svar: 60.03, form: 'tal' },
        { fraga: 'Skriv talet som är en tusendel mindre än 6.', svar: 5.999, form: 'tal', likhet: false },
        { fraga: 'Skriv talet som är 8 hundradelar större än 2,95.', svar: 3.03, form: 'tal', likhet: false } ] },
    { nr: 12, lov: 'position:enhet', moment: 'Räkna över talsorterna', rubrik: 'Vad ska stå i rutorna?',
      delar: [
        { fraga: '9 tiondelar + 4 tiondelar = ☐ tiondelar = ☐', luckor: [13, 1.3] },
        { fraga: '5 hela − 6 hundradelar = ☐ hundradelar = ☐', luckor: [494, 4.94] },
        { fraga: '3 hela − 25 tusendelar = ☐ tusendelar = ☐', luckor: [2975, 2.975] } ] },
    { nr: 13, lov: 'delbarhet:konstruera', moment: 'Delbarhet', rubrik: 'Skriv talet.',
      delar: [
        { fraga: 'det minsta fyrsiffriga tal som är delbart med 10', svar: 1000, form: 'tal', likhet: false },
        { fraga: 'det största tresiffriga tal som är delbart med både 3 och 5', svar: 990, form: 'tal', likhet: false },
        { fraga: 'det minsta tal du ska lägga till 2 507 för att summan ska bli delbar med 3', svar: 1, form: 'tal', likhet: false } ] },
    { nr: 14, lov: 'primtal:begrepp', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtal.',
      delar: [
        { fraga: 'Vilka är primtalen mellan 20 och 30?', valfriOrdning: [23, 29], likhet: false },
        { fraga: 'Markera primtalen. Tryck på talen.', markera: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50], ratt: [41, 43, 47] },
        { fraga: 'Skriv talet: det största primtalet som är mindre än 120', svar: 113, form: 'tal', likhet: false } ] },
    { nr: 15, lov: 'primtal:metod', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Primtalsfaktorisera talen. Gör faktorträden.',
      delar: [
        { typ: 'faktortrad', tal: 44 },
        { typ: 'faktortrad', tal: 156 },
        { typ: 'faktortrad', tal: 171 },
        { typ: 'faktortrad', tal: 630 } ] },
    { nr: 16, lov: 'primtal:baklanges', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är skrivet i primtalsfaktorer?',
      delar: [
        { fraga: '3 · 5 · 11', svar: 165, form: 'tal' },
        { fraga: '2 · 2 · 3 · 17', svar: 204, form: 'tal' },
        { fraga: '3 · 5 · 5 · 11', svar: 825, form: 'tal' } ] },
    { nr: 17, lov: 'primtal:problem', moment: 'Primtal och primtalsfaktorisering', rubrik: 'Vilket tal är jag?',
      delar: [
        { fraga: 'Jag är ett tvåsiffrigt tal. Jag är delbart med 10. Jag är större än 65 och mindre än 75.', svar: 70, form: 'tal', likhet: false },
        { fraga: 'Jag är ett tvåsiffrigt udda tal. Jag är delbart med 9. Jag är större än 70 och mindre än 90.', svar: 81, form: 'tal', likhet: false },
        { fraga: 'Jag är ett tresiffrigt tal med tre likadana siffror. Jag är delbart med både 3 och 4. Jag är större än 500.', svar: 888, form: 'tal', likhet: false } ] }
  ]
});
