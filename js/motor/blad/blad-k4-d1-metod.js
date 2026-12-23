/* blad-k4-d1-metod.js — METODTRÄNINGEN I PROCENT (åk 7, kapitel 4 Del 1): grenen "Procent och byta form" (moment 1)
   Drillsidan laddar filen i kod, med ?v= ur registret js/versionsmarken.js (KONVENTIONER §2, VERSIONSMÄRKTA LÄNKAR).
   med löven B1–B7 (Joachim 2026-11-26), grenen "Andelen" (moment 2) med löven A1–A7 och grenen "Delen" (moment 3)
   med löven D1–D7 och grenen "Det hela" (moment 4) med löven H1–H7 (2026-11-27, se GRENEN "ANDELEN", GRENEN "DELEN"
   och GRENEN "DET HELA" nedan).
   Källa: doc/innehall/k4-d1-procent-metodtraning.md — Joachims klartext (facit kontrollräknat), ordagrant: talreglerna
   överst i varje löv och 10 uppgifter som mallar. Hakparenteser finns inte i filen.
   Bladen ritas med bladkärnan och bladens byggstenar (blad-k4-d1-procent.js, TYPER: formkedjan, figurerna, svaret med
   enheten efter rutan) — samma komponenter och samma rättning som Blad 1–5. En uppgift per blad i drillen (som k3).
   Rubrikerna är bladens godkända rubriker för samma uppgiftstyp.
   B1 och B7 har bara författade uppgifter. B2–B6 får NYA TAL EFTER BANKEN: den delade mekanismen (NyaTal.medTalregel i
   js/motor/ovamer/nya-tal.js) väljer MALLEN FÖRST, med lika stor chans, och lövets TALREGEL nedan drar talen. Mallen
   bestämmer formen och nämnarens slag (B2: nämnaren, B3: enklaste formens nämnare, B4: nämnaren, B5: nivån, B6: enklaste
   formens nämnare); talen dras inom lövets talregler.
   FASTA MALLAR (Joachim 2026-11-26): 1/2, 1/3 och 2/3 (B2) är standardbråk eleven ska kunna utantill — de återkommer
   med samma tal efter banken; regeln om nya tal gäller de mallar som kan variera.
   PER TIOTAL (Joachim 2026-11-26: "per blad" gäller varje tiotal nya uppgifter efter banken): B2 och B6 har minst en
   0,0x-uppgift per tiotal (på plats 10 tvingas en om ingen kommit), B5 har nivå 2 bara på plats 9 och 10 (högst två).
   Mastery (kapitel 4:s store): sedan 2026-12-22 (Grunder i k1-formatet) loggar varje bank på sitt moments löv: B1 "Tre
   former", B2 Standardbråk, B3 Enklaste form, B4 och B5 Hundradelar, B6 "Från procent", B7 Det hela är 100 %. Spec-fuzzen: verktyg/spec-fuzz-procent.js. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, A = window.SvgAndel;
var br = Y.br, enk = Y.enk, hun = Y.hun, dec = Y.dec, pro = Y.pro, ca = Y.ca, kedja = Y.kedja, upp = Y.upp, rest = Y.rest;
function sgd(a, b){ return b ? sgd(b, a % b) : a; }
function rund(v){ return Math.round(v * 1e6) / 1e6; }
function hel(rnd, lo, hi){ return lo + Math.floor(rnd() * (hi - lo + 1)); }
function ur(rnd, lista){ return lista[Math.floor(rnd() * lista.length)]; }
// Elevtext i fält (elevtext-låset). Lövens namn ur klartexten; rubrikerna är bladens.
var RM = { b6: { rubrik: 'Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik };
var NAMN = {
  B1: { namn: 'Figur till tre former' }.namn,
  B2: { namn: 'Standardbråk till decimal och procent' }.namn,
  B3: { namn: 'Förenkla till enklaste form, sedan decimal och procent' }.namn,
  B4: { namn: 'Förlänga till hundradelar (20-, 25-, 50-delar)' }.namn,
  B5: { namn: 'Förkorta till hundradelar (200- till 1200-delar)' }.namn,
  B6: { namn: 'Från procent till hundradelar, enklaste form och decimal' }.namn,
  B7: { namn: 'Det hela är 100 %' }.namn
};
var GREN = { namn: 'Procent och byta form' }.namn, ROTNAMN = { namn: 'Procent' }.namn;

/* ── KEDJORNA ur talen (bankens och de nya uppgifternas — samma räkning) ── */
// B2: a/d = decimal = procent; tredjedelar ≈ med två decimaler.
function radB2(x){
  if(x.d === 3) return kedja(x.a + '/3', [ca(dec(x.a === 1 ? 0.33 : 0.67)), pro(x.a === 1 ? 33 : 67)]);
  return kedja(x.a + '/' + x.d, [dec(rund(x.a / x.d)), pro(rund(100 * x.a / x.d))]);
}
// B3: (a·k)/(d·k) = a/d = decimal = procent.
function radB3(x){ return kedja((x.a * x.k) + '/' + (x.d * x.k), [enk(x.a + '/' + x.d), dec(rund(x.a / x.d)), pro(rund(100 * x.a / x.d))]); }
// B4, B5: a/d = p/100 = decimal = procent.
function radHun(a, d){ var p = rund(100 * a / d); return kedja(a + '/' + d, [hun(p + '/100'), dec(rund(p / 100)), pro(p)]); }
function radB4(x){ return radHun(x.a, x.d); }
function radB5(x){ return radHun(x.k * x.d / 100, x.d); }
// B6: p % = p/100 = enklaste form = decimal.
function radB6(x){ var s = sgd(x.p, 100); return kedja(x.p + ' %', [hun(x.p + '/100'), enk((x.p / s) + '/' + (100 / s)), dec(rund(x.p / 100))]); }

/* ── TALREGLERNA (klartextens, överst i varje löv) ── */
// B2: nämnaren 2, 3, 4, 5, 10 eller 100, äkta bråk; täljare 1 / 1–2 / 1–3 / 1–4 / 1–9 / 1–99. Nämnaren 2 och 3: fasta.
var B2_TAL = { 4: [1, 3], 5: [1, 4], 10: [1, 9], 100: [1, 99] };
function draB2(m){ return function(rnd, ctx){
  if(m.fast) return { a: m.a, d: m.d, nyckel: m.a + '/' + m.d };
  var r = B2_TAL[m.d], a = ctx.krav === 'smal' ? hel(rnd, 1, 9) : hel(rnd, r[0], r[1]);
  return { a: a, d: m.d, nyckel: a + '/' + m.d };
}; }
// Minst en 0,0x (nämnaren 100, täljare 1–9) per tiotal: på plats 10 tvingas en om ingen kommit.
function smalB2(x){ return x.d === 100 && x.a <= 9; }
// B3: enklaste formen har nämnaren 2, 4 eller 5; bråket = enklaste · k, k 2–15; nämnaren högst 75.
function draB3(m){ return function(rnd){
  var tal = []; for(var a = 1; a < m.d; a++) if(sgd(a, m.d) === 1) tal.push(a);
  var a2 = ur(rnd, tal), kmax = Math.min(15, Math.floor(75 / m.d)), k = hel(rnd, 2, kmax);
  return { a: a2, d: m.d, k: k, nyckel: (a2 * k) + '/' + (m.d * k) };
}; }
// B4: nämnaren 20, 25 eller 50; täljaren ur listan (bråket går inte att förkorta).
var B4_TAL = { 20: [3, 7, 9, 11, 13, 17, 19], 25: [2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 19, 21, 22, 23],
               50: [3, 7, 9, 11, 13, 17, 19, 21, 23, 31, 33, 41, 43] };
function draB4(m){ return function(rnd){ var a = ur(rnd, B4_TAL[m.d]); return { a: a, d: m.d, nyckel: a + '/' + m.d }; }; }
// B5: nämnare 200–900, 1100, 1200 (inte 1000); täljaren = k · nämnaren/100. Nivå 1: k = 3–11 utom 10. Nivå 2: k
// tvåsiffrigt, tiotal 2–6 och ental 1–3 (1100 och 1200: tiotal 2–3, ental 1–2); vid 200–900 är entalsdelen
// (ental · nämnaren/100) högst 9.
var B5_NAMN = [200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200];
function draB5(m){ return function(rnd){
  var d = ur(rnd, B5_NAMN), k;
  if(m.niva === 1){ k = ur(rnd, [3, 4, 5, 6, 7, 8, 9, 11]); }
  else {
    var stor = d >= 1100, t = hel(rnd, 2, stor ? 3 : 6), o = hel(rnd, 1, stor ? 2 : 3);
    if(!stor && o * d / 100 > 9) return null;   // entalsdelen syns inte i siffrorna (477/900)
    k = 10 * t + o;
  }
  return { k: k, d: d, niva: m.niva, nyckel: (k * d / 100) + '/' + d };
}; }
// B6: hela procent 1–99; p/100 går att förkorta, och enklaste formen har nämnaren 2, 4, 5, 10, 20, 25 eller 50.
// Mallen bestämmer enklaste formens nämnare.
function klass(p){ return 100 / sgd(p, 100); }
function draB6(m){ return function(rnd, ctx){
  var tal = []; for(var p = 1; p <= (ctx.krav === 'smal' ? 9 : 99); p++) if(klass(p) === m.c) tal.push(p);
  if(!tal.length) return null;
  var p2 = ur(rnd, tal); return { p: p2, nyckel: p2 + ' %' };
}; }
function smalB6(x){ return x.p <= 9; }

/* ── LÖVEN: banken (10 uppgifter, klartextens ordning) och mallarnas data ── */
var TILL = Y.TILL, FRAN = Y.FRAN;
/* GRUNDER I K1-FORMATET (order Joachim 2026-12-22): bankerna loggar på sitt moments löv (doc/innehall/ak7-procent-grunder-k1.md,
   blad-k4-grunder-moment.js METOD_LOV): B1 Tre former (TILL), B2 Standardbråk, B3 Enklaste form, B4 och B5 Hundradelar,
   B6 Från procent (FRAN), B7 Det hela är 100 %. Trädet, ordningen och bank-id:na som förut. */
var B_STANDARDBRAK = 'proc-standardbrak:rakna', B_FORMENKLAST = 'proc-formenklast:rakna', B_HUNDRADELAR = 'proc-hundradelar:rakna',
    B_HUNDRAPROCENT = 'proc-hundraprocent:rakna';
function fig(svg, led){ return kedja(null, led, { svg: svg }); }
var BANK = {
  B1: { namn: NAMN.B1, nod: TILL, rubrik: Y.R.b1n1, uppg: function(){ return [
    fig(A.delStrip(10, upp(9)), [br('9/10'), dec(0.9), pro(90)]),
    fig(A.delCirkel(2, [0]), [br('1/2'), dec(0.5), pro(50)]),
    fig(A.delStrip(5, upp(3)), [br('3/5'), dec(0.6), pro(60)]),
    fig(A.delCirkel(4, [0, 1, 2]), [br('3/4'), dec(0.75), pro(75)]),
    fig(A.delStrip(5, upp(1)), [br('1/5'), dec(0.2), pro(20)]),
    fig(A.delRuta(10, 10, upp(81)), [br('81/100'), dec(0.81), pro(81)]),
    fig(A.delRuta(10, 10, upp(4)), [br('4/100'), dec(0.04), pro(4)]),
    fig(A.delRuta(4, 5, upp(9), { kvadrat: true }), [br('9/20'), hun('45/100'), dec(0.45), pro(45)]),
    fig(A.delRuta(5, 5, upp(7), { kvadrat: true }), [br('7/25'), hun('28/100'), dec(0.28), pro(28)]),
    fig(A.delRuta(5, 10, upp(13), { kvadrat: true }), [br('13/50'), hun('26/100'), dec(0.26), pro(26)])
  ]; } },
  B2: { namn: NAMN.B2, nod: B_STANDARDBRAK, rubrik: Y.I.b2, rad: radB2, dra: draB2, smal: smalB2,
    mallar: [ { a: 1, d: 2, fast: true }, { a: 1, d: 4 }, { a: 3, d: 4 }, { a: 1, d: 5 }, { a: 3, d: 5 },
              { a: 1, d: 3, fast: true }, { a: 2, d: 3, fast: true }, { a: 7, d: 10 }, { a: 23, d: 100 }, { a: 4, d: 100 } ] },
  B3: { namn: NAMN.B3, nod: B_FORMENKLAST, rubrik: Y.I.b3, rad: radB3, dra: draB3,
    mallar: [ { a: 1, d: 2, k: 8 }, { a: 1, d: 4, k: 6 }, { a: 3, d: 5, k: 3 }, { a: 2, d: 5, k: 5 }, { a: 3, d: 4, k: 8 },
              { a: 2, d: 5, k: 6 }, { a: 3, d: 4, k: 10 }, { a: 1, d: 4, k: 11 }, { a: 4, d: 5, k: 7 }, { a: 3, d: 5, k: 9 } ] },
  B4: { namn: NAMN.B4, nod: B_HUNDRADELAR, rubrik: Y.I.b4, rad: radB4, dra: draB4,
    mallar: [ { a: 9, d: 20 }, { a: 3, d: 20 }, { a: 4, d: 25 }, { a: 11, d: 25 }, { a: 16, d: 25 },
              { a: 12, d: 25 }, { a: 3, d: 50 }, { a: 19, d: 50 }, { a: 31, d: 50 }, { a: 41, d: 50 } ] },
  B5: { namn: NAMN.B5, nod: B_HUNDRADELAR, rubrik: Y.I.b4, rad: radB5, dra: draB5,
    mallar: [ { k: 6, d: 200, niva: 1 }, { k: 8, d: 300, niva: 1 }, { k: 11, d: 400, niva: 1 }, { k: 7, d: 500, niva: 1 },
              { k: 5, d: 600, niva: 1 }, { k: 4, d: 700, niva: 1 }, { k: 9, d: 900, niva: 1 }, { k: 3, d: 1100, niva: 1 },
              { k: 43, d: 300, niva: 2 }, { k: 21, d: 500, niva: 2 } ] },
  B6: { namn: NAMN.B6, nod: FRAN, rubrik: RM.b6, rad: radB6, dra: draB6, smal: smalB6,
    mallar: [ { p: 10 }, { p: 90 }, { p: 25 }, { p: 60 }, { p: 5 }, { p: 55 }, { p: 16 }, { p: 24 }, { p: 6 }, { p: 85 } ] },
  B7: { namn: NAMN.B7, nod: B_HUNDRAPROCENT, rubrik: Y.R.hela, uppg: function(){ return [
    rest({ fraga: '72 % av eleverna har mobilen med sig. Hur många procent har inte mobilen med sig?' }.fraga, 28),
    { typ: 'bild', svg: A.delRuta(10, 10, upp(63)), fraga: { fraga: 'Hur många procent är inte färgade?' }.fraga, svar: 37, enhet: ' %' },
    rest({ fraga: '1/2 av klassen åker buss till skolan. Hur många procent åker inte buss?' }.fraga, 50),
    rest({ fraga: '3/4 av vägen är asfalterad. Resten är grus. Hur många procent är grus?' }.fraga, 25),
    rest({ fraga: 'Saga har sparat 2/5 av pengarna hon behöver. Hur många procent har hon kvar att spara?' }.fraga, 60),
    rest({ fraga: 'En mobil är laddad till 64 %. Hur många procent saknas till fullt batteri?' }.fraga, 36),
    rest({ fraga: 'En saft består av 20 % koncentrat. Resten är vatten. Hur många procent är vatten?' }.fraga, 80),
    rest({ fraga: 'Ett lag vann 55 % av matcherna och spelade oavgjort i 15 %. Resten förlorade de. Hur många procent av matcherna förlorade de?' }.fraga, 30),
    rest({ fraga: 'I en klass har 12 % inga syskon och 47 % ett syskon. Resten har fler syskon. Hur många procent har fler än ett syskon?' }.fraga, 41),
    { typ: 'bild', svg: A.delStrip(20, upp(7), { bredd: 23 }), fraga: { fraga: 'Hur många procent är inte färgade?' }.fraga, svar: 65, enhet: ' %' }
  ]; } }
};
// Mallarnas nycklar och klass (B6) ur datan.
BANK.B2.mallar.forEach(function(m){ m.nyckel = m.a + '/' + m.d; });
BANK.B3.mallar.forEach(function(m){ m.nyckel = (m.a * m.k) + '/' + (m.d * m.k); });
BANK.B4.mallar.forEach(function(m){ m.nyckel = m.a + '/' + m.d; });
BANK.B5.mallar.forEach(function(m){ m.nyckel = (m.k * m.d / 100) + '/' + m.d; });
BANK.B6.mallar.forEach(function(m){ m.nyckel = m.p + ' %'; m.c = klass(m.p); });
var ORDNING = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7'];

