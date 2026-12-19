/* blad-k4-d1-procentenheter.js — AVSNITT 6 PROCENTENHETER (åk 7, kapitel 4 Procent; F i åk 7, kärna i åk 8: åttans
   moment 5 "Procentenheter och jämförelser" länkar hit, ingen kopia). Blad 1–6, varianterna A och B (order Joachim
   2026-12-18, "Procent moment 5 Procentenheter och jämförelser").
   GENERERAD ur doc/innehall/ak8-procent-moment5-procentenheter.md (procentchatten, kontrollräknad av ramverkschatten
   2026-12-18), ordagrant: uppgifterna, facit och svarsraderna. Ändra innehållsfilen och generera om, ändra inte bladen
   här för hand. Testet ("Procentenheter, Test 1") står i blad-k4-d1-test.js, metodträningen (E1–E6) i blad-k4-d1-metod.js.
   FORMEN är moment 4 Förändring (blad-k4-d1-forandring.js): momentsidan, uppgift.html?moment=procentenheter&blad=, blad
   utan titel, hakparenteserna (förlagan, [spiral]) bara i kommentarerna, inga hjälptexter, ingen miniräknare (beslut 9).
   SVARSRADERNA (beslut Joachim 2026-12-18), inga nya radtyper:
     Jämföra                  "Skillnaden = ▢ − ▢ = ▢" och Andelens rad (som moment 4), andelen räknad på det man
                              jämför med (det som står efter "än").
     Procentenheter (1)       samma kombinationsrad med enheten efter svarsrutan: "Förändringen = ▢ − ▢ = ▢
                              procentenheter" (kombo.enhet, blad-karna-b.js). Termerna godtar 5 och 5 %; svaret med
                              procenttecken ("2 %") är fel.
     Två andelar (2)          Andelens rad med en etikett före ("Skola A:", "I år:"), rad.etikett som lästalens; sedan
                              raden med procentenheter. Två förändringar (Blad 6 nr 2): etiketten före Förändringens rad.
     Baklänges (3)            kombinationsraden med enheten %: "▢ − ▢ = ▢ %" (kombo.vanster '', tecknet efter facit).
     Välj ord (4)             valrutan med "procent" och "procentenheter".
     Sant/falskt (5)          ett påstående per deluppgift, inget flerval med två rätta svar.
     Delen (6)                Delens stegrad; en procentsats som 100 % ("100 % = 60") utan enhet, och i Blad 4 nr 6
                              kombinationsraden "▢ + ▢ = ▢ %". En rad "Klass A:" ovanför stegraden står som radens fråga.
     Bråk (8)                 Andelens rad som sjuans: bråkrutan har facits första bråk (3/15 i "0,3/1,5 = 3/15 = 1/5"),
                              kedjor utan bråk ger bråkrutan valfri. Delen genom det hela med decimaltal ("0,3/1,5")
                              godtas med decimalkomma eller punkt.
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, därefter 80 % rätta rutor på bladet före (som moment 4).
   Mastery (kapitel 4:s store): lövet Procentenheter och jämförelser (proc-procentenheter:rakna, js/data/k4-taxonomi.js;
   F i åk 7, mål i åk 8). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, NOD = 'proc-procentenheter:rakna';
function rund(v){ return Math.round(v * 1e6) / 1e6; }
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
function medNod(blad){ return Y.medNod(NOD, blad); }
// Radernas vänstertexter och enheter (elevtext i fält som låset ser).
var ORD = { forandringen: { vansterText: 'Förändringen' }.vansterText, skillnaden: { vansterText: 'Skillnaden' }.vansterText,
            andelen: { vansterText: 'Andelen' }.vansterText };
var E = { kr: 'kr', elever: 'elever', procent: '%', procentenheter: { enhet: 'procentenheter' }.enhet };
// x: { fraga (frågan på bokstavens rad, eller raden ovanför), forts (ingen egen bokstav), etikett ("Skola A:"), enhet }.
function med(r, x){ if(x){ if(x.fraga) r.fraga = x.fraga; if(x.forts) r.forts = true; if(x.etikett) r.etikett = x.etikett; } return r; }
/* "Förändringen = a − b = c" / "Skillnaden = a − b = c", med x.enhet "procentenheter" efter svaret. Termerna är
   uppgiftens två tal, det större först (kombo.exakt, Joachim 2026-12-19). */
function fr(ord, a, b, x){
  var k = { tecken: '−', vanster: ord, a: a, b: b, exakt: true }; if(x && x.enhet) k.enhet = x.enhet;
  return med({ typ: 'stegrad', helheter: [], kombo: k }, x);
}
/* BAKLÄNGES: "a − b = c %" eller "a + b = c %" (kombinationsraden utan vänstertext, enheten %). */
function bak(tecken, a, b, x){ return med({ typ: 'stegrad', helheter: [], kombo: { tecken: tecken, vanster: '', a: a, b: b, enhet: E.procent } }, x); }
/* ANDELENS RAD (sjuans, oförändrad): del/hela exakt, mellan (bråk med samma värde; null → bråkrutan valfri, facit
   hundradelarna), decimalform valfri, procent. Decimaltal i delen eller det hela: paret med komma eller punkt. */
function komma(t){ return String(t).replace('.', ','); }
function andel(del, hela, mellan, x){
  var v = del / hela, pr = rund(100 * v), ex = del + '/' + hela;
  if(ex.indexOf('.') >= 0) ex = komma(del) + '/' + komma(hela) + '|' + ex;
  var m = mellan ? { form: 'brak', svar: mellan } : { form: 'brak', svar: pr + '/100', valfri: true };
  return med({ typ: 'flerled', vansterText: ORD.andelen, led: [
    { form: 'exakt', svar: ex }, m, { form: 'decimal', svar: rund(v), valfri: true }, { form: 'procent', svar: pr } ] }, x);
}
/* DELENS STEGRAD: det hela, procenttalet, facitvägens steg, enheten ('' = ingen). */
function st(hela, procent, steg, enhet, x){ return med({ typ: 'stegrad', hela: hela, procent: procent, steg: steg, enhet: enhet }, x); }
/* NYTT VÄRDE: stegraden och kombinationsraden a tecken b med sin enhet (kenhet: "kr", eller "%" när stegradens 100 % är
   en procentsats). */
function tva(hela, procent, steg, enhet, tecken, a, b, kenhet, x){
  return med({ typ: 'stegrad', helheter: [ { hela: hela, procent: procent, steg: steg, enhet: enhet } ],
               kombo: { tecken: tecken, a: a, b: b, enhet: kenhet } }, x);
}
// Flerval, sant/falskt och välj ord med valrutan: ett rätt alternativ.
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
var VO = [{ alt: 'procent' }.alt, { alt: 'procentenheter' }.alt];
function val(alt, ratt, x){ return med({ typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }, x); }
function dok(blad, tak){
  return { del: 'Del 1 Procent', moment: 'Procentenheter', blad: blad, arskurs: 7, roll: 'fördjupning',
           metod: 'Jämföra med procent och med procentenheter; andelen räknas på det man jämför med', takregel: tak,
           kalla: 'doc/innehall/ak8-procent-moment5-procentenheter.md' };
}
var TITEL = { titel: 'Procentenheter' }.titel;
var BLAD = {};

