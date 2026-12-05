/* blad-ak8-k3-d2-repetition.js — ÅTTANS KAPITEL 3 PROCENT, MOMENT 2 "REPETITION FRÅN ÅK 7" (Joachim 2026-12-04): Blad 1–4,
   variant A, och Test 1.
   Källa: doc/innehall/ak8-procent-moment2.md och doc/innehall/ak8-procent-moment2-test1.md — klartexten, kontrollräknad
   av ramverkschatten 2026-12-04, ordagrant. Hakparenteserna (förlagan, [spiral blad 1], testets [Blad n, Tn]) visas inte;
   de står i kommentarerna. Inga hjälptexter.
   BLADEN HAR INGEN TITEL (KONVENTIONER, MOMENT OCH BLAD): momentsidan visar "Blad 1" … "Blad 4", bladets rubrik är
   momentets namn. Typen står aldrig i en rubrik.
   TYPVALET (BESLUT Joachim 2026-12-02; samma komponent och regler som sjuans Problemlösning, blad-k4-d2-problemlosning.js):
   "Vad söks?  andelen  delen  det hela" på varje uppgift och deluppgift. Fel val blir rött och ingen svarsrad visas; rätt
   val visar svarsraden som hör till typen. Det första valet räknas och loggas till Välja metod.
     · Uppgifter: valet på gruppen (grupp.typval), efter rubriken; alla gruppens rader dolda tills valet är rätt.
     · Deluppgifter (Blad 4 nr 3): valet på raden (rad.typval), efter deluppgiftens fråga.
   SVARSRADERNA är sjuans, ingen ny radtyp: Andelens fasta rad (blad-k4-d1-andelen.js, TYPER.andel), Delens stegrad
   (blad-k4-d1-delen.js, TYPER.st) och Det helas spegelvända stegrad med Resten-raden där svaret är det som är kvar
   (blad-k4-d1-hela.js, TYPER.h och rest). Samma rättning: leden på värde och på att de hänger ihop, mittraden får stå
   tom när procenttalet redan är ett steg, decimalformen i andelens kedja är valfri.
   JÄMFÖRELSERNA (Blad 4 nr 1, 2, 7 och 8): två eller tre svarsrader märkta med namnen (som Plugg Delen nr 9), sedan
   uppgiftens val. Uppgiften är en deluppgift: raderna efter den första är fortsättningsrader (rad.forts), så ingen rad
   får en bokstav. Andelens rad bär namnet före kedjan (rad.etikett, som sjuans Andelen Blad 7); stegraden har namnet
   på raden ovanför (rad.fraga). Nr 8 C (1/4 av 88) är en lucka med bråket staplat (rad.tabb, matteUt).
   Blad 4 nr 3: rutan står i likheten under rubriken, "20 % av 120 = ▢ % av 80" (Joachim 2026-12-05) — en luckrad som
   fortsättningsrad (ingen bokstav) först i uppgiften, facit 30, loggad till Andelen; sedan a) och b) med var sitt typval.
   Blad 4 nr 4, 5 och 6 och testets nr 8: efter valet uppgiftens eget format (flerval, ringa in), utan svarsrad, som
   sjuans Problemlösning Blad 5. Nr 5 ringa in med valrutan med flera rätt (rad.flera).
   MASTERY (kapitel 4:s store, js/mastery-k4.js — samma löv som sjuan): typvalet loggar sitt första val i "Välja metod"
   (proc-valja:metod); svarsraden — och uppgiftens flerval — loggar till typens löv: Andelen (proc-andelen:rakna),
   Delen (proc-delen:rakna) eller Det hela (proc-hela:rakna). Åttans kunskapsläge (ak8/k3/kunskapslage) läser storen
   med åttans scope: sjuans löv är repetition och står i färg.
   Spärren: NivaRad (prefix ak8k3d2, id repetition) — Blad 1 och 2 öppna, därefter 80 % rätta rutor på bladet före.
   Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT, A = window.BLAD_K4_D1_ANDELEN, D = window.BLAD_K4_D1_DELEN, H = window.BLAD_K4_D1_HELA;
if(!P || !A || !D || !H) return;
var andel = A.TYPER.andel, st = D.TYPER.st, h = H.TYPER.h, rest = H.TYPER.rest;
var VALJA = 'proc-valja:metod';
var NOD = { andelen: A.TYPER.ANDELEN, delen: D.TYPER.DELEN, hela: H.TYPER.HELA };

/* Elevtext i fält (elevtext-låset). Ordagrant ur klartexten. */
var TITEL = { titel: 'Repetition från åk 7' }.titel, TITEL_TEST = { titel: 'Repetition från åk 7, Test 1' }.titel;
var VAL = { fraga: { fraga: 'Vad söks?' }.fraga,
            andelen: { etikett: 'andelen' }.etikett, delen: { etikett: 'delen' }.etikett, hela: { etikett: 'det hela' }.etikett };
