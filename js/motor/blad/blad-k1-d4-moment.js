/* blad-k1-d4-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 4 Bråkform och decimalform (åk 7): Moment 1 Bråkform och
   decimalform och Moment 2 Tiondelar och hundradelar, Blad 1–4 i variant A och B (nattens order punkt 5, Joachim
   2026-12-07).
   VERSION 2 (Joachim 2026-12-09, godkänd): KÄLLA doc/innehall/k1-d4-brak-decimal-v2.md (kontrollerad av ramverkschatten
   2026-12-09). v1 med de strukna typerna tillbaka: tallinjen (M1 B1:4), teckenrutan och storleksordna (M1 B2:5–6),
   ja/nej (M1 B3:6a), flerval hitta felet (M1 B4:1, M2 B4:1), sant/falskt (M1 B4:2), välj två bråk (M1 B4:3, förr
   luckorna "0,4 = ▢/5"), välj ur ruta (M2 B1:4). M1 Blad 4 uppgift 2–7 blev 3–8. Klick-ordnan ritar ett tal utan
   nämnare som vanligt tal (ny del i kärnan, Joachims ja 2026-12-08).
   v1: doc/innehall/k1-d4-brak-decimal.md (kontrollerad av ramverkschatten 2026-12-07). Uppgifter, tal och facit
   ordagrant; förlagan [inom hakparentes] står bara i källan. Bladets rubrik är momentets namn (KONVENTIONER, MOMENT
   OCH BLAD), som d1–d3. Lövtaggarna ‹…› i källan gäller: grupp.logg när hela
   uppgiften har ett löv, rad.logg när deluppgifterna har var sitt (de blandade uppgifterna).
   BLADKÄRNAN: bladkärnan b (blad-karna-b.js), sedan Joachims svar på morgonrapporten 2026-12-08 punkt 2. Två former
   i formkedjan byggdes för d4 av befintliga delar: blandad form ("7/4 = 1,75 = 1 3/4") och bråk med given nämnare
   ("9/60 = ▢/100 = ▢", "0,4 = ▢/5") — KONVENTIONER, FORMKEDJAN. Den äldre bråkkärnan (blad-karna.js) används inte
   längre av d4. Punkt 5 (2026-12-07) ritade d4 med den, eftersom formerna saknades.
   ÄNDRINGARNA i källans avsnitt 4 (ordern): grundbladet delas på Blad 1A (nivå 1) och 2A (nivå 2); inga titlar och
   intron, och introts mening ("Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form") blir INTE rubrik
   på de blandade uppgifterna — de står utan rubrik; hitta felet som "skriv det rätta talet". Teorikortet: inget nytt
   stöddokument, momentsidan länkar det befintliga "Byta form" (procentens stöddokument).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och 4 vid 80 % rätta svar på bladet före (nyckeln
   k1d4_naddNiva<n>_<moment>). De gamla bladen (blad-k1d4.js) visas inte längre; filen står kvar.
   RADERNA står kompakt ([typ, …tal, löv?]) och byggs till bladkärnans rader när bladet ritas (radAv).
   Momentsidan läser bara MOMENT och behöver inte kärnan. Metodträningen: blad-k1-d4-metod.js. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
// ELEVTEXT som fält (elevtext-låset ser fältnamnen): momentens namn och rubrikerna.
var NAMN = {
  brakdec: { titel: 'Bråkform och decimalform' }.titel,
  hundra:  { titel: 'Tiondelar och hundradelar' }.titel
};
var RUB = {
  tilldec:  { rubrik: 'Skriv bråket som decimaltal' }.rubrik,
  enklaste: { rubrik: 'Skriv som bråk i enklaste form' }.rubrik,
  blandad:  { rubrik: 'Skriv bråket som decimaltal och i blandad form' }.rubrik,
  rutan:    { rubrik: 'Vilket tal ska stå i rutan?' }.rubrik,
  berakna:  { rubrik: 'Skriv bråket i decimalform och beräkna' }.rubrik,
  forkforl: { rubrik: 'Förkorta eller förläng till hundradelar och skriv som decimaltal' }.rubrik,
  minsta:   { rubrik: 'Skriv som bråk med så liten nämnare som möjligt' }.rubrik,
  bracktill:{ rubrik: 'Skriv decimaltalet i bråkform' }.rubrik,
  forlang:  { rubrik: 'Förläng till hundradelar och skriv som decimaltal' }.rubrik,
  ihundra:  { rubrik: 'Skriv talet i hundradelar' }.rubrik,
  forkorta: { rubrik: 'Förkorta till hundradelar och skriv som decimaltal' }.rubrik,
  bada:     { rubrik: 'Skriv decimaltalet i bråkform och förläng bråket till hundradelar' }.rubrik,
  enklasteD:{ rubrik: 'Skriv decimaltalet som bråk i enklaste form' }.rubrik,
  // v2 (Joachim 2026-12-09)
  pilar:    { rubrik: 'Vilka tal pekar pilarna på? Svara i decimalform.' }.rubrik,
  tecken:   { rubrik: 'Sätt in <, > eller =' }.rubrik,
  ordna:    { rubrik: 'Storleksordna talen från minst till störst' }.rubrik,
  stammer:  { rubrik: 'Stämmer det? Markera Sant eller Falskt.' }.rubrik,
  valjTva:  { rubrik: 'Välj de två bråk som är lika med decimaltalet' }.rubrik
};
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt], JN = [{ alt: 'Ja' }.alt, { alt: 'Nej' }.alt];
var V = 'bd-vaxla:rakna', T = 'bd-tillbrak:rakna', H = 'bd-hundra:rakna', F = 'bd-forlang:rakna';
function g(rubrik, logg, rader, meningar){ var o = { rubrik: rubrik, logg: logg, rader: rader }; if(meningar) o.meningar = meningar; return o; }

/* ═════════════ MOMENT 1 BRÅKFORM OCH DECIMALFORM ═════════════ */
var BRAKDEC = {
  '1A': [
    g(RUB.tilldec, V, [['dec', 1, 2], ['dec', 3, 4], ['dec', 2, 5], ['dec', 7, 10]]),
    g(RUB.enklaste, T, [['brak', '0,5', 1, 2], ['brak', '0,25', 1, 4], ['brak', '0,8', 4, 5], ['brak', '0,6', 3, 5],
                        ['brak', '0,2', 1, 5], ['brak', '0,3', 3, 10]]),
    g('', null, [['dec', 9, 10, V], ['brak', '0,4', 2, 5, T], ['dec', 1, 5, V]]),
    g(RUB.pilar, V, [['linje', 4, 'A', 0.25], ['linje', 5, 'B', 0.6]])
  ],
  '1B': [
    g(RUB.tilldec, V, [['dec', 1, 4], ['dec', 3, 5], ['dec', 4, 5], ['dec', 3, 10]]),
    g(RUB.enklaste, T, [['brak', '0,75', 3, 4], ['brak', '0,4', 2, 5], ['brak', '0,1', 1, 10], ['brak', '0,9', 9, 10],
                        ['brak', '0,7', 7, 10], ['brak', '2,5', 5, 2]]),
    g('', null, [['dec', 1, 10, V], ['brak', '0,6', 3, 5, T], ['dec', 1, 2, V]]),
    g(RUB.pilar, V, [['linje', 4, 'A', 0.75], ['linje', 5, 'B', 0.4]])
  ],
  '2A': [
    g(RUB.tilldec, V, [['dec', 1, 8], ['dec', 5, 8], ['dec', 9, 10]]),
    g(RUB.enklaste, T, [['brak', '0,875', 7, 8], ['brak', '0,375', 3, 8]]),
    g(RUB.blandad, V, [['bada', 7, 4], ['bada', 6, 5]]),
    g('', null, [['dec', 11, 10, V], ['brak', '1,75', 7, 4, T], ['dec', 3, 2, V]]),
    g(RUB.tecken, V, [['tecken', '3/8 ___ 0,4', '<'], ['tecken', '1,25 ___ 5/4', '='], ['tecken', '0,9 ___ 7/8', '>']]),
    g(RUB.ordna, V, [['ordna', ['0,7', '5/8', '1,4', '0,6', '11/8']]])
  ],
  '2B': [
    g(RUB.tilldec, V, [['dec', 3, 8], ['dec', 7, 8], ['dec', 7, 10]]),
    g(RUB.enklaste, T, [['brak', '0,125', 1, 8], ['brak', '0,625', 5, 8]]),
    g(RUB.blandad, V, [['bada', 9, 4], ['bada', 8, 5]]),
    g('', null, [['dec', 13, 10, V], ['brak', '2,25', 9, 4, T], ['dec', 5, 2, V]]),
    g(RUB.tecken, V, [['tecken', '5/8 ___ 0,6', '>'], ['tecken', '3,5 ___ 7/2', '='], ['tecken', '0,3 ___ 3/8', '<']]),
    g(RUB.ordna, V, [['ordna', ['0,4', '3/8', '1,3', '0,3', '5/4']]])
  ],
  '3A': [
    g('', V, [['problem', { fraga: 'En planka är 3/4 m lång. Hur lång är den i meter, skrivet som decimaltal?' }.fraga, 0.75, 'm']]),
    g('', V, [['problem', { fraga: 'Sara köper 2/5 kg ost. Hur många kg är det, skrivet som decimaltal?' }.fraga, 0.4, 'kg']]),
    g('', V, [['problem', { fraga: 'En film är 45 minuter lång. Hur många timmar är det, skrivet som decimaltal?' }.fraga, 0.75, 'h']]),
    g('', T, [['fraga', { fraga: 'Ali springer 0,6 km. Hur långt är det i bråkform, i enklaste form?' }.fraga, 3, 5]]),
    g('', V, [['problem', { fraga: 'I ett recept står 1 1/2 dl mjölk. Hur många dl är det, skrivet som decimaltal?' }.fraga, 1.5, 'dl']]),
    g('', V, [['val', { fraga: 'Räcker grädden?' }.fraga, JN, 'Ja'],
              ['problem', { fraga: 'Hur mycket grädde blir över?' }.fraga, 0.1, 'dl']],
      [{ mening: 'Det finns 0,7 dl grädde. Receptet behöver 3/5 dl.' }.mening])
  ],
  '3B': [
    g('', V, [['problem', { fraga: 'Ett rep är 4/5 m långt. Hur långt är det i meter, skrivet som decimaltal?' }.fraga, 0.8, 'm']]),
    g('', V, [['problem', { fraga: 'Ali köper 3/4 kg ost. Hur många kg är det, skrivet som decimaltal?' }.fraga, 0.75, 'kg']]),
    g('', V, [['problem', { fraga: 'En rast är 15 minuter lång. Hur många timmar är det, skrivet som decimaltal?' }.fraga, 0.25, 'h']]),
    g('', T, [['fraga', { fraga: 'Bea simmar 0,8 km. Hur långt är det i bråkform, i enklaste form?' }.fraga, 4, 5]]),
    g('', V, [['problem', { fraga: 'I ett recept står 2 1/4 dl mjöl. Hur många dl är det, skrivet som decimaltal?' }.fraga, 2.25, 'dl']]),
    g('', V, [['val', { fraga: 'Räcker grädden?' }.fraga, JN, 'Ja'],
              ['problem', { fraga: 'Hur mycket grädde blir över?' }.fraga, 0.15, 'dl']],
      [{ mening: 'Det finns 0,9 dl grädde. Receptet behöver 3/4 dl.' }.mening])
  ],
  '4A': [
    g('', V, [['val', { fraga: 'Ali skrev 1/4 = 0,4. Vilket är det rätta decimaltalet?' }.fraga,
               ['A) 0,4', 'B) 0,14', 'C) 0,25', 'D) 0,75'], 'C) 0,25']]),
    g(RUB.stammer, null, [['val', '0,35 = 3/5', SF, 'Falskt', V], ['val', '0,8 = 8/10', SF, 'Sant', T],
                          ['val', '0,3 < 1/4', SF, 'Falskt', V]]),
    g(RUB.valjTva, T, [['val', '0,4:', ['4/5', '2/5', '1/4', '4/10'], ['2/5', '4/10']],
                       ['val', '0,75:', ['3/4', '7/5', '6/8', '3/5'], ['3/4', '6/8']]]),
    g(RUB.berakna, V, [['rakna', '1/4 + 0,3', 0.55], ['rakna', '0,9 − 1/2', 0.4]]),
    g(RUB.forkforl, F, [['forl', 9, 60], ['forl', 24, 60]]),
    g(RUB.minsta, T, [['brak', '0,125', 1, 8], ['brak', '2,625', 21, 8]]),
    g('', V, [['enkel', { fraga: 'Vilket tal ligger mitt emellan 3/4 och 1? Svara i decimalform.' }.fraga, 0.875],
              ['enkel', { fraga: 'Hur mycket är en fjärdedel av en tiondel? Svara i decimalform.' }.fraga, 0.025]]),
    g('', V, [['problem', { fraga: 'Ella köper 3/4 kg äpplen och 0,6 kg päron. Hur många kg frukt köper hon?' }.fraga, 1.35, 'kg']])
  ],
  '4B': [
    g('', V, [['val', { fraga: 'Bea skrev 1/5 = 0,5. Vilket är det rätta decimaltalet?' }.fraga,
               ['A) 0,5', 'B) 0,15', 'C) 0,05', 'D) 0,2'], 'D) 0,2']]),
    g(RUB.stammer, null, [['val', '0,75 = 7/5', SF, 'Falskt', V], ['val', '0,5 = 5/10', SF, 'Sant', T],
                          ['val', '0,45 > 2/5', SF, 'Sant', V]]),
    g(RUB.valjTva, T, [['val', '0,6:', ['3/5', '1/6', '6/10', '5/6'], ['3/5', '6/10']],
                       ['val', '0,25:', ['2/5', '1/4', '5/2', '2/8'], ['1/4', '2/8']]]),
    g(RUB.berakna, V, [['rakna', '3/4 + 0,1', 0.85], ['rakna', '0,8 − 1/5', 0.6]]),
    g(RUB.forkforl, F, [['forl', 21, 60], ['forl', 12, 40]]),
    g(RUB.minsta, T, [['brak', '0,375', 3, 8], ['brak', '1,875', 15, 8]]),
    g('', V, [['enkel', { fraga: 'Vilket tal ligger mitt emellan 1/2 och 1? Svara i decimalform.' }.fraga, 0.75],
              ['enkel', { fraga: 'Hur mycket är en halv tiondel? Svara i decimalform.' }.fraga, 0.05]]),
    g('', V, [['problem', { fraga: 'Omar köper 2/5 kg druvor och 0,75 kg bananer. Hur många kg frukt köper han?' }.fraga, 1.15, 'kg']])
  ]
};

