/* blad-k4-d3-plugg.js — DELKAPITEL 3 PLUGG TILL PROV (åk 7, kapitel 4 Procent): sju dokument i variant A och B
   (Joachims beslut 2026-11-29): Plugg Procent och byta form, Plugg Andelen, Plugg Delen, Plugg Det hela, Plugg
   Problemlösning, Provlikt blad 1 och Provlikt blad 2.
   Källa: doc/innehall/k4-d3-procent-plugg-byta-form.md, -andelen.md, -delen.md, -hela.md, -problemlosning.md och
   -prov.md (analysen: -analys.md) — klartexten, kontrollräknad av ramverkschatten 2026-11-29, ordagrant. Hakparentesen
   (löv och förlaga) visas inte; förlagan står här i kommentarerna. Tilläggen i filernas rubrikkommentar är byggda:
   kombinationsraden i Delen nr 8 och 9 och i Problemlösning nr 8, och Delen nr 9 med två stegrader märkta med namnen.
   RUBRIKER: dokumentets rubrik är dokumentets namn. Inga rubriker namnger uppgiftstypen.
   SVARSRADERNA är momentens och delkapitel 2:s, ingen ny radtyp (blad-k4-d1-*.js, TYPER):
     · Procent och byta form: formkedjan och figurerna (delStrip, delRuta) ur moment 1, Sant/Falskt och flervalet.
     · Andelen: Andelens fasta rad (Andelen = del/hela = mellanled = decimalform (valfri) = procent).
     · Delen: Delens stegrad; tvåsteg med kombinationsraden (KONVENTIONER, stegraden i två steg).
     · Det hela: den spegelvända stegraden; under lästalen Resten-raden — tom när det hela söks (restTom), krävd när
       det som är kvar söks (rest).
     · Problemlösning och de provlika bladen: typvalet "Vad söks?" som i delkapitel 2 — på gruppen (raderna dolda tills
       valet är rätt) eller på deluppgiftens rad; byta form-uppgifterna har inget typval.
   BESLUT (Joachim 2026-11-30):
     · "Skriv bråket i hundradelar eller i enklaste form": första rutan är moment 1:s formruta efter facits form —
       hundradelar (hun) när nämnaren är 20, 25, 50 eller 200–1200 (11/20, 121/1100, 13/25, 39/300, 44/400, 63/900),
       enklaste form (enk) annars (18/72, 11/55, 12/24, 6/12). Ett avskrivet givet bråk godkänns inte.
     · "15 % = ____/100 = ____": formkedjan har ingen ruta med fast nämnare — hundradelsrutan (täljare och nämnare).
     · Byta form loggar som moment 1: mot procentform (proc-tillprocent:rakna) nr 1, 2, 4, 6, 9, 10; från procentform
       (proc-franprocent:rakna) nr 3, 5, 7, 8 (moment 1 Blad 5: procenten i tre former och det som är kvar). Provlika
       bladen: blad 1 nr 1–2 och blad 2 nr 1 mot procentform, blad 2 nr 2 från procentform.
   MASTERY (kapitel 4:s store): svarsraden loggar till typens löv (Andelen, Delen, Det hela; byta form ovan), typvalet
   till Välja metod (proc-valja:metod). Dokumenten färgar inte metodträningens träd (inget lov-fält), som momenten.
   Ingen spärr: alla dokument öppna från början. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT, AD = window.BLAD_K4_D1_ANDELEN, D = window.BLAD_K4_D1_DELEN, H = window.BLAD_K4_D1_HELA;
var AN = window.SvgAndel;
if(!P || !AD || !D || !H) return;   // SvgAndel används först när ett dokument ritas
var Y = P.TYPER, kedja = Y.kedja, br = Y.br, hun = Y.hun, enk = Y.enk, dec = Y.dec, pro = Y.pro, txt = Y.txt, upp = Y.upp,
    sant = Y.sant, dp = Y.dp, pk = Y.pk, restPro = Y.rest;
var andel = AD.TYPER.andel, st = D.TYPER.st, h = H.TYPER.h, rest = H.TYPER.rest;
var TILL = Y.TILL, FRAN = Y.FRAN, ANDELEN = AD.TYPER.ANDELEN, DELEN = D.TYPER.DELEN, HELA = H.TYPER.HELA;
var VALJA = 'proc-valja:metod', NOD = { andelen: ANDELEN, delen: DELEN, hela: HELA };

// Gruppen med sin nod (svarsraden loggar till typens löv) i kapitel 4:s store.
function g(rubrik, nod, rader){ return { rubrik: rubrik, logg: nod, loggStore: 'k4', rader: rader }; }
// Det hela: Resten-raden står tom (det hela söks) — momentens restTom.
function tom(r){ r.restTom = true; return r; }
/* TVÅSTEG I DELEN (KONVENTIONER, stegraden i två steg; Delens Blad 6): helheterna — en stegrad var, med namn vid två —
   och kombinationsraden a tecken b = svaret. */
function hel(etikett, hela, procent, steg, enhet){ var x = { hela: hela, procent: procent, steg: steg, enhet: enhet }; if(etikett) x.etikett = etikett; return x; }
function tva(helheter, tecken, a, b, enhet){ return { typ: 'stegrad', helheter: helheter, kombo: { tecken: tecken, a: a, b: b, enhet: enhet } }; }
function val(alt, ratt, fraga){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }
function fig(svg){ return { typ: 'svgfigur', svg: svg }; }

/* TYPVALET (som delkapitel 2, blad-k4-d2-problemlosning.js): "Vad söks?  andelen  delen  det hela". */
var VAL = { fraga: { fraga: 'Vad söks?' }.fraga,
            andelen: { etikett: 'andelen' }.etikett, delen: { etikett: 'delen' }.etikett, hela: { etikett: 'det hela' }.etikett };
function tv(typ){ return { fraga: VAL.fraga, alt: [VAL.andelen, VAL.delen, VAL.hela], ratt: VAL[typ], logg: VALJA, loggStore: 'k4' }; }
// Uppgift med valet på gruppen: raderna (typens nod) dolda tills valet är rätt.
function u(rubrik, typ, rader){ return { rubrik: rubrik, rader: rader, typval: tv(typ), logg: NOD[typ], loggStore: 'k4' }; }
// Uppgift med deluppgifter, var och en med sitt val och sin nod.
function ud(rubrik, rader){ return { rubrik: rubrik, rader: rader, logg: VALJA, loggStore: 'k4' }; }
function del(typ, fraga, r){ r.fraga = fraga; r.typval = tv(typ); r.logg = NOD[typ]; r.loggStore = 'k4'; return r; }
function an(d, hel, mellan){ return andel(null, d, hel, mellan); }
function de(hel, p, steg, enhet, enhetSvar){ return st(null, hel, p, steg, enhet || '', enhetSvar); }
function he(p, d, steg, enhet){ return h(null, p, d, steg, enhet || ''); }

