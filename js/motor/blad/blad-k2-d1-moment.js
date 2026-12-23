/* blad-k2-d1-moment.js — BRÅK D1 ANDEL OCH ANTAL I K1-FORMATET (åk 7, kapitel 2 Bråk, delkapitel 1). Order Joachim
   2026-12-23, "Bygg om Bråk d1 och d2 i k1-formatet", som k1 d6 och sjuans procent: fem moment, ett per befintligt löv,
   Blad 1–3 i A och B och "<Momentet>, Test 1".
     Andel av en figur    (moment-id aa-figur)     lövet andel-figur:rakna       kärna i åk 7
     Bråk på tallinjen    (moment-id aa-tallinje)  lövet andel-tallinje:begrepp  kärna i åk 7
     Andel av ett antal   (moment-id aa-antal)     lövet andel-antal:rakna       kärna i åk 7
     Hela tal i bråkform  (moment-id aa-hela)      lövet andel-hela:resonera     kärna i åk 7
     Andel kontra antal   (moment-id aa-kontra)    lövet andel-kontra:resonera   kärna i åk 7
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Inga nya löv.
   INNEHÅLLET: doc/innehall/k2-d1-andel-och-antal-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-23),
   ordagrant: uppgifterna, figuranropen, facit och svarsraderna. Dagens Öva-blad (blad-k2-d1.js, 17 uppgifter) står
   ordagrant i variant A (innehållsfilens "Flyttat"); förlagan [inom hakparentes] står bara i källan. Ändra
   innehållsfilen först, sedan här.
   BESLUTEN (innehållsfilen, avvikelse 1–11): bråk rättas värde-lika (2/8 = 1/4); tallinjen över 1 enligt beslut A
   (Joachim 2026-12-23): markeringen besvaras i bråkform, och talet skrivs i blandad form i en egen deluppgift med rutan
   för blandad form; dagens uppgift 5 är sant eller falskt per påstående; ingen fritext, inget flerval med flera rätta.
   Huset och L-figuren finns i en version, så Blad 3B i Andel av en figur saknar omkretsuppgiften (avvikelse 2).
   SVARSRADERNA (bladkärnan b, blad-karna-b.js; inga nya utöver de två flyttade):
     bråkrutan        formkedjan (flerled) med ett led { form: 'brak' } — staplad ruta, värde-lika; med rad.svg står
                      figuren ovanför rutan, med rad.etikett ("5 av 7", "Hugos kulor:") står texten före rutan.
     tallinjen        SvgAndel.tallinje(start, slut, steg, markörer) som dagens blad; en rad per markering ("A = ▢",
                      "pilen = ▢"), den första med figuren, de följande fortsättningsrader (ingen egen bokstav).
     blandad form     formkedjan med { form: 'blandad' } (heltalsruta + bråkdel i enklaste form).
     heltal           text-raden (typ 'text', data-svar): med frågan på raden, eller ensam när frågan står i rubriken
                      (lästalen). Alla heltalssvar i filen står så.
     luckraden        lucka med tabb (k1 d6): "1 = ▢/6" (luckan som täljare), "8/2 = ▢", "3 = 12/▢".
     rutnätet         typ 'rutnat' (flyttad ur blad-k2-d1.js till bladkärnan, avvikelse 11): rättas på antalet rutor.
     tre olika sätt   typ 'treSatt' (flyttad på samma sätt): tre olika bråk med radens värde.
     valrutan         ett rätt alternativ: Sant/Falskt, A/B, Hugo/Hanna, Ella/Omar, 7A/7B, Sara/Ali.
   Figurraderna (två kulfigurer med namn) är fortsättningsrader utan bokstav (typ 'svgfigur').
   MASTERY: varje grupp loggar på momentets löv i kapitel 2:s store (loggStore 'k2' → MasteryK2).
   SPÄRREN: NivaRad per moment (k2d1_naddNiva<n>_aa-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor
   på Blad 2. Inga gamla nycklar att översätta: dagens Öva-blad hade inga nivåer.
   DEN GAMLA ADRESSEN: dagens sida hade ett enda blad (?visa=uppgift:1, Öva-bladet "Andel och antal"); GAMLA leder dit
   de flesta av bladets uppgifter står nu: Andel av en figur Blad 1A (9 deluppgifter: Ö1abc, Ö3a, Ö8abcd, Ö9a).
   METODTRÄNINGEN: dagens fem drillar i k2-ramen (generatorer, oförändrade), en per moment (drill).
   Sidan laddar svg-andel.js före filen (figurerna ritas när bladen byggs). Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var AN = W.SvgAndel;
if(!AN) return;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  figur:    { titel: 'Andel av en figur' }.titel,
  tallinje: { titel: 'Bråk på tallinjen' }.titel,
  antal:    { titel: 'Andel av ett antal' }.titel,
  hela:     { titel: 'Hela tal i bråkform' }.titel,
  kontra:   { titel: 'Andel kontra antal' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  farg:     { rubrik: 'Räkna de lika stora delarna. Hur stor andel av figuren är färgad?' }.rubrik,
  inteFarg: { rubrik: 'Räkna de lika stora delarna. Hur stor andel av figuren är inte färgad?' }.rubrik,
  markera:  { rubrik: 'Markera rätt antal rutor så andelen stämmer.' }.rubrik,
  olika:    { rubrik: 'Delarna är inte lika stora. Hur stor andel av figuren är färgad?' }.rubrik,
  hus:      { rubrik: 'Hur stor del av den färgade figuren utgör den röda triangeln?' }.rubrik,
  omkrets:  { rubrik: 'Hur stor andel av figurens omkrets är grön, blå respektive röd?' }.rubrik,
  andelFig: { rubrik: 'Hur stor andel av figuren är färgad?' }.rubrik,
  tlAB:     { rubrik: 'Räkna stegen från 0. Vilka är talen A och B på tallinjen?' }.rubrik,
  tlPil:    { rubrik: 'Räkna stegen från 0. Vilket bråk pekar pilen på?' }.rubrik,
  tlBrak:   { rubrik: 'Räkna stegen från 0. Vilka är talen A och B på tallinjen? Svara i bråkform.' }.rubrik,
  tlABC:    { rubrik: 'Vilka är talen A, B och C på tallinjen?' }.rubrik,
  tlAB2:    { rubrik: 'Vilka är talen A och B på tallinjen?' }.rubrik,
  tlBland:  { rubrik: 'Skriv talen från uppgift 1 i blandad form.' }.rubrik,
  tlBland1: { rubrik: 'Skriv talet från uppgift 1 b i blandad form.' }.rubrik,
  blaKul:   { rubrik: 'Räkna kulorna. Hur stor andel av kulorna är blå?' }.rubrik,
  rodKul:   { rubrik: 'Räkna kulorna. Hur stor andel av kulorna är röda?' }.rubrik,
  delHela:  { rubrik: 'Andelen är delen delat med det hela. Skriv andelen som ett bråk.' }.rubrik,
  blaKulT:  { rubrik: 'Hur stor andel av kulorna är blå?' }.rubrik,
  skrivBr:  { rubrik: 'Skriv andelen som ett bråk.' }.rubrik,
  enHel:    { rubrik: 'En hel är lika många delar som nämnaren.' }.rubrik,
  heltBrak: { rubrik: 'Skriv heltalet som ett bråk med nämnaren som står.' }.rubrik,
  brakHelt: { rubrik: 'Skriv bråket som ett heltal.' }.rubrik,
  rutorna:  { rubrik: 'Vad ska stå i rutorna?' }.rubrik,
  rutan:    { rubrik: 'Vad ska stå i rutan?' }.rubrik,
  jamfor:   { rubrik: 'Jämför andelarna, inte antalen.' }.rubrik,
  kulor:    { rubrik: 'Kulor' }.rubrik,
  halv:     { rubrik: 'Jämför andelarna, inte antalen. Jämför med en halv.' }.rubrik,
  sant:     { rubrik: 'Sant eller falskt?' }.rubrik
};
var T = {
  pilen:  { etikett: 'pilen' }.etikett,
  gron:   { etikett: 'Grön' }.etikett,
  bla:    { etikett: 'Blå' }.etikett,
  rod:    { etikett: 'Röd' }.etikett,
  hugo:   { etikett: 'Hugos kulor:' }.etikett,
  hanna:  { etikett: 'Hannas kulor:' }.etikett,
  hugoF:  { etikett: 'Hugos kulor' }.etikett,
  hannaF: { etikett: 'Hannas kulor' }.etikett,
  ellaF:  { etikett: 'Ellas kulor' }.etikett,
  omarF:  { etikett: 'Omars kulor' }.etikett,
  blandB: { fraga: 'Skriv talet B i blandad form.' }.fraga
};
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
var AB = [{ alt: 'A' }.alt, { alt: 'B' }.alt];
var HH = [{ alt: 'Hugo' }.alt, { alt: 'Hanna' }.alt];
var EO = [{ alt: 'Ella' }.alt, { alt: 'Omar' }.alt];
var KL = [{ alt: '7A' }.alt, { alt: '7B' }.alt];
var SA = [{ alt: 'Sara' }.alt, { alt: 'Ali' }.alt];

var MID = ['figur', 'tallinje', 'antal', 'hela', 'kontra'];
var LOV = { figur: 'andel-figur:rakna', tallinje: 'andel-tallinje:begrepp', antal: 'andel-antal:rakna',
            hela: 'andel-hela:resonera', kontra: 'andel-kontra:resonera' };
var ID = { figur: 'aa-figur', tallinje: 'aa-tallinje', antal: 'aa-antal', hela: 'aa-hela', kontra: 'aa-kontra' };
var TESTID = { figur: 'figur1', tallinje: 'tallinje1', antal: 'antal1', hela: 'hela1', kontra: 'kontra1' };
// METODTRÄNINGEN: dagens drill i k2-ramen (Färdighetsträningen), generator, oförändrad — en per moment.
var DRILL = { figur: { ko: 'andel-figur', formaga: 'rakna' }, tallinje: { ko: 'andel-tallinje', formaga: 'begrepp' },
              antal: { ko: 'andel-antal', formaga: 'rakna' }, hela: { ko: 'andel-hela', formaga: 'resonera' },
              kontra: { ko: 'andel-kontra', formaga: 'resonera' } };
var KALLA = 'doc/innehall/k2-d1-andel-och-antal-k1.md';

/* ── BYGGSTENAR (bladkärnans radtyper) ── */
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
function br(s){ return { form: 'brak', svar: s }; }
// Figuren med bråkrutan under ("a) [figur] ▢/▢"), bråkrutan ensam (lästalen), med text före ("5 av 7 ▢/▢").
function fig(svg, s){ return { typ: 'flerled', svg: svg, led: [br(s)] }; }
function svar(s){ return { typ: 'flerled', led: [br(s)] }; }
function etik(e, s, svg){ var r = { typ: 'flerled', etikett: e, led: [br(s)] }; if(svg) r.svg = svg; return r; }
// Tallinjen: markörer [['A', '1/4'], …] → en rad per markering, den första med figuren.
function varde(s){ var p = s.split('/'); return parseFloat(p[0]) / parseFloat(p[1]); }
function tl(start, slut, steg, mark){
  var svg = AN.tallinje(start, slut, steg, mark.map(function(m){ return { v: varde(m[1]), lbl: m[0], typ: 'punkt' }; }));
  return mark.map(function(m, i){
    var r = { typ: 'flerled', vansterText: m[0], led: [br(m[1])] };
    if(i === 0) r.svg = svg; else { r.forts = true; r.indrag = true; }   // i linje med raden ovanför (kärnans indrag)
    return r;
  });
}
function pil(start, slut, steg, s){
  return { typ: 'flerled', svg: AN.tallinje(start, slut, steg, [{ v: varde(s), typ: 'pil' }]), vansterText: T.pilen, led: [br(s)] };
}
// Blandad form: med frågan på bokstavens rad, eller med texten före rutan ("B i uppgift 1 a ▢ ▢/▢").
function blandF(fraga, s){ return { typ: 'flerled', fraga: fraga, led: [{ form: 'blandad', svar: s }] }; }
function blandE(e, s){ return { typ: 'flerled', etikett: e, led: [{ form: 'blandad', svar: s }] }; }
// Heltalssvar: frågan på raden, eller ensam (frågan i rubriken).
function tal(fraga, s){ return { typ: 'text', fraga: fraga, svar: s }; }
function ensam(s){ return { typ: 'text', ensam: true, fraga: '', svar: s }; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [s] }; }
function rut(e, antal){ return { typ: 'rutnat', etikett: e, celler: 12, antal: antal }; }
function tre(v){ return { typ: 'treSatt', varde: v, antal: 3 }; }
function val(fraga, alt, ratt){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }
function sf(fraga, ratt){ return val(fraga, SF, ratt); }
// Två kulfigurer med namn, bredvid varandra (fortsättningsrad: ingen bokstav).
function tvaFig(e1, f1, e2, f2){
  function en(e, f){ return '<div style="display:flex;flex-direction:column;gap:6px;"><span class="ovn-text">' + e + '</span>' + AN.antalsfigur(f) + '</div>'; }
  return { typ: 'svgfigur', forts: true, svg: '<div style="display:flex;gap:34px;flex-wrap:wrap;align-items:flex-start;">' + en(e1, f1) + en(e2, f2) + '</div>' };
}
var K = AN.antalsfigur;