var E = { kr: 'kr', kg: 'kg', sidor: 'sidor', g: 'g', lotter: 'lotter', akare: 'åkare', medlemmar: 'medlemmar', km: 'km',
          elever: 'elever', agg: 'ägg', bollar: 'bollar' };

/* TYPVALET: valrutans data, med typvalets nod. typ = 'andelen' | 'delen' | 'hela'. */
function tv(typ){ return { fraga: VAL.fraga, alt: [VAL.andelen, VAL.delen, VAL.hela], ratt: VAL[typ], logg: VALJA, loggStore: 'k4' }; }
// Uppgift med valet på gruppen: rubriken, valet, och raderna (loggar till typens nod) dolda tills valet är rätt.
function u(rubrik, typ, rader, meningar){
  var gr = { rubrik: rubrik, rader: rader, typval: tv(typ), logg: NOD[typ], loggStore: 'k4' };
  if(meningar) gr.meningar = meningar;
  return gr;
}
// Uppgift med deluppgifter, var och en med sitt val (rad.typval) och sin nod (rad.logg).
function ud(rubrik, rader, meningar){
  var gr = { rubrik: rubrik, rader: rader, logg: VALJA, loggStore: 'k4' };
  if(meningar) gr.meningar = meningar;
  return gr;
}
function del(typ, fraga, r){ r.fraga = fraga; r.typval = tv(typ); r.logg = NOD[typ]; r.loggStore = 'k4'; return r; }
// Svarsraderna (sjuans): andelen = del/hela, mellanledet ur facit; delen = stegraden; det hela = den spegelvända.
function an(d, hel, mellan, namn){ return andel(namn || null, d, hel, mellan); }
function de(hel, p, steg, enhet){ return st(null, hel, p, steg, enhet || ''); }
function he(p, d, steg, enhet){ return h(null, p, d, steg, enhet || ''); }
function val(alt, ratt, fraga, flera){
  var r = { typ: 'valruta', matte: true, alt: alt, ratt: [].concat(ratt) };
  if(fraga) r.fraga = fraga;
  if(flera) r.flera = true;
  return r;
}
// JÄMFÖRELSEN: stegraden med namnet på raden ovanför, och fortsättningsraden (ingen egen bokstav).
function namn(etikett, r){ r.fraga = etikett; return r; }
function forts(r){ r.forts = true; return r; }
function dok(blad, tak, kalla){
  return { del: 'Moment 2 Repetition från åk 7', moment: 'Repetition från åk 7', blad: blad, arskurs: 8, roll: 'kärna',
           metod: 'Vad söks? Andelen, delen eller det hela — sedan sjuans svarsrad', takregel: tak,
           kalla: kalla || 'doc/innehall/ak8-procent-moment2.md' };
}
var BLAD = {};