/* ═══ GRENEN "ANDELEN" (moment 2, Joachim 2026-11-27): löven A1–A7 ═══════════════════════════════════════════════
   Källa: doc/innehall/k4-d1-procent-moment2-metodtraning.md (facit kontrollräknat), ordagrant; hakparenteserna
   (förlagan) står inte här. Svarsraden är bladens fasta rad (blad-k4-d1-andelen.js, TYPER.andel): Andelen = delen /
   det hela (exakt) = mellanled (på värde) = decimalform (valfri) = procent. En uppgift per blad i drillen.
   A1–A3 får NYA TAL EFTER BANKEN (NyaTal.medTalregel): mallen först, med lika stor chans; mallen bestämmer nämnaren
   (A1, A2) eller enklaste formen (A3), och lövets talregel nedan drar talen. A4–A7 har bara författade uppgifter.
   Mastery: alla sju löv loggade förut till lövet Andelen (proc-andelen:rakna) i kapitel 4:s store.
   ANDELEN I K1-FORMATET (order Joachim 2026-12-22): ett löv per moment (blad-k4-andelen-moment.js). A1 hör till
   Förlänga (proc-andelforlanga:rakna), A2 till Förkorta (proc-andelforkorta:rakna), A3 till Enklaste form
   (proc-andelenklast:rakna), A4–A6 till Lästal (proc-andelen:rakna, som förut). A7:s uppgifter fördelas efter
   innehållsfilen doc/innehall/ak7-procent-andelen-k1.md och loggar på sitt moments löv: A7 (dagens nr 1, 3, 4, 6, 7)
   Jämföra och hitta felet (proc-andeljamfor:rakna), A7b (nr 2) Förlänga, A7c (nr 5) Förkorta, A7d (nr 8) Enklaste
   form. A7 behåller sitt löv-id. Uppgifterna och talreglerna oförändrade. Andelen med miniräknare har ingen
   metodträning. */
var NAMN_A = {
  A1: { namn: 'Förlänga till hundradelar' }.namn,
  A2: { namn: 'Förkorta till hundradelar' }.namn,
  A3: { namn: 'Förenkla till enklaste form, sedan procent' }.namn,
  A4: { namn: 'Det hela räknas ut först' }.namn,
  A5: { namn: 'Delen läggs ihop eller är det som är kvar' }.namn,
  A6: { namn: 'Byta enhet och tid' }.namn,
  A7: { namn: 'Jämföra två andelar' }.namn,
  A7b: { namn: 'Jämföra två andelar' }.namn,
  A7c: { namn: 'Jämföra två andelar' }.namn,
  A7d: { namn: 'Jämföra två andelar' }.namn
};
var GREN_A = { namn: 'Andelen' }.namn, ANDELEN = 'proc-andelen:rakna';
var A_FORLANGA = 'proc-andelforlanga:rakna', A_FORKORTA = 'proc-andelforkorta:rakna', A_ENKLAST = 'proc-andelenklast:rakna',
    A_JAMFOR = 'proc-andeljamfor:rakna';
