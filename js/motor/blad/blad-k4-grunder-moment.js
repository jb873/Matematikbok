/* blad-k4-grunder-moment.js — GRUNDER I K1-FORMATET (åk 7, kapitel 4 Procent, avsnitt 1). Order Joachim 2026-12-22,
   "Bygg om Grunder i k1-formatet", som Andelen (blad-k4-andelen-moment.js): sex moment, ett löv per moment, Blad 1–3 i
   A och B och "<Momentet>, Test 1".
     Tre former         (moment-id gr-treformer)      lövet proc-tillprocent:rakna (finns; pluggen, åttans repetition
                                                       och terminsprovet loggar "till procent" dit)   kärna i åk 7
     Standardbråk       (moment-id gr-standardbrak)   lövet proc-standardbrak:rakna (nytt)            kärna i åk 7
     Enklaste form      (moment-id gr-enklaste)       lövet proc-formenklast:rakna (nytt)             kärna i åk 7
     Hundradelar        (moment-id gr-hundradelar)    lövet proc-hundradelar:rakna (nytt)             kärna i åk 7
     Från procent       (moment-id gr-franprocent)    lövet proc-franprocent:rakna (finns)            kärna i åk 7
     Det hela är 100 %  (moment-id gr-hundraprocent)  lövet proc-hundraprocent:rakna (nytt)           kärna i åk 7
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Stöd: Byta form står först på momentsidan, aldrig låst.
   INNEHÅLLET: doc/innehall/ak7-procent-grunder-k1.md (procentchatten, kontrollräknad av ramverkschatten 2026-12-22),
   ordagrant: uppgifterna, facit och svarsraderna. Kommentaren säger varifrån uppgiften kommer ("dagens n:k" = dagens
   blad n uppgift k, "T3" dagens Test 1 uppgift 3, hakparentesen är förlagan). De flyttade uppgifterna är dagens kod ur
   blad-k4-d1-procent.js (samma rader, figurer, tabeller och rubriker); bara dagens blad 1 nr 5 ("Ringa in alla tal som
   är lika mycket värda som 2/5", flera rätta) är sant eller falskt för varje tal (Joachims beslut 2026-12-22), med
   samma tal. Ändra innehållsfilen först, sedan här. blad-k4-d1-procent.js bär sedan 2026-12-22 bara svarsradernas
   byggare och rubrikerna (TYPER).
   SVARSRADERNA är dagens, inga nya radtyper: formkedjan (bråk, enklaste form, hundradelar, decimalform, procentform,
   "≈" för tredjedelarna), tabellen, valrutan (sant eller falskt, flerval, hitta felet), para ihop, "▢ %" (rutan med
   procenttecknet) och figuren med en svarsruta. FIGURERNA ritas med SvgAndel (stapel delStrip, kvadrat delRuta, cirkel
   delCirkel) och SvgTallinje (tallinjen med tre rader), som i dag; ingen ny figurtyp.
   SPÄRREN: NivaRad per moment (k4d1_naddNiva<n>_gr-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor
   på Blad 2. DE GAMLA NYCKLARNA (k4d1_naddNiva<n>_byta, fem blad) översätts generöst när filen laddas, bara tillägg
   (OVERSATT nedan).
   DE GAMLA ADRESSERNA (uppgift.html?blad=<n><v>, momentet "byta"): GAMLA ger momentet och bladet där de flesta av det
   gamla bladets uppgifter står nu (uppgiftssidan leder dit, med varianten, ?ar= och ?retur=).
   Testen ("treformer1", "standardbrak1", "formenklast1", "hundradelar1", "franprocent1", "hundraprocent1"; dagens
   "test1" är fördelat på dem) listas också i blad-k4-d1-test.js (uppgiftssidans ?test=).
   Metodträningen ur blad-k4-d1-metod.js (grenen "Procent och byta form", oförändrad): B1 Tre former, B2 Standardbråk,
   B3 Enklaste form, B4 och B5 Hundradelar, B6 Från procent, B7 Det hela är 100 % (METOD_LOV), som loggar på sitt
   moments löv. Sidan laddar svg-andel.js och svg-tallinje.js före filen (figurerna ritas när bladen byggs).
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var P = W.BLAD_K4_D1_PROCENT;
if(!P) return;
var Y = P.TYPER, AN = W.SvgAndel, TL = W.SvgTallinje;
var g = Y.g, br = Y.br, enk = Y.enk, hun = Y.hun, dec = Y.dec, pro = Y.pro, txt = Y.txt, ca = Y.ca, kedja = Y.kedja,
    upp = Y.upp, sant = Y.sant, rest = Y.rest, dp = Y.dp, edp = Y.edp, hdp = Y.hdp, hp = Y.hp, pk = Y.pk, R = Y.R, I = Y.I;
// Tabellens bokstavsruta ("a) ____"), som dagens blad 1 nr 4.
function bok(ruta, b){ ruta.bokstav = b; return ruta; }
// Flerval med valrutan: frågan (matematik) och alternativen, ett rätt. Utan fråga står alternativen under rubriken.
function val(fraga, alt, ratt){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }
// Svaret "▢ %" när frågan står i rubriken (lästalen med en ruta).
function ensam(svar){ return { typ: 'text', ensam: true, fraga: '', svar: svar, enhet: '%' }; }
// Figuren med svarsrutan "▢ %" (Det hela är 100 %), som dagens blad 5 nr 3 c.
function bild(svg, svar, fraga){ var r = { typ: 'bild', svg: svg, svar: svar, enhet: ' %' }; if(fraga) r.fraga = fraga; return r; }
// Procentkedjan med procenttalet i en ruta: "▢ % = ▢ = ▢ = ▢" (Från procent, Blad 2).
function pkRuta(p, e){ return kedja(null, [pro(p), hun(p + '/100'), enk(e), dec(p / 100)]); }

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  treformer:     { titel: 'Tre former' }.titel,
  standardbrak:  { titel: 'Standardbråk' }.titel,
  enklaste:      { titel: 'Enklaste form' }.titel,
  hundradelar:   { titel: 'Hundradelar' }.titel,
  franprocent:   { titel: 'Från procent' }.titel,
  hundraprocent: { titel: 'Det hela är 100 %' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var RG = {
  valjRatt: { rubrik: 'Välj rätt alternativ.' }.rubrik,
  lika25:   { rubrik: 'Är talet lika mycket värt som 2/5? Ringa in Sant eller Falskt.' }.rubrik,
  lika34:   { rubrik: 'Är talet lika mycket värt som 3/4? Ringa in Sant eller Falskt.' }.rubrik,
  inteFarg: { rubrik: 'Hur många procent är inte färgade?' }.rubrik,
  vilket:   { rubrik: 'Vilket påstående stämmer?' }.rubrik,
  hu3:      { intro: 'Uppgift 1: Skriv bråket i hundradelar. Skriv det sedan i decimalform och procentform.' }.intro,
  t2:       { rubrik: 'Skriv bråket i decimalform och sedan i procentform.' }.rubrik,
  t3:       { rubrik: 'Skriv bråket i enklaste form. Skriv det sedan i decimalform och procentform.' }.rubrik,
  t4:       { rubrik: 'Skriv bråket i hundradelar. Skriv det sedan i decimalform och procentform.' }.rubrik,
  t6:       { rubrik: 'Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik,
  valjEnk:  { rubrik: 'Välj bråket i enklaste form.' }.rubrik
};
var MID = ['treformer', 'standardbrak', 'enklaste', 'hundradelar', 'franprocent', 'hundraprocent'];
var LOV = { treformer: 'proc-tillprocent:rakna', standardbrak: 'proc-standardbrak:rakna', enklaste: 'proc-formenklast:rakna',
            hundradelar: 'proc-hundradelar:rakna', franprocent: 'proc-franprocent:rakna', hundraprocent: 'proc-hundraprocent:rakna' };
var ID = { treformer: 'gr-treformer', standardbrak: 'gr-standardbrak', enklaste: 'gr-enklaste', hundradelar: 'gr-hundradelar',
           franprocent: 'gr-franprocent', hundraprocent: 'gr-hundraprocent' };
var TESTID = { treformer: 'treformer1', standardbrak: 'standardbrak1', enklaste: 'formenklast1', hundradelar: 'hundradelar1',
               franprocent: 'franprocent1', hundraprocent: 'hundraprocent1' };
var METOD_LOV = { treformer: ['B1'], standardbrak: ['B2'], enklaste: ['B3'], hundradelar: ['B4', 'B5'], franprocent: ['B6'],
                  hundraprocent: ['B7'] };
var METOD = { treformer: 'Byta form: bråk, decimalform och procentform', standardbrak: 'Byta form: standardbråk till decimalform och procent',
              enklaste: 'Byta form: förenkla till enklaste form', hundradelar: 'Byta form: förlänga eller förkorta till hundradelar',
              franprocent: 'Byta form: från procent till hundradelar, enklaste form och decimalform',
              hundraprocent: 'Det hela är 100 %' };
function dok(mid, blad, tak){
  return { del: 'Del 1 Procent', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'kärna',
           metod: METOD[mid], takregel: tak, kalla: 'doc/innehall/ak7-procent-grunder-k1.md' };
}
function sheet(mid, id, tak, grupper, intro){
  var b = { titel: NAMN[mid], dokument: dok(mid, id, tak), grupper: grupper };
  if(intro) b.intro = intro;
  return Y.medNod(LOV[mid], b);
}

/* ═════════════ TRE FORMER (innehållsfilen, # Moment 1) ═════════════ */
function bladen_treformer(){
  function s(id, tak, gr, intro){ return sheet('treformer', id, tak, gr, intro); }
  return {
  '1A': function(){ return s('1A', 'golv', [
    // 1 [H 5005, G 4106, G diagnos A4]  (dagens 1:1)
    g(R.b1n1, [
      kedja(null, [br('3/10'), dec(0.3), pro(30)], { svg: AN.delStrip(10, [0, 1, 2]) }),
      kedja(null, [br('1/4'), dec(0.25), pro(25)], { svg: AN.delRuta(2, 2, [0]) }),
      kedja(null, [br('2/5'), dec(0.4), pro(40)], { svg: AN.delStrip(5, [0, 1]) }),
      kedja(null, [br('37/100'), dec(0.37), pro(37)], { svg: AN.delRuta(10, 10, upp(37)) }) ]),
    // 2 [H s. 191]  (dagens 1:2)
    g(R.b1n2, [
      { typ: 'svgfigur', svg: AN.delRuta(10, 10, [{ antal: 1, farg: 'bla' }, { antal: 9, farg: 'rod' }, { antal: 40, farg: 'gron' }]) },
      kedja(null, [br('1/100'), dec(0.01), pro(1)], { etikett: { etikett: 'blå:' }.etikett }),
      kedja(null, [br('9/100'), dec(0.09), pro(9)], { etikett: { etikett: 'röda:' }.etikett }),
      kedja(null, [br('40/100'), dec(0.4), pro(40)], { etikett: { etikett: 'gröna:' }.etikett }),
      kedja(null, [br('50/100'), dec(0.5), pro(50)], { etikett: { etikett: 'vita:' }.etikett }) ]),
    // 3 [G s. 247]  (dagens 1:3)
    g(R.b1n3, [
      { typ: 'svgfigur', svg: TL.linje({ min: 0, max: 1, steg: 0.25, rader: ['Bråkform', 'Decimalform', 'Procentform'] }) },
      { typ: 'tabell', huvud: 'kolumn', matris: [
        ['Bråkform', '1/4', '2/4', br('3/4'), '4/4'],
        ['Decimalform', '0,25', dec(0.5), '0,75', dec(1)],
        ['Procentform', pro(25), '50 %', pro(75), '100 %'] ] } ]),
    // 4 [G 4107, G 4116, C G33]  (dagens 1:4)
    g(R.b1n4, [
      { typ: 'tabell', huvud: 'rad', matris: [
        ['Procentform', 'Bråkform', 'Decimalform'],
        ['50 %', '1/2', bok(dec(0.5), 'a')],
        [bok(pro(25), 'b'), '1/4', '0,25'],
        ['20 %', bok(br('1/5'), 'c'), '0,2'],
        [bok(pro(10), 'd'), '1/10', bok(dec(0.1), 'e')],
        ['1 %', bok(br('1/100'), 'f'), '0,01'] ] } ])
  ]); },
  '1B': function(){ return s('1B', 'golv', [
    // 1 [H 5005, G 4106, G diagnos A4]  (dagens 1:1)
    g(R.b1n1, [
      kedja(null, [br('7/10'), dec(0.7), pro(70)], { svg: AN.delStrip(10, upp(7)) }),
      kedja(null, [br('3/4'), dec(0.75), pro(75)], { svg: AN.delCirkel(4, [0, 1, 2]) }),
      kedja(null, [br('4/5'), dec(0.8), pro(80)], { svg: AN.delStrip(5, upp(4)) }),
      kedja(null, [br('6/100'), dec(0.06), pro(6)], { svg: AN.delRuta(10, 10, upp(6)) }) ]),
    // 2 [H s. 191]  (dagens 1:2)
    g(R.b1n2, [
      { typ: 'svgfigur', svg: AN.delRuta(10, 10, [{ antal: 3, farg: 'bla' }, { antal: 12, farg: 'rod' }, { antal: 25, farg: 'gron' }]) },
      kedja(null, [br('3/100'), dec(0.03), pro(3)], { etikett: { etikett: 'blå:' }.etikett }),
      kedja(null, [br('12/100'), dec(0.12), pro(12)], { etikett: { etikett: 'röda:' }.etikett }),
      kedja(null, [br('25/100'), dec(0.25), pro(25)], { etikett: { etikett: 'gröna:' }.etikett }),
      kedja(null, [br('60/100'), dec(0.6), pro(60)], { etikett: { etikett: 'vita:' }.etikett }) ]),
    // 3 [G s. 247]  (dagens 1:3)
    g(R.b1n3, [
      { typ: 'svgfigur', svg: TL.linje({ min: 0, max: 1, steg: 0.2, rader: ['Bråkform', 'Decimalform', 'Procentform'] }) },
      { typ: 'tabell', huvud: 'kolumn', matris: [
        ['Bråkform', '1/5', '2/5', br('3/5'), '4/5', '5/5'],
        ['Decimalform', dec(0.2), '0,4', '0,6', dec(0.8), '1'],
        ['Procentform', '20 %', pro(40), '60 %', '80 %', pro(100)] ] } ]),
    // 4 [G 4107, G 4116, C G33]  (dagens 1:4)
    g(R.b1n4, [
      { typ: 'tabell', huvud: 'rad', matris: [
        ['Procentform', 'Bråkform', 'Decimalform'],
        ['75 %', '3/4', bok(dec(0.75), 'a')],
        [bok(pro(60), 'b'), '3/5', '0,6'],
        ['30 %', bok(br('3/10'), 'c'), '0,3'],
        [bok(pro(90), 'd'), '9/10', bok(dec(0.9), 'e')],
        ['7 %', bok(br('7/100'), 'f'), '0,07'] ] } ])
  ]); },
  '2A': function(){ return s('2A', 'mellan', [
    // 1 [H 5005, G 4106]  (ny)
    g({ rubrik: 'En bokhylla har 100 böcker. 27 av dem är serieböcker. Hur stor del av böckerna är serieböcker? Skriv i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('27/100'), dec(0.27), pro(27)]) ]),
    // 2 [H 5005, G 4106]  (ny)
    g({ rubrik: 'Ett tåg har 100 platser. 53 platser är upptagna. Hur stor del av platserna är upptagna? Skriv i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('53/100'), dec(0.53), pro(53)]) ]),
    // 3 [H 5005, G 4106]  (ny)
    g({ rubrik: 'I ett lotteri finns 100 lotter. 44 av dem ger vinst. Hur stor del av lotterna ger vinst? Skriv i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('44/100'), dec(0.44), pro(44)]) ])
  ]); },
  '2B': function(){ return s('2B', 'mellan', [
    // 1 [H 5005, G 4106]  (ny)
    g({ rubrik: 'En kartong har 100 ägg. 13 av dem är bruna. Hur stor del av äggen är bruna? Skriv i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('13/100'), dec(0.13), pro(13)]) ]),
    // 2 [H 5005, G 4106]  (ny)
    g({ rubrik: 'En skolgård har 100 träd. 71 av dem är björkar. Hur stor del av träden är björkar? Skriv i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('71/100'), dec(0.71), pro(71)]) ]),
    // 3 [H 5005, G 4106]  (ny)
    g({ rubrik: 'En skola har 100 datorer. 29 av dem är nya. Hur stor del av datorerna är nya? Skriv i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('29/100'), dec(0.29), pro(29)]) ])
  ]); },
  '3A': function(){ return s('3A', 'tak', [
    // 1 [H 5180, H 5077]  (dagens 1:5, sant eller falskt för varje tal)
    g(RG.lika25, [ sant('0,4', 'Sant'), sant('4/10', 'Sant'), sant('4 %', 'Falskt'), sant('40 %', 'Sant'),
                   sant('0,04', 'Falskt'), sant('40/100', 'Sant'), sant('0,40', 'Sant'), sant('2,5', 'Falskt') ]),
    // 2 [C s. 179]  (dagens 1:6)
    g(R.sant, [ sant('0,6 = 6 %', 'Falskt'), sant('1/5 = 20 %', 'Sant'), sant('0,25 = 25 %', 'Sant'),
                sant('1/4 = 4 %', 'Falskt'), sant('0,05 = 50 %', 'Falskt') ]),
    // 3 [G 4098]  (dagens 1:7)
    g(R.b1n7, [
      { typ: 'paraihop', matte: true, meningar: ['1) 25 %', '2) 20 %', '3) 1/2', '4) 40 %', '5) 3/4'],
        alt: ['1', '2', '3', '4', '5'],
        par: [ { fraga: 'A 1/5', ratt: '2' }, { fraga: 'B 75 %', ratt: '5' }, { fraga: 'C 4/10', ratt: '4' },
               { fraga: 'D 0,50', ratt: '3' }, { fraga: 'E 1/4', ratt: '1' } ] } ])
  ]); },
  '3B': function(){ return s('3B', 'tak', [
    // 1 [H 5180, H 5077]  (dagens 1:5, sant eller falskt för varje tal)
    g(RG.lika34, [ sant('0,75', 'Sant'), sant('75/100', 'Sant'), sant('7,5 %', 'Falskt'), sant('75 %', 'Sant'),
                   sant('0,34', 'Falskt'), sant('6/8', 'Sant'), sant('3,4', 'Falskt'), sant('0,075', 'Falskt') ]),
    // 2 [C s. 179]  (dagens 1:6)
    g(R.sant, [ sant('0,3 = 30 %', 'Sant'), sant('1/2 = 2 %', 'Falskt'), sant('0,08 = 80 %', 'Falskt'),
                sant('3/4 = 75 %', 'Sant'), sant('1/10 = 10 %', 'Sant') ]),
    // 3 [G 4098]  (dagens 1:7)
    g(R.b1n7, [
      { typ: 'paraihop', matte: true, meningar: ['1) 1/10', '2) 60 %', '3) 75 %', '4) 1/4', '5) 80 %'],
        alt: ['1', '2', '3', '4', '5'],
        par: [ { fraga: 'A 3/5', ratt: '2' }, { fraga: 'B 10 %', ratt: '1' }, { fraga: 'C 0,25', ratt: '4' },
               { fraga: 'D 8/10', ratt: '5' }, { fraga: 'E 3/4', ratt: '3' } ] } ])
  ]); }
  };
}

/* ═════════════ STANDARDBRÅK (innehållsfilen, # Moment 2) ═════════════ */
function bladen_standardbrak(){
  function s(id, tak, gr, intro){ return sheet('standardbrak', id, tak, gr, intro); }
  return {
  '1A': function(){ return s('1A', 'golv', [
    // 1 [G 4091, A 85]  (dagens 2:1)
    g(R.n10,  [ dp('3/10', 0.3, 30), dp('7/10', 0.7, 70), dp('1/10', 0.1, 10), dp('9/10', 0.9, 90) ]),
    // 2 [G 4092, H 5008]  (dagens 2:2)
    g(R.n100, [ dp('37/100', 0.37, 37), dp('8/100', 0.08, 8), dp('60/100', 0.6, 60), dp('3/100', 0.03, 3) ]),
    // 3 [B 153, H 5177]  (dagens 2:3)
    g(R.n24,  [ dp('1/2', 0.5, 50), dp('1/4', 0.25, 25), dp('3/4', 0.75, 75), dp('2/4', 0.5, 50) ]),
    // 4 [G 4101, H diagnos 5:1 D1]  (dagens 2:4)
    g(R.n5,   [ dp('1/5', 0.2, 20), dp('2/5', 0.4, 40), dp('3/5', 0.6, 60), dp('4/5', 0.8, 80) ]),
    // 5 [H 5049]  (dagens 2:5)
    g(R.n3,   [ kedja('1/3', [ca(dec(0.33)), pro(33)]), kedja('2/3', [ca(dec(0.67)), pro(67)]) ]),
    // 6 [D 23–24, E 5]  (dagens 2:6)
    g(R.bland,[ dp('4/5', 0.8, 80), dp('7/100', 0.07, 7), dp('1/4', 0.25, 25), kedja('2/3', [ca(dec(0.67)), pro(67)]),
                dp('9/10', 0.9, 90), dp('1/2', 0.5, 50) ])
  ], I.b2); },
  '1B': function(){ return s('1B', 'golv', [
    g(R.n10,  [ dp('6/10', 0.6, 60), dp('4/10', 0.4, 40), dp('8/10', 0.8, 80), dp('2/10', 0.2, 20) ]),
    g(R.n100, [ dp('99/100', 0.99, 99), dp('5/100', 0.05, 5), dp('70/100', 0.7, 70), dp('12/100', 0.12, 12) ]),
    g(R.n24,  [ dp('3/4', 0.75, 75), dp('1/2', 0.5, 50), dp('4/4', 1, 100), dp('1/4', 0.25, 25) ]),
    g(R.n5,   [ dp('4/5', 0.8, 80), dp('2/5', 0.4, 40), dp('5/5', 1, 100), dp('3/5', 0.6, 60) ]),
    g(R.n3,   [ kedja('2/3', [ca(dec(0.67)), pro(67)]), kedja('1/3', [ca(dec(0.33)), pro(33)]) ]),
    g(R.bland,[ dp('3/5', 0.6, 60), dp('45/100', 0.45, 45), dp('3/4', 0.75, 75), kedja('1/3', [ca(dec(0.33)), pro(33)]),
                dp('2/10', 0.2, 20), dp('2/4', 0.5, 50) ])
  ], I.b2); },
  '2A': function(){ return s('2A', 'mellan', [
    // 1–3 [G 4105, H 5012]  (nya)
    g({ rubrik: '3/4 av eleverna i klassen äter frukost hemma. Skriv andelen i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('3/4'), dec(0.75), pro(75)]) ]),
    g({ rubrik: '2/5 av medlemmarna i en klubb spelar schack. Skriv andelen i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('2/5'), dec(0.4), pro(40)]) ]),
    g({ rubrik: '7/10 av sträckan till skolan går genom skog. Skriv andelen i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('7/10'), dec(0.7), pro(70)]) ])
  ]); },
  '2B': function(){ return s('2B', 'mellan', [
    g({ rubrik: '1/4 av eleverna i klassen går till skolan. Skriv andelen i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('1/4'), dec(0.25), pro(25)]) ]),
    g({ rubrik: '3/5 av lagets matcher spelades hemma. Skriv andelen i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('3/5'), dec(0.6), pro(60)]) ]),
    g({ rubrik: '9/10 av platserna på bussen är upptagna. Skriv andelen i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('9/10'), dec(0.9), pro(90)]) ])
  ]); },
  '3A': function(){ return s('3A', 'tak', [
    // 1 [G 4095, G 4249]  (dagens 2:7)
    g(R.linj, [ kedja('3/4', [dec(0.75), txt('75 %')]),
                kedja(null, [br('1/5'), txt('0,2'), pro(20)]),
                kedja('3/10', [dec(0.3), pro(30)]),
                kedja(null, [br('1/100'), txt('0,01'), pro(1)]) ]),
    // 2 [G 4095, E 5]  (ny)
    g(RG.valjRatt, [ val('1/5 =', ['A. 15 %', 'B. 20 %', 'C. 0,15'], 'B. 20 %'),
                     val('7/10 =', ['A. 7 %', 'B. 0,07', 'C. 70 %'], 'C. 70 %'),
                     val('1/3 ≈', ['A. 33 %', 'B. 13 %', 'C. 0,13'], 'A. 33 %') ])
  ]); },
  '3B': function(){ return s('3B', 'tak', [
    g(R.linj, [ kedja('1/4', [dec(0.25), txt('25 %')]),
                kedja(null, [br('4/5'), txt('0,8'), pro(80)]),
                kedja('9/100', [dec(0.09), pro(9)]),
                kedja(null, [br('1/2'), txt('0,5'), pro(50)]) ]),
    g(RG.valjRatt, [ val('3/4 =', ['A. 34 %', 'B. 75 %', 'C. 0,34'], 'B. 75 %'),
                     val('2/5 =', ['A. 40 %', 'B. 25 %', 'C. 0,25'], 'A. 40 %'),
                     val('9/100 =', ['A. 90 %', 'B. 0,9', 'C. 9 %'], 'C. 9 %') ])
  ]); }
  };
}

/* ═════════════ ENKLASTE FORM (innehållsfilen, # Moment 3) ═════════════ */
var VAL = { '15/20:': ['A. 3/4', 'B. 5/4', 'C. 1/5'], '8/40:': ['A. 1/4', 'B. 1/5', 'C. 2/5'], '18/30:': ['A. 3/5', 'B. 2/3', 'C. 3/10'],
            '20/25:': ['A. 4/5', 'B. 5/4', 'C. 2/5'], '6/24:': ['A. 1/6', 'B. 1/4', 'C. 1/3'], '24/40:': ['A. 2/5', 'B. 3/4', 'C. 3/5'],
            '28/40:': ['A. 7/10', 'B. 4/5', 'C. 7/8'] };
function valj(fraga, ratt){ return val(fraga, VAL[fraga], ratt); }
function bladen_enklaste(){
  function s(id, tak, gr, intro){ return sheet('enklaste', id, tak, gr, intro); }
  return {
  '1A': function(){ return s('1A', 'golv', [
    // 1 [B 153, F 961a, H 5028]  (dagens 3:1)
    g(R.halv, [ edp('6/8', '3/4', 0.75, 75), edp('5/10', '1/2', 0.5, 50), edp('4/16', '1/4', 0.25, 25), edp('9/12', '3/4', 0.75, 75) ]),
    // 2 [F 962–963, G 4102]  (dagens 3:2)
    g(R.femt, [ edp('6/15', '2/5', 0.4, 40), edp('8/10', '4/5', 0.8, 80), edp('3/15', '1/5', 0.2, 20), edp('12/20', '3/5', 0.6, 60) ]),
    // 3 [D 27, G 4133, H 5044]  (dagens 3:3)
    g(R.stor, [ edp('12/16', '3/4', 0.75, 75), edp('18/24', '3/4', 0.75, 75), edp('14/28', '1/2', 0.5, 50),
                edp('9/36', '1/4', 0.25, 25), edp('21/35', '3/5', 0.6, 60), edp('16/40', '2/5', 0.4, 40) ])
  ], I.b3); },
  '1B': function(){ return s('1B', 'golv', [
    g(R.halv, [ edp('10/40', '1/4', 0.25, 25), edp('7/14', '1/2', 0.5, 50), edp('21/28', '3/4', 0.75, 75), edp('11/22', '1/2', 0.5, 50) ]),
    g(R.femt, [ edp('4/20', '1/5', 0.2, 20), edp('9/15', '3/5', 0.6, 60), edp('16/20', '4/5', 0.8, 80), edp('14/35', '2/5', 0.4, 40) ]),
    g(R.stor, [ edp('27/36', '3/4', 0.75, 75), edp('24/60', '2/5', 0.4, 40), edp('15/30', '1/2', 0.5, 50),
                edp('13/52', '1/4', 0.25, 25), edp('36/45', '4/5', 0.8, 80), edp('45/75', '3/5', 0.6, 60) ])
  ], I.b3); },
  '2A': function(){ return s('2A', 'mellan', [
    // 1–3 [D 27, H 5044]  (nya)
    g({ rubrik: 'I en klubb finns 60 medlemmar. 15 av dem är barn. Hur stor del av medlemmarna är barn? Skriv andelen i enklaste form, i decimalform och i procentform.' }.rubrik, [
      edp('15/60', '1/4', 0.25, 25) ]),
    g({ rubrik: 'Ett lag spelade 40 matcher och vann 32. Hur stor del av matcherna vann laget? Skriv andelen i enklaste form, i decimalform och i procentform.' }.rubrik, [
      edp('32/40', '4/5', 0.8, 80) ]),
    g({ rubrik: 'I en påse finns 44 kulor. 33 av dem är blå. Hur stor del av kulorna är blå? Skriv andelen i enklaste form, i decimalform och i procentform.' }.rubrik, [
      edp('33/44', '3/4', 0.75, 75) ])
  ]); },
  '2B': function(){ return s('2B', 'mellan', [
    g({ rubrik: 'I en klass går 25 elever. 10 av dem har syskon. Hur stor del av eleverna har syskon? Skriv andelen i enklaste form, i decimalform och i procentform.' }.rubrik, [
      edp('10/25', '2/5', 0.4, 40) ]),
    g({ rubrik: 'En bok har 80 sidor. 20 av sidorna har bilder. Hur stor del av sidorna har bilder? Skriv andelen i enklaste form, i decimalform och i procentform.' }.rubrik, [
      edp('20/80', '1/4', 0.25, 25) ]),
    g({ rubrik: 'En kör har 35 medlemmar. 28 av dem är flickor. Hur stor del av kören är flickor? Skriv andelen i enklaste form, i decimalform och i procentform.' }.rubrik, [
      edp('28/35', '4/5', 0.8, 80) ])
  ]); },
  '3A': function(){ return s('3A', 'tak', [
    // 1 [E 14, F 1001]  (dagens 3:4)
    g(R.valj, [ valj('15/20:', 'A. 3/4'), valj('8/40:', 'B. 1/5'), valj('18/30:', 'A. 3/5') ]),
    // 2 [E 14, E 16]  (ny)
    g({ rubrik: 'Moa skrev: 8/12 = 4/6 = 0,46 = 46 %. Vad är fel?' }.rubrik, [
      val(null, [{ alt: 'A. 4/6 är inte i enklaste form, och 4/6 är inte 0,46.' }.alt, { alt: 'B. Inget är fel.' }.alt,
                 { alt: 'C. Hon borde ha förlängt i stället.' }.alt], 'A. 4/6 är inte i enklaste form, och 4/6 är inte 0,46.') ])
  ]); },
  '3B': function(){ return s('3B', 'tak', [
    g(R.valj, [ valj('20/25:', 'A. 4/5'), valj('6/24:', 'B. 1/4'), valj('24/40:', 'C. 3/5') ]),
    g({ rubrik: 'Leo skrev: 27/45 = 3/5 = 0,35 = 35 %. Vad är fel?' }.rubrik, [
      val(null, [{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. 3/5 är inte 0,35. Han har skrivit täljaren och nämnaren efter varandra.' }.alt,
                 { alt: 'C. 27/45 går inte att förenkla.' }.alt], 'B. 3/5 är inte 0,35. Han har skrivit täljaren och nämnaren efter varandra.') ])
  ]); }
  };
}

/* ═════════════ HUNDRADELAR (innehållsfilen, # Moment 4) ═════════════ */
function bladen_hundradelar(){
  function s(id, tak, gr, intro){ return sheet('hundradelar', id, tak, gr, intro); }
  return {
  '1A': function(){ return s('1A', 'golv', [
    // 1–6 (dagens 4:1–4:6)
    g(R.d20,  [ hdp('7/20', '35/100', 0.35, 35), hdp('13/20', '65/100', 0.65, 65), hdp('17/20', '85/100', 0.85, 85), hdp('19/20', '95/100', 0.95, 95) ]),
    g(R.d25,  [ hdp('6/25', '24/100', 0.24, 24), hdp('13/25', '52/100', 0.52, 52), hdp('19/25', '76/100', 0.76, 76), hdp('22/25', '88/100', 0.88, 88) ]),
    g(R.d50,  [ hdp('9/50', '18/100', 0.18, 18), hdp('21/50', '42/100', 0.42, 42), hdp('33/50', '66/100', 0.66, 66), hdp('43/50', '86/100', 0.86, 86) ]),
    g(R.d200, [ hdp('14/200', '7/100', 0.07, 7), hdp('27/300', '9/100', 0.09, 9), hdp('32/400', '8/100', 0.08, 8),
                hdp('55/500', '11/100', 0.11, 11), hdp('18/600', '3/100', 0.03, 3) ]),
    g(R.d700, [ hdp('42/700', '6/100', 0.06, 6), hdp('72/800', '9/100', 0.09, 9), hdp('63/900', '7/100', 0.07, 7),
                hdp('44/1100', '4/100', 0.04, 4), hdp('96/1200', '8/100', 0.08, 8) ]),
    g(R.blandat, [ hdp('11/20', '55/100', 0.55, 55), hdp('36/400', '9/100', 0.09, 9), hdp('17/25', '68/100', 0.68, 68),
                   hdp('77/700', '11/100', 0.11, 11), hdp('41/50', '82/100', 0.82, 82), hdp('54/900', '6/100', 0.06, 6) ])
  ], I.b4); },
  '1B': function(){ return s('1B', 'golv', [
    g(R.d20,  [ hp('3/20', 15), hp('9/20', 45), hp('11/20', 55), hp('17/20', 85) ]),
    g(R.d25,  [ hp('8/25', 32), hp('14/25', 56), hp('21/25', 84), hp('23/25', 92) ]),
    g(R.d50,  [ hp('31/50', 62), hp('23/50', 46), hp('19/50', 38), hp('7/50', 14) ]),
    g(R.d200, [ hp('16/200', 8), hp('21/300', 7), hp('24/400', 6), hp('45/500', 9), hp('66/600', 11) ]),
    g(R.d700, [ hp('56/700', 8), hp('32/800', 4), hp('99/900', 11), hp('33/1100', 3), hp('84/1200', 7) ]),
    g(R.blandat, [ hp('3/25', 12), hp('35/700', 5), hp('13/50', 26), hp('48/800', 6), hp('9/25', 36), hp('108/1200', 9) ])
  ], I.b4); },
  '2A': function(){ return s('2A', 'mellan', [
    // 1 [C Röd 25, G 4131], 2 [C Röd 25, F 960], 3 [C Röd 26, H 5026–5027]  (nya)
    g({ rubrik: 'En simhall hade 25 besökare en morgon. 12 av dem var barn. Hur stor del av besökarna var barn? Skriv andelen i hundradelar, i decimalform och i procentform.' }.rubrik, [
      hp('12/25', 48) ]),
    g({ rubrik: 'Ett prov hade 50 uppgifter. Alva löste 37 rätt. Hur stor del av uppgifterna löste hon rätt? Skriv andelen i hundradelar, i decimalform och i procentform.' }.rubrik, [
      hp('37/50', 74) ]),
    g({ rubrik: 'En skola har 400 elever. 52 av dem går i kör. Hur stor del av eleverna går i kör? Skriv andelen i hundradelar, i decimalform och i procentform.' }.rubrik, [
      hp('52/400', 13) ])
  ]); },
  '2B': function(){ return s('2B', 'mellan', [
    g({ rubrik: 'En klass har 25 elever. 16 av dem äter lunch i skolan. Hur stor del av eleverna äter lunch i skolan? Skriv andelen i hundradelar, i decimalform och i procentform.' }.rubrik, [
      hp('16/25', 64) ]),
    g({ rubrik: 'En spelare kastade 50 straffkast och satte 29. Hur stor del av kasten satte hon? Skriv andelen i hundradelar, i decimalform och i procentform.' }.rubrik, [
      hp('29/50', 58) ]),
    g({ rubrik: 'En butik hade 300 jackor. 36 av dem såldes på rean. Hur stor del av jackorna såldes på rean? Skriv andelen i hundradelar, i decimalform och i procentform.' }.rubrik, [
      hp('36/300', 12) ])
  ]); },
  '3A': function(){ return s('3A', 'tak', [
    // 1 [F 1032, G 4130]  (dagens 4:7)
    g(R.tal,  [ hdp('63/300', '21/100', 0.21, 21), hdp('128/400', '32/100', 0.32, 32), hdp('246/600', '41/100', 0.41, 41),
                hdp('488/800', '61/100', 0.61, 61), hdp('279/900', '31/100', 0.31, 31), hdp('252/1200', '21/100', 0.21, 21) ]),
    // 2 [E 16, H 5041]  (ny)
    g({ rubrik: 'Alva skrev: 11/25 = 11/100 = 0,11 = 11 %. Vad är fel?' }.rubrik, [
      val(null, [{ alt: 'A. Hon har bara bytt nämnaren. Täljaren ska också multipliceras med 4.' }.alt, { alt: 'B. Inget är fel.' }.alt,
                 { alt: 'C. Hon borde ha delat med 25.' }.alt], 'A. Hon har bara bytt nämnaren. Täljaren ska också multipliceras med 4.') ])
  ], RG.hu3); },
  '3B': function(){ return s('3B', 'tak', [
    g(R.tal,  [ hp('69/300', 23), hp('168/400', 42), hp('366/600', 61), hp('357/700', 51), hp('248/800', 31), hp('264/1200', 22) ]),
    g({ rubrik: 'Omar skrev: 56/800 = 56/100 = 0,56 = 56 %. Vad är fel?' }.rubrik, [
      val(null, [{ alt: 'A. Inget är fel.' }.alt, { alt: 'B. Han borde ha förlängt med 8.' }.alt,
                 { alt: 'C. Han har bara bytt nämnaren. Täljaren ska också delas med 8.' }.alt], 'C. Han har bara bytt nämnaren. Täljaren ska också delas med 8.') ])
  ], RG.hu3); }
  };
}

/* ═════════════ FRÅN PROCENT (innehållsfilen, # Moment 5) ═════════════ */
function bladen_franprocent(){
  function s(id, tak, gr, intro){ return sheet('franprocent', id, tak, gr, intro); }
  return {
  '1A': function(){ return s('1A', 'golv', [
    // 1 [B 156, C G32, G 4093]  (dagens 5:1)
    g(R.b5n1, [ pk(30, '3/10'), pk(50, '1/2'), pk(20, '1/5'), pk(75, '3/4') ]),
    // 2 [B 167–168, E 23, F 871–872, G 4103, H 5009–5010]  (dagens 5:2)
    g(R.b5n2, [ pk(35, '7/20'), pk(8, '2/25'), pk(45, '9/20'), pk(4, '1/25') ])
  ]); },
  '1B': function(){ return s('1B', 'golv', [
    g(R.b5n1, [ pk(40, '2/5'), pk(70, '7/10'), pk(80, '4/5'), pk(25, '1/4') ]),
    g(R.b5n2, [ pk(15, '3/20'), pk(12, '3/25'), pk(65, '13/20'), pk(2, '1/50') ])
  ]); },
  '2A': function(){ return s('2A', 'mellan', [
    // 1–3 [B 167–168, H 5009–5010]  (nya)
    g({ rubrik: '16 % av eleverna sjunger i kör. Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik, [ pkRuta(16, '4/25') ]),
    g({ rubrik: '44 % av en tomt är gräsmatta. Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik, [ pkRuta(44, '11/25') ]),
    g({ rubrik: '74 % av lagets matcher slutade med vinst. Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik, [ pkRuta(74, '37/50') ])
  ]); },
  '2B': function(){ return s('2B', 'mellan', [
    g({ rubrik: '64 % av eleverna har husdjur. Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik, [ pkRuta(64, '16/25') ]),
    g({ rubrik: '96 % av äggen i en leverans är hela. Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik, [ pkRuta(96, '24/25') ]),
    g({ rubrik: '78 % av besökarna var vuxna. Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik, [ pkRuta(78, '39/50') ])
  ]); },
  '3A': function(){ return s('3A', 'tak', [
    // 1 [C s. 179, E 16]  (dagens 5:5)
    g(R.sant, [ sant('0,7 = 7/10 = 70 %', 'Sant'), sant('12 % = 0,12', 'Sant'), sant('5 % = 0,5', 'Falskt'),
                sant('60 % = 3/5', 'Sant'), sant('25 % = 1/25', 'Falskt') ]),
    // 2 [C s. 179, E 16]  (ny)
    g(RG.valjRatt, [ val('4 % =', ['A. 0,4', 'B. 0,04', 'C. 4/10'], 'B. 0,04'),
                     val('15 % =', ['A. 3/20', 'B. 1/15', 'C. 1,5'], 'A. 3/20') ])
  ]); },
  '3B': function(){ return s('3B', 'tak', [
    g(R.sant, [ sant('0,9 = 9 %', 'Falskt'), sant('3/4 = 0,75 = 75 %', 'Sant'), sant('2 % = 0,02', 'Sant'),
                sant('40 % = 2/5', 'Sant'), sant('20 % = 1/20', 'Falskt') ]),
    g(RG.valjRatt, [ val('9 % =', ['A. 0,9', 'B. 9/10', 'C. 0,09'], 'C. 0,09'),
                     val('80 % =', ['A. 1/8', 'B. 4/5', 'C. 0,08'], 'B. 4/5') ])
  ]); }
  };
}

/* ═════════════ DET HELA ÄR 100 % (innehållsfilen, # Moment 6) ═════════════ */
function bladen_hundraprocent(){
  function s(id, tak, gr, intro){ return sheet('hundraprocent', id, tak, gr, intro); }
  return {
  '1A': function(){ return s('1A', 'golv', [
    // 1 [A 89, A 92, G 4105, H 5012–5015]  (dagens 5:3)
    g('', [
      rest({ fraga: '40 % av eleverna cyklar till skolan. Hur många procent cyklar inte?' }.fraga, 60),
      rest({ fraga: '65 % av klassen har syskon. Hur många procent har inga syskon?' }.fraga, 35),
      bild(AN.delRuta(10, 10, upp(28)), 72, RG.inteFarg),
      rest({ fraga: '1/4 av godiset i påsen är rött. Hur många procent är inte rött?' }.fraga, 75) ]),
    // 2 [A 89, G 4105]  (ny)
    g('', [
      rest({ fraga: 'Ett glas är fyllt till 70 %. Hur många procent av glaset är tomt?' }.fraga, 30),
      rest({ fraga: '36 % av klassen har glasögon. Hur många procent har inte glasögon?' }.fraga, 64),
      rest({ fraga: '9/10 av biljetterna är sålda. Hur många procent är osålda?' }.fraga, 10),
      rest({ fraga: '3/20 av äpplena är ruttna. Hur många procent är inte ruttna?' }.fraga, 85) ]),
    // 3 [G 4105, H 5012–5015]  (ny)
    g(RG.inteFarg, [
      bild(AN.delStrip(10, upp(3)), 70),
      bild(AN.delCirkel(4, [0]), 75) ])
  ]); },
  '1B': function(){ return s('1B', 'golv', [
    g('', [
      rest({ fraga: '85 % av eleverna äter lunch i skolan. Hur många procent äter inte lunch i skolan?' }.fraga, 15),
      rest({ fraga: '37 % av klassen spelar fotboll. Hur många procent spelar inte fotboll?' }.fraga, 63),
      bild(AN.delRuta(10, 10, upp(46)), 54, RG.inteFarg),
      rest({ fraga: '7/20 av godiset i påsen är grönt. Hur många procent är inte grönt?' }.fraga, 65) ]),
    g('', [
      rest({ fraga: 'En mobil har 45 % batteri kvar. Hur många procent har gått åt?' }.fraga, 55),
      rest({ fraga: '18 % av eleverna går hem på lunchen. Hur många procent går inte hem?' }.fraga, 82),
      rest({ fraga: '1/5 av pizzan är uppäten. Hur många procent är kvar?' }.fraga, 80),
      rest({ fraga: '7/25 av sidorna har bilder. Hur många procent har inte bilder?' }.fraga, 72) ]),
    g(RG.inteFarg, [
      bild(AN.delStrip(5, upp(2)), 60),
      bild(AN.delRuta(10, 10, upp(46)), 54) ])
  ]); },
  '2A': function(){ return s('2A', 'mellan', [
    // 1 [G 4109, H 5074]  (dagens 5:4)
    g('', [
      rest({ fraga: 'En flagga är 30 % blå och 45 % gul. Resten är vit. Hur många procent är vit?' }.fraga, 25),
      rest({ fraga: 'Lisa har läst 3/5 av boken. Hur många procent har hon kvar att läsa?' }.fraga, 40) ]),
    // 2 [G 4109, H 5074]  (ny)
    g({ rubrik: 'I en godispåse är 35 % av godiset rött och 1/4 är gult. Resten är grönt. Hur många procent är grönt?' }.rubrik, [ ensam(40) ]),
    // 3 [A 92, H 5012–5015]  (ny)
    g({ rubrik: 'Elias har sprungit 0,45 av loppet. Hur många procent har han kvar?' }.rubrik, [ ensam(55) ])
  ]); },
  '2B': function(){ return s('2B', 'mellan', [
    g('', [
      rest({ fraga: 'I en påse godis är 15 % röda och 48 % gröna. Resten är gula. Hur många procent är gula?' }.fraga, 37),
      rest({ fraga: 'Ali har cyklat 7/10 av sträckan. Hur många procent har han kvar att cykla?' }.fraga, 30) ]),
    g({ rubrik: 'En flagga är 1/5 röd och 45 % blå. Resten är vit. Hur många procent är vit?' }.rubrik, [ ensam(35) ]),
    g({ rubrik: 'Ida har läst 0,3 av boken. Hur många procent har hon kvar att läsa?' }.rubrik, [ ensam(70) ])
  ]); },
  '3A': function(){ return s('3A', 'tak', [
    // 1 [G 4109, H 5074]  (ny)
    g({ rubrik: 'I en klass röstade 2/5 på förslag A och 0,35 på förslag B. Resten röstade på förslag C. Hur många procent röstade på förslag C?' }.rubrik, [ ensam(25) ]),
    // 2 [H 5012–5015]  (ny)
    g(RG.vilket, [
      val(null, [{ alt: 'A. Om 3/4 av eleverna cyklar, så cyklar 34 % inte.' }.alt, { alt: 'B. Om 0,2 av glassen är såld, så är 80 % kvar.' }.alt,
                 { alt: 'C. Om 45 % av flaggan är blå, så är 65 % inte blå.' }.alt], 'B. Om 0,2 av glassen är såld, så är 80 % kvar.') ])
  ]); },
  '3B': function(){ return s('3B', 'tak', [
    g({ rubrik: 'Av en tårta åts 1/4 på lördagen och 0,3 på söndagen. Hur många procent av tårtan är kvar?' }.rubrik, [ ensam(45) ]),
    g(RG.vilket, [
      val(null, [{ alt: 'A. Om 0,7 av platserna är bokade, så är 3 % lediga.' }.alt, { alt: 'B. Om 15 % av kulorna är röda, så är 85 % inte röda.' }.alt,
                 { alt: 'C. Om 1/5 av saften är kvar, så har 15 % gått åt.' }.alt], 'B. Om 15 % av kulorna är röda, så är 85 % inte röda.') ])
  ]); }
  };
}

/* ═════════════ TESTEN: "<Momentet>, Test 1" (miniräknare av) ═════════════ */
function test(mid, grupper){ return Y.medNod(LOV[mid], { titel: NAMN[mid] + ', ' + TESTNAMN.test, grupper: grupper }); }
var TEST = {
  'treformer1': function(){ return test('treformer', [
    // 1 [Blad 1]  (T1)
    g(R.b1n1, [
      kedja(null, [br('3/5'), dec(0.6), pro(60)], { svg: AN.delStrip(5, upp(3)) }),
      kedja(null, [br('19/100'), dec(0.19), pro(19)], { svg: AN.delRuta(10, 10, upp(19)) }) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: 'I ett lotteri finns 100 lotter. 81 av dem är sålda. Hur stor del av lotterna är sålda? Skriv i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('81/100'), dec(0.81), pro(81)]) ]),
    // 3 [Blad 3]  (T8 a och e)
    g(RG.valjRatt, [ val('0,6 =', ['A. 60 %', 'B. 6 %', 'C. 0,6 %'], 'A. 60 %'),
                     val('0,08 =', ['A. 8 %', 'B. 80 %', 'C. 0,8 %'], 'A. 8 %') ])
  ]); },
  'standardbrak1': function(){ return test('standardbrak', [
    // 1 [Blad 1]  (T2)
    g(RG.t2, [ dp('3/4', 0.75, 75), dp('7/10', 0.7, 70), kedja('2/3', [ca(dec(0.67)), pro(67)]), dp('9/100', 0.09, 9) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: '4/5 av lotterna är sålda. Skriv andelen i bråkform, decimalform och procentform.' }.rubrik, [
      kedja(null, [br('4/5'), dec(0.8), pro(80)]) ]),
    // 3 [Blad 3]  (T8 b och d)
    g(RG.valjRatt, [ val('1/4 =', ['A. 4 %', 'B. 14 %', 'C. 25 %'], 'C. 25 %'),
                     val('3/5 =', ['A. 35 %', 'B. 60 %', 'C. 0,35'], 'B. 60 %') ])
  ]); },
  'formenklast1': function(){ return test('enklaste', [
    // 1 [Blad 1]  (T3)
    g(RG.t3, [ edp('22/55', '2/5', 0.4, 40), edp('16/64', '1/4', 0.25, 25), edp('36/48', '3/4', 0.75, 75) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: 'Ett lag har 40 spelare. 30 av dem tränar varje vecka. Skriv andelen i enklaste form, i decimalform och i procentform.' }.rubrik, [
      edp('30/40', '3/4', 0.75, 75) ]),
    // 3 [Blad 3]  (ny)
    g(RG.valjEnk, [ valj('28/40:', 'A. 7/10') ])
  ]); },
  'hundradelar1': function(){ return test('hundradelar', [
    // 1 [Blad 1, förlänga]  (T4)
    g(RG.t4, [ hp('7/25', 28), hp('11/50', 22), hp('17/50', 34) ]),
    // 2 [Blad 1, förkorta]  (T5)
    g(RG.t4, [ hp('48/600', 8), hp('99/1100', 9), hp('189/900', 21) ]),
    // 3 [Blad 2]  (ny)
    g({ rubrik: 'En klass har 25 elever. 18 av dem har en egen mobil. Skriv andelen i hundradelar, i decimalform och i procentform.' }.rubrik, [
      hp('18/25', 72) ]),
    // 4 [Blad 3]  (ny)
    g(RG.valjRatt, [ val('47/50 =', ['A. 47 %', 'B. 94 %', 'C. 0,47'], 'B. 94 %') ])
  ]); },
  'franprocent1': function(){ return test('franprocent', [
    // 1 [Blad 1]  (T6)
    g(RG.t6, [ pk(65, '13/20'), pk(32, '8/25'), pk(70, '7/10') ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: '94 % av platserna på tåget är bokade. Skriv procenten i hundradelar, i enklaste form och i decimalform.' }.rubrik, [
      pkRuta(94, '47/50') ]),
    // 3 [Blad 3]  (T8 c)
    g(RG.valjRatt, [ val('5 % =', ['A. 0,5', 'B. 5,0', 'C. 0,05'], 'C. 0,05') ])
  ]); },
  'hundraprocent1': function(){ return test('hundraprocent', [
    // 1 [Blad 1]  (T7)
    g(R.hela, [
      rest({ fraga: '58 % av eleverna går till skolan. Hur många procent går inte till skolan?' }.fraga, 42),
      rest({ fraga: '2/5 av klassen spelar ett instrument. Hur många procent spelar inte ett instrument?' }.fraga, 60) ]),
    // 2 [Blad 2]  (ny)
    g({ rubrik: 'En fruktsallad är 30 % äpple och 1/5 banan. Resten är melon. Hur många procent är melon?' }.rubrik, [ ensam(50) ]),
    // 3 [Blad 3]  (ny)
    g({ rubrik: 'Leo läste 0,15 av en bok på måndagen och 2/5 på tisdagen. Hur många procent av boken har han kvar att läsa?' }.rubrik, [ ensam(45) ])
  ]); }
};

var TESTER = MID.map(function(mid){
  return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] };
});

/* ── MOMENTET: Blad 1–3 i A och B, spärren per moment. Varje grupp loggar på momentets löv. ── */
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){
    var bl = B[nyckel]();
    bl.grupper.forEach(function(gr, i){
      if(gr.logg !== LOV[mid]) throw new Error('blad-k4-grunder-moment: ' + NAMN[mid] + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har fel löv');
    });
  });
  return {
    MOMENT: { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'karna', nod: LOV[mid],
              nivaPrefix: 'k4d1', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
              blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) },
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    metodLov: METOD_LOV[mid].slice()
  };
}

/* ── SPÄRRENS GAMLA NYCKLAR → de nya momentens Blad 3, generöst, bara tillägg. k4d1/byta (fem blad): en gammal nyckel
   n (Blad n öppet, bladet före klart) öppnar Blad 3 i varje moment vars innehåll började i de gamla bladen före n:
   blad 1 (Tre former), blad 2 (Standardbråk), blad 3 (Enklaste form), blad 4 (Hundradelar). Från procent och Det hela
   är 100 % började i blad 5, det sista bladet; att det är klart sparas inte (NivaRad skriver ingen nyckel efter det
   sista bladet), så n = 5 (blad 5 öppet) räcker, som Jämföra och hitta felet i Delen och Det hela (generöst). ── */
var OVERSATT = [ { fran: 2, moment: 'treformer' }, { fran: 3, moment: 'standardbrak' }, { fran: 4, moment: 'enklaste' },
                 { fran: 5, moment: 'hundradelar' }, { fran: 5, moment: 'franprocent' }, { fran: 5, moment: 'hundraprocent' } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    var hogst = 0;
    for(var n = 2; n <= 5; n++) if(ls.getItem('k4d1_naddNiva' + n + '_byta') === '1') hogst = n;
    OVERSATT.forEach(function(o){
      if(hogst < o.fran) return;
      var ny = 'k4d1_naddNiva3_' + ID[o.moment];
      if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
    });
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: uppgift.html?blad=<n><v> (momentet "byta") → momentet och bladet där de flesta av det gamla
   bladets uppgifter står nu (innehållsfilen, "Flyttat"): blad 1 (4 av 7 i Tre former Blad 1, 3 i Blad 3) → Tre former
   Blad 1; blad 2 (6 av 7) → Standardbråk Blad 1; blad 3 (3 av 4) → Enklaste form Blad 1; blad 4 (6 av 7) →
   Hundradelar Blad 1; blad 5 (3 av 5 i Från procent: 2 i Blad 1, 1 i Blad 3; 2 i Det hela är 100 %) → Från procent
   Blad 1. ── */
var GAMLA = { 1: { moment: ID.treformer, blad: 1 }, 2: { moment: ID.standardbrak, blad: 1 }, 3: { moment: ID.enklaste, blad: 1 },
              4: { moment: ID.hundradelar, blad: 1 }, 5: { moment: ID.franprocent, blad: 1 } };
function gammalAdress(blad){
  var m = /^(\d)([AB])?$/i.exec(String(blad || '')) || [];
  var g0 = GAMLA[m[1]] || GAMLA[1];
  return { moment: g0.moment, blad: g0.blad + (m[2] || 'A').toUpperCase() };
}

W.BLAD_K4_GR_TREFORMER     = moment('treformer', bladen_treformer());
W.BLAD_K4_GR_STANDARDBRAK  = moment('standardbrak', bladen_standardbrak());
W.BLAD_K4_GR_ENKLASTE      = moment('enklaste', bladen_enklaste());
W.BLAD_K4_GR_HUNDRADELAR   = moment('hundradelar', bladen_hundradelar());
W.BLAD_K4_GR_FRANPROCENT   = moment('franprocent', bladen_franprocent());
W.BLAD_K4_GR_HUNDRAPROCENT = moment('hundraprocent', bladen_hundraprocent());
W.BLAD_K4_GR = {
  ID: ID, LOV: LOV, NAMN: NAMN, METOD_LOV: METOD_LOV,
  momenten: function(){ return [W.BLAD_K4_GR_TREFORMER, W.BLAD_K4_GR_STANDARDBRAK, W.BLAD_K4_GR_ENKLASTE,
                                W.BLAD_K4_GR_HUNDRADELAR, W.BLAD_K4_GR_FRANPROCENT, W.BLAD_K4_GR_HUNDRAPROCENT]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
