/* blad-k4-forandring-moment.js — FÖRÄNDRING I K1-FORMATET (åk 7, kapitel 4 Procent, avsnitt 5; F i åk 7, kärna i åk 8:
   åttans moment 4 länkar hit). Order Joachim 2026-12-22, "Bygg om Förändring i k1-formatet", som
   blad-k4-procentenheter-moment.js: tre moment, ett per område och ett löv per moment, Blad 1–3 i A och B och
   "<Momentet>, Test 1".
     Procentuell förändring (moment-id fo-forandring)  lövet proc-forandring:rakna (finns; Terminsprovet loggar dit)
     Nytt värde             (moment-id fo-nyttvarde)   lövet proc-nyttvarde:rakna (nytt)
     Mer än 100 %           (moment-id fo-overhundra)  lövet proc-overhundra:rakna (nytt)
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Stöd: Byta form står först på momentsidan, aldrig låst.
   INNEHÅLLET: doc/innehall/ak8-procent-moment4-forandring-k1.md (procentchatten, kontrollräknad av ramverkschatten
   2026-12-22), ordagrant: uppgifterna, facit och svarsraderna. De flyttade uppgifterna är dagens blad 1–6 och Test 1
   ordagrant (avsnittet "Flyttat"; kommentaren säger varifrån, hakparentesen är förlagan ur innehållsfilen); de sju nya
   (M1 Blad 3 uppgift 2 och 4, M1 Test 1 uppgift 1 och 3, M2 Blad 3 uppgift 4, M2 Test 1 uppgift 1 och 3) står i A och B
   som i innehållsfilen. Ändra innehållsfilen först, sedan här. blad-k4-d1-forandring.js bär sedan 2026-12-22 bara
   svarsradernas byggare (TYPER).
   SVARSRADERNA är bladens i moment 4 (besluten 2026-12-18 och 2026-12-19), inga nya radtyper: "Förändringen = ▢ − ▢ = ▢"
   och "Skillnaden = ▢ − ▢ = ▢" med uppgiftens två tal, det större först (kombo.exakt), Andelens rad (andelen räknad på
   det ursprungliga värdet), Delens stegrad med kombinationsraden, flerval och sant/falskt. "Räkna för varje pris:" (M1
   Blad 3 uppgift 2): förändringsraden med etiketten "A:", "B:", "C:" före, som Procentenheter.
   SPÄRREN: NivaRad per moment (k4d1_naddNiva<n>_fo-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på
   Blad 2. DEN GAMLA NYCKELN (k4d1_naddNiva<n>_forandring, sex blad) översätts generöst när filen laddas, så att elever
   som har öppnat blad inte får dem låsta igen: gamla blad 1 klart (nyckel 2 eller högre) → Procentuell förändring
   Blad 3, gamla blad 2 klart (3 eller högre) → Nytt värde Blad 3, gamla blad 3 klart (4 eller högre) → Mer än 100 %
   Blad 3. Bara tillägg; ingen nyckel tas bort.
   DE GAMLA ADRESSERNA (?moment=forandring&blad=<n><v>): GAMLA ger momentet och bladet där de flesta av det gamla bladets
   uppgifter står nu (uppgiftssidan leder dit, med varianten, ?ar= och ?retur=).
   Testen ("forandring1", samma id som förut och nytt innehåll, "nyttvarde1", "overhundra1") listas också i
   blad-k4-d1-test.js (uppgiftssidans ?test=).
   Metodträningen: F1; F2, F5; F3, F4 ur blad-k4-d1-metod.js (oförändrade) och F6:s uppgifter fördelade på momenten
   (F6, F6b, F6c), som loggar på sitt moments löv. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var P = W.BLAD_K4_D1_PROCENT, FO = W.BLAD_K4_D1_FORANDRING; if(!P || !FO) return;
var Y = P.TYPER, T = FO.TYPER;
var fr = T.fr, andel = T.andel, st = T.st, tva = T.tva, val = T.val, SF = T.SF, ORD = T.ORD, E = T.E, g = T.g;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  forandring: { titel: 'Procentuell förändring' }.titel,
  nyttvarde:  { titel: 'Nytt värde' }.titel,
  overhundra: { titel: 'Mer än 100 %' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var LOV = { forandring: 'proc-forandring:rakna', nyttvarde: 'proc-nyttvarde:rakna', overhundra: 'proc-overhundra:rakna' };
var ID = { forandring: 'fo-forandring', nyttvarde: 'fo-nyttvarde', overhundra: 'fo-overhundra' };
var METOD_LOV = { forandring: ['F1', 'F6'], nyttvarde: ['F2', 'F5', 'F6b'], overhundra: ['F3', 'F4', 'F6c'] };
function dok(mid, blad, tak){
  return { del: 'Del 1 Procent', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'fördjupning',
           metod: 'Förändringen i procent av det ursprungliga värdet, och nytt värde med Delens stegrad', takregel: tak,
           kalla: 'doc/innehall/ak8-procent-moment4-forandring-k1.md' };
}

/* ═════════════ FORANDRING: BLAD 1–3, A OCH B (innehållsfilen, # Moment 1) ═════════════ */
function bladen_forandring(){
  function medNod(b){ return Y.medNod(LOV.forandring, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.forandring, dokument: dok('forandring', '1A', 'golv'), grupper: [
    // 1 [L s. 109; J 838–840; G 63]  (blad 1 uppgift 1)
    g({ rubrik: 'Förändringen är given. Hur många procent har priset höjts eller sänkts?' }.rubrik, [
        andel(11, 20, '55/100', { fraga: { fraga: 'En termos kostade 20 kr. Priset höjs med 11 kr.' }.fraga }),
        andel(12, 120, '1/10', { fraga: { fraga: 'En kamera kostade 120 kr. Priset sänks med 12 kr.' }.fraga }),
        andel(332, 400, '83/100', { fraga: { fraga: 'En sko kostade 400 kr. Priset höjs med 332 kr.' }.fraga }) ]),
    // 2 [L blå 17–19; J 841–844]  (blad 1 uppgift 2)
    g({ rubrik: 'Höjning. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 288, 160, { fraga: { fraga: 'Från 160 kr till 288 kr.' }.fraga }),
        andel(128, 160, '4/5', { forts: true }),
        fr(ORD.forandringen, 1336, 800, { fraga: { fraga: 'Från 800 kr till 1 336 kr.' }.fraga }),
        andel(536, 800, '67/100', { forts: true }),
        fr(ORD.forandringen, 144, 120, { fraga: { fraga: 'Från 120 kr till 144 kr.' }.fraga }),
        andel(24, 120, '1/5', { forts: true }),
        fr(ORD.forandringen, 280, 250, { fraga: { fraga: 'Från 250 kr till 280 kr.' }.fraga }),
        andel(30, 250, '3/25', { forts: true }) ]),
    // 3 [L blå 20–23; J 845–848; G 69]  (blad 1 uppgift 3)
    g({ rubrik: 'Sänkning. Hur många procent har priset sänkts?' }.rubrik, [
        fr(ORD.forandringen, 80, 72, { fraga: { fraga: 'Från 80 kr till 72 kr.' }.fraga }),
        andel(8, 80, '1/10', { forts: true }),
        fr(ORD.forandringen, 700, 574, { fraga: { fraga: 'Från 700 kr till 574 kr.' }.fraga }),
        andel(126, 700, '18/100', { forts: true }),
        fr(ORD.forandringen, 50, 36, { fraga: { fraga: 'Från 50 kr till 36 kr.' }.fraga }),
        andel(14, 50, '28/100', { forts: true }),
        fr(ORD.forandringen, 160, 72, { fraga: { fraga: 'Från 160 kr till 72 kr.' }.fraga }),
        andel(88, 160, '11/20', { forts: true }) ]),
    // 4 [J 838–848; L blå 17–23]  (blad 1 uppgift 4)
    g({ rubrik: 'Blandat' }.rubrik, [
        fr(ORD.forandringen, 66, 60, { fraga: { fraga: 'Från 60 kr till 66 kr. Hur många procent har priset höjts?' }.fraga }),
        andel(6, 60, '1/10', { forts: true }),
        fr(ORD.forandringen, 200, 180, { fraga: { fraga: 'Från 200 kr till 180 kr. Hur många procent har priset sänkts?' }.fraga }),
        andel(20, 200, '10/100', { forts: true }),
        fr(ORD.forandringen, 50, 24, { fraga: { fraga: 'Från 50 kr till 24 kr. Hur många procent har priset sänkts?' }.fraga }),
        andel(26, 50, '52/100', { forts: true }),
        fr(ORD.forandringen, 305, 250, { fraga: { fraga: 'Från 250 kr till 305 kr. Hur många procent har priset höjts?' }.fraga }),
        andel(55, 250, '11/50', { forts: true }) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.forandring, dokument: dok('forandring', '1B', 'golv'), grupper: [
    // 1 [L s. 109; J 838–840; G 63]  (blad 1 uppgift 1)
    g({ rubrik: 'Förändringen är given. Hur många procent har priset höjts eller sänkts?' }.rubrik, [
        andel(44, 50, '88/100', { fraga: { fraga: 'En lampa kostade 50 kr. Priset höjs med 44 kr.' }.fraga }),
        andel(75, 250, '3/10', { fraga: { fraga: 'En hjälm kostade 250 kr. Priset sänks med 75 kr.' }.fraga }),
        andel(84, 700, '12/100', { fraga: { fraga: 'En klocka kostade 700 kr. Priset höjs med 84 kr.' }.fraga }) ]),
    // 2 [L blå 17–19; J 841–844]  (blad 1 uppgift 2)
    g({ rubrik: 'Höjning. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 400, 250, { fraga: { fraga: 'Från 250 kr till 400 kr.' }.fraga }),
        andel(150, 250, '3/5', { forts: true }),
        fr(ORD.forandringen, 1022, 700, { fraga: { fraga: 'Från 700 kr till 1 022 kr.' }.fraga }),
        andel(322, 700, '46/100', { forts: true }),
        fr(ORD.forandringen, 175, 125, { fraga: { fraga: 'Från 125 kr till 175 kr.' }.fraga }),
        andel(50, 125, '2/5', { forts: true }),
        fr(ORD.forandringen, 264, 150, { fraga: { fraga: 'Från 150 kr till 264 kr.' }.fraga }),
        andel(114, 150, '19/25', { forts: true }) ]),
    // 3 [L blå 20–23; J 845–848; G 69]  (blad 1 uppgift 3)
    g({ rubrik: 'Sänkning. Hur många procent har priset sänkts?' }.rubrik, [
        fr(ORD.forandringen, 150, 90, { fraga: { fraga: 'Från 150 kr till 90 kr.' }.fraga }),
        andel(60, 150, '2/5', { forts: true }),
        fr(ORD.forandringen, 200, 116, { fraga: { fraga: 'Från 200 kr till 116 kr.' }.fraga }),
        andel(84, 200, '42/100', { forts: true }),
        fr(ORD.forandringen, 50, 37, { fraga: { fraga: 'Från 50 kr till 37 kr.' }.fraga }),
        andel(13, 50, '26/100', { forts: true }),
        fr(ORD.forandringen, 150, 99, { fraga: { fraga: 'Från 150 kr till 99 kr.' }.fraga }),
        andel(51, 150, '17/50', { forts: true }) ]),
    // 4 [J 838–848; L blå 17–23]  (blad 1 uppgift 4)
    g({ rubrik: 'Blandat' }.rubrik, [
        fr(ORD.forandringen, 285, 150, { fraga: { fraga: 'Från 150 kr till 285 kr. Hur många procent har priset höjts?' }.fraga }),
        andel(135, 150, '9/10', { forts: true }),
        fr(ORD.forandringen, 300, 198, { fraga: { fraga: 'Från 300 kr till 198 kr. Hur många procent har priset sänkts?' }.fraga }),
        andel(102, 300, '34/100', { forts: true }),
        fr(ORD.forandringen, 25, 20, { fraga: { fraga: 'Från 25 kr till 20 kr. Hur många procent har priset sänkts?' }.fraga }),
        andel(5, 25, '20/100', { forts: true }),
        fr(ORD.forandringen, 345, 250, { fraga: { fraga: 'Från 250 kr till 345 kr. Hur många procent har priset höjts?' }.fraga }),
        andel(95, 250, '19/50', { forts: true }) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.forandring, dokument: dok('forandring', '2A', 'mellan'), grupper: [
    // 1 [J 842]  (blad 1 uppgift 5)
    g({ rubrik: 'Antalet medlemmar i en klubb ökade från 600 till 864. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 864, 600),
        andel(264, 600, '44/100', { forts: true }) ]),
    // 2 [G 74]  (blad 1 uppgift 6)
    g({ rubrik: 'En skateboard kostade 120 kr. Nu kostar den 72 kr. Hur många procent har priset sänkts?' }.rubrik, [
        fr(ORD.forandringen, 120, 72),
        andel(48, 120, '2/5', { forts: true }) ]),
    // 3 [L blå 21]  (blad 1 uppgift 7)
    g({ rubrik: 'Antalet deltagare i ett lopp minskade från 250 till 150. Hur många procent minskade antalet?' }.rubrik, [
        fr(ORD.forandringen, 250, 150),
        andel(100, 250, '2/5', { forts: true }) ]),
    // 4 [J 848]  (blad 1 uppgift 8)
    g({ rubrik: 'En jacka kostade 250 kr. Nu kostar den 310 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 310, 250),
        andel(60, 250, '6/25', { forts: true }) ]),
    // 5 [J 838–848; L blå 17–23]  (blad 3 uppgift 7)
    g({ rubrik: 'En penna kostade 200 kr. Nu kostar den 84 kr. Hur många procent har priset sänkts?' }.rubrik, [
        fr(ORD.forandringen, 200, 84),
        andel(116, 200, '58/100', { forts: true }) ]),
    // 6 [J 838–848; L blå 17–23]  (blad 4 uppgift 9)
    g({ rubrik: 'Antalet medlemmar i en klubb ökade från 150 till 270. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 270, 150),
        andel(120, 150, '4/5', { forts: true }) ]),
    // 7 [J 838–848; L blå 17–23]  (blad 5 uppgift 6)
    g({ rubrik: 'Antalet medlemmar i en klubb minskade från 800 till 432. Hur många procent minskade antalet?' }.rubrik, [
        fr(ORD.forandringen, 800, 432),
        andel(368, 800, '46/100', { forts: true }) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.forandring, dokument: dok('forandring', '2B', 'mellan'), grupper: [
    // 1 [J 842]  (blad 1 uppgift 5)
    g({ rubrik: 'Antalet elever i en skola ökade från 200 till 234. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 234, 200),
        andel(34, 200, '17/100', { forts: true }) ]),
    // 2 [G 74]  (blad 1 uppgift 6)
    g({ rubrik: 'En tröja kostade 150 kr. Nu kostar den 120 kr. Hur många procent har priset sänkts?' }.rubrik, [
        fr(ORD.forandringen, 150, 120),
        andel(30, 150, '1/5', { forts: true }) ]),
    // 3 [L blå 21]  (blad 1 uppgift 7)
    g({ rubrik: 'Antalet besökare i ett museum minskade från 160 till 96. Hur många procent minskade antalet?' }.rubrik, [
        fr(ORD.forandringen, 160, 96),
        andel(64, 160, '2/5', { forts: true }) ]),
    // 4 [J 848]  (blad 1 uppgift 8)
    g({ rubrik: 'En gitarr kostade 250 kr. Nu kostar den 460 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 460, 250),
        andel(210, 250, '21/25', { forts: true }) ]),
    // 5 [J 838–848; L blå 17–23]  (blad 3 uppgift 7)
    g({ rubrik: 'En hjälm kostade 200 kr. Nu kostar den 86 kr. Hur många procent har priset sänkts?' }.rubrik, [
        fr(ORD.forandringen, 200, 86),
        andel(114, 200, '57/100', { forts: true }) ]),
    // 6 [J 838–848; L blå 17–23]  (blad 4 uppgift 9)
    g({ rubrik: 'Antalet elever i en skola ökade från 250 till 450. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 450, 250),
        andel(200, 250, '4/5', { forts: true }) ]),
    // 7 [J 838–848; L blå 17–23]  (blad 5 uppgift 6)
    g({ rubrik: 'Antalet besökare i ett museum minskade från 300 till 213. Hur många procent minskade antalet?' }.rubrik, [
        fr(ORD.forandringen, 300, 213),
        andel(87, 300, '29/100', { forts: true }) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.forandring, dokument: dok('forandring', '3A', 'tak'), grupper: [
    // 1 [I 2049; G spår 1 175]  (blad 6 uppgift 5)
    g({ rubrik: 'Tre priser höjs. Vilken höjning är störst i procent?' }.rubrik, [
        val([{ alt: 'A Från 50 kr till 60 kr' }.alt, { alt: 'B Från 400 kr till 440 kr' }.alt, { alt: 'C Från 150 kr till 174 kr' }.alt], 'A Från 50 kr till 60 kr') ]),
    // 2 [I 2049; G spår 1 175]
    g({ rubrik: 'Tre priser sänks. Vilken sänkning är störst i procent?' }.rubrik, [
        val([{ alt: 'A Från 250 kr till 130 kr' }.alt, { alt: 'B Från 300 kr till 216 kr' }.alt, { alt: 'C Från 250 kr till 210 kr' }.alt], 'A Från 250 kr till 130 kr'),
        fr(ORD.forandringen, 250, 130, { fraga: { fraga: 'Räkna för varje pris:' }.fraga, etikett: { etikett: 'A:' }.etikett, forts: true }),
        andel(120, 250, '12/25', { forts: true }),
        fr(ORD.forandringen, 300, 216, { etikett: { etikett: 'B:' }.etikett, forts: true }),
        andel(84, 300, '28/100', { forts: true }),
        fr(ORD.forandringen, 250, 210, { etikett: { etikett: 'C:' }.etikett, forts: true }),
        andel(40, 250, '4/25', { forts: true }) ]),
    // 3 [C 96; K 4314]  (blad 6 uppgift 2)
    g({ rubrik: 'Ett pris höjdes från 80 kr till 100 kr. Leo räknar så här: 100 − 80 = 20, 20/100 = 20 %.' }.rubrik, [
        val([{ alt: 'A Leo har räknat ut förändringen fel.' }.alt, { alt: 'B Leo har delat med det nya priset i stället för med det gamla.' }.alt, { alt: 'C Inget är fel.' }.alt], 'B Leo har delat med det nya priset i stället för med det gamla.', { fraga: { fraga: 'Vad har Leo gjort fel?' }.fraga }),
        fr(ORD.forandringen, 100, 80, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
        andel(20, 80, '1/4', { forts: true }) ]),
    // 4 [C 96; G 263c]
    g({ rubrik: 'Sant eller falskt? Ett pris som höjs från 400 kr till 500 kr har höjts med 25 %. Om priset sedan sänks från 500 kr till 400 kr har det sänkts med 25 %.' }.rubrik, [
        val(SF, SF[1]) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.forandring, dokument: dok('forandring', '3B', 'tak'), grupper: [
    // 1 [I 2049; G spår 1 175]  (blad 6 uppgift 5)
    g({ rubrik: 'Tre priser höjs. Vilken höjning är störst i procent?' }.rubrik, [
        val([{ alt: 'A Från 400 kr till 460 kr' }.alt, { alt: 'B Från 80 kr till 96 kr' }.alt, { alt: 'C Från 250 kr till 285 kr' }.alt], 'B Från 80 kr till 96 kr') ]),
    // 2 [I 2049; G spår 1 175]
    g({ rubrik: 'Tre priser sänks. Vilken sänkning är störst i procent?' }.rubrik, [
        val([{ alt: 'A Från 125 kr till 120 kr' }.alt, { alt: 'B Från 300 kr till 129 kr' }.alt, { alt: 'C Från 200 kr till 148 kr' }.alt], 'B Från 300 kr till 129 kr'),
        fr(ORD.forandringen, 125, 120, { fraga: { fraga: 'Räkna för varje pris:' }.fraga, etikett: { etikett: 'A:' }.etikett, forts: true }),
        andel(5, 125, '1/25', { forts: true }),
        fr(ORD.forandringen, 300, 129, { etikett: { etikett: 'B:' }.etikett, forts: true }),
        andel(171, 300, '57/100', { forts: true }),
        fr(ORD.forandringen, 200, 148, { etikett: { etikett: 'C:' }.etikett, forts: true }),
        andel(52, 200, '26/100', { forts: true }) ]),
    // 3 [C 96; K 4314]  (blad 6 uppgift 2)
    g({ rubrik: 'Ett pris höjdes från 60 kr till 75 kr. Ida räknar så här: 75 − 60 = 15, 15/75 = 20 %.' }.rubrik, [
        val([{ alt: 'A Ida har delat med det nya priset i stället för med det gamla.' }.alt, { alt: 'B Inget är fel.' }.alt, { alt: 'C Ida har räknat ut förändringen fel.' }.alt], 'A Ida har delat med det nya priset i stället för med det gamla.', { fraga: { fraga: 'Vad har Ida gjort fel?' }.fraga }),
        fr(ORD.forandringen, 75, 60, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
        andel(15, 60, '1/4', { forts: true }) ]),
    // 4 [C 96; G 263c]
    g({ rubrik: 'Sant eller falskt? Ett pris som höjs från 76 kr till 95 kr har höjts med 25 %. Om priset sedan sänks från 95 kr till 76 kr har det sänkts med 25 %.' }.rubrik, [
        val(SF, SF[1]) ])
  ] }); }
  };
}

/* ═════════════ NYTTVARDE: BLAD 1–3, A OCH B (innehållsfilen, # Moment 2) ═════════════ */
function bladen_nyttvarde(){
  function medNod(b){ return Y.medNod(LOV.nyttvarde, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.nyttvarde, dokument: dok('nyttvarde', '1A', 'golv'), grupper: [
    // 1 [L blå 7; G 63]  (blad 2 uppgift 1)
    g({ rubrik: 'En gitarr kostar 230 kr. Priset höjs med 40 %. Hur många kronor höjs priset?' }.rubrik, [
        st(230, 40, 10, E.kr) ]),
    // 2 [L blå 8; J 801]  (blad 2 uppgift 2)
    g({ rubrik: 'En kamera kostar 300 kr. Priset höjs med 2 %. Vad blir det nya priset?' }.rubrik, [
        tva(300, 2, 1, E.kr, '+', 300, 6) ]),
    // 3 [J 802; G 69]  (blad 2 uppgift 3)
    g({ rubrik: 'En stol kostar 710 kr. Den säljs med 40 % rabatt. Vad blir det nya priset?' }.rubrik, [
        tva(710, 40, 10, E.kr, '−', 710, 284) ]),
    // 4 [L blå 10; G 74]  (blad 2 uppgift 6)
    g({ rubrik: 'En hjälm kostar 760 kr. Priset sänks med 75 %. Vad blir det nya priset?' }.rubrik, [
        tva(760, 75, 25, E.kr, '−', 760, 570) ]),
    // 5 [J 807]  (blad 2 uppgift 7)
    g({ rubrik: 'En stol kostar 390 kr. Priset höjs med 30 %. Vad blir det nya priset?' }.rubrik, [
        tva(390, 30, 10, E.kr, '+', 390, 117) ]),
    // 6 [G 75–77; J 808]  (blad 2 uppgift 9)
    g({ rubrik: 'En gitarr kostar 300 kr. Den säljs med 16 % rabatt. Vad blir det nya priset?' }.rubrik, [
        tva(300, 16, 1, E.kr, '−', 300, 48) ]),
    // 7 [G 90]  (blad 5 uppgift 1)
    g({ rubrik: 'En cykel kostar 700 kr. Priset sänks med 10 %. Vad blir det nya priset?' }.rubrik, [
        tva(700, 10, 10, E.kr, '−', 700, 70) ]),
    // 8 [G 91; G spår 1 187]  (blad 5 uppgift 2)
    g({ rubrik: 'En skateboard kostar 1 100 kr. Priset höjs med 10 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
        tva(1100, 10, 10, E.kr, '+', 1100, 110, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(1210, 10, 10, E.kr, '−', 1210, 121, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.nyttvarde, dokument: dok('nyttvarde', '1B', 'golv'), grupper: [
    // 1 [L blå 7; G 63]  (blad 2 uppgift 1)
    g({ rubrik: 'En lampa kostar 350 kr. Priset höjs med 30 %. Hur många kronor höjs priset?' }.rubrik, [
        st(350, 30, 10, E.kr) ]),
    // 2 [L blå 8; J 801]  (blad 2 uppgift 2)
    g({ rubrik: 'En hjälm kostar 600 kr. Priset höjs med 4 %. Vad blir det nya priset?' }.rubrik, [
        tva(600, 4, 1, E.kr, '+', 600, 24) ]),
    // 3 [J 802; G 69]  (blad 2 uppgift 3)
    g({ rubrik: 'En skateboard kostar 460 kr. Den säljs med 40 % rabatt. Vad blir det nya priset?' }.rubrik, [
        tva(460, 40, 10, E.kr, '−', 460, 184) ]),
    // 4 [L blå 10; G 74]  (blad 2 uppgift 6)
    g({ rubrik: 'En halsduk kostar 300 kr. Priset sänks med 25 %. Vad blir det nya priset?' }.rubrik, [
        tva(300, 25, 25, E.kr, '−', 300, 75) ]),
    // 5 [J 807]  (blad 2 uppgift 7)
    g({ rubrik: 'En sko kostar 550 kr. Priset höjs med 70 %. Vad blir det nya priset?' }.rubrik, [
        tva(550, 70, 10, E.kr, '+', 550, 385) ]),
    // 6 [G 75–77; J 808]  (blad 2 uppgift 9)
    g({ rubrik: 'En penna kostar 900 kr. Den säljs med 18 % rabatt. Vad blir det nya priset?' }.rubrik, [
        tva(900, 18, 1, E.kr, '−', 900, 162) ]),
    // 7 [G 90]  (blad 5 uppgift 1)
    g({ rubrik: 'En vas kostar 1 200 kr. Priset sänks med 10 %. Vad blir det nya priset?' }.rubrik, [
        tva(1200, 10, 10, E.kr, '−', 1200, 120) ]),
    // 8 [G 91; G spår 1 187]  (blad 5 uppgift 2)
    g({ rubrik: 'En väska kostar 2 000 kr. Priset höjs med 10 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
        tva(2000, 10, 10, E.kr, '+', 2000, 200, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(2200, 10, 10, E.kr, '−', 2200, 220, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.nyttvarde, dokument: dok('nyttvarde', '2A', 'mellan'), grupper: [
    // 1 [J 803–804]  (blad 2 uppgift 4)
    g({ rubrik: 'Maja tjänar 12 000 kr i månaden. Lönen höjs med 4 %. Hur mycket tjänar hen efter höjningen?' }.rubrik, [
        tva(12000, 4, 1, E.kr, '+', 12000, 480) ]),
    // 2 [J 805–806; L blå 9]  (blad 2 uppgift 5)
    g({ rubrik: 'I ett konto finns 800 följare. Antalet ökar med 16 %. Hur många följare blir det?' }.rubrik, [
        tva(800, 16, 1, E.foljare, '+', 800, 128) ]),
    // 3 [L blå 11]  (blad 2 uppgift 8)
    g({ rubrik: 'I ett konto finns 520 följare. Antalet minskar med 35 %. Hur många följare blir det?' }.rubrik, [
        tva(520, 35, 5, E.foljare, '−', 520, 182) ]),
    // 4 [G 92; L röd 18]  (blad 5 uppgift 3)
    g({ rubrik: 'En gitarr kostar 850 kr. Priset höjs med 20 %. Sedan sänks det nya priset med 20 %.' }.rubrik, [
        tva(850, 20, 10, E.kr, '+', 850, 170, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(1020, 20, 10, E.kr, '−', 1020, 204, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
    // 5 [G 93]  (blad 5 uppgift 4)
    g({ rubrik: 'En cykel kostar 1 400 kr. Priset sänks med 20 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
        tva(1400, 20, 10, E.kr, '−', 1400, 280, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(1120, 10, 10, E.kr, '−', 1120, 112, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
    // 6 [J 819]  (blad 5 uppgift 5)
    g({ rubrik: 'En kudde kostar 600 kr. Priset höjs med 10 %. Sedan höjs det nya priset med 10 %.' }.rubrik, [
        tva(600, 10, 10, E.kr, '+', 600, 60, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(660, 10, 10, E.kr, '+', 660, 66, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }),
        fr(ORD.forandringen, 726, 600, { fraga: { fraga: 'Hur många procent har priset förändrats totalt från början?' }.fraga }),
        andel(126, 600, '21/100', { forts: true }) ]),
    // 7 [L blå 7–11; J 801–808]  (blad 3 uppgift 8)
    g({ rubrik: 'En matta kostar 480 kr. Priset höjs med 15 %. Vad blir det nya priset?' }.rubrik, [
        tva(480, 15, 5, E.kr, '+', 480, 72) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.nyttvarde, dokument: dok('nyttvarde', '2B', 'mellan'), grupper: [
    // 1 [J 803–804]  (blad 2 uppgift 4)
    g({ rubrik: 'Leo tjänar 20 000 kr i månaden. Lönen höjs med 5 %. Hur mycket tjänar hen efter höjningen?' }.rubrik, [
        tva(20000, 5, 5, E.kr, '+', 20000, 1000) ]),
    // 2 [J 805–806; L blå 9]  (blad 2 uppgift 5)
    g({ rubrik: 'I ett lopp finns 1 000 deltagare. Antalet ökar med 15 %. Hur många deltagare blir det?' }.rubrik, [
        tva(1000, 15, 5, E.deltagare, '+', 1000, 150) ]),
    // 3 [L blå 11]  (blad 2 uppgift 8)
    g({ rubrik: 'I ett lopp finns 180 deltagare. Antalet minskar med 5 %. Hur många deltagare blir det?' }.rubrik, [
        tva(180, 5, 5, E.deltagare, '−', 180, 9) ]),
    // 4 [G 92; L röd 18]  (blad 5 uppgift 3)
    g({ rubrik: 'En cykel kostar 2 000 kr. Priset höjs med 20 %. Sedan sänks det nya priset med 20 %.' }.rubrik, [
        tva(2000, 20, 10, E.kr, '+', 2000, 400, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(2400, 20, 10, E.kr, '−', 2400, 480, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
    // 5 [G 93]  (blad 5 uppgift 4)
    g({ rubrik: 'En jacka kostar 1 600 kr. Priset sänks med 20 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
        tva(1600, 20, 10, E.kr, '−', 1600, 320, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(1280, 10, 10, E.kr, '−', 1280, 128, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
    // 6 [J 819]  (blad 5 uppgift 5)
    g({ rubrik: 'En cykel kostar 700 kr. Priset höjs med 25 %. Sedan höjs det nya priset med 20 %.' }.rubrik, [
        tva(700, 25, 25, E.kr, '+', 700, 175, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
        tva(875, 20, 4, E.kr, '+', 875, 175, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }),
        fr(ORD.forandringen, 1050, 700, { fraga: { fraga: 'Hur många procent har priset förändrats totalt från början?' }.fraga }),
        andel(350, 700, '50/100', { forts: true }) ]),
    // 7 [L blå 7–11; J 801–808]  (blad 3 uppgift 8)
    g({ rubrik: 'En filt kostar 480 kr. Priset höjs med 35 %. Vad blir det nya priset?' }.rubrik, [
        tva(480, 35, 5, E.kr, '+', 480, 168) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.nyttvarde, dokument: dok('nyttvarde', '3A', 'tak'), grupper: [
    // 1 [G spår 1 187; C 100; D G 28]  (blad 6 uppgift 4)
    g({ rubrik: 'En sko kostar 900 kr. Priset höjs med 10 %, och sedan sänks det nya priset med 10 %.' }.rubrik, [
        tva(900, 10, 10, E.kr, '+', 900, 90, { fraga: { fraga: 'Vad kostar den efter höjningen?' }.fraga }),
        tva(990, 10, 10, E.kr, '−', 990, 99, { fraga: { fraga: 'Vad kostar den efter sänkningen?' }.fraga }),
        val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt? Priset är lika högt som från början.' }.fraga }) ]),
    // 2 [A nivå 3; L röd 19; D R 19]  (blad 6 uppgift 6)
    g({ rubrik: 'Ett pris sänks med 20 % och sedan med 20 % till. Noah säger att priset har sänkts med 40 % totalt. Pröva med ett pris på 400 kr.' }.rubrik, [
        val([{ alt: 'A Noah har lagt ihop procenten rätt.' }.alt, { alt: 'B Procent kan aldrig läggas ihop.' }.alt, { alt: 'C Den andra förändringen räknas på det nya priset, inte på det första.' }.alt], 'C Den andra förändringen räknas på det nya priset, inte på det första.', { fraga: { fraga: 'Varför stämmer det inte?' }.fraga }),
        tva(400, 20, 10, E.kr, '−', 400, 80, { fraga: { fraga: 'Vad kostar varan efter båda förändringarna?' }.fraga }),
        tva(320, 20, 10, E.kr, '−', 320, 64, { forts: true }),
        fr(ORD.forandringen, 400, 256, { fraga: { fraga: 'Hur många procent har priset förändrats totalt?' }.fraga }),
        andel(144, 400, '36/100', { forts: true }) ]),
    // 3 [G 263c; H avs. 12 A 22]  (blad 6 uppgift 8)
    g({ rubrik: 'Ett pris höjs med 25 %. Hur många procent måste det nya priset sänkas för att bli som förut? Pröva med 100 kr.' }.rubrik, [
        val([{ alt: 'A 25 %' }.alt, { alt: 'B 20 %' }.alt, { alt: 'C 15 %' }.alt], 'B 20 %') ]),
    // 4 [C 100; D G 28]
    g({ rubrik: 'En stol kostar 2 100 kr. Butik A höjer priset med 10 % och sänker sedan det nya priset med 20 %. Butik B sänker först priset med 20 % och höjer sedan det nya priset med 10 %.' }.rubrik, [
        tva(2100, 10, 10, E.kr, '+', 2100, 210, { fraga: { fraga: 'Vad kostar varan i butik A till slut?' }.fraga }),
        tva(2310, 20, 10, E.kr, '−', 2310, 462, { forts: true }),
        tva(2100, 20, 10, E.kr, '−', 2100, 420, { fraga: { fraga: 'Vad kostar varan i butik B till slut?' }.fraga }),
        tva(1680, 10, 10, E.kr, '+', 1680, 168, { forts: true }),
        val(SF, SF[0], { fraga: { fraga: 'Sant eller falskt? Slutpriset blir lika i båda butikerna.' }.fraga }) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.nyttvarde, dokument: dok('nyttvarde', '3B', 'tak'), grupper: [
    // 1 [G spår 1 187; C 100; D G 28]  (blad 6 uppgift 4)
    g({ rubrik: 'En mugg kostar 900 kr. Priset höjs med 20 %, och sedan sänks det nya priset med 20 %.' }.rubrik, [
        tva(900, 20, 10, E.kr, '+', 900, 180, { fraga: { fraga: 'Vad kostar den efter höjningen?' }.fraga }),
        tva(1080, 20, 10, E.kr, '−', 1080, 216, { fraga: { fraga: 'Vad kostar den efter sänkningen?' }.fraga }),
        val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt? Priset är lika högt som från början.' }.fraga }) ]),
    // 2 [A nivå 3; L röd 19; D R 19]  (blad 6 uppgift 6)
    g({ rubrik: 'Ett pris höjs med 50 % och sedan med 50 % till. Vera säger att priset har höjts med 100 % totalt. Pröva med ett pris på 80 kr.' }.rubrik, [
        val([{ alt: 'A Den andra förändringen räknas på det nya priset, inte på det första.' }.alt, { alt: 'B Vera har lagt ihop procenten rätt.' }.alt, { alt: 'C Procent kan aldrig läggas ihop.' }.alt], 'A Den andra förändringen räknas på det nya priset, inte på det första.', { fraga: { fraga: 'Varför stämmer det inte?' }.fraga }),
        tva(80, 50, 50, E.kr, '+', 80, 40, { fraga: { fraga: 'Vad kostar varan efter båda förändringarna?' }.fraga }),
        tva(120, 50, 50, E.kr, '+', 120, 60, { forts: true }),
        fr(ORD.forandringen, 180, 80, { fraga: { fraga: 'Hur många procent har priset förändrats totalt?' }.fraga }),
        andel(100, 80, '5/4', { forts: true }) ]),
    // 3 [G 263c; H avs. 12 A 22]  (blad 6 uppgift 8)
    g({ rubrik: 'Ett pris höjs med 100 %. Hur många procent måste det nya priset sänkas för att bli som förut? Pröva med 100 kr.' }.rubrik, [
        val([{ alt: 'A 100 %' }.alt, { alt: 'B 50 %' }.alt, { alt: 'C 25 %' }.alt], 'B 50 %') ]),
    // 4 [C 100; D G 28]
    g({ rubrik: 'En vas kostar 2 800 kr. Butik A höjer priset med 20 % och sänker sedan det nya priset med 10 %. Butik B sänker först priset med 10 % och höjer sedan det nya priset med 20 %.' }.rubrik, [
        tva(2800, 20, 10, E.kr, '+', 2800, 560, { fraga: { fraga: 'Vad kostar varan i butik A till slut?' }.fraga }),
        tva(3360, 10, 10, E.kr, '−', 3360, 336, { forts: true }),
        tva(2800, 10, 10, E.kr, '−', 2800, 280, { fraga: { fraga: 'Vad kostar varan i butik B till slut?' }.fraga }),
        tva(2520, 20, 10, E.kr, '+', 2520, 504, { forts: true }),
        val(SF, SF[0], { fraga: { fraga: 'Sant eller falskt? Slutpriset blir lika i båda butikerna.' }.fraga }) ])
  ] }); }
  };
}

/* ═════════════ OVERHUNDRA: BLAD 1–3, A OCH B (innehållsfilen, # Moment 3) ═════════════ */
function bladen_overhundra(){
  function medNod(b){ return Y.medNod(LOV.overhundra, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.overhundra, dokument: dok('overhundra', '1A', 'golv'), grupper: [
    // 1 [L blå 27; K 4307]  (blad 3 uppgift 1)
    g({ rubrik: 'Hur många procent är 78 av 25?' }.rubrik, [
        andel(78, 25, '312/100') ]),
    // 2 [K 4308–4309]  (blad 3 uppgift 2)
    g({ rubrik: 'Förra året hade en skola 500 elever. I år är antalet 1 185. Hur många procent av förra årets antal är årets antal?' }.rubrik, [
        andel(1185, 500, '237/100') ]),
    // 3 [K 4310–4311; L blå 28]  (blad 3 uppgift 3)
    g({ rubrik: 'Hur många procent mer är 99 än 50?' }.rubrik, [
        fr(ORD.skillnaden, 99, 50),
        andel(49, 50, '98/100', { forts: true }) ]),
    // 4 [L 26; G 108]  (blad 4 uppgift 1)
    g({ rubrik: 'En hjälm kostade 25 kr. Priset höjs med 31 kr. Hur många procent har priset höjts?' }.rubrik, [
        andel(31, 25, '124/100') ]),
    // 5 [K 4314; G 110]  (blad 4 uppgift 2)
    g({ rubrik: 'Antalet medlemmar i en klubb fördubblades, från 35 till 70. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 70, 35),
        andel(35, 35, null, { forts: true }) ]),
    // 6 [C Resonera mera; J 848]  (blad 4 uppgift 3)
    g({ rubrik: 'En aktie kostade 85 kr. Nu kostar den tre gånger så mycket, 255 kr. Hur många procent har priset ökat?' }.rubrik, [
        fr(ORD.forandringen, 255, 85),
        andel(170, 85, null, { forts: true }) ]),
    // 7 [L 27; G 111–113]  (blad 4 uppgift 4)
    g({ rubrik: 'En filt kostade 50 kr. Nu kostar den 162 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 162, 50),
        andel(112, 50, '224/100', { forts: true }) ]),
    // 8 [L blå 27; K 4307]  (blad 4 uppgift 8)
    g({ rubrik: 'Hur många procent är 74 av 20?' }.rubrik, [
        andel(74, 20, '370/100') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.overhundra, dokument: dok('overhundra', '1B', 'golv'), grupper: [
    // 1 [L blå 27; K 4307]  (blad 3 uppgift 1)
    g({ rubrik: 'Hur många procent är 39 av 25?' }.rubrik, [
        andel(39, 25, '156/100') ]),
    // 2 [K 4308–4309]  (blad 3 uppgift 2)
    g({ rubrik: 'Förra året hade ett museum 700 besökare. I år är antalet 1 610. Hur många procent av förra årets antal är årets antal?' }.rubrik, [
        andel(1610, 700, '230/100') ]),
    // 3 [K 4310–4311; L blå 28]  (blad 3 uppgift 3)
    g({ rubrik: 'Hur många procent mer är 230 än 92?' }.rubrik, [
        fr(ORD.skillnaden, 230, 92),
        andel(138, 92, '3/2', { forts: true }) ]),
    // 4 [L 26; G 108]  (blad 4 uppgift 1)
    g({ rubrik: 'En ryggsäck kostade 50 kr. Priset höjs med 70 kr. Hur många procent har priset höjts?' }.rubrik, [
        andel(70, 50, '140/100') ]),
    // 5 [K 4314; G 110]  (blad 4 uppgift 2)
    g({ rubrik: 'Antalet följare i ett konto fördubblades, från 85 till 170. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 170, 85),
        andel(85, 85, null, { forts: true }) ]),
    // 6 [C Resonera mera; J 848]  (blad 4 uppgift 3)
    g({ rubrik: 'En aktie kostade 55 kr. Nu kostar den tre gånger så mycket, 165 kr. Hur många procent har priset ökat?' }.rubrik, [
        fr(ORD.forandringen, 165, 55),
        andel(110, 55, null, { forts: true }) ]),
    // 7 [L 27; G 111–113]  (blad 4 uppgift 4)
    g({ rubrik: 'En kudde kostade 25 kr. Nu kostar den 59 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 59, 25),
        andel(34, 25, '136/100', { forts: true }) ]),
    // 8 [L blå 27; K 4307]  (blad 4 uppgift 8)
    g({ rubrik: 'Hur många procent är 82 av 50?' }.rubrik, [
        andel(82, 50, '164/100') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.overhundra, dokument: dok('overhundra', '2A', 'mellan'), grupper: [
    // 1 [L blå 29–30]  (blad 3 uppgift 4)
    g({ rubrik: 'En filt kostar 128 kr i en butik och 80 kr i en annan. Hur många procent dyrare är den i den första butiken?' }.rubrik, [
        fr(ORD.skillnaden, 128, 80),
        andel(48, 80, '3/5', { forts: true }) ]),
    // 2 [K 4317–4318]  (blad 3 uppgift 5)
    g({ rubrik: 'I år har en arena 1 110 åskådare. Förra året var antalet 300. Hur många procent fler åskådare är det i år?' }.rubrik, [
        fr(ORD.skillnaden, 1110, 300),
        andel(810, 300, '270/100', { forts: true }) ]),
    // 3 [K 4325–4327]  (blad 4 uppgift 5)
    g({ rubrik: 'Antalet medlemmar i en klubb ökade från 300 till 867. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 867, 300),
        andel(567, 300, '189/100', { forts: true }) ]),
    // 4 [L 28; K 4328]  (blad 4 uppgift 6)
    g({ rubrik: 'En ryggsäck kostade 250 kr. Nu kostar den 830 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 830, 250),
        andel(580, 250, '58/25', { forts: true }) ]),
    // 5 [D G 46; L 29]  (blad 4 uppgift 7)
    g({ rubrik: 'En tavla köptes för 18 kr på en loppis. Den såldes för 360 kr. Hur många procent ökade priset?' }.rubrik, [
        fr(ORD.forandringen, 360, 18),
        andel(342, 18, null, { forts: true }) ]),
    // 6 [L 26–29; K 4325–4328]  (blad 5 uppgift 7)
    g({ rubrik: 'En vas kostade 600 kr. Nu kostar den 1 422 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 1422, 600),
        andel(822, 600, '137/100', { forts: true }) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.overhundra, dokument: dok('overhundra', '2B', 'mellan'), grupper: [
    // 1 [L blå 29–30]  (blad 3 uppgift 4)
    g({ rubrik: 'En ryggsäck kostar 165 kr i en butik och 150 kr i en annan. Hur många procent dyrare är den i den första butiken?' }.rubrik, [
        fr(ORD.skillnaden, 165, 150),
        andel(15, 150, '1/10', { forts: true }) ]),
    // 2 [K 4317–4318]  (blad 3 uppgift 5)
    g({ rubrik: 'I år har en arena 1 940 åskådare. Förra året var antalet 500. Hur många procent fler åskådare är det i år?' }.rubrik, [
        fr(ORD.skillnaden, 1940, 500),
        andel(1440, 500, '288/100', { forts: true }) ]),
    // 3 [K 4325–4327]  (blad 4 uppgift 5)
    g({ rubrik: 'Antalet medlemmar i en klubb ökade från 800 till 2 320. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 2320, 800),
        andel(1520, 800, '190/100', { forts: true }) ]),
    // 4 [L 28; K 4328]  (blad 4 uppgift 6)
    g({ rubrik: 'En keps kostade 75 kr. Nu kostar den 174 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 174, 75),
        andel(99, 75, '33/25', { forts: true }) ]),
    // 5 [D G 46; L 29]  (blad 4 uppgift 7)
    g({ rubrik: 'En tavla köptes för 14 kr på en loppis. Den såldes för 280 kr. Hur många procent ökade priset?' }.rubrik, [
        fr(ORD.forandringen, 280, 14),
        andel(266, 14, null, { forts: true }) ]),
    // 6 [L 26–29; K 4325–4328]  (blad 5 uppgift 7)
    g({ rubrik: 'En matta kostade 500 kr. Nu kostar den 1 135 kr. Hur många procent har priset höjts?' }.rubrik, [
        fr(ORD.forandringen, 1135, 500),
        andel(635, 500, '127/100', { forts: true }) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.overhundra, dokument: dok('overhundra', '3A', 'tak'), grupper: [
    // 1 [L blå 31–32, 50-lapparna]  (blad 3 uppgift 6)
    g({ rubrik: 'Ella har 4 femtiolappar. Ali har 1 femtiolapp. Hur många procent mer pengar har Ella än Ali?' }.rubrik, [
        fr(ORD.skillnaden, 200, 50),
        andel(150, 50, null, { forts: true }) ]),
    // 2 [K 4314; H avs. 7 uppg. 9]  (blad 6 uppgift 1)
    g({ rubrik: 'Sant eller falskt? Om ett pris fördubblas har det höjts med 100 %.' }.rubrik, [
        val(SF, SF[0]) ]),
    // 3 [J 795, 848; C 96]  (blad 6 uppgift 3)
    g({ rubrik: 'Antalet besökare ökade från 30 till 60. Maja säger att antalet ökade med 200 %, eftersom 60/30 = 2 = 200 %.' }.rubrik, [
        val([{ alt: 'A Inget är fel.' }.alt, { alt: 'B Maja har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.' }.alt, { alt: 'C Maja har delat med det nya antalet.' }.alt], 'B Maja har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.', { fraga: { fraga: 'Vad har Maja gjort fel?' }.fraga }),
        fr(ORD.forandringen, 60, 30, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
        andel(30, 30, null, { forts: true }) ]),
    // 4 [D Uppslaget; L 29]  (blad 6 uppgift 7)
    g({ rubrik: 'Sant eller falskt? Ett pris kan sänkas med 120 %.' }.rubrik, [
        val(SF, SF[1]) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.overhundra, dokument: dok('overhundra', '3B', 'tak'), grupper: [
    // 1 [L blå 31–32, 50-lapparna]  (blad 3 uppgift 6)
    g({ rubrik: 'Ella har 5 femtiolappar. Ali har 2 femtiolappar. Hur många procent mer pengar har Ella än Ali?' }.rubrik, [
        fr(ORD.skillnaden, 250, 100),
        andel(150, 100, null, { forts: true }) ]),
    // 2 [K 4314; H avs. 7 uppg. 9]  (blad 6 uppgift 1)
    g({ rubrik: 'Sant eller falskt? Om ett pris halveras har det sänkts med 50 %.' }.rubrik, [
        val(SF, SF[0]) ]),
    // 3 [J 795, 848; C 96]  (blad 6 uppgift 3)
    g({ rubrik: 'Antalet följare ökade från 40 till 120. Elias säger att antalet ökade med 300 %, eftersom 120/40 = 3 = 300 %.' }.rubrik, [
        val([{ alt: 'A Elias har delat med det nya antalet.' }.alt, { alt: 'B Inget är fel.' }.alt, { alt: 'C Elias har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.' }.alt], 'C Elias har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.', { fraga: { fraga: 'Vad har Elias gjort fel?' }.fraga }),
        fr(ORD.forandringen, 120, 40, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
        andel(80, 40, null, { forts: true }) ]),
    // 4 [D Uppslaget; L 29]  (blad 6 uppgift 7)
    g({ rubrik: 'Sant eller falskt? Ett antal kan minska med 150 %.' }.rubrik, [
        val(SF, SF[1]) ])
  ] }); }
  };
}

/* ═════════════ TESTEN: "<Momentet>, Test 1", huvudräkning, ingen miniräknare ═════════════ */
var TEST = {
  'forandring1': function(){ return Y.medNod(LOV.forandring, { titel: NAMN.forandring + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]
    g({ rubrik: 'En klocka kostade 600 kr. Priset höjdes med 474 kr. Hur många procent höjdes priset?' }.rubrik, [
        andel(474, 600, '79/100') ]),
    // 2 [Blad 1]  (Test 1 uppgift 1)
    g({ rubrik: 'Hur många procent har priset förändrats?' }.rubrik, [
        fr(ORD.forandringen, 38, 20, { fraga: { fraga: 'Från 20 kr till 38 kr.' }.fraga }),
        andel(18, 20, '90/100', { forts: true }),
        fr(ORD.forandringen, 900, 603, { fraga: { fraga: 'Från 900 kr till 603 kr.' }.fraga }),
        andel(297, 900, '33/100', { forts: true }) ]),
    // 3 [Blad 2]
    g({ rubrik: 'Antalet deltagare i ett lopp minskade från 500 till 215. Hur många procent minskade antalet?' }.rubrik, [
        fr(ORD.forandringen, 500, 215),
        andel(285, 500, '57/100', { forts: true }) ]),
    // 4 [Blad 3]  (Test 1 uppgift 6)
    g({ rubrik: 'Ett pris höjdes från 40 kr till 50 kr. Sam räknar så här: 50 − 40 = 10, 10/50 = 20 %.' }.rubrik, [
        val([{ alt: 'A Sam har räknat ut förändringen fel.' }.alt, { alt: 'B Inget är fel.' }.alt, { alt: 'C Sam har delat med det nya priset i stället för med det gamla.' }.alt], 'C Sam har delat med det nya priset i stället för med det gamla.', { fraga: { fraga: 'Vad har Sam gjort fel?' }.fraga }),
        fr(ORD.forandringen, 50, 40, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
        andel(10, 40, '1/4', { forts: true }) ])
  ] }); },
  'nyttvarde1': function(){ return Y.medNod(LOV.nyttvarde, { titel: NAMN.nyttvarde + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]
    g({ rubrik: 'En matta kostar 700 kr. Priset höjs med 40 %. Hur många kronor höjs priset?' }.rubrik, [
        st(700, 40, 10, E.kr) ]),
    // 2 [Blad 1]  (Test 1 uppgift 2)
    g({ rubrik: 'En ryggsäck kostar 380 kr. Den säljs med 15 % rabatt. Vad blir det nya priset?' }.rubrik, [
        tva(380, 15, 5, E.kr, '−', 380, 57) ]),
    // 3 [Blad 2]
    g({ rubrik: 'I ett konto finns 800 följare. Antalet minskar med 14 %. Hur många följare blir det?' }.rubrik, [
        tva(800, 14, 1, E.foljare, '−', 800, 112) ]),
    // 4 [Blad 1]  (Test 1 uppgift 5)
    g({ rubrik: 'En termos kostar 1 900 kr. Priset höjs med 20 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
        tva(1900, 20, 10, E.kr, '+', 1900, 380, { fraga: { fraga: 'Vad kostar den efter höjningen?' }.fraga }),
        tva(2280, 10, 10, E.kr, '−', 2280, 228, { fraga: { fraga: 'Vad kostar den efter sänkningen?' }.fraga }) ])
  ] }); },
  'overhundra1': function(){ return Y.medNod(LOV.overhundra, { titel: NAMN.overhundra + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (Test 1 uppgift 8)
    g({ rubrik: 'Hur många procent är 143 av 50?' }.rubrik, [
        andel(143, 50, '286/100') ]),
    // 2 [Blad 2]  (Test 1 uppgift 3)
    g({ rubrik: 'I år har ett konto 153 följare. Förra året var antalet 50. Hur många procent fler följare är det i år?' }.rubrik, [
        fr(ORD.skillnaden, 153, 50),
        andel(103, 50, '206/100', { forts: true }) ]),
    // 3 [Blad 2]  (Test 1 uppgift 4)
    g({ rubrik: 'Antalet besökare i ett museum ökade från 400 till 1 048. Hur många procent ökade antalet?' }.rubrik, [
        fr(ORD.forandringen, 1048, 400),
        andel(648, 400, '162/100', { forts: true }) ]),
    // 4 [Blad 3]  (Test 1 uppgift 7)
    g({ rubrik: 'Sant eller falskt? Om ett antal ökar från 25 till 100 har det ökat med 400 %.' }.rubrik, [
        val(SF, SF[1]) ])
  ] }); }
};
var TESTER = ['forandring', 'nyttvarde', 'overhundra'].map(function(mid){
  return { id: mid + '1', titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] };
});

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv. ── */
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){
    var bl = B[nyckel]();
    bl.grupper.forEach(function(gr, i){
      if(gr.logg !== LOV[mid]) throw new Error('blad-k4-forandring-moment: ' + NAMN[mid] + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har fel löv');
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

/* ── SPÄRRENS GAMLA NYCKEL (k4d1/forandring, sex blad) → de nya momentens Blad 3, generöst: en gammal nyckel n öppnar
   Blad 3 i varje moment vars innehåll stod i de gamla bladen före n (blad 1 Procentuell förändring, blad 2 Nytt värde,
   blad 3 Mer än 100 %). Bara tillägg. ── */
var OVERSATT = [ { fran: 2, moment: 'forandring' }, { fran: 3, moment: 'nyttvarde' }, { fran: 4, moment: 'overhundra' } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    var hogst = 0;
    for(var n = 2; n <= 6; n++) if(ls.getItem('k4d1_naddNiva' + n + '_forandring') === '1') hogst = n;
    OVERSATT.forEach(function(o){
      if(hogst < o.fran) return;
      var ny = 'k4d1_naddNiva3_' + ID[o.moment];
      if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
    });
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: ?moment=forandring&blad=<n><v> → momentet och bladet där de flesta av det gamla bladets
   uppgifter står nu (innehållsfilen, "Flyttat"): blad 1 (4 + 4) → Procentuell förändring Blad 1, blad 2 (6 av 9) → Nytt
   värde Blad 1, blad 3 (3 av 8) och blad 4 (5 av 9) → Mer än 100 % Blad 1, blad 5 (3 av 7) → Nytt värde Blad 2, blad 6
   (3 + 3 av 8, Nytt värde och Mer än 100 %) → Nytt värde Blad 3, det första momentet av de två. ── */
var GAMLA = { 1: { moment: ID.forandring, blad: 1 }, 2: { moment: ID.nyttvarde, blad: 1 }, 3: { moment: ID.overhundra, blad: 1 },
              4: { moment: ID.overhundra, blad: 1 }, 5: { moment: ID.nyttvarde, blad: 2 }, 6: { moment: ID.nyttvarde, blad: 3 } };
function gammalAdress(blad){
  var m = /^(\d)([AB])?$/i.exec(String(blad || '')) || [];
  var g0 = GAMLA[m[1]] || GAMLA[1];
  return { moment: g0.moment, blad: g0.blad + (m[2] || 'A').toUpperCase() };
}

W.BLAD_K4_FO_FORANDRING = moment('forandring', bladen_forandring());
W.BLAD_K4_FO_NYTTVARDE  = moment('nyttvarde', bladen_nyttvarde());
W.BLAD_K4_FO_OVERHUNDRA = moment('overhundra', bladen_overhundra());
W.BLAD_K4_FO = {
  ID: ID, LOV: LOV, NAMN: NAMN, METOD_LOV: METOD_LOV,
  momenten: function(){ return [W.BLAD_K4_FO_FORANDRING, W.BLAD_K4_FO_NYTTVARDE, W.BLAD_K4_FO_OVERHUNDRA]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