/* ── BLAD 1A — Korta uppgifter, blandat ── */
BLAD['1A'] = function(){ return { titel: TITEL, dokument: dok('1A', 'golv'), grupper: [
  u({ rubrik: 'Hur många procent är 39 av 150?' }.rubrik, 'andelen', [ an(39, 150, '26/100') ]),   // [J 841, J 787d]
  u({ rubrik: 'Hur mycket är 6 % av 1 500 kr?' }.rubrik, 'delen', [ de(1500, 6, 1, E.kr) ]),   // [J 871]
  u({ rubrik: '9 % är 54 kr. Hur mycket är 100 %?' }.rubrik, 'hela', [ he(9, 54, 1, E.kr) ]),   // [K 4504]
  u({ rubrik: 'Hur många procent är 48 av 64?' }.rubrik, 'andelen', [ an(48, 64, '3/4') ]),   // [L 16]
  u({ rubrik: 'Hur mycket är 40 % av 140 kr?' }.rubrik, 'delen', [ de(140, 40, 10, E.kr) ]),   // [J 872]
  u({ rubrik: '75 % är 54 kr. Hur mycket är 100 %?' }.rubrik, 'hela', [ he(75, 54, 25, E.kr) ]),   // [K 4510]
  u({ rubrik: 'Hur många procent är 45 av 250?' }.rubrik, 'andelen', [ an(45, 250, '18/100') ]),   // [J 898, J 787d]
  u({ rubrik: 'Hur mycket är 75 % av 36 kr?' }.rubrik, 'delen', [ de(36, 75, 25, E.kr) ]),   // [L 7]
  u({ rubrik: '12 % är 30 kr. Hur mycket är 100 %?' }.rubrik, 'hela', [ he(12, 30, 4, E.kr) ]),   // [G 246]
  u({ rubrik: 'Hur många procent är 54 av 120?' }.rubrik, 'andelen', [ an(54, 120, '45/100') ]),   // [J 899, L blå 15]
  u({ rubrik: '7 % motsvarar 91 kr. Hur mycket är 100 %?' }.rubrik, 'hela', [ he(7, 91, 1, E.kr) ]),   // [K 4503, K 4509] 1 % som mittrad
  u({ rubrik: 'Hur mycket är 30 % av 170 kr?' }.rubrik, 'delen', [ de(170, 30, 10, E.kr) ])   // [L 9]
] }; };

/* ── BLAD 2A — Lästal, ett steg ── */
BLAD['2A'] = function(){ return { titel: TITEL, dokument: dok('2A', 'mellan'), grupper: [
  u({ rubrik: 'En häst väger 600 kg. Den äter foder som väger 2 % av dess vikt varje dag. Hur många kilo foder äter hästen per dag?' }.rubrik, 'delen', [ de(600, 2, 1, E.kg) ]),   // [K 4605]
  u({ rubrik: 'I en tävling deltar 125 lag. 45 av lagen kommer från Småland. Hur många procent av lagen kommer från Småland?' }.rubrik, 'andelen', [ an(45, 125, '36/100') ]),   // [J 843]
  u({ rubrik: 'Liam har sparat 40 % av priset på en mobil. Han har sparat 1 200 kr. Vad kostar mobilen?' }.rubrik, 'hela', [ he(40, 1200, 10, E.kr) ]),   // [J 888, I 2096]
  u({ rubrik: 'En ryggsäck säljs med 15 % rabatt. Rabatten är 66 kr. Vad är det ordinarie priset?' }.rubrik, 'hela', [ he(15, 66, 5, E.kr) ]),   // [K 4526, Y 58]
  u({ rubrik: 'Hur många procent är 36 cm av 2 m?' }.rubrik, 'andelen', [ an(36, 200, '18/100') ]),   // [J 880] 2 m = 200 cm
  u({ rubrik: 'En tidning har 64 sidor. 25 % av sidorna är reklam. Hur många sidor är reklam?' }.rubrik, 'delen', [ de(64, 25, 25, E.sidor) ]),   // [L 13]
  u({ rubrik: 'Ett prov ger högst 80 poäng. Ella fick 64 poäng. Hur många procent av poängen fick hon?' }.rubrik, 'andelen', [ an(64, 80, '4/5') ]),   // [L 15]
  u({ rubrik: 'Kalle har läst 60 % av en bok. Det är 96 sidor. Hur många sidor har boken?' }.rubrik, 'hela', [ he(60, 96, 20, E.sidor) ]),   // [K 4507]
  u({ rubrik: 'Ett päron väger 120 g. 85 % av päronet är vatten. Hur många gram vatten finns i päronet?' }.rubrik, 'delen', [ de(120, 85, 5, E.g) ]),   // [J 813]
  u({ rubrik: 'Hur många procent av en timme är 27 minuter?' }.rubrik, 'andelen', [ an(27, 60, '45/100') ]),   // [H avs. 4 uppg. 12] 1 timme = 60 minuter
  u({ rubrik: '4 % av lotterna i ett lotteri ger vinst. Det är 13 lotter. Hur många lotter finns i lotteriet?' }.rubrik, 'hela', [ he(4, 13, 4, E.lotter) ]),   // [J 889] mittraden tom
  u({ rubrik: 'En biljett kostar 380 kr. Barn får 50 % rabatt. Hur många kronor är rabatten?' }.rubrik, 'delen', [ de(380, 50, 50, E.kr) ])   // [L blå 8]
] }; };