/* ═════════════ MOMENT 2 TIONDELAR OCH HUNDRADELAR ═════════════ */
var HUNDRA = {
  '1A': [
    g(RUB.bracktill, H, [['brak', '0,5', 1, 2], ['brak', '0,3', 3, 10], ['brak', '0,4', 2, 5], ['brak', '0,7', 7, 10]]),
    g(RUB.forlang, F, [['forl', 3, 4], ['forl', 1, 2], ['forl', 1, 5], ['forl', 3, 10]]),
    g(RUB.ihundra, H, [['lucka', { text: '0,35 = __ hundradelar' }.text, 35], ['lucka', { text: '0,6 = __ hundradelar' }.text, 60],
                       ['lucka', { text: '7 tiondelar = __ hundradelar' }.text, 70]]),
    g({ rubrik: 'Vilket tal i rutan är lika mycket som 7 hundradelar?' }.rubrik, H,
      [['val', '', ['A) 0,7', 'B) 70', 'C) 0,07', 'D) 7/10'], 'C) 0,07']])
  ],
  '1B': [
    g(RUB.bracktill, H, [['brak', '0,9', 9, 10], ['brak', '0,1', 1, 10], ['brak', '0,6', 3, 5], ['brak', '0,8', 4, 5]]),
    g(RUB.forlang, F, [['forl', 1, 4], ['forl', 2, 5], ['forl', 4, 5], ['forl', 9, 10]]),
    g(RUB.ihundra, H, [['lucka', { text: '0,48 = __ hundradelar' }.text, 48], ['lucka', { text: '0,9 = __ hundradelar' }.text, 90],
                       ['lucka', { text: '3 tiondelar = __ hundradelar' }.text, 30]]),
    g({ rubrik: 'Vilket tal i rutan är lika mycket som 4 hundradelar?' }.rubrik, H,
      [['val', '', ['A) 4/10', 'B) 0,04', 'C) 0,4', 'D) 40'], 'B) 0,04']])
  ],
  '2A': [
    g(RUB.bracktill, H, [['brak', '0,05', 1, 20], ['brak', '0,12', 3, 25], ['brak', '0,45', 9, 20]]),
    g(RUB.forlang, F, [['forl', 1, 20], ['forl', 3, 25], ['forl', 7, 10]]),
    g(RUB.forkorta, F, [['forl', 8, 200], ['forl', 30, 200], ['forl', 42, 600]]),
    g(RUB.bada, null, [['brak', '0,24', 6, 25, H], ['forl', 7, 20, F]])
  ],
  '2B': [
    g(RUB.bracktill, H, [['brak', '0,15', 3, 20], ['brak', '0,08', 2, 25], ['brak', '0,35', 7, 20]]),
    g(RUB.forlang, F, [['forl', 9, 20], ['forl', 4, 25], ['forl', 3, 50]]),
    g(RUB.forkorta, F, [['forl', 6, 200], ['forl', 18, 300], ['forl', 90, 500]]),
    g(RUB.bada, null, [['brak', '0,16', 4, 25, H], ['forl', 11, 20, F]])
  ],
  '3A': [
    g('', H, [['problem', { fraga: 'Ett längdhopp mäts till 4 m och 35 hundradels meter. Skriv längden som decimaltal.' }.fraga, 4.35, 'm']]),
    g('', H, [['enkel', { fraga: 'En penna är 0,14 m lång. Hur många hundradels meter är det?' }.fraga, 14]]),
    g('', F, [['lucka', { text: 'En flaska rymmer 3/4 liter. Hur många hundradels liter (centiliter) är det? __ cl' }.text, 75]]),
    g('', F, [['problem', { fraga: 'Leo har sprungit 7/20 km. Skriv sträckan i kilometer som decimaltal.' }.fraga, 0.35, 'km']]),
    g('', F, [['lucka', { text: 'Sara har 1/4 av en hundralapp kvar. Hur många kronor är det? __ kr' }.text, 25]])
  ],
  '3B': [
    g('', H, [['problem', { fraga: 'Ett längdhopp mäts till 3 m och 8 hundradels meter. Skriv längden som decimaltal.' }.fraga, 3.08, 'm']]),
    g('', H, [['enkel', { fraga: 'En sax är 0,27 m lång. Hur många hundradels meter är det?' }.fraga, 27]]),
    g('', F, [['lucka', { text: 'En flaska rymmer 2/5 liter. Hur många hundradels liter (centiliter) är det? __ cl' }.text, 40]]),
    g('', F, [['problem', { fraga: 'Mia har sprungit 9/25 km. Skriv sträckan i kilometer som decimaltal.' }.fraga, 0.36, 'km']]),
    g('', F, [['lucka', { text: 'Nils har 3/5 av en hundralapp kvar. Hur många kronor är det? __ kr' }.text, 60]])
  ],
  '4A': [
    g('', H, [['val', { fraga: 'Moa skrev 0,05 = 5/10. Vilket är det rätta bråket i enklaste form?' }.fraga,
               ['A) 1/2', 'B) 1/5', 'C) 1/20', 'D) 1/50'], 'C) 1/20']]),
    g(RUB.rutan, null, [['lucka', { text: '1,2 = __ hundradelar' }.text, 120, H], ['saknad', '3/5', 100, 60, F]]),
    g(RUB.forkforl, F, [['forl', 13, 20], ['forl', 27, 300]]),
    g(RUB.enklasteD, H, [['brak', '0,36', 9, 25], ['brak', '0,85', 17, 20]])
  ],
  '4B': [
    g('', H, [['val', { fraga: 'Nils skrev 0,08 = 8/10. Vilket är det rätta bråket i enklaste form?' }.fraga,
               ['A) 4/5', 'B) 2/25', 'C) 1/8', 'D) 2/5'], 'B) 2/25']]),
    g(RUB.rutan, null, [['lucka', { text: '2,4 = __ hundradelar' }.text, 240, H], ['saknad', '4/5', 100, 80, F]]),
    g(RUB.forkforl, F, [['forl', 17, 25], ['forl', 42, 200]]),
    g(RUB.enklasteD, H, [['brak', '0,64', 16, 25], ['brak', '0,55', 11, 20]])
  ]
};

