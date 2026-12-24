/* blad-k2-d4-moment.js — BRÅK D4 JÄMFÖRA BRÅK I K1-FORMATET (åk 7, kapitel 2 Bråk, delkapitel 4). Order Joachim 2026-12-23,
   "Bygg om Bråk d4 i k1-formatet", som d1–d3: fem moment, ett per löv, alla kärna i åk 7, och "<Momentet>, Test 1".
     Samma täljare eller nämnare  (moment-id jb-lika)      lövet brak-jmf-lika:begrepp     Blad 1–3
     Mot 1/2 och 1                (moment-id jb-riktmark)  lövet brak-jmf-riktmark:begrepp Blad 1–3
     Storleksordna                (moment-id jb-ordna)     lövet brak-jmf-ordna:resonera   Blad 1–3
     Summa mot 1                  (moment-id jb-summa)     lövet brak-jmf-summa:resonera   Blad 1–3
     Konstruera bråk              (moment-id jb-konstr)    lövet brak-jmf-konstr:resonera  Blad 1 och 3 (inget Blad 2, beslut)
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Inga nya löv. Ordna med närmevärde (brak-jmf-narmevarde) ingår
   inte: lövet och drillen står kvar orörda på nians väg. Tecken < = > (FORL_TECKEN, 7 par) har flyttat hit från d3, till
   Moment 1 Blad 1A uppgift 3 och Blad 3A uppgift 1; poolen är borta ur blad-k2-d3.js.
   INNEHÅLLET: doc/innehall/k2-d4-jamfora-brak-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-23),
   ordagrant: uppgifterna, facit och rutorna. Joachims 13 uppgifter (dagens blad-k2-d4.js) står där filen placerar dem,
   märkta "Joachims uppg n" i kommentaren; uppgift 2, 3 och 4 (dagens valruta med flera rätta) är sant eller falskt per
   bråk. Kommentaren säger varifrån uppgiften kommer (hakparentesen är förlagan). Ändra innehållsfilen först, sedan här.
   SVARSRADERNA (bladkärnan b, blad-karna-b.js; dagens d4-rader, inga nya radtyper):
     knappraden       valrutan med ett val, som i d1 ("Sant / Falskt", "större / mindre", "mer / mindre", två namn, två
                      bråk): frågan på bokstavens rad, knapparna under. Rättas och loggas som valrutan (EN enhet).
     tecknet i rutan  teckenrutan (typ 'tecken', < = >) mellan bråken, "5/9 ▢ 7/9", med bråken staplade (rad.matte).
     storleksordning  formkedjans staplade bråkrutor med "<" mellan (form 'exakt': bara bråket som det står godtas,
                      4/10 inte 2/5), "Svar: ▢ < ▢ < ▢ < ▢"; bråken som ska ordnas på bokstavens rad. Varje ruta ett svar,
                      som dagens ordningsplatser.
     valrutan         ett val bland tre bråk (Joachims uppg 11 och 12).
     konstruktionsraden  typ 'konstr' (dagens KONSTR, flyttad till bladkärnan): öppen, alla bråk som uppfyller villkoret
                      godkänns — täljaren eller nämnaren som står, bråket strikt mellan två gränser, tre förslag med
                      olika värden. Nya villkor ("1/2 < bråket < 2/3") är samma rad med andra gränser.
   RUTVALET: ingen ruta godtar ett svar där eleven inte har jämfört (knapparna, tecknet och ordningen har ett rätt svar;
   konstruktionsraden prövar villkoret).
   MASTERY: varje grupp loggar på momentets löv i kapitel 2:s store (loggStore 'k2' → MasteryK2).
   SPÄRREN: NivaRad per moment (k2d4_naddNiva<n>_jb-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på
   bladet före (Konstruera bråk: Blad 1, eftersom Blad 2 saknas; MOMENT.nastaNiva). DE GAMLA NYCKLARNA: dagens sida hade
   ingen spärr (ett blad, nivåraden med ett steg), så det finns inget att översätta.
   DEN GAMLA ADRESSEN (index.html?visa=uppgift:1[:<uppg>], dagens enda Öva-blad med Joachims 13 uppgifter) leder till
   Mot 1/2 och 1 Blad 1A, där flest av de 13 hamnade (uppg 2, 3, 4 och 7).
   EVIDENSEN: dagens blad loggade varje uppgift på dess löv (blad-k2-d4.js, NOD) i store 'k2' — samma löv som momenten
   nu (uppg 1, 11, 12 lika; 2, 3, 4, 7 riktmark; 5, 9 ordna; 10 summa; 6, 8, 13 konstr). Inget att flytta.
   METODTRÄNINGEN: lövets befintliga drill i k2-ramen (klickaStorstEngine, markeraRiktmarkEngine, storleksordnaEngine,
   summaMot1Engine, konstrueraEngine), oförändrad.
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── BYGGSTENAR ── */
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
// Knappraden (valrutan, ett val). fraga på bokstavens rad, alt knapparna.
function val(fraga, alt, ratt){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
var SM = [{ alt: 'större' }.alt, { alt: 'mindre' }.alt];
var MM = [{ alt: 'mer' }.alt, { alt: 'mindre' }.alt];
var ELLER = { text: 'eller' }.text;
function sf(fraga, ratt){ return val(fraga, SF, ratt); }
// "Vilket bråk är störst? 5/8 eller 7/8": knapparna är bråken.
function st(a, b, ratt){ return val(a + ' ' + ELLER + ' ' + b, [a, b], ratt); }
// Summan mot 1: "5/10 + 4/7" större / mindre.
function su(a, b, ratt){ return val(a + ' + ' + b, SM, ratt); }
// Tecknet i rutan: "5/9 ▢ 7/9".
var TECKEN = ['<', '=', '>'];
function tk(a, b, ratt){ return { typ: 'tecken', matte: true, text: a + ' ___ ' + b, alt: TECKEN, ratt: ratt }; }
// Storleksordningen: bråken på bokstavens rad (fraga, med talföljdens mellanrum), "Svar: ▢ < ▢ < ▢ < ▢" med bråken i
// ordning (räknade ur bråken, minst först; filens facit prövar ordningen).
var SVAR = { etikett: 'Svar:' }.etikett;
function varde(f){ var p = f.split('/'); return parseInt(p[0], 10) / parseInt(p[1], 10); }
function ordning(lista){ return lista.slice().sort(function(a, b){ return varde(a) - varde(b); }); }
function ord(lista, visa){
  var r = { typ: 'flerled', etikett: SVAR, led: ordning(lista).map(function(f, i){ var l = { form: 'exakt', svar: f }; if(i) l.tecken = '<'; return l; }) };
  if(visa) r.fraga = lista.join('\t');
  return r;
}
// Konstruktionsraden: villkoret och facits exempel (filens "T.ex."), antal rutor.
function ko(villkor, exempel, antal){ return { typ: 'konstr', villkor: villkor, exempel: exempel, antal: antal || 1 }; }

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  lika:     { titel: 'Samma täljare eller nämnare' }.titel,
  riktmark: { titel: 'Mot 1/2 och 1' }.titel,
  ordna:    { titel: 'Storleksordna' }.titel,
  summa:    { titel: 'Summa mot 1' }.titel,
  konstr:   { titel: 'Konstruera bråk' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  // Moment 1
  namnare:   { rubrik: 'Samma nämnare: störst täljare är störst. Vilket bråk är störst?' }.rubrik,
  taljare:   { rubrik: 'Samma täljare: minst nämnare är störst. Vilket bråk är störst?' }.rubrik,
  tecken:    { rubrik: 'Vilket tecken ska stå mellan bråken? <, = eller >' }.rubrik,
  teckenLika:{ rubrik: 'Gör nämnarna lika. Vilket tecken ska stå mellan bråken? <, = eller >' }.rubrik,
  storst:    { rubrik: 'Vilket bråk är störst?' }.rubrik,
  // Moment 2
  over1:     { rubrik: 'Jämför täljaren med nämnaren. Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk.' }.rubrik,
  mot1:      { rubrik: 'Jämför med 1. Vilket tecken ska stå i rutan, < > eller =?' }.rubrik,
  underH:    { rubrik: 'Jämför med en halv. Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk.' }.rubrik,
  mellan:    { rubrik: 'Jämför med en halv och med 1. Vilka av bråken är större än 1/2 men mindre än 1? Välj sant eller falskt för varje bråk.' }.rubrik,
  motH:      { rubrik: 'Jämför med en halv. Vilket tecken ska stå i rutan, < > eller =?' }.rubrik,
  tOver1:    { rubrik: 'Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk.' }.rubrik,
  tUnderH:   { rubrik: 'Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk.' }.rubrik,
  tMot1:     { rubrik: 'Vilket tecken ska stå i rutan, < > eller =?' }.rubrik,
  // Moment 3
  oTaljare:  { rubrik: 'Samma täljare: minst nämnare är störst. Skriv bråken i storleksordning, börja med det minsta.' }.rubrik,
  oNamnare:  { rubrik: 'Samma nämnare: störst täljare är störst. Skriv bråken i storleksordning, börja med det minsta.' }.rubrik,
  oRikt:     { rubrik: 'Jämför med 1/2 och 1. Skriv bråken i storleksordning, börja med det minsta.' }.rubrik,
  oLika:     { rubrik: 'Gör nämnarna lika. Skriv bråken i storleksordning, börja med det minsta.' }.rubrik,
  oTest:     { rubrik: 'Skriv bråken i storleksordning, börja med det minsta.' }.rubrik,
  // Moment 4
  sHalv:     { rubrik: 'Jämför varje bråk med en halv. Avgör om summan är större än eller mindre än 1.' }.rubrik,
  sLika:     { rubrik: 'Ett bråk är under en halv och det andra över. Gör nämnarna lika. Avgör om summan är större än eller mindre än 1.' }.rubrik,
  sTest:     { rubrik: 'Avgör om summan är större än eller mindre än 1.' }.rubrik,
  // Moment 5
  kT8:       { rubrik: 'Skriv ett bråk som är större än 1/2, men mindre än 1. Täljaren ska vara en 8:a' }.rubrik,
  kN8:       { rubrik: 'Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 8:a' }.rubrik,
  kT5:       { rubrik: 'Skriv ett bråk som är större än 1/2, men mindre än 1. Täljaren ska vara en 5:a' }.rubrik,
  kN10:      { rubrik: 'Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 10:a' }.rubrik,
  kN6:       { rubrik: 'Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 6:a' }.rubrik,
  kSum23:    { rubrik: 'Vilket bråk kan stå i rutan så att summan blir mindre än 1? Ge tre förslag. 2/3 + ☐ < 1' }.rubrik,
  kSum34:    { rubrik: 'Vilket bråk kan stå i rutan så att summan blir mindre än 1? Ge tre förslag. 3/4 + ☐ < 1' }.rubrik,
  kM1223:    { rubrik: 'Skriv ett bråk som ligger mellan 1/2 och 2/3.' }.rubrik,
  kM2512:    { rubrik: 'Skriv ett bråk som ligger mellan 2/5 och 1/2.' }.rubrik,
  kM1412:    { rubrik: 'Skriv ett bråk som ligger mellan 1/4 och 1/2.' }.rubrik
};
// "Bråket ☐/9 ska ligga mellan 1/2 och 1. …" (Moment 2 Blad 3) och raderna "☐ = 4".
function rutan(n){ return { rubrik: 'Bråket ☐/' + n + ' ska ligga mellan 1/2 och 1. Kan talet i rutan vara … ? Välj sant eller falskt.' }.rubrik; }
function ar(t){ return { fraga: '☐ = ' + t }.fraga; }
// Villkoren (konstruktionsraden): 1/2 < bråket < 1 med given täljare eller nämnare, och mellan två bråk.
function halvTillEn(o){ var v = { min: '1/2', max: '1' }; Object.keys(o || {}).forEach(function(k){ v[k] = o[k]; }); return v; }

var MID = ['lika', 'riktmark', 'ordna', 'summa', 'konstr'];
var LOV = { lika: 'brak-jmf-lika:begrepp', riktmark: 'brak-jmf-riktmark:begrepp', ordna: 'brak-jmf-ordna:resonera',
            summa: 'brak-jmf-summa:resonera', konstr: 'brak-jmf-konstr:resonera' };
var ID = { lika: 'jb-lika', riktmark: 'jb-riktmark', ordna: 'jb-ordna', summa: 'jb-summa', konstr: 'jb-konstr' };
var TESTID = { lika: 'lika1', riktmark: 'riktmark1', ordna: 'ordna1', summa: 'summa1', konstr: 'konstr1' };
var DRILL = {
  lika:     { sida: 'ak7-k2-ram.html', ko: 'brak-jmf-lika', formaga: 'begrepp' },
  riktmark: { sida: 'ak7-k2-ram.html', ko: 'brak-jmf-riktmark', formaga: 'begrepp' },
  ordna:    { sida: 'ak7-k2-ram.html', ko: 'brak-jmf-ordna', formaga: 'resonera' },
  summa:    { sida: 'ak7-k2-ram.html', ko: 'brak-jmf-summa', formaga: 'resonera' },
  konstr:   { sida: 'ak7-k2-ram.html', ko: 'brak-jmf-konstr', formaga: 'resonera' }
};
var BLADNR = { lika: [1, 2, 3], riktmark: [1, 2, 3], ordna: [1, 2, 3], summa: [1, 2, 3], konstr: [1, 3] };
function dok(mid, blad){
  return { del: 'Del 4 Jämföra bråk', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'kärna', kalla: 'doc/innehall/k2-d4-jamfora-brak-k1.md' };
}
// Bladets alla grupper loggar på momentets löv, i kapitel 2:s store.
function medNod(mid, b){ b.grupper.forEach(function(gr){ gr.logg = LOV[mid]; gr.loggStore = 'k2'; }); return b; }
function sheet(mid, id, grupper){ return medNod(mid, { titel: NAMN[mid], dokument: dok(mid, id), grupper: grupper }); }
function test(mid, grupper){ return medNod(mid, { titel: NAMN[mid] + ', ' + TESTNAMN.test, grupper: grupper }); }

/* ═════════════ MOMENT 1 SAMMA TÄLJARE ELLER NÄMNARE (# Moment 1) ═════════════ */
function bladen_lika(){
  function s(id, gr){ return sheet('lika', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [Joachims uppg 1a; II G13, OO G31, QQ 9]
      g(R.namnare, [ st('5/8', '7/8', '7/8'), st('4/11', '9/11', '9/11'), st('7/12', '5/12', '7/12') ]),
      // 2 [Joachims uppg 1b; II G14, OO G32, QQ 10]
      g(R.taljare, [ st('3/4', '3/5', '3/4'), st('2/9', '2/7', '2/7'), st('5/6', '5/8', '5/6') ]),
      // 3 [d3 Förlänga nivå 1 (FORL_TECKEN); GG 4038, PP 3210]
      g(R.tecken, [ tk('5/9', '7/9', '<'), tk('3/4', '3/8', '>'), tk('4/9', '8/18', '='), tk('3/5', '6/10', '=') ])
    ]); },
    '1B': function(){ return s('1B', [
      // 1 [II G13, OO G31, QQ 9]
      g(R.namnare, [ st('3/10', '7/10', '7/10'), st('6/13', '4/13', '6/13'), st('2/5', '4/5', '4/5') ]),
      // 2 [II G14, OO G32, QQ 10]
      g(R.taljare, [ st('4/7', '4/9', '4/7'), st('1/8', '1/6', '1/6'), st('7/10', '7/12', '7/10') ]),
      // 3 [GG 4038, PP 3210]
      g(R.tecken, [ tk('8/11', '6/11', '>'), tk('2/7', '2/3', '<'), tk('5/6', '10/12', '='), tk('4/7', '12/21', '=') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [GG 4020, OO G36]
      g({ rubrik: 'Leo äter 3/8 av en pizza. Moa äter 5/8 av en likadan pizza. Vem äter mest?' }.rubrik, [ val(null, ['Leo', 'Moa'], 'Moa') ]),
      // 2 [QQ 10, II G14]
      g({ rubrik: 'Två lika långa band klipps. Elsa får 2/5 av sitt band och Omar får 2/7 av sitt. Vem får den längsta biten?' }.rubrik, [ val(null, ['Elsa', 'Omar'], 'Elsa') ]),
      // 3 [GG 4043, OO G42]
      g({ rubrik: 'Ida har målat 3/4 av ett plank. Noah har målat 5/8 av ett lika långt plank. Vem har målat minst?' }.rubrik, [ val(null, ['Ida', 'Noah'], 'Noah') ])
    ]); },
    '2B': function(){ return s('2B', [
      // 1 [GG 4020, OO G36]
      g({ rubrik: 'Sara dricker 4/10 av en flaska saft. Ali dricker 7/10 av en likadan flaska. Vem dricker mest?' }.rubrik, [ val(null, ['Sara', 'Ali'], 'Ali') ]),
      // 2 [QQ 10, II G14]
      g({ rubrik: 'Två lika stora tårtor delas. Mia får 3/7 av den ena tårtan och Nils får 3/10 av den andra. Vem får den största biten?' }.rubrik, [ val(null, ['Mia', 'Nils'], 'Mia') ]),
      // 3 [GG 4043, OO G42]
      g({ rubrik: 'Alva har sprungit 2/3 av en bana. Isak har sprungit 7/9 av en lika lång bana. Vem har sprungit minst?' }.rubrik, [ val(null, ['Alva', 'Isak'], 'Alva') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [d3 Förlänga nivå 1 (FORL_TECKEN); GG 4043, 4044, OO G51]
      g(R.teckenLika, [ tk('5/6', '7/8', '<'), tk('3/5', '7/10', '<'), tk('7/10', '2/3', '>') ]),
      // 2 [Joachims uppg 11; QQ 12]
      g(R.storst, [ val(null, ['3/4', '4/5', '5/6'], '5/6') ]),
      // 3 [Joachims uppg 12; QQ 12]
      g(R.storst, [ val(null, ['4/3', '5/4', '6/5'], '4/3') ])
    ]); },
    '3B': function(){ return s('3B', [
      // 1 [GG 4043, 4044, OO G51]
      g(R.teckenLika, [ tk('4/9', '1/3', '>'), tk('5/8', '7/12', '>'), tk('9/12', '6/8', '=') ]),
      // 2 [QQ 12]
      g(R.storst, [ val(null, ['6/7', '7/8', '8/9'], '8/9') ]),
      // 3 [QQ 12]
      g(R.storst, [ val(null, ['7/6', '8/7', '9/8'], '7/6') ])
    ]); }
  };
}

/* ═════════════ MOMENT 2 MOT 1/2 OCH 1 (# Moment 2) ═════════════ */
function bladen_riktmark(){
  function s(id, gr){ return sheet('riktmark', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [Joachims uppg 2; GG 4001, QQ 8]
      g(R.over1, [ sf('6/7', 'Falskt'), sf('7/6', 'Sant'), sf('23/17', 'Sant'), sf('19/20', 'Falskt'), sf('17/17', 'Falskt') ]),
      // 2 [Joachims uppg 7; GG 4038, QQ 8]
      g(R.mot1, [ tk('5/6', '1', '<'), tk('7/7', '1', '='), tk('1', '7/8', '>'), tk('1', '9/8', '<') ]),
      // 3 [Joachims uppg 3; II G16, OO G34, QQ 13]
      g(R.underH, [ sf('4/9', 'Sant'), sf('7/13', 'Falskt'), sf('8/15', 'Falskt'), sf('6/13', 'Sant'), sf('11/19', 'Falskt') ]),
      // 4 [Joachims uppg 4; II G16, OO G34, QQ 13]
      g(R.mellan, [ sf('13/12', 'Falskt'), sf('5/11', 'Falskt'), sf('7/15', 'Falskt'), sf('10/19', 'Sant'), sf('7/6', 'Falskt') ])
    ]); },
    '1B': function(){ return s('1B', [
      // 1 [GG 4001, QQ 8]
      g(R.over1, [ sf('9/8', 'Sant'), sf('8/9', 'Falskt'), sf('15/15', 'Falskt'), sf('21/19', 'Sant'), sf('12/13', 'Falskt') ]),
      // 2 [GG 4038, QQ 8]
      g(R.mot1, [ tk('4/5', '1', '<'), tk('9/9', '1', '='), tk('1', '6/5', '<'), tk('1', '11/12', '>') ]),
      // 3 [II G16, OO G34, QQ 13]
      g(R.underH, [ sf('5/11', 'Sant'), sf('6/11', 'Falskt'), sf('7/16', 'Sant'), sf('9/17', 'Falskt'), sf('12/25', 'Sant') ]),
      // 4 [II G16, OO G34, QQ 13]
      g(R.mellan, [ sf('11/10', 'Falskt'), sf('6/13', 'Falskt'), sf('7/12', 'Sant'), sf('9/20', 'Falskt'), sf('8/7', 'Falskt') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [QQ 8, PP 3223]
      g({ rubrik: 'Ella har läst 7/12 av en bok. Har hon läst mer eller mindre än halva boken?' }.rubrik, [ val(null, MM, 'mer') ]),
      // 2 [QQ 8, GG 4001]
      g({ rubrik: 'En kanna rymmer 1 liter. Omar häller i 9/8 liter vatten. Är det mer eller mindre än kannan rymmer?' }.rubrik, [ val(null, MM, 'mer') ]),
      // 3 [QQ 13, II G16]
      g({ rubrik: 'Klassen har spelat 5/11 av matchen. Är det mer eller mindre än halva matchen?' }.rubrik, [ val(null, MM, 'mindre') ])
    ]); },
    '2B': function(){ return s('2B', [
      // 1 [QQ 8, PP 3223]
      g({ rubrik: 'Nora har cyklat 6/13 av vägen. Har hon cyklat mer eller mindre än halva vägen?' }.rubrik, [ val(null, MM, 'mindre') ]),
      // 2 [QQ 8, GG 4001]
      g({ rubrik: 'En flaska rymmer 1 liter. Adam fyller den med 11/12 liter saft. Är det mer eller mindre än flaskan rymmer?' }.rubrik, [ val(null, MM, 'mindre') ]),
      // 3 [QQ 13, II G16]
      g({ rubrik: 'Lina har gått 8/15 av en promenad. Har hon gått mer eller mindre än halva promenaden?' }.rubrik, [ val(null, MM, 'mer') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [GG 4002, 4003]
      g(rutan(9), [ sf(ar(4), 'Falskt'), sf(ar(5), 'Sant'), sf(ar(8), 'Sant'), sf(ar(9), 'Falskt'), sf(ar(10), 'Falskt') ]),
      // 2 [PP 3223, QQ 14]
      g(R.motH, [ tk('5/10', '1/2', '='), tk('7/15', '1/2', '<'), tk('1/2', '9/16', '<') ])
    ]); },
    '3B': function(){ return s('3B', [
      // 1 [GG 4002, 4003]
      g(rutan(11), [ sf(ar(5), 'Falskt'), sf(ar(6), 'Sant'), sf(ar(10), 'Sant'), sf(ar(11), 'Falskt'), sf(ar(12), 'Falskt') ]),
      // 2 [PP 3223, QQ 14]
      g(R.motH, [ tk('6/12', '1/2', '='), tk('8/17', '1/2', '<'), tk('1/2', '10/19', '<') ])
    ]); }
  };
}

/* ═════════════ MOMENT 3 STORLEKSORDNA (# Moment 3) ═════════════ */
function bladen_ordna(){
  function s(id, gr){ return sheet('ordna', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [Joachims uppg 5; II G15, OO G33, QQ 11]
      g(R.oTaljare, [ ord(['1/5', '1/7', '1/3', '1/9'], true), ord(['3/7', '3/5', '3/8', '3/4'], true) ]),
      // 2 [PP 3205, QQ 11]
      g(R.oNamnare, [ ord(['5/9', '2/9', '8/9', '4/9'], true) ])
    ]); },
    '1B': function(){ return s('1B', [
      // 1 [II G15, OO G33, QQ 11]
      g(R.oTaljare, [ ord(['1/4', '1/10', '1/2', '1/6'], true), ord(['2/5', '2/9', '2/3', '2/7'], true) ]),
      // 2 [PP 3205, QQ 11]
      g(R.oNamnare, [ ord(['7/12', '1/12', '11/12', '5/12'], true) ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [II G17, QQ 11]
      g({ rubrik: 'Fyra elever läser samma bok. Ali har läst 3/10, Bea 3/4, Cem 3/8 och Dan 3/5 av boken. Skriv andelarna i storleksordning, börja med den minsta.' }.rubrik,
        [ ord(['3/10', '3/4', '3/8', '3/5']) ]),
      // 2 [OO G35, PP 3211]
      g({ rubrik: 'Fyra lika stora flaskor är fyllda med 5/8, 1/8, 7/8 och 3/8 av en liter. Skriv mängderna i storleksordning, börja med den minsta.' }.rubrik,
        [ ord(['5/8', '1/8', '7/8', '3/8']) ])
    ]); },
    '2B': function(){ return s('2B', [
      // 1 [II G17, QQ 11]
      g({ rubrik: 'Fyra elever cyklar samma väg. Eva har cyklat 2/9, Filip 2/3, Gul 2/5 och Hugo 2/7 av vägen. Skriv andelarna i storleksordning, börja med den minsta.' }.rubrik,
        [ ord(['2/9', '2/3', '2/5', '2/7']) ]),
      // 2 [OO G35, PP 3211]
      g({ rubrik: 'Fyra lika stora kannor är fyllda med 4/10, 9/10, 1/10 och 7/10 av en liter. Skriv mängderna i storleksordning, börja med den minsta.' }.rubrik,
        [ ord(['4/10', '9/10', '1/10', '7/10']) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [Joachims uppg 9; QQ 14, PP 3215]
      g(R.oRikt, [ ord(['1/3', '5/4', '3/4', '1/5'], true), ord(['4/7', '9/8', '1/6', '2/5'], true) ]),
      // 2 [GG 4053, RR B2:16]
      g(R.oLika, [ ord(['3/4', '5/8', '1/2'], true) ])
    ]); },
    '3B': function(){ return s('3B', [
      // 1 [QQ 14, PP 3215]
      g(R.oRikt, [ ord(['2/9', '7/5', '5/8', '3/7'], true), ord(['1/4', '6/5', '5/9', '1/8'], true) ]),
      // 2 [GG 4053, RR B2:16]
      g(R.oLika, [ ord(['2/3', '5/6', '7/12'], true) ])
    ]); }
  };
}

/* ═════════════ MOMENT 4 SUMMA MOT 1 (# Moment 4) ═════════════ */
function bladen_summa(){
  function s(id, gr){ return sheet('summa', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [Joachims uppg 10; II SF, QQ SF]
      g(R.sHalv, [ su('5/10', '4/7', 'större'), su('2/5', '1/3', 'mindre'), su('9/20', '2/5', 'mindre'), su('5/9', '2/3', 'större') ])
    ]); },
    '1B': function(){ return s('1B', [
      // 1 [II SF, QQ SF]
      g(R.sHalv, [ su('3/7', '2/5', 'mindre'), su('4/8', '5/9', 'större'), su('1/3', '1/4', 'mindre'), su('6/11', '7/12', 'större') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [GG 4067, OO UB-B]
      g({ rubrik: 'Lisa har 3/5 liter saft i en flaska och 2/3 liter i en annan. Hon häller allt i en kanna. Blir det mer eller mindre än 1 liter?' }.rubrik, [ val(null, MM, 'mer') ]),
      // 2 [GG 4067, OO D16]
      g({ rubrik: 'Ett plank målas. Leo målar 1/3 och Ida målar 2/5 av planket. Har de målat mer eller mindre än hela planket?' }.rubrik, [ val(null, MM, 'mindre') ])
    ]); },
    '2B': function(){ return s('2B', [
      // 1 [GG 4067, OO UB-B]
      g({ rubrik: 'Omar har 4/9 liter mjölk i ett paket och 3/7 liter i ett annat. Han häller allt i en kanna. Blir det mer eller mindre än 1 liter?' }.rubrik, [ val(null, MM, 'mindre') ]),
      // 2 [GG 4067, OO D16]
      g({ rubrik: 'Ella springer 5/8 km på förmiddagen och 4/7 km på eftermiddagen. Har hon sprungit mer eller mindre än 1 km?' }.rubrik, [ val(null, MM, 'mer') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [II SF12, OO R22]
      g(R.sLika, [ su('5/12', '4/7', 'mindre'), su('3/7', '5/8', 'större'), su('2/5', '4/7', 'mindre') ])
    ]); },
    '3B': function(){ return s('3B', [
      // 1 [II SF12, OO R22]
      g(R.sLika, [ su('4/9', '3/5', 'större'), su('5/11', '4/7', 'större'), su('3/8', '3/5', 'mindre') ])
    ]); }
  };
}

/* ═════════════ MOMENT 5 KONSTRUERA BRÅK (# Moment 5; inget Blad 2, beslut) ═════════════ */
function bladen_konstr(){
  function s(id, gr){ return sheet('konstr', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [Joachims uppg 6; PP 3131, RR B2:15]
      g(R.kT8, [ ko(halvTillEn({ taljare: 8 }), { exempel: '8/9, 8/13, 8/15' }.exempel) ]),
      // 2 [Joachims uppg 8; PP 3131, RR B2:15]
      g(R.kN8, [ ko(halvTillEn({ namnare: 8 }), { exempel: '5/8, 6/8, 7/8' }.exempel) ])
    ]); },
    '1B': function(){ return s('1B', [
      // 1 [PP 3131, RR B2:15]
      g(R.kT5, [ ko(halvTillEn({ taljare: 5 }), { exempel: '5/6, 5/7, 5/9' }.exempel) ]),
      // 2 [PP 3131, RR B2:15]
      g(R.kN10, [ ko(halvTillEn({ namnare: 10 }), { exempel: '6/10, 7/10, 9/10' }.exempel) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [Joachims uppg 13; GG 4077, OO R24]: tre olika värden, vart och ett < 1/3
      g(R.kSum23, [ ko({ min: '0', max: '1/3', distinkt: true }, { exempel: '1/4, 1/5, 2/7' }.exempel, 3) ]),
      // 2 [PP 3226, RR B2:23]
      g(R.kM1223, [ ko({ min: '1/2', max: '2/3' }, { exempel: '3/5, 4/7, 7/12' }.exempel) ])
    ]); },
    '3B': function(){ return s('3B', [
      // 1 [GG 4077, OO R24]: tre olika värden, vart och ett < 1/4
      g(R.kSum34, [ ko({ min: '0', max: '1/4', distinkt: true }, { exempel: '1/5, 1/6, 2/9' }.exempel, 3) ]),
      // 2 [PP 3226, RR B2:23]
      g(R.kM2512, [ ko({ min: '2/5', max: '1/2' }, { exempel: '3/7, 4/9, 9/20' }.exempel) ])
    ]); }
  };
}

/* ═════════════ TEST 1 per moment ═════════════ */
var TEST = {
  'lika1': function(){ return test('lika', [
    // 1 [II G13, G14]
    g(R.storst, [ st('4/9', '7/9', '7/9'), st('6/7', '6/11', '6/7') ]),
    // 2 [GG 4038]
    g(R.tecken, [ tk('2/3', '8/12', '='), tk('3/4', '5/8', '>') ])
  ]); },
  'riktmark1': function(){ return test('riktmark', [
    // 1 [GG 4001]
    g(R.tOver1, [ sf('8/7', 'Sant'), sf('7/8', 'Falskt') ]),
    // 2 [QQ 13]
    g(R.tUnderH, [ sf('5/12', 'Sant'), sf('7/12', 'Falskt') ]),
    // 3 [QQ 8]
    g(R.tMot1, [ tk('1', '13/12', '<') ])
  ]); },
  'ordna1': function(){ return test('ordna', [
    // 1 [II G15, QQ 14]
    g(R.oTest, [ ord(['1/6', '1/2', '1/8', '1/3'], true), ord(['4/5', '1/4', '7/6', '2/3'], true) ])
  ]); },
  'summa1': function(){ return test('summa', [
    // 1 [II SF]
    g(R.sTest, [ su('3/8', '2/5', 'mindre'), su('4/7', '5/9', 'större') ])
  ]); },
  'konstr1': function(){ return test('konstr', [
    // 1 [PP 3131]
    g(R.kN6, [ ko(halvTillEn({ namnare: 6 }), { exempel: '4/6, 5/6' }.exempel) ]),
    // 2 [PP 3226]
    g(R.kM1412, [ ko({ min: '1/4', max: '1/2' }, { exempel: '1/3, 2/5, 3/8' }.exempel) ])
  ]); }
};
var TESTER = MID.map(function(mid){ return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] }; });

/* ── KONTROLL NÄR FILEN LADDAS: varje grupp på momentets löv, varje knapprad med sitt rätta alternativ, tecknet och
   summan räknade ur bråken (exakt), storleksordningen med olika värden, och konstruktionsradens exempel inom villkoret
   (olika värden när villkoret säger det). ── */
function brak(s){ var p = String(s).split('/'); return [parseInt(p[0], 10), p.length > 1 ? parseInt(p[1], 10) : 1]; }
function jmf(a, b){ var x = brak(a), y = brak(b), d = x[0] * y[1] - y[0] * x[1]; return d < 0 ? '<' : d > 0 ? '>' : '='; }
function inom(v, f){
  var x = brak(f), lo = v.min != null ? brak(v.min) : null, hi = v.max != null ? brak(v.max) : null;
  return x[0] >= 1 && x[1] >= 1 && (v.taljare == null || x[0] === v.taljare) && (v.namnare == null || x[1] === v.namnare)
    && (!lo || x[0] * lo[1] > lo[0] * x[1]) && (!hi || x[0] * hi[1] < hi[0] * x[1]);
}
function kolla(mid, namn, bl0){
  function fel(i, s){ throw new Error('blad-k2-d4-moment: ' + NAMN[mid] + ' ' + namn + ' uppgift ' + (i + 1) + ' ' + s); }
  bl0.grupper.forEach(function(gr, i){
    if(gr.logg !== LOV[mid] || gr.loggStore !== 'k2') fel(i, 'har fel löv');
    gr.rader.forEach(function(r){
      if(r.typ === 'valruta' && r.alt.indexOf(r.ratt[0]) < 0) fel(i, 'saknar det rätta alternativet');
      if(r.typ === 'valruta' && r.alt === SM){ var sm = r.fraga.split(' + '), x = brak(sm[0]), y = brak(sm[1]), sum = x[0] * y[1] + y[0] * x[1], nn = x[1] * y[1];
        if(sum === nn || (sum > nn ? 'större' : 'mindre') !== r.ratt[0]) fel(i, 'summan ' + r.fraga + ' är fel'); }
      if(r.typ === 'tecken'){ var tt = r.text.split(' ___ '); if(jmf(tt[0], tt[1]) !== r.ratt) fel(i, 'tecknet ' + r.text + ' är fel'); }
      if(r.typ === 'flerled') r.led.forEach(function(l, j){ if(l.form !== 'exakt') fel(i, 'har en annan ruta än exakt'); if(j && jmf(r.led[j - 1].svar, l.svar) !== '<') fel(i, 'ordningen är fel'); });
      if(r.typ === 'konstr'){
        var ex = r.exempel.split(/\s*,\s*/), sett = {};
        if(ex.length < r.antal) fel(i, 'har för få exempel');
        ex.forEach(function(f){ if(!inom(r.villkor, f)) fel(i, 'exemplet ' + f + ' uppfyller inte villkoret');
          var b = brak(f), v = b[0] / b[1]; if(r.villkor.distinkt && sett[v]) fel(i, 'exemplen har samma värde'); sett[v] = 1; });
      }
    });
  });
}
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){ kolla(mid, nyckel, B[nyckel]()); });
  var nr = BLADNR[mid];
  /* Märket ur taxonomin (Momentsida.horisontLov på lövet): alla fem löven har ak7 mål. */
  var MO = { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'karna', nod: LOV[mid],
             nivaPrefix: 'k2d4', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
             blad: nr.map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }),
             /* Spärren: bladet efter detta (Konstruera bråk: Blad 1 → Blad 3), eller null. */
             nastaNiva: function(n){ var i = nr.indexOf(n); return i >= 0 && i < nr.length - 1 ? nr[i + 1] : null; } };
  return {
    MOMENT: MO,
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    drill: DRILL[mid]
  };
}
Object.keys(TEST).forEach(function(id){ var mid = MID.filter(function(m){ return TESTID[m] === id; })[0]; kolla(mid, id, TEST[id]()); });

/* ── DEN GAMLA ADRESSEN: index.html?visa=uppgift:1[:<uppg>] (dagens enda Öva-blad, Joachims 13 uppgifter) → Mot 1/2 och 1
   Blad 1A, där flest av de 13 står nu (innehållsfilen, "Flyttat": uppg 2, 3, 4 och 7; Samma täljare eller nämnare och
   Konstruera bråk tre var, Storleksordna två, Summa mot 1 en). Andra adresser: null (sidan visas som vanligt). ── */
var GAMLA = { 1: { moment: ID.riktmark, blad: 1 } };
function gammalAdress(visa){
  var m = /^uppgift:(\d+)(?::\d+)?$/i.exec(String(visa || ''));
  var g0 = m && GAMLA[m[1]];
  return g0 ? { moment: g0.moment, blad: g0.blad + 'A' } : null;
}

W.BLAD_K2_JB_LIKA     = moment('lika', bladen_lika());
W.BLAD_K2_JB_RIKTMARK = moment('riktmark', bladen_riktmark());
W.BLAD_K2_JB_ORDNA    = moment('ordna', bladen_ordna());
W.BLAD_K2_JB_SUMMA    = moment('summa', bladen_summa());
W.BLAD_K2_JB_KONSTR   = moment('konstr', bladen_konstr());
W.BLAD_K2_JB = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K2_JB_LIKA, W.BLAD_K2_JB_RIKTMARK, W.BLAD_K2_JB_ORDNA, W.BLAD_K2_JB_SUMMA, W.BLAD_K2_JB_KONSTR]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress
};
})();
