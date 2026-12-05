/* blad-k4-d1-andelen-mr.js — F-MOMENTET "ANDEL, DEL OCH HELA MED MINIRÄKNARE" i sjuans avsnitt Andelen (åk 7, kapitel 4
   Procent; F i åk 7, kärna i åk 8: åttans moment 3 länkar hit). Blad 1–3, varianterna A och B (Joachim 2026-12-05).
   Källa: doc/innehall/k4-d1-procent-moment2-miniraknare.md — åttans procentchatt, kontrollräknad av ramverkschatten
   2026-12-05, ordagrant. Delen och Det hela får sina F-moment senare.
   MOMENT OCH BLAD (KONVENTIONER): bladen har ingen titel — momentsidan visar "Blad 1" … "Blad 3", bladets rubrik är
   momentets namn. Bara Blad 1 har rubriker som namnger metoden. Hakparenteserna (förlagan, [författad], [spiral]) står i
   kommentarerna, inte på bladet. Inga hjälptexter.
   SVARSRADEN (Joachim 2026-12-05): "Andelen = ▢ ≈ ▢ = ▢ %" — Andelens rad (formkedjan, en form per led) med ≈-ledet
   från blad 1.2 (KONVENTIONER: PROCENTRADEN MED MINIRÄKNARENS VISNING). Ingen ny radtyp.
     ruta 1  bråket delen/det hela, rättas på värde — formrutan 'brak' (likvärdiga bråk godtas: 400/5000 och 4/50)
     ruta 2  decimalform med decimaler: 2 (svaret i hela procent) eller 3 (procent med en decimal); tecknet före är ≈
     ruta 3  procentform med decimaler: 0 eller 1
   Miniräknarens visning skrivs inte av; den står i innehållsfilens facit som kontroll.
   AVRUNDNINGSREGELN (KONVENTIONER: AVRUNDADE SVAR, som blad 1.2): rätt antal decimaler, avslutande nolla inräknad
   (0,290 = 29,0 %). En enhet fel i sista siffran: "Nästan – avrunda först i sista steget". Fel antal decimaler:
   "Avrunda som uppgiften säger". Funktionen: formrutans decimaler (formRuta, avrundatBesked i blad-karna-b.js).
   LOGGNINGEN: raden loggar ett försök (rad.loggRad, KONVENTIONER: PROCENTRADEN ÄR ETT FÖRSÖK).
   Blad 3: jämförelserna med raderna märkta med namn ("Alva:", "Prov 1:", "8A:"), flervalen A–C och A–D och sant/falskt
   med valrutan, tabellen i nr 2 med tabellkomponenten (matris). Raderna med namn efter den första, och flervalet efter
   raderna i nr 6, är fortsättningsrader (rad.forts): de tar ingen bokstav, så bokstäverna följer filens a) och b).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, därefter 80 % rätta rutor på bladet före.
   Mastery (kapitel 4:s store): lövet "Andelen" (proc-andelen:rakna), samma som sjuans moment Andelen. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, ANDELEN = 'proc-andelen:rakna';
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
function medNod(blad){ return Y.medNod(ANDELEN, blad); }
var ORD = { andelen: { vansterText: 'Andelen' }.vansterText };
/* SVARSRADEN "Andelen = del/hela ≈ decimal = procent %". hel: svaret i hela procent (decimalen med två decimaler),
   annars procent med en decimal (decimalen med tre). Facit: kvoten avrundad en gång, i sista steget. text: etiketten
   före raden ("7 av 23?", "Alva:"); o.fraga: frågan på bokstavens rad och raden hel under; o.forts: ingen bokstav. */
function andel(text, del, hela, hel, o){
  var k = hel ? 100 : 1000, d = Math.round(del / hela * k) / k, p = Math.round(del / hela * k) / (k / 100);
  var r = { typ: 'flerled', vansterText: ORD.andelen, loggRad: true, led: [
    { form: 'brak', svar: del + '/' + hela },
    { tecken: '≈', form: 'decimal', svar: d, decimaler: hel ? 2 : 3 },
    { form: 'procent', svar: p, decimaler: hel ? 0 : 1 } ] };
  if(text) r.etikett = text;
  if(o && o.fraga) r.fraga = o.fraga;
  if(o && o.forts) r.forts = true;
  return r;
}
var HEL = true, DEC = false;
// Flerval och sant/falskt med valrutan: ett rätt alternativ.
function val(alt, ratt, fraga, forts){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; if(forts) r.forts = true; return r; }
function dok(blad, tak){
  return { del: 'Del 1 Procent', moment: 'Andel, del och hela med miniräknare', blad: blad, arskurs: 7, roll: 'fördjupning',
           metod: 'Andelen = delen / det hela, med miniräknare', takregel: tak, kalla: 'doc/innehall/k4-d1-procent-moment2-miniraknare.md' };
}
/* Elevtext i fält (elevtext-låset). Ordagrant ur innehållsfilen. */
var TITEL = { titel: 'Andel, del och hela med miniräknare' }.titel;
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
var BLAD = {};

/* ── BLAD 1A — metoden: sorterad start (hela procent, en decimal), sedan blandat ── */
BLAD['1A'] = function(){ return medNod({ titel: TITEL, intro: T.intro, dokument: dok('1A', 'golv'), grupper: [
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
] }); };

/* ── BLAD 2A — lästal blandade: ett steg, byta enhet och tid, större tal ── */
BLAD['2A'] = function(){ return medNod({ titel: TITEL, dokument: dok('2A', 'mellan'), grupper: [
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
] }); };

/* ── BLAD 3A — ökad svårighet: flera steg, procentuell fördelning, jämföra, hitta felet, spiral (nr 12) ── */
BLAD['3A'] = function(){ return medNod({ titel: TITEL, dokument: dok('3A', 'tak'), grupper: [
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
] }); };

/* ── BLAD 1B ── */
BLAD['1B'] = function(){ return medNod({ titel: TITEL, intro: T.intro, dokument: dok('1B', 'golv'), grupper: [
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
] }); };

/* ── BLAD 2B ── */
BLAD['2B'] = function(){ return medNod({ titel: TITEL, dokument: dok('2B', 'mellan'), grupper: [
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
] }); };

/* ── BLAD 3B ── */
BLAD['3B'] = function(){ return medNod({ titel: TITEL, dokument: dok('3B', 'tak'), grupper: [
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
] }); };

/* MOMENTET: tre blad, varianterna A och B, utan bladtitlar (momentsidan: "Blad 1" … "Blad 3"). Spärren: NivaRad, krav
   80 % rätta rutor på bladet före; Blad 1 och 2 alltid öppna. roll: F i åk 7 (momentsidans märke). */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'], roll: 'fordjupning',
  nivaPrefix: 'k4d1', nivaId: 'andelen_mr', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K4_D1_ANDELEN_MR = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