/* ── BLAD 3A — Lästal, två steg ── (det hela räknas först, delen är det som är kvar, delar läggs ihop; det hela med
   Resten-raden när svaret är det som är kvar) */
BLAD['3A'] = function(){ return { titel: TITEL, dokument: dok('3A', 'mellan'), grupper: [
  u({ rubrik: 'I en påse finns 40 röda, 64 gröna och 56 gula pärlor. Hur många procent av pärlorna är gula?' }.rubrik, 'andelen', [ an(56, 160, '35/100') ]),   // [K 4606] 40 + 64 + 56 = 160
  u({ rubrik: 'Till en skidtävling anmälde sig 300 åkare. 8 % av åkarna kom inte till starten. Hur många åkare startade?' }.rubrik, 'delen', [ de(300, 92, 1, E.akare) ]),   // [J 810] 100 % − 8 % = 92 %
  u({ rubrik: 'En kör ska åka på resa. 35 % av medlemmarna vill åka till Dalarna. Resten, 52 medlemmar, vill åka till Wien. Hur många medlemmar har kören?' }.rubrik, 'hela', [ he(65, 52, 5, E.medlemmar) ]),   // [K 4518] 100 % − 35 % = 65 %
  u({ rubrik: 'En gård har 250 hektar mark. 120 hektar är åker och 95 hektar är skog. Resten är betesmark. Hur många procent av marken är betesmark?' }.rubrik, 'andelen', [ an(35, 250, '14/100') ]),   // [J 843c] 250 − 120 − 95 = 35
  u({ rubrik: 'En godispåse väger 250 g. 40 % av godiset är choklad och 36 % är geléhjärtan. Resten är lakrits. Hur många gram lakrits finns i påsen?' }.rubrik, 'delen', [ de(250, 24, 4, E.g) ]),   // [J 813, 7:H 5147] 100 % − 40 % − 36 % = 24 %
  u({ rubrik: 'Emil har sprungit 55 % av ett lopp. Det är 22 km. Hur många kilometer har han kvar?' }.rubrik, 'hela', [ rest(he(55, 22, 5, E.km)) ]),   // [4.3 nr 51, J Problem 7] Resten = 40 − 22 = 18 km
  u({ rubrik: 'På en kurs var 102 deltagare på plats och 18 deltagare var borta. Hur många procent av deltagarna var borta?' }.rubrik, 'andelen', [ an(18, 120, '15/100') ]),   // [J 969, 7:H 5042] 102 + 18 = 120
  u({ rubrik: 'En jacka säljs med 30 % rabatt. Den kostar då 560 kr. Vad var det ordinarie priset?' }.rubrik, 'hela', [ he(70, 560, 10, E.kr) ]),   // [G 251] 100 % − 30 % = 70 %
  u({ rubrik: 'På en skola går 500 elever. 22 % av eleverna åker buss. Hur många elever åker inte buss?' }.rubrik, 'delen', [ de(500, 78, 1, E.elever) ]),   // [L 25] 100 % − 22 % = 78 %
  u({ rubrik: 'Ett lag vann 21 matcher, spelade oavgjort i 14 och förlorade 35. Hur många procent av matcherna vann laget?' }.rubrik, 'andelen', [ an(21, 70, '3/10') ]),   // [J 885, L 23] 21 + 14 + 35 = 70
  u({ rubrik: 'Hur mycket är 35 % av 260 kr?' }.rubrik, 'delen', [ de(260, 35, 5, E.kr) ]),   // [spiral blad 1]
  u({ rubrik: '25 % är 19 kg. Hur mycket är 100 %?' }.rubrik, 'hela', [ he(25, 19, 25, E.kg) ])   // [spiral blad 1] mittraden tom
] }; };

