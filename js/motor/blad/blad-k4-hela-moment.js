/* blad-k4-hela-moment.js — DET HELA I K1-FORMATET (åk 7, kapitel 4 Procent, avsnitt 4). Order Joachim 2026-12-22,
   "Bygg om Delen och Det hela i k1-formatet", som Andelen (blad-k4-andelen-moment.js): sex moment, ett löv per moment,
   Blad 1–3 i A och B och "<Momentet>, Test 1".
     1 %-steget               (moment-id he-enprocent)    lövet proc-helaenprocent:rakna (nytt)   kärna i åk 7
     10 %-steget              (moment-id he-tioprocent)   lövet proc-helatioprocent:rakna (nytt)  kärna i åk 7
     Procent som bråk         (moment-id he-brak)         lövet proc-helabrak:rakna (nytt)        kärna i åk 7
     Lästal                   (moment-id he-lastal)       lövet proc-hela:rakna (finns; pluggen inför slutprovet i åk 8
                                                           loggar dit)                            kärna i åk 7
     Jämföra och hitta felet  (moment-id he-jamfor)       lövet proc-helajamfor:rakna (nytt)      kärna i åk 7
     Det hela med miniräknare (moment-id he-miniraknare)  lövet proc-helamr:rakna (nytt)          F i åk 7, kärna i
                                                           åk 8: åttans moment 3 (ak8/k3/d3-miniraknare) länkar hit
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Stöd: Byta form står först på momentsidan, aldrig låst.
   INNEHÅLLET: doc/innehall/ak7-procent-hela-k1.md (procentchatten, kontrollräknad av ramverkschatten 2026-12-22),
   ordagrant: uppgifterna, facit och svarsraderna. Moment 1–5 är byggda ur innehållsfilen (kommentaren säger varifrån
   uppgiften kommer, "dagens n:k" = dagens blad n uppgift k, hakparentesen är förlagan). Figurerna (FIG, FIG_B),
   Lästal Blad 3 (tvåstegen och enhetsbytet) och uppgifterna med meningar (Vem har räknat rätt, Tre jackor) är dagens
   kod. Varje flyttad uppgift har samma tal, Resten-rad och alternativ som dagens, utom: Blad 1:s spiraluppgifter står
   utan Resten-rad (innehållsfilen), och steget i facit är momentets steg (Beslut 2 och 3: 4:1, 4:4, 4:10 med 10 %, 4:6,
   4:11, 4:12 och B:s 2 i med 1 %, 1:4 d med 4 %). Miniräknarbladen (moment 6) är dagens blad 1–3 i A och B,
   oförändrade; lövet och namnet är momentets. Ändra innehållsfilen först, sedan här. blad-k4-d1-hela.js och
   blad-k4-d1-hela-mr.js bär sedan 2026-12-22 bara svarsradernas byggare (TYPER).
   SVARSRADERNA är dagens, inga nya radtyper: den spegelvända stegraden "▢ % = ▢ | ▢ % = ▢/▢ = ▢ | 100 % = ▢ · ▢ = ▢"
   (steget = facits första väg; rättningen gäller värdet och att leden hänger ihop), med Resten-raden "Resten = ▢ − ▢ =
   ▢" på Blad 2 och i Lästal (tom: restTom, krävs: rest), tvåstegsraden i Lästal Blad 3, välj tecken och flerval med
   valrutan; i miniräknarmomentet "▢ % = ▢ kr | 100 % = ▢/▢ ≈ ▢ kr".
   SPÄRREN: NivaRad per moment (k4d1_naddNiva<n>_he-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor
   på Blad 2. DE GAMLA NYCKLARNA översätts generöst när filen laddas, bara tillägg (se OVERSATT nedan).
   DE GAMLA ADRESSERNA (?moment=hela&blad=<n><v>, ?moment=hela_mr&blad=<n><v>): GAMLA ger momentet och bladet där de
   flesta av det gamla bladets uppgifter står nu (uppgiftssidan leder dit, med varianten, ?ar= och ?retur=).
   Testen ("hela1", samma id som förut och nytt innehåll: Lästal; "helaenprocent1", "helatioprocent1", "helabrak1",
   "helajamfor1", "helamr1") listas också i blad-k4-d1-test.js (uppgiftssidans ?test=).
   Metodträningen: H1 1 %-steget, H2 10 %-steget, H3 Procent som bråk, H5 Lästal ur blad-k4-d1-metod.js och H4, H6, H7
   fördelade på momenten efter innehållsfilen (METOD_LOV), som loggar på sitt moments löv. Miniräknarmomentet har ingen
   metodträning. Sidan laddar svg-andel.js och svg-algebra-figur.js före filen (figurerna ritas när bladen byggs).
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var P = W.BLAD_K4_D1_PROCENT, HT = W.BLAD_K4_D1_HELA, MRT = W.BLAD_K4_D1_HELA_MR;
if(!P || !HT || !MRT) return;
var Y = P.TYPER, AN = W.SvgAndel, AF = W.SvgAlgebraFigur;
var h = HT.TYPER.h, rest = HT.TYPER.rest, tom = HT.TYPER.tom, hel = HT.TYPER.hel, tva = HT.TYPER.tva, val = HT.TYPER.val,
    fig = HT.TYPER.fig, g = HT.TYPER.g, restEnhet = HT.TYPER.restEnhet;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  enprocent:   { titel: '1 %-steget' }.titel,
  tioprocent:  { titel: '10 %-steget' }.titel,
  brak:        { titel: 'Procent som bråk' }.titel,
  lastal:      { titel: 'Lästal' }.titel,
  jamfor:      { titel: 'Jämföra och hitta felet' }.titel,
  miniraknare: { titel: 'Det hela med miniräknare' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var MID = ['enprocent', 'tioprocent', 'brak', 'lastal', 'jamfor', 'miniraknare'];
var LOV = { enprocent: 'proc-helaenprocent:rakna', tioprocent: 'proc-helatioprocent:rakna', brak: 'proc-helabrak:rakna',
            lastal: 'proc-hela:rakna', jamfor: 'proc-helajamfor:rakna', miniraknare: 'proc-helamr:rakna' };
var ID = { enprocent: 'he-enprocent', tioprocent: 'he-tioprocent', brak: 'he-brak', lastal: 'he-lastal', jamfor: 'he-jamfor',
           miniraknare: 'he-miniraknare' };
var TESTID = { enprocent: 'helaenprocent1', tioprocent: 'helatioprocent1', brak: 'helabrak1', lastal: 'hela1',
               jamfor: 'helajamfor1', miniraknare: 'helamr1' };
var ROLL = { miniraknare: 'fordjupning' };   // övriga: kärna i åk 7
var METOD_LOV = { enprocent: ['H1', 'H4b'], tioprocent: ['H2', 'H4c', 'H6b', 'H7b'], brak: ['H3', 'H4', 'H6', 'H7c'],
                  lastal: ['H5'], jamfor: ['H7'], miniraknare: [] };
var METOD = { enprocent: 'Det hela: procenttalet, 1 % och 100 %', tioprocent: 'Det hela: procenttalet, 10 % och 100 %',
              brak: 'Det hela: procenttalet, steget (procent som bråk) och 100 %', lastal: 'Det hela: procenttalet, steget och 100 %',
              jamfor: 'Det hela: procenttalet, steget och 100 %, jämföra', miniraknare: 'Det hela = delen / procenttalet i decimalform, med miniräknare' };
function dok(mid, blad, tak){
  return { del: 'Del 1 Procent', moment: NAMN[mid], blad: blad, arskurs: 7, roll: ROLL[mid] === 'fordjupning' ? 'fördjupning' : 'kärna',
           metod: METOD[mid], takregel: tak, kalla: 'doc/innehall/ak7-procent-hela-k1.md' };
}
/* Enheterna efter rutorna (dagens nycklar, de kopierade uppgifterna använder dem). */
var E = { agg: 'ägg', apple: 'äpplen', besokare: 'besökare', bilar: 'bilar', cm: 'cm', elever: 'elever', glas: 'glas', godis: 'godisbitar', inlagg: 'inlägg', kg: 'kg', km: 'km', kr: 'kr', kulor: 'kulor', kvinnor: 'kvinnor', lampor: 'lampor', langder: 'längder', liter: 'liter', m: 'm', m2: 'm²', meddelanden: 'meddelanden', medlemmar: 'medlemmar', mm: 'mm', platser: 'platser', rutor: 'rutor', sidor: 'sidor', spelare: 'spelare', uppgifter: 'uppgifter' };
/* FIGURERNA (dagens, godkända av Joachim 2026-11-27): staplarna med delStrip, sträckan med strackfigur, rektangeln
   med delRuta. FIG för variant A, FIG_B för variant B. */
var FIG = {
  stapel30: function(){ return AN.delStrip(10, [], { hel: 30, text: { etikett: '24 cm' }.etikett, skala: true }); },
  jordgubbar: function(){ return AN.delStrip(10, [], { hel: 24, text: { etikett: 'Jordgubbar, 96 m²' }.etikett, skala: true }); },
  stracka: function(){ return AF ? AF.strackfigur({ helhet: '?', delar: [{ text: [{ etikett: '40 %' }.etikett, { etikett: '28 mm' }.etikett], farg: 'bla', andel: 40 }, { text: ' ', andel: 60 }] }) : ''; },
  rutor: function(){ return AN.delRuta(5, 8, [0, 1, 2, 3, 4, 5], { kvadrat: true }); },
  tio: function(){ return AN.delStrip(10, [0, 1, 2], { text: { etikett: '45 kr' }.etikett }); },
  stapel75: function(){ return AN.delStrip(10, [], { hel: 75, text: { etikett: '36 cm' }.etikett, skala: true }); }
};
var FIG_B = {
  stapel35: function(){ return AN.delStrip(10, [], { hel: 35, text: { etikett: '42 cm' }.etikett, skala: true }); },
  potatis: function(){ return AN.delStrip(10, [], { hel: 16, text: { etikett: 'Potatis, 88 m²' }.etikett, skala: true }); },
  stracka: function(){ return AF ? AF.strackfigur({ helhet: '?', delar: [{ text: [{ etikett: '60 %' }.etikett, { etikett: '36 mm' }.etikett], farg: 'bla', andel: 60 }, { text: ' ', andel: 40 }] }) : ''; },
  rutor: function(){ return AN.delRuta(6, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8], { kvadrat: true }); },
  tio: function(){ return AN.delStrip(10, [0, 1, 2, 3, 4, 5, 6], { text: { etikett: '98 kr' }.etikett }); },
  stapel60: function(){ return AN.delStrip(10, [], { hel: 60, text: { etikett: '48 cm' }.etikett, skala: true }); }
};

