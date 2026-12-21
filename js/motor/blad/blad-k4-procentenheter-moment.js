/* blad-k4-procentenheter-moment.js — PROCENTENHETER I K1-FORMATET (åk 7, kapitel 4 Procent, avsnitt 6; F i åk 7, kärna
   i åk 8: åttans moment 5 länkar hit). Order Joachim 2026-12-21, "Bygg om Procentenheter i k1-formatet", som
   blad-k1-d6-moment.js: tre moment, ett per område och ett löv per moment, Blad 1–3 i A och B och "<Momentet>, Test 1".
     Jämför med procent   (moment-id pe-jamfor)          lövet proc-jamfor:rakna (nytt)
     Procentenheter       (moment-id pe-procentenheter)  lövet proc-procentenheter:rakna (Terminsprovets bok 6 loggar dit)
     Jämföra andelar      (moment-id pe-jamforandelar)   lövet proc-jamforandelar:rakna (nytt)
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Stöd: Byta form står först på momentsidan, aldrig låst.
   GENERERAD ur doc/innehall/ak8-procent-moment5-procentenheter-k1.md (procentchatten, kontrollräknad av ramverkschatten
   2026-12-21), ordagrant: uppgifterna, facit och svarsraderna. Ändra innehållsfilen och generera om, ändra inte bladen
   här för hand. De flyttade uppgifterna är desamma som i de gamla bladen 1–6 och Test 1 (blad-k4-d1-procentenheter.js
   bär sedan 2026-12-21 bara svarsradernas byggare, TYPER); hakparenteserna (förlagan) står bara i kommentarerna.
   SVARSRADERNA är bladens i moment 5 (besluten 2026-12-18 och 2026-12-19), inga nya radtyper: "Skillnaden = ▢ − ▢ = ▢" och
   "Förändringen = ▢ − ▢ = ▢ procentenheter" med uppgiftens två tal, det större först (kombo.exakt), Andelens rad (andelen
   räknad på det man jämför med), Delens stegrad, baklänges, välj ord, flerval och sant/falskt. En etikett ovanför en
   stegrad är radens fråga, eller etikett under frågan när deluppgiften har en ("Skola A:"); före Andelens rad och
   förändringsraden är den radens etikett. Skillnadsraden kan ha en enhet efter svaret ("= ▢ elever", Jämföra andelar
   Blad 2 uppgift 2).
   SPÄRREN: NivaRad per moment (k4d1_naddNiva<n>_pe-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på
   Blad 2. DEN GAMLA NYCKELN (k4d1_naddNiva<n>_procentenheter, sex blad) översätts när filen laddas, så att elever som har
   öppnat blad inte får dem låsta igen: gamla blad 3 nått (Jämför med procent klart) → Jämför med procent Blad 3, gamla
   blad 4 nått → Procentenheter Blad 3, gamla blad 6 nått → Jämföra andelar Blad 3. Bara tillägg; ingen nyckel tas bort.
   DE GAMLA ADRESSERNA (?moment=procentenheter&blad=<n><v>): GAMLA ger momentet och bladet där det mesta av det gamla
   bladets innehåll står nu (uppgiftssidan leder dit, med varianten, ?ar= och ?retur=).
   Testen ("jamfor1", "procentenheter1", "jamforandelar1") listas också i blad-k4-d1-test.js (uppgiftssidans ?test=).
   Metodträningen: E1–E2, E3–E5 och E6 ur blad-k4-d1-metod.js (oförändrade). Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var P = W.BLAD_K4_D1_PROCENT, PE = W.BLAD_K4_D1_PROCENTENHETER; if(!P || !PE) return;
var Y = P.TYPER, T = PE.TYPER;
var fr = T.fr, bak = T.bak, andel = T.andel, st = T.st, tva = T.tva, val = T.val, SF = T.SF, VO = T.VO, ORD = T.ORD, E = T.E, g = T.g;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  jamfor:         { titel: 'Jämför med procent' }.titel,
  procentenheter: { titel: 'Procentenheter' }.titel,
  jamforandelar:  { titel: 'Jämföra andelar' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var LOV = { jamfor: 'proc-jamfor:rakna', procentenheter: 'proc-procentenheter:rakna', jamforandelar: 'proc-jamforandelar:rakna' };
var ID = { jamfor: 'pe-jamfor', procentenheter: 'pe-procentenheter', jamforandelar: 'pe-jamforandelar' };
var METOD_LOV = { jamfor: ['E1', 'E2'], procentenheter: ['E3', 'E4', 'E5'], jamforandelar: ['E6'] };
function dok(mid, blad, tak){
  return { del: 'Del 1 Procent', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'fördjupning',
           metod: 'Jämföra med procent och med procentenheter; andelen räknas på det man jämför med', takregel: tak,
           kalla: 'doc/innehall/ak8-procent-moment5-procentenheter-k1.md' };
}

/* ═════════════ JAMFOR: BLAD 1–3, A OCH B (innehållsfilen, # Moment) ═════════════ */
function bladen_jamfor(){
  function medNod(b){ return Y.medNod(LOV.jamfor, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1A', 'golv'), grupper: [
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
    // 5 [H avs. 8 ex. 1]
    g({ rubrik: 'Två priser är 76 kr och 95 kr. Skillnaden är 19 kr.' }.rubrik, [
        andel(19, 76, '1/4', { fraga: { fraga: 'Hur många procent av 76 kr är 19 kr?' }.fraga }),
        andel(19, 95, '1/5', { fraga: { fraga: 'Hur många procent av 95 kr är 19 kr?' }.fraga }) ]),
    // 6 [D G 48; L Arbeta tillsammans A]
    g({ rubrik: 'Vara A kostar 55 kr och vara B kostar 44 kr.' }.rubrik, [
        fr(ORD.skillnaden, 55, 44, { fraga: { fraga: 'Hur många procent dyrare är vara A än vara B?' }.fraga }),
        andel(11, 44, '1/4', { forts: true }),
        fr(ORD.skillnaden, 55, 44, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
        andel(11, 55, '1/5', { forts: true }) ]),
    // 7 [J Problem 4]
    g({ rubrik: 'Ett rep är 85 cm långt och ett snöre är 68 cm långt.' }.rubrik, [
        fr(ORD.skillnaden, 85, 68, { fraga: { fraga: 'Hur många procent längre är repet än snöret?' }.fraga }),
        andel(17, 68, '1/4', { forts: true }),
        fr(ORD.skillnaden, 85, 68, { fraga: { fraga: 'Hur många procent kortare är snöret än repet?' }.fraga }),
        andel(17, 85, '1/5', { forts: true }) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2A', 'mellan'), grupper: [
    // 1 [D G 50]
    g({ rubrik: 'Ett tåg kör 213 km/h och en buss kör 150 km/h. Hur många procent snabbare kör tåget än bussen?' }.rubrik, [
        fr(ORD.skillnaden, 213, 150),
        andel(63, 150, '21/50', { forts: true }) ]),
    // 2 [K 4327]
    g({ rubrik: 'I fredags kom 600 besökare. I lördags kom 282 besökare till en simhall. Hur många procent färre besökare kom i lördags än i fredags?' }.rubrik, [
        fr(ORD.skillnaden, 600, 282),
        andel(318, 600, '53/100', { forts: true }) ]),
    // 3 [G 78]
    g({ rubrik: 'Träd A är 46 m högt och träd B är 25 m högt. Hur många procent högre är träd A än träd B?' }.rubrik, [
        fr(ORD.skillnaden, 46, 25),
        andel(21, 25, '84/100', { forts: true }) ]),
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
    // 6 [D G 48–56; K 4302, 4327]
    g({ rubrik: 'Alva fick 200 poäng. Ella fick 108 poäng. Hur många procent färre poäng fick Ella än Alva?' }.rubrik, [
        fr(ORD.skillnaden, 200, 108),
        andel(92, 200, '46/100', { forts: true }) ]),
    // 7 [D G 48–56; K 4302, 4327]
    g({ rubrik: 'Paket A väger 490 g och paket B väger 250 g. Hur många procent tyngre är paket A än paket B?' }.rubrik, [
        fr(ORD.skillnaden, 490, 250),
        andel(240, 250, '24/25', { forts: true }) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3A', 'tak'), grupper: [
    // 1 [I (Kalle och Lisa); K 4302]
    g({ rubrik: 'Vara A kostar 572 kr och vara B kostar 200 kr. Hur många procent dyrare är vara A än vara B?' }.rubrik, [
        fr(ORD.skillnaden, 572, 200),
        andel(372, 200, '186/100', { forts: true }) ]),
    // 2 [H avs. 8 uppg. 12; I 2169]
    g({ rubrik: 'Sant eller falskt? Om en jacka är 25 % dyrare än en tröja, så är tröjan 25 % billigare än jackan.' }.rubrik, [
        val(SF, SF[1]) ]),
    // 3 [C 25–26; H avs. 8 A 20]
    g({ rubrik: 'Vara A är 25 % dyrare än vara B. Vara B kostar 52 kr.' }.rubrik, [
        tva(52, 25, 25, E.kr, '+', 52, 13, E.kr, { fraga: { fraga: 'Vad kostar vara A?' }.fraga }),
        fr(ORD.skillnaden, 65, 52, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
        andel(13, 65, '1/5', { forts: true }) ]),
    // 4 [D G 56; I 2169]
    g({ rubrik: 'En väska kostar 150 kr och en mössa kostar 60 kr. Sara räknar hur många procent dyrare väskan är än mössan: 90/150 = 60 %.' }.rubrik, [
        val([{ alt: 'A Sara har rätt.' }.alt, { alt: 'B Sara har delat med väskans pris. Hon ska dela med mössans pris, det som står efter "än".' }.alt, { alt: 'C Sara skulle ha räknat i procentenheter.' }.alt], 'B Sara har delat med väskans pris. Hon ska dela med mössans pris, det som står efter "än".', { fraga: { fraga: 'Vad är fel?' }.fraga }),
        fr(ORD.skillnaden, 150, 60, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
        andel(90, 60, '3/2', { forts: true }) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1B', 'golv'), grupper: [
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
    // 5 [H avs. 8 ex. 1]
    g({ rubrik: 'Två priser är 24 kr och 30 kr. Skillnaden är 6 kr.' }.rubrik, [
        andel(6, 24, '1/4', { fraga: { fraga: 'Hur många procent av 24 kr är 6 kr?' }.fraga }),
        andel(6, 30, '1/5', { fraga: { fraga: 'Hur många procent av 30 kr är 6 kr?' }.fraga }) ]),
    // 6 [D G 48; L Arbeta tillsammans A]
    g({ rubrik: 'Vara A kostar 500 kr och vara B kostar 400 kr.' }.rubrik, [
        fr(ORD.skillnaden, 500, 400, { fraga: { fraga: 'Hur många procent dyrare är vara A än vara B?' }.fraga }),
        andel(100, 400, '25/100', { forts: true }),
        fr(ORD.skillnaden, 500, 400, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
        andel(100, 500, '20/100', { forts: true }) ]),
    // 7 [J Problem 4]
    g({ rubrik: 'Ett rep är 45 cm långt och ett snöre är 36 cm långt.' }.rubrik, [
        fr(ORD.skillnaden, 45, 36, { fraga: { fraga: 'Hur många procent längre är repet än snöret?' }.fraga }),
        andel(9, 36, '1/4', { forts: true }),
        fr(ORD.skillnaden, 45, 36, { fraga: { fraga: 'Hur många procent kortare är snöret än repet?' }.fraga }),
        andel(9, 45, '1/5', { forts: true }) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2B', 'mellan'), grupper: [
    // 1 [D G 50]
    g({ rubrik: 'Ett tåg kör 198 km/h och en buss kör 120 km/h. Hur många procent snabbare kör tåget än bussen?' }.rubrik, [
        fr(ORD.skillnaden, 198, 120),
        andel(78, 120, '13/20', { forts: true }) ]),
    // 2 [K 4327]
    g({ rubrik: 'I fredags kom 300 besökare. I lördags kom 183 besökare till en simhall. Hur många procent färre besökare kom i lördags än i fredags?' }.rubrik, [
        fr(ORD.skillnaden, 300, 183),
        andel(117, 300, '39/100', { forts: true }) ]),
    // 3 [G 78]
    g({ rubrik: 'Träd A är 28 m högt och träd B är 20 m högt. Hur många procent högre är träd A än träd B?' }.rubrik, [
        fr(ORD.skillnaden, 28, 20),
        andel(8, 20, '40/100', { forts: true }) ]),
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
    // 6 [D G 48–56; K 4302, 4327]
    g({ rubrik: 'Elias fick 600 poäng. Lova fick 252 poäng. Hur många procent färre poäng fick Lova än Elias?' }.rubrik, [
        fr(ORD.skillnaden, 600, 252),
        andel(348, 600, '58/100', { forts: true }) ]),
    // 7 [D G 48–56; K 4302, 4327]
    g({ rubrik: 'Paket A väger 970 g och paket B väger 500 g. Hur många procent tyngre är paket A än paket B?' }.rubrik, [
        fr(ORD.skillnaden, 970, 500),
        andel(470, 500, '94/100', { forts: true }) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3B', 'tak'), grupper: [
    // 1 [I (Kalle och Lisa); K 4302]
    g({ rubrik: 'Vara A kostar 852 kr och vara B kostar 400 kr. Hur många procent dyrare är vara A än vara B?' }.rubrik, [
        fr(ORD.skillnaden, 852, 400),
        andel(452, 400, '113/100', { forts: true }) ]),
    // 2 [H avs. 8 uppg. 12; I 2169]
    g({ rubrik: 'Sant eller falskt? Om en cykel kostar dubbelt så mycket som en hjälm, alltså 100 % mer, så kostar hjälmen 100 % mindre än cykeln.' }.rubrik, [
        val(SF, SF[1]) ]),
    // 3 [C 25–26; H avs. 8 A 20]
    g({ rubrik: 'Vara A är 25 % dyrare än vara B. Vara B kostar 96 kr.' }.rubrik, [
        tva(96, 25, 25, E.kr, '+', 96, 24, E.kr, { fraga: { fraga: 'Vad kostar vara A?' }.fraga }),
        fr(ORD.skillnaden, 120, 96, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
        andel(24, 120, '1/5', { forts: true }) ]),
    // 4 [D G 56; I 2169]
    g({ rubrik: 'En smörgås kostar 20 kr och en banan kostar 8 kr. Melvin räknar hur många procent dyrare smörgåsen är än bananen: 12/20 = 60 %.' }.rubrik, [
        val([{ alt: 'A Melvin har delat med smörgåsens pris. Han ska dela med bananens pris, det som står efter "än".' }.alt, { alt: 'B Melvin skulle ha räknat i procentenheter.' }.alt, { alt: 'C Melvin har rätt.' }.alt], 'A Melvin har delat med smörgåsens pris. Han ska dela med bananens pris, det som står efter "än".', { fraga: { fraga: 'Vad är fel?' }.fraga }),
        fr(ORD.skillnaden, 20, 8, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
        andel(12, 8, '3/2', { forts: true }) ])
  ] }); }
  };
}

/* ═════════════ PROCENTENHETER: BLAD 1–3, A OCH B (innehållsfilen, # Moment) ═════════════ */
function bladen_procentenheter(){
  function medNod(b){ return Y.medNod(LOV.procentenheter, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.procentenheter, dokument: dok('procentenheter', '1A', 'golv'), grupper: [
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
    // 3 [C 124; K 4128]
    g({ rubrik: 'Välj ordet som fattas: procent eller procentenheter.' }.rubrik, [
        val(VO, VO[1], { fraga: { fraga: 'Räntan ökade från 8 % till 10 %. Den ökade med 2 ____.' }.fraga }),
        val(VO, VO[0], { fraga: { fraga: 'Priset ökade från 340 kr till 357 kr. Det ökade med 5 ____.' }.fraga }),
        val(VO, VO[1], { fraga: { fraga: 'Andelen som går till fots minskade från 25 % till 17 %. Den minskade med 8 ____.' }.fraga }),
        val(VO, VO[0], { fraga: { fraga: 'Andelen som simmar ökade från 20 % till 25 %. Den ökade med 25 ____.' }.fraga }) ]),
    // 4 [F 2064]
    g({ rubrik: 'Hur många procent är det?' }.rubrik, [
        andel(28, 40, '7/10', { fraga: { fraga: '28 av 40 elever.' }.fraga }),
        andel(120, 1200, '10/100', { fraga: { fraga: '120 av 1 200 elever.' }.fraga }),
        andel(96, 150, '16/25', { fraga: { fraga: '96 av 150 elever.' }.fraga }) ]),
    // 5 [C 135; F 2085]
    g({ rubrik: 'Räkna baklänges.' }.rubrik, [
        bak('−', 24, 9, { fraga: { fraga: 'Andelen elever som äter skollunch ökade med 9 procentenheter till 24 %. Hur stor var andelen före?' }.fraga }),
        bak('+', 17, 3, { fraga: { fraga: 'Andelen elever som går till skolan minskade med 3 procentenheter till 17 %. Hur stor var andelen före?' }.fraga }) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.procentenheter, dokument: dok('procentenheter', '2A', 'mellan'), grupper: [
    // 1 [C 126; E 101]
    g({ rubrik: 'Andelen elever som äter frukost ökade från 25 % till 40 %.' }.rubrik, [
        fr(ORD.forandringen, 40, 25, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(15, 25, '60/100', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
    // 2 [K 4111–4113; B 71–73]
    g({ rubrik: 'Andelen hushåll med solceller i en kommun minskade från 50 % till 47 %.' }.rubrik, [
        fr(ORD.forandringen, 50, 47, { fraga: { fraga: 'Hur många procentenheter minskade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(3, 50, '6/100', { fraga: { fraga: 'Hur många procent minskade andelen?' }.fraga }) ]),
    // 3 [C 127; E 105]
    g({ rubrik: 'Andelen elever som cyklar till skolan ökade från 70 % till 91 %.' }.rubrik, [
        fr(ORD.forandringen, 91, 70, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(21, 70, '3/10', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
    // 4 [K 4114]
    g({ rubrik: 'Andelen som läser på fritiden ökade från 36 % till 45 %. Emma säger att andelen ökade med 9 %.' }.rubrik, [
        val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt?' }.fraga }),
        fr(ORD.forandringen, 45, 36, { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(9, 36, '1/4', { forts: true }) ]),
    // 5 [K 4101–4113; C 123, 126]
    g({ rubrik: 'Andelen som tar bussen minskade från 92 % till 69 %. Hur många procentenheter och hur många procent minskade andelen?' }.rubrik, [
        fr(ORD.forandringen, 92, 69, { enhet: E.procentenheter }),
        andel(23, 92, '1/4', { forts: true }) ]),
    // 6 [F 2076; C 133]
    g({ rubrik: 'På skola A är 371 av 700 elever i schackklubben. På skola B är 282 av 600 elever i schackklubben. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
        andel(371, 700, '53/100', { etikett: { etikett: 'Skola A:' }.etikett }),
        andel(282, 600, '47/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 53, 47, { enhet: E.procentenheter, forts: true }) ]),
    // 7 [F 2077; B 63]
    g({ rubrik: 'Förra året var 215 av 500 elever på en skola i skolkören. I år är 120 av 200 elever i skolkören. Hur många procentenheter större är andelen i år?' }.rubrik, [
        andel(120, 200, '60/100', { etikett: { etikett: 'I år:' }.etikett }),
        andel(215, 500, '43/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 60, 43, { enhet: E.procentenheter, forts: true }) ]),
    // 8 [C 134; K 4125]
    g({ rubrik: 'På skola A är 156 av 400 elever i skolkören. På skola B är 315 av 900 elever i skolkören. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
        andel(156, 400, '39/100', { etikett: { etikett: 'Skola A:' }.etikett }),
        andel(315, 900, '35/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 39, 35, { enhet: E.procentenheter, forts: true }) ]),
    // 9 [K 4101–4113; C 123, 126]
    g({ rubrik: 'Andelen som har ett bibliotekskort ökade från 20 % till 34 %. Hur många procentenheter och hur många procent ökade andelen?' }.rubrik, [
        fr(ORD.forandringen, 34, 20, { enhet: E.procentenheter }),
        andel(14, 20, '70/100', { forts: true }) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.procentenheter, dokument: dok('procentenheter', '3A', 'tak'), grupper: [
    // 1 [E 126d–e; K 4116]
    g({ rubrik: 'Räntan på ett sparkonto ökade från 1,5 % till 1,8 %.' }.rubrik, [
        fr(ORD.forandringen, 1.8, 1.5, { fraga: { fraga: 'Hur många procentenheter ökade räntan?' }.fraga, enhet: E.procentenheter }),
        andel(0.3, 1.5, '3/15', { fraga: { fraga: 'Hur många procent ökade räntan?' }.fraga }) ]),
    // 2 [C 125; F 2067]
    g({ rubrik: 'Andelen elever som spelar ett instrument ökade från 44 % till 55 %. Sant eller falskt?' }.rubrik, [
        val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 11 procentenheter.' }.fraga }),
        val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 11 %.' }.fraga }),
        val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 25 %.' }.fraga }),
        val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 25 procentenheter.' }.fraga }) ]),
    // 3 [C 128b]
    g({ rubrik: 'Sant eller falskt? Ett pris ökade från 630 kr till 693 kr. Priset ökade med 63 procentenheter.' }.rubrik, [
        val(SF, SF[1]) ]),
    // 4 [K 4128]
    g({ rubrik: 'Andelen elever som är med i en förening är 30 %. Vilket ger störst andel?' }.rubrik, [
        val([{ alt: 'A Andelen ökar med 10 %.' }.alt, { alt: 'B Andelen ökar med 10 procentenheter.' }.alt, { alt: 'C Det blir lika.' }.alt], 'B Andelen ökar med 10 procentenheter.') ]),
    // 5 [K 4120]
    g({ rubrik: 'I klass A ökade andelen som cyklar med 25 %, från 16 %. I klass B ökade andelen med 4 procentenheter, från 17 %. I vilken klass är andelen som cyklar störst nu?' }.rubrik, [
        val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika stor' }.alt], 'B Klass B'),
        tva(16, 25, 25, '', '+', 16, 4, E.procent, { fraga: { fraga: 'Räkna andelen i klass A:' }.fraga, forts: true }) ]),
    // 6 [K 4118, 4126]
    g({ rubrik: 'Andelen elever som spelar padel var 40 %. Den ökade med 10 %. Hur många procentenheter ökade andelen?' }.rubrik, [
        st(40, 10, 10, '') ]),
    // 7 [K 4327; moment 4]
    g({ rubrik: 'En stol kostade 400 kr. Nu kostar den 720 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 720, 400),
        andel(320, 400, '80/100', { forts: true }) ]),
    // 8 [D G 56a–b; I 2169]
    g({ rubrik: 'Omar har 200 kr och Ida har 160 kr.' }.rubrik, [
        fr(ORD.skillnaden, 200, 160, { fraga: { fraga: 'Hur många procent mer pengar har Omar än Ida?' }.fraga }),
        andel(40, 160, '1/4', { forts: true }),
        fr(ORD.skillnaden, 200, 160, { fraga: { fraga: 'Hur många procent mindre pengar har Ida än Omar?' }.fraga }),
        andel(40, 200, '20/100', { forts: true }) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.procentenheter, dokument: dok('procentenheter', '1B', 'golv'), grupper: [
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
    // 3 [C 124; K 4128]
    g({ rubrik: 'Välj ordet som fattas: procent eller procentenheter.' }.rubrik, [
        val(VO, VO[1], { fraga: { fraga: 'Räntan ökade från 5 % till 7 %. Den ökade med 2 ____.' }.fraga }),
        val(VO, VO[0], { fraga: { fraga: 'Priset ökade från 170 kr till 187 kr. Det ökade med 10 ____.' }.fraga }),
        val(VO, VO[1], { fraga: { fraga: 'Andelen som går till fots minskade från 80 % till 68 %. Den minskade med 12 ____.' }.fraga }),
        val(VO, VO[0], { fraga: { fraga: 'Andelen som simmar ökade från 40 % till 48 %. Den ökade med 20 ____.' }.fraga }) ]),
    // 4 [F 2064]
    g({ rubrik: 'Hur många procent är det?' }.rubrik, [
        andel(36, 40, '9/10', { fraga: { fraga: '36 av 40 elever.' }.fraga }),
        andel(52, 400, '13/100', { fraga: { fraga: '52 av 400 elever.' }.fraga }),
        andel(24, 160, '3/20', { fraga: { fraga: '24 av 160 elever.' }.fraga }) ]),
    // 5 [C 135; F 2085]
    g({ rubrik: 'Räkna baklänges.' }.rubrik, [
        bak('−', 36, 6, { fraga: { fraga: 'Andelen elever som äter skollunch ökade med 6 procentenheter till 36 %. Hur stor var andelen före?' }.fraga }),
        bak('+', 9, 11, { fraga: { fraga: 'Andelen elever som går till skolan minskade med 11 procentenheter till 9 %. Hur stor var andelen före?' }.fraga }) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.procentenheter, dokument: dok('procentenheter', '2B', 'mellan'), grupper: [
    // 1 [C 126; E 101]
    g({ rubrik: 'Andelen elever som äter frukost ökade från 50 % till 64 %.' }.rubrik, [
        fr(ORD.forandringen, 64, 50, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(14, 50, '28/100', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
    // 2 [K 4111–4113; B 71–73]
    g({ rubrik: 'Andelen ekologiska varor i en butik minskade från 50 % till 27 %.' }.rubrik, [
        fr(ORD.forandringen, 50, 27, { fraga: { fraga: 'Hur många procentenheter minskade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(23, 50, '46/100', { fraga: { fraga: 'Hur många procent minskade andelen?' }.fraga }) ]),
    // 3 [C 127; E 105]
    g({ rubrik: 'Andelen elever som cyklar till skolan ökade från 25 % till 49 %.' }.rubrik, [
        fr(ORD.forandringen, 49, 25, { fraga: { fraga: 'Hur många procentenheter ökade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(24, 25, '96/100', { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga }) ]),
    // 4 [K 4114]
    g({ rubrik: 'Andelen som läser på fritiden ökade från 50 % till 67 %. Olle säger att andelen ökade med 17 %.' }.rubrik, [
        val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt?' }.fraga }),
        fr(ORD.forandringen, 67, 50, { fraga: { fraga: 'Hur många procent ökade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(17, 50, '34/100', { forts: true }) ]),
    // 5 [K 4101–4113; C 123, 126]
    g({ rubrik: 'Andelen som tar bussen minskade från 25 % till 22 %. Hur många procentenheter och hur många procent minskade andelen?' }.rubrik, [
        fr(ORD.forandringen, 25, 22, { enhet: E.procentenheter }),
        andel(3, 25, '12/100', { forts: true }) ]),
    // 6 [F 2076; C 133]
    g({ rubrik: 'På skola A är 232 av 400 elever i schackklubben. På skola B är 495 av 1 100 elever i schackklubben. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
        andel(232, 400, '58/100', { etikett: { etikett: 'Skola A:' }.etikett }),
        andel(495, 1100, '45/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 58, 45, { enhet: E.procentenheter, forts: true }) ]),
    // 7 [F 2077; B 63]
    g({ rubrik: 'Förra året var 387 av 900 elever på en skola i schackklubben. I år är 464 av 800 elever i schackklubben. Hur många procentenheter större är andelen i år?' }.rubrik, [
        andel(464, 800, '58/100', { etikett: { etikett: 'I år:' }.etikett }),
        andel(387, 900, '43/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 58, 43, { enhet: E.procentenheter, forts: true }) ]),
    // 8 [C 134; K 4125]
    g({ rubrik: 'På skola A är 162 av 600 elever med cykelhjälm. På skola B är 48 av 400 elever med cykelhjälm. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
        andel(162, 600, '27/100', { etikett: { etikett: 'Skola A:' }.etikett }),
        andel(48, 400, '12/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 27, 12, { enhet: E.procentenheter, forts: true }) ]),
    // 9 [K 4101–4113; C 123, 126]
    g({ rubrik: 'Andelen som har ett bibliotekskort ökade från 75 % till 90 %. Hur många procentenheter och hur många procent ökade andelen?' }.rubrik, [
        fr(ORD.forandringen, 90, 75, { enhet: E.procentenheter }),
        andel(15, 75, '1/5', { forts: true }) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.procentenheter, dokument: dok('procentenheter', '3B', 'tak'), grupper: [
    // 1 [E 126d–e; K 4116]
    g({ rubrik: 'Räntan på ett sparkonto sänktes från 4 % till 3,2 %.' }.rubrik, [
        fr(ORD.forandringen, 4, 3.2, { fraga: { fraga: 'Hur många procentenheter sänktes räntan?' }.fraga, enhet: E.procentenheter }),
        andel(0.8, 4, '8/40', { fraga: { fraga: 'Hur många procent sänktes räntan?' }.fraga }) ]),
    // 2 [C 125; F 2067]
    g({ rubrik: 'Andelen elever som spelar ett instrument ökade från 35 % till 49 %. Sant eller falskt?' }.rubrik, [
        val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 14 %.' }.fraga }),
        val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 14 procentenheter.' }.fraga }),
        val(SF, SF[1], { fraga: { fraga: 'Andelen ökade med 40 procentenheter.' }.fraga }),
        val(SF, SF[0], { fraga: { fraga: 'Andelen ökade med 40 %.' }.fraga }) ]),
    // 3 [C 128b]
    g({ rubrik: 'Sant eller falskt? Ett pris ökade från 830 kr till 996 kr. Priset ökade med 166 procentenheter.' }.rubrik, [
        val(SF, SF[1]) ]),
    // 4 [K 4128]
    g({ rubrik: 'Andelen elever som är med i en förening är 40 %. Vilket ger störst andel?' }.rubrik, [
        val([{ alt: 'A Andelen ökar med 10 %.' }.alt, { alt: 'B Andelen ökar med 10 procentenheter.' }.alt, { alt: 'C Det blir lika.' }.alt], 'B Andelen ökar med 10 procentenheter.') ]),
    // 5 [K 4120]
    g({ rubrik: 'I klass A ökade andelen som cyklar med 20 %, från 20 %. I klass B ökade andelen med 2 procentenheter, från 23 %. I vilken klass är andelen som cyklar störst nu?' }.rubrik, [
        val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika stor' }.alt], 'B Klass B'),
        tva(20, 20, 10, '', '+', 20, 4, E.procent, { fraga: { fraga: 'Räkna andelen i klass A:' }.fraga, forts: true }) ]),
    // 6 [K 4118, 4126]
    g({ rubrik: 'Andelen elever som spelar padel var 32 %. Den ökade med 50 %. Hur många procentenheter ökade andelen?' }.rubrik, [
        st(32, 50, 50, '') ]),
    // 7 [K 4327; moment 4]
    g({ rubrik: 'En mössa kostade 300 kr. Nu kostar den 552 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 552, 300),
        andel(252, 300, '84/100', { forts: true }) ]),
    // 8 [D G 56a–b; I 2169]
    g({ rubrik: 'Noah har 250 kr och Leo har 200 kr.' }.rubrik, [
        fr(ORD.skillnaden, 250, 200, { fraga: { fraga: 'Hur många procent mer pengar har Noah än Leo?' }.fraga }),
        andel(50, 200, '25/100', { forts: true }),
        fr(ORD.skillnaden, 250, 200, { fraga: { fraga: 'Hur många procent mindre pengar har Leo än Noah?' }.fraga }),
        andel(50, 250, '1/5', { forts: true }) ])
  ] }); }
  };
}

/* ═════════════ JAMFORANDELAR: BLAD 1–3, A OCH B (innehållsfilen, # Moment) ═════════════ */
function bladen_jamforandelar(){
  function medNod(b){ return Y.medNod(LOV.jamforandelar, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.jamforandelar, dokument: dok('jamforandelar', '1A', 'golv'), grupper: [
    // 1 [L Arbeta tillsammans B]
    g({ rubrik: 'Vilket är flest?' }.rubrik, [
        st(36, 25, 25, E.elever, { fraga: { fraga: '25 % av 36 elever.' }.fraga }),
        st(20, 60, 10, E.elever, { fraga: { fraga: '60 % av 20 elever.' }.fraga }),
        val([{ alt: 'A 25 % av 36' }.alt, { alt: 'B 60 % av 20' }.alt], 'B 60 % av 20', { fraga: { fraga: 'Vilket är flest?' }.fraga }) ]),
    // 2 [L Arbeta tillsammans C]
    g({ rubrik: 'I klass A cyklar 80 % av 30 elever. I klass B cyklar 60 % av 75 elever. I vilken klass cyklar flest elever?' }.rubrik, [
        st(30, 80, 10, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
        st(75, 60, 4, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
        val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika många' }.alt], 'B Klass B', { forts: true }) ]),
    // 3 [I "Vi ökade mest"; C 131]
    g({ rubrik: 'I en skolomröstning ökade Gröna listan från 20 % till 23 % av rösterna. Blå listan ökade från 50 % till 57 %. Båda säger att de ökade mest.' }.rubrik, [
        fr(ORD.forandringen, 23, 20, { fraga: { fraga: 'Räkna för båda:' }.fraga, etikett: { etikett: 'Gröna listan:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(3, 20, '15/100', { forts: true }),
        fr(ORD.forandringen, 57, 50, { etikett: { etikett: 'Blå listan:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(7, 50, '14/100', { forts: true }),
        val([{ alt: 'A Gröna listan' }.alt, { alt: 'B Blå listan' }.alt, { alt: 'C Lika' }.alt], 'B Blå listan', { fraga: { fraga: 'Vem ökade mest i procentenheter?' }.fraga }),
        val([{ alt: 'A Gröna listan' }.alt, { alt: 'B Blå listan' }.alt, { alt: 'C Lika' }.alt], 'A Gröna listan', { fraga: { fraga: 'Vem ökade mest i procent?' }.fraga }),
        val(SF, SF[0], { fraga: { fraga: 'Sant eller falskt? Båda kan ha rätt.' }.fraga }) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.jamforandelar, dokument: dok('jamforandelar', '2A', 'mellan'), grupper: [
    // 1 [C 131; F 2076]
    g({ rubrik: 'I klass A har 87 av 150 elever ett fritidsjobb. I klass B har 125 av 250 elever ett fritidsjobb. I vilken klass är andelen med fritidsjobb störst?' }.rubrik, [
        andel(87, 150, '29/50', { etikett: { etikett: 'Klass A:' }.etikett }),
        andel(125, 250, '1/2', { etikett: { etikett: 'Klass B:' }.etikett, forts: true }),
        val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika stor' }.alt], 'A Klass A', { forts: true }) ]),
    // 2 [L Arbeta tillsammans B]
    g({ rubrik: 'På skola A äter 30 % av 530 elever frukost i skolan. På skola B äter 60 % av 70 elever frukost i skolan. Hur många fler elever äter frukost i skolan på skola A?' }.rubrik, [
        st(530, 30, 10, E.elever, { fraga: { fraga: 'Skola A:' }.fraga }),
        st(70, 60, 10, E.elever, { fraga: { fraga: 'Skola B:' }.fraga, forts: true }),
        fr(ORD.skillnaden, 159, 42, { enhet: E.elever, forts: true }) ]),
    // 3 [I "Vi ökade mest"; C 131]
    g({ rubrik: 'Andelen elever på en skola som är med i simklubben ökade från 10 % till 18 %. Andelen i fotbollsklubben ökade från 50 % till 60 %.' }.rubrik, [
        fr(ORD.forandringen, 18, 10, { etikett: { etikett: 'Simklubben:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(8, 10, '4/5', { forts: true }),
        fr(ORD.forandringen, 60, 50, { etikett: { etikett: 'Fotbollsklubben:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(10, 50, '20/100', { forts: true }),
        val([{ alt: 'A Simklubben' }.alt, { alt: 'B Fotbollsklubben' }.alt, { alt: 'C Lika' }.alt], 'B Fotbollsklubben', { fraga: { fraga: 'Vilken andel ökade mest i procentenheter?' }.fraga }),
        val([{ alt: 'A Simklubben' }.alt, { alt: 'B Fotbollsklubben' }.alt, { alt: 'C Lika' }.alt], 'A Simklubben', { fraga: { fraga: 'Vilken andel ökade mest i procent?' }.fraga }) ]),
    // 4 [L Arbeta tillsammans C]
    g({ rubrik: 'Sant eller falskt? I lag A spelar 25 % av 24 spelare med hjälm. I lag B spelar 20 % av 290 spelare med hjälm. Fler spelar med hjälm i lag A, eftersom andelen är större.' }.rubrik, [
        st(24, 25, 25, { enhet: 'spelare' }.enhet, { fraga: { fraga: 'Lag A:' }.fraga }),
        st(290, 20, 10, { enhet: 'spelare' }.enhet, { fraga: { fraga: 'Lag B:' }.fraga, forts: true }),
        val(SF, SF[1], { forts: true }) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.jamforandelar, dokument: dok('jamforandelar', '3A', 'tak'), grupper: [
    // 1 [L Arbeta tillsammans C; C 131]
    g({ rubrik: 'På skola A spelar 70 % av 230 elever ett instrument. På skola B spelar 60 % av 460 elever ett instrument. Hamid säger att fler elever spelar på skola A, eftersom andelen är större.' }.rubrik, [
        val([{ alt: 'A Hamid har rätt.' }.alt, { alt: 'B Hamid jämför andelar av olika helheter. Man måste räkna antalet.' }.alt, { alt: 'C Hamid skulle ha räknat skillnaden i procentenheter.' }.alt], 'B Hamid jämför andelar av olika helheter. Man måste räkna antalet.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
        st(230, 70, 10, E.elever, { fraga: { fraga: 'Räkna antalet på båda skolorna.' }.fraga, etikett: { etikett: 'Skola A:' }.etikett }),
        st(460, 60, 10, E.elever, { etikett: { etikett: 'Skola B:' }.etikett, forts: true }) ]),
    // 2 [K 4127]
    g({ rubrik: 'Andelen av en sjö som var täckt av alger minskade från 80 % till 8 %. Noah säger att algerna minskade med 72 %.' }.rubrik, [
        val([{ alt: 'A Det är 72 procentenheter. I procent räknas minskningen på 80 %.' }.alt, { alt: 'B Inget är fel.' }.alt, { alt: 'C Minskningen ska räknas på 8 %.' }.alt], 'A Det är 72 procentenheter. I procent räknas minskningen på 80 %.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
        fr(ORD.forandringen, 80, 8, { fraga: { fraga: 'Hur många procent minskade algerna?' }.fraga, enhet: E.procentenheter }),
        andel(72, 80, '9/10', { forts: true }) ]),
    // 3 [L Arbeta tillsammans C; D G 56]
    g({ rubrik: 'I klass A är 80 % av 25 elever med i elevrådets aktiviteter. I klass B är 80 % av 40 elever med. Hur många procent fler elever är med i klass B än i klass A?' }.rubrik, [
        st(25, 80, 4, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
        st(40, 80, 10, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
        fr(ORD.skillnaden, 32, 20, { forts: true }),
        andel(12, 20, '60/100', { forts: true }) ]),
    // 4 [C 124; K 4128]
    g({ rubrik: 'Välj ordet som fattas. Andelen som återvinner ökade från 45 % till 54 %. Den ökade med 9 ____.' }.rubrik, [
        val(VO, VO[1]) ]),
    // 5 [F 2064, 2076–2077]
    g({ rubrik: 'I år har 165 av 1 100 elever på en skola mobilfritt på rasterna. Förra året var det 36 av 300 elever. Hur många procentenheter större är andelen i år?' }.rubrik, [
        andel(165, 1100, '15/100', { etikett: { etikett: 'I år:' }.etikett }),
        andel(36, 300, '12/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 15, 12, { enhet: E.procentenheter, forts: true }) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.jamforandelar, dokument: dok('jamforandelar', '1B', 'golv'), grupper: [
    // 1 [L Arbeta tillsammans B]
    g({ rubrik: 'Vilket är flest?' }.rubrik, [
        st(180, 30, 10, E.elever, { fraga: { fraga: '30 % av 180 elever.' }.fraga }),
        st(90, 40, 10, E.elever, { fraga: { fraga: '40 % av 90 elever.' }.fraga }),
        val([{ alt: 'A 30 % av 180' }.alt, { alt: 'B 40 % av 90' }.alt], 'A 30 % av 180', { fraga: { fraga: 'Vilket är flest?' }.fraga }) ]),
    // 2 [L Arbeta tillsammans C]
    g({ rubrik: 'I klass A cyklar 70 % av 30 elever. I klass B cyklar 35 % av 120 elever. I vilken klass cyklar flest elever?' }.rubrik, [
        st(30, 70, 10, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
        st(120, 35, 5, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
        val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika många' }.alt], 'B Klass B', { forts: true }) ]),
    // 3 [I "Vi ökade mest"; C 131]
    g({ rubrik: 'I en skolomröstning ökade Elevrådet från 5 % till 8 % av rösterna. Idrottsrådet ökade från 50 % till 56 %. Båda säger att de ökade mest.' }.rubrik, [
        fr(ORD.forandringen, 8, 5, { fraga: { fraga: 'Räkna för båda:' }.fraga, etikett: { etikett: 'Elevrådet:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(3, 5, null, { forts: true }),
        fr(ORD.forandringen, 56, 50, { etikett: { etikett: 'Idrottsrådet:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(6, 50, '12/100', { forts: true }),
        val([{ alt: 'A Elevrådet' }.alt, { alt: 'B Idrottsrådet' }.alt, { alt: 'C Lika' }.alt], 'B Idrottsrådet', { fraga: { fraga: 'Vem ökade mest i procentenheter?' }.fraga }),
        val([{ alt: 'A Elevrådet' }.alt, { alt: 'B Idrottsrådet' }.alt, { alt: 'C Lika' }.alt], 'A Elevrådet', { fraga: { fraga: 'Vem ökade mest i procent?' }.fraga }),
        val(SF, SF[0], { fraga: { fraga: 'Sant eller falskt? Båda kan ha rätt.' }.fraga }) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.jamforandelar, dokument: dok('jamforandelar', '2B', 'mellan'), grupper: [
    // 1 [C 131; F 2076]
    g({ rubrik: 'I klass A har 96 av 120 elever ett fritidsjobb. I klass B har 105 av 150 elever ett fritidsjobb. I vilken klass är andelen med fritidsjobb störst?' }.rubrik, [
        andel(96, 120, '4/5', { etikett: { etikett: 'Klass A:' }.etikett }),
        andel(105, 150, '7/10', { etikett: { etikett: 'Klass B:' }.etikett, forts: true }),
        val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika stor' }.alt], 'A Klass A', { forts: true }) ]),
    // 2 [L Arbeta tillsammans B]
    g({ rubrik: 'På skola A äter 40 % av 570 elever frukost i skolan. På skola B äter 75 % av 120 elever frukost i skolan. Hur många fler elever äter frukost i skolan på skola A?' }.rubrik, [
        st(570, 40, 10, E.elever, { fraga: { fraga: 'Skola A:' }.fraga }),
        st(120, 75, 25, E.elever, { fraga: { fraga: 'Skola B:' }.fraga, forts: true }),
        fr(ORD.skillnaden, 228, 90, { enhet: E.elever, forts: true }) ]),
    // 3 [I "Vi ökade mest"; C 131]
    g({ rubrik: 'Andelen elever på en skola som är med i körklubben ökade från 28 % till 35 %. Andelen i schackklubben ökade från 60 % till 72 %.' }.rubrik, [
        fr(ORD.forandringen, 35, 28, { etikett: { etikett: 'Körklubben:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(7, 28, '1/4', { forts: true }),
        fr(ORD.forandringen, 72, 60, { etikett: { etikett: 'Schackklubben:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(12, 60, '1/5', { forts: true }),
        val([{ alt: 'A Körklubben' }.alt, { alt: 'B Schackklubben' }.alt, { alt: 'C Lika' }.alt], 'B Schackklubben', { fraga: { fraga: 'Vilken andel ökade mest i procentenheter?' }.fraga }),
        val([{ alt: 'A Körklubben' }.alt, { alt: 'B Schackklubben' }.alt, { alt: 'C Lika' }.alt], 'A Körklubben', { fraga: { fraga: 'Vilken andel ökade mest i procent?' }.fraga }) ]),
    // 4 [L Arbeta tillsammans C]
    g({ rubrik: 'Sant eller falskt? I lag A spelar 75 % av 40 spelare med hjälm. I lag B spelar 45 % av 120 spelare med hjälm. Fler spelar med hjälm i lag A, eftersom andelen är större.' }.rubrik, [
        st(40, 75, 25, { enhet: 'spelare' }.enhet, { fraga: { fraga: 'Lag A:' }.fraga }),
        st(120, 45, 5, { enhet: 'spelare' }.enhet, { fraga: { fraga: 'Lag B:' }.fraga, forts: true }),
        val(SF, SF[1], { forts: true }) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.jamforandelar, dokument: dok('jamforandelar', '3B', 'tak'), grupper: [
    // 1 [L Arbeta tillsammans C; C 131]
    g({ rubrik: 'På skola A spelar 40 % av 390 elever ett instrument. På skola B spelar 35 % av 600 elever ett instrument. Jonas säger att fler elever spelar på skola A, eftersom andelen är större.' }.rubrik, [
        val([{ alt: 'A Jonas jämför andelar av olika helheter. Man måste räkna antalet.' }.alt, { alt: 'B Jonas har rätt.' }.alt, { alt: 'C Jonas skulle ha räknat skillnaden i procentenheter.' }.alt], 'A Jonas jämför andelar av olika helheter. Man måste räkna antalet.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
        st(390, 40, 10, E.elever, { fraga: { fraga: 'Räkna antalet på båda skolorna.' }.fraga, etikett: { etikett: 'Skola A:' }.etikett }),
        st(600, 35, 5, E.elever, { etikett: { etikett: 'Skola B:' }.etikett, forts: true }) ]),
    // 2 [K 4127]
    g({ rubrik: 'Andelen av en sjö som var täckt av alger minskade från 90 % till 27 %. Malte säger att algerna minskade med 63 %.' }.rubrik, [
        val([{ alt: 'A Minskningen ska räknas på 27 %.' }.alt, { alt: 'B Det är 63 procentenheter. I procent räknas minskningen på 90 %.' }.alt, { alt: 'C Inget är fel.' }.alt], 'B Det är 63 procentenheter. I procent räknas minskningen på 90 %.', { fraga: { fraga: 'Vad är fel?' }.fraga }),
        fr(ORD.forandringen, 90, 27, { fraga: { fraga: 'Hur många procent minskade algerna?' }.fraga, enhet: E.procentenheter }),
        andel(63, 90, '7/10', { forts: true }) ]),
    // 3 [L Arbeta tillsammans C; D G 56]
    g({ rubrik: 'I klass A är 20 % av 250 elever med i elevrådets aktiviteter. I klass B är 35 % av 240 elever med. Hur många procent fler elever är med i klass B än i klass A?' }.rubrik, [
        st(250, 20, 10, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
        st(240, 35, 5, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
        fr(ORD.skillnaden, 84, 50, { forts: true }),
        andel(34, 50, '68/100', { forts: true }) ]),
    // 4 [C 124; K 4128]
    g({ rubrik: 'Välj ordet som fattas. Andelen som återvinner ökade från 20 % till 29 %. Den ökade med 9 ____.' }.rubrik, [
        val(VO, VO[1]) ]),
    // 5 [F 2064, 2076–2077]
    g({ rubrik: 'I år har 440 av 800 elever på en skola mobilfritt på rasterna. Förra året var det 216 av 600 elever. Hur många procentenheter större är andelen i år?' }.rubrik, [
        andel(440, 800, '55/100', { etikett: { etikett: 'I år:' }.etikett }),
        andel(216, 600, '36/100', { etikett: { etikett: 'Förra året:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 55, 36, { enhet: E.procentenheter, forts: true }) ])
  ] }); }
  };
}

/* ═════════════ TESTEN: "<Momentet>, Test 1", huvudräkning, ingen miniräknare ═════════════ */
var TEST = {
  'jamfor1': function(){ return Y.medNod(LOV.jamfor, { titel: NAMN.jamfor + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]
    g({ rubrik: 'Omar har 130 kr mindre än Vera. Vera har 500 kr. Hur många procent mindre har Omar än Vera?' }.rubrik, [
        andel(130, 500, '26/100') ]),
    // 2 [Blad 2]
    g({ rubrik: 'Bok B har 600 sidor. Bok A har 708 sidor. Hur många procent fler sidor har bok A än bok B?' }.rubrik, [
        fr(ORD.skillnaden, 708, 600),
        andel(108, 600, '18/100', { forts: true }) ]),
    // 3 [Blad 2]
    g({ rubrik: 'En buss kör 160 km/h. Ett tåg kör 176 km/h. Hur många procent snabbare kör tåget än bussen?' }.rubrik, [
        fr(ORD.skillnaden, 176, 160),
        andel(16, 160, '1/10', { forts: true }) ]),
    // 4 [Blad 1]
    g({ rubrik: 'Vara A kostar 70 kr och vara B kostar 56 kr.' }.rubrik, [
        fr(ORD.skillnaden, 70, 56, { fraga: { fraga: 'Hur många procent dyrare är vara A än vara B?' }.fraga }),
        andel(14, 56, '1/4', { forts: true }),
        fr(ORD.skillnaden, 70, 56, { fraga: { fraga: 'Hur många procent billigare är vara B än vara A?' }.fraga }),
        andel(14, 70, '1/5', { forts: true }) ]),
    // 5 [Blad 3]
    g({ rubrik: 'Sant eller falskt? En soffa kostar 1 200 kr och en fåtölj kostar 600 kr. Soffan är 100 % dyrare än fåtöljen. Då är fåtöljen 100 % billigare än soffan.' }.rubrik, [
        val(SF, SF[1]) ])
  ] }); },
  'procentenheter1': function(){ return Y.medNod(LOV.procentenheter, { titel: NAMN.procentenheter + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 2]
    g({ rubrik: 'Andelen elever som åker skolbuss minskade från 80 % till 76 %.' }.rubrik, [
        fr(ORD.forandringen, 80, 76, { fraga: { fraga: 'Hur många procentenheter minskade andelen?' }.fraga, enhet: E.procentenheter }),
        andel(4, 80, '1/20', { fraga: { fraga: 'Hur många procent minskade andelen?' }.fraga }) ]),
    // 2 [Blad 1]
    g({ rubrik: 'Välj ordet som fattas: procent eller procentenheter.' }.rubrik, [
        val(VO, VO[1], { fraga: { fraga: 'Räntan ökade från 4 % till 5 %. Den ökade med 1 ____.' }.fraga }),
        val(VO, VO[0], { fraga: { fraga: 'Andelen som cyklar ökade från 40 % till 52 %. Den ökade med 30 ____.' }.fraga }) ]),
    // 3 [Blad 2]
    g({ rubrik: 'På skola A är 330 av 1 100 elever med i en idrottsförening. På skola B är 175 av 700 elever med. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
        andel(330, 1100, '30/100', { etikett: { etikett: 'Skola A:' }.etikett }),
        andel(175, 700, '25/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 30, 25, { enhet: E.procentenheter, forts: true }) ]),
    // 4 [Blad 1]
    g({ rubrik: 'Andelen elever som läser varje dag ökade med 7 procentenheter till 32 %. Hur stor var andelen före?' }.rubrik, [
        bak('−', 32, 7) ]),
    // 5 [Blad 3]
    g({ rubrik: 'Sant eller falskt? Andelen som sorterar matavfall ökade från 32 % till 40 %. Den ökade med 25 %.' }.rubrik, [
        val(SF, SF[0]) ])
  ] }); },
  'jamforandelar1': function(){ return Y.medNod(LOV.jamforandelar, { titel: NAMN.jamforandelar + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 2]
    g({ rubrik: 'På skola A har 560 av 800 elever en cykel. På skola B har 360 av 600 elever en cykel. Hur många procentenheter större är andelen på skola A?' }.rubrik, [
        andel(560, 800, '70/100', { etikett: { etikett: 'Skola A:' }.etikett }),
        andel(360, 600, '60/100', { etikett: { etikett: 'Skola B:' }.etikett, forts: true }),
        fr(ORD.skillnaden, 70, 60, { enhet: E.procentenheter, forts: true }) ]),
    // 2 [Blad 2]
    g({ rubrik: 'Lag A ökade sin andel av rösterna från 12 % till 21 %. Lag B ökade från 50 % till 62 %. Vilket lag ökade mest i procent?' }.rubrik, [
        fr(ORD.forandringen, 21, 12, { etikett: { etikett: 'Lag A:' }.etikett, enhet: E.procentenheter }),
        andel(9, 12, '3/4', { forts: true }),
        fr(ORD.forandringen, 62, 50, { etikett: { etikett: 'Lag B:' }.etikett, enhet: E.procentenheter, forts: true }),
        andel(12, 50, '24/100', { forts: true }),
        val([{ alt: 'A Lag A' }.alt, { alt: 'B Lag B' }.alt, { alt: 'C Lika' }.alt], 'A Lag A', { forts: true }) ]),
    // 3 [Blad 1]
    g({ rubrik: 'I klass A har 70 % av 40 elever ett husdjur. I klass B har 35 % av 100 elever ett husdjur. I vilken klass har flest elever ett husdjur?' }.rubrik, [
        st(40, 70, 10, E.elever, { fraga: { fraga: 'Klass A:' }.fraga }),
        st(100, 35, 5, E.elever, { fraga: { fraga: 'Klass B:' }.fraga, forts: true }),
        val([{ alt: 'A Klass A' }.alt, { alt: 'B Klass B' }.alt, { alt: 'C Lika många' }.alt], 'B Klass B', { forts: true }) ]),
    // 4 [Blad 3]
    g({ rubrik: 'Andelen papper i soporna minskade från 68 % till 34 %. Hur många procent minskade andelen?' }.rubrik, [
        val([{ alt: 'A 34 %' }.alt, { alt: 'B 50 %' }.alt, { alt: 'C 100 %' }.alt], 'B 50 %') ])
  ] }); }
};
var TESTER = ['jamfor', 'procentenheter', 'jamforandelar'].map(function(mid){
  return { id: mid + '1', titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] };
});

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv. ── */
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){
    var bl = B[nyckel]();
    bl.grupper.forEach(function(gr, i){
      if(gr.logg !== LOV[mid]) throw new Error('blad-k4-procentenheter-moment: ' + NAMN[mid] + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har fel löv');
    });
  });
  return {
    MOMENT: { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'fordjupning', nod: LOV[mid],
              nivaPrefix: 'k4d1', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
              blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) },
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    metodLov: METOD_LOV[mid].slice()
  };
}

/* ── SPÄRRENS GAMLA NYCKEL (k4d1/procentenheter, sex blad) → de nya momentens Blad 3. Bara tillägg. ── */
var OVERSATT = [ { gammal: 3, moment: 'jamfor' }, { gammal: 4, moment: 'procentenheter' }, { gammal: 6, moment: 'jamforandelar' } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    OVERSATT.forEach(function(o){
      if(ls.getItem('k4d1_naddNiva' + o.gammal + '_procentenheter') !== '1') return;
      var ny = 'k4d1_naddNiva3_' + ID[o.moment];
      if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
    });
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: ?moment=procentenheter&blad=<n><v> → momentet och bladet där det mesta av det gamla bladets
   innehåll står nu (innehållsfilen, "Flyttat"). ── */
var GAMLA = { 1: { moment: ID.jamfor, blad: 1 }, 2: { moment: ID.jamfor, blad: 1 }, 3: { moment: ID.procentenheter, blad: 2 },
              4: { moment: ID.procentenheter, blad: 3 }, 5: { moment: ID.procentenheter, blad: 2 }, 6: { moment: ID.jamforandelar, blad: 3 } };
function gammalAdress(blad){
  var m = /^(\d)([AB])?$/i.exec(String(blad || '')) || [];
  var g0 = GAMLA[m[1]] || GAMLA[1];
  return { moment: g0.moment, blad: g0.blad + (m[2] || 'A').toUpperCase() };
}

W.BLAD_K4_PE_JAMFOR         = moment('jamfor', bladen_jamfor());
W.BLAD_K4_PE_PROCENTENHETER = moment('procentenheter', bladen_procentenheter());
W.BLAD_K4_PE_JAMFORANDELAR  = moment('jamforandelar', bladen_jamforandelar());
W.BLAD_K4_PE = {
  ID: ID, LOV: LOV, NAMN: NAMN, METOD_LOV: METOD_LOV,
  momenten: function(){ return [W.BLAD_K4_PE_JAMFOR, W.BLAD_K4_PE_PROCENTENHETER, W.BLAD_K4_PE_JAMFORANDELAR]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
