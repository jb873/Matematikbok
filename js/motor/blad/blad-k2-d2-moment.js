/* blad-k2-d2-moment.js — BYTA FORM I K1-FORMATET (åk 7, kapitel 2 Bråk, delkapitel 2). Order Joachim 2026-12-23, "Bygg
   om Bråk d1 och d2 i k1-formatet", som k1 d6 och sjuans procent: tre moment, ett löv per moment, Blad 1–3 i A och B och
   "<Momentet>, Test 1".
     Blandad form och bråkform    (moment-id bf-blandad)  lövet brak-blandad:rakna (finns)        kärna i åk 7
     Decimaltal och blandad form  (moment-id bf-decimal)  lövet brak-blandad:dec-blandad (finns)  kärna i åk 7 (märket
                                                          ur taxonomin: lövet har ak7 mål, Joachim 2026-12-23)
     Tid i bråkform               (moment-id bf-tid)      lövet brak-tid:rakna (finns)            kärna i åk 7
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Överst på momentsidan står Stöd: länken till k1 d4:s moment
   Bråkform och decimalform (ingen kopia). Räkna med former (dagens tredje Öva-flik) har flyttat till d5
   (blad-k2-d5-moment.js, Blad 3 i Addition, Heltal minus bråk och Subtraktion; Joachim 2026-12-23).
   INNEHÅLLET: doc/innehall/k2-d2-byta-form-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-23),
   ordagrant: uppgifterna, facit och svarsraderna. Kommentaren säger varifrån uppgiften kommer ("dagens" = flyttad ur
   blad-k2-d2.js, som nu är borttagen; hakparentesen är förlagan). Ändra innehållsfilen först, sedan här.
   SVARSRADERNA är bladkärnans b (blad-karna-b.js), inga nya radtyper: formkedjan (flerled med formRuta: blandad, brak,
   enklaste, decimal; "≈" och två decimaler när uppgiften säger "Avrunda till hundradelar", facit ett svar), luckraden
   (☐, som k1 d1 och d6: lucka med tabb, en lucka i täljaren när "/n" står direkt efter), valrutan (ett rätt
   alternativ). HELTALSSVAR ("Svar: 11", minuter, timmar — i filen "formRuta exakt"): decimalrutan (formRuta decimal,
   värdet) med enheten efter rutan (f.enhet), eftersom svaret är ett tal och inte ett bråk. Rutan för blandad form har
   enheten efter rutan i samma omslutning (f.enhet, Joachim 2026-12-23): Blad 2 nr 2 och 3 i Decimaltal och blandad
   form (km, kg) och Blad 3 nr 3 i Tid i bråkform (timmar), A och B.
   SPÄRREN: NivaRad per moment (k2d2_naddNiva<n>_bf-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på
   Blad 2. DE GAMLA NYCKLARNA (brak2_naddNiva2_<flik>, nivå 2 i dagens flikar) översätts generöst när filen laddas, bara
   tillägg (oversattSparren).
   DE GAMLA ADRESSERNA (index.html?visa=uppgift:<n>, dagens tre Öva-blad): GAMLA ger momentet och bladet där de flesta av
   bladets uppgifter står nu, eller sidan (k1 d4; Räkna med former → d5).
   METODTRÄNINGEN: momentets drill i färdighetsträningen (k2-ramen, generatordrill, oförändrad): Blandad form
   (ko=brak-blandad) och Tid i bråkform (ko=brak-tid). Decimaltal och blandad form har ingen drill (beslut: ingen
   metodträning tills vidare). Varje grupp loggar på momentets löv, i kapitel 2:s store (loggStore 'k2').
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── BYGGSTENAR ── */
function bl(s, enhet){ var f = { form: 'blandad', svar: s }; if(enhet) f.enhet = enhet; return f; }   // blandad form: heltal + bråkdel i enklaste form
function br(s){ return { form: 'brak', svar: s }; }                     // bråk, likvärdiga godtas
function en(s){ return { form: 'enklaste', svar: s }; }                 // bråket i enklaste form
function de(v, enhet){ var f = { form: 'decimal', svar: v }; if(enhet) f.enhet = enhet; return f; }   // decimaltal / heltal
function ca(v){ return { form: 'decimal', svar: v, decimaler: 2, tecken: '≈' }; }                     // avrundat till hundradelar
// Formkedjan: "7/2 = ▢", "23/10 = ▢ = ▢", utan vänsterled i lästalen ("Svar: ▢ dl").
function kedja(vanster, led){ var r = { typ: 'flerled', led: [].concat(led) }; if(vanster != null) r.vansterText = vanster; return r; }
// Luckraden (☐), som k1 d1 och d6: "2 __/7 = 19/7".
function luc(text, svar){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(svar) }; }
// Valrutan: talet och tre alternativ, ett rätt.
function val(fraga, alt, ratt){ return { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] }; }
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  blandad: { titel: 'Blandad form och bråkform' }.titel,
  decimal: { titel: 'Decimaltal och blandad form' }.titel,
  tid:     { titel: 'Tid i bråkform' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  delaBland: { rubrik: 'Dela täljaren med nämnaren. Skriv i blandad form.' }.rubrik,
  helaDelar: { rubrik: 'Gör om de hela till delar. Skriv i bråkform.' }.rubrik,
  valjLika:  { rubrik: 'Välj det tal som är lika mycket.' }.rubrik,
  bland:     { rubrik: 'Skriv i blandad form.' }.rubrik,
  brakform:  { rubrik: 'Skriv i bråkform.' }.rubrik,
  enklaste:  { rubrik: 'Skriv i enklaste form.' }.rubrik,
  saknas:    { rubrik: 'Skriv det tal som saknas i rutan.' }.rubrik,
  helDecBl:  { rubrik: 'Heltalet står kvar. Skriv decimaltalet i blandad form.' }.rubrik,
  helDec:    { rubrik: 'Heltalet står kvar. Skriv talet i decimalform.' }.rubrik,
  blDec:     { rubrik: 'Skriv bråket i blandad form och i decimalform.' }.rubrik,
  somDec:    { rubrik: 'Skriv bråket som decimaltal.' }.rubrik,
  somDecAvr: { rubrik: 'Skriv bråket som decimaltal. Avrunda till hundradelar.' }.rubrik,
  decBl:     { rubrik: 'Skriv decimaltalet i blandad form.' }.rubrik,
  iDec:      { rubrik: 'Skriv talet i decimalform.' }.rubrik,
  timDel:    { rubrik: 'En timme är 60 minuter. Hur stor del av en timme är det? Svara i enklaste form.' }.rubrik,
  timMin:    { rubrik: 'En timme är 60 minuter. Hur många minuter är det?' }.rubrik,
  timDec:    { rubrik: 'Skriv tiden i timmar i decimalform.' }.rubrik,
  delTim:    { rubrik: 'Hur stor del av en timme är det? Svara i enklaste form.' }.rubrik,
  minuter:   { rubrik: 'Hur många minuter är det?' }.rubrik
};
var E = { min: { enhet: 'minuter' }.enhet, tim: { enhet: 'timmar' }.enhet, dl: { enhet: 'dl' }.enhet, liter: { enhet: 'liter' }.enhet,
          km: { enhet: 'km' }.enhet, kg: { enhet: 'kg' }.enhet };

