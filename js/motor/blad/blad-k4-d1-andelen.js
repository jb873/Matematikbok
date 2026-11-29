/* blad-k4-d1-andelen.js — MOMENTET "ANDELEN" (åk 7, kapitel 4 Procent, Del 1, moment 2): Blad 1–7, varianterna A och B (B: doc/innehall/k4-d1-procent-moment2-B.md, 2026-11-29).
   Källa: doc/innehall/k4-d1-procent-moment2.md — Joachims klartext, VERSION 3 (omsorterad 2026-11-28, facit
   kontrollräknat 2026-11-29), ordagrant. Version 2 finns i historiken.
   MOMENT OCH BLAD (KONVENTIONER, Joachim 2026-11-28): bladen har ingen titel — momentsidan visar "Blad 1" … "Blad 7",
   och bladets rubrik är momentets namn. Bara Blad 1 har rubriker som namnger metoden (Förlänga, Förkorta, Enklaste
   form, Blandat); övriga blad har ingen metod- eller typrubrik, och lästalens sorter är blandade inom bladet.
   Hakparenteserna (förlagan, [spiral], [författad]) visas inte; de står i kommentarerna. Inga hjälptexter.
   SVARSRADEN är fast i alla uppgifter (Joachim 2026-11-26): Andelen = ▢ = ▢ = ▢ = ▢ % — bladkärnans formkedja:
     ruta 1  delen / det hela EXAKT, rättas på form (48/600 godkänns, 8/100 inte) — formrutan 'exakt', staplad
     ruta 2  krävs: ett bråk med samma värde (förlängt, förkortat eller förenklat), rättas på värde — formrutan 'brak'
     ruta 3  decimalform, VALFRI: får lämnas tom; ifylld rättas den på värde — formrutan 'decimal' med valfri
     ruta 4  procent, rättas på värde — formrutan 'procent'
   Facit visar Joachims form (mellanledet ur klartexten). Blad 7 nr 1–3: två svarsrader och sedan valrutan; nr 4–8 och
   Blad 6 nr 3: valrutan. Tabellerna (Blad 4 nr 7, Blad 6 nr 2) med tabellkomponenten (matris); Blad 4 nr 6 rutnätet
   med delRuta (4 × 10 kvadratiska rutor, 10 färgade).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, därefter 80 % rätta rutor på bladet före.
   Mastery (kapitel 4:s store): lövet "Andelen" (proc-andelen:rakna, js/data/k4-taxonomi.js), som förut. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, ANDELEN = 'proc-andelen:rakna', AN = window.SvgAndel;
function rund(v){ return Math.round(v * 1e6) / 1e6; }
function g(rubrik, rader){ return Y.g(rubrik, rader); }
function medNod(blad){ return Y.medNod(ANDELEN, blad); }
var ORD = { andelen: { vansterText: 'Andelen' }.vansterText };
/* SVARSRADEN: "Andelen = del/hela = mellanled = decimal (valfri) = procent %". fraga: texten före raden ("9 av 20?",
   "Alva:"), eller ingen när frågan är uppgiftens rubrik. */
function andel(fraga, del, hela, mellan){
  var v = del / hela, r = { typ: 'flerled', vansterText: ORD.andelen, led: [
    { form: 'exakt', svar: del + '/' + hela }, { form: 'brak', svar: mellan },
    { form: 'decimal', svar: rund(v), valfri: true }, { form: 'procent', svar: rund(100 * v) } ] };
  if(fraga) r.etikett = fraga;
  return r;
}
// Flerval med valrutan: ett rätt alternativ ("A. Alva").
function val(alt, ratt, fraga){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }
function dok(blad, tak){
  return { del: 'Del 1 Procent', moment: 'Andelen', blad: blad, arskurs: 7, roll: 'kärna', metod: 'Andelen = delen / det hela',
           takregel: tak, kalla: 'doc/innehall/k4-d1-procent-moment2' + (/B$/.test(blad) ? '-B' : '') + '.md' };
}
/* Elevtext i fält (elevtext-låset). Ordagrant ur klartexten. Bladets rubrik är momentets namn (inga bladtitlar). */
var TITEL = { titel: 'Andelen' }.titel;
var I = { hur: { intro: 'Hur många procent är …' }.intro, valj: { intro: 'Välj rätt alternativ.' }.intro };
var R = {
  forl: { rubrik: 'Förlänga' }.rubrik, fork: { rubrik: 'Förkorta' }.rubrik, enk: { rubrik: 'Enklaste form' }.rubrik,
  bland: { rubrik: 'Blandat' }.rubrik
};
/* ELEVTEXTEN STÅR I FÄLT som låset läser (verktyg/elevtext-grind.js, Joachim 2026-11-27): rubrikerna i { rubrik: '…' },
   frågetexten före svarsraden och tabellernas texter i { etikett: '…' }, valrutans frågor i { fraga: '…' }. */
var BLAD = {};

/* ── BLAD 1A — "x av y": sorterad start (Förlänga, Förkorta, Enklaste form), sedan blandat ── */
BLAD['1A'] = function(){ return medNod({ titel: TITEL, intro: I.hur, dokument: dok('1A', 'golv'), grupper: [
  // [A 132, C Röd 25, G 4132]
  g(R.forl, [ andel({ etikett: '9 av 20?' }.etikett, 9, 20, '45/100'), andel({ etikett: '7 av 25?' }.etikett, 7, 25, '28/100'), andel({ etikett: '13 av 50?' }.etikett, 13, 50, '26/100'),
              andel({ etikett: '3 av 20?' }.etikett, 3, 20, '15/100') ]),
  // [C Röd 26, D 6, F 961b]
  g(R.fork, [ andel({ etikett: '18 av 300?' }.etikett, 18, 300, '6/100'), andel({ etikett: '28 av 400?' }.etikett, 28, 400, '7/100'), andel({ etikett: '44 av 1100?' }.etikett, 44, 1100, '4/100'),
              andel({ etikett: '45 av 900?' }.etikett, 45, 900, '5/100') ]),
  // [E exempel 1, F 961a, F 962]
  g(R.enk, [ andel({ etikett: '6 av 8?' }.etikett, 6, 8, '3/4'), andel({ etikett: '12 av 15?' }.etikett, 12, 15, '4/5'), andel({ etikett: '7 av 28?' }.etikett, 7, 28, '1/4'),
             andel({ etikett: '15 av 30?' }.etikett, 15, 30, '1/2') ]),
  // [D 6, E 10, E 12, G 4124]
  g(R.bland, [ andel({ etikett: '17 av 25?' }.etikett, 17, 25, '68/100'), andel({ etikett: '32 av 800?' }.etikett, 32, 800, '4/100'), andel({ etikett: '18 av 45?' }.etikett, 18, 45, '2/5'),
               andel({ etikett: '11 av 20?' }.etikett, 11, 20, '55/100'), andel({ etikett: '54 av 600?' }.etikett, 54, 600, '9/100'), andel({ etikett: '33 av 44?' }.etikett, 33, 44, '3/4') ])
] }); };