/* ── RADERNA: kompakt → bladkärnans rader (blad-karna-b.js; Joachim 2026-12-08, svar på morgonrapporten punkt 2) ──
   Bråken i texten staplas av kärnan (matteUt/brakUt). Formkedjan bär bråk- och decimalformerna:
     dec     "1/2 = ▢"                 flerled, vänsterledet bråket, ledet decimalform
     brak    "0,5 = ▢/▢"               flerled, ledet enklaste form; större än 1: blandad form ("2,5 = 2 1/2")
     fraga   frågan, sedan "▢/▢"       flerled med fråga, ledet enklaste eller blandad form
     bada    "7/4 = ▢ = ▢ ▢/▢"         flerled, decimalform och blandad form (två evidenser, som förut)
     forl    "9/60 = ▢/100 = ▢"        flerled, bråk med given nämnare och decimalform; raden loggar en gång (loggRad)
     saknad  "0,4 = ▢/5"               flerled, bråk med given nämnare
     rakna   "1/4 + 0,3 = ▢"           flerled, ledet decimalform
     enkel   frågan och en ruta        text
     lucka   meningen med __           lucka (bråken staplas)
     problem lästalet, uträkning, svar och enhet   problem
   v2 (Joachim 2026-12-09, k1-d4-brak-decimal-v2.md), bladkärnans befintliga format:
     linje   tallinje 0–1 i fjärdedelar/femtedelar, en pil   tallinje (svar i decimalform)
     tecken  "3/8 ___ 0,4"             teckenrutan <, > eller =
     ordna   talen, minst först        klick-ordnan (ett tal utan nämnare ritas som vanligt tal)
     val     fråga, alternativ, rätt   valruta (flerval, sant/falskt, ja/nej, välj två), bråken staplade */