/* ── BLAD 1A — Jämför med procent ── */
BLAD['1A'] = function(){ return medNod({ titel: TITEL, dokument: dok('1A', 'golv'), grupper: [
  // 1 [D G 48; K 4302]
  g({ rubrik: 'Skillnaden är given. Dela med det du jämför med, det som står efter "än".' }.rubrik, [
      andel(336, 800, '42/100', { fraga: { fraga: 'Sam har 336 kr mer än Vera. Vera har 800 kr. Hur många procent mer har Sam än Vera?' }.fraga }),
      andel(392, 700, '56/100', { fraga: { fraga: 'Ali har 392 kr mindre än Saga. Saga har 700 kr. Hur många procent mindre har Ali än Saga?' }.fraga }),
      andel(32, 200, '16/100', { fraga: { fraga: 'Kim har 32 kr mer än Ella. Ella har 200 kr. Hur många procent mer har Kim än Ella?' }.fraga }) ]),
  // 2 [D G 49–52; K 4302]
  g({ rubrik: 'Hur många procent mer?' }.rubrik, [
      fr(ORD.skillnaden, 534, 300, { fraga: { fraga: 'Sam har 534 kr och Hugo har 300 kr. Hur många procent mer pengar har Sam än Hugo?' }.fraga }),
      andel(234, 300, '78/100', { forts: true }),
      fr(ORD.skillnaden, 1141, 700, { fraga: { fraga: 'Vara A kostar 1 141 kr och vara B kostar 700 kr. Hur många procent dyrare är vara A än vara B?' }.fraga }),
      andel(441, 700, '63/100', { forts: true }),
      fr(ORD.skillnaden, 894, 600, { fraga: { fraga: 'Theo har 894 kr och Ida har 600 kr. Hur många procent mer pengar har Theo än Ida?' }.fraga }),
      andel(294, 600, '49/100', { forts: true }),
      fr(ORD.skillnaden, 77, 70, { fraga: { fraga: 'Vara A kostar 77 kr och vara B kostar 70 kr. Hur många procent dyrare är vara A än vara B?' }.fraga }),
      andel(7, 70, '1/10', { forts: true }) ]),
  // 3 [D G 53–55; K 4327]
  g({ rubrik: 'Hur många procent mindre?' }.rubrik, [
      fr(ORD.skillnaden, 160, 64, { fraga: { fraga: 'Vara A kostar 64 kr och vara B kostar 160 kr. Hur många procent billigare är vara A än vara B?' }.fraga }),
      andel(96, 160, '3/5', { forts: true }),
      fr(ORD.skillnaden, 900, 792, { fraga: { fraga: 'Theo har 792 kr och Hugo har 900 kr. Hur många procent mindre pengar har Theo än Hugo?' }.fraga }),
      andel(108, 900, '12/100', { forts: true }),
      fr(ORD.skillnaden, 900, 369, { fraga: { fraga: 'Vara A kostar 369 kr och vara B kostar 900 kr. Hur många procent billigare är vara A än vara B?' }.fraga }),
      andel(531, 900, '59/100', { forts: true }),
      fr(ORD.skillnaden, 90, 81, { fraga: { fraga: 'Omar har 81 kr och Nora har 90 kr. Hur många procent mindre pengar har Omar än Nora?' }.fraga }),
      andel(9, 90, '1/10', { forts: true }) ]),
  // 4 [D G 56; I (Kalle och Lisa)]
  g({ rubrik: 'Jämför med procent.' }.rubrik, [
      fr(ORD.skillnaden, 386, 200, { fraga: { fraga: 'Planka A är 386 cm lång och planka B är 200 cm lång. Hur många procent längre är planka A än planka B?' }.fraga }),
      andel(186, 200, '93/100', { forts: true }),
      fr(ORD.skillnaden, 400, 332, { fraga: { fraga: 'Paket A väger 332 g och paket B väger 400 g. Hur många procent lättare är paket A än paket B?' }.fraga }),
      andel(68, 400, '17/100', { forts: true }),
      fr(ORD.skillnaden, 576, 300, { fraga: { fraga: 'Nora fick 300 poäng. Lova fick 576 poäng. Hur många procent fler poäng fick Lova än Nora?' }.fraga }),
      andel(276, 300, '92/100', { forts: true }),
      fr(ORD.skillnaden, 500, 430, { fraga: { fraga: 'Bok B har 500 sidor. Bok A har 430 sidor. Hur många procent färre sidor har bok A än bok B?' }.fraga }),
      andel(70, 500, '14/100', { forts: true }) ]),
  // 5 [D G 50]
  g({ rubrik: 'Ett tåg kör 213 km/h och en buss kör 150 km/h. Hur många procent snabbare kör tåget än bussen?' }.rubrik, [
      fr(ORD.skillnaden, 213, 150),
      andel(63, 150, '21/50', { forts: true }) ]),
  // 6 [K 4327]
  g({ rubrik: 'I fredags kom 600 besökare. I lördags kom 282 besökare till en simhall. Hur många procent färre besökare kom i lördags än i fredags?' }.rubrik, [
      fr(ORD.skillnaden, 600, 282),
      andel(318, 600, '53/100', { forts: true }) ]),
  // 7 [G 78]
  g({ rubrik: 'Träd A är 46 m högt och träd B är 25 m högt. Hur många procent högre är träd A än träd B?' }.rubrik, [
      fr(ORD.skillnaden, 46, 25),
      andel(21, 25, '84/100', { forts: true }) ]),
  // 8 [I (Kalle och Lisa); K 4302]
  g({ rubrik: 'Vara A kostar 572 kr och vara B kostar 200 kr. Hur många procent dyrare är vara A än vara B?' }.rubrik, [
      fr(ORD.skillnaden, 572, 200),
      andel(372, 200, '186/100', { forts: true }) ])
] }); };