var MID = ['blandad', 'decimal', 'tid'];
var LOV = { blandad: 'brak-blandad:rakna', decimal: 'brak-blandad:dec-blandad', tid: 'brak-tid:rakna' };
var ID = { blandad: 'bf-blandad', decimal: 'bf-decimal', tid: 'bf-tid' };
var TESTID = { blandad: 'blandad1', decimal: 'decblandad1', tid: 'tid1' };
var DRILL = { blandad: { sida: 'ak7-k2-ram.html', ko: 'brak-blandad', formaga: 'rakna' }, decimal: null,
              tid: { sida: 'ak7-k2-ram.html', ko: 'brak-tid', formaga: 'rakna' } };
function dok(mid, blad){
  return { del: 'Del 2 Byta form', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'kärna', kalla: 'doc/innehall/k2-d2-byta-form-k1.md' };
}
// Bladets alla grupper loggar på momentets löv, i kapitel 2:s store.
function medNod(mid, b){ b.grupper.forEach(function(gr){ gr.logg = LOV[mid]; gr.loggStore = 'k2'; }); return b; }
function sheet(mid, id, grupper){ return medNod(mid, { titel: NAMN[mid], dokument: dok(mid, id), grupper: grupper }); }

/* ═════════════ MOMENT 1 BLANDAD FORM OCH BRÅKFORM (# Moment 1) ═════════════ */
function bladen_blandad(){
  function s(id, gr){ return sheet('blandad', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [dagens blad nivå 1; GG 4007, II G9, OO G10, PP 3110]
      g(R.delaBland, [ kedja('7/2', bl('3 1/2')), kedja('18/5', bl('3 3/5')), kedja('13/3', bl('4 1/3')), kedja('17/7', bl('2 3/7')) ]),
      // 2 [dagens blad nivå 1; GG 4009, II G8, OO G9, PP 3109]
      g(R.helaDelar, [ kedja('3 1/3', br('10/3')), kedja('1 2/7', br('9/7')), kedja('2 3/4', br('11/4')), kedja('2 3/5', br('13/5')) ]),
      // 3 [II B8, B10; OO B12, B13]
      g(R.valjLika, [ val('11/4', ['2 3/4', '3 1/4', '2 1/4'], '2 3/4'), val('4 2/7', ['30/7', '6/7', '42/7'], '30/7') ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.delaBland, [ kedja('10/3', bl('3 1/3')), kedja('19/8', bl('2 3/8')), kedja('16/5', bl('3 1/5')), kedja('29/4', bl('7 1/4')) ]),
      g(R.helaDelar, [ kedja('1 3/7', br('10/7')), kedja('1 5/6', br('11/6')), kedja('7 2/3', br('23/3')), kedja('5 3/4', br('23/4')) ]),
      g(R.valjLika, [ val('13/6', ['2 1/6', '3 1/6', '2 1/3'], '2 1/6'), val('3 4/9', ['31/9', '7/9', '12/9'], '31/9') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [OO G13]
      g({ rubrik: 'Sju pizzor delas lika mellan tre personer. Hur mycket pizza får var och en? Svara i blandad form.' }.rubrik, [ kedja(null, bl('2 1/3')) ]),
      // 2 [II G11, OO G8]
      g({ rubrik: 'Ali har 9 halva äpplen. Hur många hela äpplen är det? Svara i blandad form.' }.rubrik, [ kedja(null, bl('4 1/2')) ]),
      // 3 [OO R36, II G8]
      g({ rubrik: 'Ett rep är 2 3/4 meter långt. Hur många fjärdedels meter är repet?' }.rubrik, [ kedja(null, de(11)) ]),
      // 4 [II D3, OO D3, QQ 7]
      g({ rubrik: 'Skriv nitton femtedelar i blandad form.' }.rubrik, [ kedja(null, bl('3 4/5')) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'Elva pizzor delas lika mellan fyra personer. Hur mycket pizza får var och en? Svara i blandad form.' }.rubrik, [ kedja(null, bl('2 3/4')) ]),
      g({ rubrik: 'Moa har 15 halva bullar. Hur många hela bullar är det? Svara i blandad form.' }.rubrik, [ kedja(null, bl('7 1/2')) ]),
      g({ rubrik: 'Ett tyg är 3 2/5 meter långt. Hur många femtedels meter är tyget?' }.rubrik, [ kedja(null, de(17)) ]),
      g({ rubrik: 'Skriv tjugonio sjättedelar i blandad form.' }.rubrik, [ kedja(null, bl('4 5/6')) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [dagens blad nivå 2; GG 4013, 4023]
      g(R.bland, [ kedja('31/5', bl('6 1/5')), kedja('48/7', bl('6 6/7')), kedja('34/3', bl('11 1/3')), kedja('62/9', bl('6 8/9')) ]),
      // 2 [dagens blad nivå 2; GG 4014, 4022]
      g(R.brakform, [ kedja('13 1/4', br('53/4')), kedja('16 2/5', br('82/5')), kedja('11 3/11', br('124/11')), kedja('19 1/3', br('58/3')) ]),
      // 3 [dagens blad nivå 2; PP 3121]
      g(R.enklaste, [ kedja('2 7/6', bl('3 1/6')), kedja('7 8/5', bl('8 3/5')), kedja('5 9/7', bl('6 2/7')) ]),
      // 4 [OO D10d]
      g(R.saknas, [ luc('2 __/7 = 19/7', 5), luc('__ 3/8 = 43/8', 5), luc('27/4 = __ 3/4', 6) ])
    ]); },
    '3B': function(){ return s('3B', [
      g(R.bland, [ kedja('51/8', bl('6 3/8')), kedja('57/5', bl('11 2/5')), kedja('92/17', bl('5 7/17')), kedja('97/15', bl('6 7/15')) ]),
      g(R.brakform, [ kedja('12 2/7', br('86/7')), kedja('14 3/8', br('115/8')), kedja('17 1/6', br('103/6')), kedja('15 4/9', br('139/9')) ]),
      g(R.enklaste, [ kedja('11 7/3', bl('13 1/3')), kedja('7 7/4', bl('8 3/4')), kedja('4 10/3', bl('7 1/3')) ]),
      g(R.saknas, [ luc('3 __/7 = 26/7', 5), luc('__ 5/9 = 32/9', 3), luc('37/6 = __ 1/6', 6) ])
    ]); }
  };
}

/* ═════════════ MOMENT 2 DECIMALTAL OCH BLANDAD FORM (# Moment 2) ═════════════ */
function bladen_decimal(){
  function s(id, gr){ return sheet('decimal', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [OO G74, PP 3222]
      g(R.helDecBl, [ kedja('1,5', bl('1 1/2')), kedja('2,25', bl('2 1/4')), kedja('3,4', bl('3 2/5')), kedja('4,75', bl('4 3/4')) ]),
      // 2 [OO G74, OO B62]
      g(R.helDec, [ kedja('1 3/10', de(1.3)), kedja('3 7/10', de(3.7)), kedja('5 1/2', de(5.5)), kedja('2 3/20', de(2.15)) ]),
      // 3 [PP 3113, PP 3222, OO G71]
      g(R.blDec, [ kedja('23/10', [bl('2 3/10'), de(2.3)]), kedja('21/5', [bl('4 1/5'), de(4.2)]) ]),
      // 4 [OO G74]
      g(R.valjLika, [ val('4,6', ['4 3/5', '4 1/6', '4 6/100'], '4 3/5'), val('4 1/4', ['4,25', '4,14', '4,4'], '4,25') ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.helDecBl, [ kedja('1,15', bl('1 3/20')), kedja('4,5', bl('4 1/2')), kedja('3,8', bl('3 4/5')), kedja('5,75', bl('5 3/4')) ]),
      g(R.helDec, [ kedja('1 3/4', de(1.75)), kedja('4 9/10', de(4.9)), kedja('2 1/2', de(2.5)), kedja('3 7/20', de(3.35)) ]),
      g(R.blDec, [ kedja('11/4', [bl('2 3/4'), de(2.75)]), kedja('13/10', [bl('1 3/10'), de(1.3)]) ]),
      g(R.valjLika, [ val('2,8', ['2 4/5', '2 1/8', '2 8/100'], '2 4/5'), val('3 3/4', ['3,75', '3,34', '3,3'], '3,75') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [OO B62]
      g({ rubrik: 'Ett recept behöver 1 1/2 dl mjölk. Skriv mängden i decimalform.' }.rubrik, [ kedja(null, de(1.5, E.dl)) ]),
      // 2 [OO G74, PP 3222]
      g({ rubrik: 'Leo springer 2,75 km. Skriv sträckan i blandad form.' }.rubrik, [ kedja(null, bl('2 3/4', E.km)) ]),
      // 3 [OO G74]
      g({ rubrik: 'En påse mjöl väger 3,2 kg. Skriv vikten i blandad form.' }.rubrik, [ kedja(null, bl('3 1/5', E.kg)) ]),
      // 4 [OO B62, PP 3113]
      g({ rubrik: 'En kanna rymmer 4 3/4 liter. Skriv mängden i decimalform.' }.rubrik, [ kedja(null, de(4.75, E.liter)) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'Ett recept behöver 2 1/2 dl grädde. Skriv mängden i decimalform.' }.rubrik, [ kedja(null, de(2.5, E.dl)) ]),
      g({ rubrik: 'Mia cyklar 6,25 km. Skriv sträckan i blandad form.' }.rubrik, [ kedja(null, bl('6 1/4', E.km)) ]),
      g({ rubrik: 'En säck potatis väger 5,6 kg. Skriv vikten i blandad form.' }.rubrik, [ kedja(null, bl('5 3/5', E.kg)) ]),
      g({ rubrik: 'En hink rymmer 7 1/4 liter. Skriv mängden i decimalform.' }.rubrik, [ kedja(null, de(7.25, E.liter)) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [dagens flik Bråk ↔ decimal, nivå 2; PP 3112]
      g(R.somDec, [ kedja('9/8', de(1.125)), kedja('11/8', de(1.375)), kedja('9/5', de(1.8)) ]),
      // 2 [dagens flik Bråk ↔ decimal, nivå 1–2; PP 3113]
      g(R.somDecAvr, [ kedja('1/3', ca(0.33)), kedja('2/3', ca(0.67)), kedja('10/3', ca(3.33)), kedja('11/3', ca(3.67)) ]),
      // 3 [OO U-Karta, PP 3222]
      g(R.helDecBl, [ kedja('2,125', bl('2 1/8')), kedja('3,375', bl('3 3/8')), kedja('1,05', bl('1 1/20')) ])
    ]); },
    '3B': function(){ return s('3B', [
      g(R.somDec, [ kedja('13/8', de(1.625)), kedja('15/8', de(1.875)), kedja('12/5', de(2.4)) ]),
      g(R.somDecAvr, [ kedja('1/6', ca(0.17)), kedja('5/6', ca(0.83)), kedja('16/3', ca(5.33)), kedja('14/3', ca(4.67)) ]),
      g(R.helDecBl, [ kedja('4,625', bl('4 5/8')), kedja('2,875', bl('2 7/8')), kedja('3,04', bl('3 1/25')) ])
    ]); }
  };
}

/* ═════════════ MOMENT 3 TID I BRÅKFORM (# Moment 3) ═════════════ */
function bladen_tid(){
  function s(id, gr){ return sheet('tid', id, gr); }
  function min(t, v){ return kedja(t, de(v, E.min)); }
  function tim(t, v){ return kedja(t, de(v, E.tim)); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [QQ 37, QQ 44, II G45]
      g(R.timDel, [ kedja('30 minuter', en('1/2')), kedja('15 minuter', en('1/4')), kedja('20 minuter', en('1/3')),
                    kedja('45 minuter', en('3/4')), kedja('10 minuter', en('1/6')) ]),
      // 2 [II G44, II G45, OO D5]
      g(R.timMin, [ min('2/3 timme', 40), min('1/5 timme', 12), min('5/6 timme', 50) ]),
      // 3 [QQ 44, OO B26]
      g(R.timDec, [ tim('18 minuter', 0.3), tim('1 timme 45 minuter', 1.75), tim('3 timmar 30 minuter', 3.5), tim('2 timmar 6 minuter', 2.1) ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.timDel, [ kedja('6 minuter', en('1/10')), kedja('40 minuter', en('2/3')), kedja('12 minuter', en('1/5')),
                    kedja('50 minuter', en('5/6')), kedja('5 minuter', en('1/12')) ]),
      g(R.timMin, [ min('3/4 timme', 45), min('3/10 timme', 18), min('7/12 timme', 35) ]),
      g(R.timDec, [ tim('9 minuter', 0.15), tim('2 timmar 30 minuter', 2.5), tim('24 minuter', 0.4), tim('1 timme 3 minuter', 1.05) ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [II G44, QQ 44]
      g({ rubrik: 'En film är 1 1/2 timme lång. Hur många minuter är filmen?' }.rubrik, [ kedja(null, de(90, E.min)) ]),
      // 2 [QQ 44, II G45]
      g({ rubrik: 'Sara tränar i 40 minuter. Hur stor del av en timme tränar hon? Svara i enklaste form.' }.rubrik, [ kedja(null, en('2/3')) ]),
      // 3 [OO B26, QQ 44]
      g({ rubrik: 'Ett tåg kör i 2,5 timmar. Hur många minuter är det?' }.rubrik, [ kedja(null, de(150, E.min)) ]),
      // 4 [QQ 37, QQ 45]
      g({ rubrik: 'En lektion är 3/4 timme. Hur många minuter är lektionen?' }.rubrik, [ kedja(null, de(45, E.min)) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'En konsert är 2 1/4 timme lång. Hur många minuter är konserten?' }.rubrik, [ kedja(null, de(135, E.min)) ]),
      g({ rubrik: 'Omar läser i 25 minuter. Hur stor del av en timme läser han? Svara i enklaste form.' }.rubrik, [ kedja(null, en('5/12')) ]),
      g({ rubrik: 'En buss kör i 1,5 timmar. Hur många minuter är det?' }.rubrik, [ kedja(null, de(90, E.min)) ]),
      g({ rubrik: 'En match är 2/3 timme. Hur många minuter är matchen?' }.rubrik, [ kedja(null, de(40, E.min)) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [QQ 43, OO B26, II G44]
      g({ rubrik: 'Ett dygn är 24 timmar. Hur många timmar är 1/3 av ett dygn?' }.rubrik, [ kedja(null, de(8, E.tim)) ]),
      // 2 [QQ 44, OO B26]
      g({ rubrik: 'En arbetsdag är 7 timmar och 48 minuter. Skriv tiden i timmar i decimalform.' }.rubrik, [ kedja(null, de(7.8, E.tim)) ]),
      // 3 [II G45, OO D5]
      g({ rubrik: 'Leo cyklar i 2 timmar och 20 minuter. Skriv tiden i timmar i blandad form.' }.rubrik, [ kedja(null, bl('2 1/3', E.tim)) ]),
      // 4 [QQ 45, II G46]
      g({ rubrik: 'Hur många minuter är 1,2 timmar?' }.rubrik, [ kedja(null, de(72, E.min)) ])
    ]); },
    '3B': function(){ return s('3B', [
      g({ rubrik: 'Ett dygn är 24 timmar. Hur många timmar är 3/8 av ett dygn?' }.rubrik, [ kedja(null, de(9, E.tim)) ]),
      g({ rubrik: 'En resa tar 3 timmar och 36 minuter. Skriv tiden i timmar i decimalform.' }.rubrik, [ kedja(null, de(3.6, E.tim)) ]),
      g({ rubrik: 'Mia springer i 1 timme och 40 minuter. Skriv tiden i timmar i blandad form.' }.rubrik, [ kedja(null, bl('1 2/3', E.tim)) ]),
      g({ rubrik: 'Hur många minuter är 2,3 timmar?' }.rubrik, [ kedja(null, de(138, E.min)) ])
    ]); }
  };
}

/* ═════════════ TESTEN: "<Momentet>, Test 1" ═════════════ */
function test(mid, grupper){ return medNod(mid, { titel: NAMN[mid] + ', ' + TESTNAMN.test, grupper: grupper }); }
var TEST = {
  'blandad1': function(){ return test('blandad', [
    // 1 [GG 4007, PP 3110]
    g(R.bland, [ kedja('22/5', bl('4 2/5')), kedja('25/6', bl('4 1/6')) ]),
    // 2 [GG 4009, PP 3109]
    g(R.brakform, [ kedja('2 5/6', br('17/6')), kedja('4 2/9', br('38/9')) ]),
    // 3 [II G11, OO G8]
    g({ rubrik: 'På bordet ligger 17 fjärdedels pizzor. Hur många hela pizzor är det? Svara i blandad form.' }.rubrik, [ kedja(null, bl('4 1/4')) ])
  ]); },
  'decblandad1': function(){ return test('decimal', [
    // 1 [OO G74]
    g(R.decBl, [ kedja('5,5', bl('5 1/2')), kedja('3,6', bl('3 3/5')) ]),
    // 2 [OO G74]
    g(R.iDec, [ kedja('3 1/4', de(3.25)), kedja('6 3/5', de(6.6)) ]),
    // 3 [PP 3113]
    g(R.blDec, [ kedja('15/4', [bl('3 3/4'), de(3.75)]) ])
  ]); },
  'tid1': function(){ return test('tid', [
    // 1 [QQ 44]
    g(R.delTim, [ kedja('35 minuter', en('7/12')) ]),
    // 2 [II G45]
    g(R.minuter, [ kedja('4/5 timme', de(48, E.min)) ]),
    // 3 [QQ 44]
    g(R.timDec, [ kedja('1 timme 30 minuter', de(1.5, E.tim)) ]),
    // 4 [II G44]
    g({ rubrik: 'En bok tar 3 1/2 timme att läsa. Hur många minuter är det?' }.rubrik, [ kedja(null, de(210, E.min)) ])
  ]); }
};
var TESTER = MID.map(function(mid){ return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] }; });

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv. ── */
function kollaLov(mid, namn, bl0){
  bl0.grupper.forEach(function(gr, i){
    if(gr.logg !== LOV[mid] || gr.loggStore !== 'k2') throw new Error('blad-k2-d2-moment: ' + NAMN[mid] + ' ' + namn + ' uppgift ' + (i + 1) + ' har fel löv');
  });
}
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){ kollaLov(mid, nyckel, B[nyckel]()); });
  var MO = { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'karna', nod: LOV[mid],
             nivaPrefix: 'k2d2', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
             blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) };
  // Märket ur taxonomin (Momentsida.horisont på lövet): alla tre löven har ak7 mål (dec-blandad sedan Joachim 2026-12-23).
  return {
    MOMENT: MO,
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    drill: DRILL[mid]
  };
}
Object.keys(TEST).forEach(function(id){ var t = TEST[id](), mid = MID.filter(function(m){ return TESTID[m] === id; })[0]; kollaLov(mid, id, t); });

/* ── SPÄRRENS GAMLA NYCKLAR → de nya momentens Blad 3, generöst, bara tillägg. Dagens flikar hade två nivåer
   (brak2_naddNiva2_<flik> = nivå 2 öppen). Blandad forms nivå 2 står nu i Blandad form och bråkform Blad 3; Bråk ↔
   decimals nivå 2 (de sju flyttade talen) i Decimaltal och blandad form Blad 3. Räkna med formers nyckel
   (brak2_naddNiva2_rakna) översätts i d5 (blad-k2-d5-moment.js). ── */
var OVERSATT = [ { gammal: 'brak2_naddNiva2_blandad', moment: 'blandad' }, { gammal: 'brak2_naddNiva2_btform', moment: 'decimal' } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    OVERSATT.forEach(function(o){
      if(ls.getItem(o.gammal) !== '1') return;
      var ny = 'k2d2_naddNiva3_' + ID[o.moment];
      if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
    });
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: index.html?visa=uppgift:<n>[:<grupp>] (dagens tre Öva-blad i ordning) → momentet och bladet
   där de flesta av bladets uppgifter står nu (innehållsfilen, "Flyttat"): 1 Bråk ↔ decimal → k1 d4:s moment Bråkform och
   decimalform, där de flesta av bladets uppgifter finns (Joachim 2026-12-23; sju tal flyttade till Decimaltal och
   blandad form Blad 3A), med ?ar= och ?retur= tillbaka till d2; 2 Blandad form (startnivån, nivå 1, står i Blad 1) →
   Blandad form och bråkform Blad 1; 3 Räkna med former → d5:s momentsida med ?visa=rakna (Subtraktion med bråk Blad 3, där de flesta av
   talen hamnade; Joachim 2026-12-23, "Bygg om Bråk d5 i k1-formatet"); rakna-former.html är borttagen.
   sida med "?" (k1 d4) får ?ar= och ?retur= med "&" efter sig (index.html). ── */
var GAMLA = { 1: { sida: '../../k1/d4-brak-decimal/index.html?moment=brakdec', retur: true }, 2: { moment: ID.blandad, blad: 1 },
              3: { sida: '../d5-addsub-brak/index.html?visa=rakna' } };
function gammalAdress(visa){
  var m = /^uppgift:(\d+)(?::\d+)?$/i.exec(String(visa || ''));
  var g0 = m && GAMLA[m[1]];
  if(!g0) return null;
  return g0.sida ? (g0.retur ? { sida: g0.sida, retur: true } : { sida: g0.sida }) : { moment: g0.moment, blad: g0.blad + 'A' };
}

W.BLAD_K2_BF_BLANDAD = moment('blandad', bladen_blandad());
W.BLAD_K2_BF_DECIMAL = moment('decimal', bladen_decimal());
W.BLAD_K2_BF_TID     = moment('tid', bladen_tid());
W.BLAD_K2_BF = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K2_BF_BLANDAD, W.BLAD_K2_BF_DECIMAL, W.BLAD_K2_BF_TID]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