/* ═════════════ ENPROCENT: BLAD 1–3, A OCH B (innehållsfilen, # Moment 1) ═════════════ */
function bladen_enprocent(){
  function medNod(b){ return Y.medNod(LOV.enprocent, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '1A', 'golv'), grupper: [
    // 1 [G 4181, G 4192, 4.3 nr 40]  (dagens 1:1)
    g({ rubrik: '1 %' }.rubrik, [
        h({ fraga: '3 % är 27 kr. Hur mycket är 100 %?' }.fraga, 3, 27, 1, E.kr),
        h({ fraga: '6 % är 48 kr. Hur mycket är 100 %?' }.fraga, 6, 48, 1, E.kr),
        h({ fraga: '4 % är 28 kr. Hur mycket är 100 %?' }.fraga, 4, 28, 1, E.kr),
        h({ fraga: '8 % är 96 kr. Hur mycket är 100 %?' }.fraga, 8, 96, 1, E.kr) ]),
    // 2 [4.3 nr 41, G 4191–4192, H 5019]  (dagens 1:4a, 2c, 2i)
    g({ rubrik: 'Hur mycket är 100 %?' }.rubrik, [
        h({ fraga: '9 % är 63 kr. Hur mycket är 100 %?' }.fraga, 9, 63, 1, E.kr),
        h({ fraga: '7 % är 56 kr. Hur mycket är 100 %?' }.fraga, 7, 56, 1, E.kr),
        h({ fraga: '11 % är 44 kr. Hur mycket är 100 %?' }.fraga, 11, 44, 1, E.kr) ]),
    // 3 [G 4192]  (dagens 4:13)
    g({ rubrik: '6 % är 42 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 6, 42, 1, E.kr) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '1B', 'golv'), grupper: [
    // 1 [G 4181, G 4192, 4.3 nr 40]  (dagens 1:1)
    g({ rubrik: '1 %' }.rubrik, [
        h({ fraga: '7 % är 63 kr. Hur mycket är 100 %?' }.fraga, 7, 63, 1, E.kr),
        h({ fraga: '9 % är 72 kr. Hur mycket är 100 %?' }.fraga, 9, 72, 1, E.kr),
        h({ fraga: '3 % är 39 kr. Hur mycket är 100 %?' }.fraga, 3, 39, 1, E.kr),
        h({ fraga: '8 % är 112 kr. Hur mycket är 100 %?' }.fraga, 8, 112, 1, E.kr) ]),
    // 2 [4.3 nr 41, G 4191–4192, H 5019]  (dagens 1:4a, 2c, 2i)
    g({ rubrik: 'Hur mycket är 100 %?' }.rubrik, [
        h({ fraga: '11 % är 77 kr. Hur mycket är 100 %?' }.fraga, 11, 77, 1, E.kr),
        h({ fraga: '9 % är 99 kr. Hur mycket är 100 %?' }.fraga, 9, 99, 1, E.kr),
        h({ fraga: '12 % är 84 kr. Hur mycket är 100 %?' }.fraga, 12, 84, 1, E.kr) ]),
    // 3 [G 4192]  (dagens 4:13)
    g({ rubrik: '7 % är 63 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 7, 63, 1, E.kr) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '2A', 'mellan'), grupper: [
    // 1 [Y 57]  (dagens 3:5)
    g({ rubrik: 'En biobiljett kostar 48 kr. Det är 8 % av Alis månadspeng. Hur stor är hans månadspeng?' }.rubrik, [
        tom(h(null, 8, 48, 1, E.kr)) ]),
    // 2 [G 4205]  (dagens 4:6)
    g({ rubrik: 'En surfplatta säljs med 35 % rabatt. Rabatten är 175 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 35, 175, 1, E.kr)) ]),
    // 3 [4.3 nr 44]  (dagens 4:11)
    g({ rubrik: 'En bonde odlar jordgubbar på 280 m². Det är 35 % av hans odlingar. Hur stora är odlingarna?' }.rubrik, [
        tom(h(null, 35, 280, 1, E.m2)) ]),
    // 4 [G 4216]  (dagens 4:12)
    g({ rubrik: '45 % av eleverna på en skola äter frukost i skolan. Det är 90 elever. Hur många elever går på skolan?' }.rubrik, [
        tom(h(null, 45, 90, 1, E.elever)) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '2B', 'mellan'), grupper: [
    // 1 [Y 57]  (dagens 3:5)
    g({ rubrik: 'En tröja kostar 175 kr. Det är 7 % av Mias sparpengar. Hur mycket pengar har Mia sparat?' }.rubrik, [
        tom(h(null, 7, 175, 1, E.kr)) ]),
    // 2 [G 4205]  (dagens 4:6)
    g({ rubrik: 'En gitarr säljs med 45 % rabatt. Rabatten är 360 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 45, 360, 1, E.kr)) ]),
    // 3 [4.3 nr 44]  (dagens 4:11)
    g({ rubrik: 'En bonde odlar morötter på 225 m². Det är 45 % av hans odlingar. Hur stora är odlingarna?' }.rubrik, [
        tom(h(null, 45, 225, 1, E.m2)) ]),
    // 4 [G 4216]  (dagens 4:12)
    g({ rubrik: '55 % av eleverna på en skola äter frukost i skolan. Det är 165 elever. Hur många elever går på skolan?' }.rubrik, [
        tom(h(null, 55, 165, 1, E.elever)) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '3A', 'tak'), grupper: [
    // 1 [Y 60]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: 'Talet där 3 % är 21  □  Talet där 8 % är 64' }.fraga),
        val(['<', '=', '>'], '=', { fraga: 'Talet där 9 % är 36  □  Talet där 8 % är 32' }.fraga),
        val(['<', '=', '>'], '>', { fraga: 'Talet där 6 % är 66  □  Talet där 7 % är 70' }.fraga) ]),
    // 2 [Y 60]  (ny)
    g({ rubrik: 'Vilket hela är störst?' }.rubrik, [
        val([{ alt: 'A. 18 % är 72 kr' }.alt, { alt: 'B. 11 % är 66 kr' }.alt, { alt: 'C. 17 % är 85 kr' }.alt], 'B. 11 % är 66 kr') ]),
    // 3 [H 5041, E 16]  (ny)
    g({ rubrik: 'Leo räknade så här: "6 % = 60 kr, 1 % = 60 · 6 = 360 kr, 100 % = 100 · 360 = 36 000 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har multiplicerat med 6 i stället för att dela med 6.' }.alt, { alt: 'B. Inget är fel.' }.alt, { alt: 'C. Han borde ha multiplicerat med 10.' }.alt], 'A. Han har multiplicerat med 6 i stället för att dela med 6.') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '3B', 'tak'), grupper: [
    // 1 [Y 60]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '>', { fraga: 'Talet där 13 % är 52  □  Talet där 12 % är 36' }.fraga),
        val(['<', '=', '>'], '=', { fraga: 'Talet där 11 % är 55  □  Talet där 14 % är 70' }.fraga),
        val(['<', '=', '>'], '<', { fraga: 'Talet där 3 % är 24  □  Talet där 8 % är 72' }.fraga) ]),
    // 2 [Y 60]  (ny)
    g({ rubrik: 'Vilket hela är störst?' }.rubrik, [
        val([{ alt: 'A. 15 % är 90 kr' }.alt, { alt: 'B. 19 % är 95 kr' }.alt, { alt: 'C. 14 % är 56 kr' }.alt], 'A. 15 % är 90 kr') ]),
    // 3 [H 5041, E 16]  (ny)
    g({ rubrik: 'Ida räknade så här: "7 % = 77 kr, 1 % = 77/7 = 11 kr, 100 % = 11 + 100 = 111 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon har adderat i stället för att multiplicera.' }.alt, { alt: 'C. Hon borde ha delat med 100.' }.alt], 'B. Hon har adderat i stället för att multiplicera.') ])
  ] }); }
  };
}

/* ═════════════ TIOPROCENT: BLAD 1–3, A OCH B (innehållsfilen, # Moment 2) ═════════════ */
function bladen_tioprocent(){
  function medNod(b){ return Y.medNod(LOV.tioprocent, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '1A', 'golv'), grupper: [
    // 1 [Y 47, G 4182]  (dagens 1:2)
    g({ rubrik: '10 %' }.rubrik, [
        h({ fraga: '30 % är 45 kr. Hur mycket är 100 %?' }.fraga, 30, 45, 10, E.kr),
        h({ fraga: '40 % är 120 kr. Hur mycket är 100 %?' }.fraga, 40, 120, 10, E.kr),
        h({ fraga: '70 % är 280 kr. Hur mycket är 100 %?' }.fraga, 70, 280, 10, E.kr),
        h({ fraga: '60 % är 54 kr. Hur mycket är 100 %?' }.fraga, 60, 54, 10, E.kr) ]),
    // 2 [4.3 nr 41, G 4191–4192, H 5019]  (dagens 1:4b, 1:4f, 1:4h, 2d, 2g, 2j, 2l)
    g({ rubrik: 'Hur mycket är 100 %?' }.rubrik, [
        h({ fraga: '60 % är 132 kr. Hur mycket är 100 %?' }.fraga, 60, 132, 10, E.kr),
        h({ fraga: '90 % är 270 kr. Hur mycket är 100 %?' }.fraga, 90, 270, 10, E.kr),
        h({ fraga: '10 % är 64 kr. Hur mycket är 100 %?' }.fraga, 10, 64, 10, E.kr),
        h({ fraga: '80 % är 360 kr. Hur mycket är 100 %?' }.fraga, 80, 360, 10, E.kr),
        h({ fraga: '30 % är 84 kr. Hur mycket är 100 %?' }.fraga, 30, 84, 10, E.kr),
        h({ fraga: '40 % är 220 kr. Hur mycket är 100 %?' }.fraga, 40, 220, 10, E.kr),
        h({ fraga: '90 % är 81 kr. Hur mycket är 100 %?' }.fraga, 90, 81, 10, E.kr) ]),
    // 3 [G 4182]  (dagens 5:14)
    g({ rubrik: '70 % är 49 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 70, 49, 10, E.kr) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '1B', 'golv'), grupper: [
    // 1 [Y 47, G 4182]  (dagens 1:2)
    g({ rubrik: '10 %' }.rubrik, [
        h({ fraga: '30 % är 72 kr. Hur mycket är 100 %?' }.fraga, 30, 72, 10, E.kr),
        h({ fraga: '60 % är 210 kr. Hur mycket är 100 %?' }.fraga, 60, 210, 10, E.kr),
        h({ fraga: '90 % är 360 kr. Hur mycket är 100 %?' }.fraga, 90, 360, 10, E.kr),
        h({ fraga: '70 % är 63 kr. Hur mycket är 100 %?' }.fraga, 70, 63, 10, E.kr) ]),
    // 2 [4.3 nr 41, G 4191–4192, H 5019]  (dagens 1:4b, 1:4f, 1:4h, 2d, 2g, 2j, 2l)
    g({ rubrik: 'Hur mycket är 100 %?' }.rubrik, [
        h({ fraga: '30 % är 108 kr. Hur mycket är 100 %?' }.fraga, 30, 108, 10, E.kr),
        h({ fraga: '80 % är 440 kr. Hur mycket är 100 %?' }.fraga, 80, 440, 10, E.kr),
        h({ fraga: '10 % är 87 kr. Hur mycket är 100 %?' }.fraga, 10, 87, 10, E.kr),
        h({ fraga: '60 % är 270 kr. Hur mycket är 100 %?' }.fraga, 60, 270, 10, E.kr),
        h({ fraga: '70 % är 77 kr. Hur mycket är 100 %?' }.fraga, 70, 77, 10, E.kr),
        h({ fraga: '30 % är 165 kr. Hur mycket är 100 %?' }.fraga, 30, 165, 10, E.kr),
        h({ fraga: '80 % är 72 kr. Hur mycket är 100 %?' }.fraga, 80, 72, 10, E.kr) ]),
    // 3 [G 4182]  (dagens 5:14)
    g({ rubrik: '90 % är 108 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 90, 108, 10, E.kr) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '2A', 'mellan'), grupper: [
    // 1 [Y 49]  (dagens 3:1)
    g({ rubrik: '30 % av eleverna på en skola åker buss. Det är 45 elever. Hur många elever går på skolan?' }.rubrik, [
        tom(h(null, 30, 45, 10, E.elever)) ]),
    // 2 [4.3 nr 42, G 4193]  (dagens 3:3)
    g({ rubrik: 'En tröja är på rea med 30 % rabatt. Rabatten är 60 kr. Vad kostade tröjan före rean?' }.rubrik, [
        tom(h(null, 30, 60, 10, E.kr)) ]),
    // 3 [G 4190]  (dagens 3:11)
    g({ rubrik: 'Noah har sparat 40 % av priset på en cykel. Han har sparat 280 kr. Vad kostar cykeln?' }.rubrik, [
        tom(h(null, 40, 280, 10, E.kr)) ]),
    // 4 [Y 55]  (dagens 4:1)
    g({ rubrik: '60 % av eleverna i en klass har en mobil med sig. Det är 12 elever. Hur många elever går i klassen?' }.rubrik, [
        tom(h(null, 60, 12, 10, E.elever)) ]),
    // 5 [H 5017]  (dagens 4:4)
    g({ rubrik: 'Hur lång är hela sträckan?' }.rubrik, [
        fig(FIG.stracka()),
        tom(h(null, 40, 28, 10, E.mm)) ]),
    // 6 [G 4274]  (dagens 4:10)
    g({ rubrik: 'En soffa säljs med 60 % rabatt. Rabatten är 450 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 60, 450, 10, E.kr)) ]),
    // 7 [G 4196]  (dagens 5:8)
    g({ rubrik: 'Hur mycket är hela stapeln värd?' }.rubrik, [
        fig(FIG.tio()),
        tom(h(null, 30, 45, 10, E.kr)) ]),
    // 8 [G 4193]  (dagens 5:11)
    g({ rubrik: 'En väska säljs med 30 % rabatt. Rabatten är 90 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 30, 90, 10, E.kr)) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '2B', 'mellan'), grupper: [
    // 1 [Y 49]  (dagens 3:1)
    g({ rubrik: '40 % av eleverna på en skola är med i en idrottsförening. Det är 72 elever. Hur många elever går på skolan?' }.rubrik, [
        tom(h(null, 40, 72, 10, E.elever)) ]),
    // 2 [4.3 nr 42, G 4193]  (dagens 3:3)
    g({ rubrik: 'En ryggsäck är på rea med 40 % rabatt. Rabatten är 96 kr. Vad kostade ryggsäcken före rean?' }.rubrik, [
        tom(h(null, 40, 96, 10, E.kr)) ]),
    // 3 [G 4190]  (dagens 3:11)
    g({ rubrik: 'Ida har sparat 60 % av priset på en gitarr. Hon har sparat 480 kr. Vad kostar gitarren?' }.rubrik, [
        tom(h(null, 60, 480, 10, E.kr)) ]),
    // 4 [Y 55]  (dagens 4:1)
    g({ rubrik: '80 % av eleverna i en klass har gjort läxan. Det är 24 elever. Hur många elever går i klassen?' }.rubrik, [
        tom(h(null, 80, 24, 10, E.elever)) ]),
    // 5 [H 5017]  (dagens 4:4)
    g({ rubrik: 'Hur lång är hela sträckan?' }.rubrik, [
        fig(FIG_B.stracka()),
        tom(h(null, 60, 36, 10, E.mm)) ]),
    // 6 [G 4274]  (dagens 4:10)
    g({ rubrik: 'En soffa säljs med 60 % rabatt. Rabatten är 720 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 60, 720, 10, E.kr)) ]),
    // 7 [G 4196]  (dagens 5:8)
    g({ rubrik: 'Hur mycket är hela stapeln värd?' }.rubrik, [
        fig(FIG_B.tio()),
        tom(h(null, 70, 98, 10, E.kr)) ]),
    // 8 [G 4193]  (dagens 5:11)
    g({ rubrik: 'En väska säljs med 30 % rabatt. Rabatten är 117 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 30, 117, 10, E.kr)) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '3A', 'tak'), grupper: [
    // 1 [Y 60]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: 'Talet där 30 % är 42  □  Talet där 70 % är 105' }.fraga),
        val(['<', '=', '>'], '=', { fraga: 'Talet där 90 % är 99  □  Talet där 80 % är 88' }.fraga),
        val(['<', '=', '>'], '>', { fraga: 'Talet där 70 % är 126  □  Talet där 90 % är 153' }.fraga) ]),
    // 2 [H 5041, E 16]  (ny)
    g({ rubrik: 'Moa räknade så här: "40 % = 76 kr, 10 % = 76/10 = 7,6 kr, 100 % = 10 · 7,6 = 76 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Hon borde ha delat med 4, eftersom 40 % är 4 gånger 10 %.' }.alt, { alt: 'B. Inget är fel.' }.alt, { alt: 'C. Hon borde ha multiplicerat med 4.' }.alt], 'A. Hon borde ha delat med 4, eftersom 40 % är 4 gånger 10 %.') ]),
    // 3 [Scala 27]  (dagens 7:6)
    g({ rubrik: '30 % av eleverna på en skola cyklar. Det är 90 elever. Hur många elever går på skolan?' }.rubrik, [
        val([{ alt: 'A 27' }.alt, { alt: 'B 120' }.alt, { alt: 'C 300' }.alt, { alt: 'D 900' }.alt], 'C 300') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '3B', 'tak'), grupper: [
    // 1 [Y 60]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '>', { fraga: 'Talet där 30 % är 63  □  Talet där 70 % är 140' }.fraga),
        val(['<', '=', '>'], '=', { fraga: 'Talet där 90 % är 162  □  Talet där 60 % är 108' }.fraga),
        val(['<', '=', '>'], '<', { fraga: 'Talet där 30 % är 66  □  Talet där 90 % är 207' }.fraga) ]),
    // 2 [H 5041, E 16]  (ny)
    g({ rubrik: 'Omar räknade så här: "70 % = 147 kr, 10 % = 147/7 = 21 kr, 100 % = 7 · 21 = 147 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Han borde ha delat med 10.' }.alt, { alt: 'C. Han har multiplicerat med 7 i stället för med 10.' }.alt], 'C. Han har multiplicerat med 7 i stället för med 10.') ]),
    // 3 [Scala 27]  (dagens 7:6)
    g({ rubrik: '70 % av eleverna på en skola äter lunch i skolan. Det är 420 elever. Hur många elever går på skolan?' }.rubrik, [
        val([{ alt: 'A 294' }.alt, { alt: 'B 490' }.alt, { alt: 'C 600' }.alt, { alt: 'D 4200' }.alt], 'C 600') ])
  ] }); }
  };
}

/* ═════════════ BRAK: BLAD 1–3, A OCH B (innehållsfilen, # Moment 3) ═════════════ */
function bladen_brak(){
  function medNod(b){ return Y.medNod(LOV.brak, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '1A', 'golv'), grupper: [
    // 1 [Y exempel s. 73, G 4183–4185, H 5186]  (dagens 1:3)
    g({ rubrik: 'Procent som bråk' }.rubrik, [
        h({ fraga: '75 % är 60 kr. Hur mycket är 100 %?' }.fraga, 75, 60, 25, E.kr),
        h({ fraga: '40 % är 36 kr. Hur mycket är 100 %?' }.fraga, 40, 36, 20, E.kr),
        h({ fraga: '60 % är 42 kr. Hur mycket är 100 %?' }.fraga, 60, 42, 20, E.kr),
        h({ fraga: '80 % är 48 kr. Hur mycket är 100 %?' }.fraga, 80, 48, 20, E.kr) ]),
    // 2 [4.3 nr 41, G 4191–4192, H 5019]  (dagens 1:4c, 1:4d, 1:4e, 1:4g, 2a, 2b, 2e, 2f, 2h, 2k)
    g({ rubrik: 'Hur mycket är 100 %?' }.rubrik, [
        h({ fraga: '75 % är 120 kr. Hur mycket är 100 %?' }.fraga, 75, 120, 25, E.kr),
        h({ fraga: '12 % är 60 kr. Hur mycket är 100 %?' }.fraga, 12, 60, 4, E.kr),
        h({ fraga: '24 % är 18 kr. Hur mycket är 100 %?' }.fraga, 24, 18, 4, E.kr),
        h({ fraga: '25 % är 35 kr. Hur mycket är 100 %?' }.fraga, 25, 35, 25, E.kr),
        h({ fraga: '5 % är 35 kr. Hur mycket är 100 %?' }.fraga, 5, 35, 5, E.kr),
        h({ fraga: '20 % är 38 kr. Hur mycket är 100 %?' }.fraga, 20, 38, 20, E.kr),
        h({ fraga: '75 % är 225 kr. Hur mycket är 100 %?' }.fraga, 75, 225, 25, E.kr),
        h({ fraga: '2 % är 18 kr. Hur mycket är 100 %?' }.fraga, 2, 18, 2, E.kr),
        h({ fraga: '50 % är 135 kr. Hur mycket är 100 %?' }.fraga, 50, 135, 50, E.kr),
        h({ fraga: '16 % är 48 kr. Hur mycket är 100 %?' }.fraga, 16, 48, 4, E.kr) ]),
    // 3 [G 4192]  (dagens 4:14)
    g({ rubrik: '15 % är 33 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 15, 33, 5, E.kr) ]),
    // 4 []  (dagens 5:13)
    g({ rubrik: '45 % är 18 kg. Hur mycket är 100 %?' }.rubrik, [
        h(null, 45, 18, 5, E.kg) ]),
    // 5 [G 4192]  (dagens 6:8)
    g({ rubrik: '35 % är 21 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 35, 21, 5, E.kr) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '1B', 'golv'), grupper: [
    // 1 [Y exempel s. 73, G 4183–4185, H 5186]  (dagens 1:3)
    g({ rubrik: 'Procent som bråk' }.rubrik, [
        h({ fraga: '75 % är 66 kr. Hur mycket är 100 %?' }.fraga, 75, 66, 25, E.kr),
        h({ fraga: '40 % är 52 kr. Hur mycket är 100 %?' }.fraga, 40, 52, 20, E.kr),
        h({ fraga: '60 % är 84 kr. Hur mycket är 100 %?' }.fraga, 60, 84, 20, E.kr),
        h({ fraga: '80 % är 68 kr. Hur mycket är 100 %?' }.fraga, 80, 68, 20, E.kr) ]),
    // 2 [4.3 nr 41, G 4191–4192, H 5019]  (dagens 1:4c, 1:4d, 1:4e, 1:4g, 2a, 2b, 2e, 2f, 2h, 2k)
    g({ rubrik: 'Hur mycket är 100 %?' }.rubrik, [
        h({ fraga: '75 % är 135 kr. Hur mycket är 100 %?' }.fraga, 75, 135, 25, E.kr),
        h({ fraga: '16 % är 72 kr. Hur mycket är 100 %?' }.fraga, 16, 72, 4, E.kr),
        h({ fraga: '36 % är 45 kr. Hur mycket är 100 %?' }.fraga, 36, 45, 4, E.kr),
        h({ fraga: '25 % är 55 kr. Hur mycket är 100 %?' }.fraga, 25, 55, 25, E.kr),
        h({ fraga: '5 % är 45 kr. Hur mycket är 100 %?' }.fraga, 5, 45, 5, E.kr),
        h({ fraga: '20 % är 64 kr. Hur mycket är 100 %?' }.fraga, 20, 64, 20, E.kr),
        h({ fraga: '75 % är 270 kr. Hur mycket är 100 %?' }.fraga, 75, 270, 25, E.kr),
        h({ fraga: '4 % är 26 kr. Hur mycket är 100 %?' }.fraga, 4, 26, 4, E.kr),
        h({ fraga: '50 % är 145 kr. Hur mycket är 100 %?' }.fraga, 50, 145, 50, E.kr),
        h({ fraga: '24 % är 54 kr. Hur mycket är 100 %?' }.fraga, 24, 54, 4, E.kr) ]),
    // 3 [G 4192]  (dagens 4:14)
    g({ rubrik: '15 % är 39 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 15, 39, 5, E.kr) ]),
    // 4 []  (dagens 5:13)
    g({ rubrik: '35 % är 28 kg. Hur mycket är 100 %?' }.rubrik, [
        h(null, 35, 28, 5, E.kg) ]),
    // 5 [G 4192]  (dagens 6:8)
    g({ rubrik: '45 % är 36 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 45, 36, 5, E.kr) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '2A', 'mellan'), grupper: [
    // 1 [Y 58, G 4194]  (dagens 3:6)
    g({ rubrik: 'Ett par skor säljs med 15 % rabatt. Rabatten är 45 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 15, 45, 5, E.kr)) ]),
    // 2 [4.3 nr 43]  (dagens 3:8)
    g({ rubrik: 'Ella har cyklat 75 % av vägen till skolan. Det är 6 km. Hur lång är vägen?' }.rubrik, [
        tom(h(null, 75, 6, 25, E.km)) ]),
    // 3 [4.3 nr 44]  (dagens 3:9)
    g({ rubrik: 'Hur stora är odlingarna?' }.rubrik, [
        fig(FIG.jordgubbar()),
        tom(h(null, 24, 96, 4, E.m2)) ]),
    // 4 [4.3 nr 43]  (dagens 4:8)
    g({ rubrik: 'Valter har simmat 18 längder. Det är 75 % av dagens träningssträcka. Hur många längder ska han simma?' }.rubrik, [
        tom(h(null, 75, 18, 25, E.langder)) ]),
    // 5 [H 5117]  (dagens 4:9)
    g({ rubrik: 'En tank är fylld till 75 %. Den innehåller 45 liter. Hur mycket rymmer tanken?' }.rubrik, [
        tom(h(null, 75, 45, 25, E.liter)) ]),
    // 6 [4.3 nr 42]  (dagens 5:3)
    g({ rubrik: 'Under en rea är det 20 % rabatt. En tröja blir 100 kr billigare. Vad kostade tröjan före rean?' }.rubrik, [
        tom(h(null, 20, 100, 20, E.kr)) ]),
    // 7 [G 4187]  (dagens 5:4)
    g({ rubrik: 'De färgade rutorna är 15 % av rektangeln. Hur många rutor har rektangeln?' }.rubrik, [
        fig(FIG.rutor()),
        tom(h(null, 15, 6, 5, E.rutor)) ]),
    // 8 [Y 55]  (dagens 5:5)
    g({ rubrik: 'Hanna gjorde sex inlägg på sociala medier med bilder från sin skejtning. Det var 20 % av alla hennes inlägg den dagen. Hur många inlägg gjorde hon sammanlagt?' }.rubrik, [
        tom(h(null, 20, 6, 20, E.inlagg)) ]),
    // 9 [G 4193]  (dagens 5:7)
    g({ rubrik: 'En mössa säljs med 25 % rabatt. Rabatten är 70 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 25, 70, 25, E.kr)) ]),
    // 10 [H 5186, Y 49]  (dagens 5:9)
    g({ rubrik: '50 % av eleverna i en klass spelar ett instrument. Det är 14 elever. Hur många elever går i klassen?' }.rubrik, [
        tom(h(null, 50, 14, 50, E.elever)) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '2B', 'mellan'), grupper: [
    // 1 [Y 58, G 4194]  (dagens 3:6)
    g({ rubrik: 'Ett par jeans säljs med 15 % rabatt. Rabatten är 54 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 15, 54, 5, E.kr)) ]),
    // 2 [4.3 nr 43]  (dagens 3:8)
    g({ rubrik: 'Leo har gått 75 % av vägen till sin morfar. Det är 9 km. Hur lång är vägen?' }.rubrik, [
        tom(h(null, 75, 9, 25, E.km)) ]),
    // 3 [4.3 nr 44]  (dagens 3:9)
    g({ rubrik: 'Hur stora är odlingarna?' }.rubrik, [
        fig(FIG_B.potatis()),
        tom(h(null, 16, 88, 4, E.m2)) ]),
    // 4 [4.3 nr 43]  (dagens 4:8)
    g({ rubrik: 'Moa har cyklat 21 km. Det är 75 % av dagens sträcka. Hur lång är dagens sträcka?' }.rubrik, [
        tom(h(null, 75, 21, 25, E.km)) ]),
    // 5 [H 5117]  (dagens 4:9)
    g({ rubrik: 'En vattentunna är fylld till 80 %. Den innehåller 160 liter. Hur mycket rymmer tunnan?' }.rubrik, [
        tom(h(null, 80, 160, 20, E.liter)) ]),
    // 6 [4.3 nr 42]  (dagens 5:3)
    g({ rubrik: 'Under en rea är det 25 % rabatt. En jacka blir 160 kr billigare. Vad kostade jackan före rean?' }.rubrik, [
        tom(h(null, 25, 160, 25, E.kr)) ]),
    // 7 [G 4187]  (dagens 5:4)
    g({ rubrik: 'De färgade rutorna är 15 % av rektangeln. Hur många rutor har rektangeln?' }.rubrik, [
        fig(FIG_B.rutor()),
        tom(h(null, 15, 9, 5, E.rutor)) ]),
    // 8 [Y 55]  (dagens 5:5)
    g({ rubrik: 'Elias skickade nio meddelanden till en kompis. Det var 45 % av alla meddelanden han skickade den dagen. Hur många meddelanden skickade han sammanlagt?' }.rubrik, [
        tom(h(null, 45, 9, 5, E.meddelanden)) ]),
    // 9 [G 4193]  (dagens 5:7)
    g({ rubrik: 'En mössa säljs med 25 % rabatt. Rabatten är 85 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 25, 85, 25, E.kr)) ]),
    // 10 [H 5186, Y 49]  (dagens 5:9)
    g({ rubrik: '50 % av eleverna i en klass har en egen dator. Det är 15 elever. Hur många elever går i klassen?' }.rubrik, [
        tom(h(null, 50, 15, 50, E.elever)) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '3A', 'tak'), grupper: [
    // 1 [Y 56]  (dagens 7:1)
    g({ rubrik: '40 % av vikten på en låda är 120 g. Vad väger lådan?' }.rubrik, [
        val([{ alt: 'A 48 g' }.alt, { alt: 'B 300 g' }.alt, { alt: 'C 30 g' }.alt, { alt: 'D 3 kg' }.alt], 'B 300 g') ]),
    // 2 [Scala 27, G 4183]  (dagens 7:3)
    g({ rubrik: '20 % av ett tal är 60. Vilket är talet?' }.rubrik, [
        val([{ alt: 'A 12' }.alt, { alt: 'B 80' }.alt, { alt: 'C 120' }.alt, { alt: 'D 300' }.alt], 'D 300') ]),
    // 3 [H 5041, E 16]  (dagens 7:4)
    g({ rubrik: 'Ida räknade så här: "25 % = 40 kr, 100 % = 25 · 40 = 1000 kr".' }.rubrik, [
        val([{ alt: 'A Hon har multiplicerat med 25 i stället för med 4.' }.alt, { alt: 'B Hon har delat med fel tal.' }.alt, { alt: 'C Inget är fel.' }.alt], 'A Hon har multiplicerat med 25 i stället för med 4.', { fraga: 'Vad är fel?' }.fraga),
        val([{ alt: 'A 1000 kr' }.alt, { alt: 'B 160 kr' }.alt, { alt: 'C 10 kr' }.alt], 'B 160 kr', { fraga: 'Vad är 100 %?' }.fraga) ]),
    // 4 [H 5017]  (dagens 7:8)
    g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [
        fig(FIG.stapel75()),
        val([{ alt: 'A 27 cm' }.alt, { alt: 'B 48 cm' }.alt, { alt: 'C 144 cm' }.alt], 'B 48 cm') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '3B', 'tak'), grupper: [
    // 1 [Y 56]  (dagens 7:1)
    g({ rubrik: '60 % av vikten på ett paket är 330 g. Vad väger paketet?' }.rubrik, [
        val([{ alt: 'A 198 g' }.alt, { alt: 'B 55 g' }.alt, { alt: 'C 550 g' }.alt, { alt: 'D 5,5 kg' }.alt], 'C 550 g') ]),
    // 2 [Scala 27, G 4183]  (dagens 7:3)
    g({ rubrik: '25 % av ett tal är 32. Vilket är talet?' }.rubrik, [
        val([{ alt: 'A 8' }.alt, { alt: 'B 128' }.alt, { alt: 'C 57' }.alt, { alt: 'D 800' }.alt], 'B 128') ]),
    // 3 [H 5041, E 16]  (dagens 7:4)
    g({ rubrik: 'Omar räknade så här: "20 % = 35 kr, 100 % = 20 · 35 = 700 kr".' }.rubrik, [
        val([{ alt: 'A Han har multiplicerat med 20 i stället för med 5.' }.alt, { alt: 'B Han har delat med fel tal.' }.alt, { alt: 'C Inget är fel.' }.alt], 'A Han har multiplicerat med 20 i stället för med 5.', { fraga: 'Vad är fel?' }.fraga),
        val([{ alt: 'A 700 kr' }.alt, { alt: 'B 175 kr' }.alt, { alt: 'C 7 kr' }.alt], 'B 175 kr', { fraga: 'Vad är 100 %?' }.fraga) ]),
    // 4 [H 5017]  (dagens 7:8)
    g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [
        fig(FIG_B.stapel60()),
        val([{ alt: 'A 80 cm' }.alt, { alt: 'B 108 cm' }.alt, { alt: 'C 288 cm' }.alt], 'A 80 cm') ])
  ] }); }
  };
}

/* ═════════════ LASTAL: BLAD 1–3, A OCH B (innehållsfilen, # Moment 4) ═════════════ */
function bladen_lastal(){
  function medNod(b){ return Y.medNod(LOV.lastal, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '1A', 'golv'), grupper: [
    // 1 [4.3 Starter]  (dagens 3:2)
    g({ rubrik: '30 % av eleverna i en klass åker buss. Det är 12 elever. Hur många elever åker inte buss?' }.rubrik, [
        rest(h(null, 30, 12, 10, E.elever)) ]),
    // 2 [4.3 nr 51]  (dagens 3:7)
    g({ rubrik: 'Noah har läst 75 sidor. Det är 60 % av boken. Hur många sidor har han kvar att läsa?' }.rubrik, [
        rest(h(null, 60, 75, 20, E.sidor)) ]),
    // 3 [4.3 Starter]  (dagens 4:3)
    g({ rubrik: '8 % av lamporna i en leverans var trasiga. Det var 24 lampor. Hur många lampor var hela?' }.rubrik, [
        rest(h(null, 8, 24, 1, E.lampor)) ]),
    // 4 [G 4209]  (dagens 4:7)
    g({ rubrik: '40 % av medlemmarna i en klubb är pojkar. Det är 18 pojkar. Hur många flickor finns i klubben?' }.rubrik, [
        rest(h(null, 40, 18, 20, E.medlemmar)) ]),
    // 5 [G 4209]  (dagens 5:2)
    g({ rubrik: '15 % av godiset i en påse är rött. Det är 12 godisbitar. Hur många godisbitar är inte röda?' }.rubrik, [
        rest(h(null, 15, 12, 5, E.godis)) ]),
    // 6 [4.3 nr 49]  (dagens 5:6)
    g({ rubrik: 'Mira har betalat 70 % av en resa. Hon har betalat 350 kr. Hur mycket har hon kvar att betala?' }.rubrik, [
        rest(h(null, 70, 350, 10, E.kr)) ]),
    // 7 [G 4220]  (dagens 5:10)
    g({ rubrik: '16 % av bilarna i en kontroll körde för fort. Det var 32 bilar. Hur många bilar körde inte för fort?' }.rubrik, [
        rest(h(null, 16, 32, 4, E.bilar)) ]),
    // 8 [4.3 Starter]  (dagens 3:12)
    g({ rubrik: 'I en låda är 5 äpplen ruttna. Det motsvarar 20 % av alla äpplen i lådan. Hur många friska äpplen finns det i lådan?' }.rubrik, [
        val([{ alt: 'A 100' }.alt, { alt: 'B 25' }.alt, { alt: 'C 20' }.alt, { alt: 'D 4' }.alt], 'C 20') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '1B', 'golv'), grupper: [
    // 1 [4.3 Starter]  (dagens 3:2)
    g({ rubrik: '60 % av eleverna i en klass har syskon. Det är 15 elever. Hur många elever har inga syskon?' }.rubrik, [
        rest(h(null, 60, 15, 20, E.elever)) ]),
    // 2 [4.3 nr 51]  (dagens 3:7)
    g({ rubrik: 'Ida har läst 135 sidor. Det är 45 % av boken. Hur många sidor har hon kvar att läsa?' }.rubrik, [
        rest(h(null, 45, 135, 5, E.sidor)) ]),
    // 3 [4.3 Starter]  (dagens 4:3)
    g({ rubrik: '6 % av glasen i en leverans var trasiga. Det var 30 glas. Hur många glas var hela?' }.rubrik, [
        rest(h(null, 6, 30, 1, E.glas)) ]),
    // 4 [G 4209]  (dagens 4:7)
    g({ rubrik: '30 % av medlemmarna i en kör är män. Det är 21 män. Hur många kvinnor finns i kören?' }.rubrik, [
        restEnhet(rest(h(null, 30, 21, 10, E.medlemmar)), E.kvinnor) ]),
    // 5 [G 4209]  (dagens 5:2)
    g({ rubrik: '35 % av kulorna i en påse är blå. Det är 14 kulor. Hur många kulor är inte blå?' }.rubrik, [
        rest(h(null, 35, 14, 5, E.kulor)) ]),
    // 6 [4.3 nr 49]  (dagens 5:6)
    g({ rubrik: 'Leo har betalat 40 % av en gitarr. Han har betalat 360 kr. Hur mycket har han kvar att betala?' }.rubrik, [
        rest(h(null, 40, 360, 10, E.kr)) ]),
    // 7 [G 4220]  (dagens 5:10)
    g({ rubrik: '12 % av bilarna i en kontroll hade fel på lamporna. Det var 27 bilar. Hur många bilar hade inte fel på lamporna?' }.rubrik, [
        rest(h(null, 12, 27, 4, E.bilar)) ]),
    // 8 [4.3 Starter]  (dagens 3:12)
    g({ rubrik: 'I en korg är 6 bananer bruna. Det motsvarar 25 % av alla bananer i korgen. Hur många bananer är inte bruna?' }.rubrik, [
        val([{ alt: 'A 18' }.alt, { alt: 'B 24' }.alt, { alt: 'C 150' }.alt, { alt: 'D 19' }.alt], 'A 18') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '2A', 'mellan'), grupper: [
    // 1 [H 5017–5018]  (dagens 3:4)
    g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [
        fig(FIG.stapel30()),
        tom(h(null, 30, 24, 10, E.cm)) ]),
    // 2 [G 4205]  (dagens 3:10)
    g({ rubrik: 'En jacka säljs med 40 % rabatt. Rabatten är 160 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 40, 160, 10, E.kr)) ]),
    // 3 [Y 58, G 4195]  (dagens 4:2)
    g({ rubrik: 'En kamera säljs med 12 % rabatt. Rabatten är 72 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 12, 72, 4, E.kr)) ]),
    // 4 [G 4189]  (dagens 4:5)
    g({ rubrik: '3 % av äpplena i en låda är ruttna. Det är 15 äpplen. Hur många äpplen finns i lådan?' }.rubrik, [
        tom(h(null, 3, 15, 1, E.apple)) ]),
    // 5 [G 4216]  (dagens 5:1)
    g({ rubrik: 'På en konsert var 210 av besökarna barn. Det var 70 % av alla besökare. Hur många besökare var det?' }.rubrik, [
        tom(h(null, 70, 210, 10, E.besokare)) ]),
    // 6 [G 4216]  (dagens 5:12)
    g({ rubrik: '90 % av platserna på ett tåg är bokade. Det är 180 platser. Hur många platser har tåget?' }.rubrik, [
        tom(h(null, 90, 180, 10, E.platser)) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '2B', 'mellan'), grupper: [
    // 1 [H 5017–5018]  (dagens 3:4)
    g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [
        fig(FIG_B.stapel35()),
        tom(h(null, 35, 42, 5, E.cm)) ]),
    // 2 [G 4205]  (dagens 3:10)
    g({ rubrik: 'En jacka säljs med 35 % rabatt. Rabatten är 210 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 35, 210, 5, E.kr)) ]),
    // 3 [Y 58, G 4195]  (dagens 4:2)
    g({ rubrik: 'En cykel säljs med 8 % rabatt. Rabatten är 128 kr. Vad är det ordinarie priset?' }.rubrik, [
        tom(h(null, 8, 128, 1, E.kr)) ]),
    // 4 [G 4189]  (dagens 4:5)
    g({ rubrik: '2 % av äggen på en äggfarm var spruckna. Det var 14 ägg. Hur många ägg fanns det på äggfarmen?' }.rubrik, [
        tom(h(null, 2, 14, 2, E.agg)) ]),
    // 5 [G 4216]  (dagens 5:1)
    g({ rubrik: 'På en konsert var 240 av besökarna vuxna. Det var 60 % av alla besökare. Hur många besökare var det?' }.rubrik, [
        tom(h(null, 60, 240, 20, E.besokare)) ]),
    // 6 [G 4216]  (dagens 5:12)
    g({ rubrik: '95 % av platserna på ett tåg är bokade. Det är 380 platser. Hur många platser har tåget?' }.rubrik, [
        tom(h(null, 95, 380, 5, E.platser)) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '3A', 'tak'), grupper: [
    // 1 [författad, G 4190]  (dagens 6:1, dagens kod)
    g({ rubrik: 'Ella har sparat 120 kr och får 30 kr till av sin mormor. Då har hon sparat 25 % av priset på en jacka. Vad kostar jackan?' }.rubrik, [ h(null, 25, 150, 25, E.kr) ]),
    // 2 [författad, H 5019]  (dagens 6:2, dagens kod)
    g({ rubrik: 'I klass 7A är 20 % av eleverna med i en kör. Det är 5 elever. I klass 7B är 10 % med i kören. Det är 3 elever. Hur många elever går i de två klasserna tillsammans?' }.rubrik, [
      tva([ hel({ etikett: '7A:' }.etikett, 20, 5, 20, E.elever), hel({ etikett: '7B:' }.etikett, 10, 3, 10, E.elever) ], '+', 25, 30, E.elever) ]),
    // 3 [4.3 nr 43]  (dagens 6:3, dagens kod)
    g({ rubrik: 'Ella har sprungit 600 m. Det är 30 % av sträckan. Hur många kilometer är hela sträckan?' }.rubrik, [
      (function(r){ r.enhetsbyte = [E.m, E.km]; return r; })(h(null, 30, 600, 10, E.m)) ]),
    // 4 [författad, 4.3 nr 51]  (dagens 6:4, dagens kod)
    g({ rubrik: 'Noah läste 45 sidor på måndagen och 27 sidor på tisdagen. Då har han läst 24 % av boken. Hur många sidor har boken?' }.rubrik, [ h(null, 24, 72, 4, E.sidor) ]),
    // 5 [4.3 nr 49]  (dagens 6:5, dagens kod)
    g({ rubrik: 'Mira har betalat en cykel i två delar, 150 kr och 130 kr. Det är 40 % av priset. Vad kostar cykeln?' }.rubrik, [ h(null, 40, 280, 10, E.kr) ]),
    // 6 [författad, Y 49]  (dagens 6:6, dagens kod)
    g({ rubrik: 'I lag A är 18 spelare med på träningen. Det är 60 % av lagets spelare. Lag B har 5 spelare färre än lag A. Hur många spelare har lag B?' }.rubrik, [
      tva([ hel(null, 60, 18, 20, E.spelare) ], '−', 30, 5, E.spelare) ]),
    // 7 [författad, G 4216]  (dagens 6:7, dagens kod)
    g({ rubrik: '35 % av eleverna på en skola åker buss. Det är 140 elever. Efter sommaren börjar 50 nya elever på skolan. Hur många elever går på skolan då?' }.rubrik, [
      tva([ hel(null, 35, 140, 5, E.elever) ], '+', 400, 50, E.elever) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '3B', 'tak'), grupper: [
    // 1 [författad, G 4190]  (dagens 6:1, dagens kod)
    g({ rubrik: 'Leo har sparat 260 kr och får 40 kr till av sin farfar. Då har han sparat 20 % av priset på en cykel. Vad kostar cykeln?' }.rubrik, [ h(null, 20, 300, 20, E.kr) ]),
    // 2 [författad, H 5019]  (dagens 6:2, dagens kod)
    g({ rubrik: 'I klass 7C är 25 % av eleverna med i skolorkestern. Det är 7 elever. I klass 7D är 50 % med i skolorkestern. Det är 13 elever. Hur många elever går i de två klasserna tillsammans?' }.rubrik, [
      tva([ hel({ etikett: '7C:' }.etikett, 25, 7, 25, E.elever), hel({ etikett: '7D:' }.etikett, 50, 13, 50, E.elever) ], '+', 28, 26, E.elever) ]),
    // 3 [4.3 nr 43]  (dagens 6:3, dagens kod)
    g({ rubrik: 'Moa har cyklat 2 250 m. Det är 75 % av sträckan. Hur många kilometer är hela sträckan?' }.rubrik, [
      (function(r){ r.enhetsbyte = [E.m, E.km]; return r; })(h(null, 75, 2250, 25, E.m)) ]),
    // 4 [författad, 4.3 nr 51]  (dagens 6:4, dagens kod)
    g({ rubrik: 'Ida löste 58 uppgifter på måndagen och 54 uppgifter på tisdagen. Då har hon löst 28 % av uppgifterna i boken. Hur många uppgifter finns i boken?' }.rubrik, [ h(null, 28, 112, 4, E.uppgifter) ]),
    // 5 [4.3 nr 49]  (dagens 6:5, dagens kod)
    g({ rubrik: 'Leo har betalat en resa i två delar, 230 kr och 190 kr. Det är 30 % av priset. Vad kostar resan?' }.rubrik, [ h(null, 30, 420, 10, E.kr) ]),
    // 6 [författad, Y 49]  (dagens 6:6, dagens kod)
    g({ rubrik: 'I en kör sjunger 24 personer på konserten. Det är 75 % av körens medlemmar. Orkestern har 9 medlemmar färre än kören. Hur många medlemmar har orkestern?' }.rubrik, [
      tva([ hel(null, 75, 24, 25, E.medlemmar) ], '−', 32, 9, E.medlemmar) ]),
    // 7 [författad, G 4216]  (dagens 6:7, dagens kod)
    g({ rubrik: '45 % av medlemmarna i en idrottsklubb spelar fotboll. Det är 180 medlemmar. Under året går 60 nya medlemmar med i klubben. Hur många medlemmar har klubben då?' }.rubrik, [
      tva([ hel(null, 45, 180, 5, E.medlemmar) ], '+', 400, 60, E.medlemmar) ])
  ] }); }
  };
}

/* ═════════════ JAMFOR: BLAD 1–3, A OCH B (innehållsfilen, # Moment 5) ═════════════ */
function bladen_jamfor(){
  function medNod(b){ return Y.medNod(LOV.jamfor, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1A', 'golv'), grupper: [
    // 1 [Y 60]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: 'Talet där 20 % är 44  □  Talet där 80 % är 176' }.fraga),
        val(['<', '=', '>'], '<', { fraga: 'Talet där 12 % är 24  □  Talet där 75 % är 153' }.fraga),
        val(['<', '=', '>'], '>', { fraga: 'Talet där 70 % är 112  □  Talet där 25 % är 39' }.fraga) ]),
    // 2 [Y 60]  (ny)
    g({ rubrik: 'Vilket hela är störst?' }.rubrik, [
        val([{ alt: 'A. 15 % är 30 kr' }.alt, { alt: 'B. 60 % är 126 kr' }.alt, { alt: 'C. 25 % är 52 kr' }.alt], 'B. 60 % är 126 kr') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1B', 'golv'), grupper: [
    // 1 [Y 60]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '>', { fraga: 'Talet där 25 % är 41  □  Talet där 80 % är 128' }.fraga),
        val(['<', '=', '>'], '=', { fraga: 'Talet där 19 % är 76  □  Talet där 80 % är 320' }.fraga),
        val(['<', '=', '>'], '<', { fraga: 'Talet där 30 % är 69  □  Talet där 75 % är 177' }.fraga) ]),
    // 2 [Y 60]  (ny)
    g({ rubrik: 'Vilket hela är störst?' }.rubrik, [
        val([{ alt: 'A. 75 % är 156 kr' }.alt, { alt: 'B. 14 % är 28 kr' }.alt, { alt: 'C. 40 % är 84 kr' }.alt], 'C. 40 % är 84 kr') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2A', 'mellan'), grupper: [
    // 1 [4.3 nr 50]  (dagens 7:2, dagens kod)
    g({ rubrik: 'Agnes köper ett par byxor med 40 % rabatt. Hon betalar 360 kr. Tre kompisar räknar ut vad byxorna kostade före rabatten.' }.rubrik, [
      val(['A Pella', 'B Fia', 'C Ali'], 'A Pella', { fraga: 'Vem har räknat rätt?' }.fraga) ],
      [ { fraga: 'Pella: 60 % = 360 kr, 10 % = 360/6 = 60 kr, 100 % = 10 · 60 = 600 kr' }.fraga,
        { fraga: 'Fia: 40 % = 360 kr, 10 % = 360/4 = 90 kr, 100 % = 10 · 90 = 900 kr' }.fraga,
        { fraga: 'Ali: 40 % av 360 kr = 144 kr, 360 + 144 = 504 kr' }.fraga ]),
    // 2 [4.3 Starter]  (dagens 7:7)
    g({ rubrik: '10 % av lotterna i ett lotteri ger vinst. Det är 8 lotter. Hur många lotter ger inte vinst?' }.rubrik, [
        val([{ alt: 'A 72' }.alt, { alt: 'B 80' }.alt, { alt: 'C 18' }.alt], 'A 72') ]),
    // 3 [Y 60, G 4190]  (ny)
    g({ rubrik: 'Moa har sparat 30 % av priset på en cykel. Det är 240 kr. Elias har sparat 25 % av priset på en annan cykel. Det är 205 kr. Vems cykel kostar mest?' }.rubrik, [
        val([{ alt: 'A. Moas' }.alt, { alt: 'B. Elias' }.alt, { alt: 'C. De kostar lika mycket' }.alt], 'B. Elias') ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2B', 'mellan'), grupper: [
    // 1 [4.3 nr 50]  (dagens 7:2, dagens kod)
    g({ rubrik: 'Sam köper en jacka med 20 % rabatt. Han betalar 480 kr. Tre kompisar räknar ut vad jackan kostade före rabatten.' }.rubrik, [
      val(['A Nora', 'B Vilma', 'C Elsa'], 'C Elsa', { fraga: 'Vem har räknat rätt?' }.fraga) ],
      [ { fraga: 'Nora: 20 % = 480 kr, 100 % = 5 · 480 = 2400 kr' }.fraga,
        { fraga: 'Vilma: 20 % av 480 kr = 96 kr, 480 + 96 = 576 kr' }.fraga,
        { fraga: 'Elsa: 80 % = 480 kr, 20 % = 480/4 = 120 kr, 100 % = 5 · 120 = 600 kr' }.fraga ]),
    // 2 [4.3 Starter]  (dagens 7:7)
    g({ rubrik: '20 % av lotterna i ett lotteri ger vinst. Det är 12 lotter. Hur många lotter ger inte vinst?' }.rubrik, [
        val([{ alt: 'A 60' }.alt, { alt: 'B 48' }.alt, { alt: 'C 32' }.alt], 'B 48') ]),
    // 3 [Y 60, 4.3 nr 51]  (ny)
    g({ rubrik: 'Ida har läst 60 % av sin bok. Det är 147 sidor. Omar har läst 35 % av sin bok. Det är 84 sidor. Vems bok har flest sidor?' }.rubrik, [
        val([{ alt: 'A. Idas' }.alt, { alt: 'B. Omars' }.alt, { alt: 'C. Lika många' }.alt], 'A. Idas') ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3A', 'tak'), grupper: [
    // 1 [Y 60]  (dagens 7:5, dagens kod)
    g({ rubrik: 'Tre jackor säljs med rabatt.' }.rubrik, [
      h({ fraga: 'Jacka A:' }.fraga, 20, 80, 20, E.kr), h({ fraga: 'Jacka B:' }.fraga, 30, 105, 10, E.kr), h({ fraga: 'Jacka C:' }.fraga, 10, 45, 10, E.kr),
      val(['A Jacka A', 'B Jacka B', 'C Jacka C'], 'C Jacka C', { fraga: 'Vilken jacka hade högst ordinarie pris?' }.fraga) ],
      [ { fraga: 'Jacka A: 20 % rabatt, rabatten är 80 kr.' }.fraga, { fraga: 'Jacka B: 30 % rabatt, rabatten är 105 kr.' }.fraga,
        { fraga: 'Jacka C: 10 % rabatt, rabatten är 45 kr.' }.fraga, { fraga: 'Räkna ut det ordinarie priset för varje jacka.' }.fraga ]),
    // 2 [H 5041, E 16]  (ny)
    g({ rubrik: 'Ella räknade så här: "75 % = 69 kr, 100 % = 69 + 25 = 94 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon har adderat 25 i stället för att räkna ut 25 %.' }.alt, { alt: 'C. Hon borde ha delat med 75.' }.alt], 'B. Hon har adderat 25 i stället för att räkna ut 25 %.') ]),
    // 3 [H 5041]  (ny)
    g({ rubrik: 'Vilket påstående stämmer?' }.rubrik, [
        val([{ alt: 'A. Om 90 % är 117 kr är 100 % 127 kr.' }.alt, { alt: 'B. Om 8 % är 40 kr är 100 % 500 kr.' }.alt, { alt: 'C. Om 75 % är 57 kr är 100 % 72 kr.' }.alt], 'B. Om 8 % är 40 kr är 100 % 500 kr.') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3B', 'tak'), grupper: [
    // 1 [Y 60]  (dagens 7:5, dagens kod)
    g({ rubrik: 'Tre cyklar säljs med rabatt.' }.rubrik, [
      h({ fraga: 'Cykel A:' }.fraga, 25, 350, 25, E.kr), h({ fraga: 'Cykel B:' }.fraga, 40, 440, 10, E.kr), h({ fraga: 'Cykel C:' }.fraga, 15, 195, 5, E.kr),
      val(['A Cykel A', 'B Cykel B', 'C Cykel C'], 'A Cykel A', { fraga: 'Vilken cykel hade högst ordinarie pris?' }.fraga) ],
      [ { fraga: 'Cykel A: 25 % rabatt, rabatten är 350 kr.' }.fraga, { fraga: 'Cykel B: 40 % rabatt, rabatten är 440 kr.' }.fraga,
        { fraga: 'Cykel C: 15 % rabatt, rabatten är 195 kr.' }.fraga, { fraga: 'Räkna ut det ordinarie priset för varje cykel.' }.fraga ]),
    // 2 [H 5041, E 16]  (ny)
    g({ rubrik: 'Leo räknade så här: "80 % = 52 kr, 100 % = 52 + 20 = 72 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har adderat 20 i stället för att räkna ut 20 %.' }.alt, { alt: 'B. Inget är fel.' }.alt, { alt: 'C. Han borde ha multiplicerat med 80.' }.alt], 'A. Han har adderat 20 i stället för att räkna ut 20 %.') ]),
    // 3 [H 5041]  (ny)
    g({ rubrik: 'Vilket påstående stämmer?' }.rubrik, [
        val([{ alt: 'A. Om 60 % är 39 kr är 100 % 65 kr.' }.alt, { alt: 'B. Om 16 % är 64 kr är 100 % 300 kr.' }.alt, { alt: 'C. Om 90 % är 63 kr är 100 % 72 kr.' }.alt], 'A. Om 60 % är 39 kr är 100 % 65 kr.') ])
  ] }); }
  };
}

/* ═════════════ DET HELA MED MINIRÄKNARE: dagens miniräknarblad 1–3, A och B, oförändrade, och testet (# Moment 6) ═════════════
   Svarsraden "▢ % = ▢ kr | 100 % = ▢/▢ ≈ ▢ kr" och hjälpfunktionerna ur blad-k4-d1-hela-mr.js (TYPER). */
var MR = (function(){
  var M = MRT.TYPER, g = M.g, del = M.del, rad = M.rad, ett = M.ett, val = M.val, EXAKT = M.EXAKT, TOM = M.TOM, delat = M.delat;
  function medNod(b){ return Y.medNod(LOV.miniraknare, b); }
  var T = {
    intro:  { intro: 'Hur mycket är 100 %? Använd miniräknaren.' }.intro,
    hela:   { rubrik: 'Procent i hela tal' }.rubrik,
    dec:    { rubrik: 'Procent med decimaler' }.rubrik,
    bland:  { rubrik: 'Blandat' }.rubrik,
    hk:     { fraga: 'Svara i hela kronor.' }.fraga,
    ed:     { fraga: 'Svara med en decimal.' }.fraga,
    fel:    { fraga: 'Vad är fel?' }.fraga,
    rakna:  { fraga: 'Räkna rätt.' }.fraga,
    vem:    { fraga: 'Vem har räknat rätt?' }.fraga,
    rimligt: { fraga: 'Vilket svar är rimligt för hela summan? Gör ett överslag.' }.fraga,
    mr:     { fraga: 'Räkna med miniräknaren. Svara i hela kronor.' }.fraga,
    butikA: { etikett: 'Butik A:' }.etikett, butikB: { etikett: 'Butik B:' }.etikett,
    ella:   { text: 'Ella räknar så här:' }.text, omar: { text: 'Omar räknar så här:' }.text, leo: { text: 'Leo räknar så här:' }.text
  };
  var E = { kr: 'kr', kg: 'kg', m: 'm', elever: 'elever', invanare: 'invånare', mal: 'mål', min: 'min', besokare: 'besökare',
            g: 'g', km: 'km', liter: 'liter', askadare: 'åskådare' };
  var ALT = {
    sf:     [ { alt: 'Sant' }.alt, { alt: 'Falskt' }.alt ],
    vem:    [ { alt: 'A. Ella' }.alt, { alt: 'B. Omar' }.alt, { alt: 'C. Leo' }.alt ],
    cykel:  [ { alt: 'A. Cykeln i butik A' }.alt, { alt: 'B. Cykeln i butik B' }.alt, { alt: 'C. De har samma ordinarie pris' }.alt ],
    jacka:  [ { alt: 'A. Jackan i butik A' }.alt, { alt: 'B. Jackan i butik B' }.alt, { alt: 'C. De har samma ordinarie pris' }.alt ],
    rimA:   [ { alt: 'A. 200 kr' }.alt, { alt: 'B. 1 400 kr' }.alt, { alt: 'C. 5 300 kr' }.alt, { alt: 'D. 20 000 kr' }.alt ],
    rimB:   [ { alt: 'A. 170 kr' }.alt, { alt: 'B. 690 kr' }.alt, { alt: 'C. 1 600 kr' }.alt, { alt: 'D. 29 000 kr' }.alt ],
    // Hitta felet: samma fyra fel, i olika ordning i A och B (filen: rätt svar B D A C i A, C B D A i B).
    felA:   [ { alt: 'A. Decimalformen är fel.' }.alt, { alt: 'B. Det är multiplicerat i stället för delat.' }.alt,
              { alt: 'C. Procenttalet hör till fel del (rabatten i stället för det som är kvar).' }.alt, { alt: 'D. Svaret är avrundat nedåt i stället för uppåt.' }.alt ],
    felB:   [ { alt: 'A. Procenttalet hör till fel del (rabatten i stället för det som är kvar).' }.alt, { alt: 'B. Svaret är avrundat nedåt i stället för uppåt.' }.alt,
              { alt: 'C. Det är multiplicerat i stället för delat.' }.alt, { alt: 'D. Decimalformen är fel.' }.alt ]
  };
  // "23 % är 186 kr. Svara i hela kronor." (Blad 1): frågan på bokstavens rad och raderna under (K-D).
  function b1(fraga, procent, delen, d, enhet){ return ett(procent, delen, d, enhet, null, { fraga: fraga + ' ' + (d ? T.ed : T.hk) }); }
  // Hitta felet (Blad 3 nr 8–11): a) vad är fel (A–D), b) räkna rätt.
  function hittaFelet(rubrik, rakning, alt, ratt, procent, delen, d, enhet){
    return g(rubrik, [ val(alt, alt['ABCD'.indexOf(ratt)], T.fel), ett(procent, delen, d, enhet, null, { fraga: T.rakna }) ], [rakning]);
  }
  return {
    blad: {
      /* ── BLAD 1A (dagens miniräknarblad 1A, oförändrat) ── */
      '1A': function(){ return medNod({ titel: NAMN.miniraknare, intro: T.intro, dokument: dok('miniraknare', '1A', 'golv'), grupper: [
        // [7:G exempel 22–24, 7:G 4191c, 4192, J 887–889, K 4507–4514]
        g(T.hela, [ b1({ fraga: '23 % är 186 kr.' }.fraga, 23, 186, 0, E.kr), b1({ fraga: '37 % är 94 kg.' }.fraga, 37, 94, 1, E.kg),
                    b1({ fraga: '17 % är 58 kr.' }.fraga, 17, 58, 0, E.kr), b1({ fraga: '64 % är 215 kr.' }.fraga, 64, 215, 0, E.kr),
                    b1({ fraga: '9 % är 47 m.' }.fraga, 9, 47, 1, E.m), b1({ fraga: '41 % är 307 kr.' }.fraga, 41, 307, 0, E.kr) ]),
        // [7:G 4201–4203, 7:H 5186c]
        g(T.dec, [ b1({ fraga: '4,8 % är 127 kr.' }.fraga, 4.8, 127, 0, E.kr), b1({ fraga: '18,5 % är 63 kr.' }.fraga, 18.5, 63, 0, E.kr),
                   b1({ fraga: '0,7 % är 9 kr.' }.fraga, 0.7, 9, 0, E.kr), b1({ fraga: '2,4 % är 38 kg.' }.fraga, 2.4, 38, 1, E.kg),
                   b1({ fraga: '13,6 % är 52 m.' }.fraga, 13.6, 52, 1, E.m), b1({ fraga: '6,5 % är 71 kr.' }.fraga, 6.5, 71, 0, E.kr) ]),
        // [A 65–79, J 888]
        g(T.bland, [ b1({ fraga: '29 % är 163 kr.' }.fraga, 29, 163, 0, E.kr), b1({ fraga: '8,5 % är 46 kg.' }.fraga, 8.5, 46, 1, E.kg),
                     b1({ fraga: '57 % är 212 kr.' }.fraga, 57, 212, 0, E.kr), b1({ fraga: '0,9 % är 23 kr.' }.fraga, 0.9, 23, 0, E.kr),
                     b1({ fraga: '43 % är 96 kg.' }.fraga, 43, 96, 1, E.kg), b1({ fraga: '3,5 % är 58 kr.' }.fraga, 3.5, 58, 0, E.kr),
                     b1({ fraga: '71 % är 349 kr.' }.fraga, 71, 349, 0, E.kr), b1({ fraga: '11,5 % är 37 m.' }.fraga, 11.5, 37, 1, E.m) ])
      ] }); },
      /* ── BLAD 2A (dagens miniräknarblad 2A, oförändrat) ── */
      '2A': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '2A', 'mellan'), grupper: [
        // [Y 49, 4.3 nr 43]
        g({ rubrik: '13 elever i en klass spelar ett instrument. Det är 46 % av eleverna i klassen. Hur många elever går i klassen? Svara i hela elever.' }.rubrik, [ ett(46, 13, 0, E.elever, TOM) ]),
        // [K 4521, I 2108, Y 58]
        g({ rubrik: 'Ali får 186 kr i rabatt på en jacka. Rabatten är 22 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(22, 186, 0, E.kr, TOM) ]),
        // [I 2054, J 880 (andelen, samma enhetsbyte)] — 380 g = 0,38 kg
        g({ rubrik: 'I en deg är 380 g socker. Det är 23 % av degens vikt. Hur många kilogram väger degen? Svara i kilogram med en decimal.' }.rubrik, [ ett(23, 0.38, 1, E.kg, TOM) ]),
        // [7:G 4201–4203, J 889]
        g({ rubrik: 'I en kommun är 8 476 invånare under 18 år. Det är 17,5 % av invånarna. Hur många invånare har kommunen? Svara i hela invånare.' }.rubrik, [ ett(17.5, 8476, 0, E.invanare, TOM) ]),
        // [Y 55, 4.3 nr 44]
        g({ rubrik: 'En spelare gjorde 14 mål under säsongen. Det var 31 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål.' }.rubrik, [ ett(31, 14, 0, E.mal, TOM) ]),
        // [H avs. 4 uppg. 11–12 (andelen, samma tidsbyte)] — 1 h 25 min = 85 min
        g({ rubrik: 'Rasterna under en skoldag är sammanlagt 1 timme och 25 minuter. Det är 21 % av skoldagen. Hur många minuter är skoldagen? Svara i hela minuter.' }.rubrik, [ ett(21, 85, 0, E.min, TOM) ]),
        // [K 4526, 4.3 nr 42]
        g({ rubrik: 'Rabatten på en cykel är 1 240 kr. Det är 17 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(17, 1240, 0, E.kr, TOM) ]),
        // [A 65–79, J 887–888]
        g({ rubrik: 'På en konsert var 3 872 av besökarna elever. Det var 14,5 % av besökarna. Hur många besökare var det? Svara i hela besökare.' }.rubrik, [ ett(14.5, 3872, 0, E.besokare, TOM) ]),
        // [Y 57, 7:G 4192]
        g({ rubrik: 'En hund har ätit 340 g foder. Det är 36 % av fodret i skålen. Hur många gram foder fanns i skålen? Svara i hela gram.' }.rubrik, [ ett(36, 340, 0, E.g, TOM) ]),
        // [J 880, K 4214 (andelen, samma enhetsbyte)] — 2 750 m = 2,75 km
        g({ rubrik: 'En löpare har sprungit 2 750 m. Det är 37 % av loppet. Hur långt är loppet? Svara i kilometer med en decimal.' }.rubrik, [ ett(37, 2.75, 1, E.km, TOM) ])
      ] }); },
      /* ── BLAD 3A (dagens miniräknarblad 3A, oförändrat) ── */
      '3A': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '3A', 'tak'), grupper: [
        // [J Problem 7, K 4518–4519] — kvar 100 − 38 = 62 %
        g({ rubrik: '38 % av bensinen i en tank har gått åt. Det finns 41 liter kvar. Hur många liter rymmer tanken? Svara med en decimal.' }.rubrik, [ ett(62, 41, 1, E.liter, TOM) ]),
        // [7:G 247, 251, I 2166] — kvar 100 − 23 = 77 %
        g({ rubrik: 'Efter 23 % rabatt kostar en jacka 545 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(77, 545, 0, E.kr, TOM) ]),
        // [4.3 nr 49, 51, 7:G 4204] — kvar 67 %; 2 211/0,67 = 3 300; Resten-raden krävs: 3 300 − 2 211 = 1 089
        g({ rubrik: 'En cykel kostar 2 211 kr efter rabatt. Rabatten var 33 %. Hur många kronor var rabatten? Räkna exakt.' }.rubrik, [ ett(67, 2211, EXAKT, E.kr, { rest: true }) ]),
        // [K 4521] — 915 kr mot 906 kr
        g({ rubrik: 'I butik A sparar man 247 kr med 27 % rabatt på en cykel. I butik B sparar man 281 kr med 31 % rabatt på en annan cykel. Svara i hela kronor.' }.rubrik, [
          rad([ del(27, 247, 0, E.kr, { etikett: T.butikA }), del(31, 281, 0, E.kr, { etikett: T.butikB }) ]),
          val(ALT.cykel, ALT.cykel[0], { fraga: 'Vilken cykel har högst ordinarie pris?' }.fraga, true) ]),
        // [K 4523] — 1 400 kr båda
        g({ rubrik: 'En jacka har 16 % rabatt, och man sparar 224 kr. En annan jacka har 14 % rabatt, och man sparar 196 kr. Räkna exakt.' }.rubrik, [
          rad([ del(16, 224, EXAKT, E.kr, { etikett: { etikett: 'Jacka 1:' }.etikett }), del(14, 196, EXAKT, E.kr, { etikett: { etikett: 'Jacka 2:' }.etikett }) ]),
          val(ALT.sf, ALT.sf[0], { fraga: 'Sant eller falskt? Jackorna har samma ordinarie pris.' }.fraga, true) ]),
        // [A 27, Y 56]
        g({ rubrik: '38 % av en summa är 527 kr.' }.rubrik, [ val(ALT.rimA, ALT.rimA[1], T.rimligt), ett(38, 527, 0, E.kr, null, { fraga: T.mr }) ]),
        // [4.3 nr 50]
        g({ rubrik: '17 % är 93 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, [ val(ALT.vem, ALT.vem[1], T.vem) ],
          [ T.ella + ' 0,17 · 93 = 15,81 ' + E.kg, T.omar + ' ' + delat('93', '0,17') + ' ≈ 547,1 ' + E.kg, T.leo + ' ' + delat('93', '17') + ' ≈ 5,5 ' + E.kg ]),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: '28 % är 157 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Maja räknar så här: 0,28 · 157 = 43,96 ≈ 44 kr' }.text, ALT.felA, 'B', 28, 157, 0, E.kr),
        // [författad]
        hittaFelet({ rubrik: '34 % är 89 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, { text: 'Noah räknar så här:' }.text + ' ' + delat('89', '0,34') + ' = 261,764… ≈ 261,7 ' + E.kg, ALT.felA, 'D', 34, 89, 1, E.kg),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: '6 % är 47 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Sara räknar så här:' }.text + ' ' + delat('47', '0,6') + ' = 78,333… ≈ 78 ' + E.kr, ALT.felA, 'A', 6, 47, 0, E.kr),
        // [7:E 16, K 4518] — kvar 100 − 26 = 74 %
        hittaFelet({ rubrik: 'Efter 26 % rabatt kostar ett par skor 631 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, { text: 'Leo räknar så här:' }.text + ' ' + delat('631', '0,26') + ' = 2 426,923… ≈ 2 427 ' + E.kr, ALT.felA, 'C', 74, 631, 0, E.kr),
        // [spiral blad 1, 7:G 4201]
        g({ rubrik: '7,5 % är 61 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, [ ett(7.5, 61, 0, E.kr) ])
      ] }); },
      /* ── BLAD 1B (dagens miniräknarblad 1B, oförändrat) ── */
      '1B': function(){ return medNod({ titel: NAMN.miniraknare, intro: T.intro, dokument: dok('miniraknare', '1B', 'golv'), grupper: [
        // [7:G exempel 22–24, 7:G 4191c, 4192, J 887–889, K 4507–4514]
        g(T.hela, [ b1({ fraga: '27 % är 194 kr.' }.fraga, 27, 194, 0, E.kr), b1({ fraga: '33 % är 86 kg.' }.fraga, 33, 86, 1, E.kg),
                    b1({ fraga: '19 % är 61 kr.' }.fraga, 19, 61, 0, E.kr), b1({ fraga: '68 % är 233 kr.' }.fraga, 68, 233, 0, E.kr),
                    b1({ fraga: '7 % är 53 m.' }.fraga, 7, 53, 1, E.m), b1({ fraga: '39 % är 283 kr.' }.fraga, 39, 283, 0, E.kr) ]),
        // [7:G 4201–4203, 7:H 5186c]
        g(T.dec, [ b1({ fraga: '3,6 % är 113 kr.' }.fraga, 3.6, 113, 0, E.kr), b1({ fraga: '16,5 % är 67 kr.' }.fraga, 16.5, 67, 0, E.kr),
                   b1({ fraga: '0,3 % är 11 kr.' }.fraga, 0.3, 11, 0, E.kr), b1({ fraga: '2,6 % är 43 kg.' }.fraga, 2.6, 43, 1, E.kg),
                   b1({ fraga: '14,4 % är 57 m.' }.fraga, 14.4, 57, 1, E.m), b1({ fraga: '5,5 % är 79 kr.' }.fraga, 5.5, 79, 0, E.kr) ]),
        // [A 65–79, J 888]
        g(T.bland, [ b1({ fraga: '31 % är 177 kr.' }.fraga, 31, 177, 0, E.kr), b1({ fraga: '7,5 % är 52 kg.' }.fraga, 7.5, 52, 1, E.kg),
                     b1({ fraga: '53 % är 229 kr.' }.fraga, 53, 229, 0, E.kr), b1({ fraga: '0,6 % är 17 kr.' }.fraga, 0.6, 17, 0, E.kr),
                     b1({ fraga: '47 % är 103 kg.' }.fraga, 47, 103, 1, E.kg), b1({ fraga: '4,5 % är 62 kr.' }.fraga, 4.5, 62, 0, E.kr),
                     b1({ fraga: '73 % är 367 kr.' }.fraga, 73, 367, 0, E.kr), b1({ fraga: '12,8 % är 41 m.' }.fraga, 12.8, 41, 1, E.m) ])
      ] }); },
      /* ── BLAD 2B (dagens miniräknarblad 2B, oförändrat) ── */
      '2B': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '2B', 'mellan'), grupper: [
        // [Y 49, 4.3 nr 43]
        g({ rubrik: '11 elever i en klass har en hund. Det är 39 % av eleverna i klassen. Hur många elever går i klassen? Svara i hela elever.' }.rubrik, [ ett(39, 11, 0, E.elever, TOM) ]),
        // [K 4521, I 2108, Y 58]
        g({ rubrik: 'Vera får 174 kr i rabatt på ett par skor. Rabatten är 26 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(26, 174, 0, E.kr, TOM) ]),
        // [I 2054, J 880 (andelen, samma enhetsbyte)] — 270 g = 0,27 kg
        g({ rubrik: 'I en smet är 270 g mjöl. Det är 34 % av smetens vikt. Hur många kilogram väger smeten? Svara i kilogram med en decimal.' }.rubrik, [ ett(34, 0.27, 1, E.kg, TOM) ]),
        // [7:G 4201–4203, J 889]
        g({ rubrik: 'I en kommun är 9 238 invånare över 65 år. Det är 21,5 % av invånarna. Hur många invånare har kommunen? Svara i hela invånare.' }.rubrik, [ ett(21.5, 9238, 0, E.invanare, TOM) ]),
        // [Y 55, 4.3 nr 44]
        g({ rubrik: 'En spelare gjorde 17 mål under säsongen. Det var 29 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål.' }.rubrik, [ ett(29, 17, 0, E.mal, TOM) ]),
        // [H avs. 4 uppg. 11–12 (andelen, samma tidsbyte)] — 1 h 35 min = 95 min
        g({ rubrik: 'Lektionerna i idrott är sammanlagt 1 timme och 35 minuter i veckan. Det är 7 % av skolveckan. Hur många minuter är skolveckan? Svara i hela minuter.' }.rubrik, [ ett(7, 95, 0, E.min, TOM) ]),
        // [K 4526, 4.3 nr 42]
        g({ rubrik: 'Rabatten på en dator är 1 380 kr. Det är 19 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(19, 1380, 0, E.kr, TOM) ]),
        // [A 65–79, J 887–888]
        g({ rubrik: 'På en match var 2 945 av åskådarna barn. Det var 13,5 % av åskådarna. Hur många åskådare var det? Svara i hela åskådare.' }.rubrik, [ ett(13.5, 2945, 0, E.askadare, TOM) ]),
        // [Y 57, 7:G 4192]
        g({ rubrik: 'En katt har ätit 85 g mat. Det är 41 % av maten i skålen. Hur många gram mat fanns i skålen? Svara i hela gram.' }.rubrik, [ ett(41, 85, 0, E.g, TOM) ]),
        // [J 880, K 4214 (andelen, samma enhetsbyte)] — 3 650 m = 3,65 km
        g({ rubrik: 'En cyklist har cyklat 3 650 m. Det är 43 % av sträckan. Hur lång är sträckan? Svara i kilometer med en decimal.' }.rubrik, [ ett(43, 3.65, 1, E.km, TOM) ])
      ] }); },
      /* ── BLAD 3B (dagens miniräknarblad 3B, oförändrat) ── */
      '3B': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '3B', 'tak'), grupper: [
        // [J Problem 7, K 4518–4519] — kvar 100 − 43 = 57 %
        g({ rubrik: '43 % av vattnet i en tunna har gått åt. Det finns 58 liter kvar. Hur många liter rymmer tunnan? Svara med en decimal.' }.rubrik, [ ett(57, 58, 1, E.liter, TOM) ]),
        // [7:G 247, 251, I 2166] — kvar 100 − 17 = 83 %
        g({ rubrik: 'Efter 17 % rabatt kostar en mobil 2 395 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(83, 2395, 0, E.kr, TOM) ]),
        // [4.3 nr 49, 51, 7:G 4204] — kvar 66 %; 3 102/0,66 = 4 700; Resten-raden krävs: 4 700 − 3 102 = 1 598
        g({ rubrik: 'En soffa kostar 3 102 kr efter rabatt. Rabatten var 34 %. Hur många kronor var rabatten? Räkna exakt.' }.rubrik, [ ett(66, 3102, EXAKT, E.kr, { rest: true }) ]),
        // [K 4521] — 926 kr mot 933 kr
        g({ rubrik: 'I butik A sparar man 213 kr med 23 % rabatt på en jacka. I butik B sparar man 196 kr med 21 % rabatt på en annan jacka. Svara i hela kronor.' }.rubrik, [
          rad([ del(23, 213, 0, E.kr, { etikett: T.butikA }), del(21, 196, 0, E.kr, { etikett: T.butikB }) ]),
          val(ALT.jacka, ALT.jacka[1], { fraga: 'Vilken jacka har högst ordinarie pris?' }.fraga, true) ]),
        // [K 4523] — 1 150 kr mot 1 200 kr
        g({ rubrik: 'En väska har 18 % rabatt, och man sparar 207 kr. En annan väska har 11 % rabatt, och man sparar 132 kr. Räkna exakt.' }.rubrik, [
          rad([ del(18, 207, EXAKT, E.kr, { etikett: { etikett: 'Väska 1:' }.etikett }), del(11, 132, EXAKT, E.kr, { etikett: { etikett: 'Väska 2:' }.etikett }) ]),
          val(ALT.sf, ALT.sf[1], { fraga: 'Sant eller falskt? Väskorna har samma ordinarie pris.' }.fraga, true) ]),
        // [A 27, Y 56]
        g({ rubrik: '42 % av en summa är 689 kr.' }.rubrik, [ val(ALT.rimB, ALT.rimB[2], T.rimligt), ett(42, 689, 0, E.kr, null, { fraga: T.mr }) ]),
        // [4.3 nr 50]
        g({ rubrik: '23 % är 117 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, [ val(ALT.vem, ALT.vem[2], T.vem) ],
          [ T.ella + ' ' + delat('117', '23') + ' ≈ 5,1 ' + E.kg, T.omar + ' 0,23 · 117 = 26,91 ' + E.kg, T.leo + ' ' + delat('117', '0,23') + ' ≈ 508,7 ' + E.kg ]),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: '27 % är 163 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Elias räknar så här: 0,27 · 163 = 44,01 ≈ 44 kr' }.text, ALT.felB, 'C', 27, 163, 0, E.kr),
        // [författad]
        hittaFelet({ rubrik: '36 % är 95 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, { text: 'Ida räknar så här:' }.text + ' ' + delat('95', '0,36') + ' = 263,888… ≈ 263,8 ' + E.kg, ALT.felB, 'B', 36, 95, 1, E.kg),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: '9 % är 53 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Kim räknar så här:' }.text + ' ' + delat('53', '0,9') + ' = 58,888… ≈ 59 ' + E.kr, ALT.felB, 'D', 9, 53, 0, E.kr),
        // [7:E 16, K 4518] — kvar 100 − 28 = 72 %
        hittaFelet({ rubrik: 'Efter 28 % rabatt kostar en jacka 587 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, { text: 'Vera räknar så här:' }.text + ' ' + delat('587', '0,28') + ' = 2 096,428… ≈ 2 096 ' + E.kr, ALT.felB, 'A', 72, 587, 0, E.kr),
        // [spiral blad 1, 7:G 4201]
        g({ rubrik: '5,5 % är 47 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, [ ett(5.5, 47, 0, E.kr) ])
      ] }); }
    },
    test: function(){ return medNod({ titel: NAMN.miniraknare + ', ' + TESTNAMN.test, grupper: [
      // 1 [Blad 1] — 146 / 0,27 = 540,740… ≈ 541 kr
      g({ rubrik: '27 % är 146 kr. Hur mycket är 100 %? Svara i hela kronor. Använd miniräknaren.' }.rubrik, [ ett(27, 146, 0, E.kr) ]),
      // 2 [Blad 1] — 83 / 0,065 = 1 276,923… ≈ 1 277 kr
      g({ rubrik: '6,5 % är 83 kr. Hur mycket är 100 %? Svara i hela kronor. Använd miniräknaren.' }.rubrik, [ ett(6.5, 83, 0, E.kr) ]),
      // 3 [Blad 2] — 17 / 0,23 = 73,913… ≈ 74 elever (Resten-raden tom)
      g({ rubrik: '17 elever i en årskurs har glasögon. Det är 23 % av eleverna. Hur många elever går i årskursen? Svara i hela elever. Använd miniräknaren.' }.rubrik, [
        ett(23, 17, 0, E.elever, TOM) ]),
      // 4 [Blad 3] — 63 / 0,18 = 350 och 49 / 0,14 = 350: C (=); två delar på en rad som Butik A/B, räknat exakt
      g({ rubrik: 'Räkna exakt. Sätt sedan ut rätt tecken. Använd miniräknaren.' }.rubrik, [
        rad([ del(18, 63, EXAKT, null, { etikett: { etikett: 'Vänster:' }.etikett }), del(14, 49, EXAKT, null, { etikett: { etikett: 'Höger:' }.etikett }) ],
            { fraga: { fraga: 'Talet där 18 % är 63  ▢  Talet där 14 % är 49' }.fraga }),
        val([{ alt: 'A. <' }.alt, { alt: 'B. >' }.alt, { alt: 'C. =' }.alt], 'C. =', null, true) ])
    ] }); }
  };
})();

/* ═════════════ TESTEN: "<Momentet>, Test 1" (moment 1–5 huvudräkning, moment 6 med miniräknare) ═════════════ */
var TEST = {
  'helaenprocent1': function(){ return Y.medNod(LOV.enprocent, { titel: NAMN.enprocent + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1a)
    g({ rubrik: '7 % är 35 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 7, 35, 1, E.kr) ]),
    // 2 [Blad 2]  (dagens T2)
    g({ rubrik: '9 % av eleverna på en skola spelar i skolorkestern. Det är 27 elever. Hur många elever går på skolan?' }.rubrik, [
        h(null, 9, 27, 1, E.elever) ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: 'Talet där 9 % är 90  □  Talet där 6 % är 72' }.fraga) ])
  ] }); },
  'helatioprocent1': function(){ return Y.medNod(LOV.tioprocent, { titel: NAMN.tioprocent + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1b)
    g({ rubrik: '40 % är 88 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 40, 88, 10, E.kr) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: '90 % av platserna på en buss är upptagna. Det är 54 platser. Hur många platser har bussen?' }.rubrik, [
        h(null, 90, 54, 10, E.platser) ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: 'Talet där 30 % är 75  □  Talet där 70 % är 175' }.fraga) ])
  ] }); },
  'helabrak1': function(){ return Y.medNod(LOV.brak, { titel: NAMN.brak + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1c)
    g({ rubrik: '75 % är 48 kr. Hur mycket är 100 %?' }.rubrik, [
        h(null, 75, 48, 25, E.kr) ]),
    // 2 [Blad 2]  (dagens T3)
    g({ rubrik: 'Emil har sprungit 60 % av ett lopp. Det är 9 km. Hur långt är loppet?' }.rubrik, [
        h(null, 60, 9, 20, E.km) ]),
    // 3 [Blad 2]  (dagens T4)
    g({ rubrik: 'En lampa säljs med 20 % rabatt. Rabatten är 46 kr. Vad är det ordinarie priset?' }.rubrik, [
        h(null, 20, 46, 20, E.kr) ]),
    // 4 [Blad 2]  (dagens T6)
    g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [
        fig(AN.delStrip(10, [], { hel: 45, text: { etikett: '36 m' }.etikett, skala: true })),
        h(null, 45, 36, 5, E.m) ]),
    // 5 [Blad 3]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: 'Talet där 75 % är 63  □  Talet där 60 % är 51' }.fraga) ])
  ] }); },
  'hela1': function(){ return Y.medNod(LOV.lastal, { titel: NAMN.lastal + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T5)
    g({ rubrik: '35 % av sidorna i en tidning är reklam. Det är 14 sidor. Hur många sidor är inte reklam?' }.rubrik, [
        rest(h(null, 35, 14, 5, E.sidor)) ]),
    // 2 [Blad 1]  (dagens T8)
    g({ rubrik: '30 % av eleverna i en klubb spelar fotboll. Det är 120 elever. Hur många elever spelar inte fotboll?' }.rubrik, [
        val([{ alt: 'A 36' }.alt, { alt: 'B 180' }.alt, { alt: 'C 280' }.alt, { alt: 'D 400' }.alt], 'C 280') ]),
    // 3 [Blad 3]  (ny) — 135 + 45 = 180 kr. i huvudet
    g({ rubrik: 'Noah har sparat 135 kr och får 45 kr till av sin moster. Då har han sparat 60 % av priset på en skateboard. Vad kostar skateboarden?' }.rubrik, [
        h(null, 60, 180, 20, E.kr) ])
  ] }); },
  'helajamfor1': function(){ return Y.medNod(LOV.jamfor, { titel: NAMN.jamfor + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T7)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '>', { fraga: 'Talet där 10 % är 13  □  Talet där 25 % är 32' }.fraga) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: 'Sara har betalat 20 % av en resa. Det är 110 kr. Liam har betalat 13 % av en annan resa. Det är 65 kr. Vems resa kostar mest?' }.rubrik, [
        val([{ alt: 'A. Saras' }.alt, { alt: 'B. Liams' }.alt, { alt: 'C. De kostar lika mycket' }.alt], 'A. Saras') ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Noah räknade så här: "60 % = 57 kr, 20 % = 57/2 = 28,5 kr, 100 % = 5 · 28,5 = 142,5 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han borde ha delat med 3, eftersom 60 % är 3 gånger 20 %.' }.alt, { alt: 'B. Inget är fel.' }.alt, { alt: 'C. Han borde ha multiplicerat med 3.' }.alt], 'A. Han borde ha delat med 3, eftersom 60 % är 3 gånger 20 %.') ])
  ] }); },
  'helamr1': function(){ return MR.test(); }
};
var TESTER = MID.map(function(mid){
  return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] };
});

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv. ── */
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){
    var bl = B[nyckel]();
    bl.grupper.forEach(function(gr, i){
      if(gr.logg !== LOV[mid]) throw new Error('blad-k4-hela-moment: ' + NAMN[mid] + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har fel löv');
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

/* ── SPÄRRENS GAMLA NYCKLAR → de nya momentens Blad 3, generöst, bara tillägg. k4d1/hela (sju blad): en gammal nyckel
   n (Blad n öppet, bladet före klart) öppnar Blad 3 i varje moment vars innehåll började i de gamla bladen före n:
   "p % är x" i blad 1 (1 %-steget, 10 %-steget, Procent som bråk), lästalen med det som är kvar i blad 3 (Lästal).
   Jämföra och hitta felet hade bara gamla blad 7 (nr 2, 5, 7), som ingen nyckel visar klart; generöst öppnar n = 7
   (blad 7 nått) dess Blad 3. k4d1/hela_mr (samma tre blad) blir samma nyckel i Det hela med miniräknare. ── */
var OVERSATT = [ { fran: 2, moment: 'enprocent' }, { fran: 2, moment: 'tioprocent' }, { fran: 2, moment: 'brak' },
                 { fran: 4, moment: 'lastal' }, { fran: 7, moment: 'jamfor' } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    var hogst = 0;
    for(var n = 2; n <= 7; n++) if(ls.getItem('k4d1_naddNiva' + n + '_hela') === '1') hogst = n;
    OVERSATT.forEach(function(o){
      if(hogst < o.fran) return;
      var ny = 'k4d1_naddNiva3_' + ID[o.moment];
      if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
    });
    for(var k = 2; k <= 3; k++){
      if(ls.getItem('k4d1_naddNiva' + k + '_hela_mr') !== '1') continue;
      var nyk = 'k4d1_naddNiva' + k + '_' + ID.miniraknare;
      if(ls.getItem(nyk) !== '1') ls.setItem(nyk, '1');
    }
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: ?moment=hela&blad=<n><v> → momentet och bladet där de flesta av det gamla bladets uppgifter
   (deluppgifterna i blad 1 och 2) står nu (innehållsfilen, "Flyttat" och tabellen): blad 1 (8 av 20 deluppgifter) och
   blad 2 (6 av 12) → Procent som bråk Blad 1; blad 3 (3 av 12, lika många i Procent som bråk Blad 2 och Lästal Blad 1)
   → 10 %-steget Blad 2, det första momentet; blad 4 (3 av 14, lika många i 10 %-steget Blad 2) → 1 %-steget Blad 2;
   blad 5 (5 av 14) → Procent som bråk Blad 2; blad 6 (7 av 8) → Lästal Blad 3; blad 7 (4 av 8) → Procent som bråk
   Blad 3. ?moment=hela_mr&blad=<n><v> → Det hela med miniräknare, samma blad (bladen är oförändrade). ── */
var GAMLA = { 1: { moment: ID.brak, blad: 1 }, 2: { moment: ID.brak, blad: 1 }, 3: { moment: ID.tioprocent, blad: 2 },
              4: { moment: ID.enprocent, blad: 2 }, 5: { moment: ID.brak, blad: 2 }, 6: { moment: ID.lastal, blad: 3 },
              7: { moment: ID.brak, blad: 3 } };
var GAMLA_MR = { 1: { moment: ID.miniraknare, blad: 1 }, 2: { moment: ID.miniraknare, blad: 2 }, 3: { moment: ID.miniraknare, blad: 3 } };
function gammalAdress(blad, mr){
  var tab = mr ? GAMLA_MR : GAMLA;
  var m = /^(\d)([AB])?$/i.exec(String(blad || '')) || [];
  var g0 = tab[m[1]] || tab[1];
  return { moment: g0.moment, blad: g0.blad + (m[2] || 'A').toUpperCase() };
}

W.BLAD_K4_HE_ENPROCENT   = moment('enprocent', bladen_enprocent());
W.BLAD_K4_HE_TIOPROCENT  = moment('tioprocent', bladen_tioprocent());
W.BLAD_K4_HE_BRAK        = moment('brak', bladen_brak());
W.BLAD_K4_HE_LASTAL      = moment('lastal', bladen_lastal());
W.BLAD_K4_HE_JAMFOR      = moment('jamfor', bladen_jamfor());
W.BLAD_K4_HE_MINIRAKNARE = moment('miniraknare', MR.blad);
W.BLAD_K4_HE = {
  ID: ID, LOV: LOV, NAMN: NAMN, METOD_LOV: METOD_LOV,
  momenten: function(){ return [W.BLAD_K4_HE_ENPROCENT, W.BLAD_K4_HE_TIOPROCENT, W.BLAD_K4_HE_BRAK, W.BLAD_K4_HE_LASTAL,
                                W.BLAD_K4_HE_JAMFOR, W.BLAD_K4_HE_MINIRAKNARE]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, GAMLA_MR: GAMLA_MR, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
