/* blad-k4-andelen-moment.js — ANDELEN I K1-FORMATET (åk 7, kapitel 4 Procent, avsnitt 2). Order Joachim 2026-12-22,
   "Bygg om Andelen i k1-formatet", som Procentenheter (blad-k4-procentenheter-moment.js) och Förändring
   (blad-k4-forandring-moment.js): sex moment, ett löv per moment, Blad 1–3 i A och B och "<Momentet>, Test 1".
     Förlänga                (moment-id an-forlanga)     lövet proc-andelforlanga:rakna (nytt)     kärna i åk 7
     Förkorta                (moment-id an-forkorta)     lövet proc-andelforkorta:rakna (nytt)     kärna i åk 7
     Enklaste form           (moment-id an-enklast)      lövet proc-andelenklast:rakna (nytt)      kärna i åk 7
     Lästal                  (moment-id an-lastal)       lövet proc-andelen:rakna (finns; Terminsprovets bok 3 loggar dit)
     Jämföra och hitta felet (moment-id an-jamfor)       lövet proc-andeljamfor:rakna (nytt)       kärna i åk 7
     Andelen med miniräknare (moment-id an-miniraknare)  lövet proc-andelmr:rakna (nytt)           F i åk 7, kärna i
                                                          åk 8: åttans moment 3 (ak8/k3/d3-miniraknare) länkar hit
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Stöd: Byta form står först på momentsidan, aldrig låst.
   INNEHÅLLET: doc/innehall/ak7-procent-andelen-k1.md (procentchatten, kontrollräknad av ramverkschatten 2026-12-22),
   ordagrant: uppgifterna, facit och svarsraderna. Moment 1–5 är byggda ur innehållsfilen (kommentaren säger varifrån
   uppgiften kommer, "dagens n:k" = dagens blad n uppgift k, hakparentesen är förlagan); tabellerna och rutnätet är
   dagens kod. Varje flyttad uppgift har samma andelar och alternativ som dagens, och alla dagens svarsrader finns kvar.
   Miniräknarbladen (moment 6) är dagens blad 1–3 i A och B, oförändrade; lövet och namnet är momentets. Ändra
   innehållsfilen först, sedan här. blad-k4-d1-andelen.js och blad-k4-d1-andelen-mr.js bär sedan 2026-12-22 bara
   svarsradernas byggare (TYPER).
   SVARSRADERNA är dagens, inga nya radtyper: Andelens rad "Andelen = ▢ = ▢ = ▢ = ▢ %" (delen/det hela exakt, mellanled
   på värde, valfri decimalform, procent), i miniräknarmomentet "Andelen = ▢ ≈ ▢ = ▢ %"; flerval med valrutan.
   Jämförelserna: en svarsrad per andel med namnet före ("Alva:", "A: 6 av 200") och sedan valrutan, som metodträningens
   A7 ("Svar:" när alternativen bara är bokstäverna).
   SPÄRREN: NivaRad per moment (k4d1_naddNiva<n>_an-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor
   på Blad 2. DE GAMLA NYCKLARNA översätts generöst när filen laddas, bara tillägg: k4d1_naddNiva<n>_andelen (sju blad)
   — n ≥ 2 (gamla blad 1 klart: "x av y") öppnar Blad 3 i Förlänga, Förkorta och Enklaste form, n ≥ 4 (blad 3 klart:
   lästalen) i Lästal, n ≥ 7 (blad 6 klart) i Jämföra och hitta felet; k4d1_naddNiva<n>_andelen_mr (samma tre blad)
   blir samma nyckel i Andelen med miniräknare.
   DE GAMLA ADRESSERNA (?moment=andelen&blad=<n><v>, ?moment=andelen_mr&blad=<n><v>): GAMLA ger momentet och bladet där
   de flesta av det gamla bladets uppgifter står nu (uppgiftssidan leder dit, med varianten, ?ar= och ?retur=).
   Testen ("andelen1", samma id som förut och nytt innehåll: Lästal; "forlanga1", "forkorta1", "enklast1",
   "andeljamfor1", "andelmr1") listas också i blad-k4-d1-test.js (uppgiftssidans ?test=).
   Metodträningen: A1 Förlänga, A2 Förkorta, A3 Enklaste form, A4–A6 Lästal ur blad-k4-d1-metod.js (oförändrade) och
   A7:s uppgifter fördelade på momenten (A7 Jämföra och hitta felet, A7b Förlänga, A7c Förkorta, A7d Enklaste form),
   som loggar på sitt moments löv. Miniräknarmomentet har ingen metodträning. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var P = W.BLAD_K4_D1_PROCENT, AT = W.BLAD_K4_D1_ANDELEN, MRT = W.BLAD_K4_D1_ANDELEN_MR;
if(!P || !AT || !MRT) return;
var Y = P.TYPER, AN = W.SvgAndel;
var andel = AT.TYPER.andel, val = AT.TYPER.val;
function g(rubrik, rader){ return Y.g(rubrik, rader); }
function forsta(n){ var ut = []; for(var i = 0; i < n; i++) ut.push(i); return ut; }   // de n första rutorna färgade (rutnätet)

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  forlanga:    { titel: 'Förlänga' }.titel,
  forkorta:    { titel: 'Förkorta' }.titel,
  enklast:     { titel: 'Enklaste form' }.titel,
  lastal:      { titel: 'Lästal' }.titel,
  jamfor:      { titel: 'Jämföra och hitta felet' }.titel,
  miniraknare: { titel: 'Andelen med miniräknare' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var MID = ['forlanga', 'forkorta', 'enklast', 'lastal', 'jamfor', 'miniraknare'];
var LOV = { forlanga: 'proc-andelforlanga:rakna', forkorta: 'proc-andelforkorta:rakna', enklast: 'proc-andelenklast:rakna',
            lastal: 'proc-andelen:rakna', jamfor: 'proc-andeljamfor:rakna', miniraknare: 'proc-andelmr:rakna' };
var ID = { forlanga: 'an-forlanga', forkorta: 'an-forkorta', enklast: 'an-enklast', lastal: 'an-lastal', jamfor: 'an-jamfor',
           miniraknare: 'an-miniraknare' };
var TESTID = { forlanga: 'forlanga1', forkorta: 'forkorta1', enklast: 'enklast1', lastal: 'andelen1', jamfor: 'andeljamfor1',
               miniraknare: 'andelmr1' };
var ROLL = { miniraknare: 'fordjupning' };   // övriga: kärna i åk 7
var METOD_LOV = { forlanga: ['A1', 'A7b'], forkorta: ['A2', 'A7c'], enklast: ['A3', 'A7d'], lastal: ['A4', 'A5', 'A6'],
                  jamfor: ['A7'], miniraknare: [] };
var METOD = { forlanga: 'Andelen = delen / det hela, förläng till hundradelar', forkorta: 'Andelen = delen / det hela, förkorta till hundradelar',
              enklast: 'Andelen = delen / det hela, förenkla till enklaste form', lastal: 'Andelen = delen / det hela',
              jamfor: 'Andelen = delen / det hela, jämföra andelar', miniraknare: 'Andelen = delen / det hela, med miniräknare' };
function dok(mid, blad, tak){
  return { del: 'Del 1 Procent', moment: NAMN[mid], blad: blad, arskurs: 7, roll: ROLL[mid] === 'fordjupning' ? 'fördjupning' : 'kärna',
           metod: METOD[mid], takregel: tak, kalla: 'doc/innehall/ak7-procent-andelen-k1.md' };
}

/* ═════════════ FORLANGA: BLAD 1–3, A OCH B (innehållsfilen, # Moment 1) ═════════════ */
function bladen_forlanga(){
  function medNod(b){ return Y.medNod(LOV.forlanga, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.forlanga, dokument: dok('forlanga', '1A', 'golv'), grupper: [
    // 1 [A 132, C Röd 25, G 4132]  (dagens 1:1)
    g({ rubrik: 'Förlänga' }.rubrik, [
        andel({ etikett: '9 av 20?' }.etikett, 9, 20, '45/100'),
        andel({ etikett: '7 av 25?' }.etikett, 7, 25, '28/100'),
        andel({ etikett: '13 av 50?' }.etikett, 13, 50, '26/100'),
        andel({ etikett: '3 av 20?' }.etikett, 3, 20, '15/100') ]),
    // 2 [A 132, C Röd 25, D 6, E 10, E 12, F 960, G 4124, G 4131, G 4132, H 5023–5024]  (dagens blad 1 nr 4 och blad 2 (1:4a, 1:4d, 2a, 2d, 2g, 2j))
    g({ rubrik: 'Hur många procent är …' }.rubrik, [
        andel({ etikett: '17 av 25?' }.etikett, 17, 25, '68/100'),
        andel({ etikett: '11 av 20?' }.etikett, 11, 20, '55/100'),
        andel({ etikett: '13 av 25?' }.etikett, 13, 25, '52/100'),
        andel({ etikett: '3 av 50?' }.etikett, 3, 50, '6/100'),
        andel({ etikett: '37 av 50?' }.etikett, 37, 50, '74/100'),
        andel({ etikett: '18 av 25?' }.etikett, 18, 25, '72/100') ]),
    // 3 [H 5024]  (dagens 4:14)
    g({ rubrik: 'Hur många procent är 19 av 50?' }.rubrik, [
        andel(null, 19, 50, '38/100') ]),
    // 4 [H 5023]  (dagens 5:14)
    g({ rubrik: 'Hur många procent är 23 av 50?' }.rubrik, [
        andel(null, 23, 50, '46/100') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.forlanga, dokument: dok('forlanga', '1B', 'golv'), grupper: [
    // 1 [A 132, C Röd 25, G 4132]  (dagens 1:1)
    g({ rubrik: 'Förlänga' }.rubrik, [
        andel({ etikett: '19 av 20?' }.etikett, 19, 20, '95/100'),
        andel({ etikett: '22 av 25?' }.etikett, 22, 25, '88/100'),
        andel({ etikett: '47 av 50?' }.etikett, 47, 50, '94/100'),
        andel({ etikett: '24 av 25?' }.etikett, 24, 25, '96/100') ]),
    // 2 [A 132, C Röd 25, D 6, E 10, E 12, F 960, G 4124, G 4131, G 4132, H 5023–5024]  (dagens blad 1 nr 4 och blad 2 (1:4a, 1:4d, 2a, 2d, 2g, 2j))
    g({ rubrik: 'Hur många procent är …' }.rubrik, [
        andel({ etikett: '49 av 50?' }.etikett, 49, 50, '98/100'),
        andel({ etikett: '33 av 50?' }.etikett, 33, 50, '66/100'),
        andel({ etikett: '23 av 25?' }.etikett, 23, 25, '92/100'),
        andel({ etikett: '31 av 50?' }.etikett, 31, 50, '62/100'),
        andel({ etikett: '29 av 50?' }.etikett, 29, 50, '58/100'),
        andel({ etikett: '1 av 20?' }.etikett, 1, 20, '5/100') ]),
    // 3 [H 5024]  (dagens 4:14)
    g({ rubrik: 'Hur många procent är 6 av 25?' }.rubrik, [
        andel(null, 6, 25, '24/100') ]),
    // 4 [H 5023]  (dagens 5:14)
    g({ rubrik: 'Hur många procent är 1 av 25?' }.rubrik, [
        andel(null, 1, 25, '4/100') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.forlanga, dokument: dok('forlanga', '2A', 'mellan'), grupper: [
    // 1 [G 4125, H 5021]  (dagens 3:1)
    g({ rubrik: 'I en klass går 25 elever. 9 av dem spelar fotboll. Hur många procent av eleverna spelar fotboll?' }.rubrik, [
        andel(null, 9, 25, '36/100') ]),
    // 2 [C Röd 28, G 4132]  (dagens 3:11)
    g({ rubrik: 'Ett lag sköt 20 straffar och gjorde mål på 17. Hur många procent av straffarna blev mål?' }.rubrik, [
        andel(null, 17, 20, '85/100') ]),
    // 3 [F 960, F 966a]  (dagens 4:9)
    g({ rubrik: 'I ett lotteri finns 50 lotter. 7 av dem ger vinst. Hur många procent av lotterna ger vinst?' }.rubrik, [
        andel(null, 7, 50, '14/100') ]),
    // 4 [H 5021]  (dagens 5:11)
    g({ rubrik: 'En simhall hade 20 besökare en morgon. 13 av dem var barn. Hur många procent av besökarna var barn?' }.rubrik, [
        andel(null, 13, 20, '65/100') ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.forlanga, dokument: dok('forlanga', '2B', 'mellan'), grupper: [
    // 1 [G 4125, H 5021]  (dagens 3:1)
    g({ rubrik: 'I en orkester spelar 50 elever. 34 av dem spelar fiol. Hur många procent av eleverna spelar fiol?' }.rubrik, [
        andel(null, 34, 50, '68/100') ]),
    // 2 [C Röd 28, G 4132]  (dagens 3:11)
    g({ rubrik: 'En basketspelare kastade 50 straffkast och satte 44. Hur många procent av straffkasten satte hon?' }.rubrik, [
        andel(null, 44, 50, '88/100') ]),
    // 3 [F 960, F 966a]  (dagens 4:9)
    g({ rubrik: 'I ett lotteri finns 20 lotter. 1 av dem ger vinst. Hur många procent av lotterna ger vinst?' }.rubrik, [
        andel(null, 1, 20, '5/100') ]),
    // 4 [H 5021]  (dagens 5:11)
    g({ rubrik: 'En simhall hade 50 besökare en morgon. 32 av dem var barn. Hur många procent av besökarna var barn?' }.rubrik, [
        andel(null, 32, 50, '64/100') ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.forlanga, dokument: dok('forlanga', '3A', 'tak'), grupper: [
    // 1 [G 4269, G 4140]  (dagens 7:1)
    g({ rubrik: 'Alva gjorde mål på 17 av 20 straffar. Leo gjorde mål på 21 av 25 straffar.' }.rubrik, [
        andel({ etikett: 'Alva:' }.etikett, 17, 20, '85/100'),
        andel({ etikett: 'Leo:' }.etikett, 21, 25, '84/100'),
        val([{ alt: 'A. Alva' }.alt, { alt: 'B. Leo' }.alt, { alt: 'C. De var lika bra' }.alt], 'A. Alva', { fraga: 'Vem var bäst?' }.fraga) ]),
    // 2 [H 5031, D 11]  (dagens 7:2)
    g({ rubrik: 'I klass 7A cyklar 9 av 20 elever till skolan. I klass 7B cyklar 12 av 25 elever.' }.rubrik, [
        andel({ etikett: '7A:' }.etikett, 9, 20, '45/100'),
        andel({ etikett: '7B:' }.etikett, 12, 25, '48/100'),
        val([{ alt: 'A. 7A' }.alt, { alt: 'B. 7B' }.alt, { alt: 'C. Andelen är lika stor' }.alt], 'B. 7B', { fraga: 'I vilken klass är andelen som cyklar störst?' }.fraga) ]),
    // 3 [E 16]  (ny)
    g({ rubrik: 'Ali räknade så här: "Andelen = 14/50 = 14/100 = 14 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har förkortat i stället för att förlänga.' }.alt, { alt: 'B. Han har förlängt nämnaren men inte täljaren.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'B. Han har förlängt nämnaren men inte täljaren.') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.forlanga, dokument: dok('forlanga', '3B', 'tak'), grupper: [
    // 1 [G 4269, G 4140]  (dagens 7:1)
    g({ rubrik: 'Moa gjorde mål på 46 av 50 straffar. Elias gjorde mål på 24 av 25 straffar.' }.rubrik, [
        andel({ etikett: 'Moa:' }.etikett, 46, 50, '92/100'),
        andel({ etikett: 'Elias:' }.etikett, 24, 25, '96/100'),
        val([{ alt: 'A. Moa' }.alt, { alt: 'B. Elias' }.alt, { alt: 'C. De var lika bra' }.alt], 'B. Elias', { fraga: 'Vem var bäst?' }.fraga) ]),
    // 2 [H 5031, D 11]  (dagens 7:2)
    g({ rubrik: 'I klass 7C cyklar 24 av 25 elever till skolan. I klass 7D cyklar 48 av 50 elever.' }.rubrik, [
        andel({ etikett: '7C:' }.etikett, 24, 25, '96/100'),
        andel({ etikett: '7D:' }.etikett, 48, 50, '96/100'),
        val([{ alt: 'A. 7C' }.alt, { alt: 'B. 7D' }.alt, { alt: 'C. Andelen är lika stor' }.alt], 'C. Andelen är lika stor', { fraga: 'I vilken klass är andelen som cyklar störst?' }.fraga) ]),
    // 3 [E 16]  (ny)
    g({ rubrik: 'Nora räknade så här: "Andelen = 8/50 = 8/100 = 8 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon har förkortat i stället för att förlänga.' }.alt, { alt: 'C. Hon har förlängt nämnaren men inte täljaren.' }.alt], 'C. Hon har förlängt nämnaren men inte täljaren.') ])
  ] }); }
  };
}

/* ═════════════ FORKORTA: BLAD 1–3, A OCH B (innehållsfilen, # Moment 2) ═════════════ */
function bladen_forkorta(){
  function medNod(b){ return Y.medNod(LOV.forkorta, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.forkorta, dokument: dok('forkorta', '1A', 'golv'), grupper: [
    // 1 [C Röd 26, D 6, F 961b]  (dagens 1:2)
    g({ rubrik: 'Förkorta' }.rubrik, [
        andel({ etikett: '18 av 300?' }.etikett, 18, 300, '6/100'),
        andel({ etikett: '28 av 400?' }.etikett, 28, 400, '7/100'),
        andel({ etikett: '44 av 1100?' }.etikett, 44, 1100, '4/100'),
        andel({ etikett: '45 av 900?' }.etikett, 45, 900, '5/100') ]),
    // 2 [C Röd 26, D 6, E 10, E 12, F 1032, F 965, G 4124, H 5026–5027, H 5027]  (dagens blad 1 nr 4 och blad 2 (1:4b, 1:4e, 2b, 2e, 2h, 2k))
    g({ rubrik: 'Hur många procent är …' }.rubrik, [
        andel({ etikett: '32 av 800?' }.etikett, 32, 800, '4/100'),
        andel({ etikett: '54 av 600?' }.etikett, 54, 600, '9/100'),
        andel({ etikett: '63 av 900?' }.etikett, 63, 900, '7/100'),
        andel({ etikett: '22 av 200?' }.etikett, 22, 200, '11/100'),
        andel({ etikett: '21 av 700?' }.etikett, 21, 700, '3/100'),
        andel({ etikett: '36 av 1200?' }.etikett, 36, 1200, '3/100') ]),
    // 3 [C Röd 26]  (dagens 4:13)
    g({ rubrik: 'Hur många procent är 33 av 300?' }.rubrik, [
        andel(null, 33, 300, '11/100') ]),
    // 4 [H 5027]  (dagens 6:10)
    g({ rubrik: 'Hur många procent är 88 av 1100?' }.rubrik, [
        andel(null, 88, 1100, '8/100') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.forkorta, dokument: dok('forkorta', '1B', 'golv'), grupper: [
    // 1 [C Röd 26, D 6, F 961b]  (dagens 1:2)
    g({ rubrik: 'Förkorta' }.rubrik, [
        andel({ etikett: '99 av 1100?' }.etikett, 99, 1100, '9/100'),
        andel({ etikett: '32 av 400?' }.etikett, 32, 400, '8/100'),
        andel({ etikett: '84 av 1200?' }.etikett, 84, 1200, '7/100'),
        andel({ etikett: '72 av 900?' }.etikett, 72, 900, '8/100') ]),
    // 2 [C Röd 26, D 6, E 10, E 12, F 1032, F 965, G 4124, H 5026–5027, H 5027]  (dagens blad 1 nr 4 och blad 2 (1:4b, 1:4e, 2b, 2e, 2h, 2k))
    g({ rubrik: 'Hur många procent är …' }.rubrik, [
        andel({ etikett: '96 av 1200?' }.etikett, 96, 1200, '8/100'),
        andel({ etikett: '77 av 700?' }.etikett, 77, 700, '11/100'),
        andel({ etikett: '132 av 1200?' }.etikett, 132, 1200, '11/100'),
        andel({ etikett: '55 av 500?' }.etikett, 55, 500, '11/100'),
        andel({ etikett: '54 av 900?' }.etikett, 54, 900, '6/100'),
        andel({ etikett: '28 av 700?' }.etikett, 28, 700, '4/100') ]),
    // 3 [C Röd 26]  (dagens 4:13)
    g({ rubrik: 'Hur många procent är 48 av 1 200?' }.rubrik, [
        andel(null, 48, 1200, '4/100') ]),
    // 4 [H 5027]  (dagens 6:10)
    g({ rubrik: 'Hur många procent är 25 av 500?' }.rubrik, [
        andel(null, 25, 500, '5/100') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.forkorta, dokument: dok('forkorta', '2A', 'mellan'), grupper: [
    // 1 [E 10, F 964]  (dagens 3:4)
    g({ rubrik: 'På en skola går 600 elever. 42 av dem cyklar till skolan. Hur många procent av eleverna cyklar?' }.rubrik, [
        andel(null, 42, 600, '7/100') ]),
    // 2 [G 4130, F 965]  (dagens 4:1)
    g({ rubrik: 'En bok har 300 sidor. Noah har läst 27 sidor. Hur många procent av boken har han läst?' }.rubrik, [
        andel(null, 27, 300, '9/100') ]),
    // 3 [G 4130, F 1032]  (dagens 5:1)
    g({ rubrik: 'En glasskiosk sålde 800 glassar en dag. 64 av dem var chokladglass. Hur många procent av glassarna var chokladglass?' }.rubrik, [
        andel(null, 64, 800, '8/100') ]),
    // 4 [G 4130]  (dagens 5:9)
    g({ rubrik: 'En korg innehåller 300 äpplen. 21 av dem är ruttna. Hur många procent av äpplena är ruttna?' }.rubrik, [
        andel(null, 21, 300, '7/100') ]),
    // 5 [G 4133]  (dagens 5:7)
    g({ rubrik: 'En jacka kostar 800 kr. På rean är den 56 kr billigare. Hur många procent är rabatten?' }.rubrik, [
        andel(null, 56, 800, '7/100') ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.forkorta, dokument: dok('forkorta', '2B', 'mellan'), grupper: [
    // 1 [E 10, F 964]  (dagens 3:4)
    g({ rubrik: 'På en skola går 900 elever. 36 av dem går i skolans schackklubb. Hur många procent av eleverna går i schackklubben?' }.rubrik, [
        andel(null, 36, 900, '4/100') ]),
    // 2 [G 4130, F 965]  (dagens 4:1)
    g({ rubrik: 'En bok har 500 sidor. Ida har läst 30 sidor. Hur många procent av boken har hon läst?' }.rubrik, [
        andel(null, 30, 500, '6/100') ]),
    // 3 [G 4130, F 1032]  (dagens 5:1)
    g({ rubrik: 'En kiosk sålde 1 200 korvar en dag. 72 av dem var vegetariska. Hur många procent av korvarna var vegetariska?' }.rubrik, [
        andel(null, 72, 1200, '6/100') ]),
    // 4 [G 4130]  (dagens 5:9)
    g({ rubrik: 'En låda innehåller 600 ägg. 18 av dem är trasiga. Hur många procent av äggen är trasiga?' }.rubrik, [
        andel(null, 18, 600, '3/100') ]),
    // 5 [G 4133]  (dagens 5:7)
    g({ rubrik: 'En mobil kostar 1 200 kr. På rean är den 60 kr billigare. Hur många procent är rabatten?' }.rubrik, [
        andel(null, 60, 1200, '5/100') ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.forkorta, dokument: dok('forkorta', '3A', 'tak'), grupper: [
    // 1 [H 5031, D 11]  (ny)
    g({ rubrik: 'På skola 1 spelar 12 av 200 elever schack. På skola 2 spelar 15 av 300 elever schack.' }.rubrik, [
        andel({ etikett: 'Skola 1:' }.etikett, 12, 200, '6/100'),
        andel({ etikett: 'Skola 2:' }.etikett, 15, 300, '5/100'),
        val([{ alt: 'A. Skola 1' }.alt, { alt: 'B. Skola 2' }.alt, { alt: 'C. Andelen är lika stor' }.alt], 'A. Skola 1', { fraga: 'Var är andelen som spelar schack störst?' }.fraga) ]),
    // 2 [D 13, G 4104]  (ny)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        andel({ etikett: 'A: 6 av 200' }.etikett, 6, 200, '3/100'),
        andel({ etikett: 'B: 12 av 300' }.etikett, 12, 300, '4/100'),
        andel({ etikett: 'C: 121 av 1100' }.etikett, 121, 1100, '11/100'),
        val([{ alt: 'A' }.alt, { alt: 'B' }.alt, { alt: 'C' }.alt], 'C', { fraga: 'Svar:' }.fraga) ]),
    // 3 [E 16]  (ny)
    g({ rubrik: 'Kim räknade så här: "Andelen = 33/1100 = 33/100 = 33 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har förkortat nämnaren men inte täljaren.' }.alt, { alt: 'B. Han har förlängt i stället för att förkorta.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Han har förkortat nämnaren men inte täljaren.') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.forkorta, dokument: dok('forkorta', '3B', 'tak'), grupper: [
    // 1 [H 5031, D 11]  (ny)
    g({ rubrik: 'På skola 1 spelar 18 av 200 elever i en orkester. På skola 2 spelar 99 av 900 elever i en orkester.' }.rubrik, [
        andel({ etikett: 'Skola 1:' }.etikett, 18, 200, '9/100'),
        andel({ etikett: 'Skola 2:' }.etikett, 99, 900, '11/100'),
        val([{ alt: 'A. Skola 1' }.alt, { alt: 'B. Skola 2' }.alt, { alt: 'C. Andelen är lika stor' }.alt], 'B. Skola 2', { fraga: 'Var är andelen som spelar i en orkester störst?' }.fraga) ]),
    // 2 [D 13, G 4104]  (ny)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        andel({ etikett: 'A: 10 av 200' }.etikett, 10, 200, '5/100'),
        andel({ etikett: 'B: 9 av 300' }.etikett, 9, 300, '3/100'),
        andel({ etikett: 'C: 8 av 200' }.etikett, 8, 200, '4/100'),
        val([{ alt: 'A' }.alt, { alt: 'B' }.alt, { alt: 'C' }.alt], 'A', { fraga: 'Svar:' }.fraga) ]),
    // 3 [E 16]  (ny)
    g({ rubrik: 'Elsa räknade så här: "Andelen = 24/300 = 24/100 = 24 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon har förkortat nämnaren men inte täljaren.' }.alt, { alt: 'C. Hon har förlängt i stället för att förkorta.' }.alt], 'B. Hon har förkortat nämnaren men inte täljaren.') ])
  ] }); }
  };
}

/* ═════════════ ENKLAST: BLAD 1–3, A OCH B (innehållsfilen, # Moment 3) ═════════════ */
function bladen_enklast(){
  function medNod(b){ return Y.medNod(LOV.enklast, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.enklast, dokument: dok('enklast', '1A', 'golv'), grupper: [
    // 1 [E exempel 1, F 961a, F 962]  (dagens 1:3)
    g({ rubrik: 'Enklaste form' }.rubrik, [
        andel({ etikett: '6 av 8?' }.etikett, 6, 8, '3/4'),
        andel({ etikett: '12 av 15?' }.etikett, 12, 15, '4/5'),
        andel({ etikett: '7 av 28?' }.etikett, 7, 28, '1/4'),
        andel({ etikett: '15 av 30?' }.etikett, 15, 30, '1/2') ]),
    // 2 [D 6, E 10, E 12, E exempel 1, F 961a, F 962, F 963, G 4102, G 4124, H 5028]  (dagens blad 1 nr 4 och blad 2 (1:4c, 1:4f, 2c, 2f, 2i, 2l))
    g({ rubrik: 'Hur många procent är …' }.rubrik, [
        andel({ etikett: '18 av 45?' }.etikett, 18, 45, '2/5'),
        andel({ etikett: '33 av 44?' }.etikett, 33, 44, '3/4'),
        andel({ etikett: '27 av 36?' }.etikett, 27, 36, '3/4'),
        andel({ etikett: '11 av 44?' }.etikett, 11, 44, '1/4'),
        andel({ etikett: '28 av 35?' }.etikett, 28, 35, '4/5'),
        andel({ etikett: '16 av 32?' }.etikett, 16, 32, '1/2') ]),
    // 3 [F 962]  (dagens 5:13)
    g({ rubrik: 'Hur många procent är 24 av 30?' }.rubrik, [
        andel(null, 24, 30, '4/5') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.enklast, dokument: dok('enklast', '1B', 'golv'), grupper: [
    // 1 [E exempel 1, F 961a, F 962]  (dagens 1:3)
    g({ rubrik: 'Enklaste form' }.rubrik, [
        andel({ etikett: '39 av 52?' }.etikett, 39, 52, '3/4'),
        andel({ etikett: '44 av 55?' }.etikett, 44, 55, '4/5'),
        andel({ etikett: '14 av 56?' }.etikett, 14, 56, '1/4'),
        andel({ etikett: '11 av 22?' }.etikett, 11, 22, '1/2') ]),
    // 2 [D 6, E 10, E 12, E exempel 1, F 961a, F 962, F 963, G 4102, G 4124, H 5028]  (dagens blad 1 nr 4 och blad 2 (1:4c, 1:4f, 2c, 2f, 2i, 2l))
    g({ rubrik: 'Hur många procent är …' }.rubrik, [
        andel({ etikett: '36 av 45?' }.etikett, 36, 45, '4/5'),
        andel({ etikett: '28 av 70?' }.etikett, 28, 70, '2/5'),
        andel({ etikett: '52 av 65?' }.etikett, 52, 65, '4/5'),
        andel({ etikett: '13 av 65?' }.etikett, 13, 65, '1/5'),
        andel({ etikett: '26 av 65?' }.etikett, 26, 65, '2/5'),
        andel({ etikett: '14 av 28?' }.etikett, 14, 28, '1/2') ]),
    // 3 [F 962]  (dagens 5:13)
    g({ rubrik: 'Hur många procent är 13 av 52?' }.rubrik, [
        andel(null, 13, 52, '1/4') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.enklast, dokument: dok('enklast', '2A', 'mellan'), grupper: [
    // 1 [G 4133, F 962]  (dagens 3:6)
    g({ rubrik: 'Ella har 40 kr. Hon köper en glass för 30 kr. Hur många procent av pengarna använder hon till glassen?' }.rubrik, [
        andel(null, 30, 40, '3/4') ]),
    // 2 [E exempel 1, H 5046]  (dagens 4:5)
    g({ rubrik: 'I en grupp finns 16 elever. 12 av dem har en egen cykel. Hur många procent av eleverna har en egen cykel?' }.rubrik, [
        andel(null, 12, 16, '3/4') ]),
    // 3 [F 962, H 5028]  (dagens 5:5)
    g({ rubrik: 'Av 30 elever i en klass har 12 glasögon. Hur många procent av eleverna har glasögon?' }.rubrik, [
        andel(null, 12, 30, '2/5') ]),
    // 4 [G 4133]  (dagens 3:8)
    g({ rubrik: 'Ett spel kostar 75 kr. På rean är det 15 kr billigare. Hur många procent är rabatten?' }.rubrik, [
        andel(null, 15, 75, '1/5') ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.enklast, dokument: dok('enklast', '2B', 'mellan'), grupper: [
    // 1 [G 4133, F 962]  (dagens 3:6)
    g({ rubrik: 'Omar har 75 kr. Han köper en bok för 45 kr. Hur många procent av pengarna använder han till boken?' }.rubrik, [
        andel(null, 45, 75, '3/5') ]),
    // 2 [E exempel 1, H 5046]  (dagens 4:5)
    g({ rubrik: 'I en årskurs finns 70 elever. 56 av dem har en egen cykel. Hur många procent av eleverna har en egen cykel?' }.rubrik, [
        andel(null, 56, 70, '4/5') ]),
    // 3 [F 962, H 5028]  (dagens 5:5)
    g({ rubrik: 'Av 55 elever i en årskurs har 22 glasögon. Hur många procent av eleverna har glasögon?' }.rubrik, [
        andel(null, 22, 55, '2/5') ]),
    // 4 [G 4133]  (dagens 3:8)
    g({ rubrik: 'En bok kostar 65 kr. På rean är den 13 kr billigare. Hur många procent är rabatten?' }.rubrik, [
        andel(null, 13, 65, '1/5') ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.enklast, dokument: dok('enklast', '3A', 'tak'), grupper: [
    // 1 [H 5032]  (ny)
    g({ rubrik: 'Saga svarade rätt på 9 av 36 frågor. Omar svarade rätt på 7 av 35 frågor.' }.rubrik, [
        andel({ etikett: 'Saga:' }.etikett, 9, 36, '1/4'),
        andel({ etikett: 'Omar:' }.etikett, 7, 35, '1/5'),
        val([{ alt: 'A. Saga' }.alt, { alt: 'B. Omar' }.alt, { alt: 'C. Lika stor andel' }.alt], 'A. Saga', { fraga: 'Vem svarade rätt på störst andel?' }.fraga) ]),
    // 2 [D 13, G 4104]  (ny)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        andel({ etikett: 'A: 6 av 12' }.etikett, 6, 12, '1/2'),
        andel({ etikett: 'B: 24 av 40' }.etikett, 24, 40, '3/5'),
        andel({ etikett: 'C: 11 av 55' }.etikett, 11, 55, '1/5'),
        val([{ alt: 'A' }.alt, { alt: 'B' }.alt, { alt: 'C' }.alt], 'B', { fraga: 'Svar:' }.fraga) ]),
    // 3 [E 16]  (ny)
    g({ rubrik: 'Leo räknade så här: "Andelen = 14/70 = 1/5 = 5 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har skrivit nämnaren som procent.' }.alt, { alt: 'B. Han har förkortat fel.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Han har skrivit nämnaren som procent.') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.enklast, dokument: dok('enklast', '3B', 'tak'), grupper: [
    // 1 [G 4140]  (ny)
    g({ rubrik: 'Lag A vann 32 av 40 matcher. Lag B vann 60 av 75 matcher.' }.rubrik, [
        andel({ etikett: 'Lag A:' }.etikett, 32, 40, '4/5'),
        andel({ etikett: 'Lag B:' }.etikett, 60, 75, '4/5'),
        val([{ alt: 'A. Lag A' }.alt, { alt: 'B. Lag B' }.alt, { alt: 'C. Lika stor andel' }.alt], 'C. Lika stor andel', { fraga: 'Vilket lag vann störst andel av matcherna?' }.fraga) ]),
    // 2 [D 13, G 4104]  (ny)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        andel({ etikett: 'A: 7 av 14' }.etikett, 7, 14, '1/2'),
        andel({ etikett: 'B: 3 av 15' }.etikett, 3, 15, '1/5'),
        andel({ etikett: 'C: 2 av 8' }.etikett, 2, 8, '1/4'),
        val([{ alt: 'A' }.alt, { alt: 'B' }.alt, { alt: 'C' }.alt], 'A', { fraga: 'Svar:' }.fraga) ]),
    // 3 [E 16]  (ny)
    g({ rubrik: 'Mira räknade så här: "Andelen = 4/8 = 1/2 = 2 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon har skrivit nämnaren som procent.' }.alt, { alt: 'C. Hon har förkortat fel.' }.alt], 'B. Hon har skrivit nämnaren som procent.') ])
  ] }); }
  };
}

/* ═════════════ LASTAL: BLAD 1–3, A OCH B (innehållsfilen, # Moment 4) ═════════════ */
function bladen_lastal(){
  function medNod(b){ return Y.medNod(LOV.lastal, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '1A', 'golv'), grupper: [
    // 1 [H K4, H 5044]  (dagens 3:2)
    g({ rubrik: 'I en klass finns 12 flickor och 13 pojkar. Hur många procent av eleverna är flickor?' }.rubrik, [
        andel(null, 12, 25, '48/100') ]),
    // 2 [H 5044]  (dagens 5:2)
    g({ rubrik: 'I en grupp finns 9 flickor och 6 pojkar. Hur många procent av gruppen är pojkar?' }.rubrik, [
        andel(null, 6, 15, '2/5') ]),
    // 3 [H 5034–5035]  (dagens 4:6)
    g({ rubrik: 'Hur många procent av rutorna är färgade?' }.rubrik, [ { typ: 'svgfigur', svg: AN.delRuta(4, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { kvadrat: true }) },
      andel(null, 10, 40, '1/4') ]),
    // 4 [författad, H 5030b]  (dagens 3:5)
    g({ rubrik: 'I en klass med 25 elever har 6 elever en hund och 5 elever en katt. Ingen har både hund och katt. Hur många procent av eleverna har en hund eller en katt?' }.rubrik, [
        andel(null, 11, 25, '44/100') ]),
    // 5 [författad, H 5030b]  (dagens 4:8)
    g({ rubrik: 'I en påse finns 50 kulor. 12 är röda, 15 är blå och resten är gula. Hur många procent av kulorna är röda eller blå?' }.rubrik, [
        andel(null, 27, 50, '54/100') ]),
    // 6 [G 4219b]  (dagens 3:10)
    g({ rubrik: 'Ett lag spelade 16 matcher. De vann 7 och spelade oavgjort i 5. Resten förlorade de. Hur många procent av matcherna förlorade laget?' }.rubrik, [
        andel(null, 4, 16, '1/4') ]),
    // 7 [G 4219b, G 4259b]  (dagens 4:3)
    g({ rubrik: 'Noah har 800 kr. Han köper en jacka för 500 kr och en mössa för 228 kr. Hur många procent av pengarna har han kvar?' }.rubrik, [
        andel(null, 72, 800, '9/100') ]),
    // 8 [E exempel 1]  (dagens 3:3)
    g({ rubrik: 'Hur många procent är 45 minuter av en timme?' }.rubrik, [
        andel(null, 45, 60, '3/4') ]),
    // 9 [D 17]  (dagens 3:9)
    g({ rubrik: 'Hur många procent är 12 minuter av en timme?' }.rubrik, [
        andel(null, 12, 60, '1/5') ]),
    // 10 [H 5036, D 14]  (dagens 4:10)
    g({ rubrik: 'Hur många procent är 3 dm av 2 m?' }.rubrik, [
        andel(null, 3, 20, '15/100') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '1B', 'golv'), grupper: [
    // 1 [H K4, H 5044]  (dagens 3:2)
    g({ rubrik: 'I en simgrupp finns 13 pojkar och 39 flickor. Hur många procent av gruppen är pojkar?' }.rubrik, [
        andel(null, 13, 52, '1/4') ]),
    // 2 [H 5044]  (dagens 5:2)
    g({ rubrik: 'I en dansgrupp finns 36 flickor och 9 pojkar. Hur många procent av gruppen är pojkar?' }.rubrik, [
        andel(null, 9, 45, '1/5') ]),
    // 3 [H 5034–5035]  (dagens 4:6)
    g({ rubrik: 'Hur många procent av rutorna är färgade?' }.rubrik, [ { typ: 'svgfigur', svg: AN.delRuta(5, 10, forsta(33), { kvadrat: true }) },
      andel(null, 33, 50, '66/100') ]),
    // 4 [författad, H 5030b]  (dagens 3:5)
    g({ rubrik: 'I en årskurs med 50 elever spelar 16 elever fotboll och 12 elever innebandy. Ingen spelar båda. Hur många procent av eleverna spelar fotboll eller innebandy?' }.rubrik, [
        andel(null, 28, 50, '56/100') ]),
    // 5 [författad, H 5030b]  (dagens 4:8)
    g({ rubrik: 'I en påse finns 25 kulor. 7 är röda, 8 är blå och resten är gula. Hur många procent av kulorna är röda eller blå?' }.rubrik, [
        andel(null, 15, 25, '60/100') ]),
    // 6 [G 4219b]  (dagens 3:10)
    g({ rubrik: 'Ett ishockeylag spelade 48 matcher. Laget vann 22 och spelade oavgjort i 14. Resten förlorade de. Hur många procent av matcherna förlorade laget?' }.rubrik, [
        andel(null, 12, 48, '1/4') ]),
    // 7 [G 4219b, G 4259b]  (dagens 4:3)
    g({ rubrik: 'Ida har 1 100 kr. Hon köper en mobil för 800 kr och ett skal för 245 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [
        andel(null, 55, 1100, '5/100') ]),
    // 8 [E exempel 1]  (dagens 3:3)
    g({ rubrik: 'Hur många procent är 27 minuter av tre kvart?' }.rubrik, [
        andel(null, 27, 45, '3/5') ]),
    // 9 [D 17]  (dagens 3:9)
    g({ rubrik: 'Hur många procent är 46 mm av 5 cm?' }.rubrik, [
        andel(null, 46, 50, '92/100') ]),
    // 10 [H 5036, D 14]  (dagens 4:10)
    g({ rubrik: 'Hur många procent är 4 dm av 5 m?' }.rubrik, [
        andel(null, 4, 50, '8/100') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '2A', 'mellan'), grupper: [
    // 1 [H 5098]  (dagens 3:7)
    g({ rubrik: 'På en konsert var 186 vuxna och 14 barn. Hur många procent av besökarna var barn?' }.rubrik, [
        andel(null, 14, 200, '7/100') ]),
    // 2 [H 5047]  (dagens 3:12)
    g({ rubrik: 'Ett lag vann 9 matcher, spelade oavgjort i 4 och förlorade 2. Hur många procent av matcherna vann laget?' }.rubrik, [
        andel(null, 9, 15, '3/5') ]),
    // 3 [H 5079, H 5182]  (dagens 4:2)
    g({ rubrik: 'I en påse finns 7 röda, 5 gröna och 8 gula godisbitar. Hur många procent av godisbitarna är röda?' }.rubrik, [
        andel(null, 7, 20, '35/100') ]),
    // 4 [G 4136, H 5045]  (dagens 4:7)
    g({ rubrik: 'Tabellen visar hur många syskon eleverna i en grupp har. Hur många procent av eleverna har' }.rubrik, [
      { typ: 'tabell', huvud: 'kolumn', matris: [
        [{ etikett: 'Antal syskon' }.etikett, '0', '1', '2', { etikett: '3 eller fler' }.etikett],
        ['', { etikett: '3 elever' }.etikett, { etikett: '10 elever' }.etikett, { etikett: '6 elever' }.etikett, { etikett: '1 elev' }.etikett] ] },
      andel({ etikett: 'inga syskon?' }.etikett, 3, 20, '15/100'), andel({ etikett: 'ett syskon?' }.etikett, 10, 20, '1/2') ]),
    // 5 [H 5044]  (dagens 4:11)
    g({ rubrik: 'På en skola finns 552 elever och 48 vuxna. Hur många procent av alla på skolan är vuxna?' }.rubrik, [
        andel(null, 48, 600, '8/100') ]),
    // 6 [H 5182]  (dagens 5:6)
    g({ rubrik: 'I en kör sjunger 16 flickor och 9 pojkar. Hur många procent av körens medlemmar är pojkar?' }.rubrik, [
        andel(null, 9, 25, '36/100') ]),
    // 7 [författad, H 5185c]  (dagens 4:12)
    g({ rubrik: 'En hylla har plats för 24 böcker. Där står 12 deckare och 6 fantasyböcker. Resten av platserna är tomma. Hur många procent av platserna är fyllda?' }.rubrik, [
        andel(null, 18, 24, '3/4') ]),
    // 8 [författad, H 5185c]  (dagens 5:4)
    g({ rubrik: 'Ett bibliotek lånade ut 700 böcker en vecka. 35 var serieböcker och 21 var ljudböcker. Hur många procent av böckerna var serieböcker eller ljudböcker?' }.rubrik, [
        andel(null, 56, 700, '8/100') ]),
    // 9 [G 4259b]  (dagens 5:10)
    g({ rubrik: 'Mira har 500 kr. Hon köper en tröja för 300 kr och en mössa för 165 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [
        andel(null, 35, 500, '7/100') ]),
    // 10 [H 5039]  (dagens 4:4)
    g({ rubrik: 'Hur många procent är 30 minuter av 2 timmar?' }.rubrik, [
        andel(null, 30, 120, '1/4') ]),
    // 11 [E 14, D 14]  (dagens 5:3)
    g({ rubrik: 'Hur många procent är 7 dl av 2 liter?' }.rubrik, [
        andel(null, 7, 20, '35/100') ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '2B', 'mellan'), grupper: [
    // 1 [H 5098]  (dagens 3:7)
    g({ rubrik: 'På en match var 712 vuxna och 88 barn. Hur många procent av åskådarna var barn?' }.rubrik, [
        andel(null, 88, 800, '11/100') ]),
    // 2 [H 5047]  (dagens 3:12)
    g({ rubrik: 'En klubb har 33 juniorer, 15 seniorer och 7 veteraner. Hur många procent av medlemmarna är juniorer?' }.rubrik, [
        andel(null, 33, 55, '3/5') ]),
    // 3 [H 5079, H 5182]  (dagens 4:2)
    g({ rubrik: 'I en påse finns 16 röda, 15 gröna och 19 gula kulor. Hur många procent av kulorna är röda?' }.rubrik, [
        andel(null, 16, 50, '32/100') ]),
    // 4 [G 4136, H 5045]  (dagens 4:7)
    g({ rubrik: 'Tabellen visar hur många syskon eleverna i en grupp har. Hur många procent av eleverna har' }.rubrik, [
      { typ: 'tabell', huvud: 'kolumn', matris: [
        [{ etikett: 'Antal syskon' }.etikett, '0', '1', '2', { etikett: '3 eller fler' }.etikett],
        ['', { etikett: '1 elev' }.etikett, { etikett: '22 elever' }.etikett, { etikett: '18 elever' }.etikett, { etikett: '9 elever' }.etikett] ] },
      andel({ etikett: 'inga syskon?' }.etikett, 1, 50, '2/100'), andel({ etikett: 'ett syskon?' }.etikett, 22, 50, '44/100') ]),
    // 5 [H 5044]  (dagens 4:11)
    g({ rubrik: 'På en skola finns 760 elever och 40 vuxna. Hur många procent av alla på skolan är vuxna?' }.rubrik, [
        andel(null, 40, 800, '5/100') ]),
    // 6 [H 5182]  (dagens 5:6)
    g({ rubrik: 'I en orkester spelar 26 flickor och 24 pojkar. Hur många procent av orkesterns medlemmar är pojkar?' }.rubrik, [
        andel(null, 24, 50, '48/100') ]),
    // 7 [författad, H 5185c]  (dagens 4:12)
    g({ rubrik: 'En buss har 56 platser. På bussen sitter 30 vuxna och 12 barn. Resten av platserna är tomma. Hur många procent av platserna är upptagna?' }.rubrik, [
        andel(null, 42, 56, '3/4') ]),
    // 8 [författad, H 5185c]  (dagens 5:4)
    g({ rubrik: 'Ett kafé sålde 400 bullar en dag. 12 var veganska och 8 var glutenfria. Hur många procent av bullarna var veganska eller glutenfria?' }.rubrik, [
        andel(null, 20, 400, '5/100') ]),
    // 9 [G 4259b]  (dagens 5:10)
    g({ rubrik: 'Leo har 700 kr. Han köper ett par skor för 450 kr och en tröja för 208 kr. Hur många procent av pengarna har han kvar?' }.rubrik, [
        andel(null, 42, 700, '6/100') ]),
    // 10 [H 5039]  (dagens 4:4)
    g({ rubrik: 'Hur många procent är 42 minuter av 1 timme och 10 minuter?' }.rubrik, [
        andel(null, 42, 70, '3/5') ]),
    // 11 [E 14, D 14]  (dagens 5:3)
    g({ rubrik: 'Hur många procent är 6 dl av 5 liter?' }.rubrik, [
        andel(null, 6, 50, '12/100') ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '3A', 'tak'), grupper: [
    // 1 [författad, H 5185c]  (dagens 6:1)
    g({ rubrik: 'I klass 7A går 14 elever och i klass 7B går 11 elever. I 7A har 2 elever glasögon och i 7B har 6 elever glasögon. Hur många procent av eleverna i båda klasserna har glasögon?' }.rubrik, [
        andel(null, 8, 25, '32/100') ]),
    // 2 [H 5185c]  (dagens 6:2)
    g({ rubrik: 'Tabellen visar resultatet på ett konditionstest. Hur många procent av alla som gjorde testet blev godkända?' }.rubrik, [
      { typ: 'tabell', huvud: 'rad', matris: [
        [ '', { etikett: 'Godkända' }.etikett, { etikett: 'Inte godkända' }.etikett ],
        [ { etikett: 'Pojkar' }.etikett, '23', '7' ], [ { etikett: 'Flickor' }.etikett, '17', '3' ] ] },
      andel(null, 40, 50, '80/100') ]),
    // 3 [G 4219b]  (dagens 6:3)
    g({ rubrik: 'Ett fotbollslag spelade 20 matcher. Laget vann 8 matcher och spelade oavgjort i 3. Hur många procent av matcherna vann laget eller spelade oavgjort?' }.rubrik, [
        val([{ alt: 'A 11 %' }.alt, { alt: 'B 40 %' }.alt, { alt: 'C 55 %' }.alt], 'C 55 %') ]),
    // 4 [författad, G 4259b]  (dagens 6:4)
    g({ rubrik: 'Noah har 600 kr. Han köper två tröjor för 150 kr styck och ett par skor för 270 kr. Hur många procent av pengarna har han kvar?' }.rubrik, [
        andel(null, 30, 600, '5/100') ]),
    // 5 [H 5181]  (dagens 6:5)
    g({ rubrik: 'I en påse finns 3 röda, 5 gröna och 4 gula kulor. Ella lägger i 6 röda kulor till. Hur många procent av kulorna är röda nu?' }.rubrik, [
        andel(null, 9, 18, '1/2') ]),
    // 6 [D 17, H 5039]  (dagens 6:6)
    g({ rubrik: 'Ella tränar i 1 timme och 15 minuter. Hon springer i 30 minuter av tiden. Hur många procent av träningen springer hon?' }.rubrik, [
        andel(null, 30, 75, '2/5') ]),
    // 7 [författad, H 5084]  (dagens 6:7)
    g({ rubrik: 'I en klass finns 12 flickor och 8 pojkar. 4 av flickorna och 1 av pojkarna spelar fotboll. Hur många procent av klassen spelar inte fotboll?' }.rubrik, [
        andel(null, 15, 20, '3/4') ]),
    // 8 [författad, G 4219b]  (dagens 6:8)
    g({ rubrik: 'En bok har 400 sidor. Omar läser 150 sidor på måndagen och 234 sidor på tisdagen. Hur många procent av boken har han kvar att läsa?' }.rubrik, [
        andel(null, 16, 400, '4/100') ]),
    // 9 [H 5036–5037]  (dagens 5:8)
    g({ rubrik: 'Hur många procent är 63 cm av 7 m?' }.rubrik, [
        andel(null, 63, 700, '9/100') ]),
    // 10 [H 5036–5037, D 14]  (dagens 5:12)
    g({ rubrik: 'Hur många procent är 48 cm av 6 m?' }.rubrik, [
        andel(null, 48, 600, '8/100') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '3B', 'tak'), grupper: [
    // 1 [författad, H 5185c]  (dagens 6:1)
    g({ rubrik: 'I klass 7C går 24 elever och i klass 7D går 26 elever. I 7C spelar 14 elever ett instrument och i 7D spelar 12 elever ett instrument. Hur många procent av eleverna i båda klasserna spelar ett instrument?' }.rubrik, [
        andel(null, 26, 50, '52/100') ]),
    // 2 [H 5185c]  (dagens 6:2)
    g({ rubrik: 'Tabellen visar resultatet på ett simtest. Hur många procent av alla som gjorde testet blev godkända?' }.rubrik, [
      { typ: 'tabell', huvud: 'rad', matris: [
        [ '', { etikett: 'Godkända' }.etikett, { etikett: 'Inte godkända' }.etikett ],
        [ { etikett: 'Pojkar' }.etikett, '18', '7' ], [ { etikett: 'Flickor' }.etikett, '20', '5' ] ] },
      andel(null, 38, 50, '76/100') ]),
    // 3 [G 4219b]  (dagens 6:3)
    g({ rubrik: 'Ett fotbollslag spelade 25 matcher. Laget vann 15 matcher och spelade oavgjort i 7. Hur många procent av matcherna vann laget eller spelade oavgjort?' }.rubrik, [
        val([{ alt: 'A 22 %' }.alt, { alt: 'B 60 %' }.alt, { alt: 'C 88 %' }.alt], 'C 88 %') ]),
    // 4 [författad, G 4259b]  (dagens 6:4)
    g({ rubrik: 'Ida har 800 kr. Hon köper tre böcker för 120 kr styck och ett par skor för 352 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [
        andel(null, 88, 800, '11/100') ]),
    // 5 [H 5181]  (dagens 6:5)
    g({ rubrik: 'I en påse finns 2 röda, 5 gröna och 3 gula kulor. Leo lägger i 10 röda kulor till. Hur många procent av kulorna är röda nu?' }.rubrik, [
        andel(null, 12, 20, '60/100') ]),
    // 6 [D 17, H 5039]  (dagens 6:6)
    g({ rubrik: 'Leo tränar i 1 timme och 5 minuter. Han cyklar i 39 minuter av tiden. Hur många procent av träningen cyklar han?' }.rubrik, [
        andel(null, 39, 65, '3/5') ]),
    // 7 [författad, H 5084]  (dagens 6:7)
    g({ rubrik: 'I en årskurs finns 28 flickor och 22 pojkar. 9 av flickorna och 5 av pojkarna spelar handboll. Hur många procent av årskursen spelar inte handboll?' }.rubrik, [
        andel(null, 36, 50, '72/100') ]),
    // 8 [författad, G 4219b]  (dagens 6:8)
    g({ rubrik: 'En bok har 600 sidor. Ida läser 250 sidor på lördagen och 314 sidor på söndagen. Hur många procent av boken har hon kvar att läsa?' }.rubrik, [
        andel(null, 36, 600, '6/100') ]),
    // 9 [H 5036–5037]  (dagens 5:8)
    g({ rubrik: 'Hur många procent är 24 cm av 8 m?' }.rubrik, [
        andel(null, 24, 800, '3/100') ]),
    // 10 [H 5036–5037, D 14]  (dagens 5:12)
    g({ rubrik: 'Hur många procent är 20 cm av 5 m?' }.rubrik, [
        andel(null, 20, 500, '4/100') ])
  ] }); }
  };
}

/* ═════════════ JAMFOR: BLAD 1–3, A OCH B (innehållsfilen, # Moment 5) ═════════════ */
function bladen_jamfor(){
  function medNod(b){ return Y.medNod(LOV.jamfor, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1A', 'golv'), grupper: [
    // 1 [H 5039]  (dagens 7:8)
    g({ rubrik: 'Hur många procent är 15 minuter av en timme?' }.rubrik, [
        val([{ alt: 'A. 15 %' }.alt, { alt: 'B. 25 %' }.alt, { alt: 'C. 40 %' }.alt], 'B. 25 %') ]),
    // 2 [D 13, G 4104]  (ny)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        andel({ etikett: 'A: 8 av 10' }.etikett, 8, 10, '4/5'),
        andel({ etikett: 'B: 35 av 50' }.etikett, 35, 50, '70/100'),
        val([{ alt: 'A' }.alt, { alt: 'B' }.alt, { alt: 'C (lika stora)' }.alt], 'A', { fraga: 'Svar:' }.fraga) ]),
    // 3 [H 5032]  (dagens 7:3)
    g({ rubrik: 'Kim fick 39 av 50 poäng på prov 1 och 18 av 24 poäng på prov 2.' }.rubrik, [
        andel({ etikett: 'Prov 1:' }.etikett, 39, 50, '78/100'),
        andel({ etikett: 'Prov 2:' }.etikett, 18, 24, '3/4'),
        val([{ alt: 'A. Prov 1' }.alt, { alt: 'B. Prov 2' }.alt, { alt: 'C. Lika bra på båda' }.alt], 'A. Prov 1', { fraga: 'På vilket prov lyckades Kim bäst?' }.fraga) ]),
    // 4 [D 13, G 4104]  (dagens 7:4)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        val([{ alt: 'A. 2 av 25' }.alt, { alt: 'B. 7 av 100' }.alt, { alt: 'C. 36 av 400' }.alt], 'C. 36 av 400') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1B', 'golv'), grupper: [
    // 1 [H 5039]  (dagens 7:8)
    g({ rubrik: 'Hur många procent är 3 månader av ett år?' }.rubrik, [
        val([{ alt: 'A. 25 %' }.alt, { alt: 'B. 3 %' }.alt, { alt: 'C. 30 %' }.alt], 'A. 25 %') ]),
    // 2 [D 13, G 4104]  (ny)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        andel({ etikett: 'A: 4 av 10' }.etikett, 4, 10, '2/5'),
        andel({ etikett: 'B: 45 av 50' }.etikett, 45, 50, '90/100'),
        val([{ alt: 'A' }.alt, { alt: 'B' }.alt, { alt: 'C (lika stora)' }.alt], 'B', { fraga: 'Svar:' }.fraga) ]),
    // 3 [H 5032]  (dagens 7:3)
    g({ rubrik: 'Kim fick 33 av 50 poäng på prov 1 och 52 av 65 poäng på prov 2.' }.rubrik, [
        andel({ etikett: 'Prov 1:' }.etikett, 33, 50, '66/100'),
        andel({ etikett: 'Prov 2:' }.etikett, 52, 65, '4/5'),
        val([{ alt: 'A. Prov 1' }.alt, { alt: 'B. Prov 2' }.alt, { alt: 'C. Lika bra på båda' }.alt], 'B. Prov 2', { fraga: 'På vilket prov lyckades Kim bäst?' }.fraga) ]),
    // 4 [D 13, G 4104]  (dagens 7:4)
    g({ rubrik: 'Vilken andel är störst?' }.rubrik, [
        val([{ alt: 'A. 1 av 20' }.alt, { alt: 'B. 6 av 100' }.alt, { alt: 'C. 28 av 700' }.alt], 'B. 6 av 100') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2A', 'mellan'), grupper: [
    // 1 [H 5042–5043]  (dagens 6:9)
    g({ rubrik: 'I ett klassrum sitter 20 elever. 5 elever i klassen är sjuka och hemma. Hur många procent av klassen är sjuka?' }.rubrik, [
        andel(null, 5, 25, '1/5') ]),
    // 2 [H 5031, D 11]  (ny)
    g({ rubrik: 'I klass 7C har 12 av 24 elever ett husdjur. I klass 7D har 30 av 60 elever ett husdjur.' }.rubrik, [
        andel({ etikett: '7C:' }.etikett, 12, 24, '1/2'),
        andel({ etikett: '7D:' }.etikett, 30, 60, '1/2'),
        val([{ alt: 'A. 7C' }.alt, { alt: 'B. 7D' }.alt, { alt: 'C. Andelen är lika stor' }.alt], 'C. Andelen är lika stor', { fraga: 'I vilken klass är andelen som har ett husdjur störst?' }.fraga) ]),
    // 3 [G 4140, G 4269]  (ny)
    g({ rubrik: 'Lag A vann 48 av 64 matcher. Lag B vann 16 av 20 matcher.' }.rubrik, [
        andel({ etikett: 'Lag A:' }.etikett, 48, 64, '3/4'),
        andel({ etikett: 'Lag B:' }.etikett, 16, 20, '4/5'),
        val([{ alt: 'A. Lag A' }.alt, { alt: 'B. Lag B' }.alt, { alt: 'C. Lika stor andel' }.alt], 'B. Lag B', { fraga: 'Vilket lag vann störst andel av matcherna?' }.fraga) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2B', 'mellan'), grupper: [
    // 1 [H 5042–5043]  (dagens 6:9)
    g({ rubrik: 'I en aula sitter 38 elever ur årskursen. 12 elever i årskursen är på studiebesök. Hur många procent av årskursen är på studiebesök?' }.rubrik, [
        andel(null, 12, 50, '24/100') ]),
    // 2 [H 5031, D 11]  (ny)
    g({ rubrik: 'I klass 7E har 18 av 72 elever en egen dator. I klass 7F har 2 av 10 elever en egen dator.' }.rubrik, [
        andel({ etikett: '7E:' }.etikett, 18, 72, '1/4'),
        andel({ etikett: '7F:' }.etikett, 2, 10, '1/5'),
        val([{ alt: 'A. 7E' }.alt, { alt: 'B. 7F' }.alt, { alt: 'C. Andelen är lika stor' }.alt], 'A. 7E', { fraga: 'I vilken klass är andelen som har en egen dator störst?' }.fraga) ]),
    // 3 [G 4140, G 4269]  (ny)
    g({ rubrik: 'Lag A vann 20 av 40 matcher. Lag B vann 54 av 72 matcher.' }.rubrik, [
        andel({ etikett: 'Lag A:' }.etikett, 20, 40, '1/2'),
        andel({ etikett: 'Lag B:' }.etikett, 54, 72, '3/4'),
        val([{ alt: 'A. Lag A' }.alt, { alt: 'B. Lag B' }.alt, { alt: 'C. Lika stor andel' }.alt], 'B. Lag B', { fraga: 'Vilket lag vann störst andel av matcherna?' }.fraga) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3A', 'tak'), grupper: [
    // 1 [H 5041, E 16]  (dagens 7:5)
    g({ rubrik: 'Ida räknade så här: "Av 20 elever är 5 flickor. Andelen flickor = 5/15 = 1/3 ≈ 33 %."' }.rubrik, [
        val([{ alt: 'A. Hon har räknat med pojkarna som det hela.' }.alt, { alt: 'B. Hon har förkortat fel.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Hon har räknat med pojkarna som det hela.', { fraga: 'Vad är fel?' }.fraga),
        val([{ alt: 'A. 33 %' }.alt, { alt: 'B. 25 %' }.alt, { alt: 'C. 5 %' }.alt], 'B. 25 %', { fraga: 'Hur många procent av eleverna är flickor?' }.fraga) ]),
    // 2 [H 5041, H 5042–5043]  (dagens 7:6)
    g({ rubrik: 'Omar räknade så här: "I en påse finns 8 röda och 12 gula kulor. Andelen röda = 8/12 = 2/3 ≈ 67 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Han har förkortat fel.' }.alt, { alt: 'C. Han har delat med de gula kulorna i stället för med alla kulor.' }.alt], 'C. Han har delat med de gula kulorna i stället för med alla kulor.') ]),
    // 3 [E 16]  (dagens 7:7)
    g({ rubrik: 'Sara räknade så här: "Andelen = 7/25 = 7/100 = 7 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Hon har förkortat i stället för att förlänga.' }.alt, { alt: 'B. Hon har förlängt nämnaren men inte täljaren.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'B. Hon har förlängt nämnaren men inte täljaren.') ]),
    // 4 [G 4269, H 5032]  (ny)
    g({ rubrik: 'Lag A vann 32 av 64 matcher. Lag B vann 36 av 72 matcher. Kim säger att lag B var bäst, eftersom de vann fler matcher. Vad är fel?' }.rubrik, [
        andel({ etikett: 'Lag A:' }.etikett, 32, 64, '1/2'),
        andel({ etikett: 'Lag B:' }.etikett, 36, 72, '1/2'),
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Man ska jämföra andelarna, och de är lika stora.' }.alt, { alt: 'C. Lag A var bäst.' }.alt], 'B. Man ska jämföra andelarna, och de är lika stora.') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3B', 'tak'), grupper: [
    // 1 [H 5041, E 16]  (dagens 7:5)
    g({ rubrik: 'Elsa räknade så här: "Av 40 elever är 8 pojkar. Andelen pojkar = 8/32 = 1/4 = 0,25 = 25 %."' }.rubrik, [
        val([{ alt: 'A. Hon har räknat med flickorna som det hela.' }.alt, { alt: 'B. Hon har förkortat fel.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Hon har räknat med flickorna som det hela.', { fraga: 'Vad är fel?' }.fraga),
        val([{ alt: 'A. 20 %' }.alt, { alt: 'B. 25 %' }.alt, { alt: 'C. 8 %' }.alt], 'A. 20 %', { fraga: 'Hur många procent av eleverna är pojkar?' }.fraga) ]),
    // 2 [H 5041, H 5042–5043]  (dagens 7:6)
    g({ rubrik: 'Leo räknade så här: "I en låda finns 18 blå och 32 vita pennor. Andelen blå = 18/32 ≈ 56 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har delat med de vita pennorna i stället för med alla pennor.' }.alt, { alt: 'B. Han har förkortat fel.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Han har delat med de vita pennorna i stället för med alla pennor.') ]),
    // 3 [E 16]  (dagens 7:7)
    g({ rubrik: 'Sara räknade så här: "Andelen = 42/700 = 42/100 = 42 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Hon har förkortat nämnaren men inte täljaren.' }.alt, { alt: 'B. Hon har förlängt i stället för att förkorta.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Hon har förkortat nämnaren men inte täljaren.') ]),
    // 4 [G 4269, H 5032]  (ny)
    g({ rubrik: 'Ida fick 30 av 50 poäng på prov 1 och 20 av 25 poäng på prov 2. Hon säger att prov 1 gick bäst, eftersom hon fick fler poäng. Vad är fel?' }.rubrik, [
        andel({ etikett: 'Prov 1:' }.etikett, 30, 50, '60/100'),
        andel({ etikett: 'Prov 2:' }.etikett, 20, 25, '80/100'),
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Prov 2 gick bäst, för andelen är större.' }.alt, { alt: 'C. Proven gick lika bra.' }.alt], 'B. Prov 2 gick bäst, för andelen är större.') ])
  ] }); }
  };
}

/* ═════════════ ANDELEN MED MINIRÄKNARE: dagens miniräknarblad 1–3, A och B, oförändrade, och testet (# Moment 6) ═════════════
   Svarsraden "Andelen = ▢ ≈ ▢ = ▢ %" och hjälpfunktionerna ur blad-k4-d1-andelen-mr.js (TYPER). */
var MR = (function(){
  var andel = MRT.TYPER.andel, val = MRT.TYPER.val, g = MRT.TYPER.g, HEL = MRT.TYPER.HEL, DEC = MRT.TYPER.DEC;
  function medNod(b){ return Y.medNod(LOV.miniraknare, b); }
  var T = {
    intro:  { intro: 'Hur många procent är … Använd miniräknaren.' }.intro,
    hela:   { rubrik: 'Svara i hela procent' }.rubrik,
    endec:  { rubrik: 'Svara i procent med en decimal' }.rubrik,
    bland:  { rubrik: 'Blandat' }.rubrik,
    hp:     { fraga: 'Svara i hela procent.' }.fraga,
    dp:     { fraga: 'Svara i procent med en decimal.' }.fraga,
    fel:    { fraga: 'Vad är fel?' }.fraga,
    rakna:  { fraga: 'Räkna rätt.' }.fraga,
    summa:  { fraga: 'Lägg ihop dina tre svar. Vilket påstående stämmer?' }.fraga,
    var1:   { fraga: 'Hur många procent av rösterna fick var och en? Svara i hela procent.' }.fraga,
    sf:     { fraga: 'Sant eller falskt? Avrundat till hela procent är andelarna lika stora.' }.fraga,
    prov1:  { etikett: 'Prov 1:' }.etikett, prov2: { etikett: 'Prov 2:' }.etikett,
    k8a:    { etikett: '8A:' }.etikett, k8b: { etikett: '8B:' }.etikett,
    satt:   { etikett: 'Sätt' }.etikett, antal: { etikett: 'Antal elever' }.etikett,
    buss:   { etikett: 'Buss' }.etikett, cykel: { etikett: 'Cykel' }.etikett, gar: { etikett: 'Går' }.etikett, bil: { etikett: 'Bil' }.etikett
  };
  var ALT = {
    felet: [ { alt: 'A. Nämnaren är en del i stället för det hela.' }.alt, { alt: 'B. Kvoten är avrundad till för få decimaler.' }.alt,
             { alt: 'C. Kvoten är avrundad nedåt i stället för uppåt.' }.alt, { alt: 'D. Enheten är omgjord fel.' }.alt ],
    summa: [ { alt: 'A. Summan blir exakt 100 %, eftersom alla röster är med.' }.alt,
             { alt: 'B. Summan blir inte exakt 100 %, eftersom procenten är avrundade.' }.alt,
             { alt: 'C. Summan blir inte 100 %, eftersom någon har räknat fel.' }.alt ],
    prov:  [ { alt: 'A. Prov 1' }.alt, { alt: 'B. Prov 2' }.alt, { alt: 'C. Lika bra på båda' }.alt ],
    klass: [ { alt: 'A. 8A' }.alt, { alt: 'B. 8B' }.alt, { alt: 'C. Andelen är lika stor' }.alt ],
    sf:    [ { alt: 'Sant' }.alt, { alt: 'Falskt' }.alt ]
  };
  // "x av y? Svara i hela procent." (Blad 1, Blandat): frågan på bokstavens rad och kedjan hel under (K-D, som blad 1.2)
  function bl(fraga, hel){ return fraga + ' ' + (hel ? T.hp : T.dp); }
  // Tabellen i Blad 3 nr 2: "Sätt | Antal elever", en rad per sätt.
  function tabell(buss, cykel, gar, bil){
    return { typ: 'tabell', huvud: 'rad', matris: [ [T.satt, T.antal], [T.buss, String(buss)], [T.cykel, String(cykel)], [T.gar, String(gar)], [T.bil, String(bil)] ] };
  }
  // Hitta felet (Blad 3 nr 8–11): a) vad är fel (A–D), b) räkna rätt.
  function hittaFelet(rubrik, rakning, ratt, del, hela){
    return g(rubrik, [ val(ALT.felet, ALT.felet['ABCD'.indexOf(ratt)], T.fel), andel(null, del, hela, HEL, { fraga: T.rakna }) ], [rakning]);
  }
  return {
    blad: {
      /* ── BLAD 1A (dagens miniräknarblad 1A, oförändrat) ── */
      '1A': function(){ return medNod({ titel: NAMN.miniraknare, intro: T.intro, dokument: dok('miniraknare', '1A', 'golv'), grupper: [
        // [7:H 5049–5056, J 855, J exempel s. 172]
        g(T.hela, [ andel({ etikett: '7 av 23?' }.etikett, 7, 23, HEL), andel({ etikett: '15 av 41?' }.etikett, 15, 41, HEL),
                    andel({ etikett: '29 av 67?' }.etikett, 29, 67, HEL), andel({ etikett: '11 av 57?' }.etikett, 11, 57, HEL),
                    andel({ etikett: '52 av 73?' }.etikett, 52, 73, HEL), andel({ etikett: '38 av 91?' }.etikett, 38, 91, HEL) ]),
        // [J 852–853, J exempel s. 171]
        g(T.endec, [ andel({ etikett: '9 av 31?' }.etikett, 9, 31, DEC), andel({ etikett: '23 av 47?' }.etikett, 23, 47, DEC),
                     andel({ etikett: '17 av 53?' }.etikett, 17, 53, DEC), andel({ etikett: '44 av 59?' }.etikett, 44, 59, DEC),
                     andel({ etikett: '61 av 83?' }.etikett, 61, 83, DEC), andel({ etikett: '26 av 97?' }.etikett, 26, 97, DEC) ]),
        // [J 857, 7:G 4145, L blå 14–16]
        g(T.bland, [ andel(null, 34, 79, HEL, { fraga: bl({ fraga: '34 av 79?' }.fraga, HEL) }), andel(null, 58, 137, DEC, { fraga: bl({ fraga: '58 av 137?' }.fraga, DEC) }),
                     andel(null, 125, 189, HEL, { fraga: bl({ fraga: '125 av 189?' }.fraga, HEL) }), andel(null, 47, 213, DEC, { fraga: bl({ fraga: '47 av 213?' }.fraga, DEC) }),
                     andel(null, 93, 241, HEL, { fraga: bl({ fraga: '93 av 241?' }.fraga, HEL) }), andel(null, 16, 71, DEC, { fraga: bl({ fraga: '16 av 71?' }.fraga, DEC) }),
                     andel(null, 210, 347, HEL, { fraga: bl({ fraga: '210 av 347?' }.fraga, HEL) }), andel(null, 77, 163, DEC, { fraga: bl({ fraga: '77 av 163?' }.fraga, DEC) }) ])
      ] }); },
      /* ── BLAD 2A (dagens miniräknarblad 2A, oförändrat) ── */
      '2A': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '2A', 'mellan'), grupper: [
        // [7:G 4136, 7:C röd 31]
        g({ rubrik: 'På en skola går 287 elever. 112 av dem äter frukost i skolan varje dag. Hur många procent av eleverna äter frukost i skolan? Svara i hela procent.' }.rubrik, [ andel(null, 112, 287, HEL) ]),
        // [H avs. 4 uppg. 11]
        g({ rubrik: 'Ett dygn har 24 timmar. Ella är i skolan 7 timmar. Hur många procent av dygnet är hon i skolan? Svara i procent med en decimal.' }.rubrik, [ andel(null, 7, 24, DEC) ]),
        // [I 2054, 7:E 14] — 1,5 liter = 15 dl
        g({ rubrik: 'En flaska rymmer 1,5 liter. Leo har druckit 4 dl. Hur många procent av flaskan har han druckit? Svara i hela procent.' }.rubrik, [ andel(null, 4, 15, HEL) ]),
        // [7:D 15]
        g({ rubrik: 'En kommun har 36 450 invånare. 8 917 av dem är under 18 år. Hur många procent av invånarna är under 18 år? Svara i procent med en decimal.' }.rubrik, [ andel(null, 8917, 36450, DEC) ]),
        // [7:G 4140]
        g({ rubrik: 'En fotbollsspelare sköt 34 skott på mål under säsongen. 13 av skotten blev mål. Hur många procent av skotten blev mål? Svara i hela procent.' }.rubrik, [ andel(null, 13, 34, HEL) ]),
        // [J 880, K 4214] — 3 km = 3 000 m
        g({ rubrik: 'En promenad är 3 km lång. 850 m av promenaden går genom skog. Hur många procent av promenaden går genom skog? Svara i procent med en decimal.' }.rubrik, [ andel(null, 850, 3000, DEC) ]),
        // [H avs. 4 uppg. 12] — 1 h 52 min = 112 min
        g({ rubrik: 'En film är 1 timme och 52 minuter lång. Förtexterna är 9 minuter. Hur många procent av filmen är förtexter? Svara i hela procent.' }.rubrik, [ andel(null, 9, 112, HEL) ]),
        // [7:D 9–10]
        g({ rubrik: 'En konsert hade 12 480 besökare. 3 155 av dem köpte biljett vid entrén. Hur många procent av besökarna köpte biljett vid entrén? Svara i hela procent.' }.rubrik, [ andel(null, 3155, 12480, HEL) ]),
        // [7:F exempel s. 164]
        g({ rubrik: 'En klass samlade in 1 340 kr till klassresan. 285 kr kom från en loppis. Hur många procent av pengarna kom från loppisen? Svara i procent med en decimal.' }.rubrik, [ andel(null, 285, 1340, DEC) ]),
        // [J 880, K 4226] — 4,5 m = 450 cm
        g({ rubrik: 'Ett rep är 4,5 m långt. Sam klipper av 70 cm. Hur många procent av repet klipper han av? Svara i procent med en decimal.' }.rubrik, [ andel(null, 70, 450, DEC) ])
      ] }); },
      /* ── BLAD 3A (dagens miniräknarblad 3A, oförändrat) ── */
      '3A': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '3A', 'tak'), grupper: [
        // [J 845, L blå 25–26] — det hela = 14 + 22 + 9 = 45
        g({ rubrik: 'I en påse finns 14 röda, 22 gula och 9 gröna kulor. Hur många procent av kulorna är gula? Svara i hela procent.' }.rubrik, [ andel(null, 22, 45, HEL) ]),
        // [I 2050b, L röd exempel] — det hela = 47 + 38 + 29 + 12 = 126
        g({ rubrik: 'Tabellen visar hur eleverna i årskurs 8 tar sig till skolan.' }.rubrik, [ tabell(47, 38, 29, 12),
          andel(null, 38, 126, DEC, { fraga: { fraga: 'Hur många procent av eleverna cyklar? Svara i procent med en decimal.' }.fraga }) ]),
        // [J 843c] — resten = 630 − 283 − 154 = 193
        g({ rubrik: 'Ett skogsområde är 630 hektar. 283 hektar är granskog och 154 hektar är tallskog. Resten är lövskog. Hur många procent av området är lövskog? Svara i hela procent.' }.rubrik, [ andel(null, 193, 630, HEL) ]),
        // [I 2190, J 863] — flickor 15 + 7 = 22, alla 38 + 7 + 3 = 48
        g({ rubrik: 'I en klubb finns 38 medlemmar. 15 av dem är flickor. Sedan börjar 7 nya flickor och 3 nya pojkar i klubben. Hur många procent av medlemmarna är flickor nu? Svara i procent med en decimal.' }.rubrik, [ andel(null, 22, 48, DEC) ]),
        // [J 849–851, L röd 1–2] — det hela = 179; summan blir 99 %
        g({ rubrik: 'I valet till elevrådet fick Alva 92 röster, Omar 49 röster och Leo 38 röster.' }.rubrik, [
          andel({ etikett: 'Alva:' }.etikett, 92, 179, HEL, { fraga: T.var1 }), andel({ etikett: 'Omar:' }.etikett, 49, 179, HEL, { forts: true }),
          andel({ etikett: 'Leo:' }.etikett, 38, 179, HEL, { forts: true }), val(ALT.summa, ALT.summa[1], T.summa) ]),
        // [7:G 4269, 7:H 5032]
        g({ rubrik: 'Alva fick 41 av 58 poäng på det första provet och 53 av 77 poäng på det andra provet. Svara i hela procent.' }.rubrik, [
          andel(T.prov1, 41, 58, HEL), andel(T.prov2, 53, 77, HEL, { forts: true }),
          val(ALT.prov, ALT.prov[0], { fraga: 'På vilket prov lyckades Alva bäst?' }.fraga, true) ]),
        // [L 31–34, 7:H 5031] — 48,1 % och 47,6 %, båda 48 % i hela procent
        g({ rubrik: 'I klass 8A cyklar 38 av 79 elever till skolan. I klass 8B cyklar 40 av 84 elever. Svara i procent med en decimal.' }.rubrik, [
          andel(T.k8a, 38, 79, DEC, { forts: true }), andel(T.k8b, 40, 84, DEC, { forts: true }),
          val(ALT.klass, ALT.klass[0], { fraga: 'I vilken klass är andelen som cyklar störst?' }.fraga), val(ALT.sf, ALT.sf[0], T.sf) ]),
        // [författad]
        hittaFelet({ rubrik: 'Hur många procent är 31 av 86? Svara i hela procent.' }.rubrik, { text: 'Noah räknar så här: 31/86 = 0,3604… ≈ 0,4 = 40 %' }.text, 'B', 31, 86),
        // [7:E 16, H avs. 4 uppg. 11–12] — 1,5 h = 90 min
        hittaFelet({ rubrik: 'Hur många procent är 35 minuter av 1,5 timmar? Svara i hela procent.' }.rubrik, { text: 'Leo räknar så här: 35/150 = 0,2333… ≈ 0,23 = 23 %' }.text, 'D', 35, 90),
        // [7:H 5041, 7:E 16] — det hela = 17 + 29 = 46
        hittaFelet({ rubrik: 'I en påse finns 17 röda och 29 blå kulor. Maja räknar ut hur många procent av kulorna som är röda. Svara i hela procent.' }.rubrik, { text: 'Maja räknar så här: 17/29 = 0,5862… ≈ 0,59 = 59 %' }.text, 'A', 17, 46),
        // [författad]
        hittaFelet({ rubrik: 'Hur många procent är 37 av 106? Svara i hela procent.' }.rubrik, { text: 'Sara räknar så här: 37/106 = 0,3490… ≈ 0,34 = 34 %' }.text, 'C', 37, 106),
        // [spiral blad 1, J 857]
        g({ rubrik: 'Hur många procent är 67 av 152? Svara i procent med en decimal.' }.rubrik, [ andel(null, 67, 152, DEC) ])
      ] }); },
      /* ── BLAD 1B (dagens miniräknarblad 1B, oförändrat) ── */
      '1B': function(){ return medNod({ titel: NAMN.miniraknare, intro: T.intro, dokument: dok('miniraknare', '1B', 'golv'), grupper: [
        // [7:H 5049–5056, J 855, J exempel s. 172]
        g(T.hela, [ andel({ etikett: '8 av 27?' }.etikett, 8, 27, HEL), andel({ etikett: '13 av 37?' }.etikett, 13, 37, HEL),
                    andel({ etikett: '31 av 69?' }.etikett, 31, 69, HEL), andel({ etikett: '12 av 61?' }.etikett, 12, 61, HEL),
                    andel({ etikett: '49 av 71?' }.etikett, 49, 71, HEL), andel({ etikett: '41 av 89?' }.etikett, 41, 89, HEL) ]),
        // [J 852–853, J exempel s. 171]
        g(T.endec, [ andel({ etikett: '57 av 77?' }.etikett, 57, 77, DEC), andel({ etikett: '27 av 43?' }.etikett, 27, 43, DEC),
                     andel({ etikett: '14 av 51?' }.etikett, 14, 51, DEC), andel({ etikett: '39 av 58?' }.etikett, 39, 58, DEC),
                     andel({ etikett: '64 av 87?' }.etikett, 64, 87, DEC), andel({ etikett: '25 av 93?' }.etikett, 25, 93, DEC) ]),
        // [J 857, 7:G 4145, L blå 14–16]
        g(T.bland, [ andel(null, 36, 83, HEL, { fraga: bl({ fraga: '36 av 83?' }.fraga, HEL) }), andel(null, 63, 142, DEC, { fraga: bl({ fraga: '63 av 142?' }.fraga, DEC) }),
                     andel(null, 131, 196, HEL, { fraga: bl({ fraga: '131 av 196?' }.fraga, HEL) }), andel(null, 52, 229, DEC, { fraga: bl({ fraga: '52 av 229?' }.fraga, DEC) }),
                     andel(null, 88, 251, HEL, { fraga: bl({ fraga: '88 av 251?' }.fraga, HEL) }), andel(null, 19, 67, DEC, { fraga: bl({ fraga: '19 av 67?' }.fraga, DEC) }),
                     andel(null, 205, 331, HEL, { fraga: bl({ fraga: '205 av 331?' }.fraga, HEL) }), andel(null, 81, 173, DEC, { fraga: bl({ fraga: '81 av 173?' }.fraga, DEC) }) ])
      ] }); },
      /* ── BLAD 2B (dagens miniräknarblad 2B, oförändrat) ── */
      '2B': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '2B', 'mellan'), grupper: [
        // [7:G 4136, 7:C röd 31]
        g({ rubrik: 'På en skola går 311 elever. 135 av dem spelar ett instrument. Hur många procent av eleverna spelar ett instrument? Svara i hela procent.' }.rubrik, [ andel(null, 135, 311, HEL) ]),
        // [H avs. 4 uppg. 11]
        g({ rubrik: 'Ett dygn har 24 timmar. Noah vandrar 13 timmar under ett dygn. Hur många procent av dygnet vandrar han? Svara i procent med en decimal.' }.rubrik, [ andel(null, 13, 24, DEC) ]),
        // [I 2054, 7:E 14] — 1,4 liter = 14 dl
        g({ rubrik: 'En termos rymmer 1,4 liter. Maja häller upp 5 dl. Hur många procent av termosen häller hon upp? Svara i hela procent.' }.rubrik, [ andel(null, 5, 14, HEL) ]),
        // [7:D 15]
        g({ rubrik: 'En kommun har 41 830 invånare. 9 476 av dem är över 65 år. Hur många procent av invånarna är över 65 år? Svara i procent med en decimal.' }.rubrik, [ andel(null, 9476, 41830, DEC) ]),
        // [7:G 4140]
        g({ rubrik: 'En basketspelare kastade 47 straffkast under säsongen. 17 av kasten gick i korgen. Hur många procent av kasten gick i korgen? Svara i hela procent.' }.rubrik, [ andel(null, 17, 47, HEL) ]),
        // [J 880, K 4214] — 3,5 km = 3 500 m
        g({ rubrik: 'En cykeltur är 3,5 km lång. 1 150 m av turen går längs ån. Hur många procent av turen går längs ån? Svara i procent med en decimal.' }.rubrik, [ andel(null, 1150, 3500, DEC) ]),
        // [H avs. 4 uppg. 12] — 1 h 47 min = 107 min
        g({ rubrik: 'En film är 1 timme och 47 minuter lång. Förtexterna är 6 minuter. Hur många procent av filmen är förtexter? Svara i hela procent.' }.rubrik, [ andel(null, 6, 107, HEL) ]),
        // [7:D 9–10]
        g({ rubrik: 'En fotbollsmatch hade 9 740 åskådare. 2 386 av dem satt på ståplatsläktaren. Hur många procent av åskådarna satt på ståplatsläktaren? Svara i hela procent.' }.rubrik, [ andel(null, 2386, 9740, HEL) ]),
        // [7:F exempel s. 164]
        g({ rubrik: 'En klass samlade in 1 560 kr till klassresan. 347 kr kom från en kakförsäljning. Hur många procent av pengarna kom från kakförsäljningen? Svara i procent med en decimal.' }.rubrik, [ andel(null, 347, 1560, DEC) ]),
        // [J 880, K 4226] — 6,5 m = 650 cm
        g({ rubrik: 'Ett rep är 6,5 m långt. Ali klipper av 85 cm. Hur många procent av repet klipper han av? Svara i procent med en decimal.' }.rubrik, [ andel(null, 85, 650, DEC) ])
      ] }); },
      /* ── BLAD 3B (dagens miniräknarblad 3B, oförändrat) ── */
      '3B': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '3B', 'tak'), grupper: [
        // [J 845, L blå 25–26] — det hela = 17 + 12 + 26 = 55
        g({ rubrik: 'I en skål finns 17 äpplen, 12 päron och 26 plommon. Hur många procent av frukterna är päron? Svara i hela procent.' }.rubrik, [ andel(null, 12, 55, HEL) ]),
        // [I 2050b, L röd exempel] — det hela = 52 + 33 + 41 + 9 = 135
        g({ rubrik: 'Tabellen visar hur eleverna i årskurs 8 tar sig till skolan.' }.rubrik, [ tabell(52, 33, 41, 9),
          andel(null, 41, 135, DEC, { fraga: { fraga: 'Hur många procent av eleverna går? Svara i procent med en decimal.' }.fraga }) ]),
        // [J 843c] — resten = 520 − 197 − 168 = 155
        g({ rubrik: 'Ett odlingsområde är 520 hektar. 197 hektar är vete och 168 hektar är korn. Resten är havre. Hur många procent av området är havre? Svara i hela procent.' }.rubrik, [ andel(null, 155, 520, HEL) ]),
        // [I 2190, J 863] — män 17 − 4 = 13, alla 43 − 4 + 6 = 45
        g({ rubrik: 'I en kör sjunger 43 personer. 17 av dem är män. Sedan slutar 4 män, och 6 nya kvinnor börjar i kören. Hur många procent av sångarna är män nu? Svara i procent med en decimal.' }.rubrik, [ andel(null, 13, 45, DEC) ]),
        // [J 849–851, L röd 1–2] — det hela = 223; summan blir 101 %
        g({ rubrik: 'I valet till elevrådet fick Ella 115 röster, Ali 66 röster och Vera 42 röster.' }.rubrik, [
          andel({ etikett: 'Ella:' }.etikett, 115, 223, HEL, { fraga: T.var1 }), andel({ etikett: 'Ali:' }.etikett, 66, 223, HEL, { forts: true }),
          andel({ etikett: 'Vera:' }.etikett, 42, 223, HEL, { forts: true }), val(ALT.summa, ALT.summa[1], T.summa) ]),
        // [7:G 4269, 7:H 5032]
        g({ rubrik: 'Omar fick 37 av 52 poäng på det första provet och 45 av 67 poäng på det andra provet. Svara i hela procent.' }.rubrik, [
          andel(T.prov1, 37, 52, HEL), andel(T.prov2, 45, 67, HEL, { forts: true }),
          val(ALT.prov, ALT.prov[0], { fraga: 'På vilket prov lyckades Omar bäst?' }.fraga, true) ]),
        // [L 31–34, 7:H 5031] — 39,7 % och 40,3 %, båda 40 % i hela procent
        g({ rubrik: 'I klass 8A spelar 23 av 58 elever ett instrument. I klass 8B spelar 27 av 67 elever ett instrument. Svara i procent med en decimal.' }.rubrik, [
          andel(T.k8a, 23, 58, DEC, { forts: true }), andel(T.k8b, 27, 67, DEC, { forts: true }),
          val(ALT.klass, ALT.klass[1], { fraga: 'I vilken klass är andelen som spelar ett instrument störst?' }.fraga), val(ALT.sf, ALT.sf[0], T.sf) ]),
        // [författad]
        hittaFelet({ rubrik: 'Hur många procent är 41 av 118? Svara i hela procent.' }.rubrik, { text: 'Kim räknar så här: 41/118 = 0,3474… ≈ 0,34 = 34 %' }.text, 'C', 41, 118),
        // [7:H 5041, 7:E 16] — det hela = 13 + 18 = 31
        hittaFelet({ rubrik: 'I en klass finns 13 flickor och 18 pojkar. Elias räknar ut hur många procent av eleverna som är flickor. Svara i hela procent.' }.rubrik, { text: 'Elias räknar så här: 13/18 = 0,7222… ≈ 0,72 = 72 %' }.text, 'A', 13, 31),
        // [7:E 16, H avs. 4 uppg. 11–12] — 1,4 h = 84 min
        hittaFelet({ rubrik: 'Hur många procent är 45 minuter av 1,4 timmar? Svara i hela procent.' }.rubrik, { text: 'Vera räknar så här: 45/140 = 0,3214… ≈ 0,32 = 32 %' }.text, 'D', 45, 84),
        // [författad]
        hittaFelet({ rubrik: 'Hur många procent är 47 av 109? Svara i hela procent.' }.rubrik, { text: 'Ida räknar så här: 47/109 = 0,4311… ≈ 0,4 = 40 %' }.text, 'B', 47, 109),
        // [spiral blad 1, J 857]
        g({ rubrik: 'Hur många procent är 59 av 143? Svara i procent med en decimal.' }.rubrik, [ andel(null, 59, 143, DEC) ])
      ] }); }
    },
    test: function(){ return medNod({ titel: NAMN.miniraknare + ', ' + TESTNAMN.test, grupper: [
      // 1 [Blad 1]
      g({ rubrik: 'Hur många procent är 15 av 116? Svara i hela procent. Använd miniräknaren.' }.rubrik, [ andel(null, 15, 116, HEL) ]),
      // 2 [Blad 1]
      g({ rubrik: 'Hur många procent är 5 av 107? Svara i procent med en decimal. Använd miniräknaren.' }.rubrik, [ andel(null, 5, 107, DEC) ]),
      // 3 [Blad 2]
      g({ rubrik: 'En klubb har 31 medlemmar. 26 av dem kom till årsmötet. Hur många procent av medlemmarna kom? Svara i hela procent. Använd miniräknaren.' }.rubrik, [
        andel(null, 26, 31, HEL) ]),
      // 4 [Blad 3]
      g({ rubrik: 'Lag A vann 53 av 91 matcher. Lag B vann 52 av 95 matcher. Svara i hela procent. Använd miniräknaren.' }.rubrik, [
        andel({ etikett: 'Lag A:' }.etikett, 53, 91, HEL), andel({ etikett: 'Lag B:' }.etikett, 52, 95, HEL, { forts: true }),
        val([{ alt: 'A. Lag A' }.alt, { alt: 'B. Lag B' }.alt, { alt: 'C. Lika stor andel' }.alt], 'A. Lag A', { fraga: 'Vilket lag vann störst andel av matcherna?' }.fraga, true) ])
    ] }); }
  };
})();

/* ═════════════ TESTEN: "<Momentet>, Test 1" (moment 1–5 huvudräkning, moment 6 med miniräknare) ═════════════ */
var TEST = {
  'forlanga1': function(){ return Y.medNod(LOV.forlanga, { titel: NAMN.forlanga + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1a)
    g({ rubrik: 'Hur många procent är 41 av 50?' }.rubrik, [
        andel(null, 41, 50, '82/100') ]),
    // 2 [Blad 3]  (dagens T6)
    g({ rubrik: 'Alva gjorde mål på 15 av 20 straffar. Kim gjorde mål på 37 av 50 straffar.' }.rubrik, [
        andel({ etikett: 'Alva:' }.etikett, 15, 20, '3/4'),
        andel({ etikett: 'Kim:' }.etikett, 37, 50, '74/100'),
        val([{ alt: 'A Alva' }.alt, { alt: 'B Kim' }.alt, { alt: 'C De var lika bra' }.alt], 'A Alva', { fraga: 'Vem var bäst?' }.fraga) ]),
    // 3 [Blad 2]  (ny)
    g({ rubrik: 'I ett lag finns 20 spelare. 18 av dem har egna fotbollsskor. Hur många procent av spelarna har egna fotbollsskor?' }.rubrik, [
        andel(null, 18, 20, '90/100') ])
  ] }); },
  'forkorta1': function(){ return Y.medNod(LOV.forkorta, { titel: NAMN.forkorta + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1b)
    g({ rubrik: 'Hur många procent är 12 av 400?' }.rubrik, [
        andel(null, 12, 400, '3/100') ]),
    // 2 [Blad 2]  (dagens T2)
    g({ rubrik: 'På en skola går 700 elever. 49 av dem spelar i skolans orkester. Hur många procent av eleverna spelar i orkestern?' }.rubrik, [
        andel(null, 49, 700, '7/100') ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Ida räknade så här: "Andelen = 44/400 = 44/100 = 44 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon har förlängt i stället för att förkorta.' }.alt, { alt: 'C. Hon har förkortat nämnaren men inte täljaren.' }.alt], 'C. Hon har förkortat nämnaren men inte täljaren.') ])
  ] }); },
  'enklast1': function(){ return Y.medNod(LOV.enklast, { titel: NAMN.enklast + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1c)
    g({ rubrik: 'Hur många procent är 21 av 35?' }.rubrik, [
        andel(null, 21, 35, '3/5') ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: 'I en grupp finns 10 elever. 6 av dem sjunger i en kör. Hur många procent av gruppen sjunger i en kör?' }.rubrik, [
        andel(null, 6, 10, '3/5') ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Ella fick 5 av 10 rätt på ett quiz. Ali fick 3 av 6 rätt.' }.rubrik, [
        andel({ etikett: 'Ella:' }.etikett, 5, 10, '1/2'),
        andel({ etikett: 'Ali:' }.etikett, 3, 6, '1/2'),
        val([{ alt: 'A. Ella' }.alt, { alt: 'B. Ali' }.alt, { alt: 'C. Lika stor andel' }.alt], 'C. Lika stor andel', { fraga: 'Vem fick störst andel rätt?' }.fraga) ])
  ] }); },
  'andelen1': function(){ return Y.medNod(LOV.lastal, { titel: NAMN.lastal + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T3)
    g({ rubrik: 'I en klass finns 17 flickor och 8 pojkar. Hur många procent av eleverna är pojkar?' }.rubrik, [
        andel(null, 8, 25, '32/100') ]),
    // 2 [Blad 1]  (dagens T7)
    g({ rubrik: 'Ett lag spelade 25 matcher. Laget vann 9 matcher och spelade oavgjort i 4. Hur många procent av matcherna vann laget eller spelade oavgjort?' }.rubrik, [
        andel(null, 13, 25, '52/100') ]),
    // 3 [Blad 2]  (dagens T4)
    g({ rubrik: 'Ella har 600 kr. Hon köper skor för 376 kr och en mössa för 200 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [
        andel(null, 24, 600, '4/100') ]),
    // 4 [Blad 2]  (dagens T5)
    g({ rubrik: 'Hur många procent är …' }.rubrik, [
        andel({ etikett: '24 minuter av en timme?' }.etikett, 24, 60, '2/5'),
        andel({ etikett: '9 dm av 5 m?' }.etikett, 9, 50, '18/100') ])
  ] }); },
  'andeljamfor1': function(){ return Y.medNod(LOV.jamfor, { titel: NAMN.jamfor + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (ny)
    g({ rubrik: 'Vilken andel är minst?' }.rubrik, [
        andel({ etikett: 'A: 2 av 20' }.etikett, 2, 20, '10/100'),
        andel({ etikett: 'B: 25 av 50' }.etikett, 25, 50, '50/100'),
        andel({ etikett: 'C: 16 av 64' }.etikett, 16, 64, '1/4'),
        val([{ alt: 'A' }.alt, { alt: 'B' }.alt, { alt: 'C' }.alt], 'A', { fraga: 'Svar:' }.fraga) ]),
    // 2 [Blad 2]  (dagens T8)
    g({ rubrik: 'I en grupp finns 10 pojkar och 15 flickor. Fyra elever räknade ut hur många procent av gruppen som är pojkar. Vem har räknat rätt?' }.rubrik, [
        val([{ alt: 'A Ida: Andelen = 10/15 = 2/3 ≈ 0,67 = 67 %' }.alt, { alt: 'B Omar: Andelen = 10/25 = 10/100 = 10 %' }.alt, { alt: 'C Sara: Andelen = 10/25 = 40/100 = 40 %' }.alt, { alt: 'D Leo: Andelen = 10 %, eftersom det är 10 pojkar.' }.alt], 'C Sara: Andelen = 10/25 = 40/100 = 40 %') ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Omar räknade så här: "10 av 50 är 10 %." Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har skrivit delen som procent.' }.alt, { alt: 'B. Han har förkortat fel.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Han har skrivit delen som procent.') ])
  ] }); },
  'andelmr1': function(){ return MR.test(); }
};

var TESTER = MID.map(function(mid){
  return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] };
});

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv. ── */
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){
    var bl = B[nyckel]();
    bl.grupper.forEach(function(gr, i){
      if(gr.logg !== LOV[mid]) throw new Error('blad-k4-andelen-moment: ' + NAMN[mid] + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har fel löv');
    });
  });
  return {
    MOMENT: { titel: NAMN[mid], varianter: ['A', 'B'], roll: ROLL[mid] || 'karna', nod: LOV[mid],
              nivaPrefix: 'k4d1', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
              blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) },
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    metodLov: METOD_LOV[mid].slice()
  };
}

/* ── SPÄRRENS GAMLA NYCKLAR → de nya momentens Blad 3, generöst, bara tillägg. k4d1/andelen (sju blad): en gammal
   nyckel n (Blad n öppet, bladet före klart) öppnar Blad 3 i varje moment vars innehåll började i de gamla bladen före n:
   "x av y" i blad 1 (Förlänga, Förkorta, Enklaste form), lästalen i blad 3 (Lästal), jämförelserna i blad 6 och 7
   (Jämföra och hitta felet). k4d1/andelen_mr (samma tre blad) blir samma nyckel i Andelen med miniräknare. ── */
var OVERSATT = [ { fran: 2, moment: 'forlanga' }, { fran: 2, moment: 'forkorta' }, { fran: 2, moment: 'enklast' },
                 { fran: 4, moment: 'lastal' }, { fran: 7, moment: 'jamfor' } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    var hogst = 0;
    for(var n = 2; n <= 7; n++) if(ls.getItem('k4d1_naddNiva' + n + '_andelen') === '1') hogst = n;
    OVERSATT.forEach(function(o){
      if(hogst < o.fran) return;
      var ny = 'k4d1_naddNiva3_' + ID[o.moment];
      if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
    });
    for(var k = 2; k <= 3; k++){
      if(ls.getItem('k4d1_naddNiva' + k + '_andelen_mr') !== '1') continue;
      var nyk = 'k4d1_naddNiva' + k + '_' + ID.miniraknare;
      if(ls.getItem(nyk) !== '1') ls.setItem(nyk, '1');
    }
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: ?moment=andelen&blad=<n><v> → momentet och bladet där de flesta av det gamla bladets
   uppgifter står nu (innehållsfilen, "Flyttat"): blad 1 (uppgift 1–3 en var i Förlänga, Förkorta och Enklaste form
   Blad 1, nr 4 delad lika) och blad 2 (delad lika på samma tre) → Förlänga Blad 1, det första momentet; blad 3 (5 av
   12) → Lästal Blad 1; blad 4 (5 av 14) och blad 5 (4 av 14) → Lästal Blad 2; blad 6 (8 av 10) → Lästal Blad 3;
   blad 7 (3 + 3 av 8, Jämföra Blad 1 och Blad 3) → Jämföra och hitta felet Blad 1, det första bladet av de två.
   ?moment=andelen_mr&blad=<n><v> → Andelen med miniräknare, samma blad (bladen är oförändrade). ── */
var GAMLA = { 1: { moment: ID.forlanga, blad: 1 }, 2: { moment: ID.forlanga, blad: 1 }, 3: { moment: ID.lastal, blad: 1 },
              4: { moment: ID.lastal, blad: 2 }, 5: { moment: ID.lastal, blad: 2 }, 6: { moment: ID.lastal, blad: 3 },
              7: { moment: ID.jamfor, blad: 1 } };
var GAMLA_MR = { 1: { moment: ID.miniraknare, blad: 1 }, 2: { moment: ID.miniraknare, blad: 2 }, 3: { moment: ID.miniraknare, blad: 3 } };
function gammalAdress(blad, mr){
  var tab = mr ? GAMLA_MR : GAMLA;
  var m = /^(\d)([AB])?$/i.exec(String(blad || '')) || [];
  var g0 = tab[m[1]] || tab[1];
  return { moment: g0.moment, blad: g0.blad + (m[2] || 'A').toUpperCase() };
}

W.BLAD_K4_AN_FORLANGA    = moment('forlanga', bladen_forlanga());
W.BLAD_K4_AN_FORKORTA    = moment('forkorta', bladen_forkorta());
W.BLAD_K4_AN_ENKLAST     = moment('enklast', bladen_enklast());
W.BLAD_K4_AN_LASTAL      = moment('lastal', bladen_lastal());
W.BLAD_K4_AN_JAMFOR      = moment('jamfor', bladen_jamfor());
W.BLAD_K4_AN_MINIRAKNARE = moment('miniraknare', MR.blad);
W.BLAD_K4_AN = {
  ID: ID, LOV: LOV, NAMN: NAMN, METOD_LOV: METOD_LOV,
  momenten: function(){ return [W.BLAD_K4_AN_FORLANGA, W.BLAD_K4_AN_FORKORTA, W.BLAD_K4_AN_ENKLAST, W.BLAD_K4_AN_LASTAL,
                                W.BLAD_K4_AN_JAMFOR, W.BLAD_K4_AN_MINIRAKNARE]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, GAMLA_MR: GAMLA_MR, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