function rund(v){ return Math.round(v * 1e9) / 1e9; }
function sgd(a, b){ while(b){ var x = a % b; a = b; b = x; } return a; }
// Bråket i enklaste form, som formrutans svar: '3/4' (enklaste) eller '1 3/4' (blandad).
function enklast(t, n){ var g = sgd(t, n); t /= g; n /= g; var h = Math.floor(t / n), r = t - h * n;
  return h ? { form: 'blandad', svar: h + ' ' + r + '/' + n } : { form: 'enklaste', svar: t + '/' + n }; }
function brakUt(s){ return W.BLAD_BRAK_UT ? W.BLAD_BRAK_UT(String(s)) : String(s); }
// Kedjan: vänsterledet (text, bråk staplas av kärnan) och leden.
function kedja(vanster, led){ return { typ: 'flerled', vansterText: vanster, led: led }; }
// Tallinjen 0–1 med ett streck per del (fjärdedelar, femtedelar), talen 0 och 1 under de långa strecken, en pil.
function linje(delar, namn, v){
  var streck = [];
  for(var i = 0; i <= delar; i++){ var s = { v: rund(i / delar) }; if(i === 0 || i === delar){ s.lang = true; s.etikett = i / delar; } streck.push(s); }
  return { typ: 'tallinje', min: 0, max: 1, streck: streck, pilar: [{ namn: namn, v: v }] };
}
function radAv(k){
  var r, sista = k[k.length - 1], logg = typeof sista === 'string' && /^bd-/.test(sista) ? sista : null;
  switch(k[0]){
    case 'dec':     r = kedja(k[1] + '/' + k[2], [{ form: 'decimal', svar: rund(k[1] / k[2]) }]); break;
    case 'brak':    r = kedja(k[1], [enklast(k[2], k[3])]); break;
    case 'fraga':   r = { typ: 'flerled', fraga: k[1], led: [enklast(k[2], k[3])] }; break;
    case 'bada':    r = kedja(k[1] + '/' + k[2], [{ form: 'decimal', svar: rund(k[1] / k[2]) }, enklast(k[1], k[2])]); break;
    case 'forl':    r = kedja(k[1] + '/' + k[2], [{ form: 'taljare', namnare: 100, svar: rund(k[1] * 100 / k[2]) },
                                                  { form: 'decimal', svar: rund(k[1] / k[2]) }]); r.loggRad = true; break;
    case 'saknad':  r = kedja(k[1], [{ form: 'taljare', namnare: k[2], svar: k[3] }]); break;
    case 'rakna':   r = kedja(k[1], [{ form: 'decimal', svar: k[2] }]); break;
    case 'enkel':   r = { typ: 'text', fraga: k[1], svar: k[2] }; break;
    case 'lucka':   r = { typ: 'lucka', text: brakUt(k[1]), svar: [k[2]] }; break;
    case 'problem': r = { typ: 'problem', fraga: brakUt(k[1]), svar: k[2], enhet: k[3] }; break;
    case 'linje':   r = linje(k[1], k[2], k[3]); break;
    case 'tecken':  r = { typ: 'tecken', text: k[1], alt: ['<', '>', '='], ratt: k[2] }; break;
    case 'ordna':   r = { typ: 'ordnaKlick', storstForst: false, alt: k[1].map(function(t){
                      var m = /^(\d+)\/(\d+)$/.exec(t); return m ? { t: m[1], n: m[2] } : { t: t }; }) }; break;
    case 'val':     r = { typ: 'valruta', matte: true, fraga: k[1], alt: k[2], ratt: [].concat(k[3]) };
                    if(r.ratt.length > 1) r.flera = true; break;
    default: throw new Error('blad-k1-d4-moment: okänd radtyp ' + k[0]);
  }
  if(logg) r.logg = logg;
  return r;
}