/* ── BLAD 2A — "x av y", blandat (ny i version 3) ── */
BLAD['2A'] = function(){ return medNod({ titel: TITEL, intro: I.hur, dokument: dok('2A', 'golv'), grupper: [
  g('', [ andel({ etikett: '13 av 25?' }.etikett, 13, 25, '52/100'), andel({ etikett: '63 av 900?' }.etikett, 63, 900, '7/100'),
          andel({ etikett: '27 av 36?' }.etikett, 27, 36, '3/4'), andel({ etikett: '3 av 50?' }.etikett, 3, 50, '6/100'),
          andel({ etikett: '22 av 200?' }.etikett, 22, 200, '11/100'), andel({ etikett: '11 av 44?' }.etikett, 11, 44, '1/4'),
          andel({ etikett: '37 av 50?' }.etikett, 37, 50, '74/100'), andel({ etikett: '21 av 700?' }.etikett, 21, 700, '3/100'),
          andel({ etikett: '28 av 35?' }.etikett, 28, 35, '4/5'), andel({ etikett: '18 av 25?' }.etikett, 18, 25, '72/100'),
          andel({ etikett: '36 av 1200?' }.etikett, 36, 1200, '3/100'), andel({ etikett: '16 av 32?' }.etikett, 16, 32, '1/2') ])
] }); };

/* ── BLAD 3A — lästalen blandade ── */
BLAD['3A'] = function(){ return medNod({ titel: TITEL, dokument: dok('3A', 'mellan'), grupper: [
  // [G 4125, H 5021]
  g({ rubrik: 'I en klass går 25 elever. 9 av dem spelar fotboll. Hur många procent av eleverna spelar fotboll?' }.rubrik, [ andel(null, 9, 25, '36/100') ]),
  // [H K4, H 5044]
  g({ rubrik: 'I en klass finns 12 flickor och 13 pojkar. Hur många procent av eleverna är flickor?' }.rubrik, [ andel(null, 12, 25, '48/100') ]),
  // [E exempel 1]
  g({ rubrik: 'Hur många procent är 45 minuter av en timme?' }.rubrik, [ andel(null, 45, 60, '3/4') ]),
  // [E 10, F 964]
  g({ rubrik: 'På en skola går 600 elever. 42 av dem cyklar till skolan. Hur många procent av eleverna cyklar?' }.rubrik, [ andel(null, 42, 600, '7/100') ]),
  // [författad, H 5030b]
  g({ rubrik: 'I en klass med 25 elever har 6 elever en hund och 5 elever en katt. Ingen har både hund och katt. Hur många procent av eleverna har en hund eller en katt?' }.rubrik, [ andel(null, 11, 25, '44/100') ]),
  // [G 4133, F 962]
  g({ rubrik: 'Ella har 40 kr. Hon köper en glass för 30 kr. Hur många procent av pengarna använder hon till glassen?' }.rubrik, [ andel(null, 30, 40, '3/4') ]),
  // [H 5098]
  g({ rubrik: 'På en konsert var 186 vuxna och 14 barn. Hur många procent av besökarna var barn?' }.rubrik, [ andel(null, 14, 200, '7/100') ]),
  // [G 4133]
  g({ rubrik: 'Ett spel kostar 75 kr. På rean är det 15 kr billigare. Hur många procent är rabatten?' }.rubrik, [ andel(null, 15, 75, '1/5') ]),
  // [D 17]
  g({ rubrik: 'Hur många procent är 12 minuter av en timme?' }.rubrik, [ andel(null, 12, 60, '1/5') ]),
  // [G 4219b]
  g({ rubrik: 'Ett lag spelade 16 matcher. De vann 7 och spelade oavgjort i 5. Resten förlorade de. Hur många procent av matcherna förlorade laget?' }.rubrik, [ andel(null, 4, 16, '1/4') ]),
  // [C Röd 28, G 4132]
  g({ rubrik: 'Ett lag sköt 20 straffar och gjorde mål på 17. Hur många procent av straffarna blev mål?' }.rubrik, [ andel(null, 17, 20, '85/100') ]),
  // [H 5047]
  g({ rubrik: 'Ett lag vann 9 matcher, spelade oavgjort i 4 och förlorade 2. Hur många procent av matcherna vann laget?' }.rubrik, [ andel(null, 9, 15, '3/5') ])
] }); };

