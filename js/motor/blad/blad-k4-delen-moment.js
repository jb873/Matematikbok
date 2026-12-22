/* blad-k4-delen-moment.js — DELEN I K1-FORMATET (åk 7, kapitel 4 Procent, avsnitt 3). Order Joachim 2026-12-22,
   "Bygg om Delen och Det hela i k1-formatet", som Andelen (blad-k4-andelen-moment.js): sex moment, ett löv per moment,
   Blad 1–3 i A och B och "<Momentet>, Test 1".
     1 %-steget              (moment-id de-enprocent)    lövet proc-delenenprocent:rakna (nytt)    kärna i åk 7
     10 %-steget             (moment-id de-tioprocent)   lövet proc-delentioprocent:rakna (nytt)   kärna i åk 7
     Procent som bråk        (moment-id de-brak)         lövet proc-delenbrak:rakna (nytt)         kärna i åk 7
     Lästal                  (moment-id de-lastal)       lövet proc-delen:rakna (finns; pluggen inför slutprovet i åk 8
                                                          loggar dit)                              kärna i åk 7
     Jämföra och hitta felet (moment-id de-jamfor)       lövet proc-delenjamfor:rakna (nytt)       kärna i åk 7
     Delen med miniräknare   (moment-id de-miniraknare)  lövet proc-delenmr:rakna (nytt)           F i åk 7, kärna i
                                                          åk 8: åttans moment 3 (ak8/k3/d3-miniraknare) länkar hit
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Stöd: Byta form står först på momentsidan, aldrig låst.
   INNEHÅLLET: doc/innehall/ak7-procent-delen-k1.md (procentchatten, kontrollräknad av ramverkschatten 2026-12-22),
   ordagrant: uppgifterna, facit och svarsraderna. Moment 1–5 är byggda ur innehållsfilen (kommentaren säger varifrån
   uppgiften kommer, "dagens n:k" = dagens blad n uppgift k, "T3" dagens test uppgift 3, hakparentesen är förlagan):
   stegradens det hela, steg och enheter är facitvägens; figurerna och tabellen är dagens kod. Varje flyttad uppgift har
   samma rader som dagens. Miniräknarbladen (moment 6) är dagens blad 1–3 i A och B, oförändrade; lövet och namnet är
   momentets. Ändra innehållsfilen först, sedan här. blad-k4-d1-delen.js och blad-k4-d1-delen-mr.js bär sedan
   2026-12-22 bara svarsradernas byggare (TYPER).
   SVARSRADERNA är dagens, inga nya radtyper: stegraden "100 % = ▢ | ▢ % = ▢/▢ = ▢ | ▢ % = ▢ · ▢ = ▢" (eleven väljer
   steget; facit visar facitvägen), bråkraden i Procent som bråk Blad 1 uppgift 1, tvåstegsraden (helheterna och
   kombinationen) i Lästal Blad 3 och testet, valrutan för tecken, flerval och sant eller falskt (dagens blad 7 nr 3 är
   fyra påståenden med Sant och Falskt, som i Procentenheter); i miniräknarmomentet Delens rad med miniräknare.
   SPÄRREN: NivaRad per moment (k4d1_naddNiva<n>_de-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor
   på Blad 2. DE GAMLA NYCKLARNA översätts generöst när filen laddas, bara tillägg (OVERSATT nedan).
   DE GAMLA ADRESSERNA (?moment=delen&blad=<n><v>, ?moment=delen_mr&blad=<n><v>): GAMLA ger momentet och bladet där
   de flesta av det gamla bladets uppgifter står nu (uppgiftssidan leder dit, med varianten, ?ar= och ?retur=).
   Testen ("delen1", samma id som förut och nytt innehåll: Lästal; "delenenprocent1", "delentioprocent1", "delenbrak1",
   "delenjamfor1", "delenmr1") listas också i blad-k4-d1-test.js (uppgiftssidans ?test=).
   Metodträningen ur blad-k4-d1-metod.js: D1 1 %-steget; D2, D6b och D7b 10 %-steget; D3, D6 och D7c Procent som bråk;
   D4 och D5 Lästal; D7 Jämföra och hitta felet (D6 och D7 fördelade efter steget, som innehållsfilen); varje bank
   loggar på sitt moments löv. Miniräknarmomentet har ingen metodträning. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var P = W.BLAD_K4_D1_PROCENT, DT = W.BLAD_K4_D1_DELEN, MRT = W.BLAD_K4_D1_DELEN_MR;
if(!P || !DT || !MRT) return;
var Y = P.TYPER, AN = W.SvgAndel, AF = W.SvgAlgebraFigur;
var st = DT.TYPER.st, br = DT.TYPER.br, hel = DT.TYPER.hel, tva = DT.TYPER.tva, val = DT.TYPER.val;
function g(rubrik, rader){ return Y.g(rubrik, rader); }
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  enprocent:   { titel: '1 %-steget' }.titel,
  tioprocent:  { titel: '10 %-steget' }.titel,
  brak:        { titel: 'Procent som bråk' }.titel,
  lastal:      { titel: 'Lästal' }.titel,
  jamfor:      { titel: 'Jämföra och hitta felet' }.titel,
  miniraknare: { titel: 'Delen med miniräknare' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var I = { hur: { intro: 'Hur mycket är …' }.intro };
var MID = ['enprocent', 'tioprocent', 'brak', 'lastal', 'jamfor', 'miniraknare'];
var LOV = { enprocent: 'proc-delenenprocent:rakna', tioprocent: 'proc-delentioprocent:rakna', brak: 'proc-delenbrak:rakna',
            lastal: 'proc-delen:rakna', jamfor: 'proc-delenjamfor:rakna', miniraknare: 'proc-delenmr:rakna' };
var ID = { enprocent: 'de-enprocent', tioprocent: 'de-tioprocent', brak: 'de-brak', lastal: 'de-lastal', jamfor: 'de-jamfor',
           miniraknare: 'de-miniraknare' };
var TESTID = { enprocent: 'delenenprocent1', tioprocent: 'delentioprocent1', brak: 'delenbrak1', lastal: 'delen1',
               jamfor: 'delenjamfor1', miniraknare: 'delenmr1' };
var ROLL = { miniraknare: 'fordjupning' };   // övriga: kärna i åk 7
var METOD_LOV = { enprocent: ['D1'], tioprocent: ['D2', 'D6b', 'D7b'], brak: ['D3', 'D6', 'D7c'], lastal: ['D4', 'D5'],
                  jamfor: ['D7'], miniraknare: [] };
var METOD = { enprocent: 'Delen: 100 %, 1 %-steget och faktorn', tioprocent: 'Delen: 100 %, 10 %-steget och faktorn',
              brak: 'Delen: procenttalet som bråk, eller steget och faktorn', lastal: 'Delen: 100 %, steget och faktorn',
              jamfor: 'Delen: jämföra delar och hitta felet', miniraknare: 'Delen = procenttalet i decimalform · det hela, med miniräknare' };
function dok(mid, blad, tak){
  return { del: 'Del 1 Procent', moment: NAMN[mid], blad: blad, arskurs: 7, roll: ROLL[mid] === 'fordjupning' ? 'fördjupning' : 'kärna',
           metod: METOD[mid], takregel: tak, kalla: 'doc/innehall/ak7-procent-delen-k1.md' };
}
var E = { barn: 'barn', besokare: 'besökare', bjorkar: 'björkar', bocker: 'böcker', ekar: 'ekar', elever: 'elever', g: 'g', koppar: 'koppar', kr: 'kr', l: 'l', lampor: 'lampor', m: 'm', mal: 'mål', min: 'min', ml: 'ml', mm: 'mm', mossor: 'mössor', platser: 'platser', rutor: 'rutor', sidor: 'sidor', trad: 'träd', vantar: 'vantar' };

/* ═════════════ ENPROCENT: BLAD 1–3, A OCH B (innehållsfilen, # Moment 1) ═════════════ */
function bladen_enprocent(){
  function medNod(b){ return Y.medNod(LOV.enprocent, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.enprocent, intro: I.hur, dokument: dok('enprocent', '1A', 'golv'), grupper: [
    // 1 [G 4151, G 4154, H 5106]  (dagens 1:1)
    g({ rubrik: '1 %' }.rubrik, [
        st({ fraga: '7 % av 400 kr?' }.fraga, 400, 7, 1, E.kr),
        st({ fraga: '3 % av 900 kr?' }.fraga, 900, 3, 1, E.kr),
        st({ fraga: '6 % av 800 kr?' }.fraga, 800, 6, 1, E.kr),
        st({ fraga: '9 % av 500 kr?' }.fraga, 500, 9, 1, E.kr) ]),
    // 2 [G 4153–4155, H 5108, H 5187]  (dagens 1:4a, 1:4d, 1:4f, 2:1a, 2:1d, 2:1g, 2:1j, 2:1l)
    g({ rubrik: 'Hur mycket är …' }.rubrik, [
        st({ fraga: '5 % av 700 kr?' }.fraga, 700, 5, 1, E.kr),
        st({ fraga: '4 % av 1 200 kr?' }.fraga, 1200, 4, 1, E.kr),
        st({ fraga: '12 % av 300 kr?' }.fraga, 300, 12, 1, E.kr),
        st({ fraga: '8 % av 300 kr?' }.fraga, 300, 8, 1, E.kr),
        st({ fraga: '3 % av 800 kr?' }.fraga, 800, 3, 1, E.kr),
        st({ fraga: '11 % av 400 kr?' }.fraga, 400, 11, 1, E.kr),
        st({ fraga: '7 % av 1 100 kr?' }.fraga, 1100, 7, 1, E.kr),
        st({ fraga: '9 % av 600 kr?' }.fraga, 600, 9, 1, E.kr) ]),
    // 3 [G 4154]  (dagens 4:11)
    g({ rubrik: 'Hur mycket är 8 % av 600 kr?' }.rubrik, [
        st(null, 600, 8, 1, E.kr) ]),
    // 4 [G 4151]  (dagens 4:12)
    g({ rubrik: 'Hur mycket är 9 % av 700 kr?' }.rubrik, [
        st(null, 700, 9, 1, E.kr) ]),
    // 5 [H 5106]  (dagens 5:12)
    g({ rubrik: 'Hur mycket är 6 % av 900 kr?' }.rubrik, [
        st(null, 900, 6, 1, E.kr) ]),
    // 6 [H 5108]  (dagens 6:10)
    g({ rubrik: 'Hur mycket är 12 % av 500 kr?' }.rubrik, [
        st(null, 500, 12, 1, E.kr) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.enprocent, intro: I.hur, dokument: dok('enprocent', '1B', 'golv'), grupper: [
    // 1 [G 4151, G 4154, H 5106]  (dagens 1:1)
    g({ rubrik: '1 %' }.rubrik, [
        st({ fraga: '8 % av 1 100 kr?' }.fraga, 1100, 8, 1, E.kr),
        st({ fraga: '7 % av 1 200 kr?' }.fraga, 1200, 7, 1, E.kr),
        st({ fraga: '9 % av 800 kr?' }.fraga, 800, 9, 1, E.kr),
        st({ fraga: '11 % av 700 kr?' }.fraga, 700, 11, 1, E.kr) ]),
    // 2 [G 4153–4155, H 5108, H 5187]  (dagens 1:4a, 1:4d, 1:4f, 2:1a, 2:1d, 2:1g, 2:1j, 2:1l)
    g({ rubrik: 'Hur mycket är …' }.rubrik, [
        st({ fraga: '5 % av 900 kr?' }.fraga, 900, 5, 1, E.kr),
        st({ fraga: '3 % av 1 200 kr?' }.fraga, 1200, 3, 1, E.kr),
        st({ fraga: '13 % av 400 kr?' }.fraga, 400, 13, 1, E.kr),
        st({ fraga: '9 % av 400 kr?' }.fraga, 400, 9, 1, E.kr),
        st({ fraga: '6 % av 500 kr?' }.fraga, 500, 6, 1, E.kr),
        st({ fraga: '12 % av 600 kr?' }.fraga, 600, 12, 1, E.kr),
        st({ fraga: '8 % av 1 200 kr?' }.fraga, 1200, 8, 1, E.kr),
        st({ fraga: '11 % av 500 kr?' }.fraga, 500, 11, 1, E.kr) ]),
    // 3 [G 4154]  (dagens 4:11)
    g({ rubrik: 'Hur mycket är 7 % av 900 kr?' }.rubrik, [
        st(null, 900, 7, 1, E.kr) ]),
    // 4 [G 4151]  (dagens 4:12)
    g({ rubrik: 'Hur mycket är 12 % av 800 kr?' }.rubrik, [
        st(null, 800, 12, 1, E.kr) ]),
    // 5 [H 5106]  (dagens 5:12)
    g({ rubrik: 'Hur mycket är 6 % av 1 100 kr?' }.rubrik, [
        st(null, 1100, 6, 1, E.kr) ]),
    // 6 [H 5108]  (dagens 6:10)
    g({ rubrik: 'Hur mycket är 14 % av 600 kr?' }.rubrik, [
        st(null, 600, 14, 1, E.kr) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '2A', 'mellan'), grupper: [
    // 1 [G 4156]  (dagens 3:1)
    g({ rubrik: 'På en skola går 600 elever. 7 % av eleverna spelar i skolans orkester. Hur många elever spelar i orkestern?' }.rubrik, [
        st(null, 600, 7, 1, E.elever) ]),
    // 2 [G 4156, H 5112]  (dagens 4:1)
    g({ rubrik: 'En konsert hade 800 besökare. 6 % av besökarna var barn. Hur många barn var på konserten?' }.rubrik, [
        st(null, 800, 6, 1, E.besokare, E.barn) ]),
    // 3 [H 5119]  (dagens 5:1)
    g({ rubrik: 'I en skog finns 1 100 träd. 3 % av träden är ekar. Hur många ekar finns i skogen?' }.rubrik, [
        st(null, 1100, 3, 1, E.trad, E.ekar) ]),
    // 4 [G 4158, H 5116]  (dagens 5:4)
    g({ rubrik: 'En cykel kostar 2 400 kr. Rabatten är 15 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 2400, 15, 1, E.kr) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '2B', 'mellan'), grupper: [
    // 1 [G 4156]  (dagens 3:1)
    g({ rubrik: 'På en skola går 800 elever. 4 % av eleverna är med i skolans schackklubb. Hur många elever är med i schackklubben?' }.rubrik, [
        st(null, 800, 4, 1, E.elever) ]),
    // 2 [G 4156, H 5112]  (dagens 4:1)
    g({ rubrik: 'En festival hade 1 200 besökare. 9 % av besökarna var barn. Hur många barn var på festivalen?' }.rubrik, [
        st(null, 1200, 9, 1, E.besokare, E.barn) ]),
    // 3 [H 5119]  (dagens 5:1)
    g({ rubrik: 'I en skog finns 1 300 träd. 4 % av träden är björkar. Hur många björkar finns i skogen?' }.rubrik, [
        st(null, 1300, 4, 1, E.trad, E.bjorkar) ]),
    // 4 [G 4158, H 5116]  (dagens 5:4)
    g({ rubrik: 'En tv kostar 3 600 kr. Rabatten är 15 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 3600, 15, 1, E.kr) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '3A', 'tak'), grupper: [
    // 1 [H 5113]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: '3 % av 700  □  7 % av 300' }.fraga),
        val(['<', '=', '>'], '<', { fraga: '6 % av 600  □  4 % av 1 100' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '9 % av 200  □  3 % av 500' }.fraga) ]),
    // 2 [H 5113]  (ny)
    g({ rubrik: 'Vilket är störst?' }.rubrik, [
        val([{ alt: 'A. 17 % av 200' }.alt, { alt: 'B. 11 % av 300' }.alt, { alt: 'C. 18 % av 200' }.alt], 'C. 18 % av 200') ]),
    // 3 [H 5041, E 16]  (dagens 7:4)
    g({ rubrik: 'Ida räknade ut 30 % av 400 kr så här: "1 % = 400/100 = 4, 30 % = 30 + 4 = 34 kr".' }.rubrik, [
        val([{ alt: 'A. Hon har adderat i stället för att multiplicera.' }.alt, { alt: 'B. Hon har delat med fel tal.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Hon har adderat i stället för att multiplicera.', { fraga: 'Vad är fel?' }.fraga),
        val([{ alt: 'A. 34 kr' }.alt, { alt: 'B. 120 kr' }.alt, { alt: 'C. 12 kr' }.alt], 'B. 120 kr', { fraga: 'Hur mycket är 30 % av 400 kr?' }.fraga) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.enprocent, dokument: dok('enprocent', '3B', 'tak'), grupper: [
    // 1 [H 5113]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: '3 % av 400  □  4 % av 300' }.fraga),
        val(['<', '=', '>'], '<', { fraga: '2 % av 800  □  3 % av 600' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '5 % av 500  □  2 % av 1 200' }.fraga) ]),
    // 2 [H 5113]  (ny)
    g({ rubrik: 'Vilket är störst?' }.rubrik, [
        val([{ alt: 'A. 17 % av 300' }.alt, { alt: 'B. 14 % av 400' }.alt, { alt: 'C. 5 % av 1 100' }.alt], 'B. 14 % av 400') ]),
    // 3 [H 5041, E 16]  (dagens 7:4)
    g({ rubrik: 'Elsa räknade ut 8 % av 900 kr så här: "1 % = 900/100 = 9, 8 % = 8 + 9 = 17 kr".' }.rubrik, [
        val([{ alt: 'A. Hon har adderat i stället för att multiplicera.' }.alt, { alt: 'B. Hon har delat med fel tal.' }.alt, { alt: 'C. Inget är fel.' }.alt], 'A. Hon har adderat i stället för att multiplicera.', { fraga: 'Vad är fel?' }.fraga),
        val([{ alt: 'A. 17 kr' }.alt, { alt: 'B. 72 kr' }.alt, { alt: 'C. 7,2 kr' }.alt], 'B. 72 kr', { fraga: 'Hur mycket är 8 % av 900 kr?' }.fraga) ])
  ] }); }
  };
}

/* ═════════════ TIOPROCENT: BLAD 1–3, A OCH B (innehållsfilen, # Moment 2) ═════════════ */
function bladen_tioprocent(){
  function medNod(b){ return Y.medNod(LOV.tioprocent, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.tioprocent, intro: I.hur, dokument: dok('tioprocent', '1A', 'golv'), grupper: [
    // 1 [G 4152, H 5107, H 5109]  (dagens 1:2)
    g({ rubrik: '10 %' }.rubrik, [
        st({ fraga: '40 % av 300 kr?' }.fraga, 300, 40, 10, E.kr),
        st({ fraga: '70 % av 500 kr?' }.fraga, 500, 70, 10, E.kr),
        st({ fraga: '30 % av 900 kr?' }.fraga, 900, 30, 10, E.kr),
        st({ fraga: '60 % av 1 200 kr?' }.fraga, 1200, 60, 10, E.kr) ]),
    // 2 [G 4153–4155, H 5108, H 5187]  (dagens 1:4b, 1:4e, 2:1b, 2:1e, 2:1h, 2:1k)
    g({ rubrik: 'Hur mycket är …' }.rubrik, [
        st({ fraga: '20 % av 1 100 kr?' }.fraga, 1100, 20, 10, E.kr),
        st({ fraga: '90 % av 400 kr?' }.fraga, 400, 90, 10, E.kr),
        st({ fraga: '60 % av 700 kr?' }.fraga, 700, 60, 10, E.kr),
        st({ fraga: '20 % av 450 kr?' }.fraga, 450, 20, 10, E.kr),
        st({ fraga: '40 % av 900 kr?' }.fraga, 900, 40, 10, E.kr),
        st({ fraga: '70 % av 900 kr?' }.fraga, 900, 70, 10, E.kr) ]),
    // 3 [H 5109]  (dagens 5:13)
    g({ rubrik: 'Hur mycket är 80 % av 500 kr?' }.rubrik, [
        st(null, 500, 80, 10, E.kr) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.tioprocent, intro: I.hur, dokument: dok('tioprocent', '1B', 'golv'), grupper: [
    // 1 [G 4152, H 5107, H 5109]  (dagens 1:2)
    g({ rubrik: '10 %' }.rubrik, [
        st({ fraga: '30 % av 700 kr?' }.fraga, 700, 30, 10, E.kr),
        st({ fraga: '80 % av 600 kr?' }.fraga, 600, 80, 10, E.kr),
        st({ fraga: '70 % av 1 100 kr?' }.fraga, 1100, 70, 10, E.kr),
        st({ fraga: '90 % av 1 200 kr?' }.fraga, 1200, 90, 10, E.kr) ]),
    // 2 [G 4153–4155, H 5108, H 5187]  (dagens 1:4b, 1:4e, 2:1b, 2:1e, 2:1h, 2:1k)
    g({ rubrik: 'Hur mycket är …' }.rubrik, [
        st({ fraga: '20 % av 800 kr?' }.fraga, 800, 20, 10, E.kr),
        st({ fraga: '80 % av 700 kr?' }.fraga, 700, 80, 10, E.kr),
        st({ fraga: '40 % av 1 300 kr?' }.fraga, 1300, 40, 10, E.kr),
        st({ fraga: '20 % av 750 kr?' }.fraga, 750, 20, 10, E.kr),
        st({ fraga: '60 % av 1 400 kr?' }.fraga, 1400, 60, 10, E.kr),
        st({ fraga: '90 % av 700 kr?' }.fraga, 700, 90, 10, E.kr) ]),
    // 3 [H 5109]  (dagens 5:13)
    g({ rubrik: 'Hur mycket är 70 % av 400 kr?' }.rubrik, [
        st(null, 400, 70, 10, E.kr) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '2A', 'mellan'), grupper: [
    // 1 [H 5189]  (dagens 3:5)
    g({ rubrik: 'En cykel kostar 3 000 kr. Alex har sparat 30 % av priset. Hur mycket har han sparat?' }.rubrik, [
        st(null, 3000, 30, 10, E.kr) ]),
    // 2 [G 4158]  (dagens 3:10)
    g({ rubrik: 'Ett par skor kostar 650 kr. Rabatten är 20 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 650, 20, 10, E.kr) ]),
    // 3 [G 4158]  (dagens 4:4)
    g({ rubrik: 'Ett spel kostar 450 kr. Rabatten är 30 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 450, 30, 10, E.kr) ]),
    // 4 [H 5189]  (dagens 4:5)
    g({ rubrik: 'Ett spel kostar 500 kr. Mamma betalar 40 % av priset. Hur mycket betalar mamma?' }.rubrik, [
        st(null, 500, 40, 10, E.kr) ]),
    // 5 [G 4157]  (dagens 4:10)
    g({ rubrik: 'En klass samlade in 700 kr. 40 % av pengarna gick till en klassfest. Hur mycket gick till klassfesten?' }.rubrik, [
        st(null, 700, 40, 10, E.kr) ]),
    // 6 [G 4157]  (dagens 5:5)
    g({ rubrik: 'En klass samlade in 900 kr. 20 % av pengarna gick till en utflykt. Hur mycket gick till utflykten?' }.rubrik, [
        st(null, 900, 20, 10, E.kr) ]),
    // 7 [G 4167]  (dagens 5:11)
    g({ rubrik: 'Ett tåg har 400 platser. 60 % av platserna är upptagna. Hur många platser är upptagna?' }.rubrik, [
        st(null, 400, 60, 10, E.platser) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '2B', 'mellan'), grupper: [
    // 1 [H 5189]  (dagens 3:5)
    g({ rubrik: 'En dator kostar 4 000 kr. Leo har sparat 60 % av priset. Hur mycket har han sparat?' }.rubrik, [
        st(null, 4000, 60, 10, E.kr) ]),
    // 2 [G 4158]  (dagens 3:10)
    g({ rubrik: 'Ett par skor kostar 850 kr. Rabatten är 20 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 850, 20, 10, E.kr) ]),
    // 3 [G 4158]  (dagens 4:4)
    g({ rubrik: 'En hoodie kostar 550 kr. Rabatten är 30 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 550, 30, 10, E.kr) ]),
    // 4 [H 5189]  (dagens 4:5)
    g({ rubrik: 'En resa kostar 2 500 kr. Mormor betalar 60 % av priset. Hur mycket betalar mormor?' }.rubrik, [
        st(null, 2500, 60, 10, E.kr) ]),
    // 5 [G 4157]  (dagens 4:10)
    g({ rubrik: 'En klass samlade in 1 100 kr. 30 % av pengarna gick till en klassfest. Hur mycket gick till klassfesten?' }.rubrik, [
        st(null, 1100, 30, 10, E.kr) ]),
    // 6 [G 4157]  (dagens 5:5)
    g({ rubrik: 'En klass samlade in 1 300 kr. 20 % av pengarna gick till en utflykt. Hur mycket gick till utflykten?' }.rubrik, [
        st(null, 1300, 20, 10, E.kr) ]),
    // 7 [G 4167]  (dagens 5:11)
    g({ rubrik: 'Ett flygplan har 180 platser. 70 % av platserna är upptagna. Hur många platser är upptagna?' }.rubrik, [
        st(null, 180, 70, 10, E.platser) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '3A', 'tak'), grupper: [
    // 1 [H 5113]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: '30 % av 150  □  20 % av 230' }.fraga),
        val(['<', '=', '>'], '=', { fraga: '40 % av 150  □  60 % av 100' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '40 % av 130  □  30 % av 160' }.fraga) ]),
    // 2 [E 16, H 5041]  (ny)
    g({ rubrik: 'Alva räknade ut 40 % av 170 kr så här: "10 % = 170/10 = 17, 40 % = 40 · 17 = 680 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon har multiplicerat med 40 i stället för med 4.' }.alt, { alt: 'C. Hon borde ha delat med 100.' }.alt], 'B. Hon har multiplicerat med 40 i stället för med 4.') ]),
    // 3 [G 4158]  (dagens 7:7)
    g({ rubrik: 'En mobil kostar 1 500 kr. Rabatten är 20 %. Hur många kronor är rabatten?' }.rubrik, [
        val([{ alt: 'A. 30 kr' }.alt, { alt: 'B. 300 kr' }.alt, { alt: 'C. 750 kr' }.alt], 'B. 300 kr') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.tioprocent, dokument: dok('tioprocent', '3B', 'tak'), grupper: [
    // 1 [H 5113]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: '60 % av 110  □  30 % av 230' }.fraga),
        val(['<', '=', '>'], '=', { fraga: '30 % av 240  □  60 % av 120' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '40 % av 220  □  60 % av 140' }.fraga) ]),
    // 2 [E 16, H 5041]  (ny)
    g({ rubrik: 'Liam räknade ut 60 % av 200 kr så här: "10 % = 200/10 = 20, 60 % = 60 · 20 = 1 200 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han har multiplicerat med 60 i stället för med 6.' }.alt, { alt: 'B. Inget är fel.' }.alt, { alt: 'C. Han borde ha delat med 60.' }.alt], 'A. Han har multiplicerat med 60 i stället för med 6.') ]),
    // 3 [G 4158]  (dagens 7:7)
    g({ rubrik: 'En surfplatta kostar 2 500 kr. Rabatten är 30 %. Hur många kronor är rabatten?' }.rubrik, [
        val([{ alt: 'A. 75 kr' }.alt, { alt: 'B. 1 750 kr' }.alt, { alt: 'C. 750 kr' }.alt], 'C. 750 kr') ])
  ] }); }
  };
}

/* ═════════════ BRAK: BLAD 1–3, A OCH B (innehållsfilen, # Moment 3) ═════════════ */
function bladen_brak(){
  function medNod(b){ return Y.medNod(LOV.brak, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.brak, intro: I.hur, dokument: dok('brak', '1A', 'golv'), grupper: [
    // 1 [H s. 216 (Oscar), H 5135]  (dagens 1:3)
    g({ rubrik: 'Procent som bråk' }.rubrik, [
        br({ fraga: '25 % av 800 kr?' }.fraga, 800, 25, '1/4', E.kr),
        br({ fraga: '75 % av 400 kr?' }.fraga, 400, 75, '3/4', E.kr),
        br({ fraga: '20 % av 600 kr?' }.fraga, 600, 20, '1/5', E.kr),
        br({ fraga: '50 % av 900 kr?' }.fraga, 900, 50, '1/2', E.kr) ]),
    // 2 [G 4153–4155, H 5108, H 5187]  (dagens 1:4c, 2:1c, 2:1f, 2:1i)
    g({ rubrik: 'Hur mycket är …' }.rubrik, [
        st({ fraga: '75 % av 800 kr?' }.fraga, 800, 75, 25, E.kr),
        st({ fraga: '25 % av 600 kr?' }.fraga, 600, 25, 25, E.kr),
        st({ fraga: '75 % av 1 200 kr?' }.fraga, 1200, 75, 25, E.kr),
        st({ fraga: '50 % av 1 100 kr?' }.fraga, 1100, 50, 50, E.kr) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.brak, intro: I.hur, dokument: dok('brak', '1B', 'golv'), grupper: [
    // 1 [H s. 216 (Oscar), H 5135]  (dagens 1:3)
    g({ rubrik: 'Procent som bråk' }.rubrik, [
        br({ fraga: '25 % av 1 100 kr?' }.fraga, 1100, 25, '1/4', E.kr),
        br({ fraga: '75 % av 600 kr?' }.fraga, 600, 75, '3/4', E.kr),
        br({ fraga: '20 % av 700 kr?' }.fraga, 700, 20, '1/5', E.kr),
        br({ fraga: '50 % av 700 kr?' }.fraga, 700, 50, '1/2', E.kr) ]),
    // 2 [G 4153–4155, H 5108, H 5187]  (dagens 1:4c, 2:1c, 2:1f, 2:1i)
    g({ rubrik: 'Hur mycket är …' }.rubrik, [
        st({ fraga: '75 % av 900 kr?' }.fraga, 900, 75, 25, E.kr),
        st({ fraga: '25 % av 900 kr?' }.fraga, 900, 25, 25, E.kr),
        st({ fraga: '75 % av 1 600 kr?' }.fraga, 1600, 75, 25, E.kr),
        st({ fraga: '50 % av 1 300 kr?' }.fraga, 1300, 50, 50, E.kr) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '2A', 'mellan'), grupper: [
    // 1 [G 4158]  (dagens 3:3)
    g({ rubrik: 'En jacka kostar 800 kr. Rabatten är 25 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 800, 25, 25, E.kr) ]),
    // 2 [G 4159]  (dagens 3:8)
    g({ rubrik: 'En påse innehåller 400 g godis. 25 % av godiset är choklad. Hur många gram choklad finns i påsen?' }.rubrik, [
        st(null, 400, 25, 25, E.g) ]),
    // 3 [H 5145]  (dagens 4:6, figuren eller tabellen)
    g({ rubrik: 'Hur många rutor är 35 % av rektangeln?' }.rubrik, [ { typ: 'svgfigur', svg: AN.delRuta(5, 8, [], { kvadrat: true }) },
      st(null, 40, 35, 5, E.rutor) ]),
    // 4 [H 5144]  (dagens 4:8)
    g({ rubrik: 'En löparbana är 400 m lång. Ella har sprungit 75 % av ett varv. Hur långt har hon sprungit?' }.rubrik, [
        st(null, 400, 75, 25, E.m) ]),
    // 5 [H 5117]  (dagens 5:6)
    g({ rubrik: 'En tank rymmer 60 liter. Den är fylld till 75 %. Hur många liter bensin finns i tanken?' }.rubrik, [
        st(null, 60, 75, 25, E.l) ]),
    // 6 [H 5146]  (dagens 5:9)
    g({ rubrik: 'Ett bibliotek har 1 200 böcker. 50 % av böckerna är skönlitteratur. Hur många böcker är skönlitteratur?' }.rubrik, [
        st(null, 1200, 50, 50, E.bocker) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '2B', 'mellan'), grupper: [
    // 1 [G 4158]  (dagens 3:3)
    g({ rubrik: 'En mobil kostar 1 400 kr. Rabatten är 25 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 1400, 25, 25, E.kr) ]),
    // 2 [G 4159]  (dagens 3:8)
    g({ rubrik: 'En påse innehåller 700 g nötter. 25 % av nötterna är mandlar. Hur många gram mandlar finns i påsen?' }.rubrik, [
        st(null, 700, 25, 25, E.g) ]),
    // 3 [H 5145]  (dagens 4:6, figuren eller tabellen)
    g({ rubrik: 'Hur många rutor är 65 % av rektangeln?' }.rubrik, [ { typ: 'svgfigur', svg: AN.delRuta(8, 10, [], { kvadrat: true }) },
      st(null, 80, 65, 5, E.rutor) ]),
    // 4 [H 5144]  (dagens 4:8)
    g({ rubrik: 'En motionsslinga är 3 000 m lång. Leo har sprungit 75 % av slingan. Hur långt har han sprungit?' }.rubrik, [
        st(null, 3000, 75, 25, E.m) ]),
    // 5 [H 5117]  (dagens 5:6)
    g({ rubrik: 'En tank rymmer 48 liter. Den är fylld till 75 %. Hur många liter bensin finns i tanken?' }.rubrik, [
        st(null, 48, 75, 25, E.l) ]),
    // 6 [H 5146]  (dagens 5:9)
    g({ rubrik: 'Ett bibliotek har 1 500 böcker. 50 % av böckerna är faktaböcker. Hur många böcker är faktaböcker?' }.rubrik, [
        st(null, 1500, 50, 50, E.bocker) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '3A', 'tak'), grupper: [
    // 1 [H 5113]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: '25 % av 160  □  20 % av 220' }.fraga),
        val(['<', '=', '>'], '=', { fraga: '50 % av 140  □  35 % av 200' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '75 % av 100  □  45 % av 160' }.fraga) ]),
    // 2 [H 5113]  (ny)
    g({ rubrik: 'Vilket är störst?' }.rubrik, [
        val([{ alt: 'A. 25 % av 280' }.alt, { alt: 'B. 65 % av 100' }.alt, { alt: 'C. 35 % av 220' }.alt], 'C. 35 % av 220') ]),
    // 3 [E 16]  (dagens 7:5)
    g({ rubrik: 'Omar räknade ut 20 % av 350 kr så här: "350/20 = 17,5 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Han borde ha delat med 5, eftersom 20 % = 1/5.' }.alt, { alt: 'C. Han borde ha multiplicerat med 20.' }.alt], 'B. Han borde ha delat med 5, eftersom 20 % = 1/5.') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.brak, dokument: dok('brak', '3B', 'tak'), grupper: [
    // 1 [H 5113]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: '50 % av 180  □  45 % av 200' }.fraga),
        val(['<', '=', '>'], '<', { fraga: '25 % av 180  □  15 % av 320' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '55 % av 160  □  15 % av 580' }.fraga) ]),
    // 2 [H 5113]  (ny)
    g({ rubrik: 'Vilket är störst?' }.rubrik, [
        val([{ alt: 'A. 50 % av 200' }.alt, { alt: 'B. 35 % av 280' }.alt, { alt: 'C. 45 % av 220' }.alt], 'A. 50 % av 200') ]),
    // 3 [E 16]  (dagens 7:5)
    g({ rubrik: 'Leo räknade ut 25 % av 480 kr så här: "480/25 = 19,2 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Han borde ha delat med 4, eftersom 25 % = 1/4.' }.alt, { alt: 'C. Han borde ha multiplicerat med 25.' }.alt], 'B. Han borde ha delat med 4, eftersom 25 % = 1/4.') ])
  ] }); }
  };
}

/* ═════════════ LASTAL: BLAD 1–3, A OCH B (innehållsfilen, # Moment 4) ═════════════ */
function bladen_lastal(){
  function medNod(b){ return Y.medNod(LOV.lastal, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '1A', 'golv'), grupper: [
    // 1 [G 4167]  (dagens 3:2)
    g({ rubrik: 'På en skola går 750 elever. 30 % av eleverna åker buss. Hur många elever åker inte buss?' }.rubrik, [
        st(null, 750, 70, 10, E.elever) ]),
    // 2 [H 5150]  (dagens 3:7)
    g({ rubrik: 'Ett par skor kostar 900 kr. Sara betalar 20 % kontant. Hur mycket har hon kvar att betala?' }.rubrik, [
        st(null, 900, 80, 10, E.kr) ]),
    // 3 [G 4220]  (dagens 4:2)
    g({ rubrik: 'På en skola går 350 elever. 10 % av eleverna är sjuka en dag. Hur många elever är friska?' }.rubrik, [
        st(null, 350, 90, 10, E.elever) ]),
    // 4 [G 4220]  (dagens 4:7)
    g({ rubrik: 'En fabrik tillverkade 500 lampor. 3 % av lamporna var trasiga. Hur många lampor var hela?' }.rubrik, [
        st(null, 500, 97, 1, E.lampor) ]),
    // 5 [G 4167]  (dagens 5:2)
    g({ rubrik: 'En camping har 1 200 platser. 75 % av platserna är bokade. Hur många platser är lediga?' }.rubrik, [
        st(null, 1200, 25, 25, E.platser) ]),
    // 6 [G 4163]  (dagens 5:7)
    g({ rubrik: 'En bok har 480 sidor. Noah har 25 % kvar att läsa. Hur många sidor har han läst?' }.rubrik, [
        st(null, 480, 75, 25, E.sidor) ]),
    // 7 [G 4167]  (dagens 5:10)
    g({ rubrik: 'En butik hade 800 mössor. 15 % av mössorna såldes. Hur många mössor finns kvar?' }.rubrik, [
        st(null, 800, 85, 1, E.mossor) ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '1B', 'golv'), grupper: [
    // 1 [G 4167]  (dagens 3:2)
    g({ rubrik: 'På en skola går 650 elever. 30 % av eleverna cyklar till skolan. Hur många elever cyklar inte?' }.rubrik, [
        st(null, 650, 70, 10, E.elever) ]),
    // 2 [H 5150]  (dagens 3:7)
    g({ rubrik: 'En cykel kostar 1 500 kr. Ida betalar 40 % direkt. Hur mycket har hon kvar att betala?' }.rubrik, [
        st(null, 1500, 60, 10, E.kr) ]),
    // 3 [G 4220]  (dagens 4:2)
    g({ rubrik: 'På en skola går 550 elever. 20 % av eleverna är på friluftsdag. Hur många elever är kvar på skolan?' }.rubrik, [
        st(null, 550, 80, 10, E.elever) ]),
    // 4 [G 4220]  (dagens 4:7)
    g({ rubrik: 'En fabrik tillverkade 700 koppar. 4 % av kopparna var trasiga. Hur många koppar var hela?' }.rubrik, [
        st(null, 700, 96, 1, E.koppar) ]),
    // 5 [G 4167]  (dagens 5:2)
    g({ rubrik: 'En arena har 1 800 platser. 75 % av platserna är sålda. Hur många platser är osålda?' }.rubrik, [
        st(null, 1800, 25, 25, E.platser) ]),
    // 6 [G 4163]  (dagens 5:7)
    g({ rubrik: 'En bok har 520 sidor. Ida har 25 % kvar att läsa. Hur många sidor har hon läst?' }.rubrik, [
        st(null, 520, 75, 25, E.sidor) ]),
    // 7 [G 4167]  (dagens 5:10)
    g({ rubrik: 'En butik hade 900 vantar. 15 % av vantarna såldes. Hur många vantar finns kvar?' }.rubrik, [
        st(null, 900, 85, 1, E.vantar) ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '2A', 'mellan'), grupper: [
    // 1 [H 5111]  (dagens 3:4)
    g({ rubrik: 'En match är 60 minuter lång. Det blå laget hade bollen 60 % av tiden och det gröna laget 40 % av tiden.' }.rubrik, [
        st({ fraga: 'Hur många minuter hade det blå laget bollen?' }.fraga, 60, 60, 10, E.min),
        st({ fraga: 'Hur många minuter hade det gröna laget bollen?' }.fraga, 60, 40, 10, E.min) ]),
    // 2 [H 5147]  (dagens 3:9)
    g({ rubrik: 'En klass har 30 elever. 20 % av eleverna cyklar till skolan, 50 % går och resten åker buss.' }.rubrik, [
        st({ fraga: 'Hur många elever cyklar?' }.fraga, 30, 20, 20, E.elever),
        st({ fraga: 'Hur många elever går?' }.fraga, 30, 50, 50, E.elever),
        st({ fraga: 'Hur många elever åker buss?' }.fraga, 30, 30, 10, E.elever) ]),
    // 3 [H 5147]  (dagens 4:3)
    g({ rubrik: 'Ett äpple väger 200 g. 85 % av äpplet är vatten och 12 % är socker.' }.rubrik, [
        st({ fraga: 'Hur många gram vatten finns i äpplet?' }.fraga, 200, 85, 1, E.g),
        st({ fraga: 'Hur många gram socker finns i äpplet?' }.fraga, 200, 12, 1, E.g),
        st({ fraga: 'Hur många gram är varken vatten eller socker?' }.fraga, 200, 3, 1, E.g) ]),
    // 4 [H 5147, H 5190]  (dagens 4:9)
    g({ rubrik: 'Ett lag gjorde 40 mål under en säsong. Emma gjorde 25 % av målen och Liam gjorde 35 %.' }.rubrik, [
        st({ fraga: 'Hur många mål gjorde Emma?' }.fraga, 40, 25, 25, E.mal),
        st({ fraga: 'Hur många mål gjorde Liam?' }.fraga, 40, 35, 5, E.mal),
        st({ fraga: 'Hur många mål gjorde Emma och Liam tillsammans?' }.fraga, 40, 60, 10, E.mal) ]),
    // 5 [H 5147]  (dagens 5:3)
    g({ rubrik: 'En godispåse väger 500 g. 30 % är lakrits, 45 % är geléhjärtan och resten är choklad.' }.rubrik, [
        st({ fraga: 'Hur många gram lakrits finns i påsen?' }.fraga, 500, 30, 10, E.g),
        st({ fraga: 'Hur många gram geléhjärtan finns i påsen?' }.fraga, 500, 45, 1, E.g),
        st({ fraga: 'Hur många gram choklad finns i påsen?' }.fraga, 500, 25, 25, E.g) ]),
    // 6 [H 5147]  (dagens 5:8)
    g({ rubrik: 'En smoothie på 300 ml innehåller 40 % jordgubbar och 35 % banan. Hur många ml är jordgubbar och banan tillsammans?' }.rubrik, [
        st(null, 300, 75, 25, E.ml) ]),
    // 7 [H 5144]  (dagens 3:6, figuren eller tabellen)
    g('', [ { typ: 'svgfigur', svg: AF ? AF.strackfigur({ delar: [{ text: { etikett: '60 mm' }.etikett }], alt: 'En sträcka som är 60 mm lång' }) : '' },
      st({ fraga: 'Hur lång är 25 % av sträckan?' }.fraga, 60, 25, 25, E.mm), st({ fraga: 'Hur lång är 40 % av sträckan?' }.fraga, 60, 40, 10, E.mm) ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '2B', 'mellan'), grupper: [
    // 1 [H 5111]  (dagens 3:4)
    g({ rubrik: 'En match pågick i 120 minuter med förlängning. Det röda laget hade bollen 55 % av tiden och det vita laget 45 % av tiden.' }.rubrik, [
        st({ fraga: 'Hur många minuter hade det röda laget bollen?' }.fraga, 120, 55, 5, E.min),
        st({ fraga: 'Hur många minuter hade det vita laget bollen?' }.fraga, 120, 45, 5, E.min) ]),
    // 2 [H 5147]  (dagens 3:9)
    g({ rubrik: 'En årskurs har 120 elever. 15 % av eleverna cyklar till skolan, 35 % går och resten åker buss.' }.rubrik, [
        st({ fraga: 'Hur många elever cyklar?' }.fraga, 120, 15, 5, E.elever),
        st({ fraga: 'Hur många elever går?' }.fraga, 120, 35, 5, E.elever),
        st({ fraga: 'Hur många elever åker buss?' }.fraga, 120, 50, 50, E.elever) ]),
    // 3 [H 5147]  (dagens 4:3)
    g({ rubrik: 'En gurka väger 300 g. 95 % av gurkan är vatten och 2 % är socker.' }.rubrik, [
        st({ fraga: 'Hur många gram vatten finns i gurkan?' }.fraga, 300, 95, 1, E.g),
        st({ fraga: 'Hur många gram socker finns i gurkan?' }.fraga, 300, 2, 1, E.g),
        st({ fraga: 'Hur många gram är varken vatten eller socker?' }.fraga, 300, 3, 1, E.g) ]),
    // 4 [H 5147, H 5190]  (dagens 4:9)
    g({ rubrik: 'Ett lag gjorde 80 mål under en säsong. Moa gjorde 15 % av målen och Elias gjorde 45 %.' }.rubrik, [
        st({ fraga: 'Hur många mål gjorde Moa?' }.fraga, 80, 15, 5, E.mal),
        st({ fraga: 'Hur många mål gjorde Elias?' }.fraga, 80, 45, 5, E.mal),
        st({ fraga: 'Hur många mål gjorde Moa och Elias tillsammans?' }.fraga, 80, 60, 10, E.mal) ]),
    // 5 [H 5147]  (dagens 5:3)
    g({ rubrik: 'En påse godis väger 800 g. 15 % är lakrits, 45 % är geléhjärtan och resten är choklad.' }.rubrik, [
        st({ fraga: 'Hur många gram lakrits finns i påsen?' }.fraga, 800, 15, 5, E.g),
        st({ fraga: 'Hur många gram geléhjärtan finns i påsen?' }.fraga, 800, 45, 5, E.g),
        st({ fraga: 'Hur många gram choklad finns i påsen?' }.fraga, 800, 40, 10, E.g) ]),
    // 6 [H 5147]  (dagens 5:8)
    g({ rubrik: 'En smoothie på 400 ml innehåller 20 % mango och 35 % yoghurt. Hur många ml är mango och yoghurt tillsammans?' }.rubrik, [
        st(null, 400, 55, 5, E.ml) ]),
    // 7 [H 5144]  (dagens 3:6, figuren eller tabellen)
    g('', [ { typ: 'svgfigur', svg: AF ? AF.strackfigur({ delar: [{ text: { etikett: '120 mm' }.etikett }], alt: 'En sträcka som är 120 mm lång' }) : '' },
      st({ fraga: 'Hur lång är 75 % av sträckan?' }.fraga, 120, 75, 25, E.mm), st({ fraga: 'Hur lång är 30 % av sträckan?' }.fraga, 120, 30, 10, E.mm) ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '3A', 'tak'), grupper: [
    // 1 [författad, G 4156]  (dagens 6:1)
    g({ rubrik: 'I klass 7A går 25 elever och i klass 7B går 30 elever. 20 % av eleverna i 7A och 10 % av eleverna i 7B cyklar till skolan. Hur många elever cyklar sammanlagt?' }.rubrik, [
        tva([ hel({ etikett: '7A:' }.etikett, 25, 20, 20, E.elever), hel({ etikett: '7B:' }.etikett, 30, 10, 10, E.elever) ], '+', 5, 3, E.elever) ]),
    // 2 [H 5044, H 5147]  (dagens 6:2)
    g({ rubrik: 'I en klass finns 14 flickor och 16 pojkar. 30 % av eleverna spelar fotboll. Hur många elever spelar fotboll?' }.rubrik, [
        st(null, 30, 30, 10, E.elever) ]),
    // 3 [H 5111, D 17]  (dagens 6:3)
    g({ rubrik: 'Hur många minuter är 15 % av en timme?' }.rubrik, [
        st(null, 60, 15, 5, E.min) ]),
    // 4 [H 5139]  (dagens 6:4)
    g({ rubrik: 'Ella sparar 20 % av sin månadspeng på 500 kr. Omar sparar 30 % av sin månadspeng på 400 kr. Hur mycket mer sparar Omar?' }.rubrik, [
        tva([ hel({ etikett: 'Ella:' }.etikett, 500, 20, 10, E.kr), hel({ etikett: 'Omar:' }.etikett, 400, 30, 10, E.kr) ], '−', 120, 100, E.kr) ]),
    // 5 [G 4158]  (dagens 6:5)
    g({ rubrik: 'Två konsertbiljetter kostar 250 kr styck. Man får 10 % rabatt på hela köpet. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 500, 10, 10, E.kr) ]),
    // 6 [författad, G 4167]  (dagens 6:6)
    g({ rubrik: 'Ett tåg har 500 platser. 70 % av platserna är upptagna. Vid nästa station går 40 personer av. Hur många platser är upptagna nu?' }.rubrik, [
        tva([ hel(null, 500, 70, 10, E.platser) ], '−', 350, 40, E.platser) ]),
    // 7 [författad, H 5147]  (dagens 6:7)
    g({ rubrik: 'En godispåse väger 400 g. 35 % av godiset är lakrits. Ella äter 50 g lakrits. Hur många gram lakrits finns kvar?' }.rubrik, [
        tva([ hel(null, 400, 35, 5, E.g) ], '−', 140, 50, E.g) ]),
    // 8 [G 4163]  (dagens 6:8)
    g({ rubrik: 'En bok har 600 sidor. Noah läser 25 % av boken på måndagen och 30 % på tisdagen. Hur många sidor har han kvar att läsa?' }.rubrik, [
        st(null, 600, 45, 5, E.sidor) ]),
    // 9 [H 5189]  (dagens 6:9, figuren eller tabellen)
    g({ rubrik: 'Båda sparar 15 % av sin månadspeng. Hur mycket sparar de tillsammans?' }.rubrik, [
      { typ: 'tabell', huvud: 'rad', matris: [ [ '', { etikett: 'Månadspeng' }.etikett ], [ { etikett: 'Liam' }.etikett, '400 kr' ], [ { etikett: 'Ida' }.etikett, '300 kr' ] ] },
      tva([ hel({ etikett: 'Liam:' }.etikett, 400, 15, 5, E.kr), hel({ etikett: 'Ida:' }.etikett, 300, 15, 5, E.kr) ], '+', 60, 45, E.kr) ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.lastal, dokument: dok('lastal', '3B', 'tak'), grupper: [
    // 1 [författad, G 4156]  (dagens 6:1)
    g({ rubrik: 'I klass 7C går 20 elever och i klass 7D går 24 elever. 25 % av eleverna i 7C och 50 % av eleverna i 7D spelar ett instrument. Hur många elever spelar ett instrument sammanlagt?' }.rubrik, [
        tva([ hel({ etikett: '7C:' }.etikett, 20, 25, 25, E.elever), hel({ etikett: '7D:' }.etikett, 24, 50, 50, E.elever) ], '+', 5, 12, E.elever) ]),
    // 2 [H 5044, H 5147]  (dagens 6:2)
    g({ rubrik: 'I en klass finns 13 flickor och 12 pojkar. 40 % av eleverna spelar fotboll. Hur många elever spelar fotboll?' }.rubrik, [
        st(null, 25, 40, 20, E.elever) ]),
    // 3 [H 5111, D 17]  (dagens 6:3)
    g({ rubrik: 'Hur många minuter är 35 % av en timme?' }.rubrik, [
        st(null, 60, 35, 5, E.min) ]),
    // 4 [H 5139]  (dagens 6:4)
    g({ rubrik: 'Moa sparar 30 % av sin månadspeng på 700 kr. Elias sparar 40 % av sin månadspeng på 550 kr. Hur mycket mer sparar Elias?' }.rubrik, [
        tva([ hel({ etikett: 'Moa:' }.etikett, 700, 30, 10, E.kr), hel({ etikett: 'Elias:' }.etikett, 550, 40, 10, E.kr) ], '−', 220, 210, E.kr) ]),
    // 5 [G 4158]  (dagens 6:5)
    g({ rubrik: 'Tre biobiljetter kostar 120 kr styck. Man får 20 % rabatt på hela köpet. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 360, 20, 10, E.kr) ]),
    // 6 [författad, G 4167]  (dagens 6:6)
    g({ rubrik: 'En buss har 60 platser. 85 % av platserna är upptagna. Vid nästa hållplats går 12 personer av. Hur många platser är upptagna nu?' }.rubrik, [
        tva([ hel(null, 60, 85, 5, E.platser) ], '−', 51, 12, E.platser) ]),
    // 7 [författad, H 5147]  (dagens 6:7)
    g({ rubrik: 'En påse nötter väger 300 g. 45 % av nötterna är cashewnötter. Leo äter 60 g cashewnötter. Hur många gram cashewnötter finns kvar?' }.rubrik, [
        tva([ hel(null, 300, 45, 5, E.g) ], '−', 135, 60, E.g) ]),
    // 8 [G 4163]  (dagens 6:8)
    g({ rubrik: 'En bok har 800 sidor. Ida läser 45 % av boken på lördagen och 40 % på söndagen. Hur många sidor har hon kvar att läsa?' }.rubrik, [
        st(null, 800, 15, 5, E.sidor) ]),
    // 9 [H 5189]  (dagens 6:9, figuren eller tabellen)
    g({ rubrik: 'Båda sparar 35 % av sin månadspeng. Hur mycket sparar de tillsammans?' }.rubrik, [
      { typ: 'tabell', huvud: 'rad', matris: [ [ '', { etikett: 'Månadspeng' }.etikett ], [ { etikett: 'Moa' }.etikett, '300 kr' ], [ { etikett: 'Elias' }.etikett, '500 kr' ] ] },
      tva([ hel({ etikett: 'Moa:' }.etikett, 300, 35, 5, E.kr), hel({ etikett: 'Elias:' }.etikett, 500, 35, 5, E.kr) ], '+', 105, 175, E.kr) ])
  ] }); }
  };
}

/* ═════════════ JAMFOR: BLAD 1–3, A OCH B (innehållsfilen, # Moment 5) ═════════════ */
function bladen_jamfor(){
  function medNod(b){ return Y.medNod(LOV.jamfor, b); }
  return {
  /* ── BLAD 1A ── */
  '1A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1A', 'golv'), grupper: [
    // 1 [H 5113]  (dagens 7:1)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: '25 % av 80  □  50 % av 40' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '10 % av 300  □  30 % av 90' }.fraga),
        val(['<', '=', '>'], '<', { fraga: '40 % av 60  □  60 % av 50' }.fraga) ]),
    // 2 [H 5113]  (dagens 7:6)
    g({ rubrik: 'Vilket är störst?' }.rubrik, [
        val([{ alt: 'A. 50 % av 50' }.alt, { alt: 'B. 30 % av 90' }.alt, { alt: 'C. 5 % av 600' }.alt], 'C. 5 % av 600') ]),
    // 3 [H 5113]  (ny)
    g({ rubrik: 'Vilket är minst?' }.rubrik, [
        val([{ alt: 'A. 16 % av 500' }.alt, { alt: 'B. 40 % av 190' }.alt, { alt: 'C. 85 % av 100' }.alt], 'B. 40 % av 190') ])
  ] }); },
  /* ── BLAD 1B ── */
  '1B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '1B', 'golv'), grupper: [
    // 1 [H 5113]  (dagens 7:1)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: '20 % av 60  □  40 % av 30' }.fraga),
        val(['<', '=', '>'], '>', { fraga: '25 % av 240  □  50 % av 90' }.fraga),
        val(['<', '=', '>'], '<', { fraga: '10 % av 400  □  40 % av 120' }.fraga) ]),
    // 2 [H 5113]  (dagens 7:6)
    g({ rubrik: 'Vilket är störst?' }.rubrik, [
        val([{ alt: 'A. 75 % av 44' }.alt, { alt: 'B. 40 % av 85' }.alt, { alt: 'C. 6 % av 550' }.alt], 'B. 40 % av 85') ]),
    // 3 [H 5113]  (ny)
    g({ rubrik: 'Vilket är minst?' }.rubrik, [
        val([{ alt: 'A. 19 % av 400' }.alt, { alt: 'B. 40 % av 160' }.alt, { alt: 'C. 85 % av 80' }.alt], 'B. 40 % av 160') ])
  ] }); },
  /* ── BLAD 2A ── */
  '2A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2A', 'mellan'), grupper: [
    // 1 [H 5116]  (dagens 7:2)
    g({ rubrik: 'En tröja kostar 600 kr. Vilken rabatt är störst?' }.rubrik, [
        val([{ alt: 'A. 25 % rabatt' }.alt, { alt: 'B. 140 kr i rabatt' }.alt, { alt: 'C. 1/5 av priset i rabatt' }.alt], 'A. 25 % rabatt') ]),
    // 2 [G 4167]  (dagens 7:8)
    g({ rubrik: 'En butik har 200 kepsar. 35 % av kepsarna säljs. Hur många kepsar finns kvar?' }.rubrik, [
        val([{ alt: 'A. 130' }.alt, { alt: 'B. 70' }.alt, { alt: 'C. 165' }.alt], 'A. 130') ]),
    // 3 [H 5139]  (ny)
    g({ rubrik: 'Moa får 16 % av 200 kr. Elias får 20 % av 170 kr. Vem får mest?' }.rubrik, [
        val([{ alt: 'A. Moa' }.alt, { alt: 'B. Elias' }.alt, { alt: 'C. De får lika mycket' }.alt], 'B. Elias') ])
  ] }); },
  /* ── BLAD 2B ── */
  '2B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '2B', 'mellan'), grupper: [
    // 1 [H 5116]  (dagens 7:2)
    g({ rubrik: 'En jacka kostar 800 kr. Vilken rabatt är störst?' }.rubrik, [
        val([{ alt: 'A. 1/4 av priset i rabatt' }.alt, { alt: 'B. 30 % rabatt' }.alt, { alt: 'C. 220 kr i rabatt' }.alt], 'B. 30 % rabatt') ]),
    // 2 [G 4167]  (dagens 7:8)
    g({ rubrik: 'En butik har 300 mössor. 45 % av mössorna säljs. Hur många mössor finns kvar?' }.rubrik, [
        val([{ alt: 'A. 135' }.alt, { alt: 'B. 165' }.alt, { alt: 'C. 255' }.alt], 'B. 165') ]),
    // 3 [H 5139]  (ny)
    g({ rubrik: 'Ida får 15 % av 200 kr. Omar får 30 % av 100 kr. Vem får mest?' }.rubrik, [
        val([{ alt: 'A. Ida' }.alt, { alt: 'B. Omar' }.alt, { alt: 'C. De får lika mycket' }.alt], 'C. De får lika mycket') ])
  ] }); },
  /* ── BLAD 3A ── */
  '3A': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3A', 'tak'), grupper: [
    // 1 [H 5139]  (dagens 7:3)
    g({ rubrik: 'Sant eller falskt?' }.rubrik, [
        val(SF, SF[0], { fraga: '50 % av 60 är lika mycket som 60 % av 50.' }.fraga),
        val(SF, SF[1], { fraga: '10 % av 500 är 5.' }.fraga),
        val(SF, SF[0], { fraga: '25 % av 200 är lika mycket som 1/4 av 200.' }.fraga),
        val(SF, SF[1], { fraga: '1 % av 800 är 80.' }.fraga) ]),
    // 2 [E 16]  (ny)
    g({ rubrik: 'Alva räknade ut 5 % av 360 kr så här: "5 % = 360/5 = 72 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon borde ha delat med 20, eftersom 5 % = 1/20.' }.alt, { alt: 'C. Hon borde ha multiplicerat med 5.' }.alt], 'B. Hon borde ha delat med 20, eftersom 5 % = 1/20.') ]),
    // 3 [H 5116]  (ny)
    g({ rubrik: 'Butik A ger 25 % rabatt på en jacka som kostar 520 kr. Butik B ger 60 % rabatt på en jacka som kostar 220 kr. I vilken butik är rabatten störst i kronor?' }.rubrik, [
        val([{ alt: 'A. Butik A' }.alt, { alt: 'B. Butik B' }.alt, { alt: 'C. Rabatten är lika stor' }.alt], 'B. Butik B') ])
  ] }); },
  /* ── BLAD 3B ── */
  '3B': function(){ return medNod({ titel: NAMN.jamfor, dokument: dok('jamfor', '3B', 'tak'), grupper: [
    // 1 [H 5139]  (dagens 7:3)
    g({ rubrik: 'Sant eller falskt?' }.rubrik, [
        val(SF, SF[0], { fraga: '20 % av 80 är lika mycket som 80 % av 20.' }.fraga),
        val(SF, SF[1], { fraga: '1 % av 700 är 70.' }.fraga),
        val(SF, SF[1], { fraga: '20 % av 300 är lika mycket som 1/4 av 300.' }.fraga),
        val(SF, SF[0], { fraga: '5 % av 800 är 40.' }.fraga) ]),
    // 2 [E 16]  (ny)
    g({ rubrik: 'Noah räknade ut 2 % av 400 kr så här: "2 % = 400/2 = 200 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Han borde ha delat med 50, eftersom 2 % = 1/50.' }.alt, { alt: 'B. Inget är fel.' }.alt, { alt: 'C. Han borde ha multiplicerat med 2.' }.alt], 'A. Han borde ha delat med 50, eftersom 2 % = 1/50.') ]),
    // 3 [H 5116]  (ny)
    g({ rubrik: 'Butik A ger 20 % rabatt på en cykel som kostar 1 000 kr. Butik B ger 25 % rabatt på en cykel som kostar 760 kr. I vilken butik är rabatten störst i kronor?' }.rubrik, [
        val([{ alt: 'A. Butik A' }.alt, { alt: 'B. Butik B' }.alt, { alt: 'C. Rabatten är lika stor' }.alt], 'A. Butik A') ])
  ] }); }
  };
}

/* ═════════════ DELEN MED MINIRÄKNARE: dagens miniräknarblad 1–3, A och B, oförändrade, och testet (# Moment 6) ═════════════
   Delens rad med miniräknare och hjälpfunktionerna ur blad-k4-d1-delen-mr.js (TYPER). */
var MR = (function(){
  var M = MRT.TYPER, g = M.g, rd = M.rd, steg = M.steg, ett = M.ett, kombo = M.kombo, val = M.val, produkt = M.produkt, EXAKT = M.EXAKT;
  function medNod(b){ return Y.medNod(LOV.miniraknare, b); }
  var T = {
    intro:  { intro: 'Hur mycket är … Använd miniräknaren.' }.intro,
    hela:   { rubrik: 'Procent i hela tal' }.rubrik,
    dec:    { rubrik: 'Procent med decimaler' }.rubrik,
    bland:  { rubrik: 'Blandat' }.rubrik,
    hk:     { fraga: 'Svara i hela kronor.' }.fraga,
    ed:     { fraga: 'Svara med en decimal.' }.fraga,
    fel:    { fraga: 'Vad är fel?' }.fraga,
    rakna:  { fraga: 'Räkna rätt.' }.fraga,
    exakt:  { rubrik: 'Räkna exakt.' }.rubrik,
    tecken: { rubrik: 'Räkna exakt. Sätt sedan ut rätt tecken.' }.rubrik,
    storst: { fraga: 'I vilken butik blir rabatten störst i kronor?' }.fraga,
    vanster: { etikett: 'Vänster:' }.etikett, hoger: { etikett: 'Höger:' }.etikett,
    k8a:    { etikett: '8A:' }.etikett, k8b: { etikett: '8B:' }.etikett, butikA: { etikett: 'Butik A:' }.etikett
  };
  var E = { kr: 'kr', kg: 'kg', m: 'm', elever: 'elever', dl: 'dl', invanare: 'invånare', gb: 'GB', min: 'min', km: 'km',
            biljetter: 'biljetter', ton: 'ton', liter: 'liter', askadare: 'åskådare' };
  var ALT = {
    tecken: [ { alt: 'A. <' }.alt, { alt: 'B. >' }.alt, { alt: 'C. =' }.alt ],
    sf:     [ { alt: 'Sant' }.alt, { alt: 'Falskt' }.alt ],
    butik:  [ { alt: 'A. Butik A' }.alt, { alt: 'B. Butik B' }.alt, { alt: 'C. Rabatten är lika stor' }.alt ],
    // Hitta felet: samma fyra fel, i olika ordning i A och B (filen: rätt svar C A D B i A, A C B D i B).
    felA:   [ { alt: 'A. Decimalformen är fel.' }.alt, { alt: 'B. Det som är kvar är uträknat i stället för delen.' }.alt,
              { alt: 'C. Svaret är avrundat nedåt i stället för uppåt.' }.alt, { alt: 'D. Det är delat i stället för multiplicerat.' }.alt ],
    felB:   [ { alt: 'A. Svaret är avrundat nedåt i stället för uppåt.' }.alt, { alt: 'B. Det är delat i stället för multiplicerat.' }.alt,
              { alt: 'C. Decimalformen är fel.' }.alt, { alt: 'D. Det som är kvar är uträknat i stället för delen.' }.alt ]
  };
  // "17 % av 386 kr? Svara i hela kronor." (Blad 1): frågan på bokstavens rad och raden hel under (K-D).
  function b1(fraga, procent, hela, d, enhet){ return ett(procent, hela, d, enhet, { fraga: fraga + ' ' + (d ? T.ed : T.hk) }); }
  /* DELAT MED ETT DECIMALTAL, staplat (Blad 3 nr 10: "289 / 0,34 = 850 kg"): bråkets markering som brakUt i bladkärnan ger
     heltalsbråken ("31/86" i Andelen). brakUt läser bara heltal och skulle göra 0,34 till 0 och ,34 (KO), så bråket
     skrivs här. Talen är matematik; orden står i fält. */
  function delat(t, n){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n + '</span></span>'; }
  // Hitta felet (Blad 3 nr 8–11): a) vad är fel (A–D), b) räkna rätt.
  function hittaFelet(rubrik, rakning, alt, ratt, procent, hela, d, enhet){
    return g(rubrik, [ val(alt, alt['ABCD'.indexOf(ratt)], T.fel), ett(procent, hela, d, enhet, { fraga: T.rakna }) ], [rakning]);
  }
  return {
    blad: {
      /* ── BLAD 1A (dagens miniräknarblad 1A, oförändrat) ── */
      '1A': function(){ return medNod({ titel: NAMN.miniraknare, intro: T.intro, dokument: dok('miniraknare', '1A', 'golv'), grupper: [
        // [7:G exempel 19–20, 7:H s. 210, L 10–12, J 871–872]
        g(T.hela, [ b1({ fraga: '17 % av 386 kr?' }.fraga, 17, 386, 0, E.kr), b1({ fraga: '23 % av 1 245 kr?' }.fraga, 23, 1245, 0, E.kr),
                    b1({ fraga: '38 % av 74 kg?' }.fraga, 38, 74, 1, E.kg), b1({ fraga: '62 % av 857 kr?' }.fraga, 62, 857, 0, E.kr),
                    b1({ fraga: '7 % av 349 kr?' }.fraga, 7, 349, 0, E.kr), b1({ fraga: '46 % av 93 m?' }.fraga, 46, 93, 1, E.m) ]),
        // [7:G 4161–4162, 4171, 7:H 5110]
        g(T.dec, [ b1({ fraga: '12,5 % av 347 kr?' }.fraga, 12.5, 347, 0, E.kr), b1({ fraga: '4,8 % av 2 655 kr?' }.fraga, 4.8, 2655, 0, E.kr),
                   b1({ fraga: '0,6 % av 1 385 kr?' }.fraga, 0.6, 1385, 1, E.kr), b1({ fraga: '37,5 % av 89 kg?' }.fraga, 37.5, 89, 1, E.kg),
                   b1({ fraga: '2,5 % av 618 kr?' }.fraga, 2.5, 618, 0, E.kr), b1({ fraga: '18,4 % av 257 kr?' }.fraga, 18.4, 257, 1, E.kr) ]),
        // [J 896–897, K 4212, L blå 1–5]
        g(T.bland, [ b1({ fraga: '31 % av 529 kr?' }.fraga, 31, 529, 0, E.kr), b1({ fraga: '8,5 % av 746 kr?' }.fraga, 8.5, 746, 1, E.kr),
                     b1({ fraga: '67 % av 48 kg?' }.fraga, 67, 48, 1, E.kg), b1({ fraga: '0,8 % av 3 240 kr?' }.fraga, 0.8, 3240, 0, E.kr),
                     b1({ fraga: '43 % av 815 kr?' }.fraga, 43, 815, 0, E.kr), b1({ fraga: '13,6 % av 79 m?' }.fraga, 13.6, 79, 1, E.m),
                     b1({ fraga: '9 % av 1 137 kr?' }.fraga, 9, 1137, 0, E.kr), b1({ fraga: '22,5 % av 163 kg?' }.fraga, 22.5, 163, 1, E.kg) ])
      ] }); },
      /* ── BLAD 2A (dagens miniräknarblad 2A, oförändrat) ── */
      '2A': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '2A', 'mellan'), grupper: [
        // [J 801, L 13]
        g({ rubrik: 'På en skola går 563 elever. 42 % av dem åker buss till skolan. Hur många elever åker buss? Svara i hela elever.' }.rubrik, [ ett(42, 563, 0, E.elever) ]),
        // [7:G 4156, L blå 6]
        g({ rubrik: 'Ella har sparat 3 870 kr. Hon använder 18 % av pengarna till en present. Hur mycket kostar presenten? Svara i hela kronor.' }.rubrik, [ ett(18, 3870, 0, E.kr) ]),
        // [J 880, 7:H 5117] — 12 liter = 120 dl
        g({ rubrik: 'En hink rymmer 12 liter. Den är fylld till 64 %. Hur många deciliter vatten finns i hinken? Svara i hela deciliter.' }.rubrik, [ ett(64, 120, 0, E.dl) ]),
        // [7:D 33–46, J 807]
        g({ rubrik: 'En stad har 48 760 invånare. 21,5 % av dem är under 20 år. Hur många invånare är under 20 år? Svara i hela invånare.' }.rubrik, [ ett(21.5, 48760, 0, E.invanare) ]),
        // [7:G 4161, K 4224]
        g({ rubrik: 'En mobil har 128 GB lagring. Bilderna tar 37 % av lagringen. Hur många GB tar bilderna? Svara med en decimal.' }.rubrik, [ ett(37, 128, 1, E.gb) ]),
        // [7:H 5111] — 6 h 35 min = 395 min
        g({ rubrik: 'En skoldag är 6 timmar och 35 minuter. 23 % av tiden är raster. Hur många minuter är raster? Svara i hela minuter.' }.rubrik, [ ett(23, 395, 0, E.min) ]),
        // [J 804, L 14]
        g({ rubrik: 'En cykelväg är 7,4 km. 37 % av vägen går genom skog. Hur många kilometer går genom skog? Svara i kilometer med en decimal.' }.rubrik, [ ett(37, 7.4, 1, E.km) ]),
        // [7:G 4171, J 805]
        g({ rubrik: 'En konsert sålde 18 640 biljetter. 6,5 % av biljetterna såldes till elever. Hur många biljetter såldes till elever? Svara i hela biljetter.' }.rubrik, [ ett(6.5, 18640, 0, E.biljetter) ]),
        // [I 2054, J 880] — 3 450 kg = 3,45 ton
        g({ rubrik: 'En lastbil har 3 450 kg last. 27 % av lasten är frukt. Hur många ton frukt har lastbilen? Svara i ton med en decimal.' }.rubrik, [ ett(27, 3.45, 1, E.ton) ]),
        // [J 813, 7:H 5112] — 9,99 ≈ 10
        g({ rubrik: 'I en klass går 27 elever. 37 % av dem spelar fotboll. Hur många elever spelar fotboll? Svara i hela elever.' }.rubrik, [ ett(37, 27, 0, E.elever) ])
      ] }); },
      /* ── BLAD 3A (dagens miniräknarblad 3A, oförändrat) ── */
      '3A': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '3A', 'tak'), grupper: [
        // [J 813, 7:H 5147] — avrundas delarna först blir det 1 254 kr
        g({ rubrik: 'Omar har 2 460 kr. Han lägger 34 % av pengarna på kläder och 17 % på spel. Hur mycket lägger han sammanlagt? Svara i hela kronor.' }.rubrik, [
          steg([ rd({ etikett: 'Kläder:' }.etikett, 34, 2460, EXAKT, E.kr), rd({ etikett: 'Spel:' }.etikett, 17, 2460, EXAKT, E.kr) ],
               kombo('+', produkt(34, 2460), produkt(17, 2460), 0, E.kr)) ]),
        // [J 810, L 25]
        g({ rubrik: 'En tank rymmer 67 liter bensin. 38 % av bensinen har gått åt. Hur mycket bensin finns kvar? Svara med en decimal.' }.rubrik, [
          steg([ rd(null, 38, 67, EXAKT, E.liter) ], kombo('−', 67, produkt(38, 67), 1, E.liter)) ]),
        // [7:H 5190, J 813] — avrundas delarna först blir det 34 elever
        g({ rubrik: 'I klass 8A går 27 elever och i klass 8B går 31 elever. 51 % av eleverna i 8A och 63 % av eleverna i 8B åker buss. Hur många elever åker buss sammanlagt? Svara i hela elever.' }.rubrik, [
          steg([ rd(T.k8a, 51, 27, EXAKT, E.elever), rd(T.k8b, 63, 31, EXAKT, E.elever) ], kombo('+', produkt(51, 27), produkt(63, 31), 0, E.elever)) ]),
        // [F 2028, K 4426] — det hela i andra raden är den första radens exakta svar
        g({ rubrik: 'På en skola går 642 elever. 46 % av eleverna spelar ett instrument. 36 % av dem som spelar ett instrument spelar piano. Hur många elever spelar piano? Svara i hela elever.' }.rubrik, [
          steg([ rd({ etikett: 'Instrument:' }.etikett, 46, 642, EXAKT, E.elever), rd({ etikett: 'Piano:' }.etikett, 36, produkt(46, 642), 0, E.elever) ]) ]),
        // [7:H 5113]
        g(T.tecken, [ steg([ rd(T.vanster, 17, 643, EXAKT, E.kr), rd(T.hoger, 23, 478, EXAKT, E.kr) ]), val(ALT.tecken, ALT.tecken[0], null, true) ],
          [ { text: '17 % av 643 kr ▢ 23 % av 478 kr' }.text ]),
        // [7:G 84, K 4438]
        g(T.exakt, [ steg([ rd({ etikett: '18 % av 37:' }.etikett, 18, 37, EXAKT), rd({ etikett: '37 % av 18:' }.etikett, 37, 18, EXAKT) ]),
          val(ALT.sf, ALT.sf[0], { fraga: 'Sant eller falskt? 18 % av 37 är lika mycket som 37 % av 18.' }.fraga, true) ]),
        // [7:H 5116] — 135,84 kr mot 120 kr
        g({ rubrik: 'En jacka kostar 849 kr i båda butikerna. Butik A ger 16 % rabatt. Butik B ger 120 kr rabatt. Räkna exakt.' }.rubrik, [
          steg([ rd(T.butikA, 16, 849, EXAKT, E.kr) ]), val(ALT.butik, ALT.butik[0], T.storst, true) ]),
        // [författad]
        hittaFelet({ rubrik: 'Hur mycket är 27 % av 647 kr? Svara i hela kronor.' }.rubrik, { text: 'Maja räknar så här: 0,27 · 647 = 174,69 ≈ 174 kr' }.text, ALT.felA, 'C', 27, 647, 0, E.kr),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: 'Hur mycket är 6 % av 835 kr? Svara i hela kronor.' }.rubrik, { text: 'Noah räknar så här: 0,6 · 835 = 501 kr' }.text, ALT.felA, 'A', 6, 835, 0, E.kr),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: 'Hur mycket är 34 % av 289 kg? Svara med en decimal.' }.rubrik, { text: 'Sara räknar så här:' }.text + ' ' + delat('289', '0,34') + ' = 850 ' + E.kg, ALT.felA, 'D', 34, 289, 1, E.kg),
        // [7:E 16, J 810]
        hittaFelet({ rubrik: 'En jacka kostar 1 185 kr. Rabatten är 36 %. Hur många kronor är rabatten? Svara i hela kronor.' }.rubrik, { text: 'Leo räknar så här: 0,64 · 1 185 = 758,4 ≈ 758 kr' }.text, ALT.felA, 'B', 36, 1185, 0, E.kr),
        // [spiral blad 1, 7:G 4161]
        g({ rubrik: 'Hur mycket är 7,5 % av 2 384 kr? Svara i hela kronor.' }.rubrik, [ ett(7.5, 2384, 0, E.kr) ])
      ] }); },
      /* ── BLAD 1B (dagens miniräknarblad 1B, oförändrat) ── */
      '1B': function(){ return medNod({ titel: NAMN.miniraknare, intro: T.intro, dokument: dok('miniraknare', '1B', 'golv'), grupper: [
        // [7:G exempel 19–20, 7:H s. 210, L 10–12, J 871–872]
        g(T.hela, [ b1({ fraga: '19 % av 427 kr?' }.fraga, 19, 427, 0, E.kr), b1({ fraga: '27 % av 1 318 kr?' }.fraga, 27, 1318, 0, E.kr),
                    b1({ fraga: '34 % av 83 kg?' }.fraga, 34, 83, 1, E.kg), b1({ fraga: '58 % av 934 kr?' }.fraga, 58, 934, 0, E.kr),
                    b1({ fraga: '9 % av 263 kr?' }.fraga, 9, 263, 0, E.kr), b1({ fraga: '41 % av 97 m?' }.fraga, 41, 97, 1, E.m) ]),
        // [7:G 4161–4162, 4171, 7:H 5110]
        g(T.dec, [ b1({ fraga: '17,5 % av 293 kr?' }.fraga, 17.5, 293, 0, E.kr), b1({ fraga: '3,6 % av 2 815 kr?' }.fraga, 3.6, 2815, 0, E.kr),
                   b1({ fraga: '0,7 % av 1 465 kr?' }.fraga, 0.7, 1465, 1, E.kr), b1({ fraga: '62,5 % av 77 kg?' }.fraga, 62.5, 77, 1, E.kg),
                   b1({ fraga: '1,5 % av 734 kr?' }.fraga, 1.5, 734, 0, E.kr), b1({ fraga: '14,2 % av 239 kr?' }.fraga, 14.2, 239, 1, E.kr) ]),
        // [J 896–897, K 4212, L blå 1–5]
        g(T.bland, [ b1({ fraga: '29 % av 617 kr?' }.fraga, 29, 617, 0, E.kr), b1({ fraga: '6,5 % av 854 kr?' }.fraga, 6.5, 854, 1, E.kr),
                     b1({ fraga: '73 % av 56 kg?' }.fraga, 73, 56, 1, E.kg), b1({ fraga: '0,9 % av 2 870 kr?' }.fraga, 0.9, 2870, 0, E.kr),
                     b1({ fraga: '37 % av 763 kr?' }.fraga, 37, 763, 0, E.kr), b1({ fraga: '11,8 % av 67 m?' }.fraga, 11.8, 67, 1, E.m),
                     b1({ fraga: '3 % av 1 459 kr?' }.fraga, 3, 1459, 0, E.kr), b1({ fraga: '27,5 % av 187 kg?' }.fraga, 27.5, 187, 1, E.kg) ])
      ] }); },
      /* ── BLAD 2B (dagens miniräknarblad 2B, oförändrat) ── */
      '2B': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '2B', 'mellan'), grupper: [
        // [J 801, L 13]
        g({ rubrik: 'På en skola går 647 elever. 38 % av dem cyklar till skolan. Hur många elever cyklar? Svara i hela elever.' }.rubrik, [ ett(38, 647, 0, E.elever) ]),
        // [7:G 4156, L blå 6]
        g({ rubrik: 'Omar har sparat 4 230 kr. Han använder 16 % av pengarna till en biobiljett och mat. Hur mycket kostar det? Svara i hela kronor.' }.rubrik, [ ett(16, 4230, 0, E.kr) ]),
        // [J 880, 7:H 5117] — 8 liter = 80 dl
        g({ rubrik: 'En vattenkanna rymmer 8 liter. Den är fylld till 57 %. Hur många deciliter vatten finns i kannan? Svara i hela deciliter.' }.rubrik, [ ett(57, 80, 0, E.dl) ]),
        // [7:D 33–46, J 807]
        g({ rubrik: 'En stad har 53 180 invånare. 18,5 % av dem är över 70 år. Hur många invånare är över 70 år? Svara i hela invånare.' }.rubrik, [ ett(18.5, 53180, 0, E.invanare) ]),
        // [7:G 4161, K 4224]
        g({ rubrik: 'En dator har 256 GB lagring. Spelen tar 29 % av lagringen. Hur många GB tar spelen? Svara med en decimal.' }.rubrik, [ ett(29, 256, 1, E.gb) ]),
        // [7:H 5111] — 6 h 55 min = 415 min
        g({ rubrik: 'En skoldag är 6 timmar och 55 minuter. 17 % av tiden är raster. Hur många minuter är raster? Svara i hela minuter.' }.rubrik, [ ett(17, 415, 0, E.min) ]),
        // [J 804, L 14]
        g({ rubrik: 'En löparbana i skogen är 8,6 km. 43 % av banan går uppför. Hur många kilometer går uppför? Svara i kilometer med en decimal.' }.rubrik, [ ett(43, 8.6, 1, E.km) ]),
        // [7:G 4171, J 805]
        g({ rubrik: 'En fotbollsmatch hade 21 380 åskådare. 4,5 % av dem var barn. Hur många åskådare var barn? Svara i hela åskådare.' }.rubrik, [ ett(4.5, 21380, 0, E.askadare) ]),
        // [I 2054, J 880] — 2 870 kg = 2,87 ton
        g({ rubrik: 'En båt har 2 870 kg last. 33 % av lasten är trä. Hur många ton trä har båten? Svara i ton med en decimal.' }.rubrik, [ ett(33, 2.87, 1, E.ton) ]),
        // [J 813, 7:H 5112] — 8,99 ≈ 9
        g({ rubrik: 'I en klass går 29 elever. 31 % av dem har en katt hemma. Hur många elever har en katt? Svara i hela elever.' }.rubrik, [ ett(31, 29, 0, E.elever) ])
      ] }); },
      /* ── BLAD 3B (dagens miniräknarblad 3B, oförändrat) ── */
      '3B': function(){ return medNod({ titel: NAMN.miniraknare, dokument: dok('miniraknare', '3B', 'tak'), grupper: [
        // [J 813, 7:H 5147] — avrundas delarna först blir det 1 445 kr
        g({ rubrik: 'Alva har 3 140 kr. Hon lägger 27 % av pengarna på skor och 19 % på böcker. Hur mycket lägger hon sammanlagt? Svara i hela kronor.' }.rubrik, [
          steg([ rd({ etikett: 'Skor:' }.etikett, 27, 3140, EXAKT, E.kr), rd({ etikett: 'Böcker:' }.etikett, 19, 3140, EXAKT, E.kr) ],
               kombo('+', produkt(27, 3140), produkt(19, 3140), 0, E.kr)) ]),
        // [J 810, L 25]
        g({ rubrik: 'En tank rymmer 54 liter bensin. 43 % av bensinen har gått åt. Hur mycket bensin finns kvar? Svara med en decimal.' }.rubrik, [
          steg([ rd(null, 43, 54, EXAKT, E.liter) ], kombo('−', 54, produkt(43, 54), 1, E.liter)) ]),
        // [7:H 5190, J 813] — avrundas delarna först blir det 29 elever
        g({ rubrik: 'I klass 8A går 29 elever och i klass 8B går 26 elever. 51 % av eleverna i 8A och 52 % av eleverna i 8B har en mobil med sprucken skärm. Hur många elever har en sprucken skärm sammanlagt? Svara i hela elever.' }.rubrik, [
          steg([ rd(T.k8a, 51, 29, EXAKT, E.elever), rd(T.k8b, 52, 26, EXAKT, E.elever) ], kombo('+', produkt(51, 29), produkt(52, 26), 0, E.elever)) ]),
        // [F 2028, K 4426] — avrundas idrott först blir det 144 elever
        g({ rubrik: 'På en skola går 718 elever. 54 % av eleverna tränar en idrott. 37 % av dem som tränar en idrott spelar fotboll. Hur många elever spelar fotboll? Svara i hela elever.' }.rubrik, [
          steg([ rd({ etikett: 'Idrott:' }.etikett, 54, 718, EXAKT, E.elever), rd({ etikett: 'Fotboll:' }.etikett, 37, produkt(54, 718), 0, E.elever) ]) ]),
        // [7:H 5113]
        g(T.tecken, [ steg([ rd(T.vanster, 31, 367, EXAKT, E.kr), rd(T.hoger, 26, 434, EXAKT, E.kr) ]), val(ALT.tecken, ALT.tecken[1], null, true) ],
          [ { text: '31 % av 367 kr ▢ 26 % av 434 kr' }.text ]),
        // [7:G 84, K 4438]
        g(T.exakt, [ steg([ rd({ etikett: '23 % av 61:' }.etikett, 23, 61, EXAKT), rd({ etikett: '61 % av 23:' }.etikett, 61, 23, EXAKT) ]),
          val(ALT.sf, ALT.sf[0], { fraga: 'Sant eller falskt? 23 % av 61 är lika mycket som 61 % av 23.' }.fraga, true) ]),
        // [7:H 5116] — 115,96 kr mot 120 kr
        g({ rubrik: 'Ett par skor kostar 892 kr i båda butikerna. Butik A ger 13 % rabatt. Butik B ger 120 kr rabatt. Räkna exakt.' }.rubrik, [
          steg([ rd(T.butikA, 13, 892, EXAKT, E.kr) ]), val(ALT.butik, ALT.butik[1], T.storst, true) ]),
        // [författad]
        hittaFelet({ rubrik: 'Hur mycket är 38 % av 589 kr? Svara i hela kronor.' }.rubrik, { text: 'Elias räknar så här: 0,38 · 589 = 223,82 ≈ 223 kr' }.text, ALT.felB, 'A', 38, 589, 0, E.kr),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: 'Hur mycket är 8 % av 715 kr? Svara i hela kronor.' }.rubrik, { text: 'Ida räknar så här: 0,8 · 715 = 572 kr' }.text, ALT.felB, 'C', 8, 715, 0, E.kr),
        // [7:E 16, 7:H 5041]
        hittaFelet({ rubrik: 'Hur mycket är 26 % av 351 kg? Svara med en decimal.' }.rubrik, { text: 'Kim räknar så här:' }.text + ' ' + delat('351', '0,26') + ' = 1 350 ' + E.kg, ALT.felB, 'B', 26, 351, 1, E.kg),
        // [7:E 16, J 810]
        hittaFelet({ rubrik: 'Ett par skor kostar 945 kr. Rabatten är 17 %. Hur många kronor är rabatten? Svara i hela kronor.' }.rubrik, { text: 'Vera räknar så här: 0,83 · 945 = 784,35 ≈ 784 kr' }.text, ALT.felB, 'D', 17, 945, 0, E.kr),
        // [spiral blad 1, 7:G 4161]
        g({ rubrik: 'Hur mycket är 5,5 % av 2 618 kr? Svara i hela kronor.' }.rubrik, [ ett(5.5, 2618, 0, E.kr) ])
      ] }); }
    },
    test: function(){ return medNod({ titel: NAMN.miniraknare + ', ' + TESTNAMN.test, grupper: [
      // 1 [Blad 1]
      g({ rubrik: 'Hur mycket är 27 % av 563 kr? Svara i hela kronor. Använd miniräknaren.' }.rubrik, [ ett(27, 563, 0, E.kr) ]),
      // 2 [Blad 1]
      g({ rubrik: 'Hur mycket är 6,5 % av 1 384 kr? Svara i hela kronor. Använd miniräknaren.' }.rubrik, [ ett(6.5, 1384, 0, E.kr) ]),
      // 3 [Blad 2]
      g({ rubrik: 'En skola har 437 elever. 38 % av eleverna åker buss. Hur många elever åker buss? Svara i hela elever. Använd miniräknaren.' }.rubrik, [
        ett(38, 437, 0, E.elever) ]),
      // 4 [Blad 3] — 78,2 kr på båda sidor: C. =
      g({ rubrik: 'Räkna exakt. Sätt sedan ut rätt tecken. Använd miniräknaren.' }.rubrik, [
        steg([ rd(T.vanster, 23, 340, EXAKT, E.kr), rd(T.hoger, 17, 460, EXAKT, E.kr) ]), val(ALT.tecken, ALT.tecken[2], null, true) ],
        [ { text: '23 % av 340 kr ▢ 17 % av 460 kr' }.text ])
    ] }); }
  };
})();