/* FACIT som text (källans skrivsätt), för kontrollen mot källan (verktyg) och metodträningens krockkontroll. */
function komma(v){ return String(rund(v)).replace('.', ','); }
function kanon(t, n){ var a = t, b = n; while(b){ var x = a % b; a = b; b = x; } t /= a; n /= a; var h = Math.floor(t / n), r = t - h * n;
  return r === 0 ? String(h) : (h ? h + ' ' : '') + r + '/' + n; }
function tal(t){ var m = /^(\d+)\/(\d+)$/.exec(t); return m ? m[1] / m[2] : Number(String(t).replace(',', '.')); }
function facitAv(k){
  switch(k[0]){
    case 'dec': return komma(k[1] / k[2]);
    case 'brak': return kanon(k[2], k[3]);
    case 'fraga': return kanon(k[2], k[3]);
    case 'bada': return komma(k[1] / k[2]) + ' = ' + kanon(k[1], k[2]);
    case 'forl': return rund(k[1] * 100 / k[2]) + '/100 = ' + komma(k[1] / k[2]);
    case 'saknad': return String(k[3]);
    case 'linje': return k[2] + ' = ' + komma(k[3]);
    case 'tecken': return k[2];
    case 'ordna': return k[1].slice().sort(function(a, b){ return tal(a) - tal(b); }).join('   ');
    case 'val': return [].concat(k[3]).join(' och ');
    case 'problem': return komma(k[2]) + (k[3] ? ' ' + k[3] : '');
    default: return komma(k[2]);
  }
}