/* ── BLAD 4A — lästalen blandade, spiral (nr 13–14) ── */
BLAD['4A'] = function(){ return medNod({ titel: TITEL, dokument: dok('4A', 'mellan'), grupper: [
  // [G 4130, F 965]
  g({ rubrik: 'En bok har 300 sidor. Noah har läst 27 sidor. Hur många procent av boken har han läst?' }.rubrik, [ andel(null, 27, 300, '9/100') ]),
  // [H 5079, H 5182]
  g({ rubrik: 'I en påse finns 7 röda, 5 gröna och 8 gula godisbitar. Hur många procent av godisbitarna är röda?' }.rubrik, [ andel(null, 7, 20, '35/100') ]),
  // [G 4219b, G 4259b]
  g({ rubrik: 'Noah har 800 kr. Han köper en jacka för 500 kr och en mössa för 228 kr. Hur många procent av pengarna har han kvar?' }.rubrik, [ andel(null, 72, 800, '9/100') ]),
  // [H 5039]
  g({ rubrik: 'Hur många procent är 30 minuter av 2 timmar?' }.rubrik, [ andel(null, 30, 120, '1/4') ]),
  // [E exempel 1, H 5046]
  g({ rubrik: 'I en grupp finns 16 elever. 12 av dem har en egen cykel. Hur många procent av eleverna har en egen cykel?' }.rubrik, [ andel(null, 12, 16, '3/4') ]),
  // "(Figur: ett rutnät med 4 rader och 10 rutor i varje rad. 10 rutor är färgade.)" — delRuta, kvadratiska rutor. [H 5034–5035]
  g({ rubrik: 'Hur många procent av rutorna är färgade?' }.rubrik, [ { typ: 'svgfigur', svg: AN.delRuta(4, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { kvadrat: true }) },
    andel(null, 10, 40, '1/4') ]),
  // Tabellen (tabellkomponenten): klartextens "Antal syskon 0 – 3 elever. 1 – 10 elever. 2 – 6 elever. 3 eller fler – 1 elev."
  // "Hur många procent av eleverna har" står sist i rubriken, före a) och b), som i version 2. [G 4136, H 5045]
  g({ rubrik: 'Tabellen visar hur många syskon eleverna i en grupp har. Hur många procent av eleverna har' }.rubrik, [
    { typ: 'tabell', huvud: 'kolumn', matris: [
      [{ etikett: 'Antal syskon' }.etikett, '0', '1', '2', { etikett: '3 eller fler' }.etikett],
      ['', { etikett: '3 elever' }.etikett, { etikett: '10 elever' }.etikett, { etikett: '6 elever' }.etikett, { etikett: '1 elev' }.etikett] ] },
    andel({ etikett: 'inga syskon?' }.etikett, 3, 20, '15/100'), andel({ etikett: 'ett syskon?' }.etikett, 10, 20, '1/2') ]),
  // [författad, H 5030b]
  g({ rubrik: 'I en påse finns 50 kulor. 12 är röda, 15 är blå och resten är gula. Hur många procent av kulorna är röda eller blå?' }.rubrik, [ andel(null, 27, 50, '54/100') ]),
  // [F 960, F 966a]
  g({ rubrik: 'I ett lotteri finns 50 lotter. 7 av dem ger vinst. Hur många procent av lotterna ger vinst?' }.rubrik, [ andel(null, 7, 50, '14/100') ]),
  // [H 5036, D 14]
  g({ rubrik: 'Hur många procent är 3 dm av 2 m?' }.rubrik, [ andel(null, 3, 20, '15/100') ]),
  // [H 5044]
  g({ rubrik: 'På en skola finns 552 elever och 48 vuxna. Hur många procent av alla på skolan är vuxna?' }.rubrik, [ andel(null, 48, 600, '8/100') ]),
  // [författad, H 5185c]
  g({ rubrik: 'En hylla har plats för 24 böcker. Där står 12 deckare och 6 fantasyböcker. Resten av platserna är tomma. Hur många procent av platserna är fyllda?' }.rubrik, [ andel(null, 18, 24, '3/4') ]),
  // [spiral blad 1–2, C Röd 26]
  g({ rubrik: 'Hur många procent är 33 av 300?' }.rubrik, [ andel(null, 33, 300, '11/100') ]),
  // [spiral blad 1–2, H 5024]
  g({ rubrik: 'Hur många procent är 19 av 50?' }.rubrik, [ andel(null, 19, 50, '38/100') ])
] }); };