function dok(mid, blad){
  return { del: 'Del 1 Andel och antal', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'kärna', kalla: KALLA };
}
// Bladets alla grupper loggar på momentets löv, i kapitel 2:s store.
function medNod(mid, b){ b.grupper.forEach(function(gr){ gr.logg = LOV[mid]; gr.loggStore = 'k2'; }); return b; }
function sheet(mid, id, grupper){ return medNod(mid, { titel: NAMN[mid], dokument: dok(mid, id), grupper: grupper }); }

/* ═════════════ ANDEL AV EN FIGUR (# Moment 1) ═════════════ */
function bladen_figur(){
  function s(id, gr){ return sheet('figur', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 (Ö1a, Ö1b, Ö1c)
      g(R.farg, [ fig(AN.delRuta(2, 2, [2]), '1/4'), fig(AN.delKryss([2]), '1/4'), fig(AN.delAtta([5]), '1/8') ]),
      // 2 (Ö9a, Ö3a, ny)
      g(R.farg, [ fig(AN.delCirkel(3, [1]), '1/3'), fig(AN.delHexagon([0, 2, 4]), '1/2'), fig(AN.delStrip(5, [0, 1, 3]), '3/5') ]),
      // 3 (ny)
      g(R.inteFarg, [ fig(AN.delRuta(2, 3, [0, 4]), '2/3'), fig(AN.delCirkel(8, [0, 1, 2]), '5/8') ]),
      // 4 (Ö8a–d)
      g(R.markera, [ rut('1/12', 1), rut('1/6', 2), rut('1/3', 4), rut('1/4', 3) ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.farg, [ fig(AN.delRuta(3, 3, [4]), '1/9'), fig(AN.delKryss([0, 1, 3]), '3/4'), fig(AN.delAtta([1, 6]), '1/4') ]),
      g(R.farg, [ fig(AN.delCirkel(4, [0, 2, 3]), '3/4'), fig(AN.delHexagon([1]), '1/6'), fig(AN.delStrip(7, [1, 2, 4, 6]), '4/7') ]),
      g(R.inteFarg, [ fig(AN.delRuta(2, 4, [1, 2, 7]), '5/8'), fig(AN.delCirkel(5, [3]), '4/5') ]),
      g(R.markera, [ rut('5/12', 5), rut('1/2', 6), rut('2/3', 8), rut('3/4', 9) ])
    ]); },
    '2A': function(){ return s('2A', [
      g({ rubrik: 'En pizza är delad i 8 lika stora bitar. Ali äter 3 bitar. Hur stor andel av pizzan äter Ali?' }.rubrik, [ svar('3/8') ]),
      g({ rubrik: 'En chokladkaka har 24 lika stora rutor. Mia äter 6 rutor. Hur stor andel av chokladkakan äter hon?' }.rubrik, [ svar('1/4') ]),
      g({ rubrik: 'En tårta är delad i 12 lika stora bitar. 5 bitar är kvar. Hur stor andel av tårtan är uppäten?' }.rubrik, [ svar('7/12') ]),
      g({ rubrik: 'Ett staket har 10 lika breda brädor. 7 brädor är målade. Hur stor andel av staketet är inte målad?' }.rubrik, [ svar('3/10') ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'En pizza är delad i 6 lika stora bitar. Lisa äter 5 bitar. Hur stor andel av pizzan äter Lisa?' }.rubrik, [ svar('5/6') ]),
      g({ rubrik: 'En chokladkaka har 18 lika stora rutor. Omar äter 4 rutor. Hur stor andel av chokladkakan äter han?' }.rubrik, [ svar('2/9') ]),
      g({ rubrik: 'En tårta är delad i 16 lika stora bitar. 9 bitar är kvar. Hur stor andel av tårtan är uppäten?' }.rubrik, [ svar('7/16') ]),
      g({ rubrik: 'Ett staket har 12 lika breda brädor. 5 brädor är målade. Hur stor andel av staketet är inte målad?' }.rubrik, [ svar('7/12') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 (Ö3b, Ö3c, Ö9b, Ö9c)
      g(R.olika, [ fig(AN.hackKvadrat(), '3/4'), fig(AN.olikStrip(), '1/2'), fig(AN.ratTriKvart(), '1/4'), fig(AN.diagKvadratAtta(), '1/8') ]),
      // 2 (Ö7)
      g(R.hus, [ fig(AN.husFigur(), '1/3') ]),
      // 3 (Ö17): en deluppgift, tre rutor
      g(R.omkrets, [ { typ: 'flerled', svg: AN.LFigur(), vansterText: T.gron, led: [br('1/3')] },
                     { typ: 'flerled', forts: true, vansterText: T.bla, led: [br('4/9')] },
                     { typ: 'flerled', forts: true, vansterText: T.rod, led: [br('2/9')] } ])
    ]); },
    '3B': function(){ return s('3B', [
      g(R.olika, [ fig(AN.hackVar(1, 8), '7/8'), fig(AN.olikVar([1, 2, 1], [1]), '1/2'), fig(AN.delTriangel4([0, 3]), '1/2'), fig(AN.hackVar(3, 8), '5/8') ]),
      g(R.andelFig, [ fig(AN.olikVar([1, 1, 2], [2]), '1/2') ])
    ]); }
  };
}

/* ═════════════ BRÅK PÅ TALLINJEN (# Moment 2) ═════════════ */
function bladen_tallinje(){
  function s(id, gr){ return sheet('tallinje', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 (Ö6a, Ö6b)
      g(R.tlAB, [].concat(tl(0, 1.5, 4, [['A', '1/4'], ['B', '1/2']]), tl(0, 1.4, 5, [['A', '1/5'], ['B', '4/5']]))),
      // 2 (Ö2a, Ö2b)
      g(R.tlPil, [ pil(0, 1.3, 5, '3/5'), pil(0, 1.25, 8, '3/8') ]),
      // 3 (ny)
      g(R.tlAB, [].concat(tl(0, 1.2, 6, [['A', '1/6'], ['B', '5/6']]), tl(0, 1.3, 10, [['A', '3/10'], ['B', '7/10']]))),
      // 4 (ny; beslut A: b) blandad form)
      g(R.tlBrak, [].concat(tl(0, 2.4, 5, [['A', '2/5'], ['B', '8/5']]), [ blandF(T.blandB, '1 3/5') ]))
    ]); },
    '1B': function(){ return s('1B', [
      g(R.tlAB, [].concat(tl(0, 1.5, 3, [['A', '1/3'], ['B', '2/3']]), tl(0, 1.4, 5, [['A', '2/5'], ['B', '3/5']]))),
      g(R.tlPil, [ pil(0, 1.3, 7, '2/7'), pil(0, 1.25, 8, '5/8') ]),
      g(R.tlAB, [].concat(tl(0, 1.2, 6, [['A', '1/6'], ['B', '2/3']]), tl(0, 1.3, 10, [['A', '1/10'], ['B', '9/10']]))),
      g(R.tlBrak, [].concat(tl(0, 2.4, 6, [['A', '5/6'], ['B', '3/2']]), [ blandF(T.blandB, '1 1/2') ]))
    ]); },
    '2A': function(){ return s('2A', [
      g({ rubrik: 'En stig är 1 km lång. Det står en skylt vid varje femtedels kilometer. Sara står vid den tredje skylten. Hur långt har hon gått? Svara i bråkform.' }.rubrik, [ svar('3/5') ]),
      g({ rubrik: 'Ett band är 2 meter långt. Det har ett märke vid varje fjärdedels meter. Hur långt från början är det sjunde märket? Svara i bråkform.' }.rubrik, [ svar('7/4') ]),
      g({ rubrik: 'En linjal är 1 dm lång och delad i tiondelar. En pil pekar på det sjätte strecket efter 0. Hur många decimeter pekar pilen på? Svara i bråkform.' }.rubrik, [ svar('3/5') ]),
      g({ rubrik: 'Lina springer ett lopp på 3 km. Det står en vattenstation vid varje tredjedels kilometer. Hur långt har hon sprungit vid den femte stationen? Svara i bråkform.' }.rubrik, [ svar('5/3') ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'En stig är 1 km lång. Det står en skylt vid varje sjättedels kilometer. Leo står vid den fjärde skylten. Hur långt har han gått? Svara i bråkform.' }.rubrik, [ svar('2/3') ]),
      g({ rubrik: 'Ett band är 3 meter långt. Det har ett märke vid varje femtedels meter. Hur långt från början är det åttonde märket? Svara i bråkform.' }.rubrik, [ svar('8/5') ]),
      g({ rubrik: 'En linjal är 1 dm lång och delad i tiondelar. En pil pekar på det nionde strecket efter 0. Hur många decimeter pekar pilen på? Svara i bråkform.' }.rubrik, [ svar('9/10') ]),
      g({ rubrik: 'Ali cyklar 2 km. Det står en lykta vid varje fjärdedels kilometer. Hur långt har han cyklat vid den sjätte lyktan? Svara i bråkform.' }.rubrik, [ svar('3/2') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 (Ö15a–c)
      g(R.tlABC, [].concat(tl(0, 2.6, 5, [['A', '4/5'], ['B', '6/5'], ['C', '12/5']]),
                           tl(0, 2.3, 10, [['A', '9/10'], ['B', '3/2'], ['C', '19/10']]),
                           tl(10, 12.3, 5, [['A', '51/5'], ['B', '53/5'], ['C', '58/5']]))),
      // 2 (ny; beslut A)
      g(R.tlBland, [ blandE({ etikett: 'B i uppgift 1 a' }.etikett, '1 1/5'), blandE({ etikett: 'C i uppgift 1 a' }.etikett, '2 2/5'),
                     blandE({ etikett: 'C i uppgift 1 b' }.etikett, '1 9/10') ])
    ]); },
    '3B': function(){ return s('3B', [
      g(R.tlABC, [].concat(tl(0, 2.6, 4, [['A', '3/4'], ['B', '7/4'], ['C', '9/4']]),
                           tl(0, 2.3, 10, [['A', '7/10'], ['B', '13/10'], ['C', '21/10']]),
                           tl(20, 22.3, 4, [['A', '81/4'], ['B', '85/4'], ['C', '87/4']]))),
      g(R.tlBland, [ blandE({ etikett: 'B i uppgift 1 a' }.etikett, '1 3/4'), blandE({ etikett: 'C i uppgift 1 a' }.etikett, '2 1/4'),
                     blandE({ etikett: 'C i uppgift 1 b' }.etikett, '2 1/10') ])
    ]); }
  };
}

/* ═════════════ ANDEL AV ETT ANTAL (# Moment 3) ═════════════ */
function bladen_antal(){
  function s(id, gr){ return sheet('antal', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 (Ö11, Ö12, ny)
      g(R.blaKul, [ etik(T.hugo, '3/4', K(['bla', 'bla', 'bla', 'rod'])), etik(T.hanna, '2/3', K(['rod', 'bla', 'bla', 'rod', 'bla', 'bla'])),
                    fig(K(['bla', 'rod', 'rod', 'bla', 'rod']), '2/5') ]),
      g(R.rodKul, [ fig(K(['rod', 'bla', 'rod', 'rod', 'bla', 'rod', 'bla']), '4/7'), fig(K(['bla', 'bla', 'rod', 'bla', 'bla', 'rod', 'bla', 'rod']), '3/8') ]),
      g(R.delHela, [ etik('5 av 7', '5/7'), etik('7 av 9', '7/9'), etik('11 av 16', '11/16') ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.blaKul, [ fig(K(['bla', 'bla', 'rod']), '2/3'), fig(K(['bla', 'rod', 'bla', 'rod', 'rod', 'bla', 'bla', 'rod']), '1/2'),
                    fig(K(['rod', 'rod', 'bla', 'rod']), '1/4') ]),
      g(R.rodKul, [ fig(K(['bla', 'rod', 'rod', 'rod', 'bla', 'rod']), '2/3'), fig(K(['rod', 'bla', 'rod', 'bla', 'rod', 'bla', 'rod', 'rod', 'bla']), '5/9') ]),
      g(R.delHela, [ etik('4 av 9', '4/9'), etik('9 av 11', '9/11'), etik('13 av 30', '13/30') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 (Ö16)
      g({ rubrik: 'I en hage finns det 7 hästar och 15 kor. Hur stor andel av djuren är hästar?' }.rubrik, [ svar('7/22') ]),
      g({ rubrik: 'I en klass går 11 flickor och 14 pojkar. Hur stor andel av eleverna är flickor?' }.rubrik, [ svar('11/25') ]),
      g({ rubrik: 'Leo har 20 kort. 6 av dem är guldkort. Hur stor andel av korten är inte guldkort?' }.rubrik, [ svar('7/10') ]),
      g({ rubrik: 'I en skål ligger 5 äpplen, 3 päron och 4 bananer. Hur stor andel av frukterna är päron?' }.rubrik, [ svar('1/4') ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'I en hage finns det 9 får och 14 getter. Hur stor andel av djuren är får?' }.rubrik, [ svar('9/23') ]),
      g({ rubrik: 'I en klass går 15 flickor och 13 pojkar. Hur stor andel av eleverna är pojkar?' }.rubrik, [ svar('13/28') ]),
      g({ rubrik: 'Mia har 30 kort. 11 av dem är guldkort. Hur stor andel av korten är inte guldkort?' }.rubrik, [ svar('19/30') ]),
      g({ rubrik: 'I en skål ligger 6 äpplen, 2 päron och 7 bananer. Hur stor andel av frukterna är bananer?' }.rubrik, [ svar('7/15') ])
    ]); },
    '3A': function(){ return s('3A', [
      g({ rubrik: 'I en påse finns 6 röda, 4 gula och 10 gröna godisar. Hur stor andel av godisarna är inte gröna?' }.rubrik, [ svar('1/2') ]),
      g({ rubrik: 'En klass har 24 elever. 9 åker buss, 5 cyklar och resten går. Hur stor andel av eleverna går?' }.rubrik, [ svar('5/12') ]),
      g({ rubrik: 'I en låda finns 12 blå kulor och dubbelt så många röda kulor. Hur stor andel av kulorna är blå?' }.rubrik, [ svar('1/3') ])
    ]); },
    '3B': function(){ return s('3B', [
      g({ rubrik: 'I en påse finns 5 röda, 7 gula och 8 gröna godisar. Hur stor andel av godisarna är inte gula?' }.rubrik, [ svar('13/20') ]),
      g({ rubrik: 'En klass har 28 elever. 11 åker buss, 6 cyklar och resten går. Hur stor andel av eleverna går?' }.rubrik, [ svar('11/28') ]),
      g({ rubrik: 'I en låda finns 15 blå kulor och tre gånger så många röda kulor. Hur stor andel av kulorna är blå?' }.rubrik, [ svar('1/4') ])
    ]); }
  };
}

/* ═════════════ HELA TAL I BRÅKFORM (# Moment 4) ═════════════ */
function bladen_hela(){
  function s(id, gr){ return sheet('hela', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      g(R.enHel, [ tal({ fraga: 'Hur många fjärdedelar är 1 hel?' }.fraga, 4), tal({ fraga: 'Hur många femtedelar är 1 hel?' }.fraga, 5),
                   tal({ fraga: 'Hur många tredjedelar är 2 hela?' }.fraga, 6) ]),
      g(R.heltBrak, [ luc('1 = __/6', 6), luc('3 = __/4', 12), luc('5 = __/2', 10) ]),
      g(R.brakHelt, [ luc('8/2 = __', 4), luc('15/3 = __', 5), luc('20/5 = __', 4) ]),
      // 4 (Ö4)
      g({ rubrik: 'Skriv två hela i bråkform på tre olika sätt.' }.rubrik, [ tre(2) ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.enHel, [ tal({ fraga: 'Hur många sjättedelar är 1 hel?' }.fraga, 6), tal({ fraga: 'Hur många åttondelar är 1 hel?' }.fraga, 8),
                   tal({ fraga: 'Hur många fjärdedelar är 3 hela?' }.fraga, 12) ]),
      g(R.heltBrak, [ luc('1 = __/9', 9), luc('4 = __/3', 12), luc('6 = __/5', 30) ]),
      g(R.brakHelt, [ luc('12/3 = __', 4), luc('21/7 = __', 3), luc('30/6 = __', 5) ]),
      g({ rubrik: 'Skriv tre hela i bråkform på tre olika sätt.' }.rubrik, [ tre(3) ])
    ]); },
    '2A': function(){ return s('2A', [
      g({ rubrik: 'Tre pizzor är delade i åttondelar. Hur många bitar blir det?' }.rubrik, [ ensam(24) ]),
      g({ rubrik: 'Ali har 2 hela tårtor. Han delar dem i fjärdedelar. Hur många fjärdedelar får han?' }.rubrik, [ ensam(8) ]),
      g({ rubrik: 'En flaska rymmer 1 liter. Hur många glas på en femtedels liter kan man fylla med 3 flaskor?' }.rubrik, [ ensam(15) ]),
      g({ rubrik: 'Moa har 18 tredjedels äpplen. Hur många hela äpplen är det?' }.rubrik, [ ensam(6) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'Fem pizzor är delade i fjärdedelar. Hur många bitar blir det?' }.rubrik, [ ensam(20) ]),
      g({ rubrik: 'Sara har 3 hela pajer. Hon delar dem i sjättedelar. Hur många sjättedelar får hon?' }.rubrik, [ ensam(18) ]),
      g({ rubrik: 'En flaska rymmer 1 liter. Hur många glas på en fjärdedels liter kan man fylla med 4 flaskor?' }.rubrik, [ ensam(16) ]),
      g({ rubrik: 'Leo har 20 fjärdedels apelsiner. Hur många hela apelsiner är det?' }.rubrik, [ ensam(5) ])
    ]); },
    '3A': function(){ return s('3A', [
      g({ rubrik: 'Skriv fyra hela i bråkform på tre olika sätt.' }.rubrik, [ tre(4) ]),
      g(R.rutorna, [ luc('3 = __/8', 24), luc('3 = 12/__', 4) ]),
      g({ rubrik: 'En bagare har 6 hela bröd. Han delar varje bröd i tredjedelar och säljer 14 bitar. Hur många tredjedelar har han kvar?' }.rubrik, [ ensam(4) ])
    ]); },
    '3B': function(){ return s('3B', [
      g({ rubrik: 'Skriv fem hela i bråkform på tre olika sätt.' }.rubrik, [ tre(5) ]),
      g(R.rutorna, [ luc('4 = __/6', 24), luc('4 = 20/__', 5) ]),
      g({ rubrik: 'En bagare har 8 hela pajer. Hon delar varje paj i fjärdedelar och säljer 23 bitar. Hur många fjärdedelar har hon kvar?' }.rubrik, [ ensam(9) ])
    ]); }
  };
}

/* ═════════════ ANDEL KONTRA ANTAL (# Moment 5) ═════════════ */
function bladen_kontra(){
  function s(id, gr){ return sheet('kontra', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      g(R.jamfor, [ val({ fraga: 'Hög A har 2 blå av 5 kulor. Hög B har 4 blå av 5 kulor. Vilken hög har störst andel blå kulor?' }.fraga, AB, 'B') ]),
      // 2 (Ö10 rubriken "Kulor", Ö13, Ö14)
      g(R.kulor, [ tvaFig(T.hugoF, ['bla', 'bla', 'bla', 'rod'], T.hannaF, ['rod', 'bla', 'bla', 'rod', 'bla', 'bla']),
                   val({ fraga: 'Vem har flest blå kulor?' }.fraga, HH, 'Hanna'),
                   val({ fraga: 'Vem har störst andel blåa kulor?' }.fraga, HH, 'Hugo') ]),
      g(R.halv, [ val({ fraga: 'I klass A cyklar 7 av 14 elever. I klass B cyklar 6 av 10 elever. I vilken klass cyklar störst andel?' }.fraga, AB, 'B') ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.jamfor, [ val({ fraga: 'Hög A har 3 blå av 6 kulor. Hög B har 1 blå av 6 kulor. Vilken hög har störst andel blå kulor?' }.fraga, AB, 'A') ]),
      g(R.kulor, [ tvaFig(T.ellaF, ['bla', 'bla', 'rod', 'rod', 'rod', 'bla', 'rod', 'rod'], T.omarF, ['bla', 'bla', 'rod']),
                   val({ fraga: 'Vem har flest blå kulor?' }.fraga, EO, 'Ella'),
                   val({ fraga: 'Vem har störst andel blåa kulor?' }.fraga, EO, 'Omar') ]),
      g(R.halv, [ val({ fraga: 'I klass A cyklar 11 av 24 elever. I klass B cyklar 8 av 14 elever. I vilken klass cyklar störst andel?' }.fraga, AB, 'B') ])
    ]); },
    '2A': function(){ return s('2A', [
      g({ rubrik: 'Lag A vann 9 av 15 matcher. Lag B vann 10 av 20 matcher.' }.rubrik, [
        val({ fraga: 'Vilket lag vann flest matcher?' }.fraga, AB, 'B'),
        val({ fraga: 'Vilket lag vann störst andel av sina matcher?' }.fraga, AB, 'A') ]),
      g({ rubrik: 'I klass 7A cyklar 13 av 26 elever. I klass 7B cyklar 11 av 18 elever. I vilken klass cyklar störst andel av eleverna?' }.rubrik, [ val(null, KL, '7B') ]),
      g({ rubrik: 'Sara fick 21 rätt av 35 på ett prov. Ali fick 18 rätt av 24 på ett annat prov. Vem fick störst andel rätt?' }.rubrik, [ val(null, SA, 'Ali') ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'Lag A vann 10 av 15 matcher. Lag B vann 11 av 22 matcher.' }.rubrik, [
        val({ fraga: 'Vilket lag vann flest matcher?' }.fraga, AB, 'B'),
        val({ fraga: 'Vilket lag vann störst andel av sina matcher?' }.fraga, AB, 'A') ]),
      g({ rubrik: 'I klass 7A cyklar 17 av 34 elever. I klass 7B cyklar 12 av 21 elever. I vilken klass cyklar störst andel av eleverna?' }.rubrik, [ val(null, KL, '7B') ]),
      g({ rubrik: 'Sara fick 28 rätt av 35 på ett prov. Ali fick 17 rätt av 25 på ett annat prov. Vem fick störst andel rätt?' }.rubrik, [ val(null, SA, 'Sara') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 (Ö5a–f, sant eller falskt per påstående)
      g(R.sant, [ sf('1/3 > 1/4', 'Sant'), sf('2/3 > 3/4', 'Falskt'), sf('2/5 + 3/5 = 1', 'Sant'), sf('2/5 > 1/2', 'Falskt'),
                  sf('1/2 = 2/4 = 3/6', 'Sant'), sf('4/5 < 5/6', 'Sant') ]),
      g({ rubrik: 'Påse A har 5 gröna av 20 godisar. Påse B har 4 gröna av 12 godisar.' }.rubrik, [
        val({ fraga: 'Vilken påse har flest gröna godisar?' }.fraga, AB, 'A'),
        val({ fraga: 'Vilken påse har störst andel gröna godisar?' }.fraga, AB, 'B') ])
    ]); },
    '3B': function(){ return s('3B', [
      g(R.sant, [ sf('1/5 > 1/6', 'Sant'), sf('3/4 > 4/5', 'Falskt'), sf('3/7 + 4/7 = 1', 'Sant'), sf('3/8 > 1/2', 'Falskt'),
                  sf('1/3 = 2/6 = 3/9', 'Sant'), sf('5/6 < 6/7', 'Sant') ]),
      g({ rubrik: 'Påse A har 8 gröna av 20 godisar. Påse B har 7 gröna av 14 godisar.' }.rubrik, [
        val({ fraga: 'Vilken påse har flest gröna godisar?' }.fraga, AB, 'A'),
        val({ fraga: 'Vilken påse har störst andel gröna godisar?' }.fraga, AB, 'B') ])
    ]); }
  };
}

/* ═════════════ TESTEN: "<Momentet>, Test 1" ═════════════ */
function test(mid, grupper){ return medNod(mid, { titel: NAMN[mid] + ', ' + TESTNAMN.test, grupper: grupper }); }
var TEST = {
  'figur1': function(){ return test('figur', [
    g(R.andelFig, [ fig(AN.delRuta(3, 4, [0, 5, 6, 11]), '1/3'), fig(AN.delCirkel(6, [0, 3]), '1/3'), fig(AN.hackVar(1, 4), '3/4') ]),
    g({ rubrik: 'En pizza är delad i 10 lika stora bitar. 3 bitar är kvar. Hur stor andel av pizzan är uppäten?' }.rubrik, [ svar('7/10') ])
  ]); },
  'tallinje1': function(){ return test('tallinje', [
    g(R.tlAB2, [].concat(tl(0, 1.3, 8, [['A', '1/8'], ['B', '3/4']]), tl(0, 2.3, 5, [['A', '7/5'], ['B', '9/5']]))),
    g(R.tlBland1, [ blandE({ etikett: 'B i uppgift 1 b' }.etikett, '1 4/5') ]),
    g({ rubrik: 'En väg är 1 km lång. Det står en lykta vid varje åttondels kilometer. Hur långt från början står den femte lyktan? Svara i bråkform.' }.rubrik, [ svar('5/8') ])
  ]); },
  'antal1': function(){ return test('antal', [
    g(R.blaKulT, [ fig(K(['bla', 'rod', 'bla', 'bla', 'rod', 'bla']), '2/3') ]),
    g(R.skrivBr, [ etik('8 av 15', '8/15') ]),
    g({ rubrik: 'Ett lag har spelat 18 matcher och vunnit 7. Hur stor andel av matcherna har laget inte vunnit?' }.rubrik, [ svar('11/18') ])
  ]); },
  'hela1': function(){ return test('hela', [
    g(R.enHel, [ tal({ fraga: 'Hur många sjättedelar är 2 hela?' }.fraga, 12) ]),
    g(R.rutan, [ luc('5 = __/3', 15), luc('28/4 = __', 7) ]),
    g({ rubrik: 'Nio apelsiner delas i halvor. Hur många halvor blir det?' }.rubrik, [ ensam(18) ])
  ]); },
  'kontra1': function(){ return test('kontra', [
    g(R.jamfor, [ val({ fraga: 'Hög A har 4 blå av 6 kulor. Hög B har 3 blå av 6 kulor. Vilken hög har störst andel blå kulor?' }.fraga, AB, 'A') ]),
    g({ rubrik: 'I klass A har 15 av 24 elever husdjur. I klass B har 12 av 16 elever husdjur.' }.rubrik, [
      val({ fraga: 'I vilken klass har flest elever husdjur?' }.fraga, AB, 'A'),
      val({ fraga: 'I vilken klass har störst andel av eleverna husdjur?' }.fraga, AB, 'B') ]),
    g(R.sant, [ sf('3/5 > 1/2', 'Sant'), sf('4/9 > 1/2', 'Falskt') ])
  ]); }
};
var TESTER = MID.map(function(mid){
  return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] };
});

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv (kontrolleras här). ── */
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel]().grupper.forEach(function(gr, i){
      if(gr.logg !== LOV[mid] || gr.loggStore !== 'k2') throw new Error('blad-k2-d1-moment: ' + NAMN[mid] + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har fel löv');
    });
  });
  return {
    MOMENT: { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'karna', nod: LOV[mid],
              nivaPrefix: 'k2d1', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
              blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) },
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    drill: { sida: 'ak7-k2-ram.html', ko: DRILL[mid].ko, formaga: DRILL[mid].formaga }
  };
}
Object.keys(TEST).forEach(function(id){
  var t = TEST[id](), mid = MID.filter(function(m){ return TESTID[m] === id; })[0];
  t.grupper.forEach(function(gr, i){
    if(gr.logg !== LOV[mid] || gr.loggStore !== 'k2') throw new Error('blad-k2-d1-moment: test ' + id + ' uppgift ' + (i + 1) + ' har fel löv');
  });
});