/* RITA (uppgiftssidan och metodträningens drill): bladkärnans bygg_blad. Kärnan lägger den delade knappsatsen
   (#ovn-keypad-shared) själv, så skalet (Arbetsyta.placera) kan ställa den till höger. */
function rita(mnt, blad){ W.bygg_blad(mnt, blad); }

function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg && gr.rader.some(function(r){ var s = r[r.length - 1]; return !(typeof s === 'string' && /^bd-/.test(s)); }))
        throw new Error('blad-k1-d4-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har en rad utan löv');
    });
  });
  var antal = Object.keys(B).length / 2, nr = [];
  for(var k = 1; k <= antal; k++) nr.push(k);
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d4', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: nr.map(function(n){ return { nr: n, titel: '' }; }) },
    blad: function(bid){
      var d = B[String(bid || '').toUpperCase()]; if(!d) return null;
      return { titel: titel, stegvis: false, grupper: d.map(function(gr){
        var o = { rubrik: gr.rubrik, rader: gr.rader.map(radAv) }; if(gr.logg) o.logg = gr.logg;
        if(gr.meningar) o.meningar = gr.meningar.slice(); return o; }) };
    },
    kompakt: function(bid){ var d = B[String(bid || '').toUpperCase()]; return d ? JSON.parse(JSON.stringify(d)) : null; },
    idn: function(){ return Object.keys(B); },
    rita: rita
  };
}
W.BLAD_K1_D4_BRAKDEC = moment('brakdec', NAMN.brakdec, BRAKDEC);
W.BLAD_K1_D4_HUNDRA  = moment('hundra',  NAMN.hundra,  HUNDRA);
W.BLAD_K1_D4 = { rita: rita, radAv: radAv, facitAv: facitAv };
})();