/* ── BLAD 4A — Jämföra och hitta felet ── */
BLAD['4A'] = function(){ return { titel: TITEL, dokument: dok('4A', 'tak'), grupper: [
  // [L 31] Hanna 75 %, Rasmus 76 %
  u({ rubrik: 'Hanna räddade 60 av 80 skott. Rasmus räddade 57 av 75 skott. Vem räddade störst andel av skotten?' }.rubrik, 'andelen', [
    an(60, 80, '3/4', { etikett: 'Hanna:' }.etikett), forts(an(57, 75, '76/100', { etikett: 'Rasmus:' }.etikett)),
    forts(val(['A Hanna', 'B Rasmus', 'C Lika stor andel'], 'B Rasmus')) ]),
  // [H avs. 5 uppg. 11] 24 och 26
  u({ rubrik: 'Vilket tecken ska stå i rutan: <, = eller >?' }.rubrik, 'delen', [
    namn({ etikett: '30 % av 80:' }.etikett, de(80, 30, 10)), forts(namn({ etikett: '20 % av 130:' }.etikett, de(130, 20, 10))),
    forts(val(['<', '=', '>'], '<')) ],
    [ { fraga: '30 % av 80  □  20 % av 130' }.fraga ]),
  // [G 84, H avs. 5 uppg. 22] a) 24, b) 30 %, rutan 30
  // Rutan står i likheten under rubriken (Joachim 2026-12-05), fortsättningsrad utan bokstav, före a) och b).
  ud({ rubrik: 'Fyll i rutan.' }.rubrik, [
    forts({ typ: 'lucka', text: { text: '20 % av 120 = __ % av 80' }.text, svar: 30, logg: NOD.andelen, loggStore: 'k4' }),
    del('delen', { fraga: 'Hur mycket är 20 % av 120?' }.fraga, de(120, 20, 10)),
    del('andelen', { fraga: 'Hur många procent av 80 är svaret i a)?' }.fraga, an(24, 80, '3/10')) ]),
  // [4.3 nr 50] Ali har räknat rätt
  u({ rubrik: '40 % av ett pris är 34 kr. Tre elever räknar ut hela priset.' }.rubrik, 'hela', [
    val(['A Ali', 'B Bo', 'C Cia'], 'A Ali', { fraga: 'Vem har räknat rätt?' }.fraga) ],
    [ { fraga: 'Ali: 40 % = 34 kr, 20 % = 34/2 = 17 kr, 100 % = 5 · 17 = 85 kr' }.fraga,
      { fraga: 'Bo: 40 % av 34 kr = 13,60 kr, 34 + 13,60 = 47,60 kr' }.fraga,
      { fraga: 'Cia: 40 % = 34 kr, 100 % = 4 · 34 = 136 kr' }.fraga ]),
  // [L Arbeta tillsammans B och C] påståendena under rubriken, svarsknapparna A, B, C efter valet (flera rätt)
  u({ rubrik: 'I en klass finns 10 flickor och 15 pojkar. 20 % av flickorna och 20 % av pojkarna har en hund. Vilka påståenden stämmer? Ringa in alla som stämmer.' }.rubrik, 'delen', [
    val(['A', 'B', 'C'], ['B', 'C'], null, true) ],
    [ { fraga: 'A 40 % av eleverna har en hund.' }.fraga, { fraga: 'B 5 elever har en hund.' }.fraga,
      { fraga: 'C 20 % av eleverna har en hund.' }.fraga ]),
  // [7:H 5041, J 969] 48 + 72 + 40 = 160, 48/160 = 30 %
  u({ rubrik: 'I en kör sjunger 48 sopraner, 72 altar och 40 tenorer. Sam räknar ut andelen sopraner så här: 48/72 = 2/3 ≈ 67 %.' }.rubrik, 'andelen', [
    val(['A Sam har delat med altarna i stället för med hela kören.', 'B Sam har förkortat fel.', 'C Inget är fel.'],
        'A Sam har delat med altarna i stället för med hela kören.', { fraga: 'Vad har Sam gjort fel?' }.fraga),
    val(['A 67 %', 'B 30 %', 'C 48 %'], 'B 30 %', { fraga: 'Hur många procent av kören är sopraner?' }.fraga) ]),
  // [K 4521] Butik A 460 kr, Butik B 470 kr (mittraden tom i båda)
  u({ rubrik: 'I butik A sparar man 115 kr på en jacka med 25 % rabatt. I butik B sparar man 94 kr på samma jacka med 20 % rabatt. I vilken butik är det ordinarie priset högst?' }.rubrik, 'hela', [
    namn({ etikett: 'Butik A:' }.etikett, he(25, 115, 25, E.kr)), forts(namn({ etikett: 'Butik B:' }.etikett, he(20, 94, 20, E.kr))),
    forts(val(['A Butik A', 'B Butik B', 'C Det ordinarie priset är lika'], 'B Butik B')) ]),
  // [L blå 8, J 805] A 21, B 21, C 22
  u({ rubrik: 'Vilket är störst?' }.rubrik, 'delen', [
    namn({ etikett: 'A:' }.etikett, de(140, 15, 5)), forts(namn({ etikett: 'B:' }.etikett, de(60, 35, 5))),
    forts({ typ: 'lucka', tabb: true, fraga: { etikett: 'C:' }.etikett, text: { text: '1/4 av 88 = __' }.text, svar: 22 }),
    forts(val(['A 15 % av 140', 'B 35 % av 60', 'C 1/4 av 88'], 'C 1/4 av 88')) ])
] }; };