/* ── DEN GAMLA ADRESSEN: dagens sida hade ett blad, Öva-bladet (?visa=uppgift:1, med eller utan :<grupp>) → Andel av en
   figur Blad 1A, där de flesta av bladets uppgifter står nu (9 deluppgifter; innehållsfilen, "Flyttat"). ── */
var GAMLA = { 1: { moment: ID.figur, blad: 1 } };
function gammalAdress(visa){
  var m = /^uppgift:(\d+)(?::\d+)?$/i.exec(String(visa || ''));
  var g0 = m && GAMLA[m[1]];
  return g0 ? { moment: g0.moment, blad: g0.blad + 'A' } : null;
}

W.BLAD_K2_AA_FIGUR    = moment('figur', bladen_figur());
W.BLAD_K2_AA_TALLINJE = moment('tallinje', bladen_tallinje());
W.BLAD_K2_AA_ANTAL    = moment('antal', bladen_antal());
W.BLAD_K2_AA_HELA     = moment('hela', bladen_hela());
W.BLAD_K2_AA_KONTRA   = moment('kontra', bladen_kontra());
W.BLAD_K2_AA = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K2_AA_FIGUR, W.BLAD_K2_AA_TALLINJE, W.BLAD_K2_AA_ANTAL, W.BLAD_K2_AA_HELA, W.BLAD_K2_AA_KONTRA]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress
};
})();