function dok(blad, kalla){
  return { del: 'Del 3 Plugg till prov', moment: 'Plugg till prov', blad: blad, arskurs: 7, roll: 'kärna',
           metod: 'Repetition: byta form, andelen, delen, det hela och problemlösning', takregel: 'tak',
           kalla: 'doc/innehall/k4-d3-procent-plugg-' + kalla + '.md' };
}
/* Elevtext i fält (elevtext-låset). Dokumentens namn och uppgifternas texter ordagrant ur klartexten. */
var TITEL = {
  byta: { titel: 'Plugg Procent och byta form' }.titel, andelen: { titel: 'Plugg Andelen' }.titel,
  delen: { titel: 'Plugg Delen' }.titel, hela: { titel: 'Plugg Det hela' }.titel,
  prob: { titel: 'Plugg Problemlösning' }.titel, prov1: { titel: 'Provlikt blad 1' }.titel, prov2: { titel: 'Provlikt blad 2' }.titel
};
var R = {
  procentform: { rubrik: 'Skriv i procentform.' }.rubrik,
  hundradelar: { rubrik: 'Skriv bråket i hundradelar eller i enklaste form. Skriv det sedan i decimalform och procentform.' }.rubrik,
  procenten: { rubrik: 'Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik,
  figur: { rubrik: 'Hur stor del av figuren är färgad? Skriv i bråkform, decimalform och procentform.' }.rubrik,
  linjer: { rubrik: 'Vad ska stå på linjerna?' }.rubrik,
  nara: { rubrik: 'Vilket tal är närmast 50 %?' }.rubrik,
  sant: { rubrik: 'Stämmer det? Ringa in Sant eller Falskt.' }.rubrik,
  decpro: { rubrik: 'Skriv bråket i decimalform och procentform.' }.rubrik,
  hurProcent: { rubrik: 'Hur många procent är …' }.rubrik,
  hurMycket: { rubrik: 'Hur mycket är …' }.rubrik,
  hela100: { rubrik: 'Hur mycket är 100 % om …' }.rubrik,
  samma: { rubrik: 'Samma tal i tre frågor. Välj först vad som söks i varje deluppgift.' }.rubrik
};
var F = {
  farg: { fraga: 'Hur många procent av stapeln är färgad?' }.fraga,
  inteFarg: { fraga: 'Hur många procent av stapeln är inte färgad?' }.fraga,
  vemBast: { fraga: 'Vem var bäst?' }.fraga,
  vadFel: { fraga: 'Vad är fel?' }.fraga,
  hundra: { fraga: 'Vad är 100 %?' }.fraga
};
var KR = 'kr';
var BLAD = {};

/* ══ 1 PLUGG PROCENT OCH BYTA FORM (k4-d3-procent-plugg-byta-form.md) ══ */
BLAD['1A'] = function(){ return { titel: TITEL.byta, dokument: dok('1A', 'byta-form'), grupper: [
  // [F 996–997, H K2]
  g(R.procentform, TILL, [ kedja('0,43', [pro(43)]), kedja('0,08', [pro(8)]), kedja('0,6', [pro(60)]), kedja('3/4', [pro(75)]) ]),
  // [F 1031–1032, G B4, Moment 1 Test 4–5]
  g(R.hundradelar, TILL, [ kedja('11/20', [hun('55/100'), dec(0.55), pro(55)]), kedja('121/1100', [hun('11/100'), dec(0.11), pro(11)]),
                           kedja('18/72', [enk('1/4'), dec(0.25), pro(25)]) ]),
  // [F 994–995, G 4249, Moment 1 blad 5]
  g(R.procenten, FRAN, [ pk(35, '7/20'), pk(8, '2/25'), pk(90, '9/10') ]),
  // [G A4, 4251, F 993, H 5091–5092]
  g(R.figur, TILL, [ kedja(null, [br('9/20'), dec(0.45), pro(45)], { svg: AN.delStrip(20, upp(9)) }),
                     kedja(null, [br('37/100'), dec(0.37), pro(37)], { svg: AN.delRuta(10, 10, upp(37)) }) ]),
  // [Moment 1 blad 5 nr 3, H 5091]
  g('', FRAN, [ fig(AN.delStrip(5, upp(2))), restPro(F.farg, 40), restPro(F.inteFarg, 60) ]),
  // [G 4249, A2, Moment 1 blad 2 nr 7]
  g(R.linjer, TILL, [ kedja(null, [pro(60), txt('60/100'), dec(0.6)]), kedja('15 %', [hun('15/100'), dec(0.15)]),
                      kedja(null, [pro(7), hun('7/100'), txt('0,07')]) ]),
  // [F 1000, G 4289]
  g({ rubrik: 'En klass ska på utflykt. 45 % av eleverna åker buss, 30 % åker tåg och resten cyklar. Hur många procent av eleverna cyklar?' }.rubrik, FRAN, [ restPro('', 25) ]),
  // [G 4268]
  g({ rubrik: 'Leo har betalat 35 % av priset på en cykel. Hur många procent av priset har han kvar att betala?' }.rubrik, FRAN, [ restPro('', 65) ]),
  // [H 5093–5094]
  g(R.nara, TILL, [ val(['A 9/20', 'B 12/25', 'C 0,54'], 'B 12/25') ]),
  // [C s. 179, E 16, Moment 1 blad 5 nr 5]
  g(R.sant, TILL, [ sant('0,05 = 5 %', 'Sant'), sant('7/20 = 7 %', 'Falskt'), sant('0,4 = 4 %', 'Falskt'), sant('3/4 = 75 %', 'Sant') ])
] }; };

BLAD['1B'] = function(){ return { titel: TITEL.byta, dokument: dok('1B', 'byta-form'), grupper: [
  g(R.procentform, TILL, [ kedja('0,57', [pro(57)]), kedja('0,04', [pro(4)]), kedja('0,9', [pro(90)]), kedja('2/5', [pro(40)]) ]),
  g(R.hundradelar, TILL, [ kedja('13/25', [hun('52/100'), dec(0.52), pro(52)]), kedja('39/300', [hun('13/100'), dec(0.13), pro(13)]),
                           kedja('11/55', [enk('1/5'), dec(0.2), pro(20)]) ]),
  g(R.procenten, FRAN, [ pk(45, '9/20'), pk(4, '1/25'), pk(30, '3/10') ]),
  g(R.figur, TILL, [ kedja(null, [br('8/25'), dec(0.32), pro(32)], { svg: AN.delStrip(25, upp(8)) }),
                     kedja(null, [br('59/100'), dec(0.59), pro(59)], { svg: AN.delRuta(10, 10, upp(59)) }) ]),
  g('', FRAN, [ fig(AN.delStrip(10, upp(3))), restPro(F.farg, 30), restPro(F.inteFarg, 70) ]),
  g(R.linjer, TILL, [ kedja(null, [pro(80), txt('80/100'), dec(0.8)]), kedja('35 %', [hun('35/100'), dec(0.35)]),
                      kedja(null, [pro(9), hun('9/100'), txt('0,09')]) ]),
  g({ rubrik: 'Ett lag ska till en match. 55 % av spelarna åker buss, 15 % åker bil och resten cyklar. Hur många procent av spelarna cyklar?' }.rubrik, FRAN, [ restPro('', 30) ]),
  g({ rubrik: 'Ida har betalat 60 % av priset på en gitarr. Hur många procent av priset har hon kvar att betala?' }.rubrik, FRAN, [ restPro('', 40) ]),
  g(R.nara, TILL, [ val(['A 0,47', 'B 11/20', 'C 26/50'], 'C 26/50') ]),
  g(R.sant, TILL, [ sant('0,3 = 3 %', 'Falskt'), sant('1/5 = 20 %', 'Sant'), sant('9/50 = 9 %', 'Falskt'), sant('0,06 = 6 %', 'Sant') ])
] }; };

/* ══ 2 PLUGG ANDELEN (k4-d3-procent-plugg-andelen.md): Andelens fasta rad; mellanledet godtar varje bråk med rätt
   värde, facit visar klartextens sista bråk före decimalformen. ══ */
BLAD['2A'] = function(){ return { titel: TITEL.andelen, dokument: dok('2A', 'andelen'), grupper: [
  // [F 999, 1010, G A5, H K1]
  g(R.hurProcent, ANDELEN, [ andel({ etikett: '19 av 20' }.etikett, 19, 20, '95/100'), andel({ etikett: '6 av 200' }.etikett, 6, 200, '3/100'),
                             andel({ etikett: '14 av 70' }.etikett, 14, 70, '1/5') ]),
  // [F 1010, 1031–1032]
  g(R.hurProcent, ANDELEN, [ andel({ etikett: '18 kr av 200 kr' }.etikett, 18, 200, '9/100'), andel({ etikett: '30 cm av 50 cm' }.etikett, 30, 50, '60/100'),
                             andel({ etikett: '9 kg av 36 kg' }.etikett, 9, 36, '1/4') ]),
  // [F 1001, 1012]
  g({ rubrik: 'En schackklubb har 40 medlemmar. 14 av dem är tjejer. Hur många procent av medlemmarna är tjejer?' }.rubrik, ANDELEN, [ an(14, 40, '35/100') ]),
  // [H K4, 5098] 14 + 36 = 50
  g({ rubrik: 'I en simklubb finns 14 pojkar och 36 flickor. Hur många procent av medlemmarna är pojkar?' }.rubrik, ANDELEN, [ an(14, 50, '28/100') ]),
  // [G A9, F 1035]
  g({ rubrik: 'En keps kostar 60 kr. På rean är den 9 kr billigare. Hur många procent är rabatten?' }.rubrik, ANDELEN, [ an(9, 60, '15/100') ]),
  // [F 1036]
  g({ rubrik: 'Ett månadskort på gymmet kostade 60 kr. Priset höjdes med 3 kr. Med hur många procent höjdes priset?' }.rubrik, ANDELEN, [ an(3, 60, '5/100') ]),
  // [G 4259, 4282] b) kvar 40 − 22 = 18
  g({ rubrik: 'Moa har 40 kr. Hon köper en glass för 22 kr. Hur många procent av pengarna' }.rubrik, ANDELEN, [
    andel({ etikett: 'går till glass?' }.etikett, 22, 40, '55/100'), andel({ etikett: 'har hon kvar?' }.etikett, 18, 40, '45/100') ]),
  // [G 4259b, Moment 2 blad 6 nr 4] 80 − 68 = 12
  g({ rubrik: 'Noah har 80 kr. Han köper en macka för 30 kr och en dricka för 38 kr. Hur många procent av pengarna har han kvar?' }.rubrik, ANDELEN, [ an(12, 80, '15/100') ]),
  // [H 5185c, Moment 2 blad 6 nr 1] 10 av 50
  g({ rubrik: 'I klass 7A går 22 elever och i klass 7B går 28 elever. I 7A har 6 elever glasögon och i 7B har 4 elever glasögon. Hur många procent av eleverna i båda klasserna har glasögon?' }.rubrik, ANDELEN, [ an(10, 50, '20/100') ]),
  // [G 4269]
  g({ rubrik: 'Adrian gjorde mål på 18 av 20 straffar. Emma gjorde mål på 45 av 50 straffar.' }.rubrik, ANDELEN, [
    andel({ etikett: 'Adrian:' }.etikett, 18, 20, '90/100'), andel({ etikett: 'Emma:' }.etikett, 45, 50, '90/100'),
    val(['A Adrian', 'B Emma', 'C De var lika bra'], 'C De var lika bra', F.vemBast) ])
] }; };

BLAD['2B'] = function(){ return { titel: TITEL.andelen, dokument: dok('2B', 'andelen'), grupper: [
  g(R.hurProcent, ANDELEN, [ andel({ etikett: '23 av 25' }.etikett, 23, 25, '92/100'), andel({ etikett: '15 av 300' }.etikett, 15, 300, '5/100'),
                             andel({ etikett: '32 av 40' }.etikett, 32, 40, '4/5') ]),
  g(R.hurProcent, ANDELEN, [ andel({ etikett: '57 kr av 60 kr' }.etikett, 57, 60, '95/100'), andel({ etikett: '20 cm av 50 cm' }.etikett, 20, 50, '40/100'),
                             andel({ etikett: '60 kg av 75 kg' }.etikett, 60, 75, '4/5') ]),
  g({ rubrik: 'En kör har 60 medlemmar. 27 av dem sjunger tenor. Hur många procent av medlemmarna sjunger tenor?' }.rubrik, ANDELEN, [ an(27, 60, '45/100') ]),
  g({ rubrik: 'I en dansgrupp finns 45 flickor och 5 pojkar. Hur många procent av gruppen är pojkar?' }.rubrik, ANDELEN, [ an(5, 50, '10/100') ]),
  g({ rubrik: 'En t-shirt kostar 80 kr. På rean är den 28 kr billigare. Hur många procent är rabatten?' }.rubrik, ANDELEN, [ an(28, 80, '35/100') ]),
  g({ rubrik: 'En hyrfilm kostade 40 kr. Priset höjdes med 6 kr. Med hur många procent höjdes priset?' }.rubrik, ANDELEN, [ an(6, 40, '15/100') ]),
  g({ rubrik: 'Elias har 60 kr. Han köper en tidning för 21 kr. Hur många procent av pengarna' }.rubrik, ANDELEN, [
    andel({ etikett: 'går till tidning?' }.etikett, 21, 60, '35/100'), andel({ etikett: 'har han kvar?' }.etikett, 39, 60, '65/100') ]),
  g({ rubrik: 'Ida har 50 kr. Hon köper en tidning för 18 kr och en glass för 17 kr. Hur många procent av pengarna har hon kvar?' }.rubrik, ANDELEN, [ an(15, 50, '30/100') ]),
  g({ rubrik: 'I klass 7C går 24 elever och i klass 7D går 26 elever. I 7C spelar 17 elever handboll och i 7D spelar 18 elever handboll. Hur många procent av eleverna i båda klasserna spelar handboll?' }.rubrik, ANDELEN, [ an(35, 50, '70/100') ]),
  g({ rubrik: 'Moa gjorde mål på 34 av 40 straffar. Elias gjorde mål på 38 av 40 straffar.' }.rubrik, ANDELEN, [
    andel({ etikett: 'Moa:' }.etikett, 34, 40, '85/100'), andel({ etikett: 'Elias:' }.etikett, 38, 40, '95/100'),
    val(['A Moa', 'B Elias', 'C De var lika bra'], 'B Elias', F.vemBast) ])
] }; };

/* ══ 3 PLUGG DELEN (k4-d3-procent-plugg-delen.md): Delens stegrad. Det som är kvar: stegraden med procenten för det som
   är kvar (som moment 3). Nr 8 och 9: kombinationsraden (rubrikkommentarens tillägg). ══ */
BLAD['3A'] = function(){ return { titel: TITEL.delen, dokument: dok('3A', 'delen'), grupper: [
  // [F 998, 1008, G 4253, H K3]
  g(R.hurMycket, DELEN, [ st({ fraga: '7 % av 1 300 kr?' }.fraga, 1300, 7, 1, KR), st({ fraga: '30 % av 800 kr?' }.fraga, 800, 30, 10, KR),
                          st({ fraga: '75 % av 140 kr?' }.fraga, 140, 75, 25, KR) ]),
  // [F 1027–1028, G 4271]
  g(R.hurMycket, DELEN, [ st({ fraga: '5 % av 640 kr?' }.fraga, 640, 5, 5, KR), st({ fraga: '20 % av 950 kr?' }.fraga, 950, 20, 10, KR),
                          st({ fraga: '3 % av 1 400 kr?' }.fraga, 1400, 3, 1, KR) ]),
  // [G A6, 4257]
  g({ rubrik: 'På en skola går 600 elever. 35 % av eleverna åker buss till skolan. Hur många elever åker buss?' }.rubrik, DELEN, [ de(600, 35, 5, 'elever') ]),
  // [F 1002, 1033]
  g({ rubrik: 'I en låda finns 400 äpplen. 8 % av äpplena är ruttna. Hur många äpplen är ruttna?' }.rubrik, DELEN, [ de(400, 8, 1, 'äpplen') ]),
  // [G 4158 (moment 3), H K3]
  g({ rubrik: 'En cykel kostar 2 400 kr. Rabatten är 25 %. Hur många kronor är rabatten?' }.rubrik, DELEN, [ de(2400, 25, 25, KR) ]),
  // [G 4277] polyester 100 % − 65 % = 35 %
  g({ rubrik: 'En tröja väger 160 g. 65 % av tröjan är bomull och resten är polyester. Hur många gram polyester finns i tröjan?' }.rubrik, DELEN, [ de(160, 35, 5, 'g') ]),
  // [G 4298] inte från Sverige 100 % − 25 % = 75 %
  g({ rubrik: 'I en fotbollsturnering deltog 52 lag. 25 % av lagen kom från Sverige. Hur många lag kom inte från Sverige?' }.rubrik, DELEN, [ de(52, 75, 25, 'lag') ]),
  // [H 5157, Moment 3 blad 6 nr 6] 63 + 8 = 71
  g({ rubrik: 'Ett tåg har 140 platser. 45 % av platserna är upptagna. Vid nästa station kliver 8 personer på. Hur många platser är upptagna nu?' }.rubrik, DELEN, [
    tva([ hel(null, 140, 45, 5, 'platser') ], '+', 63, 8, 'platser') ]),
  // [H 5189, Moment 3 blad 6 nr 9] 90 + 180 = 270
  g({ rubrik: 'Liam har 300 kr och Ida har 600 kr. Båda sparar 30 % av sina pengar. Hur mycket sparar de tillsammans?' }.rubrik, DELEN, [
    tva([ hel({ etikett: 'Liam:' }.etikett, 300, 30, 10, KR), hel({ etikett: 'Ida:' }.etikett, 600, 30, 10, KR) ], '+', 90, 180, KR) ]),
  // [H 5041, E 16, Moment 3 blad 7 nr 4]
  g({ rubrik: 'Elsa räknade ut 6 % av 1 300 kr så här: "1 % = 1300/100 = 13 kr, 6 % = 6 + 13 = 19 kr".' }.rubrik, DELEN, [
    val(['A Hon har adderat i stället för att multiplicera.', 'B Hon har delat med fel tal.', 'C Inget är fel.'], 'A Hon har adderat i stället för att multiplicera.', F.vadFel),
    val(['A 19 kr', 'B 78 kr', 'C 7,8 kr'], 'B 78 kr', { fraga: 'Hur mycket är 6 % av 1 300 kr?' }.fraga) ])
] }; };

BLAD['3B'] = function(){ return { titel: TITEL.delen, dokument: dok('3B', 'delen'), grupper: [
  g(R.hurMycket, DELEN, [ st({ fraga: '9 % av 1 100 kr?' }.fraga, 1100, 9, 1, KR), st({ fraga: '70 % av 1 200 kr?' }.fraga, 1200, 70, 10, KR),
                          st({ fraga: '25 % av 220 kr?' }.fraga, 220, 25, 25, KR) ]),
  g(R.hurMycket, DELEN, [ st({ fraga: '5 % av 860 kr?' }.fraga, 860, 5, 5, KR), st({ fraga: '20 % av 1 700 kr?' }.fraga, 1700, 20, 10, KR),
                          st({ fraga: '4 % av 1 600 kr?' }.fraga, 1600, 4, 1, KR) ]),
  g({ rubrik: 'På en skola går 700 elever. 15 % av eleverna cyklar till skolan. Hur många elever cyklar?' }.rubrik, DELEN, [ de(700, 15, 5, 'elever') ]),
  g({ rubrik: 'I en kartong finns 500 ägg. 7 % av äggen är trasiga. Hur många ägg är trasiga?' }.rubrik, DELEN, [ de(500, 7, 1, 'ägg') ]),
  g({ rubrik: 'En dator kostar 3 200 kr. Rabatten är 25 %. Hur många kronor är rabatten?' }.rubrik, DELEN, [ de(3200, 25, 25, KR) ]),
  g({ rubrik: 'En mössa väger 240 g. 55 % av mössan är ull och resten är akryl. Hur många gram akryl finns i mössan?' }.rubrik, DELEN, [ de(240, 45, 5, 'g') ]),
  g({ rubrik: 'I en innebandyturnering deltog 64 lag. 25 % av lagen kom från Finland. Hur många lag kom inte från Finland?' }.rubrik, DELEN, [ de(64, 75, 25, 'lag') ]),
  g({ rubrik: 'Ett tåg har 180 platser. 35 % av platserna är upptagna. Vid nästa station kliver 9 personer på. Hur många platser är upptagna nu?' }.rubrik, DELEN, [
    tva([ hel(null, 180, 35, 5, 'platser') ], '+', 63, 9, 'platser') ]),
  g({ rubrik: 'Omar har 500 kr och Moa har 900 kr. Båda sparar 15 % av sina pengar. Hur mycket sparar de tillsammans?' }.rubrik, DELEN, [
    tva([ hel({ etikett: 'Omar:' }.etikett, 500, 15, 5, KR), hel({ etikett: 'Moa:' }.etikett, 900, 15, 5, KR) ], '+', 75, 135, KR) ]),
  g({ rubrik: 'Leo räknade ut 7 % av 1 500 kr så här: "1 % = 1500/100 = 15 kr, 7 % = 7 + 15 = 22 kr".' }.rubrik, DELEN, [
    val(['A Han har adderat i stället för att multiplicera.', 'B Han har delat med fel tal.', 'C Inget är fel.'], 'A Han har adderat i stället för att multiplicera.', F.vadFel),
    val(['A 22 kr', 'B 105 kr', 'C 10,5 kr'], 'B 105 kr', { fraga: 'Hur mycket är 7 % av 1 500 kr?' }.fraga) ])
] }; };

/* ══ 4 PLUGG DET HELA (k4-d3-procent-plugg-hela.md): den spegelvända stegraden; mittraden får stå tom när procenttalet
   är ett steg. Under lästalen (nr 3–9) Resten-raden: tom utom i nr 8, där det som är kvar söks. ══ */
BLAD['4A'] = function(){ return { titel: TITEL.hela, dokument: dok('4A', 'hela'), grupper: [
  // [H K6]
  g(R.hela100, HELA, [ h({ fraga: '20 % är 96 kr' }.fraga, 20, 96, 20, KR), h({ fraga: '30 % är 96 kr' }.fraga, 30, 96, 10, KR),
                       h({ fraga: '75 % är 96 kr' }.fraga, 75, 96, 25, KR) ]),
  // [G 4255, 4273]
  g(R.hela100, HELA, [ h({ fraga: '5 % är 13 kr' }.fraga, 5, 13, 5, KR), h({ fraga: '5 % är 27 kr' }.fraga, 5, 27, 5, KR),
                       h({ fraga: '5 % är 41 kr' }.fraga, 5, 41, 5, KR) ]),
  // [G 4256]
  g({ rubrik: 'Måns säljer lotter. Han har sålt 18 lotter. Det är 6 % av alla lotter. Hur många lotter fanns det från början?' }.rubrik, HELA, [ tom(he(6, 18, 1, 'lotter')) ]),
  // [G B9]
  g({ rubrik: 'Momsen på en cykel är 20 % av priset. Momsen är 360 kr. Vad kostar cykeln?' }.rubrik, HELA, [ tom(he(20, 360, 20, KR)) ]),
  // [G 4274, 4295]
  g({ rubrik: 'Rabatten på en tröja blev 36 kr när priset sattes ned med 15 %. Vad kostade tröjan från början?' }.rubrik, HELA, [ tom(he(15, 36, 5, KR)) ]),
  // [G 4258, 4274]
  g({ rubrik: 'En jacka säljs med 12 % rabatt. Rabatten är 108 kr. Vad är det ordinarie priset?' }.rubrik, HELA, [ tom(he(12, 108, 4, KR)) ]),
  // [G 4297, Moment 4 blad 7 nr 2] betalar 75 %
  g({ rubrik: 'En jacka säljs med 25 % rabatt. Nu kostar den 690 kr. Vad kostade jackan från början?' }.rubrik, HELA, [ tom(he(75, 690, 25, KR)) ]),
  // [G 4298, Moment 4 blad 3–5] Resten = 140 − 49 = 91
  g({ rubrik: '35 % av eleverna i en årskurs spelar ett instrument. Det är 49 elever. Hur många elever spelar inte något instrument?' }.rubrik, HELA, [ rest(he(35, 49, 5, 'elever')) ]),
  // [H 5096, F 1020, Moment 4 blad 6 nr 1] 340 + 60 = 400
  g({ rubrik: 'Leo har sparat 340 kr och får 60 kr av sin mormor. Då har han sparat 25 % av priset på en cykel. Vad kostar cykeln?' }.rubrik, HELA, [ tom(he(25, 400, 25, KR)) ]),
  // [H 5041, E 16, Moment 4 blad 7 nr 4]
  g({ rubrik: 'Omar räknade så här: "25 % = 65 kr  100 % = 25 · 65 = 1 625 kr".' }.rubrik, HELA, [
    val(['A Han har multiplicerat med 25 i stället för med 4.', 'B Han har delat med fel tal.', 'C Inget är fel.'], 'A Han har multiplicerat med 25 i stället för med 4.', F.vadFel),
    val(['A 1 625 kr', 'B 260 kr', 'C 16,25 kr'], 'B 260 kr', F.hundra) ])
] }; };

BLAD['4B'] = function(){ return { titel: TITEL.hela, dokument: dok('4B', 'hela'), grupper: [
  g(R.hela100, HELA, [ h({ fraga: '20 % är 72 kr' }.fraga, 20, 72, 20, KR), h({ fraga: '45 % är 72 kr' }.fraga, 45, 72, 5, KR),
                       h({ fraga: '60 % är 72 kr' }.fraga, 60, 72, 20, KR) ]),
  g(R.hela100, HELA, [ h({ fraga: '4 % är 7 kr' }.fraga, 4, 7, 4, KR), h({ fraga: '4 % är 19 kr' }.fraga, 4, 19, 4, KR),
                       h({ fraga: '4 % är 23 kr' }.fraga, 4, 23, 4, KR) ]),
  g({ rubrik: 'Lisa säljer lotter. Hon har sålt 28 lotter. Det är 7 % av alla lotter. Hur många lotter fanns det från början?' }.rubrik, HELA, [ tom(he(7, 28, 1, 'lotter')) ]),
  g({ rubrik: 'Momsen på en surfplatta är 20 % av priset. Momsen är 440 kr. Vad kostar surfplattan?' }.rubrik, HELA, [ tom(he(20, 440, 20, KR)) ]),
  g({ rubrik: 'Rabatten på en mössa blev 77 kr när priset sattes ned med 35 %. Vad kostade mössan från början?' }.rubrik, HELA, [ tom(he(35, 77, 5, KR)) ]),
  g({ rubrik: 'En cykelhjälm säljs med 12 % rabatt. Rabatten är 132 kr. Vad är det ordinarie priset?' }.rubrik, HELA, [ tom(he(12, 132, 4, KR)) ]),
  g({ rubrik: 'En cykel säljs med 20 % rabatt. Nu kostar den 640 kr. Vad kostade cykeln från början?' }.rubrik, HELA, [ tom(he(80, 640, 20, KR)) ]),
  g({ rubrik: '45 % av eleverna i en årskurs sjunger i kör. Det är 27 elever. Hur många elever sjunger inte i kör?' }.rubrik, HELA, [ rest(he(45, 27, 5, 'elever')) ]),
  g({ rubrik: 'Ida har sparat 290 kr och får 60 kr av sin farfar. Då har hon sparat 20 % av priset på en gitarr. Vad kostar gitarren?' }.rubrik, HELA, [ tom(he(20, 350, 20, KR)) ]),
  g({ rubrik: 'Omar räknade så här: "20 % = 43 kr  100 % = 20 · 43 = 860 kr".' }.rubrik, HELA, [
    val(['A Han har multiplicerat med 20 i stället för med 5.', 'B Han har delat med fel tal.', 'C Inget är fel.'], 'A Han har multiplicerat med 20 i stället för med 5.', F.vadFel),
    val(['A 860 kr', 'B 8,6 kr', 'C 215 kr'], 'C 215 kr', F.hundra) ])
] }; };

/* ══ 5 PLUGG PROBLEMLÖSNING (k4-d3-procent-plugg-problemlosning.md): typvalet först, svarsraden för typen efter rätt val.
   Nr 4 valet per deluppgift. Nr 8: Delens stegrad med kombinationsraden (rubrikkommentarens tillägg). Nr 10: valet,
   sedan flervalet. ══ */
BLAD['5A'] = function(){ return { titel: TITEL.prob, dokument: dok('5A', 'problemlosning'), grupper: [
  // [F 1001, 1012]
  u({ rubrik: 'En klass har 40 elever. 26 av eleverna har ett husdjur. Hur många procent av eleverna har ett husdjur?' }.rubrik, 'andelen', [ an(26, 40, '65/100') ]),
  // [G A6, 4257]
  u({ rubrik: 'En konsert hade 1 400 besökare. 6 % av besökarna var barn. Hur många barn var på konserten?' }.rubrik, 'delen', [ de(1400, 6, 1, 'besökare', 'barn') ]),
  // [G 4256, Moment 4 blad 3]
  u({ rubrik: 'Hugo har sprungit 60 % av en slinga. Det är 1 200 m. Hur lång är slingan?' }.rubrik, 'hela', [ tom(he(60, 1200, 20, 'm')) ]),
  // [Y 59, Delkapitel 2 blad 2] c) 10 % är ett steg: mittraden tom
  ud(R.samma, [ del('delen', { fraga: 'Hur mycket är 10 % av 200?' }.fraga, de(200, 10, 10)),
                del('andelen', { fraga: 'Hur många procent är 10 av 200?' }.fraga, an(10, 200, '5/100')),
                del('hela', { fraga: '10 % är 200. Hur mycket är 100 %?' }.fraga, he(10, 200, 10)) ]),
  // [H 5098, 5181] 12 + 25 + 13 = 50
  u({ rubrik: 'I en påse finns 12 röda, 25 gröna och 13 gula kulor. Hur många procent av kulorna är gröna?' }.rubrik, 'andelen', [ an(25, 50, '50/100') ]),
  // [G 4277, 4298] kvar 65 %
  u({ rubrik: 'En butik hade 400 mössor. 35 % av mössorna såldes. Hur många mössor finns kvar?' }.rubrik, 'delen', [ de(400, 65, 5, 'mössor') ]),
  // [G 4298, Delkapitel 2 blad 4] Resten = 65 − 13 = 52
  u({ rubrik: '20 % av lotterna i ett lotteri ger vinst. Det är 13 lotter. Hur många lotter ger inte vinst?' }.rubrik, 'hela', [ rest(he(20, 13, 20, 'lotter')) ]),
  // [H 5157, Delkapitel 2 blad 4] 300 + 25 = 325
  u({ rubrik: 'Ett tåg har 500 platser. 60 % av platserna är upptagna. Vid nästa station kliver 25 personer på. Hur många platser är upptagna nu?' }.rubrik, 'delen', [
    tva([ hel(null, 500, 60, 10, 'platser') ], '+', 300, 25, 'platser') ]),
  // [G A9, F 1035]
  u({ rubrik: 'En lampa kostar 80 kr. På rean är den 4 kr billigare. Hur många procent är rabatten?' }.rubrik, 'andelen', [ an(4, 80, '5/100') ]),
  // [Y 56, Delkapitel 2 Test 1 nr 8]
  u({ rubrik: '30 % av medlemmarna i en klubb spelar tennis. Det är 39 medlemmar. Hur många medlemmar har klubben?' }.rubrik, 'hela', [
    val(['A 11,7', 'B 130', 'C 69', 'D 91'], 'B 130') ])
] }; };

BLAD['5B'] = function(){ return { titel: TITEL.prob, dokument: dok('5B', 'problemlosning'), grupper: [
  u({ rubrik: 'En årskurs har 60 elever. 51 av eleverna har en cykel. Hur många procent av eleverna har en cykel?' }.rubrik, 'andelen', [ an(51, 60, '85/100') ]),
  u({ rubrik: 'En festival hade 1 500 besökare. 4 % av besökarna var barn. Hur många barn var på festivalen?' }.rubrik, 'delen', [ de(1500, 4, 1, 'besökare', 'barn') ]),
  u({ rubrik: 'Moa har cyklat 70 % av vägen till skolan. Det är 2 100 m. Hur lång är vägen?' }.rubrik, 'hela', [ tom(he(70, 2100, 10, 'm')) ]),
  ud(R.samma, [ del('delen', { fraga: 'Hur mycket är 12 % av 300?' }.fraga, de(300, 12, 1)),
                del('andelen', { fraga: 'Hur många procent är 12 av 300?' }.fraga, an(12, 300, '4/100')),
                del('hela', { fraga: '12 % är 300. Hur mycket är 100 %?' }.fraga, he(12, 300, 4)) ]),
  u({ rubrik: 'I en påse finns 17 röda, 33 gröna och 10 gula kulor. Hur många procent av kulorna är gröna?' }.rubrik, 'andelen', [ an(33, 60, '55/100') ]),
  u({ rubrik: 'En butik hade 600 vantar. 15 % av vantarna såldes. Hur många vantar finns kvar?' }.rubrik, 'delen', [ de(600, 85, 5, 'vantar') ]),
  u({ rubrik: '25 % av lotterna i ett lotteri ger vinst. Det är 17 lotter. Hur många lotter ger inte vinst?' }.rubrik, 'hela', [ rest(he(25, 17, 25, 'lotter')) ]),
  // 150 − 12 = 138
  u({ rubrik: 'Ett flygplan har 200 platser. 75 % av platserna är upptagna. Före avgång kliver 12 personer av. Hur många platser är upptagna nu?' }.rubrik, 'delen', [
    tva([ hel(null, 200, 75, 25, 'platser') ], '−', 150, 12, 'platser') ]),
  u({ rubrik: 'En tröja kostar 80 kr. På rean är den 36 kr billigare. Hur många procent är rabatten?' }.rubrik, 'andelen', [ an(36, 80, '45/100') ]),
  u({ rubrik: '40 % av medlemmarna i en klubb spelar tennis. Det är 26 medlemmar. Hur många medlemmar har klubben?' }.rubrik, 'hela', [
    val(['A 10,4', 'B 66', 'C 65', 'D 39'], 'C 65') ])
] }; };

/* ══ 6 PROVLIKT BLAD 1 och 7 PROVLIKT BLAD 2 (k4-d3-procent-plugg-prov.md): byta form utan typval, sedan andelen, delen och
   det hela med typvalet. ══ */
BLAD['6A'] = function(){ return { titel: TITEL.prov1, dokument: dok('6A', 'prov'), grupper: [
  // [G A4, H 5091]
  g(R.figur, TILL, [ kedja(null, [br('4/5'), dec(0.8), pro(80)], { svg: AN.delStrip(5, upp(4)) }) ]),
  // [F 997, G B4, H K2]
  g(R.decpro, TILL, [ dp('3/10', 0.3, 30), dp('1/2', 0.5, 50), dp('13/100', 0.13, 13) ]),
  // [G A5, H K1]
  ud(R.hurProcent, [ del('andelen', { fraga: '2 av 8?' }.fraga, an(2, 8, '1/4')), del('andelen', { fraga: '2 av 50?' }.fraga, an(2, 50, '4/100')) ]),
  // [H K4] 44 + 36 = 80
  u({ rubrik: 'I en orkester spelar 44 tjejer och 36 killar. Hur många procent av musikerna är tjejer?' }.rubrik, 'andelen', [ an(44, 80, '55/100') ]),
  // [H K3, G 4253]
  ud(R.hurMycket, [ del('delen', { fraga: '60 % av 800 kr?' }.fraga, de(800, 60, 10, KR)), del('delen', { fraga: '4 % av 350 kr?' }.fraga, de(350, 4, 1, KR)) ]),
  // [G A6, 4257]
  u({ rubrik: 'På en skola går 1 100 elever. 15 % av eleverna cyklar till skolan. Hur många elever cyklar?' }.rubrik, 'delen', [ de(1100, 15, 5, 'elever') ]),
  // [G A7, H K6] 25 % är ett steg: mittraden tom
  u({ rubrik: 'Hur mycket är 100 % om 25 % är 37 kr?' }.rubrik, 'hela', [ he(25, 37, 25, KR) ]),
  // [G 4274, 4295]
  u({ rubrik: 'Rabatten på en keps blev 51 kr när priset sattes ned med 30 %. Vad kostade kepsen från början?' }.rubrik, 'hela', [ tom(he(30, 51, 10, KR)) ]),
  // [G B8, H 5185c] 68 av 80
  u({ rubrik: 'En idrottsförening har 35 tjejer och 45 killar. 30 av tjejerna och 38 av killarna tränar fotboll. Hur många procent av medlemmarna tränar fotboll?' }.rubrik, 'andelen', [ an(68, 80, '85/100') ])
] }; };

BLAD['6B'] = function(){ return { titel: TITEL.prov1, dokument: dok('6B', 'prov'), grupper: [
  g(R.figur, TILL, [ kedja(null, [br('1/4'), dec(0.25), pro(25)], { svg: AN.delStrip(4, upp(1)) }) ]),
  g(R.decpro, TILL, [ dp('7/10', 0.7, 70), dp('1/4', 0.25, 25), dp('29/100', 0.29, 29) ]),
  ud(R.hurProcent, [ del('andelen', { fraga: '4 av 8?' }.fraga, an(4, 8, '1/2')), del('andelen', { fraga: '2 av 40?' }.fraga, an(2, 40, '5/100')) ]),
  u({ rubrik: 'I en kör sjunger 52 tjejer och 28 killar. Hur många procent av körens medlemmar är tjejer?' }.rubrik, 'andelen', [ an(52, 80, '65/100') ]),
  ud(R.hurMycket, [ del('delen', { fraga: '70 % av 800 kr?' }.fraga, de(800, 70, 10, KR)), del('delen', { fraga: '6 % av 450 kr?' }.fraga, de(450, 6, 1, KR)) ]),
  u({ rubrik: 'På en skola går 1 300 elever. 30 % av eleverna går till skolan. Hur många elever går?' }.rubrik, 'delen', [ de(1300, 30, 10, 'elever') ]),
  u({ rubrik: 'Hur mycket är 100 % om 20 % är 45 kr?' }.rubrik, 'hela', [ he(20, 45, 20, KR) ]),
  u({ rubrik: 'Rabatten på en mössa blev 19 kr när priset sattes ned med 20 %. Vad kostade mössan från början?' }.rubrik, 'hela', [ tom(he(20, 19, 20, KR)) ]),
  u({ rubrik: 'I två klasser går 38 och 42 elever. 37 och 39 elever klarade provet. Hur många procent av eleverna klarade provet?' }.rubrik, 'andelen', [ an(76, 80, '95/100') ])
] }; };

BLAD['7A'] = function(){ return { titel: TITEL.prov2, dokument: dok('7A', 'prov'), grupper: [
  // [G B4, F 1032]
  g(R.hundradelar, TILL, [ kedja('44/400', [hun('11/100'), dec(0.11), pro(11)]), kedja('12/24', [enk('1/2'), dec(0.5), pro(50)]) ]),
  // [F 994–995, G 4249]
  g(R.procenten, FRAN, [ pk(64, '16/25') ]),
  // [F 1001, 1012]
  u({ rubrik: 'En skola har 300 elever. 24 av eleverna är vänsterhänta. Hur många procent av eleverna är vänsterhänta?' }.rubrik, 'andelen', [ an(24, 300, '8/100') ]),
  // [G A9, F 1035]
  u({ rubrik: 'En dator kostar 1 200 kr. På rean är den 84 kr billigare. Hur många procent är rabatten?' }.rubrik, 'andelen', [ an(84, 1200, '7/100') ]),
  // [G 4277] bomull 55 %
  u({ rubrik: 'En tröja väger 220 g. 45 % av tröjan är ull och resten är bomull. Hur många gram bomull finns i tröjan?' }.rubrik, 'delen', [ de(220, 55, 5, 'g') ]),
  // [G 4270, Moment 3 blad 6 nr 5] 2 · 240 = 480
  u({ rubrik: 'Två biobiljetter kostar 240 kr styck. Man får 15 % rabatt på hela köpet. Hur många kronor är rabatten?' }.rubrik, 'delen', [ de(480, 15, 5, KR) ]),
  // [G 4273, B7]
  u({ rubrik: 'Hur mycket är 100 % om 12 % är 54 kr?' }.rubrik, 'hela', [ he(12, 54, 4, KR) ]),
  // [G 4298, 4282] Resten = 60 − 39 = 21
  u({ rubrik: '65 % av platserna på en buss är upptagna. Det är 39 platser. Hur många platser är lediga?' }.rubrik, 'hela', [ rest(he(65, 39, 5, 'platser')) ]),
  // [G 4297] betalar 75 %
  u({ rubrik: 'En tv säljs med 25 % rabatt. Nu kostar den 3 600 kr. Vad kostade tv:n från början?' }.rubrik, 'hela', [ tom(he(75, 3600, 25, KR)) ])
] }; };

BLAD['7B'] = function(){ return { titel: TITEL.prov2, dokument: dok('7B', 'prov'), grupper: [
  g(R.hundradelar, TILL, [ kedja('63/900', [hun('7/100'), dec(0.07), pro(7)]), kedja('6/12', [enk('1/2'), dec(0.5), pro(50)]) ]),
  g(R.procenten, FRAN, [ pk(85, '17/20') ]),
  u({ rubrik: 'En skola har 400 elever. 36 av eleverna spelar schack. Hur många procent av eleverna spelar schack?' }.rubrik, 'andelen', [ an(36, 400, '9/100') ]),
  u({ rubrik: 'Ett par skor kostar 800 kr. På rean är de 56 kr billigare. Hur många procent är rabatten?' }.rubrik, 'andelen', [ an(56, 800, '7/100') ]),
  u({ rubrik: 'En halsduk väger 180 g. 35 % av halsduken är ull och resten är bomull. Hur många gram bomull finns i halsduken?' }.rubrik, 'delen', [ de(180, 65, 5, 'g') ]),
  u({ rubrik: 'Tre konsertbiljetter kostar 140 kr styck. Man får 15 % rabatt på hela köpet. Hur många kronor är rabatten?' }.rubrik, 'delen', [ de(420, 15, 5, KR) ]),
  u({ rubrik: 'Hur mycket är 100 % om 16 % är 56 kr?' }.rubrik, 'hela', [ he(16, 56, 4, KR) ]),
  u({ rubrik: '85 % av platserna på en buss är upptagna. Det är 51 platser. Hur många platser är lediga?' }.rubrik, 'hela', [ rest(he(85, 51, 5, 'platser')) ]),
  u({ rubrik: 'En cykel säljs med 20 % rabatt. Nu kostar den 2 400 kr. Vad kostade cykeln från början?' }.rubrik, 'hela', [ tom(he(80, 2400, 20, KR)) ])
] }; };

/* DELKAPITLET: ett moment, Plugg till prov, med de sju dokumenten (A och B). Ingen spärr (inget nivaPrefix). */
var MOMENT = { titel: 'Plugg till prov', varianter: ['A', 'B'],
  blad: [ { nr: 1, titel: TITEL.byta }, { nr: 2, titel: TITEL.andelen }, { nr: 3, titel: TITEL.delen }, { nr: 4, titel: TITEL.hela },
          { nr: 5, titel: TITEL.prob }, { nr: 6, titel: TITEL.prov1 }, { nr: 7, titel: TITEL.prov2 } ] };

window.BLAD_K4_D3_PLUGG = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