/* ── BLAD 2A — Åt båda hållen ── */
BLAD['2A'] = function(){ return medNod({ titel: TITEL, dokument: dok('2A', 'golv'), grupper: [
  // 1 [H avs. 8 ex. 1]
  g({ rubrik: 'Två priser är 76 kr och 95 kr. Skillnaden är 19 kr.' }.rubrik, [
      andel(19, 76, '1/4', { fraga: { fraga: 'Hur många procent av 76 kr är 19 kr?' }.fraga }),
      andel(19, 95, '1/5', { fraga: { fraga: 'Hur många procent av 95 kr är 19 kr?' }.fraga }) ]),
  // 2 [D G 48; L Arbeta tillsammans A]
  g({ rubrik: 'Vara A kostar 55 kr och vara B kostar 44 kr.' }.rubrik, [
      fr(ORD.skillnaden, 55, 44, { fraga: { fraga: 'Hur många procent dyrare är vara A än vara B?' }.fraga }),
      andel(11, 44, '1/4', { forts: true }),
      fr(ORD.skillnaden, 55, 44, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
      andel(11, 55, '1/5', { forts: true }) ]),
  // 3 [J Problem 4]
  g({ rubrik: 'Ett rep är 85 cm långt och ett snöre är 68 cm långt.' }.rubrik, [
      fr(ORD.skillnaden, 85, 68, { fraga: { fraga: 'Hur många procent längre är repet än snöret?' }.fraga }),
      andel(17, 68, '1/4', { forts: true }),
      fr(ORD.skillnaden, 85, 68, { fraga: { fraga: 'Hur många procent kortare är snöret än repet?' }.fraga }),
      andel(17, 85, '1/5', { forts: true }) ]),
  // 4 [I 2169]
  g({ rubrik: 'Maja fick 400 poäng och Elias fick 200 poäng.' }.rubrik, [
      fr(ORD.skillnaden, 400, 200, { fraga: { fraga: 'Hur många procent fler poäng fick Maja än Elias?' }.fraga }),
      andel(200, 200, null, { forts: true }),
      fr(ORD.skillnaden, 400, 200, { fraga: { fraga: 'Hur många procent färre poäng fick Elias än Maja?' }.fraga }),
      andel(200, 400, '50/100', { forts: true }) ]),
  // 5 [D G 56a–b; C 25]
  g({ rubrik: 'Paket A väger 80 g och paket B väger 64 g.' }.rubrik, [
      fr(ORD.skillnaden, 80, 64, { fraga: { fraga: 'Hur många procent tyngre är paket A än paket B?' }.fraga }),
      andel(16, 64, '1/4', { forts: true }),
      fr(ORD.skillnaden, 80, 64, { fraga: { fraga: 'Hur många procent lättare är paket B än paket A?' }.fraga }),
      andel(16, 80, '1/5', { forts: true }) ]),
  // 6 [H avs. 8 uppg. 12; I 2169]
  g({ rubrik: 'Sant eller falskt? Om en jacka är 25 % dyrare än en tröja, så är tröjan 25 % billigare än jackan.' }.rubrik, [
      val(SF, SF[1]) ]),
  // 7 [C 25–26; H avs. 8 A 20]
  g({ rubrik: 'Vara A är 25 % dyrare än vara B. Vara B kostar 52 kr.' }.rubrik, [
      tva(52, 25, 25, E.kr, '+', 52, 13, E.kr, { fraga: { fraga: 'Vad kostar vara A?' }.fraga }),
      fr(ORD.skillnaden, 65, 52, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
      andel(13, 65, '1/5', { forts: true }) ])
] }); };

/* ── BLAD 3A — Procentenheter och procent ── */
BLAD['3A'] = function(){ return medNod({ titel: TITEL, dokument: dok('3A', 'mellan'), grupper: [
  // 1 [K 4101; C 123a; B 62]
  g({ rubrik: 'Hur många procentenheter har andelen ändrats?' }.rubrik, [
      fr(ORD.forandringen, 78, 75, { fraga: { fraga: 'Från 75 % till 78 %.' }.fraga, enhet: E.procentenheter }),
      fr(ORD.forandringen, 20, 18, { fraga: { fraga: 'Från 20 % till 18 %.' }.fraga, enhet: E.procentenheter }),
      fr(ORD.forandringen, 33, 30, { fraga: { fraga: 'Från 30 % till 33 %.' }.fraga, enhet: E.procentenheter }),
      fr(ORD.forandringen, 30, 21, { fraga: { fraga: 'Från 30 % till 21 %.' }.fraga, enhet: E.procentenheter }) ]),
  // 2 [K 4102, 4106–4107; C 123b; F 2071–2074]
  g({ rubrik: 'Hur många procentenheter, och hur många procent, har andelen ändrats?' }.rubrik, [
      fr(ORD.forandringen, 52, 50, { fraga: { fraga: 'Från 50 % till 52 %.' }.fraga, enhet: E.procentenheter }),
      andel(2, 50, '4/100', { forts: true }),
      fr(ORD.forandringen, 40, 36, { fraga: { fraga: 'Från 40 % till 36 %.' }.fraga, enhet: E.procentenheter }),
      andel(4, 40, '1/10', { forts: true }),
      fr(ORD.forandringen, 51, 30, { fraga: { fraga: 'Från 30 % till 51 %.' }.fraga, enhet: E.procentenheter }),
      andel(21, 30, '7/10', { forts: true }),
      fr(ORD.forandringen, 50, 28, { fraga: { fraga: 'Från 50 % till 28 %.' }.fraga, enhet: E.procentenheter }),
      andel(22, 50, '44/100', { forts: true }) ]),
  // 3 [C 126; E 101]
  g({ rubrik: 'Andelen elever som äter frukost ökade från 25 % till 40 %.' }.rubrik, [
      fr(ORD.forandringen, 40, 25, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(15, 25, '60/100', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
  // 4 [K 4111–4113; B 71–73]
  g({ rubrik: 'Andelen hushåll med solceller i en kommun minskade från 50 % till 47 %.' }.rubrik, [
      fr(ORD.forandringen, 50, 47, { fraga: { fraga: 'Hur många procentenheter minskade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(3, 50, '6/100', { fraga: { fraga: 'Hur många procent minskade andelen?' }.fraga }) ]),
  // 5 [C 127; E 105]
  g({ rubrik: 'Andelen elever som cyklar till skolan ökade från 70 % till 91 %.' }.rubrik, [
      fr(ORD.forandringen, 91, 70, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(21, 70, '3/10', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
  // 6 [E 126d–e; K 4116]
  g({ rubrik: 'Räntan på ett sparkonto ökade från 1,5 % till 1,8 %.' }.rubrik, [
      fr(ORD.forandringen, 1.8, 1.5, { fraga: { fraga: 'Hur många procentenheter ökade räntan?' }.fraga, enhet: E.procentenheter }),
      andel(0.3, 1.5, '3/15', { fraga: { fraga: 'Hur många procent ökade räntan?' }.fraga }) ]),
  // 7 [spiral moment 4 blad 1]
  g({ rubrik: 'En stol kostade 400 kr. Nu kostar den 720 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 720, 400),
      andel(320, 400, '80/100', { forts: true }) ]),
  // 8 [spiral blad 1]
  g({ rubrik: 'Alva fick 200 poäng. Ella fick 108 poäng. Hur många procent färre poäng fick Ella än Alva?' }.rubrik, [
      fr(ORD.skillnaden, 200, 108),
      andel(92, 200, '46/100', { forts: true }) ])
] }); };

/* ── BLAD 4A — Procent eller procentenheter ── */
BLAD['4A'] = function(){ return medNod({ titel: TITEL, dokument: dok('4A', 'mellan'), grupper: [
  // 1 [C 124; K 4128]
  g({ rubrik: 'Välj ordet som fattas: procent eller procentenheter.' }.rubrik, [
      val(VO, VO[1], { fraga: { fraga: 'Räntan ökade från 8 % till 10 %. Den ökade med 2 ____.' }.fraga }),
      val(VO, VO[0], { fraga: { fraga: 'Priset ökade från 340 kr till 357 kr. Det ökade med 5 ____.' }.fraga }),
      val(VO, VO[1], { fraga: { fraga: 'Andelen som går till fots minskade från 25 % till 17 %. Den minskade med 8 ____.' }.fraga }),
      val(VO, VO[0], { fraga: { fraga: 'Andelen som simmar ökade från 20 % till 25 %. Den ökade med 25 ____.' }.fraga }) ]),
  // 2 [C 125; F 2067]
  g({ rubrik: 'Andelen elever som spelar ett instrument ökade från 44 % till 55 %. Sant eller falskt?' }.rubrik, [
      val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 11 procentenheter.' }.fraga }),
      val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 11 %.' }.fraga }),
      val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 25 %.' }.fraga }),
      val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 25 procentenheter.' }.fraga }) ]),
  // 3 [K 4114]
  g({ rubrik: 'Andelen som läser på fritiden ökade från 36 % till 45 %. Emma säger att andelen ökade med 9 %.' }.rubrik, [
      val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt?' }.fraga }),
      fr(ORD.forandringen, 45, 36, { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(9, 36, '1/4', { forts: true }) ]),
  // 4 [C 128b]
  g({ rubrik: 'Sant eller falskt? Ett pris ökade från 630 kr till 693 kr. Priset ökade med 63 procentenheter.' }.rubrik, [
      val(SF, SF[1]) ]),
  // 5 [K 4128]
  g({ rubrik: 'Andelen elever som är med i en förening är 30 %. Vilket ger störst andel?' }.rubrik, [
      val([{ alt: 'A Andelen ökar med 10 %.' }.alt, { alt: 'B Andelen ökar med 10 procentenheter.' }.alt, { alt: 'C Det blir lika.' }.alt], 'B Andelen ökar med 10 procentenheter.') ]),
  // 6 [K 4120]
  g({ rubrik: 'I klass A ökade andelen som cyklar med 25 %, från 16 %. I klass B ökade andelen med 4 procentenheter, från 17 %. I vilken klass är andelen som cyklar störst nu?' }.rubrik, [
      val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika stor' }.alt], 'B Klass B'),
      tva(16, 25, 25, '', '+', 16, 4, E.procent, { fraga: { fraga: 'Räkna andelen i klass A:' }.fraga, forts: true }) ]),
  // 7 [spiral blad 3]
  g({ rubrik: 'Andelen som tar bussen minskade från 92 % till 69 %. Hur många procentenheter och hur många procent minskade andelen?' }.rubrik, [
      fr(ORD.forandringen, 92, 69, { enhet: E.procentenheter }),
      andel(23, 92, '1/4', { forts: true }) ]),
  // 8 [spiral blad 2]
  g({ rubrik: 'Omar har 200 kr och Ida har 160 kr.' }.rubrik, [
      fr(ORD.skillnaden, 200, 160, { fraga: { fraga: 'Hur många procent mer pengar har Omar än Ida?' }.fraga }),
      andel(40, 160, '1/4', { forts: true }),
      fr(ORD.skillnaden, 200, 160, { fraga: { fraga: 'Hur många procent mindre pengar har Ida än Omar?' }.fraga }),
      andel(40, 200, '20/100', { forts: true }) ])
] }); };

/* ── BLAD 5A — Andelen först, och baklänges ── */
BLAD['5A'] = function(){ return medNod({ titel: TITEL, dokument: dok('5A', 'tak'), grupper: [
  // 1 [F 2064]
  g({ rubrik: 'Hur många procent är det?' }.rubrik, [
      andel(28, 40, '7/10', { fraga: { fraga: '28 av 40 elever.' }.fraga }),
      andel(120, 1200, '10/100', { fraga: { fraga: '120 av 1 200 elever.' }.fraga }),
      andel(96, 150, '16/25', { fraga: { fraga: '96 av 150 elever.' }.fraga }) ]),
  // 2 [F 2076; C 133]
  g({ rubrik: 'På skola A är 371 av 700 elever i schackklubben. På skola B är 282 av 600 elever i schackklubben. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
      andel(371, 700, '53/100', { etikett: { etikett: 'Skola A:' }.etikett }),
      andel(282, 600, '47/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 53, 47, { enhet: E.procentenheter, forts: true }) ]),
  // 3 [F 2077; B 63]
  g({ rubrik: 'Förra året var 215 av 500 elever på en skola i skolkören. I år är 120 av 200 elever i skolkören. Hur många procentenheter större är andelen i år?' }.rubrik, [
      andel(120, 200, '60/100', { etikett: { etikett: 'I år:' }.etikett }),
      andel(215, 500, '43/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 60, 43, { enhet: E.procentenheter, forts: true }) ]),
  // 4 [C 134; K 4125]
  g({ rubrik: 'På skola A är 156 av 400 elever i skolkören. På skola B är 315 av 900 elever i skolkören. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
      andel(156, 400, '39/100', { etikett: { etikett: 'Skola A:' }.etikett }),
      andel(315, 900, '35/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 39, 35, { enhet: E.procentenheter, forts: true }) ]),
  // 5 [C 135; F 2085]
  g({ rubrik: 'Räkna baklänges.' }.rubrik, [
      bak('−', 24, 9, { fraga: { fraga: 'Andelen elever som äter skollunch ökade med 9 procentenheter till 24 %. Hur stor var andelen före?' }.fraga }),
      bak('+', 17, 3, { fraga: { fraga: 'Andelen elever som går till skolan minskade med 3 procentenheter till 17 %. Hur stor var andelen före?' }.fraga }) ]),
  // 6 [K 4118, 4126]
  g({ rubrik: 'Andelen elever som spelar padel var 40 %. Den ökade med 10 %. Hur många procentenheter ökade andelen?' }.rubrik, [
      st(40, 10, 10, '') ]),
  // 7 [spiral blad 3]
  g({ rubrik: 'Andelen som har ett bibliotekskort ökade från 20 % till 34 %. Hur många procentenheter och hur många procent ökade andelen?' }.rubrik, [
      fr(ORD.forandringen, 34, 20, { enhet: E.procentenheter }),
      andel(14, 20, '70/100', { forts: true }) ]),
  // 8 [spiral blad 1]
  g({ rubrik: 'Paket A väger 490 g och paket B väger 250 g. Hur många procent tyngre är paket A än paket B?' }.rubrik, [
      fr(ORD.skillnaden, 490, 250),
      andel(240, 250, '24/25', { forts: true }) ])
] }); };

/* ── BLAD 6A — Jämföra andelar ── */
BLAD['6A'] = function(){ return medNod({ titel: TITEL, dokument: dok('6A', 'tak'), grupper: [
  // 1 [L Arbeta tillsammans B]
  g({ rubrik: 'Vilket är flest?' }.rubrik, [
      st(36, 25, 25, E.elever, { fraga: { fraga: '25 % av 36 elever.' }.fraga }),
      st(20, 60, 10, E.elever, { fraga: { fraga: '60 % av 20 elever.' }.fraga }),
      val([{ alt: 'A 25 % av 36' }.alt, { alt: 'B 60 % av 20' }.alt], 'B 60 % av 20', { fraga: { fraga: 'Vilket är flest?' }.fraga }) ]),
  // 2 [I "Vi ökade mest"; C 131]
  g({ rubrik: 'I en skolomröstning ökade Gröna listan från 20 % till 23 % av rösterna. Blå listan ökade från 50 % till 57 %. Båda säger att de ökade mest.' }.rubrik, [
      fr(ORD.forandringen, 23, 20, { fraga: { fraga: 'Räkna för båda:' }.fraga, etikett: { etikett: 'Gröna listan:' }.etikett, enhet: E.procentenheter, forts: true }),
      andel(3, 20, '15/100', { forts: true }),
      fr(ORD.forandringen, 57, 50, { etikett: { etikett: 'Blå listan:' }.etikett, enhet: E.procentenheter, forts: true }),
      andel(7, 50, '14/100', { forts: true }),
      val([{ alt: 'A Gröna listan' }.alt, { alt: 'B Blå listan' }.alt, { alt: 'C Lika' }.alt], 'B Blå listan', { fraga: { fraga: 'Vem ökade mest i procentenheter?' }.fraga }),
      val([{ alt: 'A Gröna listan' }.alt, { alt: 'B Blå listan' }.alt, { alt: 'C Lika' }.alt], 'A Gröna listan', { fraga: { fraga: 'Vem ökade mest i procent?' }.fraga }),
      val(SF, SF[0], { fraga: { fraga: 'Sant eller falskt? Båda kan ha rätt.' }.fraga }) ]),
  // 3 [L Arbeta tillsammans C]
  g({ rubrik: 'I klass A cyklar 80 % av 30 elever. I klass B cyklar 60 % av 75 elever. I vilken klass cyklar flest elever?' }.rubrik, [
      st(30, 80, 10, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
      st(75, 60, 4, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
      val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika många' }.alt], 'B Klass B', { forts: true }) ]),
  // 4 [L Arbeta tillsammans C; C 131]
  g({ rubrik: 'På skola A spelar 70 % av 230 elever ett instrument. På skola B spelar 60 % av 460 elever ett instrument. Hamid säger att fler elever spelar på skola A, eftersom andelen är större.' }.rubrik, [
      val([{ alt: 'A Hamid har rätt.' }.alt, { alt: 'B Hamid jämför andelar av olika helheter. Man måste räkna antalet.' }.alt, { alt: 'C Hamid skulle ha räknat skillnaden i procentenheter.' }.alt], 'B Hamid jämför andelar av olika helheter. Man måste räkna antalet.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
      st(230, 70, 10, E.elever, { fraga: { fraga: 'Räkna antalet på båda skolorna.' }.fraga, etikett: { etikett: 'Skola A:' }.etikett }),
      st(460, 60, 10, E.elever, { etikett: { etikett: 'Skola B:' }.etikett, forts: true }) ]),
  // 5 [K 4127]
  g({ rubrik: 'Andelen av en sjö som var täckt av alger minskade från 80 % till 8 %. Noah säger att algerna minskade med 72 %.' }.rubrik, [
      val([{ alt: 'A Det är 72 procentenheter. I procent räknas minskningen på 80 %.' }.alt, { alt: 'B Inget är fel.' }.alt, { alt: 'C Minskningen ska räknas på 8 %.' }.alt], 'A Det är 72 procentenheter. I procent räknas minskningen på 80 %.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
      fr(ORD.forandringen, 80, 8, { fraga: { fraga: 'Hur många procent minskade algerna?' }.fraga, enhet: E.procentenheter }),
      andel(72, 80, '9/10', { forts: true }) ]),
  // 6 [L Arbeta tillsammans C; D G 56]
  g({ rubrik: 'I klass A är 80 % av 25 elever med i elevrådets aktiviteter. I klass B är 80 % av 40 elever med. Hur många procent fler elever är med i klass B än i klass A?' }.rubrik, [
      st(25, 80, 4, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
      st(40, 80, 10, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
      fr(ORD.skillnaden, 32, 20, { forts: true }),
      andel(12, 20, '60/100', { forts: true }) ]),
  // 7 [spiral blad 4]
  g({ rubrik: 'Välj ordet som fattas. Andelen som återvinner ökade från 45 % till 54 %. Den ökade med 9 ____.' }.rubrik, [
      val(VO, VO[1]) ]),
  // 8 [spiral blad 5]
  g({ rubrik: 'I år har 165 av 1 100 elever på en skola mobilfritt på rasterna. Förra året var det 36 av 300 elever. Hur många procentenheter större är andelen i år?' }.rubrik, [
      andel(165, 1100, '15/100', { etikett: { etikett: 'I år:' }.etikett }),
      andel(36, 300, '12/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 15, 12, { enhet: E.procentenheter, forts: true }) ])
] }); };

/* ── BLAD 1B — Jämför med procent ── */
BLAD['1B'] = function(){ return medNod({ titel: TITEL, dokument: dok('1B', 'golv'), grupper: [
  // 1 [D G 48; K 4302]
  g({ rubrik: 'Skillnaden är given. Dela med det du jämför med, det som står efter "än".' }.rubrik, [
      andel(882, 900, '98/100', { fraga: { fraga: 'Mira har 882 kr mer än Ida. Ida har 900 kr. Hur många procent mer har Mira än Ida?' }.fraga }),
      andel(272, 800, '34/100', { fraga: { fraga: 'Ali har 272 kr mindre än Noah. Noah har 800 kr. Hur många procent mindre har Ali än Noah?' }.fraga }),
      andel(85, 250, '17/50', { fraga: { fraga: 'Sam har 85 kr mer än Elias. Elias har 250 kr. Hur många procent mer har Sam än Elias?' }.fraga }) ]),
  // 2 [D G 49–52; K 4302]
  g({ rubrik: 'Hur många procent mer?' }.rubrik, [
      fr(ORD.skillnaden, 272, 200, { fraga: { fraga: 'Noah har 272 kr och Maja har 200 kr. Hur många procent mer pengar har Noah än Maja?' }.fraga }),
      andel(72, 200, '36/100', { forts: true }),
      fr(ORD.skillnaden, 1528, 800, { fraga: { fraga: 'Vara A kostar 1 528 kr och vara B kostar 800 kr. Hur många procent dyrare är vara A än vara B?' }.fraga }),
      andel(728, 800, '91/100', { forts: true }),
      fr(ORD.skillnaden, 264, 160, { fraga: { fraga: 'Ella har 264 kr och Nora har 160 kr. Hur många procent mer pengar har Ella än Nora?' }.fraga }),
      andel(104, 160, '13/20', { forts: true }),
      fr(ORD.skillnaden, 973, 700, { fraga: { fraga: 'Vara A kostar 973 kr och vara B kostar 700 kr. Hur många procent dyrare är vara A än vara B?' }.fraga }),
      andel(273, 700, '39/100', { forts: true }) ]),
  // 3 [D G 53–55; K 4327]
  g({ rubrik: 'Hur många procent mindre?' }.rubrik, [
      fr(ORD.skillnaden, 800, 424, { fraga: { fraga: 'Vara A kostar 424 kr och vara B kostar 800 kr. Hur många procent billigare är vara A än vara B?' }.fraga }),
      andel(376, 800, '47/100', { forts: true }),
      fr(ORD.skillnaden, 800, 448, { fraga: { fraga: 'Selma har 448 kr och Lova har 800 kr. Hur många procent mindre pengar har Selma än Lova?' }.fraga }),
      andel(352, 800, '44/100', { forts: true }),
      fr(ORD.skillnaden, 120, 48, { fraga: { fraga: 'Vara A kostar 48 kr och vara B kostar 120 kr. Hur många procent billigare är vara A än vara B?' }.fraga }),
      andel(72, 120, '3/5', { forts: true }),
      fr(ORD.skillnaden, 500, 380, { fraga: { fraga: 'Theo har 380 kr och Kim har 500 kr. Hur många procent mindre pengar har Theo än Kim?' }.fraga }),
      andel(120, 500, '24/100', { forts: true }) ]),
  // 4 [D G 56; I (Kalle och Lisa)]
  g({ rubrik: 'Jämför med procent.' }.rubrik, [
      fr(ORD.skillnaden, 280, 200, { fraga: { fraga: 'Planka A är 280 cm lång och planka B är 200 cm lång. Hur många procent längre är planka A än planka B?' }.fraga }),
      andel(80, 200, '40/100', { forts: true }),
      fr(ORD.skillnaden, 300, 195, { fraga: { fraga: 'Paket A väger 195 g och paket B väger 300 g. Hur många procent lättare är paket A än paket B?' }.fraga }),
      andel(105, 300, '35/100', { forts: true }),
      fr(ORD.skillnaden, 1134, 900, { fraga: { fraga: 'Elias fick 900 poäng. Alva fick 1 134 poäng. Hur många procent fler poäng fick Alva än Elias?' }.fraga }),
      andel(234, 900, '26/100', { forts: true }),
      fr(ORD.skillnaden, 300, 168, { fraga: { fraga: 'Bok B har 300 sidor. Bok A har 168 sidor. Hur många procent färre sidor har bok A än bok B?' }.fraga }),
      andel(132, 300, '44/100', { forts: true }) ]),
  // 5 [D G 50]
  g({ rubrik: 'Ett tåg kör 198 km/h och en buss kör 120 km/h. Hur många procent snabbare kör tåget än bussen?' }.rubrik, [
      fr(ORD.skillnaden, 198, 120),
      andel(78, 120, '13/20', { forts: true }) ]),
  // 6 [K 4327]
  g({ rubrik: 'I fredags kom 300 besökare. I lördags kom 183 besökare till en simhall. Hur många procent färre besökare kom i lördags än i fredags?' }.rubrik, [
      fr(ORD.skillnaden, 300, 183),
      andel(117, 300, '39/100', { forts: true }) ]),
  // 7 [G 78]
  g({ rubrik: 'Träd A är 28 m högt och träd B är 20 m högt. Hur många procent högre är träd A än träd B?' }.rubrik, [
      fr(ORD.skillnaden, 28, 20),
      andel(8, 20, '40/100', { forts: true }) ]),
  // 8 [I (Kalle och Lisa); K 4302]
  g({ rubrik: 'Vara A kostar 852 kr och vara B kostar 400 kr. Hur många procent dyrare är vara A än vara B?' }.rubrik, [
      fr(ORD.skillnaden, 852, 400),
      andel(452, 400, '113/100', { forts: true }) ])
] }); };

/* ── BLAD 2B — Åt båda hållen ── */
BLAD['2B'] = function(){ return medNod({ titel: TITEL, dokument: dok('2B', 'golv'), grupper: [
  // 1 [H avs. 8 ex. 1]
  g({ rubrik: 'Två priser är 24 kr och 30 kr. Skillnaden är 6 kr.' }.rubrik, [
      andel(6, 24, '1/4', { fraga: { fraga: 'Hur många procent av 24 kr är 6 kr?' }.fraga }),
      andel(6, 30, '1/5', { fraga: { fraga: 'Hur många procent av 30 kr är 6 kr?' }.fraga }) ]),
  // 2 [D G 48; L Arbeta tillsammans A]
  g({ rubrik: 'Vara A kostar 500 kr och vara B kostar 400 kr.' }.rubrik, [
      fr(ORD.skillnaden, 500, 400, { fraga: { fraga: 'Hur många procent dyrare är vara A än vara B?' }.fraga }),
      andel(100, 400, '25/100', { forts: true }),
      fr(ORD.skillnaden, 500, 400, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
      andel(100, 500, '20/100', { forts: true }) ]),
  // 3 [J Problem 4]
  g({ rubrik: 'Ett rep är 45 cm långt och ett snöre är 36 cm långt.' }.rubrik, [
      fr(ORD.skillnaden, 45, 36, { fraga: { fraga: 'Hur många procent längre är repet än snöret?' }.fraga }),
      andel(9, 36, '1/4', { forts: true }),
      fr(ORD.skillnaden, 45, 36, { fraga: { fraga: 'Hur många procent kortare är snöret än repet?' }.fraga }),
      andel(9, 45, '1/5', { forts: true }) ]),
  // 4 [I 2169]
  g({ rubrik: 'Lova fick 800 poäng och Mira fick 400 poäng.' }.rubrik, [
      fr(ORD.skillnaden, 800, 400, { fraga: { fraga: 'Hur många procent fler poäng fick Lova än Mira?' }.fraga }),
      andel(400, 400, null, { forts: true }),
      fr(ORD.skillnaden, 800, 400, { fraga: { fraga: 'Hur många procent färre poäng fick Mira än Lova?' }.fraga }),
      andel(400, 800, '50/100', { forts: true }) ]),
  // 5 [D G 56a–b; C 25]
  g({ rubrik: 'Paket A väger 500 g och paket B väger 200 g.' }.rubrik, [
      fr(ORD.skillnaden, 500, 200, { fraga: { fraga: 'Hur många procent tyngre är paket A än paket B?' }.fraga }),
      andel(300, 200, '150/100', { forts: true }),
      fr(ORD.skillnaden, 500, 200, { fraga: { fraga: 'Hur många procent lättare är paket B än paket A?' }.fraga }),
      andel(300, 500, '60/100', { forts: true }) ]),
  // 6 [H avs. 8 uppg. 12; I 2169]
  g({ rubrik: 'Sant eller falskt? Om en cykel kostar dubbelt så mycket som en hjälm, alltså 100 % mer, så kostar hjälmen 100 % mindre än cykeln.' }.rubrik, [
      val(SF, SF[1]) ]),
  // 7 [C 25–26; H avs. 8 A 20]
  g({ rubrik: 'Vara A är 25 % dyrare än vara B. Vara B kostar 96 kr.' }.rubrik, [
      tva(96, 25, 25, E.kr, '+', 96, 24, E.kr, { fraga: { fraga: 'Vad kostar vara A?' }.fraga }),
      fr(ORD.skillnaden, 120, 96, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
      andel(24, 120, '1/5', { forts: true }) ])
] }); };

/* ── BLAD 3B — Procentenheter och procent ── */
BLAD['3B'] = function(){ return medNod({ titel: TITEL, dokument: dok('3B', 'mellan'), grupper: [
  // 1 [K 4101; C 123a; B 62]
  g({ rubrik: 'Hur många procentenheter har andelen ändrats?' }.rubrik, [
      fr(ORD.forandringen, 15, 12, { fraga: { fraga: 'Från 12 % till 15 %.' }.fraga, enhet: E.procentenheter }),
      fr(ORD.forandringen, 25, 14, { fraga: { fraga: 'Från 25 % till 14 %.' }.fraga, enhet: E.procentenheter }),
      fr(ORD.forandringen, 26, 20, { fraga: { fraga: 'Från 20 % till 26 %.' }.fraga, enhet: E.procentenheter }),
      fr(ORD.forandringen, 36, 27, { fraga: { fraga: 'Från 36 % till 27 %.' }.fraga, enhet: E.procentenheter }) ]),
  // 2 [K 4102, 4106–4107; C 123b; F 2071–2074]
  g({ rubrik: 'Hur många procentenheter, och hur många procent, har andelen ändrats?' }.rubrik, [
      fr(ORD.forandringen, 38, 25, { fraga: { fraga: 'Från 25 % till 38 %.' }.fraga, enhet: E.procentenheter }),
      andel(13, 25, '52/100', { forts: true }),
      fr(ORD.forandringen, 24, 18, { fraga: { fraga: 'Från 24 % till 18 %.' }.fraga, enhet: E.procentenheter }),
      andel(6, 24, '1/4', { forts: true }),
      fr(ORD.forandringen, 13, 10, { fraga: { fraga: 'Från 10 % till 13 %.' }.fraga, enhet: E.procentenheter }),
      andel(3, 10, null, { forts: true }),
      fr(ORD.forandringen, 20, 14, { fraga: { fraga: 'Från 20 % till 14 %.' }.fraga, enhet: E.procentenheter }),
      andel(6, 20, '30/100', { forts: true }) ]),
  // 3 [C 126; E 101]
  g({ rubrik: 'Andelen elever som äter frukost ökade från 50 % till 64 %.' }.rubrik, [
      fr(ORD.forandringen, 64, 50, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(14, 50, '28/100', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
  // 4 [K 4111–4113; B 71–73]
  g({ rubrik: 'Andelen ekologiska varor i en butik minskade från 50 % till 27 %.' }.rubrik, [
      fr(ORD.forandringen, 50, 27, { fraga: { fraga: 'Hur många procentenheter minskade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(23, 50, '46/100', { fraga: { fraga: 'Hur många procent minskade andelen?' }.fraga }) ]),
  // 5 [C 127; E 105]
  g({ rubrik: 'Andelen elever som cyklar till skolan ökade från 25 % till 49 %.' }.rubrik, [
      fr(ORD.forandringen, 49, 25, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(24, 25, '96/100', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
  // 6 [E 126d–e; K 4116]
  g({ rubrik: 'Räntan på ett sparkonto sänktes från 4 % till 3,2 %.' }.rubrik, [
      fr(ORD.forandringen, 4, 3.2, { fraga: { fraga: 'Hur många procentenheter sänktes räntan?' }.fraga, enhet: E.procentenheter }),
      andel(0.8, 4, '8/40', { fraga: { fraga: 'Hur många procent sänktes räntan?' }.fraga }) ]),
  // 7 [spiral moment 4 blad 1]
  g({ rubrik: 'En mössa kostade 300 kr. Nu kostar den 552 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 552, 300),
      andel(252, 300, '84/100', { forts: true }) ]),
  // 8 [spiral blad 1]
  g({ rubrik: 'Elias fick 600 poäng. Lova fick 252 poäng. Hur många procent färre poäng fick Lova än Elias?' }.rubrik, [
      fr(ORD.skillnaden, 600, 252),
      andel(348, 600, '58/100', { forts: true }) ])
] }); };

/* ── BLAD 4B — Procent eller procentenheter ── */
BLAD['4B'] = function(){ return medNod({ titel: TITEL, dokument: dok('4B', 'mellan'), grupper: [
  // 1 [C 124; K 4128]
  g({ rubrik: 'Välj ordet som fattas: procent eller procentenheter.' }.rubrik, [
      val(VO, VO[1], { fraga: { fraga: 'Räntan ökade från 5 % till 7 %. Den ökade med 2 ____.' }.fraga }),
      val(VO, VO[0], { fraga: { fraga: 'Priset ökade från 170 kr till 187 kr. Det ökade med 10 ____.' }.fraga }),
      val(VO, VO[1], { fraga: { fraga: 'Andelen som går till fots minskade från 80 % till 68 %. Den minskade med 12 ____.' }.fraga }),
      val(VO, VO[0], { fraga: { fraga: 'Andelen som simmar ökade från 40 % till 48 %. Den ökade med 20 ____.' }.fraga }) ]),
  // 2 [C 125; F 2067]
  g({ rubrik: 'Andelen elever som spelar ett instrument ökade från 35 % till 49 %. Sant eller falskt?' }.rubrik, [
      val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 14 %.' }.fraga }),
      val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 14 procentenheter.' }.fraga }),
      val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 40 procentenheter.' }.fraga }),
      val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 40 %.' }.fraga }) ]),
  // 3 [K 4114]
  g({ rubrik: 'Andelen som läser på fritiden ökade från 50 % till 67 %. Olle säger att andelen ökade med 17 %.' }.rubrik, [
      val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt?' }.fraga }),
      fr(ORD.forandringen, 67, 50, { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga, enhet: E.procentenheter }),
      andel(17, 50, '34/100', { forts: true }) ]),
  // 4 [C 128b]
  g({ rubrik: 'Sant eller falskt? Ett pris ökade från 830 kr till 996 kr. Priset ökade med 166 procentenheter.' }.rubrik, [
      val(SF, SF[1]) ]),
  // 5 [K 4128]
  g({ rubrik: 'Andelen elever som är med i en förening är 40 %. Vilket ger störst andel?' }.rubrik, [
      val([{ alt: 'A Andelen ökar med 10 %.' }.alt, { alt: 'B Andelen ökar med 10 procentenheter.' }.alt, { alt: 'C Det blir lika.' }.alt], 'B Andelen ökar med 10 procentenheter.') ]),
  // 6 [K 4120]
  g({ rubrik: 'I klass A ökade andelen som cyklar med 20 %, från 20 %. I klass B ökade andelen med 2 procentenheter, från 23 %. I vilken klass är andelen som cyklar störst nu?' }.rubrik, [
      val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika stor' }.alt], 'B Klass B'),
      tva(20, 20, 10, '', '+', 20, 4, E.procent, { fraga: { fraga: 'Räkna andelen i klass A:' }.fraga, forts: true }) ]),
  // 7 [spiral blad 3]
  g({ rubrik: 'Andelen som tar bussen minskade från 25 % till 22 %. Hur många procentenheter och hur många procent minskade andelen?' }.rubrik, [
      fr(ORD.forandringen, 25, 22, { enhet: E.procentenheter }),
      andel(3, 25, '12/100', { forts: true }) ]),
  // 8 [spiral blad 2]
  g({ rubrik: 'Noah har 250 kr och Leo har 200 kr.' }.rubrik, [
      fr(ORD.skillnaden, 250, 200, { fraga: { fraga: 'Hur många procent mer pengar har Noah än Leo?' }.fraga }),
      andel(50, 200, '25/100', { forts: true }),
      fr(ORD.skillnaden, 250, 200, { fraga: { fraga: 'Hur många procent mindre pengar har Leo än Noah?' }.fraga }),
      andel(50, 250, '1/5', { forts: true }) ])
] }); };

/* ── BLAD 5B — Andelen först, och baklänges ── */
BLAD['5B'] = function(){ return medNod({ titel: TITEL, dokument: dok('5B', 'tak'), grupper: [
  // 1 [F 2064]
  g({ rubrik: 'Hur många procent är det?' }.rubrik, [
      andel(36, 40, '9/10', { fraga: { fraga: '36 av 40 elever.' }.fraga }),
      andel(52, 400, '13/100', { fraga: { fraga: '52 av 400 elever.' }.fraga }),
      andel(24, 160, '3/20', { fraga: { fraga: '24 av 160 elever.' }.fraga }) ]),
  // 2 [F 2076; C 133]
  g({ rubrik: 'På skola A är 232 av 400 elever i schackklubben. På skola B är 495 av 1 100 elever i schackklubben. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
      andel(232, 400, '58/100', { etikett: { etikett: 'Skola A:' }.etikett }),
      andel(495, 1100, '45/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 58, 45, { enhet: E.procentenheter, forts: true }) ]),
  // 3 [F 2077; B 63]
  g({ rubrik: 'Förra året var 387 av 900 elever på en skola i schackklubben. I år är 464 av 800 elever i schackklubben. Hur många procentenheter större är andelen i år?' }.rubrik, [
      andel(464, 800, '58/100', { etikett: { etikett: 'I år:' }.etikett }),
      andel(387, 900, '43/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 58, 43, { enhet: E.procentenheter, forts: true }) ]),
  // 4 [C 134; K 4125]
  g({ rubrik: 'På skola A är 162 av 600 elever med cykelhjälm. På skola B är 48 av 400 elever med cykelhjälm. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
      andel(162, 600, '27/100', { etikett: { etikett: 'Skola A:' }.etikett }),
      andel(48, 400, '12/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 27, 12, { enhet: E.procentenheter, forts: true }) ]),
  // 5 [C 135; F 2085]
  g({ rubrik: 'Räkna baklänges.' }.rubrik, [
      bak('−', 36, 6, { fraga: { fraga: 'Andelen elever som äter skollunch ökade med 6 procentenheter till 36 %. Hur stor var andelen före?' }.fraga }),
      bak('+', 9, 11, { fraga: { fraga: 'Andelen elever som går till skolan minskade med 11 procentenheter till 9 %. Hur stor var andelen före?' }.fraga }) ]),
  // 6 [K 4118, 4126]
  g({ rubrik: 'Andelen elever som spelar padel var 32 %. Den ökade med 50 %. Hur många procentenheter ökade andelen?' }.rubrik, [
      st(32, 50, 50, '') ]),
  // 7 [spiral blad 3]
  g({ rubrik: 'Andelen som har ett bibliotekskort ökade från 75 % till 90 %. Hur många procentenheter och hur många procent ökade andelen?' }.rubrik, [
      fr(ORD.forandringen, 90, 75, { enhet: E.procentenheter }),
      andel(15, 75, '1/5', { forts: true }) ]),
  // 8 [spiral blad 1]
  g({ rubrik: 'Paket A väger 970 g och paket B väger 500 g. Hur många procent tyngre är paket A än paket B?' }.rubrik, [
      fr(ORD.skillnaden, 970, 500),
      andel(470, 500, '94/100', { forts: true }) ])
] }); };

/* ── BLAD 6B — Jämföra andelar ── */
BLAD['6B'] = function(){ return medNod({ titel: TITEL, dokument: dok('6B', 'tak'), grupper: [
  // 1 [L Arbeta tillsammans B]
  g({ rubrik: 'Vilket är flest?' }.rubrik, [
      st(180, 30, 10, E.elever, { fraga: { fraga: '30 % av 180 elever.' }.fraga }),
      st(90, 40, 10, E.elever, { fraga: { fraga: '40 % av 90 elever.' }.fraga }),
      val([{ alt: 'A 30 % av 180' }.alt, { alt: 'B 40 % av 90' }.alt], 'A 30 % av 180', { fraga: { fraga: 'Vilket är flest?' }.fraga }) ]),
  // 2 [I "Vi ökade mest"; C 131]
  g({ rubrik: 'I en skolomröstning ökade Elevrådet från 5 % till 8 % av rösterna. Idrottsrådet ökade från 50 % till 56 %. Båda säger att de ökade mest.' }.rubrik, [
      fr(ORD.forandringen, 8, 5, { fraga: { fraga: 'Räkna för båda:' }.fraga, etikett: { etikett: 'Elevrådet:' }.etikett, enhet: E.procentenheter, forts: true }),
      andel(3, 5, null, { forts: true }),
      fr(ORD.forandringen, 56, 50, { etikett: { etikett: 'Idrottsrådet:' }.etikett, enhet: E.procentenheter, forts: true }),
      andel(6, 50, '12/100', { forts: true }),
      val([{ alt: 'A Elevrådet' }.alt, { alt: 'B Idrottsrådet' }.alt, { alt: 'C Lika' }.alt], 'B Idrottsrådet', { fraga: { fraga: 'Vem ökade mest i procentenheter?' }.fraga }),
      val([{ alt: 'A Elevrådet' }.alt, { alt: 'B Idrottsrådet' }.alt, { alt: 'C Lika' }.alt], 'A Elevrådet', { fraga: { fraga: 'Vem ökade mest i procent?' }.fraga }),
      val(SF, SF[0], { fraga: { fraga: 'Sant eller falskt? Båda kan ha rätt.' }.fraga }) ]),
  // 3 [L Arbeta tillsammans C]
  g({ rubrik: 'I klass A cyklar 70 % av 30 elever. I klass B cyklar 35 % av 120 elever. I vilken klass cyklar flest elever?' }.rubrik, [
      st(30, 70, 10, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
      st(120, 35, 5, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
      val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika många' }.alt], 'B Klass B', { forts: true }) ]),
  // 4 [L Arbeta tillsammans C; C 131]
  g({ rubrik: 'På skola A spelar 40 % av 390 elever ett instrument. På skola B spelar 35 % av 600 elever ett instrument. Jonas säger att fler elever spelar på skola A, eftersom andelen är större.' }.rubrik, [
      val([{ alt: 'A Jonas jämför andelar av olika helheter. Man måste räkna antalet.' }.alt, { alt: 'B Jonas har rätt.' }.alt, { alt: 'C Jonas skulle ha räknat skillnaden i procentenheter.' }.alt], 'A Jonas jämför andelar av olika helheter. Man måste räkna antalet.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
      st(390, 40, 10, E.elever, { fraga: { fraga: 'Räkna antalet på båda skolorna.' }.fraga, etikett: { etikett: 'Skola A:' }.etikett }),
      st(600, 35, 5, E.elever, { etikett: { etikett: 'Skola B:' }.etikett, forts: true }) ]),
  // 5 [K 4127]
  g({ rubrik: 'Andelen av en sjö som var täckt av alger minskade från 90 % till 27 %. Malte säger att algerna minskade med 63 %.' }.rubrik, [
      val([{ alt: 'A Minskningen ska räknas på 27 %.' }.alt, { alt: 'B Det är 63 procentenheter. I procent räknas minskningen på 90 %.' }.alt, { alt: 'C Inget är fel.' }.alt], 'B Det är 63 procentenheter. I procent räknas minskningen på 90 %.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
      fr(ORD.forandringen, 90, 27, { fraga: { fraga: 'Hur många procent minskade algerna?' }.fraga, enhet: E.procentenheter }),
      andel(63, 90, '7/10', { forts: true }) ]),
  // 6 [L Arbeta tillsammans C; D G 56]
  g({ rubrik: 'I klass A är 20 % av 250 elever med i elevrådets aktiviteter. I klass B är 35 % av 240 elever med. Hur många procent fler elever är med i klass B än i klass A?' }.rubrik, [
      st(250, 20, 10, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
      st(240, 35, 5, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
      fr(ORD.skillnaden, 84, 50, { forts: true }),
      andel(34, 50, '68/100', { forts: true }) ]),
  // 7 [spiral blad 4]
  g({ rubrik: 'Välj ordet som fattas. Andelen som återvinner ökade från 20 % till 29 %. Den ökade med 9 ____.' }.rubrik, [
      val(VO, VO[1]) ]),
  // 8 [spiral blad 5]
  g({ rubrik: 'I år har 440 av 800 elever på en skola mobilfritt på rasterna. Förra året var det 216 av 600 elever. Hur många procentenheter större är andelen i år?' }.rubrik, [
      andel(440, 800, '55/100', { etikett: { etikett: 'I år:' }.etikett }),
      andel(216, 600, '36/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
      fr(ORD.skillnaden, 55, 36, { enhet: E.procentenheter, forts: true }) ])
] }); };

/* MOMENTET: sex blad, varianterna A och B, utan bladtitlar (momentsidan: "Blad 1" … "Blad 6"). Spärren: NivaRad, krav
   80 % rätta rutor på bladet före; Blad 1 och 2 alltid öppna. roll: F i åk 7 (momentsidans märke). */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'], roll: 'fordjupning',
  nivaPrefix: 'k4d1', nivaId: 'procentenheter', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' }, { nr: 4, titel: '' }, { nr: 5, titel: '' },
          { nr: 6, titel: '' } ] };

window.BLAD_K4_D1_PROCENTENHETER = {
  MOMENT: MOMENT,
  blad: function(id){ var b = BLAD[String(id || '').toUpperCase()]; return b ? b() : null; },
  idn: function(){ return Object.keys(BLAD); },
  // Testet och metodträningen (E1–E6) bygger med samma svarsrader.
  TYPER: { fr: fr, bak: bak, andel: andel, st: st, tva: tva, val: val, SF: SF, VO: VO, ORD: ORD, E: E, NOD: NOD, g: g }
};
})();