/* ── TEST 1 (doc/innehall/ak8-procent-moment2-test1.md) ── */
var TEST = {};
TEST.test1 = function(){ return { titel: TITEL_TEST, dokument: dok('Test 1', 'tak', 'doc/innehall/ak8-procent-moment2-test1.md'), grupper: [
  u({ rubrik: 'Hur många procent är 9 av 75?' }.rubrik, 'andelen', [ an(9, 75, '12/100') ]),   // [Blad 1, T1, J 899]
  u({ rubrik: 'Hur mycket är 70 % av 130 kr?' }.rubrik, 'delen', [ de(130, 70, 10, E.kr) ]),   // [Blad 1, T2, J 872]
  u({ rubrik: '5 % är 17 kr. Hur mycket är 100 %?' }.rubrik, 'hela', [ he(5, 17, 5, E.kr) ]),   // [Blad 1, T3, K 4504] mittraden tom
  u({ rubrik: 'Sara har betalat 20 % av en resa. Hon har betalat 610 kr. Vad kostar resan?' }.rubrik, 'hela', [ he(20, 610, 20, E.kr) ]),   // [Blad 2, T7, I 2096] mittraden tom
  u({ rubrik: 'Hur många procent av en timme är 42 minuter?' }.rubrik, 'andelen', [ an(42, 60, '7/10') ]),   // [Blad 2, T9, H avs. 4 uppg. 12]
  u({ rubrik: 'En leverans innehåller 800 ägg. 3 % av äggen är trasiga. Hur många ägg är hela?' }.rubrik, 'delen', [ de(800, 97, 1, E.agg) ]),   // [Blad 3, T13, J 810] 100 % − 3 % = 97 %
  u({ rubrik: 'I en låda är 25 % av bollarna röda. Resten, 42 bollar, är blå. Hur många bollar finns i lådan?' }.rubrik, 'hela', [ he(75, 42, 25, E.bollar) ]),   // [Blad 3, T15, K 4519] 100 % − 25 % = 75 %
  // [Blad 4, T20, Y 56, 4.3 Starter]
  u({ rubrik: '45 % av medlemmarna i en klubb spelar tennis. Det är 54 medlemmar. Hur många medlemmar har klubben?' }.rubrik, 'hela', [
    val(['A 24,3', 'B 99', 'C 120', 'D 66'], 'C 120') ])
] }; };

/* MOMENTET: Repetition från åk 7, Blad 1–4 (variant A) och Test 1. Spärren: NivaRad, Blad 1 och 2 öppna, därefter krav
   80 % rätta rutor på bladet före. Bladen utan titel. */
var MOMENT = { titel: TITEL, varianter: ['A'],
  nivaPrefix: 'ak8k3d2', nivaId: 'repetition', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' }, { nr: 4, titel: '' } ] };
var TESTER = [ { id: 'test1', titel: TITEL_TEST } ];

window.BLAD_AK8_K3_D2_REPETITION = {
  MOMENT: MOMENT,
  blad: function(id){ var b = BLAD[String(id || '').toUpperCase()]; return b ? b() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
window.BLAD_AK8_K3_D2_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