var RA = { hur: { rubrik: 'Hur många procent är …' }.rubrik };
// Svarsraden och valrutan ur Andelens bladfil (laddas före den här på momentsidan och i drillen).
function AN(){ return window.BLAD_K4_D1_ANDELEN.TYPER; }
function andel(fraga, del, hela, mellan){ return AN().andel(fraga, del, hela, mellan); }
function valA(alt, ratt, fraga){ return AN().val(alt, ratt, fraga); }
function uA(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
// "x av y?" under "Hur många procent är …".
function avRad(del, hela, mellan){ return uA(RA.hur, [ andel({ etikett: del + ' av ' + hela + '?' }.etikett, del, hela, mellan) ]); }

/* ── TALREGLERNA (klartextens, överst i varje löv) ── */
// A1: "Hur många procent är x av y?", y = 20, 25 eller 50; x < y utan gemensam faktor med y (går inte att förkorta,
// står inte redan i hundradelar). Tillåtna x ur klartexten. Svar: x · (100/y) %.
var A1_TAL = { 20: [3, 7, 9, 11, 13, 17, 19], 25: [2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 19, 21, 22, 23],
               50: [3, 7, 9, 11, 13, 17, 19, 21, 23, 27, 29, 31, 33, 37, 39, 41, 43, 47, 49] };
function radA1(x){ return avRad(x.a, x.d, rund(x.a * 100 / x.d) + '/100'); }
function draA1(m){ return function(rnd){ var a = ur(rnd, A1_TAL[m.d]); return { a: a, d: m.d, nyckel: a + '/' + m.d }; }; }
// A2: y = 200, 300, …, 900, 1100 eller 1200 (inte 1000); x = k · (y/100), k = 3–11 utom 10. Svaret är k %. Mallen
// bestämmer nämnaren.
var A2_K = [3, 4, 5, 6, 7, 8, 9, 11], A2_NAMN = [200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200];
function radA2(x){ return avRad(x.k * x.d / 100, x.d, x.k + '/100'); }
function draA2(m){ return function(rnd){ var k = ur(rnd, A2_K); return { k: k, d: m.d, nyckel: (k * m.d / 100) + '/' + m.d }; }; }
// A3: x/y = enklaste form · k; enklaste formens nämnare 2, 4 eller 5, k = 2–15; y högst 75 och aldrig 20, 25, 50
// eller 100 (de hör till A1 och A2); k = 1 förekommer inte. Mallen bestämmer enklaste formens nämnare.
var A3_INTE = [20, 25, 50, 100];
function radA3(x){ return avRad(x.a * x.k, x.d * x.k, x.a + '/' + x.d); }
function draA3(m){ return function(rnd){
  var tal = []; for(var a = 1; a < m.d; a++) if(sgd(a, m.d) === 1) tal.push(a);
  var ks = []; for(var k = 2; k <= 15; k++) if(m.d * k <= 75 && A3_INTE.indexOf(m.d * k) < 0) ks.push(k);
  var a2 = ur(rnd, tal), k2 = ur(rnd, ks);
  return { a: a2, d: m.d, k: k2, nyckel: (a2 * k2) + '/' + (m.d * k2) };
}; }

/* ── A4–A7: Joachims uppgifter (rubriken är uppgiftens text) ── */
var BANK_A = {
  A1: { namn: NAMN_A.A1, nod: A_FORLANGA, rad: radA1, dra: draA1,
    mallar: [ { a: 19, d: 20 }, { a: 3, d: 25 }, { a: 14, d: 25 }, { a: 16, d: 25 }, { a: 23, d: 25 },
              { a: 19, d: 25 }, { a: 21, d: 50 }, { a: 31, d: 50 }, { a: 43, d: 50 }, { a: 9, d: 50 } ] },
  A2: { namn: NAMN_A.A2, nod: A_FORKORTA, rad: radA2, dra: draA2,
    mallar: [ { k: 8, d: 200 }, { k: 8, d: 300 }, { k: 11, d: 400 }, { k: 3, d: 500 }, { k: 11, d: 600 },
              { k: 5, d: 700 }, { k: 7, d: 800 }, { k: 9, d: 900 }, { k: 6, d: 1100 }, { k: 9, d: 1200 } ] },
  A3: { namn: NAMN_A.A3, nod: A_ENKLAST, rad: radA3, dra: draA3,
    mallar: [ { a: 3, d: 4, k: 3 }, { a: 2, d: 5, k: 7 }, { a: 1, d: 4, k: 6 }, { a: 3, d: 4, k: 7 }, { a: 2, d: 5, k: 8 },
              { a: 3, d: 4, k: 8 }, { a: 1, d: 4, k: 8 }, { a: 3, d: 5, k: 9 }, { a: 3, d: 4, k: 12 }, { a: 1, d: 2, k: 13 } ] },   // nr 10: 13 av 26 (Joachim 2026-11-27, förr 22 av 44)
  A4: { namn: NAMN_A.A4, nod: ANDELEN, uppg: function(){ return [
    uA({ rubrik: 'I en grupp finns 14 flickor och 6 pojkar. Hur många procent av gruppen är pojkar?' }.rubrik, [ andel(null, 6, 20, '30/100') ]),
    uA({ rubrik: 'Ett lag spelade en säsong och vann 23 matcher, spelade oavgjort i 11 och förlorade 16. Hur många procent av matcherna vann laget?' }.rubrik, [ andel(null, 23, 50, '46/100') ]),
    uA({ rubrik: 'På en teater var 276 vuxna och 24 barn. Hur många procent av besökarna var barn?' }.rubrik, [ andel(null, 24, 300, '8/100') ]),
    uA({ rubrik: 'I en påse finns 6 röda, 5 gröna, 5 gula och 4 blå godisbitar. Hur många procent av godisbitarna är blå?' }.rubrik, [ andel(null, 4, 20, '1/5') ]),
    // Tabellen (befintlig tabellkomponent, som Blad 3A nr 5): klartextens "Antal husdjur 0 – 6 elever. 1 – 13 elever.
    // 2 – 4 elever. 3 eller fler – 2 elever."
    uA({ rubrik: 'Hur många procent av eleverna har ett husdjur?' }.rubrik, [
      { typ: 'tabell', huvud: 'kolumn', matris: [
        [{ etikett: 'Antal husdjur' }.etikett, '0', '1', '2', { etikett: '3 eller fler' }.etikett],
        ['', { etikett: '6 elever' }.etikett, { etikett: '13 elever' }.etikett, { etikett: '4 elever' }.etikett, { etikett: '2 elever' }.etikett] ] },
      andel(null, 13, 25, '52/100') ]),
    uA({ rubrik: 'På en skola finns 455 elever och 45 vuxna. Hur många procent av alla på skolan är vuxna?' }.rubrik, [ andel(null, 45, 500, '9/100') ]),
    uA({ rubrik: 'I en klubb finns 18 pojkar och 12 flickor. Hur många procent av medlemmarna är pojkar?' }.rubrik, [ andel(null, 18, 30, '3/5') ]),
    uA({ rubrik: 'Under en säsong gjorde laget 15 mål och motståndarna 5 mål. Hur många procent av alla mål gjorde laget?' }.rubrik, [ andel(null, 15, 20, '3/4') ])
  ]; } },
  A5: { namn: NAMN_A.A5, nod: ANDELEN, uppg: function(){ return [
    uA({ rubrik: 'I en klass med 25 elever har 5 elever en hund och 3 elever en katt. Ingen har både hund och katt. Hur många procent av eleverna har en hund eller en katt?' }.rubrik, [ andel(null, 8, 25, '32/100') ]),
    uA({ rubrik: 'Liam har 900 kr. Han köper en jacka för 600 kr och en mössa för 237 kr. Hur många procent av pengarna har han kvar?' }.rubrik, [ andel(null, 63, 900, '7/100') ]),
    uA({ rubrik: 'Ett lag spelade 50 matcher. De vann 21 och spelade oavgjort i 12. Resten förlorade de. Hur många procent av matcherna förlorade laget?' }.rubrik, [ andel(null, 17, 50, '34/100') ]),
    uA({ rubrik: 'I en påse finns 20 kulor. 5 är röda, 9 är blå och resten är gula. Hur många procent av kulorna är röda eller blå?' }.rubrik, [ andel(null, 14, 20, '70/100') ]),
    uA({ rubrik: 'En hylla har plats för 32 böcker. Där står 10 deckare och 14 fantasyböcker. Hur många procent av platserna är fyllda?' }.rubrik, [ andel(null, 24, 32, '3/4') ]),
    uA({ rubrik: 'Ett bibliotek har 1 100 böcker i en hylla. 40 är serieböcker och 37 är ljudböcker. Hur många procent av böckerna är serieböcker eller ljudböcker?' }.rubrik, [ andel(null, 77, 1100, '7/100') ]),
    uA({ rubrik: 'Ida har 800 kr. Hon köper en tröja för 300 kr och skor för 452 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [ andel(null, 48, 800, '6/100') ]),
    uA({ rubrik: 'I en grupp med 16 elever spelar 6 fotboll och 2 innebandy. Resten simmar. Hur många procent av eleverna simmar?' }.rubrik, [ andel(null, 8, 16, '1/2') ])
  ]; } },
  A6: { namn: NAMN_A.A6, nod: ANDELEN, uppg: function(){
    function en(t, del, hela, mellan){ return uA(RA.hur, [ andel(t, del, hela, mellan) ]); }
    return [
    en({ etikett: '36 minuter av en timme?' }.etikett, 36, 60, '3/5'),
    en({ etikett: '48 minuter av en timme?' }.etikett, 48, 60, '4/5'),
    en({ etikett: '90 minuter av 2 timmar?' }.etikett, 90, 120, '3/4'),
    en({ etikett: '6 minuter av en halvtimme?' }.etikett, 6, 30, '1/5'),
    en({ etikett: '11 dm av 5 m?' }.etikett, 11, 50, '22/100'),
    en({ etikett: '3 dl av 5 liter?' }.etikett, 3, 50, '6/100'),
    en({ etikett: '6 dl av 2,5 liter?' }.etikett, 6, 25, '24/100'),
    en({ etikett: '27 cm av 9 m?' }.etikett, 27, 900, '3/100'),
    en({ etikett: '66 cm av 6 m?' }.etikett, 66, 600, '11/100')
  ]; } },
  // A7: två eller tre svarsrader och sedan valrutan.
  A7: { namn: NAMN_A.A7, nod: A_JAMFOR, uppg: function(){ return [
    uA({ rubrik: 'Saga gjorde mål på 19 av 25 straffar. Omar gjorde mål på 15 av 20 straffar.' }.rubrik, [
      andel({ etikett: 'Saga:' }.etikett, 19, 25, '76/100'), andel({ etikett: 'Omar:' }.etikett, 15, 20, '3/4'),
      valA(['A Saga', 'B Omar', 'C De var lika bra'], 'A Saga', { fraga: 'Vem var bäst?' }.fraga) ]),
    uA({ rubrik: 'Kim fick 42 av 50 poäng på ett prov och 168 av 200 poäng på ett annat.' }.rubrik, [
      andel({ etikett: 'Prov 1:' }.etikett, 42, 50, '84/100'), andel({ etikett: 'Prov 2:' }.etikett, 168, 200, '84/100'),
      valA(['A Prov 1', 'B Prov 2', 'C Lika bra på båda'], 'C Lika bra på båda', { fraga: 'På vilket prov lyckades Kim bäst?' }.fraga) ]),
    uA({ rubrik: 'Vilken andel är störst?' }.rubrik, [
      andel({ etikett: 'A: 30 av 200' }.etikett, 30, 200, '15/100'), andel({ etikett: 'B: 4 av 25' }.etikett, 4, 25, '16/100'),
      andel({ etikett: 'C: 42 av 300' }.etikett, 42, 300, '14/100'),
      valA(['A', 'B', 'C'], 'B', { fraga: 'Svar:' }.fraga) ]),
    uA({ rubrik: 'Lag A vann 9 av 12 matcher. Lag B vann 19 av 25 matcher.' }.rubrik, [
      andel({ etikett: 'Lag A:' }.etikett, 9, 12, '3/4'), andel({ etikett: 'Lag B:' }.etikett, 19, 25, '76/100'),
      valA(['A Lag A', 'B Lag B', 'C Lika stor andel'], 'B Lag B', { fraga: 'Vilket lag vann störst andel av matcherna?' }.fraga) ]),
    uA({ rubrik: 'Vilken andel är minst?' }.rubrik, [
      andel({ etikett: 'A: 21 av 28' }.etikett, 21, 28, '3/4'), andel({ etikett: 'B: 37 av 50' }.etikett, 37, 50, '74/100'),
      andel({ etikett: 'C: 19 av 25' }.etikett, 19, 25, '76/100'),
      valA(['A', 'B', 'C'], 'B', { fraga: 'Svar:' }.fraga) ])
  ]; } },
  // A7b, A7c, A7d: A7:s uppgifter nr 2, 5 och 8, som loggar på Förlänga, Förkorta och Enklaste form.
  A7b: { namn: NAMN_A.A7b, nod: A_FORLANGA, uppg: function(){ return [
    uA({ rubrik: 'I klass 7C äter 29 av 50 elever frukost hemma. I klass 7D äter 14 av 25 elever frukost hemma.' }.rubrik, [
      andel({ etikett: '7C:' }.etikett, 29, 50, '58/100'), andel({ etikett: '7D:' }.etikett, 14, 25, '56/100'),
      valA(['A 7C', 'B 7D', 'C Andelen är lika stor'], 'A 7C', { fraga: 'I vilken klass är andelen störst?' }.fraga) ])
  ]; } },
  A7c: { namn: NAMN_A.A7c, nod: A_FORKORTA, uppg: function(){ return [
    uA({ rubrik: 'På skola 1 cyklar 24 av 400 elever. På skola 2 cyklar 40 av 500 elever.' }.rubrik, [
      andel({ etikett: 'Skola 1:' }.etikett, 24, 400, '6/100'), andel({ etikett: 'Skola 2:' }.etikett, 40, 500, '8/100'),
      valA(['A Skola 1', 'B Skola 2', 'C Andelen är lika stor'], 'B Skola 2', { fraga: 'Var är andelen som cyklar störst?' }.fraga) ])
  ]; } },
  A7d: { namn: NAMN_A.A7d, nod: A_ENKLAST, uppg: function(){ return [
    uA({ rubrik: 'Mira svarade rätt på 24 av 32 frågor. Leo svarade rätt på 15 av 20 frågor.' }.rubrik, [
      andel({ etikett: 'Mira:' }.etikett, 24, 32, '3/4'), andel({ etikett: 'Leo:' }.etikett, 15, 20, '3/4'),
      valA(['A Mira', 'B Leo', 'C Lika stor andel'], 'C Lika stor andel', { fraga: 'Vem svarade rätt på störst andel?' }.fraga) ])
  ]; } }
};
BANK_A.A1.mallar.forEach(function(m){ m.nyckel = m.a + '/' + m.d; });
BANK_A.A2.mallar.forEach(function(m){ m.nyckel = (m.k * m.d / 100) + '/' + m.d; });
BANK_A.A3.mallar.forEach(function(m){ m.nyckel = (m.a * m.k) + '/' + (m.d * m.k); });
var ORDNING_A = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A7b', 'A7c', 'A7d'];
Object.keys(BANK_A).forEach(function(id){ BANK[id] = BANK_A[id]; });

/* ═══ GRENEN "DELEN" (moment 3, Joachim 2026-11-27): löven D1–D7 ═══════════════════════════════════════════════════
   Källa: doc/innehall/k4-d1-procent-moment3-metodtraning.md (facit kontrollräknat), ordagrant; hakparenteserna står
   inte här. Svarsraden är bladens STEGRAD (blad-k4-d1-delen.js, TYPER.st): 100 % = ▢ · ▢ % = ▢/▢ = ▢ · ▢ % = ▢ · ▢ = ▢
   — eleven väljer steget, leden rättas på värde och på att de hänger ihop; facit visar klartextens enklaste väg. D3
   har BRÅKRADEN (TYPER.br). D1–D3 får NYA TAL EFTER BANKEN (NyaTal.medTalregel): mallen först, med lika stor chans;
   mallen bestämmer procenttalets slag (D1, D2) eller procenttalet (D3), och lövets talregel nedan drar talen. D4–D7 har
   bara författade uppgifter. Mastery (Delen i k1-formatet, Joachim 2026-12-22): varje bank loggar på sitt moments löv —
   D1 1 %-steget, D2, D6b och D7b 10 %-steget, D3, D6 och D7c Procent som bråk, D4 och D5 Lästal (proc-delen:rakna),
   D7 Jämföra och hitta felet. */
var NAMN_D = {
  D1: { namn: '1 %-steget' }.namn,
  D2: { namn: '10 %-steget' }.namn,
  D3: { namn: 'Procent som bråk' }.namn,
  D4: { namn: 'Det som är kvar' }.namn,
  D5: { namn: 'Flera delar ur samma helhet' }.namn,
  D6: { namn: 'Rabatt i kronor, och figur eller sträcka' }.namn,
  D7: { namn: 'Jämföra' }.namn,
  // Delade efter innehållsfilen (Delen i k1-formatet): D6b = dagens D6 nr 2, 3, 7; D7b = D7 nr 6; D7c = D7 nr 7.
  D6b: { namn: 'Rabatt i kronor, och figur eller sträcka' }.namn,
  D7b: { namn: 'Jämföra' }.namn,
  D7c: { namn: 'Jämföra' }.namn
};
var GREN_D = { namn: 'Delen' }.namn, DELEN = 'proc-delen:rakna';
// Delen i k1-formatet (Joachim 2026-12-22): ett löv per moment; D4 och D5 loggar på Lästal (proc-delen:rakna).
var D_ENPROCENT = 'proc-delenenprocent:rakna', D_TIOPROCENT = 'proc-delentioprocent:rakna', D_BRAK = 'proc-delenbrak:rakna',
    D_JAMFOR = 'proc-delenjamfor:rakna';
var RDL = { hur: { rubrik: 'Hur mycket är …' }.rubrik, tecken: { rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik };
// Stegraden, bråkraden och valrutan ur Delens bladfil (laddas före den här).
function DT(){ return window.BLAD_K4_D1_DELEN.TYPER; }
function st(fraga, hela, procent, steg, enhet){ return DT().st(fraga, hela, procent, steg, enhet); }
// Mittradens enhet när den är en annan än radens (rad.enhetMitt): "1 elev" (D5 nr 3 b och c).
function stMitt(r, e){ r.enhetMitt = e; return r; }
function brD(fraga, hela, procent, brak, enhet){ return DT().br(fraga, hela, procent, brak, enhet); }
function valD(alt, ratt, fraga, flera){ return DT().val(alt, ratt, fraga, flera); }
// Talet i frågan som i klartexten: tusental med mellanslag ("1 100 kr").
function tusen(n){ return n >= 1000 ? String(n).replace(/\B(?=(\d{3})+$)/g, ' ') : String(n); }
var KR = 'kr';
// Sant eller falskt (D7 nr 4, H7 nr 8; Joachim 2026-12-22), som i åttans moment 5.
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];

/* ── TALREGLERNA (klartextens, överst i varje löv) ── */
// D1: "Hur mycket är p % av H kr?". H = 200, 300, …, 1200, inte 1000; 1 % = H/100 = k, heltal 2–12 (inte 10).
// p = 2–9 när k = 2–12, eller p = 11–19 när k = 2–5. p är aldrig 1, 10, 20, 25 eller 50. Svar: p · k.
// Mallen bestämmer procenttalets slag: ental (p 2–9) eller tonår (p 11–19).
function radD1(x){ return uA(RDL.hur, [ st({ fraga: x.p + ' % av ' + tusen(x.H) + ' kr?' }.fraga, x.H, x.p, 1, KR) ]); }
function draD1(m){ return function(rnd){
  var ton = m.p > 10, k = ton ? hel(rnd, 2, 5) : ur(rnd, [2, 3, 4, 5, 6, 7, 8, 9, 11, 12]);
  var p = ton ? hel(rnd, 11, 19) : hel(rnd, 2, 9);
  return { p: p, H: 100 * k, nyckel: p + ' % av ' + (100 * k) };
}; }
// D2: p = 20, 30, 40, 60, 70, 80 eller 90 (inte 50); H delbart med 10, 10 % = H/10 = t. Är t ett jämnt tiotal
// (20, 30, …, 120) får p vara vilket som helst av talen; annars är t = 3–25 och p högst 60 %. (t = 10 är ett jämnt
// tiotal utanför listan och kommer inte.) Mallen bestämmer t:s slag. Svar: (p/10) · t.
var D2_P = [20, 30, 40, 60, 70, 80, 90];
function radD2(x){ return uA(RDL.hur, [ st({ fraga: x.p + ' % av ' + tusen(x.H) + ' kr?' }.fraga, x.H, x.p, 10, KR) ]); }
function draD2(m){ return function(rnd){
  var t, p;
  if(m.H % 100 === 0 && m.H >= 200){ t = 10 * hel(rnd, 2, 12); p = ur(rnd, D2_P); }
  else { t = ur(rnd, [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25]); p = ur(rnd, [20, 30, 40, 60]); }
  return { p: p, H: 10 * t, nyckel: p + ' % av ' + (10 * t) };
}; }
// D3: p = 25, 75, 20 eller 50 (25 % = 1/4, 75 % = 3/4, 20 % = 1/5, 50 % = 1/2); x delbart med nämnaren. 25 % och
// 75 %: x/4 = 10–300. 20 %: x/5 = 5–240. 50 %: x = 20–1 200 (nedre gränsen Joachim 2026-11-30). x/nämnaren är högst 50, eller ett jämnt tiotal
// (tillägg 2026-11-27). Mallen bestämmer procenttalet. Svar: täljaren · (x/nämnaren).
var D3_BRAK = { 25: '1/4', 75: '3/4', 20: '1/5', 50: '1/2' }, D3_Q = { 25: [10, 300], 75: [10, 300], 20: [5, 240], 50: [10, 600] };
function radD3(x){ return uA(RDL.hur, [ brD({ fraga: x.p + ' % av ' + tusen(x.x) + ' kr?' }.fraga, x.x, x.p, D3_BRAK[x.p], KR) ]); }
function draD3(m){ return function(rnd){
  var b = D3_Q[m.p], n = +D3_BRAK[m.p].split('/')[1], q = hel(rnd, b[0], b[1]);
  if(q > 50 && q % 10 !== 0) return null;                 // tillägget: högst 50 eller ett jämnt tiotal
  return { p: m.p, x: n * q, nyckel: m.p + ' % av ' + (n * q) };
}; }

/* ── D4–D7: Joachims uppgifter (rubriken är uppgiftens text) ── */
var BANK_D = {
  D1: { namn: NAMN_D.D1, nod: D_ENPROCENT, rad: radD1, dra: draD1,
    mallar: [ { p: 4, H: 700 }, { p: 3, H: 1100 }, { p: 8, H: 500 }, { p: 9, H: 300 }, { p: 6, H: 1200 },
              { p: 2, H: 900 }, { p: 7, H: 800 }, { p: 12, H: 400 }, { p: 15, H: 300 }, { p: 13, H: 500 } ] },
  D2: { namn: NAMN_D.D2, nod: D_TIOPROCENT, rad: radD2, dra: draD2,
    mallar: [ { p: 30, H: 250 }, { p: 40, H: 80 }, { p: 70, H: 600 }, { p: 90, H: 200 }, { p: 60, H: 150 },
              { p: 20, H: 180 }, { p: 80, H: 300 }, { p: 40, H: 1200 }, { p: 30, H: 70 }, { p: 60, H: 1100 } ] },
  D3: { namn: NAMN_D.D3, nod: D_BRAK, rad: radD3, dra: draD3,
    mallar: [ { p: 75, x: 240 }, { p: 25, x: 360 }, { p: 20, x: 550 }, { p: 50, x: 640 }, { p: 75, x: 1000 },
              { p: 20, x: 85 }, { p: 25, x: 140 }, { p: 75, x: 160 }, { p: 50, x: 760 }, { p: 20, x: 1200 } ] },
  // Det som är kvar: eleven räknar först 100 % − p; stegraden har det som är kvar (som Blad 3A).
  D4: { namn: NAMN_D.D4, nod: DELEN, uppg: function(){ return [
    uA({ rubrik: 'En bok har 300 sidor. Alva har läst 30 % av boken. Hur många sidor har hon kvar att läsa?' }.rubrik, [ st(null, 300, 70, 10, 'sidor') ]),
    uA({ rubrik: 'På en skola går 800 elever. 15 % av eleverna åker buss. Hur många elever åker inte buss?' }.rubrik, [ st(null, 800, 85, 1, 'elever') ]),
    uA({ rubrik: 'En cykel kostar 2 000 kr. Noah betalar 25 % kontant. Hur mycket har han kvar att betala?' }.rubrik, [ st(null, 2000, 75, 25, KR) ]),
    uA({ rubrik: 'En leverans innehåller 600 lampor. 4 % av lamporna är trasiga. Hur många lampor är hela?' }.rubrik, [ st(null, 600, 96, 1, 'lampor') ]),
    uA({ rubrik: 'En konsertsal har 450 platser. 60 % av platserna är sålda. Hur många platser är lediga?' }.rubrik, [ st(null, 450, 40, 10, 'platser') ]),
    uA({ rubrik: 'Ella har 1 200 kr. Hon använder 35 % av pengarna. Hur mycket har hon kvar?' }.rubrik, [ st(null, 1200, 65, 5, KR) ]),
    uA({ rubrik: 'En godispåse väger 250 g. 80 % är choklad och resten är lakrits. Hur många gram lakrits finns i påsen?' }.rubrik, [ st(null, 250, 20, 10, 'g') ]),
    uA({ rubrik: 'Liam har 900 kr. Han använder 40 % av pengarna till en jacka. Hur mycket har han kvar?' }.rubrik, [ st(null, 900, 60, 10, KR) ])
  ]; } },
  D5: { namn: NAMN_D.D5, nod: DELEN, uppg: function(){ return [
    uA({ rubrik: 'Ett äpple väger 300 g. 85 % av äpplet är vatten och 10 % är socker.' }.rubrik, [
      st({ fraga: 'Hur många gram vatten finns i äpplet?' }.fraga, 300, 85, 1, 'g'),
      st({ fraga: 'Hur många gram socker finns i äpplet?' }.fraga, 300, 10, 10, 'g'),
      st({ fraga: 'Hur många gram är varken vatten eller socker?' }.fraga, 300, 5, 5, 'g') ]),
    uA({ rubrik: 'En match är 90 minuter lång. Det blå laget hade bollen 60 % av tiden och det gröna laget 40 %.' }.rubrik, [
      st({ fraga: 'Hur många minuter hade det blå laget bollen?' }.fraga, 90, 60, 10, 'min'),
      st({ fraga: 'Hur många minuter hade det gröna laget bollen?' }.fraga, 90, 40, 10, 'min') ]),
    uA({ rubrik: 'En klass har 25 elever. 20 % av eleverna cyklar till skolan, 36 % går och resten åker buss.' }.rubrik, [
      st({ fraga: 'Hur många elever cyklar?' }.fraga, 25, 20, 20, 'elever'),
      // b och c: mittraden "4 % = 25/25 = ▢ elev" har svaret 1 — enheten "elev", som klartextens facit (Joachim 2026-11-30).
      stMitt(st({ fraga: 'Hur många elever går?' }.fraga, 25, 36, 4, 'elever'), 'elev'),
      stMitt(st({ fraga: 'Hur många elever åker buss?' }.fraga, 25, 44, 4, 'elever'), 'elev') ]),
    uA({ rubrik: 'En godispåse väger 400 g. 25 % är lakrits, 35 % är geléhjärtan och resten är choklad.' }.rubrik, [
      st({ fraga: 'Hur många gram lakrits finns i påsen?' }.fraga, 400, 25, 25, 'g'),
      st({ fraga: 'Hur många gram geléhjärtan finns i påsen?' }.fraga, 400, 35, 1, 'g'),
      st({ fraga: 'Hur många gram choklad finns i påsen?' }.fraga, 400, 40, 10, 'g') ]),
    uA({ rubrik: 'Ett lag gjorde 60 mål under en säsong. Emma gjorde 15 % av målen och Liam gjorde 30 %.' }.rubrik, [
      st({ fraga: 'Hur många mål gjorde Emma?' }.fraga, 60, 15, 5, 'mål'),
      st({ fraga: 'Hur många mål gjorde Liam?' }.fraga, 60, 30, 10, 'mål'),
      st({ fraga: 'Hur många mål gjorde Emma och Liam tillsammans?' }.fraga, 60, 45, 5, 'mål') ])
  ]; } },
  // Figurerna: sträckan (strackfigur), rutnätet med 20 rutor (delRuta 4 · 5, kvadratiska) och stapeln från 0 % till
  // 100 % (delStrip med hel, text och skala — hela stapeln är det hela).
  D6: { namn: NAMN_D.D6, nod: D_BRAK, uppg: function(){ var AF = window.SvgAlgebraFigur; return [
    uA({ rubrik: 'En jacka kostar 1 600 kr. Rabatten är 25 %. Hur många kronor är rabatten?' }.rubrik, [ st(null, 1600, 25, 25, KR) ]),
    uA({ rubrik: 'En cykel kostar 3 200 kr. Rabatten är 15 %. Hur många kronor är rabatten?' }.rubrik, [ st(null, 3200, 15, 5, KR) ]),
    uA({ rubrik: 'Hur lång är 35 % av sträckan?' }.rubrik, [
      { typ: 'svgfigur', svg: AF ? AF.strackfigur({ delar: [{ text: { etikett: '80 mm' }.etikett }], alt: 'En sträcka som är 80 mm lång' }) : '' },
      st(null, 80, 35, 5, 'mm') ]),
    uA({ rubrik: 'Hur många rutor är 45 % av rutnätet?' }.rubrik, [ { typ: 'svgfigur', svg: A.delRuta(4, 5, [], { kvadrat: true }) },
      st(null, 20, 45, 5, 'rutor') ]),
    uA({ rubrik: 'Hur lång är 75 % av stapeln?' }.rubrik, [
      { typ: 'svgfigur', svg: A.delStrip(10, [], { hel: 100, text: { etikett: '320 cm' }.etikett, skala: true }) },
      st(null, 320, 75, 25, 'cm') ])
  ]; } },
  D6b: { namn: NAMN_D.D6b, nod: D_TIOPROCENT, uppg: function(){ return [
    uA({ rubrik: 'Ett par skor kostar 550 kr. Rabatten är 20 %. Hur många kronor är rabatten?' }.rubrik, [ st(null, 550, 20, 10, KR) ]),
    uA({ rubrik: 'Ett spel kostar 350 kr. Rabatten är 30 %. Hur många kronor är rabatten?' }.rubrik, [ st(null, 350, 30, 10, KR) ]),
    uA({ rubrik: 'En tank rymmer 50 liter. Den är fylld till 70 %. Hur många liter finns i tanken?' }.rubrik, [ st(null, 50, 70, 10, 'liter') ])
  ]; } },
  // Tecknet och flervalet med valrutan; nr 4 sant eller falskt för varje påstående (Joachim 2026-12-22). D7b och D7c:
  // dagens nr 6 och 7, som loggar på 10 %-steget och Procent som bråk.
  D7: { namn: NAMN_D.D7, nod: D_JAMFOR, uppg: function(){ var T3 = ['<', '=', '>']; return [
    uA(RDL.tecken, [ valD(T3, '=', { fraga: '20 % av 50  □  50 % av 20' }.fraga), valD(T3, '>', { fraga: '25 % av 120  □  40 % av 70' }.fraga),
                     valD(T3, '<', { fraga: '10 % av 70  □  70 % av 20' }.fraga) ]),
    uA({ rubrik: 'Vilket är störst?' }.rubrik, [ valD(['A 25 % av 56', 'B 40 % av 40', 'C 5 % av 300'], 'B 40 % av 40') ]),
    uA({ rubrik: 'Ett par byxor kostar 400 kr. Vilken rabatt är störst?' }.rubrik, [
      valD(['A 20 % rabatt', 'B 75 kr i rabatt', 'C 1/4 av priset i rabatt'], 'C 1/4 av priset i rabatt') ]),
    uA({ rubrik: 'Sant eller falskt?' }.rubrik, [
      valD(SF, 'Sant', { fraga: '10 % av 800 är 80.' }.fraga), valD(SF, 'Falskt', { fraga: '50 % av 36 är 72.' }.fraga),
      valD(SF, 'Sant', { fraga: '25 % av 120 är lika mycket som 20 % av 150.' }.fraga), valD(SF, 'Falskt', { fraga: '1 % av 600 är 60.' }.fraga) ]),
    uA({ rubrik: 'Vilket är minst?' }.rubrik, [ valD(['A 30 % av 200', 'B 60 % av 90', 'C 75 % av 80'], 'B 60 % av 90') ]),
    uA({ rubrik: 'Ida får 15 % av 600 kr. Omar får 40 % av 250 kr. Vem får mest?' }.rubrik, [
      valD(['A Ida', 'B Omar', 'C De får lika mycket'], 'B Omar') ])
  ]; } },
  D7b: { namn: NAMN_D.D7b, nod: D_TIOPROCENT, uppg: function(){ return [
    uA({ rubrik: 'Butik A ger 30 % rabatt på en jacka som kostar 600 kr. Butik B ger 20 % rabatt på en jacka som kostar 800 kr. I vilken butik är rabatten störst i kronor?' }.rubrik, [
      valD(['A Butik A', 'B Butik B', 'C Rabatten är lika stor'], 'A Butik A') ])
  ]; } },
  D7c: { namn: NAMN_D.D7c, nod: D_BRAK, uppg: function(){ var T3 = ['<', '=', '>']; return [
    uA(RDL.tecken, [ valD(T3, '=', { fraga: '5 % av 400  □  4 % av 500' }.fraga) ])
  ]; } }
};
BANK_D.D1.mallar.forEach(function(m){ m.nyckel = m.p + ' % av ' + m.H; });
BANK_D.D2.mallar.forEach(function(m){ m.nyckel = m.p + ' % av ' + m.H; });
BANK_D.D3.mallar.forEach(function(m){ m.nyckel = m.p + ' % av ' + m.x; });
var ORDNING_D = ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D6b', 'D7', 'D7b', 'D7c'];
Object.keys(BANK_D).forEach(function(id){ BANK[id] = BANK_D[id]; });

/* ═══ GRENEN "DET HELA" (moment 4, Joachim 2026-11-27): löven H1–H7 ═══════════════════════════════════════════════
   Källa: doc/innehall/k4-d1-procent-moment4-metodtraning.md (facit kontrollräknat), ordagrant; hakparenteserna står
   inte här. Svarsraden är bladens SPEGELVÄNDA STEGRAD (blad-k4-d1-hela.js, TYPER.h): ▢ % = ▢ / ▢ % = ▢/▢ = ▢ /
   100 % = ▢ · ▢ = ▢ — eleven väljer steget; det givna procenttalet / delningstalet = steget, steget · faktorn = 100;
   mittraden får stå tom när procenttalet redan är ett steg. Facit visar klartextens enklaste väg. H5 har Resten-raden
   (TYPER.rest). H1–H3 får NYA TAL EFTER BANKEN (NyaTal.medTalregel): mallen först, med lika stor chans; mallen
   bestämmer procenttalets slag (H1), tiondelens slag (H2) eller procenttalet (H3), och lövets talregel nedan drar
   talen. H4–H7 har bara författade uppgifter. Mastery (Det hela i k1-formatet, Joachim 2026-12-22): varje bank loggar
   på sitt moments löv — H1 och H4b 1 %-steget, H2, H4c, H6b och H7b 10 %-steget, H3, H4, H6 och H7c Procent som bråk, H5
   Lästal (proc-hela:rakna), H7 Jämföra och hitta felet. */
var NAMN_H = {
  H1: { namn: '1 %-steget' }.namn,
  H2: { namn: '10 %-steget' }.namn,
  H3: { namn: 'Procent som bråk' }.namn,
  H4: { namn: 'Rabatten i kronor, ordinarie pris söks' }.namn,
  H5: { namn: 'Delen är det som är kvar' }.namn,
  H6: { namn: 'Figur och sträcka' }.namn,
  H7: { namn: 'Jämföra och hitta felet' }.namn,
  // Delade efter innehållsfilen (Det hela i k1-formatet): H4b = dagens H4 nr 6; H4c = H4 nr 1, 4; H6b = H6 nr 4;
  // H7b = H7 nr 2; H7c = H7 nr 1, 5, 6.
  H4b: { namn: 'Rabatten i kronor, ordinarie pris söks' }.namn,
  H4c: { namn: 'Rabatten i kronor, ordinarie pris söks' }.namn,
  H6b: { namn: 'Figur och sträcka' }.namn,
  H7b: { namn: 'Jämföra och hitta felet' }.namn,
  H7c: { namn: 'Jämföra och hitta felet' }.namn
};
var GREN_H = { namn: 'Det hela' }.namn, HELA = 'proc-hela:rakna';
// Det hela i k1-formatet (Joachim 2026-12-22): ett löv per moment; H5 loggar på Lästal (proc-hela:rakna).
var H_ENPROCENT = 'proc-helaenprocent:rakna', H_TIOPROCENT = 'proc-helatioprocent:rakna', H_BRAK = 'proc-helabrak:rakna',
    H_JAMFOR = 'proc-helajamfor:rakna';
var RHL = { tecken: { rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik };
// Den spegelvända stegraden, Resten-raden och valrutan ur Det helas bladfil.
function HT(){ return window.BLAD_K4_D1_HELA.TYPER; }
function hh(fraga, procent, del, steg, enhet, enhetSvar){ return HT().h(fraga, procent, del, steg, enhet, enhetSvar); }
function hRest(r){ return HT().rest(r); }
function valH(alt, ratt, fraga){ return HT().val(alt, ratt, fraga); }
function figH(svg){ return HT().fig(svg); }
// En uppgift med gruppens meningar under rubriken (som Blad 6A nr 2).
function uM(rubrik, rader, meningar){ return { rubrik: rubrik, rader: rader, meningar: meningar }; }
// Uppgiften "p % är x kr. Hur mycket är 100 %?" — rubriken är frågan (som Blad 3A nr 9).
function fragaH(p, x){ return { rubrik: p + ' % är ' + tusen(x) + ' kr. Hur mycket är 100 %?' }.rubrik; }

/* ── TALREGLERNA (klartextens, överst i varje löv) ── */
// H1: "p % är x kr. Hur mycket är 100 %?". p är 3, 6, 7, 8 eller 9, eller 11–19 — aldrig ett steg (1, 2, 4, 5, 10, 20,
// 25, 50), mittraden används alltid. x = p · k, k heltal: p 3–9 → k = 3–12; p 11–19 → k = 2–6. 1 % = x/p = k.
// Svar: 100 % = 100 · k. Mallen bestämmer procenttalets slag: ental (3–9) eller tonår (11–19).
var H1_ENTAL = [3, 6, 7, 8, 9];
function radH1(x){ return uA(fragaH(x.p, x.x), [ hh(null, x.p, x.x, 1, KR) ]); }
function draH1(m){ return function(rnd){
  var ton = m.p > 10, p = ton ? hel(rnd, 11, 19) : ur(rnd, H1_ENTAL), k = ton ? hel(rnd, 2, 6) : hel(rnd, 3, 12);
  return { p: p, x: p * k, nyckel: p + ' % är ' + (p * k) };
}; }
// H2: p är 20, 30, 40, 60, 70, 80 eller 90 (50 % hör till H3). x = (p/10) · t, t heltal 3–70; 10 % = t. När t inte är
// ett jämnt tiotal är t högst 25. Svar: 100 % = 10 · t. När p = 20 får mittraden stå tom (facit visar 10 %-vägen).
// Mallen bestämmer t:s slag: ett jämnt tiotal (10–70) eller inte (3–25).
var H2_P = [20, 30, 40, 60, 70, 80, 90], H2_SMA = [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25];
function radH2(x){ return uA(fragaH(x.p, x.x), [ hh(null, x.p, x.x, 10, KR) ]); }
function draH2(m){ return function(rnd){
  var tiotal = (m.x / (m.p / 10)) % 10 === 0, t = tiotal ? 10 * hel(rnd, 1, 7) : ur(rnd, H2_SMA), p = ur(rnd, H2_P);
  return { p: p, x: p / 10 * t, nyckel: p + ' % är ' + (p / 10 * t) };
}; }
// H3: p är 25, 75, 20, 50, 40, 60 eller 80; steget är bråket (25 % = 1/4, 20 % = 1/5, 50 % = 1/2). 75 %: 25 % = x/3.
// 40, 60 och 80 %: 20 % = x/2, x/3, x/4. 25, 20 och 50 %: mittraden tom, 100 % = 4 · x, 5 · x, 2 · x. x är delbart med
// täljarens tal, så att steget är ett heltal. Steget är 3–60, eller ett jämnt tiotal 70–120 (Joachim 2026-11-28).
// Mallen bestämmer procenttalet.
var H3_STEG = { 25: 25, 75: 25, 20: 20, 50: 50, 40: 20, 60: 20, 80: 20 }, H3_MIN = 3, H3_TIOTAL_MAX = 120;
function radH3(x){ return uA(fragaH(x.p, x.x), [ hh(null, x.p, x.x, H3_STEG[x.p], KR) ]); }
function draH3(m){ return function(rnd){
  var n = m.p / H3_STEG[m.p], v = rnd() < 0.8 ? hel(rnd, H3_MIN, 60) : 10 * hel(rnd, 7, H3_TIOTAL_MAX / 10);
  return { p: m.p, x: n * v, nyckel: m.p + ' % är ' + (n * v) };
}; }

/* ── H4–H7: Joachims uppgifter (rubriken är uppgiftens text) ── */
function strackH(andel, text){
  var AF = window.SvgAlgebraFigur; if(!AF) return '';
  return AF.strackfigur({ helhet: '?', delar: [{ text: [andel + ' %', text], farg: 'bla', andel: andel }, { text: ' ', andel: 100 - andel }] });
}
var BANK_H = {
  H1: { namn: NAMN_H.H1, nod: H_ENPROCENT, rad: radH1, dra: draH1,
    mallar: [ { p: 7, x: 42 }, { p: 3, x: 36 }, { p: 6, x: 54 }, { p: 8, x: 56 }, { p: 9, x: 45 },
              { p: 7, x: 84 }, { p: 3, x: 33 }, { p: 11, x: 44 }, { p: 13, x: 39 }, { p: 18, x: 54 } ] },
  H2: { namn: NAMN_H.H2, nod: H_TIOPROCENT, rad: radH2, dra: draH2,
    mallar: [ { p: 30, x: 36 }, { p: 40, x: 64 }, { p: 70, x: 91 }, { p: 80, x: 120 }, { p: 90, x: 72 },
              { p: 60, x: 150 }, { p: 20, x: 34 }, { p: 30, x: 210 }, { p: 40, x: 200 }, { p: 70, x: 420 } ] },
  H3: { namn: NAMN_H.H3, nod: H_BRAK, rad: radH3, dra: draH3,
    mallar: [ { p: 75, x: 90 }, { p: 25, x: 45 }, { p: 20, x: 26 }, { p: 50, x: 55 }, { p: 40, x: 44 },
              { p: 60, x: 75 }, { p: 80, x: 64 }, { p: 75, x: 21 }, { p: 25, x: 120 }, { p: 80, x: 200 } ] },
  H4b: { namn: NAMN_H.H4b, nod: H_ENPROCENT, uppg: function(){ return [
    uA({ rubrik: 'En mobil säljs med 8 % rabatt. Rabatten är 160 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 8, 160, 1, KR) ])
  ]; } },
  H4c: { namn: NAMN_H.H4c, nod: H_TIOPROCENT, uppg: function(){ return [
    uA({ rubrik: 'En cykel säljs med 30 % rabatt. Rabatten är 750 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 30, 750, 10, KR) ]),
    uA({ rubrik: 'En ryggsäck säljs med 40 % rabatt. Rabatten är 180 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 40, 180, 10, KR) ])
  ]; } },
  H4: { namn: NAMN_H.H4, nod: H_BRAK, uppg: function(){ return [
    uA({ rubrik: 'Ett par jeans säljs med 25 % rabatt. Rabatten är 95 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 25, 95, 25, KR) ]),
    uA({ rubrik: 'Ett par hörlurar säljs med 15 % rabatt. Rabatten är 60 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 15, 60, 5, KR) ]),
    uA({ rubrik: 'Ett par skidor säljs med 35 % rabatt. Rabatten är 210 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 35, 210, 5, KR) ]),
    uA({ rubrik: 'En klocka säljs med 50 % rabatt. Rabatten är 275 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 50, 275, 50, KR) ]),
    uA({ rubrik: 'Ett tält säljs med 12 % rabatt. Rabatten är 96 kr. Vad är det ordinarie priset?' }.rubrik, [ hh(null, 12, 96, 4, KR) ])
  ]; } },
  // Delen är det som är kvar: stegraden och fjärde raden "Resten = ▢ − ▢ = ▢".
  H5: { namn: NAMN_H.H5, nod: HELA, uppg: function(){ return [
    uA({ rubrik: '20 % av eleverna i en klass har glasögon. Det är 7 elever. Hur många elever har inte glasögon?' }.rubrik, [ hRest(hh(null, 20, 7, 20, 'elever')) ]),
    uA({ rubrik: 'Leo har läst 40 % av en bok. Det är 96 sidor. Hur många sidor har han kvar att läsa?' }.rubrik, [ hRest(hh(null, 40, 96, 10, 'sidor')) ]),
    uA({ rubrik: '5 % av äggen i en leverans är trasiga. Det är 3 ägg. Hur många ägg är hela?' }.rubrik, [ hRest(hh(null, 5, 3, 5, 'ägg')) ]),
    uA({ rubrik: 'Ella har sparat 75 % av priset på en cykel. Hon har sparat 270 kr. Hur mycket fattas?' }.rubrik, [ hRest(hh(null, 75, 270, 25, KR)) ]),
    uA({ rubrik: '12 % av medlemmarna i en kör är tenorer. Det är 9 tenorer. Hur många medlemmar är inte tenorer?' }.rubrik, [ hRest(hh(null, 12, 9, 4, 'tenorer', 'medlemmar')) ]),
    uA({ rubrik: '60 % av platserna på en buss är upptagna. Det är 33 platser. Hur många platser är lediga?' }.rubrik, [ hRest(hh(null, 60, 33, 20, 'platser')) ]),
    uA({ rubrik: '35 % av eleverna på en skola cyklar till skolan. Det är 63 elever. Hur många elever cyklar inte?' }.rubrik, [ hRest(hh(null, 35, 63, 5, 'elever')) ]),
    uA({ rubrik: 'Sam har betalat 90 % av en telefon. Han har betalat 2 700 kr. Hur mycket har han kvar att betala?' }.rubrik, [ hRest(hh(null, 90, 2700, 10, KR)) ])
  ]; } },
  // Figurerna: stapeln från 0 % till 100 % (delStrip med hel, text och skala), stapeln i lika delar (delStrip med text)
  // och sträckan (strackfigur: den blå delen är procenttalet av sträckan, "?" över hela).
  H6b: { namn: NAMN_H.H6b, nod: H_TIOPROCENT, uppg: function(){ return [
    uA({ rubrik: 'Hur mycket är hela stapeln värd?' }.rubrik, [ figH(A.delStrip(10, [0, 1, 2, 3, 4, 5, 6], { text: { etikett: '56 kr' }.etikett })), hh(null, 70, 56, 10, KR) ])
  ]; } },
  H6: { namn: NAMN_H.H6, nod: H_BRAK, uppg: function(){ return [
    uA({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [ figH(A.delStrip(10, [], { hel: 20, text: { etikett: '15 cm' }.etikett, skala: true })), hh(null, 20, 15, 20, 'cm') ]),
    uA({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [ figH(A.delStrip(10, [], { hel: 60, text: { etikett: '48 m' }.etikett, skala: true })), hh(null, 60, 48, 20, 'm') ]),
    uA({ rubrik: 'Hur stor är trädgården?' }.rubrik, [ figH(A.delStrip(10, [], { hel: 35, text: { etikett: 'Potatis, 21 m²' }.etikett, skala: true })), hh(null, 35, 21, 5, 'm²') ]),
    uA({ rubrik: 'Hur mycket är hela stapeln?' }.rubrik, [ figH(A.delStrip(5, [0, 1], { text: { etikett: '18 liter' }.etikett })), hh(null, 40, 18, 20, 'liter') ]),
    uA({ rubrik: 'Hur lång är hela sträckan?' }.rubrik, [ figH(strackH(25, { etikett: '13 mm' }.etikett)), hh(null, 25, 13, 25, 'mm') ]),
    uA({ rubrik: 'Hur lång är hela sträckan?' }.rubrik, [ figH(strackH(15, { etikett: '27 mm' }.etikett)), hh(null, 15, 27, 5, 'mm') ]),
    uA({ rubrik: 'Hur stor är tomten?' }.rubrik, [ figH(A.delStrip(10, [], { hel: 80, text: { etikett: 'Skog, 1 200 m²' }.etikett, skala: true })), hh(null, 80, 1200, 20, 'm²') ])
  ]; } },
  // Flerval och tecknet med valrutan; nr 2 (H7b) med gruppens meningar; dagens nr 8 sant eller falskt för varje
  // påstående (Joachim 2026-12-22). H7b och H7c: dagens nr 2 och nr 1, 5, 6, som loggar på 10 %-steget och Procent som bråk.
  H7b: { namn: NAMN_H.H7b, nod: H_TIOPROCENT, uppg: function(){ return [
    uM({ rubrik: '30 % av en summa är 21 kr. Två elever räknar ut hela summan.' }.rubrik,
       [ valH(['A Ola', 'B Mia', 'C Båda'], 'A Ola', { fraga: 'Vem har räknat rätt?' }.fraga) ],
       [ { fraga: 'Ola: 30 % = 21 kr, 10 % = 21/3 = 7 kr, 100 % = 10 · 7 = 70 kr' }.fraga,
         { fraga: 'Mia: 30 % = 21 kr, 100 % = 30 · 21 = 630 kr' }.fraga ])
  ]; } },
  H7c: { namn: NAMN_H.H7c, nod: H_BRAK, uppg: function(){ return [
    uA({ rubrik: '20 % av ett tal är 14. Vilket är talet?' }.rubrik, [ valH(['A 2,8', 'B 28', 'C 70', 'D 280'], 'C 70') ]),
    uA({ rubrik: 'En jacka säljs med 60 % rabatt. Rabatten är 84 kr. Vad är det ordinarie priset?' }.rubrik, [
      valH(['A 140 kr', 'B 144 kr', 'C 210 kr', 'D 56 kr'], 'A 140 kr') ]),
    uA({ rubrik: '25 % av bollarna i en låda är röda. Det är 9 bollar. Hur många bollar är inte röda?' }.rubrik, [
      valH(['A 36', 'B 27', 'C 34', 'D 225'], 'B 27') ])
  ]; } },
  H7: { namn: NAMN_H.H7, nod: H_JAMFOR, uppg: function(){ return [
    uA({ rubrik: 'Vilket påstående stämmer?' }.rubrik, [
      valH(['A Om 25 % är 30 kr är 100 % 120 kr.', 'B Om 10 % är 6 kr är 100 % 16 kr.', 'C Om 4 % är 8 kr är 100 % 32 kr.'], 'A Om 25 % är 30 kr är 100 % 120 kr.') ]),
    uA({ rubrik: 'Vilket hela är störst?' }.rubrik, [ valH(['A 5 % är 7 kr', 'B 40 % är 60 kr', 'C 75 % är 105 kr'], 'B 40 % är 60 kr') ]),
    uA(RHL.tecken, [ valH(['<', '=', '>'], '=', { fraga: 'Talet där 20 % är 18  □  Talet där 30 % är 27' }.fraga) ]),
    uA({ rubrik: 'Sant eller falskt?' }.rubrik, [
      valH(SF, 'Sant', { fraga: 'Om 50 % är 35 kr är 100 % 70 kr.' }.fraga), valH(SF, 'Sant', { fraga: 'Om 75 % är 33 kr är 100 % 44 kr.' }.fraga),
      valH(SF, 'Falskt', { fraga: 'Om 20 % är 9 kr är 100 % 180 kr.' }.fraga) ])
  ]; } }
};
BANK_H.H1.mallar.forEach(function(m){ m.nyckel = m.p + ' % är ' + m.x; });
BANK_H.H2.mallar.forEach(function(m){ m.nyckel = m.p + ' % är ' + m.x; });
BANK_H.H3.mallar.forEach(function(m){ m.nyckel = m.p + ' % är ' + m.x; });
var ORDNING_H = ['H1', 'H2', 'H3', 'H4', 'H4b', 'H4c', 'H5', 'H6', 'H6b', 'H7', 'H7b', 'H7c'];
Object.keys(BANK_H).forEach(function(id){ BANK[id] = BANK_H[id]; });

/* ═══ GRENEN "FÖRÄNDRING" (avsnitt 5, order Joachim 2026-12-18): löven F1–F6 ═══════════════════════════════════════
   Källa: doc/innehall/ak8-procent-moment4-forandring.md, avsnittet "Procent – metodträning, grenen Förändring" (facit
   kontrollräknat av ramverkschatten 2026-12-18), ordagrant; hakparenteserna står inte här. Samma form som Det hela
   (H1–H7). Svarsraderna är bladens (blad-k4-d1-forandring.js, TYPER): F1 och F4 "Förändringen = ▢ − ▢ = ▢" och Andelens
   rad; F2 och F5 Delens stegrad och kombinationsraden (F5 en gång per förändring, a och b); F3 Andelens rad, vid "mer"
   först "Skillnaden = ▢ − ▢ = ▢"; F6 flerval och sant/falskt. F1–F5 får NYA TAL EFTER BANKEN (NyaTal.medTalregel):
   mallen först, med lika stor chans; mallen bestämmer slaget (riktningen, det ursprungliga värdets klass, steget eller
   frågan) och lövets talregel nedan drar talen. Inga nya tal ger ett par (från, till), en andel eller en del (H, p %)
   som finns i bladen 1–6 A och B eller i testet (FORBJUDNA, ur samma generator som bladen). F6 har bara författade
   uppgifter. Mastery: lövet för sitt moment (se nedan, 2026-12-22) i kapitel 4:s store. F i åk 7 (grenens och lövens
   roll), kärna i åk 8. */
var NAMN_F = {
  F1: { namn: 'Procentuell förändring' }.namn,
  F2: { namn: 'Nytt värde i två steg' }.namn,
  F3: { namn: 'Mer än 100 %' }.namn,
  F4: { namn: 'Förändring över 100 %' }.namn,
  F5: { namn: 'Upprepade förändringar steg för steg' }.namn,
  F6: { namn: 'Jämföra och hitta felet' }.namn,
  F6b: { namn: 'Jämföra och hitta felet' }.namn,
  F6c: { namn: 'Jämföra och hitta felet' }.namn
};
var GREN_F = { namn: 'Förändring' }.namn, FORANDRING = 'proc-forandring:rakna';
/* FÖRÄNDRING I K1-FORMATET (order Joachim 2026-12-22): ett löv per moment (blad-k4-forandring-moment.js). F1 hör till
   Procentuell förändring och loggar på proc-forandring:rakna, F2 och F5 till Nytt värde (proc-nyttvarde:rakna), F3 och F4
   till Mer än 100 % (proc-overhundra:rakna). F6:s uppgifter fördelas efter innehåll (innehållsfilen
   doc/innehall/ak8-procent-moment4-forandring-k1.md, beslut 3) och loggar på sitt moments löv: F6 (dagens nr 1, 4, 5)
   Procentuell förändring, F6b (nr 3, 7, 8) Nytt värde, F6c (nr 2, 6) Mer än 100 %. F6 behåller sitt löv-id, så att
   loggen från dagens F6 (som stannar på proc-forandring:rakna) färgar samma löv. Uppgifterna och talreglerna
   oförändrade. FORBJUDNA ur bladen 1–3 A och B och de tre testen i blad-k4-forandring-moment.js (dagens alla nycklar
   och de nya uppgifternas). */
var NYTTVARDE = 'proc-nyttvarde:rakna', OVERHUNDRA = 'proc-overhundra:rakna';
function FT(){ return window.BLAD_K4_D1_FORANDRING.TYPER; }
// Paren, andelarna och delarna i bladen och testen (nyckel "par min max", "andel del hela", "del H p").
var FORBJUDNA = (function(){ var s = {}; [
  'andel 10 40', 'andel 100 250', 'andel 100 80', 'andel 102 300', 'andel 103 50', 'andel 11 20', 'andel 110 55',
  'andel 112 50', 'andel 114 150', 'andel 114 200', 'andel 116 200', 'andel 1185 500', 'andel 12 120',
  'andel 120 150', 'andel 120 250', 'andel 126 600', 'andel 126 700', 'andel 128 160', 'andel 13 50',
  'andel 135 150', 'andel 138 92', 'andel 14 50', 'andel 143 50', 'andel 144 400', 'andel 1440 500', 'andel 15 150',
  'andel 15 60', 'andel 150 100', 'andel 150 250', 'andel 150 50', 'andel 1520 800', 'andel 1610 700',
  'andel 170 85', 'andel 171 300', 'andel 18 20', 'andel 20 200', 'andel 20 80', 'andel 200 250', 'andel 210 250',
  'andel 24 120', 'andel 26 50', 'andel 264 600', 'andel 266 14', 'andel 285 500', 'andel 297 900', 'andel 30 150',
  'andel 30 250', 'andel 30 30', 'andel 31 25', 'andel 322 700', 'andel 332 400', 'andel 34 200', 'andel 34 25',
  'andel 342 18', 'andel 35 35', 'andel 350 700', 'andel 368 800', 'andel 39 25', 'andel 40 250', 'andel 44 50',
  'andel 474 600', 'andel 48 120', 'andel 48 80', 'andel 49 50', 'andel 5 125', 'andel 5 25', 'andel 50 125',
  'andel 51 150', 'andel 52 200', 'andel 536 800', 'andel 55 250', 'andel 567 300', 'andel 580 250', 'andel 6 60',
  'andel 60 150', 'andel 60 250', 'andel 635 500', 'andel 64 160', 'andel 648 400', 'andel 70 50', 'andel 74 20',
  'andel 75 250', 'andel 78 25', 'andel 8 80', 'andel 80 40', 'andel 810 300', 'andel 82 50', 'andel 822 600',
  'andel 84 200', 'andel 84 300', 'andel 84 700', 'andel 85 85', 'andel 87 300', 'andel 88 160', 'andel 95 250',
  'andel 99 75', 'del 1000 15', 'del 1020 20', 'del 1080 20', 'del 1100 10', 'del 1120 10', 'del 120 50',
  'del 1200 10', 'del 12000 4', 'del 1210 10', 'del 1280 10', 'del 1400 20', 'del 1600 20', 'del 1680 10',
  'del 180 5', 'del 1900 20', 'del 2000 10', 'del 2000 20', 'del 20000 5', 'del 2100 10', 'del 2100 20',
  'del 2200 10', 'del 2280 10', 'del 230 40', 'del 2310 20', 'del 2400 20', 'del 2520 20', 'del 2800 10',
  'del 2800 20', 'del 300 16', 'del 300 2', 'del 300 25', 'del 320 20', 'del 3360 10', 'del 350 30', 'del 380 15',
  'del 390 30', 'del 400 20', 'del 460 40', 'del 480 15', 'del 480 35', 'del 520 35', 'del 550 70', 'del 600 10',
  'del 600 4', 'del 660 10', 'del 700 10', 'del 700 25', 'del 700 40', 'del 710 40', 'del 760 75', 'del 80 50',
  'del 800 14', 'del 800 16', 'del 850 20', 'del 875 20', 'del 900 10', 'del 900 18', 'del 900 20', 'del 990 10',
  'par 100 250', 'par 116 200', 'par 120 125', 'par 120 144', 'par 120 150', 'par 125 175', 'par 129 300',
  'par 130 250', 'par 14 280', 'par 148 200', 'par 150 165', 'par 150 250', 'par 150 264', 'par 150 270',
  'par 150 285', 'par 160 288', 'par 18 360', 'par 180 200', 'par 198 300', 'par 20 25', 'par 20 38', 'par 200 234',
  'par 210 250', 'par 213 300', 'par 215 500', 'par 216 300', 'par 24 50', 'par 25 59', 'par 250 280', 'par 250 305',
  'par 250 310', 'par 250 345', 'par 250 400', 'par 250 450', 'par 250 460', 'par 250 830', 'par 256 400',
  'par 30 60', 'par 300 1110', 'par 300 867', 'par 35 70', 'par 36 50', 'par 37 50', 'par 40 120', 'par 40 50',
  'par 400 1048', 'par 432 800', 'par 50 153', 'par 50 162', 'par 50 200', 'par 50 99', 'par 500 1135',
  'par 500 1940', 'par 55 165', 'par 574 700', 'par 60 66', 'par 60 75', 'par 600 1422', 'par 600 726',
  'par 600 864', 'par 603 900', 'par 700 1022', 'par 700 1050', 'par 72 120', 'par 72 160', 'par 72 80',
  'par 75 174', 'par 80 100', 'par 80 128', 'par 80 180', 'par 800 1336', 'par 800 2320', 'par 84 200', 'par 85 170',
  'par 85 255', 'par 86 200', 'par 90 150', 'par 92 230', 'par 96 160', 'par 99 150'
].forEach(function(k){ s[k] = 1; }); return s; })();
function forbjuden(k){ return !!FORBJUDNA[k]; }
// Steget i Delens stegrad (F2:s talregel, facitvägen): 25 och 75 % → 25 %, jämna tiotal → 10 %, 5, 15 … → 5 %, annars 1 %.
function stegF(p){ return p === 25 || p === 75 ? 25 : p % 10 === 0 ? 10 : p % 5 === 0 ? 5 : 1; }
/* Uppgiftstexterna (mallarna, ordagrant ur klartexten — bara talen byts). */
var TF = {
  hojts:  function(u, n){ return { rubrik: 'Från ' + tusen(u) + ' kr till ' + tusen(n) + ' kr. Hur många procent har priset höjts?' }.rubrik; },
  sankts: function(u, n){ return { rubrik: 'Från ' + tusen(u) + ' kr till ' + tusen(n) + ' kr. Hur många procent har priset sänkts?' }.rubrik; },
  hojs:   function(sak, H, p){ return { rubrik: 'En ' + sak + ' kostar ' + tusen(H) + ' kr. Priset höjs med ' + p + ' %. Vad blir det nya priset?' }.rubrik; },
  sanks:  function(sak, H, p){ return { rubrik: 'En ' + sak + ' kostar ' + tusen(H) + ' kr. Priset sänks med ' + p + ' %. Vad blir det nya priset?' }.rubrik; },
  av:     function(a, b){ return { rubrik: 'Hur många procent är ' + tusen(a) + ' av ' + tusen(b) + '?' }.rubrik; },
  mer:    function(a, b){ return { rubrik: 'Hur många procent mer är ' + tusen(a) + ' än ' + tusen(b) + '?' }.rubrik; },
  hh: function(H, p1, p2){ return { rubrik: 'En vara kostar ' + tusen(H) + ' kr. Priset höjs med ' + p1 + ' %, och sedan höjs det nya priset med ' + p2 + ' %. Vad kostar varan efter a) den första och b) den andra förändringen?' }.rubrik; },
  hs: function(H, p1, p2){ return { rubrik: 'En vara kostar ' + tusen(H) + ' kr. Priset höjs med ' + p1 + ' %, och sedan sänks det nya priset med ' + p2 + ' %. Vad kostar varan efter a) den första och b) den andra förändringen?' }.rubrik; },
  sh: function(H, p1, p2){ return { rubrik: 'En vara kostar ' + tusen(H) + ' kr. Priset sänks med ' + p1 + ' %, och sedan höjs det nya priset med ' + p2 + ' %. Vad kostar varan efter a) den första och b) den andra förändringen?' }.rubrik; },
  ss: function(H, p1, p2){ return { rubrik: 'En vara kostar ' + tusen(H) + ' kr. Priset sänks med ' + p1 + ' %, och sedan sänks det nya priset med ' + p2 + ' %. Vad kostar varan efter a) den första och b) den andra förändringen?' }.rubrik; }
};

/* ── TALREGLERNA (klartextens, överst i varje löv) ── */
// F1 och F4: det ursprungliga värdets klass — förlänga (20, 25, 50), förkorta (jämna hundratal 200–1 200 utom 1 000),
// förkorta och sedan förlänga (40, 60, 75, 80, 120, 125, 150, 160, 250). Klassen "förenkla" (högst 96, enklaste
// formens nämnare 2, 4, 5 eller 10) har ingen mall i banken och dras inte.
var F1_FORL = [20, 25, 50], F1_KOMB = [40, 60, 75, 80, 120, 125, 150, 160, 250];
var F1_FORK = [200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200];
function klassF1(u){ return F1_FORL.indexOf(u) >= 0 ? 'forl' : F1_KOMB.indexOf(u) >= 0 ? 'komb' : F1_FORK.indexOf(u) >= 0 ? 'fork' : null; }
// Bråket i andra rutan, som facit: hundradelarna vid förlänga och förkorta, enklaste formen vid förkorta och förlänga.
function mellanF(c, u){ if(klassF1(u) !== 'komb') return rund(100 * c / u) + '/100'; var s = sgd(c, u); return (c / s) + '/' + (u / s); }
function radF1(x){
  var T = FT(), upp = x.n > x.u, c = Math.abs(x.n - x.u);
  return uA(upp ? TF.hojts(x.u, x.n) : TF.sankts(x.u, x.n),
            [ T.fr(T.ORD.forandringen, Math.max(x.u, x.n), Math.min(x.u, x.n)), T.andel(c, x.u, mellanF(c, x.u), { forts: true }) ]);
}
/* F1: förändringen c = n − u (u − n vid sänkning) är 3 eller mer och 4–99 % av u (vid sänkning högst 60 %), c/u går
   att skriva i hundradelar (procenttalet ett heltal), och procenttalet är aldrig 25, 50 eller 75. Mallen bestämmer
   riktningen och u:s klass. */
var F1_ALDRIG = [25, 50, 75];
function draF1(m){ return function(rnd){
  var upp = m.n > m.u, kl = klassF1(m.u), u = ur(rnd, kl === 'forl' ? F1_FORL : kl === 'komb' ? F1_KOMB : F1_FORK);
  var p = hel(rnd, 4, upp ? 99 : 60), c = u * p / 100;
  if(c !== Math.round(c) || c < 3 || F1_ALDRIG.indexOf(p) >= 0) return null;
  var n = upp ? u + c : u - c;
  if(forbjuden('par ' + Math.min(u, n) + ' ' + Math.max(u, n))) return null;
  return { u: u, n: n, nyckel: u + ' → ' + n };
}; }
// F4: som F1, men förändringen är större än u (101–299 %), aldrig exakt 200 %. Bara höjningar (c > u).
function draF4(m){ return function(rnd){
  var kl = klassF1(m.u), u = ur(rnd, kl === 'forl' ? F1_FORL : kl === 'komb' ? F1_KOMB : F1_FORK);
  var p = hel(rnd, 101, 299), c = u * p / 100;
  if(c !== Math.round(c) || p === 200) return null;
  var n = u + c;
  if(forbjuden('par ' + u + ' ' + n)) return null;
  return { u: u, n: n, nyckel: u + ' → ' + n };
}; }
/* F2: "En vara kostar H kr. Priset höjs (sänks) med p %. Vad blir det nya priset?" Delen följer sjuans talregler för
   stegraden: facitvägens steg 1, 5, 10 eller 25 % (stegF) ger ett heltal, och delen är ett heltal; det nya värdet
   H + delen eller H − delen. Mallen bestämmer varan, riktningen och stegets slag; p dras inom slaget, H är 200–1 200 kr
   i jämna tiotal (bankens band). */
var F2_P = { 1: [2, 3, 4, 6, 7, 8, 9, 11, 12], 5: [5, 15, 35, 45, 55, 65], 10: [20, 30, 40, 60, 70, 80, 90], 25: [25, 75] };
function radF2(x){
  var T = FT(), A = x.H * x.p / 100;
  return uA(x.upp ? TF.hojs(x.sak, x.H, x.p) : TF.sanks(x.sak, x.H, x.p),
            [ T.tva(x.H, x.p, stegF(x.p), T.E.kr, x.upp ? '+' : '−', x.H, A) ]);
}
function draF2(m){ return function(rnd){
  var s = stegF(m.p), p = ur(rnd, F2_P[s]), H = 10 * hel(rnd, 20, 120), A = H * p / 100, v = H * s / 100;
  if(v !== Math.round(v) || A !== Math.round(A)) return null;
  if(forbjuden('del ' + H + ' ' + p)) return null;
  return { sak: m.sak, H: H, p: p, upp: m.upp, nyckel: H + ' ' + (m.upp ? '+' : '−') + p };   // varan hör inte till nyckeln
}; }
/* F3: "Hur många procent är a av b?" eller "Hur många procent mer är a än b?", a > b; a/b är 101–300 %, aldrig 150,
   200 eller 300 %, och a/b skrivs i hundradelar: b är 20, 25, 50 eller ett jämnt hundratal 200–1 200 utom 1 000.
   Mallen bestämmer frågan. */
var F3_B = F1_FORL.concat(F1_FORK);
var F3_ALDRIG = [150, 200, 300];
function radF3(x){
  var T = FT(), P = rund(100 * x.a / x.b);
  if(!x.mer) return uA(TF.av(x.a, x.b), [ T.andel(x.a, x.b, P + '/100') ]);
  return uA(TF.mer(x.a, x.b), [ T.fr(T.ORD.skillnaden, x.a, x.b), T.andel(x.a - x.b, x.b, (P - 100) + '/100', { forts: true }) ]);
}
function draF3(m){ return function(rnd){
  var b = ur(rnd, F3_B), P = hel(rnd, 101, 300);
  if(F3_ALDRIG.indexOf(P) >= 0) return null;
  var a = b * P / 100;
  if(a !== Math.round(a) || forbjuden('par ' + b + ' ' + a) || forbjuden('andel ' + a + ' ' + b)) return null;
  return { a: a, b: b, mer: m.mer, nyckel: (m.mer ? 'mer ' : 'av ') + a + ' / ' + b };
}; }
/* F5: två förändringar efter varandra; den andra räknas på det nya priset. Båda stegen följer F2:s talregler, och
   priset efter det första steget är ett heltal. Mallen bestämmer procenten och riktningarna; H är 300–1 700 kr i jämna
   tiotal (bankens band). */
function radF5(x){
  var T = FT(), d1 = x.H * x.p1 / 100, H1 = x.u1 ? x.H + d1 : x.H - d1, d2 = H1 * x.p2 / 100;
  var text = (x.u1 ? (x.u2 ? TF.hh : TF.hs) : (x.u2 ? TF.sh : TF.ss))(x.H, x.p1, x.p2);
  return uA(text, [ T.tva(x.H, x.p1, stegF(x.p1), T.E.kr, x.u1 ? '+' : '−', x.H, d1),
                    T.tva(H1, x.p2, stegF(x.p2), T.E.kr, x.u2 ? '+' : '−', H1, d2) ]);
}
function draF5(m){ return function(rnd){
  var H = 10 * hel(rnd, 30, 170), s1 = stegF(m.p1), s2 = stegF(m.p2);
  var d1 = H * m.p1 / 100, H1 = m.u1 ? H + d1 : H - d1;
  if(H * s1 / 100 !== Math.round(H * s1 / 100) || d1 !== Math.round(d1)) return null;
  if(H1 * s2 / 100 !== Math.round(H1 * s2 / 100) || H1 * m.p2 / 100 !== Math.round(H1 * m.p2 / 100)) return null;
  if(forbjuden('del ' + H + ' ' + m.p1) || forbjuden('del ' + H1 + ' ' + m.p2)) return null;
  return { H: H, p1: m.p1, u1: m.u1, p2: m.p2, u2: m.u2, nyckel: H + ' ' + (m.u1 ? '+' : '−') + m.p1 + ' ' + (m.u2 ? '+' : '−') + m.p2 };
}; }

/* ── F6, F6b, F6c: Joachims uppgifter (flerval och sant/falskt, svaren i olika ordning), fördelade på momenten ── */
function altF(lista){ return lista; }
var BANK_F = {
  F1: { namn: NAMN_F.F1, nod: FORANDRING, rad: radF1, dra: draF1,
    mallar: [ { u: 25, n: 38 }, { u: 50, n: 46 }, { u: 500, n: 790 }, { u: 500, n: 260 }, { u: 125, n: 200 },
              { u: 150, n: 105 }, { u: 250, n: 430 }, { u: 150, n: 81 }, { u: 60, n: 78 }, { u: 250, n: 180 } ] },
  F2: { namn: NAMN_F.F2, nod: NYTTVARDE, rad: radF2, dra: draF2,
    mallar: [ { sak: 'cykel', H: 210, p: 40, upp: true }, { sak: 'lampa', H: 800, p: 40, upp: false },
              { sak: 'mössa', H: 700, p: 8, upp: true }, { sak: 'kamera', H: 1200, p: 12, upp: false },
              { sak: 'stol', H: 340, p: 5, upp: true }, { sak: 'lampa', H: 400, p: 25, upp: false },
              { sak: 'vas', H: 1020, p: 25, upp: true }, { sak: 'ryggsäck', H: 1140, p: 15, upp: false },
              { sak: 'kamera', H: 200, p: 6, upp: true }, { sak: 'keps', H: 400, p: 65, upp: false } ] },
  F3: { namn: NAMN_F.F3, nod: OVERHUNDRA, rad: radF3, dra: draF3,
    mallar: [ { a: 1491, b: 700, mer: false }, { a: 2394, b: 900, mer: false }, { a: 2280, b: 800, mer: false },
              { a: 1086, b: 600, mer: false }, { a: 1080, b: 900, mer: true }, { a: 2112, b: 800, mer: true },
              { a: 596, b: 200, mer: true }, { a: 332, b: 200, mer: true } ] },
  F4: { namn: NAMN_F.F4, nod: OVERHUNDRA, rad: radF1, dra: draF4,
    mallar: [ { u: 20, n: 58 }, { u: 50, n: 173 }, { u: 200, n: 702 }, { u: 600, n: 1830 }, { u: 120, n: 432 },
              { u: 40, n: 132 }, { u: 20, n: 48 }, { u: 300, n: 615 } ] },
  F5: { namn: NAMN_F.F5, nod: NYTTVARDE, rad: radF5, dra: draF5,
    mallar: [ { H: 1500, p1: 10, u1: true, p2: 10, u2: false }, { H: 1600, p1: 10, u1: false, p2: 10, u2: true },
              { H: 1300, p1: 20, u1: true, p2: 10, u2: false }, { H: 320, p1: 25, u1: false, p2: 20, u2: true },
              { H: 1500, p1: 20, u1: true, p2: 20, u2: false }, { H: 1300, p1: 10, u1: false, p2: 10, u2: false },
              { H: 1700, p1: 10, u1: true, p2: 20, u2: true }, { H: 440, p1: 20, u1: false, p2: 25, u2: true } ] },
  F6: { namn: NAMN_F.F6, nod: FORANDRING, uppg: function(){ var T = FT(), val = T.val, SF = T.SF; return [
    uA({ rubrik: 'Ett pris höjs från 120 kr till 150 kr. Hur många procent har priset höjts?' }.rubrik, [
      val([{ alt: 'A 20 %' }.alt, { alt: 'B 25 %' }.alt, { alt: 'C 30 %' }.alt, { alt: 'D 125 %' }.alt], 'B 25 %') ]),
    uM({ rubrik: 'Ett pris sänks från 200 kr till 150 kr. Två elever räknar ut sänkningen i procent.' }.rubrik,
       [ val([{ alt: 'A Ola' }.alt, { alt: 'B Mia' }.alt, { alt: 'C Båda' }.alt], 'A Ola', { fraga: { fraga: 'Vem har räknat rätt?' }.fraga }) ],
       [ { fraga: 'Ola: 50/200 = 1/4 = 25 %' }.fraga, { fraga: 'Mia: 50/150 = 1/3 ≈ 33 %' }.fraga ]),
    uA({ rubrik: 'Vilken höjning är störst i procent?' }.rubrik, [
      val([{ alt: 'A Från 40 kr till 52 kr' }.alt, { alt: 'B Från 200 kr till 240 kr' }.alt, { alt: 'C Från 500 kr till 560 kr' }.alt], 'A Från 40 kr till 52 kr') ])
  ]; } },
  F6b: { namn: NAMN_F.F6b, nod: NYTTVARDE, uppg: function(){ var T = FT(), val = T.val, SF = T.SF; return [
    uA({ rubrik: 'Sant eller falskt? Om ett pris höjs med 10 % och sedan sänks med 10 % blir det lika högt som från början.' }.rubrik, [
      val(SF, SF[1]) ]),
    uA({ rubrik: 'Ett pris höjs med 20 % och sedan med 20 % till. Hur många procent har priset höjts totalt? Pröva med 100 kr.' }.rubrik, [
      val([{ alt: 'A 40 %' }.alt, { alt: 'B 44 %' }.alt, { alt: 'C 20 %' }.alt], 'B 44 %') ]),
    uA({ rubrik: 'Ett pris höjs med 50 %. Hur många procent ska det nya priset sänkas för att bli som förut? Pröva med 100 kr.' }.rubrik, [
      val([{ alt: 'A 50 %' }.alt, { alt: 'B 150 %' }.alt, { alt: 'C 100 %' }.alt, { alt: 'D ungefär 33 %' }.alt], 'D ungefär 33 %') ])
  ]; } },
  F6c: { namn: NAMN_F.F6c, nod: OVERHUNDRA, uppg: function(){ var T = FT(), val = T.val, SF = T.SF; return [
    uA({ rubrik: 'Ett antal ökar från 30 till 90. Hur många procent har antalet ökat?' }.rubrik, [
      val([{ alt: 'A 60 %' }.alt, { alt: 'B 300 %' }.alt, { alt: 'C 200 %' }.alt, { alt: 'D 67 %' }.alt], 'C 200 %') ]),
    uA({ rubrik: 'Sant eller falskt? Om ett antal fördubblas har det ökat med 200 %.' }.rubrik, [ val(SF, SF[1]) ])
  ]; } }
};
BANK_F.F1.mallar.forEach(function(m){ m.nyckel = m.u + ' → ' + m.n; });
BANK_F.F4.mallar.forEach(function(m){ m.nyckel = m.u + ' → ' + m.n; });
BANK_F.F2.mallar.forEach(function(m){ m.nyckel = m.H + ' ' + (m.upp ? '+' : '−') + m.p; });
BANK_F.F3.mallar.forEach(function(m){ m.nyckel = (m.mer ? 'mer ' : 'av ') + m.a + ' / ' + m.b; });
BANK_F.F5.mallar.forEach(function(m){ m.nyckel = m.H + ' ' + (m.u1 ? '+' : '−') + m.p1 + ' ' + (m.u2 ? '+' : '−') + m.p2; });
var ORDNING_F = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F6b', 'F6c'];
Object.keys(BANK_F).forEach(function(id){ BANK[id] = BANK_F[id]; });

/* ═══ GRENEN "PROCENTENHETER" (avsnitt 6, order Joachim 2026-12-18): löven E1–E6 ═══════════════════════════════════
   Källa: doc/innehall/ak8-procent-moment5-procentenheter.md, avsnittet "Procent – metodträning, grenen Procentenheter"
   (facit kontrollräknat av ramverkschatten 2026-12-18), ordagrant; hakparenteserna står inte här. Samma form som
   Förändring (F1–F6). Svarsraderna är bladens (blad-k4-d1-procentenheter.js, TYPER): E1 och E2 "Skillnaden = ▢ − ▢ = ▢"
   och Andelens rad; E3 "Förändringen = ▢ − ▢ = ▢ procentenheter" och Andelens rad; E5 Andelens rad två gånger med
   etikett ("A:", "B:") och "Skillnaden = ▢ − ▢ = ▢ procentenheter", baklänges "▢ − ▢ = ▢ %" eller "▢ + ▢ = ▢ %";
   E4 och E6 välj ord, flerval med ett rätt svar och sant/falskt. E1, E2, E3 och E5 får NYA TAL EFTER BANKEN
   (NyaTal.medTalregel): mallen först, med lika stor chans; mallen bestämmer slaget (texten och riktningen, det hela
   klass, de två talens förhållande, uppgiftens typ) och lövets talregel nedan drar talen. Inga nya tal ger ett par,
   en andel, en del eller en baklänges räknad andel som finns i bladen 1–6 A och B eller i testet (FORBJUDNA_E, ur samma
   generator som bladen). E4 och E6 har bara författade uppgifter. Mastery: lövet för sitt moment (se nedan, 2026-12-21)
   i kapitel 4:s store. F i åk 7, kärna i åk 8. */
var NAMN_E = {
  E1: { namn: 'Jämför med procent' }.namn,
  E2: { namn: 'Åt båda hållen' }.namn,
  E3: { namn: 'Procentenheter och procent' }.namn,
  E4: { namn: 'Procent eller procentenheter' }.namn,
  E5: { namn: 'Andelen först, och baklänges' }.namn,
  E6: { namn: 'Jämföra andelar och hitta felet' }.namn
};
var GREN_E = { namn: 'Procentenheter' }.namn, PROCENTENHETER = 'proc-procentenheter:rakna';
/* PROCENTENHETER I K1-FORMATET (order Joachim 2026-12-21): ett löv per moment. E1–E2 hör till Jämför med procent och
   loggar på proc-jamfor:rakna, E3–E5 på proc-procentenheter:rakna och E6 (Jämföra andelar) på proc-jamforandelar:rakna.
   Uppgifterna och talreglerna oförändrade. FORBJUDNA_E ur bladen 1–3 A och B och de tre testen i
   blad-k4-procentenheter-moment.js (samma generator; dagens alla nycklar och de nya uppgifternas). */
var JAMFOR = 'proc-jamfor:rakna', JAMFORANDELAR = 'proc-jamforandelar:rakna';
function ET(){ return window.BLAD_K4_D1_PROCENTENHETER.TYPER; }
// Paren, andelarna, delarna och de baklänges räknade andelarna i bladen och testen ("par min max", "andel del hela",
// "del H p", "bak före tecken förändring").
var FORBJUDNA_E = (function(){ var s = {}; [
  'andel 0.3 1.5', 'andel 0.8 4', 'andel 10 50', 'andel 100 400', 'andel 100 500', 'andel 104 160',
  'andel 105 150', 'andel 105 300', 'andel 108 600', 'andel 108 900', 'andel 11 44', 'andel 11 55',
  'andel 117 300', 'andel 12 20', 'andel 12 50', 'andel 12 60', 'andel 12 8', 'andel 120 1200',
  'andel 120 200', 'andel 120 500', 'andel 125 250', 'andel 13 25', 'andel 13 65', 'andel 130 500',
  'andel 132 300', 'andel 14 20', 'andel 14 35', 'andel 14 50', 'andel 14 56', 'andel 14 70',
  'andel 15 25', 'andel 15 75', 'andel 156 400', 'andel 16 160', 'andel 16 64', 'andel 16 80',
  'andel 162 600', 'andel 165 1100', 'andel 17 50', 'andel 17 68', 'andel 17 85', 'andel 175 700',
  'andel 186 200', 'andel 19 76', 'andel 19 95', 'andel 2 50', 'andel 200 200', 'andel 200 400',
  'andel 21 25', 'andel 21 30', 'andel 21 70', 'andel 215 500', 'andel 216 600', 'andel 22 50',
  'andel 23 50', 'andel 23 92', 'andel 232 400', 'andel 234 300', 'andel 234 900', 'andel 24 120',
  'andel 24 160', 'andel 24 25', 'andel 240 250', 'andel 252 300', 'andel 272 800', 'andel 273 700',
  'andel 276 300', 'andel 28 40', 'andel 282 600', 'andel 294 600', 'andel 3 10', 'andel 3 20',
  'andel 3 25', 'andel 3 5', 'andel 3 50', 'andel 300 200', 'andel 300 500', 'andel 315 900',
  'andel 318 600', 'andel 32 200', 'andel 320 400', 'andel 330 1100', 'andel 336 800', 'andel 34 50',
  'andel 34 68', 'andel 348 600', 'andel 352 800', 'andel 36 300', 'andel 36 40', 'andel 360 600',
  'andel 371 700', 'andel 372 200', 'andel 376 800', 'andel 387 900', 'andel 392 700', 'andel 4 40',
  'andel 4 80', 'andel 40 160', 'andel 40 200', 'andel 400 400', 'andel 400 800', 'andel 440 800',
  'andel 441 700', 'andel 452 400', 'andel 464 800', 'andel 470 500', 'andel 48 400', 'andel 495 1100',
  'andel 50 200', 'andel 50 250', 'andel 52 400', 'andel 531 900', 'andel 560 800', 'andel 6 20',
  'andel 6 24', 'andel 6 30', 'andel 6 50', 'andel 600 1200', 'andel 63 150', 'andel 63 90',
  'andel 68 400', 'andel 7 28', 'andel 7 50', 'andel 7 70', 'andel 70 500', 'andel 72 120',
  'andel 72 200', 'andel 72 80', 'andel 728 800', 'andel 78 120', 'andel 8 10', 'andel 8 20',
  'andel 8 32', 'andel 80 200', 'andel 85 250', 'andel 87 150', 'andel 882 900', 'andel 9 12',
  'andel 9 36', 'andel 9 45', 'andel 9 90', 'andel 90 60', 'andel 92 200', 'andel 96 120',
  'andel 96 150', 'andel 96 160', 'bak 15 − 9', 'bak 20 + 11', 'bak 20 + 3', 'bak 21 + 4',
  'bak 25 + 2', 'bak 25 − 7', 'bak 30 − 6', 'del 100 35', 'del 120 35', 'del 120 45',
  'del 120 75', 'del 16 25', 'del 180 30', 'del 20 20', 'del 20 60', 'del 230 70',
  'del 24 25', 'del 240 35', 'del 25 80', 'del 250 20', 'del 290 20', 'del 30 70',
  'del 30 80', 'del 32 50', 'del 36 25', 'del 390 40', 'del 40 10', 'del 40 70',
  'del 40 75', 'del 40 80', 'del 460 60', 'del 52 25', 'del 530 30', 'del 570 40',
  'del 600 35', 'del 70 60', 'del 75 60', 'del 90 40', 'del 96 25', 'par 1.5 1.8',
  'par 10 13', 'par 10 18', 'par 108 200', 'par 12 15', 'par 12 21', 'par 12 27',
  'par 120 198', 'par 14 20', 'par 14 25', 'par 150 213', 'par 160 176', 'par 160 200',
  'par 160 264', 'par 168 300', 'par 18 20', 'par 18 24', 'par 183 300', 'par 195 300',
  'par 20 23', 'par 20 26', 'par 20 28', 'par 20 32', 'par 20 34', 'par 200 250',
  'par 200 272', 'par 200 280', 'par 200 386', 'par 200 400', 'par 200 500', 'par 200 572',
  'par 21 30', 'par 22 25', 'par 25 30', 'par 25 38', 'par 25 40', 'par 25 46',
  'par 25 49', 'par 250 490', 'par 252 600', 'par 27 36', 'par 27 50', 'par 27 90',
  'par 28 35', 'par 28 50', 'par 282 600', 'par 3.2 4', 'par 30 33', 'par 30 51',
  'par 300 534', 'par 300 552', 'par 300 576', 'par 32 40', 'par 332 400', 'par 34 68',
  'par 35 39', 'par 35 49', 'par 36 40', 'par 36 45', 'par 36 55', 'par 369 900',
  'par 380 500', 'par 400 500', 'par 400 720', 'par 400 800', 'par 400 852', 'par 42 159',
  'par 424 800', 'par 43 58', 'par 43 60', 'par 430 500', 'par 44 55', 'par 448 800',
  'par 45 58', 'par 47 50', 'par 47 53', 'par 48 120', 'par 5 8', 'par 50 52',
  'par 50 56', 'par 50 57', 'par 50 60', 'par 50 62', 'par 50 64', 'par 50 67',
  'par 50 84', 'par 500 970', 'par 52 65', 'par 56 70', 'par 60 150', 'par 60 70',
  'par 60 72', 'par 600 1200', 'par 600 708', 'par 600 894', 'par 64 160', 'par 64 80',
  'par 68 85', 'par 69 92', 'par 70 77', 'par 70 91', 'par 700 1141', 'par 700 973',
  'par 75 78', 'par 75 90', 'par 76 80', 'par 792 900', 'par 8 20', 'par 8 80',
  'par 800 1528', 'par 81 90', 'par 90 228', 'par 900 1134', 'par 96 120' ].forEach(function(k){ s[k] = 1; }); return s; })();
function forbjudenE(k){ return !!FORBJUDNA_E[k]; }
/* Det helas klass (E1:s talregel): förlänga (20, 25, 50), förkorta (jämna hundratal 200–1 200 utom 1 000), förkorta och
   förlänga (40, 60, 75, 80, 120, 125, 150, 160, 250); övriga (högst 96, enklaste formens nämnare 2, 4, 5 eller 10):
   förenkla. Bråket i andra rutan som facit: hundradelarna vid förlänga och förkorta, annars enklaste formen; ett helt
   tal (25/25 = 1) ger ingen bråkruta (valfri). */
var E_FORL = [20, 25, 50], E_KOMB = [40, 60, 75, 80, 120, 125, 150, 160, 250];
var E_FORK = [200, 300, 400, 500, 600, 700, 800, 900, 1100, 1200];
function klassE(h){ return E_FORL.indexOf(h) >= 0 ? 'forl' : E_KOMB.indexOf(h) >= 0 ? 'komb' : E_FORK.indexOf(h) >= 0 ? 'fork' : 'forenkla'; }
function mellanE(c, h){
  if(c % h === 0) return null;
  var k = klassE(h); if(k === 'forl' || k === 'fork') return rund(100 * c / h) + '/100';
  var s = sgd(c, h); return (c / s) + '/' + (h / s);
}
function andelE(c, h, x){ return ET().andel(c, h, mellanE(c, h), x); }

/* ── E1: "A är a och B är b. Hur många procent mer (mindre) är A än B?" Mallens text (ordagrant ur klartexten, bara
   talen byts) bestämmer storheten, riktningen och ordningen (uppgift 7–10 nämner det man jämför med först). ── */
var TE1 = [
  function(a, b){ return { rubrik: 'Vara A kostar ' + tusen(a) + ' kr och vara B kostar ' + tusen(b) + ' kr. Hur många procent dyrare är vara A än vara B?' }.rubrik; },
  function(a, b){ return { rubrik: 'Lova har ' + tusen(a) + ' kr och Maja har ' + tusen(b) + ' kr. Hur många procent mindre pengar har Lova än Maja?' }.rubrik; },
  function(a, b){ return { rubrik: 'Planka A är ' + tusen(a) + ' cm lång och planka B är ' + tusen(b) + ' cm lång. Hur många procent längre är planka A än planka B?' }.rubrik; },
  function(a, b){ return { rubrik: 'Mira fick ' + tusen(a) + ' poäng och Hugo fick ' + tusen(b) + ' poäng. Hur många procent färre poäng fick Mira än Hugo?' }.rubrik; },
  function(a, b){ return { rubrik: 'Paket A väger ' + tusen(a) + ' g och paket B väger ' + tusen(b) + ' g. Hur många procent tyngre är paket A än paket B?' }.rubrik; },
  function(a, b){ return { rubrik: 'Vara A kostar ' + tusen(a) + ' kr och vara B kostar ' + tusen(b) + ' kr. Hur många procent billigare är vara A än vara B?' }.rubrik; },
  function(a, b){ return { rubrik: 'Kim har ' + tusen(b) + ' kr. Mira har ' + tusen(a) + ' kr. Hur många procent mer pengar har Mira än Kim?' }.rubrik; },
  function(a, b){ return { rubrik: 'Planka B är ' + tusen(b) + ' cm lång. Planka A är ' + tusen(a) + ' cm lång. Hur många procent kortare är planka A än planka B?' }.rubrik; },
  function(a, b){ return { rubrik: 'Ella fick ' + tusen(b) + ' poäng. Alva fick ' + tusen(a) + ' poäng. Hur många procent fler poäng fick Alva än Ella?' }.rubrik; },
  function(a, b){ return { rubrik: 'Paket B väger ' + tusen(b) + ' g. Paket A väger ' + tusen(a) + ' g. Hur många procent lättare är paket A än paket B?' }.rubrik; }
];
var E1_ALDRIG = [25, 50, 75];
function radE1(x){
  var T = ET(), c = Math.abs(x.a - x.b);
  return uA(TE1[x.t](x.a, x.b), [ T.fr(T.ORD.skillnaden, Math.max(x.a, x.b), Math.min(x.a, x.b)), andelE(c, x.b, { forts: true }) ]);
}
/* E1: c = |a − b| delas med b; b ur mallens klass (förlänga, förkorta, förkorta och förlänga — klassen förenkla har
   ingen mall i banken och dras inte); andelen 4–99 %, vid "mindre" högst 60 %, aldrig 25, 50 eller 75 %, och c/b i
   hundradelar (procenttalet ett heltal). */
function draE1(m){ return function(rnd){
  var mer = m.a > m.b, kl = klassE(m.b), b = ur(rnd, kl === 'forl' ? E_FORL : kl === 'komb' ? E_KOMB : E_FORK);
  var p = hel(rnd, 4, mer ? 99 : 60), c = b * p / 100;
  if(c !== Math.round(c) || E1_ALDRIG.indexOf(p) >= 0) return null;
  var a = mer ? b + c : b - c;
  if(forbjudenE('par ' + Math.min(a, b) + ' ' + Math.max(a, b)) || forbjudenE('andel ' + c + ' ' + b)) return null;
  return { t: m.t, a: a, b: b, nyckel: a + ' / ' + b };
}; }

/* ── E2: två värden; a) hur många procent mer är det större än det mindre, b) hur många procent mindre är det mindre
   än det större. Mallens text bestämmer storheten och namnen, mallens förhållande (5:4, 2:1, 5:2) andelarna
   (25 % och 20 %, 100 % och 50 %, 150 % och 60 %). Uppgift 8 följer talregeln (Joachim 2026-12-19: "Byt talen, ändra
   inte regeln"): Ali 50 kr och Adam 40 kr, 5:4, i stället för 800 kr och 200 kr (4:1, 300 % och 75 %). ── */
var TE2 = {
  vara:  { text: function(s, l){ return { rubrik: 'Vara A kostar ' + tusen(s) + ' kr och vara B kostar ' + tusen(l) + ' kr.' }.rubrik; },
           a: { fraga: 'Hur många procent dyrare är vara A än vara B?' }.fraga, b: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga },
  rep:   { text: function(s, l){ return { rubrik: 'Ett rep är ' + tusen(s) + ' cm långt och ett snöre är ' + tusen(l) + ' cm långt.' }.rubrik; },
           a: { fraga: 'Hur många procent längre är repet än snöret?' }.fraga, b: { fraga: 'Hur många procent kortare är snöret än repet?' }.fraga },
  theo:  { text: function(s, l){ return { rubrik: 'Theo har ' + tusen(s) + ' kr och Vera har ' + tusen(l) + ' kr.' }.rubrik; },
           a: { fraga: 'Hur många procent mer pengar har Theo än Vera?' }.fraga, b: { fraga: 'Hur många procent mindre pengar har Vera än Theo?' }.fraga },
  leo:   { text: function(s, l){ return { rubrik: 'Leo fick ' + tusen(s) + ' poäng och Selma fick ' + tusen(l) + ' poäng.' }.rubrik; },
           a: { fraga: 'Hur många procent fler poäng fick Leo än Selma?' }.fraga, b: { fraga: 'Hur många procent färre poäng fick Selma än Leo?' }.fraga },
  paket: { text: function(s, l){ return { rubrik: 'Paket A väger ' + tusen(s) + ' g och paket B väger ' + tusen(l) + ' g.' }.rubrik; },
           a: { fraga: 'Hur många procent tyngre är paket A än paket B?' }.fraga, b: { fraga: 'Hur många procent lättare är paket B än paket A?' }.fraga },
  ali:   { text: function(s, l){ return { rubrik: 'Ali har ' + tusen(s) + ' kr och Adam har ' + tusen(l) + ' kr.' }.rubrik; },
           a: { fraga: 'Hur många procent mer pengar har Ali än Adam?' }.fraga, b: { fraga: 'Hur många procent mindre pengar har Adam än Ali?' }.fraga }
};
function radE2(x){
  var T = ET(), t = TE2[x.t], c = x.s - x.l;
  return uA(t.text(x.s, x.l), [ T.fr(T.ORD.skillnaden, x.s, x.l, { fraga: t.a }), andelE(c, x.l, { forts: true }),
                                T.fr(T.ORD.skillnaden, x.s, x.l, { fraga: t.b }), andelE(c, x.s, { forts: true }) ]);
}
// Förhållandet s:l i enklaste form och talet k (s = p·k, l = q·k) inom förhållandets band.
var E2_K = { '5:4': [3, 25, 1], '2:1': [2, 40, 5], '5:2': [2, 25, 10] };
function forhE2(s, l){ var g = sgd(s, l); return (s / g) + ':' + (l / g); }
function draE2(m){ return function(rnd){
  var f = forhE2(m.s, m.l), pq = f.split(':').map(Number), K = E2_K[f]; if(!K) return null;
  var k = K[2] * hel(rnd, K[0], K[1]), s = pq[0] * k, l = pq[1] * k, c = s - l;
  if(forbjudenE('par ' + l + ' ' + s) || forbjudenE('andel ' + c + ' ' + l) || forbjudenE('andel ' + c + ' ' + s)) return null;
  return { t: m.t, s: s, l: l, nyckel: s + ' / ' + l };
}; }

/* ── E3: "Andelen ändrades från u % till n %. Hur många procentenheter och hur många procent ändrades den?" ── */
function textE3(u, n){ return { rubrik: 'Andelen ändrades från ' + u + ' % till ' + n + ' %. Hur många procentenheter och hur många procent ändrades den?' }.rubrik; }
function radE3(x){
  var T = ET(), c = Math.abs(x.n - x.u);
  return uA(textE3(x.u, x.n), [ T.fr(T.ORD.forandringen, Math.max(x.u, x.n), Math.min(x.u, x.n), { enhet: T.E.procentenheter }),
                                andelE(c, x.u, { forts: true }) ]);
}
/* E3: u och n heltal 4–96, förändringen 2–25 procentenheter; i procent räknad på u och skriven i hundradelar som i E1
   (u ur mallens klass; förenkla: u högst 96 och c/u med enklaste formens nämnare 4, 5 eller 10), högst 100 %, aldrig
   50 %, vid minskning högst 60 %. Mallen bestämmer riktningen och u:s klass. */
function draE3(m){ return function(rnd){
  var upp = m.n > m.u, kl = klassE(m.u), u = kl === 'forl' ? ur(rnd, E_FORL) : kl === 'komb' ? ur(rnd, [40, 60, 75, 80]) : hel(rnd, 4, 96);
  if(kl === 'forenkla' && klassE(u) !== 'forenkla') return null;
  var c = hel(rnd, 2, 25), n = upp ? u + c : u - c, p = 100 * c / u;
  if(n < 4 || n > 96 || p !== Math.round(p) || p > (upp ? 100 : 60) || p === 50) return null;
  if(kl === 'forenkla'){ var d = u / sgd(c, u); if([4, 5, 10].indexOf(d) < 0) return null; }
  if(forbjudenE('par ' + Math.min(u, n) + ' ' + Math.max(u, n)) || forbjudenE('andel ' + c + ' ' + u)) return null;
  return { u: u, n: n, nyckel: u + ' → ' + n };
}; }

/* ── E5: uppgift 1–5 "I grupp A är x1 av N1 med, i grupp B x2 av N2." (andelen först, sedan skillnaden i
   procentenheter); uppgift 6–8 "Andelen ökade (minskade) med c procentenheter till n %. Hur stor var andelen före?"
   (kombinationsraden med enheten %). Mallen bestämmer typen och riktningen. ── */
var ETIKETT_E5 = { a: { etikett: 'A:' }.etikett, b: { etikett: 'B:' }.etikett };
function radE5(x){
  var T = ET();
  if(x.typ === 'bak') return uA(x.upp ? { rubrik: 'Andelen ökade med ' + x.c + ' procentenheter till ' + x.n + ' %. Hur stor var andelen före?' }.rubrik
                                      : { rubrik: 'Andelen minskade med ' + x.c + ' procentenheter till ' + x.n + ' %. Hur stor var andelen före?' }.rubrik,
                                [ T.bak(x.upp ? '−' : '+', x.n, x.c) ]);
  var p1 = 100 * x.x1 / x.N1, p2 = 100 * x.x2 / x.N2;
  return uA({ rubrik: 'I grupp A är ' + tusen(x.x1) + ' av ' + tusen(x.N1) + ' med, i grupp B ' + tusen(x.x2) + ' av ' + tusen(x.N2) + '. Hur många procentenheter större är andelen i grupp A?' }.rubrik,
            [ andelE(x.x1, x.N1, { etikett: ETIKETT_E5.a }), andelE(x.x2, x.N2, { etikett: ETIKETT_E5.b, forts: true }),
              T.fr(T.ORD.skillnaden, p1, p2, { enhet: T.E.procentenheter, forts: true }) ]);
}
/* E5 1–5: N jämnt hundratal 200–1 200 utom 1 000 (andelen i hundradelar genom att förkorta), skillnaden 3–20
   procentenheter, grupp A störst. 6–8: c 2–15 procentenheter, andelen före och efter 4–96 %. */
function draE5(m){ return function(rnd){
  if(m.typ === 'bak'){
    var c = hel(rnd, 2, 15), n = hel(rnd, 4, 96), u = m.upp ? n - c : n + c;
    if(u < 4 || u > 96 || forbjudenE('bak ' + u + ' ' + (m.upp ? '−' : '+') + ' ' + c)) return null;
    return { typ: 'bak', upp: m.upp, c: c, n: n, nyckel: 'bak ' + n + (m.upp ? ' −' : ' +') + c };
  }
  var N1 = ur(rnd, E_FORK), N2 = ur(rnd, E_FORK), p2 = hel(rnd, 4, 96), p1 = p2 + hel(rnd, 3, 20);
  if(p1 > 99) return null;
  var x1 = N1 * p1 / 100, x2 = N2 * p2 / 100;
  if(forbjudenE('andel ' + x1 + ' ' + N1) || forbjudenE('andel ' + x2 + ' ' + N2) || forbjudenE('par ' + p2 + ' ' + p1)) return null;
  return { typ: 'tva', x1: x1, N1: N1, x2: x2, N2: N2, nyckel: x1 + '/' + N1 + ' ' + x2 + '/' + N2 };
}; }

/* ── E4 och E6: Joachims uppgifter (välj ord, flerval och sant/falskt, ett rätt svar var) ── */
var BANK_E = {
  E1: { namn: NAMN_E.E1, nod: JAMFOR, rad: radE1, dra: draE1,
    mallar: [ { t: 0, a: 690, b: 600 }, { t: 1, a: 186, b: 300 }, { t: 2, a: 245, b: 125 }, { t: 3, a: 110, b: 250 },
              { t: 4, a: 935, b: 500 }, { t: 5, a: 104, b: 200 }, { t: 6, a: 1539, b: 900 }, { t: 7, a: 92, b: 200 },
              { t: 8, a: 348, b: 200 }, { t: 9, a: 592, b: 800 } ] },
  E2: { namn: NAMN_E.E2, nod: JAMFOR, rad: radE2, dra: draE2,
    mallar: [ { t: 'vara', s: 60, l: 48 }, { t: 'rep', s: 25, l: 20 }, { t: 'theo', s: 35, l: 28 }, { t: 'leo', s: 50, l: 25 },
              { t: 'paket', s: 90, l: 72 }, { t: 'vara', s: 400, l: 160 }, { t: 'rep', s: 40, l: 32 }, { t: 'ali', s: 50, l: 40 } ] },
  E3: { namn: NAMN_E.E3, nod: PROCENTENHETER, rad: radE3, dra: draE3,
    mallar: [ { u: 25, n: 33 }, { u: 50, n: 37 }, { u: 25, n: 31 }, { u: 30, n: 24 }, { u: 30, n: 39 }, { u: 25, n: 18 },
              { u: 55, n: 77 }, { u: 16, n: 12 }, { u: 40, n: 46 }, { u: 70, n: 63 } ] },
  E4: { namn: NAMN_E.E4, nod: PROCENTENHETER, uppg: function(){ var T = ET(), val = T.val, SF = T.SF, VO = T.VO; return [
    uA({ rubrik: 'Räntan ökade från 5 % till 6 %. Den ökade med 1 ____.' }.rubrik, [ val(VO, VO[1]) ]),
    uA({ rubrik: 'En biljett kostade 170 kr och kostar nu 204 kr. Priset ökade med 20 ____.' }.rubrik, [ val(VO, VO[0]) ]),
    uA({ rubrik: 'Andelen som åker bil till skolan minskade från 40 % till 32 %. Den minskade med 20 ____.' }.rubrik, [ val(VO, VO[0]) ]),
    uA({ rubrik: 'Andelen ökade från 65 % till 78 %. Sant eller falskt?' }.rubrik, [
      val(SF, SF[1], { fraga: { fraga: 'Den ökade med 20 procentenheter.' }.fraga }),
      val(SF, SF[0], { fraga: { fraga: 'Den ökade med 13 procentenheter.' }.fraga }),
      val(SF, SF[1], { fraga: { fraga: 'Den ökade med 13 %.' }.fraga }),
      val(SF, SF[0], { fraga: { fraga: 'Den ökade med 20 %.' }.fraga }) ]),
    uA({ rubrik: 'Sant eller falskt? Andelen minskade från 76 % till 57 %. Den minskade med 19 %.' }.rubrik, [ val(SF, SF[1]) ]),
    uA({ rubrik: 'Andelen elever som spelar fotboll är 60 %. Vilket ger störst andel?' }.rubrik, [
      val([{ alt: 'A Den ökar med 10 procentenheter.' }.alt, { alt: 'B Den ökar med 10 %.' }.alt, { alt: 'C Lika.' }.alt], 'A Den ökar med 10 procentenheter.') ]),
    uA({ rubrik: 'Sant eller falskt? En ränta som höjs från 4 % till 6 % har höjts med 50 %.' }.rubrik, [ val(SF, SF[0]) ]),
    uA({ rubrik: 'Sant eller falskt? Ett pris som ökar från 500 kr till 550 kr har ökat med 50 procentenheter.' }.rubrik, [ val(SF, SF[1]) ])
  ]; } },
  E5: { namn: NAMN_E.E5, nod: PROCENTENHETER, rad: radE5, dra: draE5,
    mallar: [ { typ: 'tva', x1: 228, N1: 1200, x2: 64, N2: 400 }, { typ: 'tva', x1: 1032, N1: 1200, x2: 748, N2: 1100 },
              { typ: 'tva', x1: 76, N1: 200, x2: 232, N2: 800 }, { typ: 'tva', x1: 1140, N1: 1200, x2: 240, N2: 300 },
              { typ: 'tva', x1: 594, N1: 900, x2: 720, N2: 1200 },
              { typ: 'bak', upp: true, c: 11, n: 66 }, { typ: 'bak', upp: false, c: 6, n: 19 }, { typ: 'bak', upp: true, c: 2, n: 42 } ] },
  E6: { namn: NAMN_E.E6, nod: JAMFORANDELAR, uppg: function(){ var T = ET(), val = T.val, SF = T.SF; return [
    uA({ rubrik: 'Vilket är flest?' }.rubrik, [ val([{ alt: 'A 25 % av 60' }.alt, { alt: 'B 60 % av 40' }.alt], 'B 60 % av 40') ]),
    uA({ rubrik: 'Lag A ökade sin andel från 10 % till 19 %. Lag B ökade från 60 % till 78 %. Vem ökade mest i procent?' }.rubrik, [
      val([{ alt: 'A Lag A' }.alt, { alt: 'B Lag B' }.alt, { alt: 'C Lika' }.alt], 'A Lag A') ]),
    uA({ rubrik: 'I förening A är 40 % av 20 medlemmar under 15 år. I förening B är 30 % av 220 medlemmar under 15 år. Tove säger att förening A har flest medlemmar under 15 år. Vad är fel?' }.rubrik, [
      val([{ alt: 'A Inget är fel.' }.alt, { alt: 'B Andelarna är av olika helheter, så man måste räkna antalet.' }.alt, { alt: 'C Hon skulle ha räknat i procentenheter.' }.alt],
          'B Andelarna är av olika helheter, så man måste räkna antalet.') ]),
    uA({ rubrik: 'Andelen skog i ett område som var skadad minskade från 65 % till 26 %. Hur många procent minskade den skadade andelen?' }.rubrik, [
      val([{ alt: 'A 39 %' }.alt, { alt: 'B 60 %' }.alt, { alt: 'C 150 %' }.alt], 'B 60 %') ]),
    uA({ rubrik: 'Sant eller falskt? Om andelen är större i klass A än i klass B, så är antalet alltid större i klass A.' }.rubrik, [ val(SF, SF[1]) ]),
    uA({ rubrik: 'I klass A har 27 av 30 elever glasögon. I klass B har 32 av 64 elever glasögon. I vilken klass är andelen störst?' }.rubrik, [
      val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika' }.alt], 'A Klass A') ]),
    uA({ rubrik: 'Andelen i grupp A ökade från 16 % till 28 %. Andelen i grupp B ökade från 25 % till 37 %. Vilken andel ökade mest i procent?' }.rubrik, [
      val([{ alt: 'A Grupp A' }.alt, { alt: 'B Grupp B' }.alt, { alt: 'C Lika' }.alt], 'A Grupp A') ]),
    uA({ rubrik: 'En väska kostar 300 kr och en mössa 120 kr. Sara räknar hur många procent dyrare väskan är: 180/300 = 60 %. Vad har hon gjort fel?' }.rubrik, [
      val([{ alt: 'A Inget är fel.' }.alt, { alt: 'B Hon har delat med väskans pris. Hon ska dela med mössans pris.' }.alt, { alt: 'C Hon ska räkna i procentenheter.' }.alt],
          'B Hon har delat med väskans pris. Hon ska dela med mössans pris.') ])
  ]; } }
};
BANK_E.E1.mallar.forEach(function(m){ m.nyckel = m.a + ' / ' + m.b; });
BANK_E.E2.mallar.forEach(function(m){ m.nyckel = m.s + ' / ' + m.l; });
BANK_E.E3.mallar.forEach(function(m){ m.nyckel = m.u + ' → ' + m.n; });
BANK_E.E5.mallar.forEach(function(m){ m.nyckel = m.typ === 'bak' ? 'bak ' + m.n + (m.upp ? ' −' : ' +') + m.c : m.x1 + '/' + m.N1 + ' ' + m.x2 + '/' + m.N2; });
var ORDNING_E = ['E1', 'E2', 'E3', 'E4', 'E5', 'E6'];
Object.keys(BANK_E).forEach(function(id){ BANK[id] = BANK_E[id]; });

/* Ett blad i drillen: en uppgift. B-löven ger en rad (lövets rubrik); A-löven ger { rubrik, rader }. */
function bladAv(b, u){
  var gr = u && u.rader ? Y.g(u.rubrik, u.rader) : Y.g(b.rubrik, [u]); gr.logg = b.nod; gr.loggStore = 'k4';
  if(u && u.meningar) gr.meningar = u.meningar;   // gruppens meningar under rubriken (H7 nr 2)
  return { titel: b.namn, grupper: [gr] };
}
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }
function uppgAv(b){ return b.uppg ? b.uppg() : b.mallar.map(function(m){ return b.rad(m); }); }

/* TIOTALEN: B2 och B6 — minst en 0,0x; B5 — nivå 2 bara på plats 9 och 10. */
function valbaraAv(id, b){
  if(id === 'B5') return function(ctx){
    if(ctx.pos >= 8) return null;
    return b.mallar.map(function(m, i){ return m.niva === 1 ? i : -1; }).filter(function(i){ return i >= 0; });
  };
  if(b.smal) return function(ctx){
    if(ctx.pos !== 9 || ctx.tiotal.some(b.smal)) return null;
    ctx.krav = 'smal';
    return b.mallar.map(function(m, i){
      var kan = id === 'B2' ? m.d === 100 : [20, 25, 50].indexOf(m.c) >= 0;   // B6: bara de klasserna har p 1–9
      return kan ? i : -1; }).filter(function(i){ return i >= 0; });
  };
  return null;
}

/* DRILLENS KÄLLA (källan 'k4d1', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal (B2–B6). */
function drillKalla(ref){
  var id = String(ref || ''), b = BANK[id]; if(!b) return null;
  var kalla = { arskurs: 7, titel: b.namn,
    instanser: uppgAv(b).map(function(r, i){ return { bokstav: bladBokstav(i), blad: bladAv(b, r) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d1-blad'; mount.appendChild(m);
      window.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && window.AK8_UI && AK8_UI.keypadBokstaver && window.bladBokstaver) AK8_UI.keypadBokstaver(kp, window.bladBokstaver(bl));
    } };
  if(b.mallar) kalla.mall = { ref: 'k4d1:' + id, talregel: true,
    mallar: b.mallar.map(function(m){ var c = {}; Object.keys(m).forEach(function(k){ c[k] = m[k]; }); c.dra = b.dra(m); return c; }),
    valbara: valbaraAv(id, b),
    bygg: function(ny){ return bladAv(b, b.rad(ny)); } };
  return kalla;
}

/* TRÄDET (momentsidans Metodträning, ritat av KartaMotor i metodtrad.html): grenen "Procent och byta form", B1–B7,
   och efter den grenen "Andelen", A1–A7, grenen "Delen", D1–D7, och grenen "Det hela", H1–H7 (2026-11-27), och
   grenen "Förändring", F1–F6 (2026-12-18), och grenen "Procentenheter", E1–E6 (2026-12-18), märkta F (fördjupning i åk 7,
   som k1 d3:s gren Multiplikation och division). */
function lovAv(id){ return { id: 'nf-k4d1-' + id, namn: BANK[id].namn, nod: BANK[id].nod, formaga: 'RAKNA', roll: 'karna', bank: 'k4d1:' + id }; }
function lovAvF(id){ var l = lovAv(id); l.roll = 'fordjupning'; return l; }
function trad(){
  return { rot: { id: 'nf-k4d1', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7',
    prefKey: 'k4.d1.nyformat.pref.v1', utfalld: ['nf-k4d1', 'nf-k4d1-byta', 'nf-k4d1-andelen', 'nf-k4d1-delen', 'nf-k4d1-hela', 'nf-k4d1-forandring', 'nf-k4d1-procentenheter'], rotNamn: ROTNAMN, orsakFramtid: 'åk 8',
    kategorier: [ { id: 'nf-k4d1-byta', namn: GREN, roll: 'karna', lov: ORDNING.map(lovAv) },
                  { id: 'nf-k4d1-andelen', namn: GREN_A, roll: 'karna', lov: ORDNING_A.map(lovAv) },
                  { id: 'nf-k4d1-delen', namn: GREN_D, roll: 'karna', lov: ORDNING_D.map(lovAv) },
                  { id: 'nf-k4d1-hela', namn: GREN_H, roll: 'karna', lov: ORDNING_H.map(lovAv) },
                  { id: 'nf-k4d1-forandring', namn: GREN_F, roll: 'fordjupning', lov: ORDNING_F.map(lovAvF) },
                  { id: 'nf-k4d1-procentenheter', namn: GREN_E, roll: 'fordjupning', lov: ORDNING_E.map(lovAvF) } ] };
}

window.BLAD_K4_D1_METOD = { ORDNING: ORDNING, ORDNING_A: ORDNING_A, ORDNING_D: ORDNING_D, ORDNING_H: ORDNING_H, ORDNING_F: ORDNING_F, ORDNING_E: ORDNING_E, trad: trad, drillKalla: drillKalla,
  bank: function(id){ var b = BANK[id]; return b ? { id: id, namn: b.namn, nod: b.nod, mallar: b.mallar || null, uppg: uppgAv(b) } : null; },
  // För spec-fuzzen: talreglernas tabeller (fuzzen räknar själv; de här används bara för utskriften).
  REGEL: { B2_TAL: B2_TAL, B4_TAL: B4_TAL, B5_NAMN: B5_NAMN, A1_TAL: A1_TAL, A2_K: A2_K, A2_NAMN: A2_NAMN, D2_P: D2_P, D3_Q: D3_Q, H1_ENTAL: H1_ENTAL, H2_P: H2_P, H3_STEG: H3_STEG,
    F1_FORL: F1_FORL, F1_FORK: F1_FORK, F1_KOMB: F1_KOMB, F1_ALDRIG: F1_ALDRIG, F2_P: F2_P, F3_B: F3_B, F3_ALDRIG: F3_ALDRIG,
    stegF: stegF, forbjuden: forbjuden,
    E_FORL: E_FORL, E_KOMB: E_KOMB, E_FORK: E_FORK, E1_ALDRIG: E1_ALDRIG, E2_K: E2_K, klassE: klassE, mellanE: mellanE, forbjudenE: forbjudenE } };
})();