/* ── BLAD 5A — lästalen blandade, spiral (nr 13–14) ── */
BLAD['5A'] = function(){ return medNod({ titel: TITEL, dokument: dok('5A', 'mellan'), grupper: [
  // [G 4130, F 1032]
  g({ rubrik: 'En glasskiosk sålde 800 glassar en dag. 64 av dem var chokladglass. Hur många procent av glassarna var chokladglass?' }.rubrik, [ andel(null, 64, 800, '8/100') ]),
  // [H 5044]
  g({ rubrik: 'I en grupp finns 9 flickor och 6 pojkar. Hur många procent av gruppen är pojkar?' }.rubrik, [ andel(null, 6, 15, '2/5') ]),
  // [E 14, D 14]
  g({ rubrik: 'Hur många procent är 7 dl av 2 liter?' }.rubrik, [ andel(null, 7, 20, '35/100') ]),
  // [författad, H 5185c]
  g({ rubrik: 'Ett bibliotek lånade ut 700 böcker en vecka. 35 var serieböcker och 21 var ljudböcker. Hur många procent av böckerna var serieböcker eller ljudböcker?' }.rubrik, [ andel(null, 56, 700, '8/100') ]),
  // [F 962, H 5028]
  g({ rubrik: 'Av 30 elever i en klass har 12 glasögon. Hur många procent av eleverna har glasögon?' }.rubrik, [ andel(null, 12, 30, '2/5') ]),
  // [H 5182]
  g({ rubrik: 'I en kör sjunger 16 flickor och 9 pojkar. Hur många procent av körens medlemmar är pojkar?' }.rubrik, [ andel(null, 9, 25, '36/100') ]),
  // [G 4133]
  g({ rubrik: 'En jacka kostar 800 kr. På rean är den 56 kr billigare. Hur många procent är rabatten?' }.rubrik, [ andel(null, 56, 800, '7/100') ]),
  // [H 5036–5037]
  g({ rubrik: 'Hur många procent är 63 cm av 7 m?' }.rubrik, [ andel(null, 63, 700, '9/100') ]),
  // [G 4130]
  g({ rubrik: 'En korg innehåller 300 äpplen. 21 av dem är ruttna. Hur många procent av äpplena är ruttna?' }.rubrik, [ andel(null, 21, 300, '7/100') ]),
  // [G 4259b]
  g({ rubrik: 'Mira har 500 kr. Hon köper en tröja för 300 kr och en mössa för 165 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [ andel(null, 35, 500, '7/100') ]),
  // [H 5021]
  g({ rubrik: 'En simhall hade 20 besökare en morgon. 13 av dem var barn. Hur många procent av besökarna var barn?' }.rubrik, [ andel(null, 13, 20, '65/100') ]),
  // [H 5036–5037, D 14]
  g({ rubrik: 'Hur många procent är 48 cm av 6 m?' }.rubrik, [ andel(null, 48, 600, '8/100') ]),
  // [spiral blad 1–2, F 962]
  g({ rubrik: 'Hur många procent är 24 av 30?' }.rubrik, [ andel(null, 24, 30, '4/5') ]),
  // [spiral blad 1–2, H 5023]
  g({ rubrik: 'Hur många procent är 23 av 50?' }.rubrik, [ andel(null, 23, 50, '46/100') ])
] }); };

/* ── BLAD 6A — tvåstegsuppgifter, spiral (nr 10) ── */
BLAD['6A'] = function(){ return medNod({ titel: TITEL, dokument: dok('6A', 'tak'), grupper: [
  // [författad, H 5185c] — 14 + 11 = 25, 2 + 6 = 8
  g({ rubrik: 'I klass 7A går 14 elever och i klass 7B går 11 elever. I 7A har 2 elever glasögon och i 7B har 6 elever glasögon. Hur många procent av eleverna i båda klasserna har glasögon?' }.rubrik, [ andel(null, 8, 25, '32/100') ]),
  // "(Tabell: Pojkar – godkända 23, inte godkända 7. Flickor – godkända 17, inte godkända 3.)" — tabellkomponenten.
  // Frågan efter tabellen står sist i rubriken, som tabellen i Blad 4 nr 7. Facit 40/50 = 80/100 (även 4/5). [H 5185c]
  g({ rubrik: 'Tabellen visar resultatet på ett konditionstest. Hur många procent av alla som gjorde testet blev godkända?' }.rubrik, [
    { typ: 'tabell', huvud: 'rad', matris: [
      [ '', { etikett: 'Godkända' }.etikett, { etikett: 'Inte godkända' }.etikett ],
      [ { etikett: 'Pojkar' }.etikett, '23', '7' ], [ { etikett: 'Flickor' }.etikett, '17', '3' ] ] },
    andel(null, 40, 50, '80/100') ]),
  // [G 4219b]
  g({ rubrik: 'Ett fotbollslag spelade 20 matcher. Laget vann 8 matcher och spelade oavgjort i 3. Hur många procent av matcherna vann laget eller spelade oavgjort?' }.rubrik, [
    val(['A. 11 %', 'B. 40 %', 'C. 55 %'], 'C. 55 %') ]),
  // [författad, G 4259b] — 2 · 150 = 300, 600 − 300 − 270 = 30
  g({ rubrik: 'Noah har 600 kr. Han köper två tröjor för 150 kr styck och ett par skor för 270 kr. Hur många procent av pengarna har han kvar?' }.rubrik, [ andel(null, 30, 600, '5/100') ]),
  // [H 5181] — 3 + 6 = 9 röda av 18
  g({ rubrik: 'I en påse finns 3 röda, 5 gröna och 4 gula kulor. Ella lägger i 6 röda kulor till. Hur många procent av kulorna är röda nu?' }.rubrik, [ andel(null, 9, 18, '1/2') ]),
  // [D 17, H 5039] — 1 timme och 15 minuter = 75 minuter
  g({ rubrik: 'Ella tränar i 1 timme och 15 minuter. Hon springer i 30 minuter av tiden. Hur många procent av träningen springer hon?' }.rubrik, [ andel(null, 30, 75, '2/5') ]),
  // [författad, H 5084] — 20 − 5 = 15 (även 75/100)
  g({ rubrik: 'I en klass finns 12 flickor och 8 pojkar. 4 av flickorna och 1 av pojkarna spelar fotboll. Hur många procent av klassen spelar inte fotboll?' }.rubrik, [ andel(null, 15, 20, '3/4') ]),
  // [författad, G 4219b] — 150 + 234 = 384, 400 − 384 = 16
  g({ rubrik: 'En bok har 400 sidor. Omar läser 150 sidor på måndagen och 234 sidor på tisdagen. Hur många procent av boken har han kvar att läsa?' }.rubrik, [ andel(null, 16, 400, '4/100') ]),
  // [H 5042–5043] — fel helhet: 20 + 5 = 25 (även 20/100)
  g({ rubrik: 'I ett klassrum sitter 20 elever. 5 elever i klassen är sjuka och hemma. Hur många procent av klassen är sjuka?' }.rubrik, [ andel(null, 5, 25, '1/5') ]),
  // [spiral blad 1–2, H 5027]
  g({ rubrik: 'Hur många procent är 88 av 1100?' }.rubrik, [ andel(null, 88, 1100, '8/100') ])
] }); };

/* ── BLAD 7A — jämföra och hitta felet (flerval), spiral (nr 8) ── */
BLAD['7A'] = function(){ return medNod({ titel: TITEL, intro: I.valj, dokument: dok('7A', 'tak'), grupper: [
  // [G 4269, G 4140]
  g({ rubrik: 'Alva gjorde mål på 17 av 20 straffar. Leo gjorde mål på 21 av 25 straffar.' }.rubrik, [
    andel({ etikett: 'Alva:' }.etikett, 17, 20, '85/100'), andel({ etikett: 'Leo:' }.etikett, 21, 25, '84/100'),
    val(['A. Alva', 'B. Leo', 'C. De var lika bra'], 'A. Alva', { fraga: 'Vem var bäst?' }.fraga) ]),
  // [H 5031, D 11]
  g({ rubrik: 'I klass 7A cyklar 9 av 20 elever till skolan. I klass 7B cyklar 12 av 25 elever.' }.rubrik, [
    andel({ etikett: '7A:' }.etikett, 9, 20, '45/100'), andel({ etikett: '7B:' }.etikett, 12, 25, '48/100'),
    val(['A. 7A', 'B. 7B', 'C. Andelen är lika stor'], 'B. 7B', { fraga: 'I vilken klass är andelen som cyklar störst?' }.fraga) ]),
  // [H 5032]
  g({ rubrik: 'Kim fick 39 av 50 poäng på prov 1 och 18 av 24 poäng på prov 2.' }.rubrik, [
    andel({ etikett: 'Prov 1:' }.etikett, 39, 50, '78/100'), andel({ etikett: 'Prov 2:' }.etikett, 18, 24, '3/4'),
    val(['A. Prov 1', 'B. Prov 2', 'C. Lika bra på båda'], 'A. Prov 1', { fraga: 'På vilket prov lyckades Kim bäst?' }.fraga) ]),
  // [D 13, G 4104]
  g({ rubrik: 'Vilken andel är störst?' }.rubrik, [ val(['A. 2 av 25', 'B. 7 av 100', 'C. 36 av 400'], 'C. 36 av 400') ]),
  // [H 5041, E 16]
  g({ rubrik: 'Ida räknade så här: "Av 20 elever är 5 flickor. Andelen flickor = 5/15 = 1/3 ≈ 33 %."' }.rubrik, [
    val(['A. Hon har räknat med pojkarna som det hela.', 'B. Hon har förkortat fel.', 'C. Inget är fel.'],
        'A. Hon har räknat med pojkarna som det hela.', { fraga: 'Vad är fel?' }.fraga),
    val(['A. 33 %', 'B. 25 %', 'C. 5 %'], 'B. 25 %', { fraga: 'Hur många procent av eleverna är flickor?' }.fraga) ]),
  // [H 5041, H 5042–5043]
  g({ rubrik: 'Omar räknade så här: "I en påse finns 8 röda och 12 gula kulor. Andelen röda = 8/12 = 2/3 ≈ 67 %." Vad är fel?' }.rubrik, [
    val(['A. Inget är fel.', 'B. Han har förkortat fel.', 'C. Han har delat med de gula kulorna i stället för med alla kulor.'],
        'C. Han har delat med de gula kulorna i stället för med alla kulor.') ]),
  // [E 16]
  g({ rubrik: 'Sara räknade så här: "Andelen = 7/25 = 7/100 = 7 %." Vad är fel?' }.rubrik, [
    val(['A. Hon har förkortat i stället för att förlänga.', 'B. Hon har förlängt nämnaren men inte täljaren.', 'C. Inget är fel.'],
        'B. Hon har förlängt nämnaren men inte täljaren.') ]),
  // [spiral, H 5039]
  g({ rubrik: 'Hur många procent är 15 minuter av en timme?' }.rubrik, [ val(['A. 15 %', 'B. 25 %', 'C. 40 %'], 'B. 25 %') ])
] }); };

/* ══ VARIANT B (Joachim 2026-11-29) — doc/innehall/k4-d1-procent-moment2-B.md, ordagrant: samma blad, ordning, antal
   uppgifter, uppgiftstyper, komponenter, svarsrader, rättning och rubriker som A, nya sammanhang och tal. Blad 4 nr 6
   rutnätet 5 × 10 (33 färgade), Blad 4 nr 7 och Blad 6 nr 2 tabellkomponenten, Blad 6 nr 3 och Blad 7 valrutan. ══ */
function forsta(n){ var ut = []; for(var i = 0; i < n; i++) ut.push(i); return ut; }   // de n första rutorna färgade

/* ── BLAD 1B — "x av y": sorterad start, sedan blandat ── */
BLAD['1B'] = function(){ return medNod({ titel: TITEL, intro: I.hur, dokument: dok('1B', 'golv'), grupper: [
  // [A 132, C Röd 25, G 4132]
  g(R.forl, [ andel({ etikett: '19 av 20?' }.etikett, 19, 20, '95/100'), andel({ etikett: '22 av 25?' }.etikett, 22, 25, '88/100'), andel({ etikett: '47 av 50?' }.etikett, 47, 50, '94/100'),
              andel({ etikett: '24 av 25?' }.etikett, 24, 25, '96/100') ]),
  // [C Röd 26, D 6, F 961b]
  g(R.fork, [ andel({ etikett: '99 av 1100?' }.etikett, 99, 1100, '9/100'), andel({ etikett: '32 av 400?' }.etikett, 32, 400, '8/100'), andel({ etikett: '84 av 1200?' }.etikett, 84, 1200, '7/100'),
              andel({ etikett: '72 av 900?' }.etikett, 72, 900, '8/100') ]),
  // [E exempel 1, F 961a, F 962]
  g(R.enk, [ andel({ etikett: '39 av 52?' }.etikett, 39, 52, '3/4'), andel({ etikett: '44 av 55?' }.etikett, 44, 55, '4/5'), andel({ etikett: '14 av 56?' }.etikett, 14, 56, '1/4'),
             andel({ etikett: '11 av 22?' }.etikett, 11, 22, '1/2') ]),
  // [D 6, E 10, E 12, G 4124]
  g(R.bland, [ andel({ etikett: '49 av 50?' }.etikett, 49, 50, '98/100'), andel({ etikett: '96 av 1200?' }.etikett, 96, 1200, '8/100'), andel({ etikett: '36 av 45?' }.etikett, 36, 45, '4/5'),
               andel({ etikett: '33 av 50?' }.etikett, 33, 50, '66/100'), andel({ etikett: '77 av 700?' }.etikett, 77, 700, '11/100'), andel({ etikett: '28 av 70?' }.etikett, 28, 70, '2/5') ])
] }); };

/* ── BLAD 2B — "x av y", blandat ── */
BLAD['2B'] = function(){ return medNod({ titel: TITEL, intro: I.hur, dokument: dok('2B', 'golv'), grupper: [
  g('', [ andel({ etikett: '23 av 25?' }.etikett, 23, 25, '92/100'), andel({ etikett: '132 av 1200?' }.etikett, 132, 1200, '11/100'),
          andel({ etikett: '52 av 65?' }.etikett, 52, 65, '4/5'), andel({ etikett: '31 av 50?' }.etikett, 31, 50, '62/100'),
          andel({ etikett: '55 av 500?' }.etikett, 55, 500, '11/100'), andel({ etikett: '13 av 65?' }.etikett, 13, 65, '1/5'),
          andel({ etikett: '29 av 50?' }.etikett, 29, 50, '58/100'), andel({ etikett: '54 av 900?' }.etikett, 54, 900, '6/100'),
          andel({ etikett: '26 av 65?' }.etikett, 26, 65, '2/5'), andel({ etikett: '1 av 20?' }.etikett, 1, 20, '5/100'),
          andel({ etikett: '28 av 700?' }.etikett, 28, 700, '4/100'), andel({ etikett: '14 av 28?' }.etikett, 14, 28, '1/2') ])
] }); };

/* ── BLAD 3B — lästalen blandade ── */
BLAD['3B'] = function(){ return medNod({ titel: TITEL, dokument: dok('3B', 'mellan'), grupper: [
  // [G 4125, H 5021]
  g({ rubrik: 'I en orkester spelar 50 elever. 34 av dem spelar fiol. Hur många procent av eleverna spelar fiol?' }.rubrik, [ andel(null, 34, 50, '68/100') ]),
  // [H K4, H 5044] — 13 + 39 = 52
  g({ rubrik: 'I en simgrupp finns 13 pojkar och 39 flickor. Hur många procent av gruppen är pojkar?' }.rubrik, [ andel(null, 13, 52, '1/4') ]),
  // [E exempel 1] — tre kvart = 45 minuter
  g({ rubrik: 'Hur många procent är 27 minuter av tre kvart?' }.rubrik, [ andel(null, 27, 45, '3/5') ]),
  // [E 10, F 964]
  g({ rubrik: 'På en skola går 900 elever. 36 av dem går i skolans schackklubb. Hur många procent av eleverna går i schackklubben?' }.rubrik, [ andel(null, 36, 900, '4/100') ]),
  // [författad, H 5030b] — 16 + 12 = 28
  g({ rubrik: 'I en årskurs med 50 elever spelar 16 elever fotboll och 12 elever innebandy. Ingen spelar båda. Hur många procent av eleverna spelar fotboll eller innebandy?' }.rubrik, [ andel(null, 28, 50, '56/100') ]),
  // [G 4133, F 962]
  g({ rubrik: 'Omar har 75 kr. Han köper en bok för 45 kr. Hur många procent av pengarna använder han till boken?' }.rubrik, [ andel(null, 45, 75, '3/5') ]),
  // [H 5098] — 712 + 88 = 800
  g({ rubrik: 'På en match var 712 vuxna och 88 barn. Hur många procent av åskådarna var barn?' }.rubrik, [ andel(null, 88, 800, '11/100') ]),
  // [G 4133]
  g({ rubrik: 'En bok kostar 65 kr. På rean är den 13 kr billigare. Hur många procent är rabatten?' }.rubrik, [ andel(null, 13, 65, '1/5') ]),
  // [D 17] — 5 cm = 50 mm
  g({ rubrik: 'Hur många procent är 46 mm av 5 cm?' }.rubrik, [ andel(null, 46, 50, '92/100') ]),
  // [G 4219b] — 48 − 22 − 14 = 12
  g({ rubrik: 'Ett ishockeylag spelade 48 matcher. Laget vann 22 och spelade oavgjort i 14. Resten förlorade de. Hur många procent av matcherna förlorade laget?' }.rubrik, [ andel(null, 12, 48, '1/4') ]),
  // [C Röd 28, G 4132]
  g({ rubrik: 'En basketspelare kastade 50 straffkast och satte 44. Hur många procent av straffkasten satte hon?' }.rubrik, [ andel(null, 44, 50, '88/100') ]),
  // [H 5047] — 33 + 15 + 7 = 55
  g({ rubrik: 'En klubb har 33 juniorer, 15 seniorer och 7 veteraner. Hur många procent av medlemmarna är juniorer?' }.rubrik, [ andel(null, 33, 55, '3/5') ])
] }); };

/* ── BLAD 4B — lästalen blandade, spiral (nr 13–14) ── */
BLAD['4B'] = function(){ return medNod({ titel: TITEL, dokument: dok('4B', 'mellan'), grupper: [
  // [G 4130, F 965]
  g({ rubrik: 'En bok har 500 sidor. Ida har läst 30 sidor. Hur många procent av boken har hon läst?' }.rubrik, [ andel(null, 30, 500, '6/100') ]),
  // [H 5079, H 5182] — 16 + 15 + 19 = 50
  g({ rubrik: 'I en påse finns 16 röda, 15 gröna och 19 gula kulor. Hur många procent av kulorna är röda?' }.rubrik, [ andel(null, 16, 50, '32/100') ]),
  // [G 4219b, G 4259b] — 1100 − 800 − 245 = 55
  g({ rubrik: 'Ida har 1 100 kr. Hon köper en mobil för 800 kr och ett skal för 245 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [ andel(null, 55, 1100, '5/100') ]),
  // [H 5039] — 1 timme och 10 minuter = 70 minuter
  g({ rubrik: 'Hur många procent är 42 minuter av 1 timme och 10 minuter?' }.rubrik, [ andel(null, 42, 70, '3/5') ]),
  // [E exempel 1, H 5046]
  g({ rubrik: 'I en årskurs finns 70 elever. 56 av dem har en egen cykel. Hur många procent av eleverna har en egen cykel?' }.rubrik, [ andel(null, 56, 70, '4/5') ]),
  // "(Figur: ett rutnät med 5 rader och 10 rutor i varje rad. 33 rutor är färgade.)" — delRuta, kvadratiska rutor. [H 5034–5035]
  g({ rubrik: 'Hur många procent av rutorna är färgade?' }.rubrik, [ { typ: 'svgfigur', svg: AN.delRuta(5, 10, forsta(33), { kvadrat: true }) },
    andel(null, 33, 50, '66/100') ]),
  // Tabellen (tabellkomponenten): "Antal syskon 0 – 1 elev. 1 – 22 elever. 2 – 18 elever. 3 eller fler – 9 elever."
  // Rubriken som i A. [G 4136, H 5045]
  g({ rubrik: 'Tabellen visar hur många syskon eleverna i en grupp har. Hur många procent av eleverna har' }.rubrik, [
    { typ: 'tabell', huvud: 'kolumn', matris: [
      [{ etikett: 'Antal syskon' }.etikett, '0', '1', '2', { etikett: '3 eller fler' }.etikett],
      ['', { etikett: '1 elev' }.etikett, { etikett: '22 elever' }.etikett, { etikett: '18 elever' }.etikett, { etikett: '9 elever' }.etikett] ] },
    andel({ etikett: 'inga syskon?' }.etikett, 1, 50, '2/100'), andel({ etikett: 'ett syskon?' }.etikett, 22, 50, '44/100') ]),
  // [författad, H 5030b] — 7 + 8 = 15 (även 3/5)
  g({ rubrik: 'I en påse finns 25 kulor. 7 är röda, 8 är blå och resten är gula. Hur många procent av kulorna är röda eller blå?' }.rubrik, [ andel(null, 15, 25, '60/100') ]),
  // [F 960, F 966a]
  g({ rubrik: 'I ett lotteri finns 20 lotter. 1 av dem ger vinst. Hur många procent av lotterna ger vinst?' }.rubrik, [ andel(null, 1, 20, '5/100') ]),
  // [H 5036, D 14] — 5 m = 50 dm
  g({ rubrik: 'Hur många procent är 4 dm av 5 m?' }.rubrik, [ andel(null, 4, 50, '8/100') ]),
  // [H 5044] — 760 + 40 = 800
  g({ rubrik: 'På en skola finns 760 elever och 40 vuxna. Hur många procent av alla på skolan är vuxna?' }.rubrik, [ andel(null, 40, 800, '5/100') ]),
  // [författad, H 5185c] — 30 + 12 = 42
  g({ rubrik: 'En buss har 56 platser. På bussen sitter 30 vuxna och 12 barn. Resten av platserna är tomma. Hur många procent av platserna är upptagna?' }.rubrik, [ andel(null, 42, 56, '3/4') ]),
  // [spiral blad 1–2, C Röd 26]
  g({ rubrik: 'Hur många procent är 48 av 1 200?' }.rubrik, [ andel(null, 48, 1200, '4/100') ]),
  // [spiral blad 1–2, H 5024]
  g({ rubrik: 'Hur många procent är 6 av 25?' }.rubrik, [ andel(null, 6, 25, '24/100') ])
] }); };

/* ── BLAD 5B — lästalen blandade, spiral (nr 13–14) ── */
BLAD['5B'] = function(){ return medNod({ titel: TITEL, dokument: dok('5B', 'mellan'), grupper: [
  // [G 4130, F 1032]
  g({ rubrik: 'En kiosk sålde 1 200 korvar en dag. 72 av dem var vegetariska. Hur många procent av korvarna var vegetariska?' }.rubrik, [ andel(null, 72, 1200, '6/100') ]),
  // [H 5044] — 36 + 9 = 45
  g({ rubrik: 'I en dansgrupp finns 36 flickor och 9 pojkar. Hur många procent av gruppen är pojkar?' }.rubrik, [ andel(null, 9, 45, '1/5') ]),
  // [E 14, D 14] — 5 liter = 50 dl
  g({ rubrik: 'Hur många procent är 6 dl av 5 liter?' }.rubrik, [ andel(null, 6, 50, '12/100') ]),
  // [författad, H 5185c] — 12 + 8 = 20
  g({ rubrik: 'Ett kafé sålde 400 bullar en dag. 12 var veganska och 8 var glutenfria. Hur många procent av bullarna var veganska eller glutenfria?' }.rubrik, [ andel(null, 20, 400, '5/100') ]),
  // [F 962, H 5028]
  g({ rubrik: 'Av 55 elever i en årskurs har 22 glasögon. Hur många procent av eleverna har glasögon?' }.rubrik, [ andel(null, 22, 55, '2/5') ]),
  // [H 5182] — 26 + 24 = 50
  g({ rubrik: 'I en orkester spelar 26 flickor och 24 pojkar. Hur många procent av orkesterns medlemmar är pojkar?' }.rubrik, [ andel(null, 24, 50, '48/100') ]),
  // [G 4133]
  g({ rubrik: 'En mobil kostar 1 200 kr. På rean är den 60 kr billigare. Hur många procent är rabatten?' }.rubrik, [ andel(null, 60, 1200, '5/100') ]),
  // [H 5036–5037] — 8 m = 800 cm
  g({ rubrik: 'Hur många procent är 24 cm av 8 m?' }.rubrik, [ andel(null, 24, 800, '3/100') ]),
  // [G 4130]
  g({ rubrik: 'En låda innehåller 600 ägg. 18 av dem är trasiga. Hur många procent av äggen är trasiga?' }.rubrik, [ andel(null, 18, 600, '3/100') ]),
  // [G 4259b] — 700 − 450 − 208 = 42
  g({ rubrik: 'Leo har 700 kr. Han köper ett par skor för 450 kr och en tröja för 208 kr. Hur många procent av pengarna har han kvar?' }.rubrik, [ andel(null, 42, 700, '6/100') ]),
  // [H 5021]
  g({ rubrik: 'En simhall hade 50 besökare en morgon. 32 av dem var barn. Hur många procent av besökarna var barn?' }.rubrik, [ andel(null, 32, 50, '64/100') ]),
  // [H 5036–5037, D 14] — 5 m = 500 cm
  g({ rubrik: 'Hur många procent är 20 cm av 5 m?' }.rubrik, [ andel(null, 20, 500, '4/100') ]),
  // [spiral blad 1–2, F 962]
  g({ rubrik: 'Hur många procent är 13 av 52?' }.rubrik, [ andel(null, 13, 52, '1/4') ]),
  // [spiral blad 1–2, H 5023]
  g({ rubrik: 'Hur många procent är 1 av 25?' }.rubrik, [ andel(null, 1, 25, '4/100') ])
] }); };

/* ── BLAD 6B — tvåstegsuppgifter, spiral (nr 10) ── */
BLAD['6B'] = function(){ return medNod({ titel: TITEL, dokument: dok('6B', 'tak'), grupper: [
  // [författad, H 5185c] — 24 + 26 = 50, 14 + 12 = 26
  g({ rubrik: 'I klass 7C går 24 elever och i klass 7D går 26 elever. I 7C spelar 14 elever ett instrument och i 7D spelar 12 elever ett instrument. Hur många procent av eleverna i båda klasserna spelar ett instrument?' }.rubrik, [ andel(null, 26, 50, '52/100') ]),
  // "(Tabell: Pojkar – godkända 18, inte godkända 7. Flickor – godkända 20, inte godkända 5.)" — som i A. [H 5185c]
  g({ rubrik: 'Tabellen visar resultatet på ett simtest. Hur många procent av alla som gjorde testet blev godkända?' }.rubrik, [
    { typ: 'tabell', huvud: 'rad', matris: [
      [ '', { etikett: 'Godkända' }.etikett, { etikett: 'Inte godkända' }.etikett ],
      [ { etikett: 'Pojkar' }.etikett, '18', '7' ], [ { etikett: 'Flickor' }.etikett, '20', '5' ] ] },
    andel(null, 38, 50, '76/100') ]),
  // [G 4219b]
  g({ rubrik: 'Ett fotbollslag spelade 25 matcher. Laget vann 15 matcher och spelade oavgjort i 7. Hur många procent av matcherna vann laget eller spelade oavgjort?' }.rubrik, [
    val(['A. 22 %', 'B. 60 %', 'C. 88 %'], 'C. 88 %') ]),
  // [författad, G 4259b] — 3 · 120 = 360, 800 − 360 − 352 = 88
  g({ rubrik: 'Ida har 800 kr. Hon köper tre böcker för 120 kr styck och ett par skor för 352 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, [ andel(null, 88, 800, '11/100') ]),
  // [H 5181] — 2 + 10 = 12 röda av 20 (även 3/5)
  g({ rubrik: 'I en påse finns 2 röda, 5 gröna och 3 gula kulor. Leo lägger i 10 röda kulor till. Hur många procent av kulorna är röda nu?' }.rubrik, [ andel(null, 12, 20, '60/100') ]),
  // [D 17, H 5039] — 1 timme och 5 minuter = 65 minuter
  g({ rubrik: 'Leo tränar i 1 timme och 5 minuter. Han cyklar i 39 minuter av tiden. Hur många procent av träningen cyklar han?' }.rubrik, [ andel(null, 39, 65, '3/5') ]),
  // [författad, H 5084] — 50 − 14 = 36
  g({ rubrik: 'I en årskurs finns 28 flickor och 22 pojkar. 9 av flickorna och 5 av pojkarna spelar handboll. Hur många procent av årskursen spelar inte handboll?' }.rubrik, [ andel(null, 36, 50, '72/100') ]),
  // [författad, G 4219b] — 250 + 314 = 564, 600 − 564 = 36
  g({ rubrik: 'En bok har 600 sidor. Ida läser 250 sidor på lördagen och 314 sidor på söndagen. Hur många procent av boken har hon kvar att läsa?' }.rubrik, [ andel(null, 36, 600, '6/100') ]),
  // [H 5042–5043] — fel helhet: 38 + 12 = 50
  g({ rubrik: 'I en aula sitter 38 elever ur årskursen. 12 elever i årskursen är på studiebesök. Hur många procent av årskursen är på studiebesök?' }.rubrik, [ andel(null, 12, 50, '24/100') ]),
  // [spiral blad 1–2, H 5027]
  g({ rubrik: 'Hur många procent är 25 av 500?' }.rubrik, [ andel(null, 25, 500, '5/100') ])
] }); };

/* ── BLAD 7B — jämföra och hitta felet (flerval), spiral (nr 8) ── */
BLAD['7B'] = function(){ return medNod({ titel: TITEL, intro: I.valj, dokument: dok('7B', 'tak'), grupper: [
  // [G 4269, G 4140]
  g({ rubrik: 'Moa gjorde mål på 46 av 50 straffar. Elias gjorde mål på 24 av 25 straffar.' }.rubrik, [
    andel({ etikett: 'Moa:' }.etikett, 46, 50, '92/100'), andel({ etikett: 'Elias:' }.etikett, 24, 25, '96/100'),
    val(['A. Moa', 'B. Elias', 'C. De var lika bra'], 'B. Elias', { fraga: 'Vem var bäst?' }.fraga) ]),
  // [H 5031, D 11]
  g({ rubrik: 'I klass 7C cyklar 24 av 25 elever till skolan. I klass 7D cyklar 48 av 50 elever.' }.rubrik, [
    andel({ etikett: '7C:' }.etikett, 24, 25, '96/100'), andel({ etikett: '7D:' }.etikett, 48, 50, '96/100'),
    val(['A. 7C', 'B. 7D', 'C. Andelen är lika stor'], 'C. Andelen är lika stor', { fraga: 'I vilken klass är andelen som cyklar störst?' }.fraga) ]),
  // [H 5032]
  g({ rubrik: 'Kim fick 33 av 50 poäng på prov 1 och 52 av 65 poäng på prov 2.' }.rubrik, [
    andel({ etikett: 'Prov 1:' }.etikett, 33, 50, '66/100'), andel({ etikett: 'Prov 2:' }.etikett, 52, 65, '4/5'),
    val(['A. Prov 1', 'B. Prov 2', 'C. Lika bra på båda'], 'B. Prov 2', { fraga: 'På vilket prov lyckades Kim bäst?' }.fraga) ]),
  // [D 13, G 4104]
  g({ rubrik: 'Vilken andel är störst?' }.rubrik, [ val(['A. 1 av 20', 'B. 6 av 100', 'C. 28 av 700'], 'B. 6 av 100') ]),
  // [H 5041, E 16]
  g({ rubrik: 'Elsa räknade så här: "Av 40 elever är 8 pojkar. Andelen pojkar = 8/32 = 1/4 = 0,25 = 25 %."' }.rubrik, [
    val(['A. Hon har räknat med flickorna som det hela.', 'B. Hon har förkortat fel.', 'C. Inget är fel.'],
        'A. Hon har räknat med flickorna som det hela.', { fraga: 'Vad är fel?' }.fraga),
    val(['A. 20 %', 'B. 25 %', 'C. 8 %'], 'A. 20 %', { fraga: 'Hur många procent av eleverna är pojkar?' }.fraga) ]),
  // [H 5041, H 5042–5043]
  g({ rubrik: 'Leo räknade så här: "I en låda finns 18 blå och 32 vita pennor. Andelen blå = 18/32 ≈ 56 %." Vad är fel?' }.rubrik, [
    val(['A. Han har delat med de vita pennorna i stället för med alla pennor.', 'B. Han har förkortat fel.', 'C. Inget är fel.'],
        'A. Han har delat med de vita pennorna i stället för med alla pennor.') ]),
  // [E 16]
  g({ rubrik: 'Sara räknade så här: "Andelen = 42/700 = 42/100 = 42 %." Vad är fel?' }.rubrik, [
    val(['A. Hon har förkortat nämnaren men inte täljaren.', 'B. Hon har förlängt i stället för att förkorta.', 'C. Inget är fel.'],
        'A. Hon har förkortat nämnaren men inte täljaren.') ]),
  // [spiral, H 5039]
  g({ rubrik: 'Hur många procent är 3 månader av ett år?' }.rubrik, [ val(['A. 25 %', 'B. 3 %', 'C. 30 %'], 'A. 25 %') ])
] }); };

/* MOMENTET: sju blad, varianterna A och B (B 2026-11-29), utan bladtitlar (momentsidan: "Blad 1" … "Blad 7"). Spärren: NivaRad, krav 80 % rätta
   rutor på bladet före; Blad 1 och 2 alltid öppna. */
var MOMENT = { titel: 'Andelen', varianter: ['A', 'B'],
  nivaPrefix: 'k4d1', nivaId: 'andelen', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' }, { nr: 4, titel: '' }, { nr: 5, titel: '' },
          { nr: 6, titel: '' }, { nr: 7, titel: '' } ] };

window.BLAD_K4_D1_ANDELEN = {
  MOMENT: MOMENT,
  // Svarsraden och valrutan för testet och metodträningen (blad-k4-d1-test.js, blad-k4-d1-metod.js): samma rad som bladen.
  TYPER: { andel: andel, val: val, ANDELEN: ANDELEN },
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