/* ═════════════ TESTEN: "<Momentet>, Test 1" (moment 1–5 huvudräkning, moment 6 med miniräknare) ═════════════ */
var TEST = {
  'delenenprocent1': function(){ return Y.medNod(LOV.enprocent, { titel: NAMN.enprocent + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1a)
    g({ rubrik: 'Hur mycket är 6 % av 700 kr?' }.rubrik, [
        st(null, 700, 6, 1, E.kr) ]),
    // 2 [Blad 2]  (dagens T2)
    g({ rubrik: 'På en skola går 900 elever. 4 % av eleverna spelar schack. Hur många elever spelar schack?' }.rubrik, [
        st(null, 900, 4, 1, E.elever) ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '<', { fraga: '18 % av 300  □  5 % av 1 200' }.fraga) ])
  ] }); },
  'delentioprocent1': function(){ return Y.medNod(LOV.tioprocent, { titel: NAMN.tioprocent + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1b)
    g({ rubrik: 'Hur mycket är 80 % av 450 kr?' }.rubrik, [
        st(null, 450, 80, 10, E.kr) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: 'En bok har 160 sidor. Moa har läst 60 % av boken. Hur många sidor har hon läst?' }.rubrik, [
        st(null, 160, 60, 10, E.sidor) ]),
    // 3 [Blad 3]  (dagens T8)
    g({ rubrik: 'Ett par skor kostar 400 kr. Rabatten är 20 %. Hur många kronor är rabatten?' }.rubrik, [
        val([{ alt: 'A 20 kr' }.alt, { alt: 'B 24 kr' }.alt, { alt: 'C 80 kr' }.alt, { alt: 'D 320 kr' }.alt], 'C 80 kr') ])
  ] }); },
  'delenbrak1': function(){ return Y.medNod(LOV.brak, { titel: NAMN.brak + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T1c)
    g({ rubrik: 'Hur mycket är 75 % av 280 kr?' }.rubrik, [
        st(null, 280, 75, 25, E.kr) ]),
    // 2 [Blad 2]  (dagens T5)
    g({ rubrik: 'En mössa kostar 240 kr. Rabatten är 35 %. Hur många kronor är rabatten?' }.rubrik, [
        st(null, 240, 35, 5, E.kr) ]),
    // 3 [Blad 2]  (dagens T6, figuren)
    g({ rubrik: 'Hur lång är 65 % av sträckan?' }.rubrik, [ { typ: 'svgfigur', svg: AF ? AF.strackfigur({ delar: [{ text: { etikett: '40 mm' }.etikett }], alt: 'En sträcka som är 40 mm lång' }) : '' },
                 st(null, 40, 65, 5, E.mm) ]),
    // 4 [Blad 3]  (ny)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '>', { fraga: '75 % av 180  □  45 % av 280' }.fraga) ])
  ] }); },
  'delen1': function(){ return Y.medNod(LOV.lastal, { titel: NAMN.lastal + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T3)
    g({ rubrik: 'En bok har 360 sidor. Sara har läst 25 % av boken. Hur många sidor har hon kvar att läsa?' }.rubrik, [
        st(null, 360, 75, 25, E.sidor) ]),
    // 2 [Blad 2]  (dagens T4)
    g({ rubrik: 'Ett päron väger 150 g. 84 % av päronet är vatten och 10 % är socker.' }.rubrik, [
        st({ fraga: 'Hur många gram socker finns i päronet?' }.fraga, 150, 10, 10, E.g),
        st({ fraga: 'Hur många gram vatten finns i päronet?' }.fraga, 150, 84, 4, E.g) ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'En båt har 260 platser. 45 % av platserna är upptagna. I hamnen går 17 personer av. Hur många platser är upptagna nu?' }.rubrik, [
        tva([ hel(null, 260, 45, 5, E.platser) ], '−', 117, 17, E.platser) ])
  ] }); },
  'delenjamfor1': function(){ return Y.medNod(LOV.jamfor, { titel: NAMN.jamfor + ', ' + TESTNAMN.test, grupper: [
    // 1 [Blad 1]  (dagens T7)
    g({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, [
        val(['<', '=', '>'], '=', { fraga: '20 % av 90  □  30 % av 60' }.fraga) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: 'Leo får 15 % av 280 kr. Sara får 30 % av 140 kr. Vem får mest?' }.rubrik, [
        val([{ alt: 'A. Leo' }.alt, { alt: 'B. Sara' }.alt, { alt: 'C. De får lika mycket' }.alt], 'C. De får lika mycket') ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Ella räknade ut 20 % av 210 kr så här: "210/20 = 10,5 kr". Vad är fel?' }.rubrik, [
        val([{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Hon borde ha delat med 5, eftersom 20 % = 1/5.' }.alt, { alt: 'C. Hon borde ha multiplicerat med 20.' }.alt], 'B. Hon borde ha delat med 5, eftersom 20 % = 1/5.') ])
  ] }); },
  'delenmr1': function(){ return MR.test(); }
};

var TESTER = MID.map(function(mid){
  return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] };
});

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv. ── */
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){
    var bl = B[nyckel]();
    bl.grupper.forEach(function(gr, i){
      if(gr.logg !== LOV[mid]) throw new Error('blad-k4-delen-moment: ' + NAMN[mid] + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har fel löv');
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

/* ── SPÄRRENS GAMLA NYCKLAR → de nya momentens Blad 3, generöst, bara tillägg. k4d1/delen (sju blad): en gammal nyckel
   n (Blad n öppet, bladet före klart) öppnar Blad 3 i varje moment vars innehåll började i de gamla bladen före n:
   "p % av x" i blad 1 och 2 (1 %-steget, 10 %-steget, Procent som bråk), lästalen i blad 3 (Lästal), och blad 7
   öppet (blad 6, tvåstegen, klart) öppnar Jämföra och hitta felet, vars uppgifter stod i blad 7.
   k4d1/delen_mr (samma tre blad) blir samma nyckel i Delen med miniräknare. ── */
var OVERSATT = [ { fran: 2, moment: 'enprocent' }, { fran: 2, moment: 'tioprocent' }, { fran: 2, moment: 'brak' },
                 { fran: 4, moment: 'lastal' }, { fran: 7, moment: 'jamfor' } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    var hogst = 0;
    for(var n = 2; n <= 7; n++) if(ls.getItem('k4d1_naddNiva' + n + '_delen') === '1') hogst = n;
    OVERSATT.forEach(function(o){
      if(hogst < o.fran) return;
      var ny = 'k4d1_naddNiva3_' + ID[o.moment];
      if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
    });
    for(var k = 2; k <= 3; k++){
      if(ls.getItem('k4d1_naddNiva' + k + '_delen_mr') !== '1') continue;
      var nyk = 'k4d1_naddNiva' + k + '_' + ID.miniraknare;
      if(ls.getItem(nyk) !== '1') ls.setItem(nyk, '1');
    }
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: ?moment=delen&blad=<n><v> → momentet och bladet där de flesta av det gamla bladets uppgifter
   står nu (innehållsfilen, "Flyttat"; en deluppgift räknas som sin andel av uppgiften): blad 1 (nr 1–3 en var i
   stegmomentens Blad 1, nr 4 a, d, f i 1 %-steget) och blad 2 (5 av 12 deluppgifter) → 1 %-steget Blad 1; blad 3
   (3 av 10) → Lästal Blad 2; blad 4 (3 av 12) → 10 %-steget Blad 2; blad 5 (3 av 13) → Lästal Blad 1; blad 6 (9 av 10)
   → Lästal Blad 3; blad 7 (2 + 2 av 8, Jämföra Blad 1 och Blad 2) → Jämföra och hitta felet Blad 1, det första.
   ?moment=delen_mr&blad=<n><v> → Delen med miniräknare, samma blad (bladen är oförändrade). ── */
var GAMLA = { 1: { moment: ID.enprocent, blad: 1 }, 2: { moment: ID.enprocent, blad: 1 }, 3: { moment: ID.lastal, blad: 2 },
              4: { moment: ID.tioprocent, blad: 2 }, 5: { moment: ID.lastal, blad: 1 }, 6: { moment: ID.lastal, blad: 3 },
              7: { moment: ID.jamfor, blad: 1 } };
var GAMLA_MR = { 1: { moment: ID.miniraknare, blad: 1 }, 2: { moment: ID.miniraknare, blad: 2 }, 3: { moment: ID.miniraknare, blad: 3 } };
function gammalAdress(blad, mr){
  var tab = mr ? GAMLA_MR : GAMLA;
  var m = /^(\d)([AB])?$/i.exec(String(blad || '')) || [];
  var g0 = tab[m[1]] || tab[1];
  return { moment: g0.moment, blad: g0.blad + (m[2] || 'A').toUpperCase() };
}

W.BLAD_K4_DE_ENPROCENT   = moment('enprocent', bladen_enprocent());
W.BLAD_K4_DE_TIOPROCENT  = moment('tioprocent', bladen_tioprocent());
W.BLAD_K4_DE_BRAK        = moment('brak', bladen_brak());
W.BLAD_K4_DE_LASTAL      = moment('lastal', bladen_lastal());
W.BLAD_K4_DE_JAMFOR      = moment('jamfor', bladen_jamfor());
W.BLAD_K4_DE_MINIRAKNARE = moment('miniraknare', MR.blad);
W.BLAD_K4_DE = {
  ID: ID, LOV: LOV, NAMN: NAMN, METOD_LOV: METOD_LOV,
  momenten: function(){ return [W.BLAD_K4_DE_ENPROCENT, W.BLAD_K4_DE_TIOPROCENT, W.BLAD_K4_DE_BRAK, W.BLAD_K4_DE_LASTAL,
                                W.BLAD_K4_DE_JAMFOR, W.BLAD_K4_DE_MINIRAKNARE]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, GAMLA_MR: GAMLA_MR, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
