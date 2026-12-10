/* blad-k1-d1-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 1 Positionssystem och talförståelse (åk 7): fyra moment med
   Blad 1–4 i variant A och B (Joachim 2026-12-07, "k1 d1: byt till de nya bladen").
   KÄLLA: doc/innehall/k1-d1-positionssystem.md (taluppfattningschatten 2026-12-07, kontrollerad av ramverkschatten;
   v3 enligt nattens order punkt 2, Joachim 2026-12-07).
   Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] står bara i källan. Lövtaggarna ‹…› i källan gäller:
   grupp.logg när hela uppgiften har ett löv, rad.logg när deluppgifterna har var sitt (de blandade uppgifterna).
   ÄNDRINGARNA i källans avsnitt 4 (v3, Joachim 2026-12-07): 1, 3, 5–8 enligt filen (två rutor i likheten
   "45 = ▢ · ▢ · 5", talföljder utan kommatecken, 27 → 39, inga intron, utvecklad form med mellanrum). Punkt 4 är
   struken: tallinjen på Storlek och ordning Blad 2 har streck vid varje 0,0025, och pilarna pekar mellan strecken
   (avsiktligt, KONVENTIONER vid tallinjen); B 0,02–0,035 med 0,021, 0,027, 0,033. Punkt 2: rubriken "Primtalsfaktorisera. Gör faktorträdet." med repetitionsprovets faktorträd
   (js/repprov/faktortrad.js), rättat vid Kontrollera med komponentens regel (bladkärnans rad 'faktortrad').
   "Faktorisera talet i två faktorer": alla par godtas utom 1 · n (bladkärnans rad 'faktor' med par).
   ENLIGT KONVENTIONER: bladen har ingen titel (bladets rubrik är momentets namn, momentsidan visar "Blad 1" …), inga
   intron, metodrubrikerna bara i den sorterade starten (Blad 1 och 2; den blandade uppgiften sist har ingen rubrik),
   lästalen (Blad 3) och Blad 4 utan typrubriker. Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och 4 vid 80 %
   rätta svar på bladet före (nyckeln k1d1_naddNiva<n>_<moment>).
   SVARSFORMATEN är bladkärnans: ruta (tal, ord, uttryck), lucka i meningen, valruta (flerval, markera alla, sant/falskt,
   ja/nej), teckenrutan, ordna, talföljd, tallinje, intervall, faktorparet och faktorträdet. Ingen fritext.
   B6 STÄNGT för d1: de gamla enkeltypiga bladen (blad-k1-d1.js) visas inte längre; filen står kvar för verktygen som
   läser den. Metodträningen: blad-k1-d1-metod.js. Ingen nätväg. */
(function(){
'use strict';
// ELEVTEXT som fält (elevtext-låset ser fältnamnen): momentens namn.
var NAMN = {
  tio:     { titel: 'Tiosystemet' }.titel,
  storlek: { titel: 'Storlek och ordning' }.titel,
  posrak:  { titel: 'Räkna i positionssystemet' }.titel,
  egen:    { titel: 'Tals egenskaper' }.titel
};

/* ── BYGGSTENAR (bladkärnans radtyper) ── */
// Platsvärdets ord: tiotal/tiotalet, tiondel/tiondelar/tiondelen.
function ordForm(w){ return /tal$/.test(w) ? [w, w + 'et'] : [w, w + 'ar', w + 'en']; }
function ord(fraga, svar){ return { typ: 'ordtext', fraga: fraga, svar: svar, accept: ordForm(svar) }; }
function ordEnsam(svar){ return { typ: 'ordtext', fraga: '', ensam: true, svar: svar, accept: ordForm(svar) }; }
function lang(v){ return String(v).replace(/^-/, '').length >= 7; }   // långt svar → den breda rutan (facit är golvet, rutan växer)
function enk(text, svar){ var r = { typ: 'enkel', vansterText: text, svar: svar }; if(lang(svar)) r.bred = true; return r; }
function txt(fraga, svar, enhet){ var r = { typ: 'text', fraga: fraga, svar: svar }; if(enhet) r.enhet = enhet; return r; }
function svar(v, enhet){ var r = { typ: 'text', fraga: '', ensam: true, svar: v }; if(enhet){ r.enhet = enhet; if(lang(v)) r.bred = true; } return r; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(s) }; }
function utv(fraga, s){ return { typ: 'uttryck', likhet: true, fraga: fraga, svar: s, accept: [s.replace(/\s/g, '')] }; }
function hopp(start, nasta){ return { typ: 'talfoljd', tabb: true, termer: [start, null, null, null], facit: [null].concat(nasta) }; }
function foljd(givna, nasta){ return { typ: 'talfoljd', tabb: true, termer: givna.concat([null, null]), facit: givna.map(function(){ return null; }).concat(nasta) }; }
function ordna(tal){ return { typ: 'ordna', tal: tal }; }
function tecken(text, ratt){ return { typ: 'tecken', text: text, alt: ['<', '>', '='], ratt: ratt }; }
function val(fraga, alt, ratt){ var r = { typ: 'valruta', alt: alt, ratt: [].concat(ratt) }; if(fraga) r.fraga = fraga; return r; }
function sf(fraga, ratt){ return val(fraga, ['Sant', 'Falskt'], ratt); }
function jn(fraga, ratt){ return val(fraga, ['Ja', 'Nej'], ratt); }
function abc(fraga, alt, bokstav){ return val(fraga, alt, alt.filter(function(a){ return a.charAt(0) === bokstav; })); }
function alla(fraga, alt, ratt){ var r = val(fraga, alt.map(String), ratt.map(String)); r.flera = true; return r; }
function intv(text, min, max){ return { typ: 'intervall', vansterText: text, min: min, max: max }; }
function intv1(text, min, max, enhet){ var r = { typ: 'intervall', enkelt: true, vansterText: text, min: min, max: max }; if(enhet) r.enhet = enhet; return r; }
function fpar(tal, visa){ return { typ: 'faktor', par: true, tal: tal, visa: visa }; }
function ftrad(tal, visa){ return { typ: 'faktortrad', tal: tal, visa: visa }; }
function tre(fraga, s){ return { typ: 'uttryck', fraga: fraga, svar: s, accept: MULT60 }; }
var MULT60 = []; for(var k = 1; k <= 100; k++) MULT60.push(String(60 * k));   // delbart med 2, 3, 4 och 5 = delbart med 60
function rund(v){ return Math.round(v * 1e6) / 1e6; }
/* Tallinjen: streck vid varje steg från min till max; de märkta strecken är långa och har talet under sig. */
function linje(min, max, steg, marken, pilar){
  var n = Math.round((max - min) / steg), streck = [];
  for(var i = 0; i <= n; i++){
    var v = rund(min + i * steg), s = { v: v };
    if(marken.some(function(m){ return Math.abs(m - v) < 1e-9; })){ s.lang = true; s.etikett = v; }
    streck.push(s);
  }
  // ett märkt tal som inte är ett steg (0,5 på en linje med steg 0,2) får ett eget långt streck
  marken.forEach(function(m){ if(!streck.some(function(s){ return Math.abs(s.v - m) < 1e-9; })) streck.push({ v: m, lang: true, etikett: m }); });
  streck.sort(function(a, b){ return a.v - b.v; });
  return { typ: 'tallinje', min: min, max: max, streck: streck,
           pilar: pilar.map(function(v, i){ return { namn: 'ABC'.charAt(i), v: v }; }) };
}
function g(rubrik, nod, rader){ var gr = { rubrik: rubrik, rader: rader }; if(nod) gr.logg = nod; return gr; }
function L(nod, rad){ rad.logg = nod; return rad; }

var PB = 'position:begrepp', PE = 'position:enhet', PR = 'position:rakna', PRES = 'position:resonera',
    SB = 'siffror:begrepp', SN = 'siffror:namn', UM = 'utvecklad:metod', UR = 'utvecklad:rakna', RR = 'rakneträning:rakna',
    PTB = 'primtal:begrepp', PTR = 'primtal:rakna', PTM = 'primtal:metod', PTK = 'primtal:kommunikation',
    PTRES = 'primtal:resonera', PTP = 'primtal:problem', PTBL = 'primtal:baklanges',
    DB = 'delbarhet:begrepp', DR = 'delbarhet:rakna', DK = 'delbarhet:konstruera';

/* ═════════════ MOMENT 1 TIOSYSTEMET ═════════════ */
var TIO = {
  '1A': [
    g({ rubrik: 'Vilket platsvärde har sjuan i talet?' }.rubrik, PB, [ ord('74', 'tiotal'), ord('67', 'ental'), ord('17 523', 'tusental'), ord('73 508', 'tiotusental') ]),
    g({ rubrik: 'Skriv det tal som består av' }.rubrik, PB, [
      { typ: 'enkel', vansterText: '7 hundratal, 6 tiotal och 3 ental', svar: 763 },
      { typ: 'enkel', vansterText: '5 tusental, 4 tiotal och 2 ental', svar: 5042 },
      { typ: 'enkel', vansterText: '4 tiotusental, 5 hundratal och 2 ental', svar: 40502 } ]),
    g({ rubrik: 'Skriv följande tal med siffror' }.rubrik, SN, [
      { typ: 'enkel', vansterText: 'fyrahundra tjugofem', svar: 425 }, { typ: 'enkel', vansterText: 'sexhundrafem', svar: 605 },
      { typ: 'enkel', vansterText: 'femtusen sjuhundra nittio', svar: 5790 }, { typ: 'enkel', vansterText: 'fjortontusen fem', svar: 14005 } ]),
    g({ rubrik: 'Skriv i utvecklad form' }.rubrik, UM, [ utv('567', '5 · 100 + 6 · 10 + 7 · 1'), utv('43', '4 · 10 + 3 · 1'), utv('5608', '5 · 1000 + 6 · 100 + 8 · 1') ]),
    g({ rubrik: 'Vilket tal är skrivet i utvecklad form?' }.rubrik, UR, [
      { typ: 'enkel', vansterText: '3 · 100 + 2 · 10 + 8 · 1 =', svar: 328 }, { typ: 'enkel', vansterText: '6 · 1000 + 4 · 10 + 9 · 1 =', svar: 6049 },
      { typ: 'enkel', vansterText: '2 · 1000 + 5 · 100 + 3 · 1 =', svar: 2503 } ]),
    g({ rubrik: 'Använd siffrorna 4, 5, 6 och 7 och skriv' }.rubrik, SB, [
      { typ: 'enkel', vansterText: 'det största talet du kan', svar: 7654 }, { typ: 'enkel', vansterText: 'det minsta talet du kan', svar: 4567 },
      { typ: 'enkel', vansterText: 'det tal som ligger närmast 6 000', svar: 5764 }, { typ: 'enkel', vansterText: 'det största udda talet du kan', svar: 7645 } ]),
    g('', null, [
      L(PB, ord({ fraga: 'Vilket platsvärde har nian i 2 950?' }.fraga, 'hundratal')),
      L(PB, txt({ fraga: 'Skriv det tal som består av 6 tusental och 8 ental.' }.fraga, 6008)),
      L(SN, txt({ fraga: 'Skriv med siffror: niotusen trettio' }.fraga, 9030)),
      L(UM, { typ: 'uttryck', fraga: 'Skriv 3090 i utvecklad form: 3090 =', efter: '', svar: '3 · 1000 + 9 · 10', accept: ['3·1000+9·10'] }) ])
  ],
  '1B': [
    g({ rubrik: 'Vilket platsvärde har femman i talet?' }.rubrik, PB, [ ord('52', 'tiotal'), ord('85', 'ental'), ord('45 217', 'tusental'), ord('56 304', 'tiotusental') ]),
    g({ rubrik: 'Skriv det tal som består av' }.rubrik, PB, [
      { typ: 'enkel', vansterText: '8 hundratal, 3 tiotal och 9 ental', svar: 839 },
      { typ: 'enkel', vansterText: '6 tusental, 7 tiotal och 1 ental', svar: 6071 },
      { typ: 'enkel', vansterText: '3 tiotusental, 8 hundratal och 4 ental', svar: 30804 } ]),
    g({ rubrik: 'Skriv följande tal med siffror' }.rubrik, SN, [
      { typ: 'enkel', vansterText: 'trehundra sextio', svar: 360 }, { typ: 'enkel', vansterText: 'åttahundrasju', svar: 807 },
      { typ: 'enkel', vansterText: 'sextusen fyrahundra tjugo', svar: 6420 }, { typ: 'enkel', vansterText: 'tjugotusen nio', svar: 20009 } ]),
    g({ rubrik: 'Skriv i utvecklad form' }.rubrik, UM, [ utv('384', '3 · 100 + 8 · 10 + 4 · 1'), utv('72', '7 · 10 + 2 · 1'), utv('4309', '4 · 1000 + 3 · 100 + 9 · 1') ]),
    g({ rubrik: 'Vilket tal är skrivet i utvecklad form?' }.rubrik, UR, [
      { typ: 'enkel', vansterText: '4 · 100 + 7 · 10 + 1 · 1 =', svar: 471 }, { typ: 'enkel', vansterText: '8 · 1000 + 3 · 100 + 5 · 1 =', svar: 8305 },
      { typ: 'enkel', vansterText: '9 · 1000 + 6 · 10 + 2 · 1 =', svar: 9062 } ]),
    g({ rubrik: 'Använd siffrorna 2, 4, 6 och 7 och skriv' }.rubrik, SB, [
      { typ: 'enkel', vansterText: 'det största talet du kan', svar: 7642 }, { typ: 'enkel', vansterText: 'det minsta talet du kan', svar: 2467 },
      { typ: 'enkel', vansterText: 'det tal som ligger närmast 5 000', svar: 4762 }, { typ: 'enkel', vansterText: 'det största udda talet du kan', svar: 6427 } ]),
    g('', null, [
      L(PB, ord({ fraga: 'Vilket platsvärde har åttan i 4 812?' }.fraga, 'hundratal')),
      L(PB, txt({ fraga: 'Skriv det tal som består av 3 tusental och 5 ental.' }.fraga, 3005)),
      L(SN, txt({ fraga: 'Skriv med siffror: sjutusen sextio' }.fraga, 7060)),
      L(UM, { typ: 'uttryck', fraga: 'Skriv 5080 i utvecklad form: 5080 =', efter: '', svar: '5 · 1000 + 8 · 10', accept: ['5·1000+8·10'] }) ])
  ],
  '2A': [
    g({ rubrik: 'Vilket platsvärde har trean?' }.rubrik, PB, [ ord('703', 'ental'), ord('12,03', 'hundradel'), ord('14,36', 'tiondel'), ord('348,12', 'hundratal'), ord('1,003', 'tusendel') ]),
    g({ rubrik: 'Skriv det tal som består av' }.rubrik, PB, [
      { typ: 'enkel', vansterText: '3 ental och 2 tiondelar', svar: 3.2 },
      { typ: 'enkel', vansterText: '7 tiotal, 5 tiondelar och 8 hundradelar', svar: 70.58 },
      { typ: 'enkel', vansterText: '2 tiondelar och 4 hundradelar', svar: 0.24 },
      { typ: 'enkel', vansterText: '6 ental, 9 tiondelar och 7 tusendelar', svar: 6.907 } ]),
    g({ rubrik: 'Vilket platsvärde har trean i talet?' }.rubrik, PB, [ ord('35,2', 'tiotal'), ord('5,34', 'tiondel'), ord('6,036', 'hundradel'), ord('7,0837', 'tusendel') ]),
    g({ rubrik: 'Skriv som tal' }.rubrik, PE, [
      { typ: 'enkel', vansterText: '17 tiotal', svar: 170 }, { typ: 'enkel', vansterText: '19 hundradelar', svar: 0.19 },
      { typ: 'enkel', vansterText: '23 tiondelar', svar: 2.3 } ]),
    g({ rubrik: 'Vilket tal ska stå i rutan?' }.rubrik, PE, [
      luc('160 = __ tiotal', 16), luc('3 ental = __ tiondelar', 30), luc('4 tiondelar = __ tusendelar', 400),
      luc('1,9 = __ hundradelar', 190), luc('14,4 = __ tiondelar', 144) ]),
    g({ rubrik: 'Skriv i utvecklad form' }.rubrik, UM, [
      utv('63,9', '6 · 10 + 3 · 1 + 9 · 0,1'), utv('7,63', '7 · 1 + 6 · 0,1 + 3 · 0,01'), utv('70,809', '7 · 10 + 8 · 0,1 + 9 · 0,001') ]),
    g({ rubrik: 'Vilket tal är skrivet i utvecklad form?' }.rubrik, UR, [
      { typ: 'enkel', vansterText: '2 · 10 + 5 · 1 + 3 · 0,01 =', svar: 25.03 }, { typ: 'enkel', vansterText: '4 · 1 + 6 · 0,1 + 2 · 0,001 =', svar: 4.602 } ]),
    g('', null, [
      L(SN, txt({ fraga: 'Skriv med siffror: fyra hela och sju hundradelar' }.fraga, 4.07)),
      L(PB, alla({ fraga: 'Markera alla tal där sjuan betyder sju tiondelar.' }.fraga, ['0,7', '7,0', '3,75', '0,07', '12,7', '70'], ['0,7', '3,75', '12,7'])),
      L(PE, luc('1,4 = __ tiondelar', 14)) ])
  ],
  '2B': [
    g({ rubrik: 'Vilket platsvärde har sexan?' }.rubrik, PB, [ ord('608', 'hundratal'), ord('23,06', 'hundradel'), ord('17,68', 'tiondel'), ord('651,29', 'hundratal'), ord('2,006', 'tusendel') ]),
    g({ rubrik: 'Skriv det tal som består av' }.rubrik, PB, [
      { typ: 'enkel', vansterText: '5 ental och 4 tiondelar', svar: 5.4 },
      { typ: 'enkel', vansterText: '8 tiotal, 3 tiondelar och 6 hundradelar', svar: 80.36 },
      { typ: 'enkel', vansterText: '3 tiondelar och 7 hundradelar', svar: 0.37 },
      { typ: 'enkel', vansterText: '4 ental, 2 tiondelar och 5 tusendelar', svar: 4.205 } ]),
    g({ rubrik: 'Vilket platsvärde har sexan i talet?' }.rubrik, PB, [ ord('6,42', 'ental'), ord('902,6', 'tiondel'), ord('8,062', 'hundradel'), ord('3,0625', 'hundradel') ]),
    g({ rubrik: 'Skriv som tal' }.rubrik, PE, [
      { typ: 'enkel', vansterText: '14 tiotal', svar: 140 }, { typ: 'enkel', vansterText: '27 hundradelar', svar: 0.27 },
      { typ: 'enkel', vansterText: '31 tiondelar', svar: 3.1 } ]),
    g({ rubrik: 'Vilket tal ska stå i rutan?' }.rubrik, PE, [
      luc('240 = __ tiotal', 24), luc('5 ental = __ tiondelar', 50), luc('7 tiondelar = __ tusendelar', 700),
      luc('2,3 = __ hundradelar', 230), luc('18,6 = __ tiondelar', 186) ]),
    g({ rubrik: 'Skriv i utvecklad form' }.rubrik, UM, [
      utv('48,2', '4 · 10 + 8 · 1 + 2 · 0,1'), utv('9,54', '9 · 1 + 5 · 0,1 + 4 · 0,01'), utv('50,607', '5 · 10 + 6 · 0,1 + 7 · 0,001') ]),
    g({ rubrik: 'Vilket tal är skrivet i utvecklad form?' }.rubrik, UR, [
      { typ: 'enkel', vansterText: '3 · 10 + 8 · 1 + 7 · 0,01 =', svar: 38.07 }, { typ: 'enkel', vansterText: '5 · 1 + 9 · 0,1 + 4 · 0,001 =', svar: 5.904 } ]),
    g('', null, [
      L(SN, txt({ fraga: 'Skriv med siffror: tre hela och nio hundradelar' }.fraga, 3.09)),
      L(PB, alla({ fraga: 'Markera alla tal där fyran betyder fyra tiondelar.' }.fraga, ['0,4', '4,0', '2,45', '0,04', '18,4', '40'], ['0,4', '2,45', '18,4'])),
      L(PE, luc('2,6 = __ tiondelar', 26)) ])
  ],
  '3A': [
    g({ rubrik: 'Avståndet till månen är ungefär trehundraåttiofyratusen kilometer. Skriv avståndet med siffror.' }.rubrik, SN, [ svar(384000, 'km') ]),
    g({ rubrik: 'Ella har tre tusenlappar, fem hundralappar och åtta enkronor. Hur många kronor har hon?' }.rubrik, PB, [ svar(3508, 'kr') ]),
    g({ rubrik: 'Sverige har ungefär tio och en halv miljon invånare. Skriv antalet med siffror.' }.rubrik, SN, [ svar(10500000, 'invånare') ]),
    g({ rubrik: 'Elin sprang 60 meter på 9,46 sekunder. Vilket platsvärde har sexan?' }.rubrik, PB, [ ordEnsam('hundradel') ]),
    g({ rubrik: 'Jonas har 23 tiokronor i en burk. Hur många kronor är det?' }.rubrik, PE, [ svar(230, 'kr') ]),
    g({ rubrik: 'Koden till ett lås är det största jämna talet som går att bilda av siffrorna 3, 8, 1 och 6. Vilken är koden?' }.rubrik, SB, [ svar(8316) ]),
    g({ rubrik: 'En bit tyg är 2 meter, 3 decimeter och 5 centimeter lång. Skriv längden i meter.' }.rubrik, PB, [ svar(2.35, 'm') ])
  ],
  '3B': [
    g({ rubrik: 'Avståndet till solen är ungefär hundrafemtio miljoner kilometer. Skriv avståndet med siffror.' }.rubrik, SN, [ svar(150000000, 'km') ]),
    g({ rubrik: 'Omar har fyra tusenlappar, två hundralappar och sex enkronor. Hur många kronor har han?' }.rubrik, PB, [ svar(4206, 'kr') ]),
    g({ rubrik: 'Norge har ungefär fem och en halv miljon invånare. Skriv antalet med siffror.' }.rubrik, SN, [ svar(5500000, 'invånare') ]),
    g({ rubrik: 'Sara sprang 100 meter på 13,82 sekunder. Vilket platsvärde har åttan?' }.rubrik, PB, [ ordEnsam('tiondel') ]),
    g({ rubrik: 'Lova har 37 tiokronor i en burk. Hur många kronor är det?' }.rubrik, PE, [ svar(370, 'kr') ]),
    g({ rubrik: 'Koden till ett lås är det största jämna talet som går att bilda av siffrorna 5, 2, 9 och 4. Vilken är koden?' }.rubrik, SB, [ svar(9542) ]),
    g({ rubrik: 'En bräda är 1 meter, 7 decimeter och 4 centimeter lång. Skriv längden i meter.' }.rubrik, PB, [ svar(1.74, 'm') ])
  ],
  '4A': [
    g({ rubrik: 'Stämmer det? Markera Sant eller Falskt.' }.rubrik, null, [
      L(PB, sf({ fraga: 'I talet 6 802 har åttan platsvärdet tiotal.' }.fraga, 'Falskt')),
      L(PE, sf({ fraga: '0,5 är lika mycket som 5 tiondelar.' }.fraga, 'Sant')),
      L(PE, sf({ fraga: '3 tusental är lika mycket som 30 hundratal.' }.fraga, 'Sant')),
      L(UR, sf({ fraga: '2 · 100 + 4 · 1 = 24' }.fraga, 'Falskt')) ]),
    g({ rubrik: 'Vilket tal saknas?' }.rubrik, UR, [ luc('2586 = 2000 + 500 + __ + 6', 80), luc('21,34 = 20 + __ + 0,3 + __', [1, 0.04]), luc('4 · 1000 + __ · 10 + 2 · 1 = 4052', 5) ]),
    g({ rubrik: 'Skriv talet med siffror' }.rubrik, SN, [ enk({ vansterText: 'en halv miljon' }.vansterText, 500000), enk({ vansterText: 'två miljoner fyrahundratusen' }.vansterText, 2400000), enk({ vansterText: '0,2 miljoner' }.vansterText, 200000) ]),
    g({ rubrik: 'Tre elever skrev 3 tusental, 4 tiotal och 6 tiondelar med siffror. Vem har rätt?' }.rubrik, PB, [
      abc(null, ['A) Bea: 3 040,6', 'B) Ali: 3 046', 'C) Cem: 3 004,6'], 'A') ]),
    g({ rubrik: 'Byt plats på hundratalssiffran och tiotalssiffran i 4725.' }.rubrik, PB, [
      txt({ fraga: 'Vilket tal blir det?' }.fraga, 4275), txt({ fraga: 'Hur mycket mindre blev talet?' }.fraga, 450) ]),
    g({ rubrik: 'Talet har fyra siffror. Tusentalssiffran är 3. Hundratalssiffran är dubbelt så stor som tusentalssiffran. Tiotalssiffran är 0. Entalssiffran är 1 mindre än tusentalssiffran. Vilket är talet?' }.rubrik, SB, [ svar(3602) ]),
    g({ rubrik: 'Vilket tal är 2 tiotal och 15 ental?' }.rubrik, PE, [ abc(null, ['A) 215', 'B) 20,15', 'C) 2,15', 'D) 35'], 'D') ])
  ],
  '4B': [
    g({ rubrik: 'Stämmer det? Markera Sant eller Falskt.' }.rubrik, null, [
      L(PB, sf({ fraga: 'I talet 4 593 har femman platsvärdet hundratal.' }.fraga, 'Sant')),
      L(PE, sf({ fraga: '0,8 är lika mycket som 8 hundradelar.' }.fraga, 'Falskt')),
      L(PE, sf({ fraga: '6 tusental är lika mycket som 600 tiotal.' }.fraga, 'Sant')),
      L(UR, sf({ fraga: '7 · 1000 + 3 · 10 = 7300' }.fraga, 'Falskt')) ]),
    g({ rubrik: 'Vilket tal saknas?' }.rubrik, UR, [ luc('3742 = 3000 + __ + 40 + 2', 700), luc('52,67 = 50 + __ + 0,6 + __', [2, 0.07]), luc('6 · 1000 + __ · 100 + 9 · 1 = 6309', 3) ]),
    g({ rubrik: 'Skriv talet med siffror' }.rubrik, SN, [ enk({ vansterText: 'en kvarts miljon' }.vansterText, 250000), enk({ vansterText: 'tre miljoner sjuhundratusen' }.vansterText, 3700000), enk({ vansterText: '0,6 miljoner' }.vansterText, 600000) ]),
    g({ rubrik: 'Tre elever skrev 5 tusental, 2 hundratal och 8 hundradelar med siffror. Vem har rätt?' }.rubrik, PB, [
      abc(null, ['A) Dani: 5 200,8', 'B) Eva: 5 208', 'C) Filip: 5 200,08'], 'C') ]),
    g({ rubrik: 'Byt plats på hundratalssiffran och tiotalssiffran i 5193.' }.rubrik, PB, [
      txt({ fraga: 'Vilket tal blir det?' }.fraga, 5913), txt({ fraga: 'Hur mycket större blev talet?' }.fraga, 720) ]),
    g({ rubrik: 'Talet har fyra siffror. Tusentalssiffran är 2. Hundratalssiffran är tre gånger så stor som tusentalssiffran. Tiotalssiffran är 1 större än tusentalssiffran. Entalssiffran är 0. Vilket är talet?' }.rubrik, SB, [ svar(2630) ]),
    g({ rubrik: 'Vilket tal är 4 hundratal och 12 tiotal?' }.rubrik, PE, [ abc(null, ['A) 412', 'B) 520', 'C) 4120', 'D) 41,2'], 'B') ])
  ]
};

/* ═════════════ MOMENT 2 STORLEK OCH ORDNING ═════════════ */
var R_HOPP10F = { rubrik: 'Gör tre 10-hopp framåt för varje tal' }.rubrik, R_HOPP10B = { rubrik: 'Gör tre 10-hopp bakåt för varje tal' }.rubrik,
    R_PILAR = { rubrik: 'Vilka tal pekar pilarna på?' }.rubrik, R_TIONDEL = { rubrik: 'Skriv det tal som är en tiondel större än' }.rubrik,
    R_HOPP04F = { rubrik: 'Gör tre 0,4-hopp framåt för varje tal' }.rubrik, R_HOPP04B = { rubrik: 'Gör tre 0,4-hopp bakåt för varje tal' }.rubrik,
    R_TVA = { rubrik: 'Skriv de två talen som kommer i talföljden' }.rubrik,
    R_STORLEK = { rubrik: 'Skriv talen i storleksordning, börja med det minsta' }.rubrik,
    R_ORDNA = { rubrik: 'Ordna talen i storleksordning, börja med det minsta' }.rubrik,
    R_HUNDRADEL = { rubrik: 'Vilket tal är en hundradel mindre än' }.rubrik, R_TUSENDEL = { rubrik: 'Vilket tal är en tusendel mindre än' }.rubrik,
    R_ETTTAL = { rubrik: 'Skriv ett tal som är' }.rubrik, R_SF = { rubrik: 'Stämmer det? Markera Sant eller Falskt.' }.rubrik,
    R_TECKEN = { rubrik: 'Sätt in <, > eller =' }.rubrik, R_LINJAL = { rubrik: 'Hur långt är det från 0 till pilarna? Svara i centimeter.' }.rubrik,
    R_ARTAL = { rubrik: 'Vilka årtal pekar pilarna på?' }.rubrik;
var STORLEK = {
  '1A': [
    g(R_HOPP10F, PR, [ hopp(980, [990, 1000, 1010]), hopp(4997, [5007, 5017, 5027]) ]),
    g(R_HOPP10B, PR, [ hopp(527, [517, 507, 497]), hopp(10025, [10015, 10005, 9995]) ]),
    g(R_PILAR, PR, [ linje(0, 140, 20, [0, 100], [20, 60, 120]), linje(0, 160, 20, [0, 100], [40, 60, 120]) ]),
    g(R_TIONDEL, RR, [ enk('46,7 + 0,1 =', 46.8), enk('534 + 0,1 =', 534.1), enk('12,93 + 0,1 =', 13.03) ]),
    g(R_HOPP04F, PR, [ hopp('0.35', [0.75, 1.15, 1.55]), hopp('4.57', [4.97, 5.37, 5.77]) ]),
    g(R_PILAR, PR, [ linje(0, 14, 2, [0, 10], [2, 4, 13]), linje(0, 1.4, 0.2, [0, 0.5, 1], [0.1, 0.7, 1.1]) ]),
    g(R_HOPP04B, PR, [ hopp('30.75', [30.35, 29.95, 29.55]), hopp('5.72', [5.32, 4.92, 4.52]) ]),
    g(R_TVA, PR, [ foljd(['0.4', '0.6', '0.8'], [1, 1.2]), foljd(['3.75', '3.50', '3.25'], [3, 2.75]),
                   foljd(['0.41', '0.44', '0.47'], [0.5, 0.53]), foljd(['0.2', '0.5', '0.8'], [1.1, 1.4]) ]),
    g(R_STORLEK, PR, [ ordna(['6.5', '6.168', '6.17', '6.105']) ]),
    g('', PRES, [ tecken('3089 ___ 3098', '<'), tecken('4,7 ___ 4,69', '>'), tecken('0,6 ___ 0,60', '=') ])
  ],
  '1B': [
    g(R_HOPP10F, PR, [ hopp(2975, [2985, 2995, 3005]), hopp(8993, [9003, 9013, 9023]) ]),
    g(R_HOPP10B, PR, [ hopp(1034, [1024, 1014, 1004]), hopp(20016, [20006, 19996, 19986]) ]),
    g(R_PILAR, PR, [ linje(0, 70, 10, [0, 50], [10, 30, 70]), linje(0, 80, 10, [0, 50], [30, 50, 70]) ]),
    g(R_TIONDEL, RR, [ enk('58,3 + 0,1 =', 58.4), enk('726 + 0,1 =', 726.1), enk('24,95 + 0,1 =', 25.05) ]),
    g(R_HOPP04F, PR, [ hopp('0.28', [0.68, 1.08, 1.48]), hopp('6.83', [7.23, 7.63, 8.03]) ]),
    g(R_PILAR, PR, [ linje(0, 28, 4, [0, 20], [4, 12, 26]), linje(0, 3.5, 0.5, [0, 1, 2, 3], [0.25, 1.5, 2.75]) ]),
    g(R_HOPP04B, PR, [ hopp('40.63', [40.23, 39.83, 39.43]), hopp('7.15', [6.75, 6.35, 5.95]) ]),
    g(R_TVA, PR, [ foljd(['1.3', '1.5', '1.7'], [1.9, 2.1]), foljd(['4.85', '4.60', '4.35'], [4.1, 3.85]),
                   foljd(['0.62', '0.65', '0.68'], [0.71, 0.74]), foljd(['1.1', '1.7', '2.3'], [2.9, 3.5]) ]),
    g(R_STORLEK, PR, [ ordna(['8.4', '8.239', '8.24', '8.207']) ]),
    g('', PRES, [ tecken('5067 ___ 5076', '<'), tecken('9,3 ___ 9,28', '>'), tecken('0,90 ___ 0,9', '=') ])
  ],
  '2A': [
    g(R_STORLEK, PR, [ ordna(['0.46', '0.4', '0.09', '3.895']) ]),
    g(R_HUNDRADEL, RR, [ enk('7 − 0,01 =', 6.99), enk('16,3 − 0,01 =', 16.29), enk('9,206 − 0,01 =', 9.196) ]),
    g(R_ORDNA, PR, [ ordna(['0.18', '0.1', '0.2', '1.7', '0.15', '2']) ]),
    g(R_TUSENDEL, RR, [ enk('2 − 0,001 =', 1.999), enk('2000 − 0,001 =', 1999.999), enk('0,57 − 0,001 =', 0.569) ]),
    g(R_PILAR, PR, [ linje(0, 0.015, 0.0025, [0, 0.005, 0.01, 0.015], [0.001, 0.007, 0.013]),
                     linje(0.01, 0.026, 0.002, [0.01, 0.02], [0.012, 0.016, 0.022]) ]),
    g(R_ORDNA, PR, [ ordna(['1.05', '0.457', '0.9', '1.3', '0.10', '0.01']) ]),
    g(R_ETTTAL, PRES, [ intv1({ vansterText: 'större än 9,9 men mindre än 10' }.vansterText, 9.9, 10),
                        intv1({ vansterText: 'större än 10 men mindre än 10,01' }.vansterText, 10, 10.01) ]),
    g('', PRES, [ txt({ fraga: 'Vilket tal ligger mitt emellan 0,3 och 0,4?' }.fraga, 0.35), tecken('0,099 ___ 0,1', '<'), tecken('3,410 ___ 3,41', '=') ])
  ],
  '2B': [
    g(R_STORLEK, PR, [ ordna(['0.58', '0.5', '0.07', '2.694']) ]),
    g(R_HUNDRADEL, RR, [ enk('4 − 0,01 =', 3.99), enk('23,7 − 0,01 =', 23.69), enk('5,308 − 0,01 =', 5.298) ]),
    g(R_ORDNA, PR, [ ordna(['0.27', '0.03', '0.3', '1.4', '0.25', '3']) ]),
    g(R_TUSENDEL, RR, [ enk('5 − 0,001 =', 4.999), enk('3000 − 0,001 =', 2999.999), enk('0,84 − 0,001 =', 0.839) ]),
    g(R_PILAR, PR, [ linje(0.02, 0.035, 0.0025, [0.02, 0.025, 0.03, 0.035], [0.021, 0.027, 0.033]),
                     linje(0.04, 0.056, 0.002, [0.04, 0.05], [0.042, 0.048, 0.054]) ]),
    g(R_ORDNA, PR, [ ordna(['2.07', '0.638', '0.8', '2.4', '0.20', '0.02']) ]),
    g(R_ETTTAL, PRES, [ intv1({ vansterText: 'större än 4,9 men mindre än 5' }.vansterText, 4.9, 5),
                        intv1({ vansterText: 'större än 5 men mindre än 5,01' }.vansterText, 5, 5.01) ]),
    g('', PRES, [ txt({ fraga: 'Vilket tal ligger mitt emellan 0,6 och 0,7?' }.fraga, 0.65), tecken('0,199 ___ 0,2', '<'), tecken('4,520 ___ 4,52', '=') ])
  ],
  '3A': [
    g({ rubrik: 'Fyra elever sprang 60 meter. Ali fick 8,4 s, Bea 8,37 s, Cem 8,5 s och Dana 8,09 s. Skriv tiderna i ordning. Börja med den snabbaste.' }.rubrik, PR,
      [ luc('__\t__\t__\t__', [8.09, 8.37, 8.4, 8.5]) ]),
    g({ rubrik: 'I längdhopp hoppade Ella 4,5 m och Fia 4,48 m. Vem hoppade längst?' }.rubrik, PRES, [ abc(null, ['A) Ella', 'B) Fia'], 'A') ]),
    g(R_LINJAL, PR, [ linje(0, 3, 0.1, [0, 1, 2, 3], [0.6, 1.4, 2.9]) ]),
    g({ rubrik: 'I ett lopp kom vinnaren i mål på 10,31 s och fyran på 10,4 s. Skriv en tid som tvåan kan ha fått.' }.rubrik, PRES, [ intv1('', 10.31, 10.4, 's') ]),
    g({ rubrik: 'Ett ljus är 12 cm långt. Det brinner ner 0,4 cm varje timme. Hur långt är ljuset efter 1, 2 och 3 timmar?' }.rubrik, PR,
      [ luc('__ cm\t__ cm\t__ cm', [11.6, 11.2, 10.8]) ]),
    g({ rubrik: 'Två skyltar står vid 2,4 km och 2,6 km. En bänk står mitt emellan skyltarna. Vid vilken km står bänken?' }.rubrik, PRES, [ svar(2.5, 'km') ]),
    g(R_ARTAL, PR, [ linje(1900, 2020, 10, [1900, 1950, 2000], [1920, 1960, 2010]) ])
  ],
  '3B': [
    g({ rubrik: 'Fyra elever simmade 50 meter. Gus fick 31,6 s, Hana 31,58 s, Ivo 32,1 s och Jo 31,06 s. Skriv tiderna i ordning. Börja med den snabbaste.' }.rubrik, PR,
      [ luc('__\t__\t__\t__', [31.06, 31.58, 31.6, 32.1]) ]),
    g({ rubrik: 'I höjdhopp klarade Kim 1,35 m och Lo 1,4 m. Vem hoppade högst?' }.rubrik, PRES, [ abc(null, ['A) Kim', 'B) Lo'], 'B') ]),
    g(R_LINJAL, PR, [ linje(0, 4, 0.1, [0, 1, 2, 3, 4], [0.8, 2.3, 3.5]) ]),
    g({ rubrik: 'I ett lopp kom vinnaren i mål på 12,08 s och fyran på 12,2 s. Skriv en tid som tvåan kan ha fått.' }.rubrik, PRES, [ intv1('', 12.08, 12.2, 's') ]),
    g({ rubrik: 'Ett ljus är 15 cm långt. Det brinner ner 0,3 cm varje timme. Hur långt är ljuset efter 1, 2 och 3 timmar?' }.rubrik, PR,
      [ luc('__ cm\t__ cm\t__ cm', [14.7, 14.4, 14.1]) ]),
    g({ rubrik: 'Två skyltar står vid 5,7 km och 5,9 km. En bänk står mitt emellan skyltarna. Vid vilken km står bänken?' }.rubrik, PRES, [ svar(5.8, 'km') ]),
    g(R_ARTAL, PR, [ linje(1700, 1820, 10, [1700, 1750, 1800], [1730, 1770, 1810]) ])
  ],
  '4A': [
    g(R_SF, PRES, [ sf({ fraga: '0,12 > 0,9' }.fraga, 'Falskt'), sf({ fraga: 'Ett tal med tre decimaler är alltid större än ett tal med en decimal.' }.fraga, 'Falskt'),
                    sf({ fraga: '9,9 > 9,10' }.fraga, 'Sant'), sf({ fraga: '0,5 = 0,50' }.fraga, 'Sant') ]),
    g(R_TECKEN, PRES, [ tecken('2,05 ___ 2,5', '<'), tecken('0,7 ___ 0,70', '='), tecken('1,099 ___ 1,1', '<'), tecken('3,02 ___ 3,002', '>') ]),
    g(R_STORLEK, PR, [ ordna(['3.03', '3.3', '3.033', '3.003', '3.303']) ]),
    g({ rubrik: 'Vilket tal ligger närmast 1?' }.rubrik, PRES, [ abc(null, ['A) 0,9', 'B) 1,09', 'C) 0,99', 'D) 1,1'], 'C') ]),
    g({ rubrik: 'I en talföljd ökar varje tal med 0,3. Tal nummer 4 är 2. Vilket är tal nummer 1?' }.rubrik, PR, [ svar(1.1) ]),
    g('', PRES, [ txt({ fraga: 'Hur många heltal ligger mellan 98 och 102?' }.fraga, 3), txt({ fraga: 'Hur många tal med en decimal ligger mellan 2 och 3?' }.fraga, 9) ]),
    g({ rubrik: 'Tre elever har räknat ut talet mitt emellan två tal. Vem har fel?' }.rubrik, PRES, [
      abc(null, ['A) Noah: mitt emellan 0,3 och 0,4 är 0,35', 'B) Ina: mitt emellan 0,3 och 0,5 är 0,4', 'C) Kim: mitt emellan 0,2 och 0,4 är 0,25'], 'C') ])
  ],
  '4B': [
    g(R_SF, PRES, [ sf({ fraga: '7,8 > 7,08' }.fraga, 'Sant'), sf({ fraga: '0,25 > 0,3' }.fraga, 'Falskt'),
                    sf({ fraga: '0,4 = 0,40' }.fraga, 'Sant'), sf({ fraga: 'Ett tal med två decimaler är alltid större än ett tal med en decimal.' }.fraga, 'Falskt') ]),
    g(R_TECKEN, PRES, [ tecken('4,06 ___ 4,6', '<'), tecken('0,30 ___ 0,3', '='), tecken('2,1 ___ 2,099', '>'), tecken('5,004 ___ 5,04', '<') ]),
    g(R_STORLEK, PR, [ ordna(['6.06', '6.6', '6.066', '6.006', '6.606']) ]),
    g({ rubrik: 'Vilket tal ligger närmast 2?' }.rubrik, PRES, [ abc(null, ['A) 2,01', 'B) 1,9', 'C) 2,1', 'D) 1,98'], 'A') ]),
    g({ rubrik: 'I en talföljd ökar varje tal med 0,4. Tal nummer 4 är 3,5. Vilket är tal nummer 1?' }.rubrik, PR, [ svar(2.3) ]),
    g('', PRES, [ txt({ fraga: 'Hur många heltal ligger mellan 497 och 503?' }.fraga, 5), txt({ fraga: 'Hur många tal med en decimal ligger mellan 5 och 5,5?' }.fraga, 4) ]),
    g({ rubrik: 'Tre elever har räknat ut talet mitt emellan två tal. Vem har fel?' }.rubrik, PRES, [
      abc(null, ['A) Ola: mitt emellan 1,2 och 1,3 är 1,25', 'B) Pia: mitt emellan 0,6 och 0,8 är 0,65', 'C) Rut: mitt emellan 2 och 3 är 2,5'], 'B') ])
  ]
};

/* ═════════════ MOMENT 3 RÄKNA I POSITIONSSYSTEMET ═════════════ */
var R_HUVUD = { rubrik: 'Räkna med huvudräkning' }.rubrik, R_7TIONDELAR = { rubrik: 'Vilket tal är 7 tiondelar större än …' }.rubrik,
    R_INTERVALL = { rubrik: 'Skriv två tal inom varje intervall' }.rubrik, R_RUTAN = { rubrik: 'Vilket tal ska stå i rutan?' }.rubrik,
    R_MITT = { rubrik: 'Vilket tal ligger mittemellan …' }.rubrik, R_TAVLAN = { fraga: 'Vilken tid visade tavlan?' }.fraga,
    R_SKILLNAD = { fraga: 'Hur stor är skillnaden mellan tiderna?' }.fraga;
var POSRAK = {
  '1A': [
    g(R_HUVUD, RR, [ enk('0,8 + 0,3 =', 1.1), enk('0,1 + 3,9 =', 4), enk('0,1 + 6,98 =', 7.08) ]),
    g(R_HUVUD, RR, [ enk('16,835 − 0,1 =', 16.735), enk('1,13 − 0,1 =', 1.03), enk('1,06 − 0,1 =', 0.96) ]),
    g(R_HUVUD, RR, [ enk('5,235 − 0,01 =', 5.225), enk('0,01 + 3,99 =', 4), enk('0,01 + 6998 =', 6998.01) ]),
    g(R_HUVUD, RR, [ enk('15,835 − 0,01 =', 15.825), enk('13 − 0,01 =', 12.99), enk('1,006 − 0,01 =', 0.996) ]),
    g(R_7TIONDELAR, RR, [ enk('11,6 + 0,7 =', 12.3), enk('9,57 + 0,7 =', 10.27) ]),
    g('', RR, [ enk('0,6 + 0,55 =', 1.15), enk('1 − 0,2 =', 0.8), enk('3 − 1,7 =', 1.3), enk('0,86 + 1,05 =', 1.91), enk('2,75 − 1,3 =', 1.45) ]),
    g('', null, [
      L(RR, txt({ fraga: 'Vilket tal är 3 hundradelar mindre än 2,01?' }.fraga, 1.98)),
      L(RR, txt({ fraga: 'Vilket tal är en tusendel större än 4,999?' }.fraga, 5)),
      L(PE, luc('7 tiondelar + 5 tiondelar = __ tiondelar = __', [12, 1.2])) ])
  ],
  '1B': [
    g(R_HUVUD, RR, [ enk('0,7 + 0,5 =', 1.2), enk('0,1 + 2,9 =', 3), enk('0,1 + 5,97 =', 6.07) ]),
    g(R_HUVUD, RR, [ enk('24,617 − 0,1 =', 24.517), enk('1,28 − 0,1 =', 1.18), enk('1,04 − 0,1 =', 0.94) ]),
    g(R_HUVUD, RR, [ enk('7,142 − 0,01 =', 7.132), enk('0,01 + 2,99 =', 3), enk('0,01 + 4997 =', 4997.01) ]),
    g(R_HUVUD, RR, [ enk('23,914 − 0,01 =', 23.904), enk('17 − 0,01 =', 16.99), enk('1,004 − 0,01 =', 0.994) ]),
    g(R_7TIONDELAR, RR, [ enk('14,8 + 0,7 =', 15.5), enk('8,46 + 0,7 =', 9.16) ]),
    g('', RR, [ enk('0,7 + 0,45 =', 1.15), enk('1 − 0,4 =', 0.6), enk('4 − 2,6 =', 1.4), enk('0,78 + 1,04 =', 1.82), enk('3,65 − 1,2 =', 2.45) ]),
    g('', null, [
      L(RR, txt({ fraga: 'Vilket tal är 4 hundradelar mindre än 3,02?' }.fraga, 2.98)),
      L(RR, txt({ fraga: 'Vilket tal är en tusendel större än 7,999?' }.fraga, 8)),
      L(PE, luc('8 tiondelar + 6 tiondelar = __ tiondelar = __', [14, 1.4])) ])
  ],
  '2A': [
    g(R_INTERVALL, PRES, [ intv({ vansterText: 'mellan 2,5 och 2,7' }.vansterText, 2.5, 2.7), intv({ vansterText: 'mellan 99 och 100' }.vansterText, 99, 100),
                           intv({ vansterText: 'mellan 0,28 och 0,29' }.vansterText, 0.28, 0.29) ]),
    g(R_RUTAN, RR, [ luc('345 − __ = 340', 5), luc('5678 − __ = 678', 5000), luc('2354 − __ = 2304', 50) ]),
    g(R_RUTAN, RR, [ luc('5891 − __ = 5741', 150), luc('9389 − __ = 8989', 400), luc('8576 − __ = 1200', 7376) ]),
    g(R_RUTAN, RR, [ luc('152,6 + __ = 152,9', 0.3), luc('3,42 − __ = 3,02', 0.4), luc('__ + 0,8 = 1', 0.2), luc('4,56 − __ = 4,06', 0.5) ]),
    g(R_MITT, PRES, [ enk('5,7 och 5,8', 5.75), enk('0,13 och 0,14', 0.135), enk('245 och 246', 245.5) ]),
    g(R_MITT, PRES, [ enk('1,45 och 1,4', 1.425), enk('0,69 och 0,8', 0.745) ]),
    g('', RR, [ enk('1 − 0,25 =', 0.75), enk('0,13 − 0,04 =', 0.09), enk('0,8 + 0,25 =', 1.05) ])
  ],
  '2B': [
    g(R_INTERVALL, PRES, [ intv({ vansterText: 'mellan 3,4 och 3,6' }.vansterText, 3.4, 3.6), intv({ vansterText: 'mellan 49 och 50' }.vansterText, 49, 50),
                           intv({ vansterText: 'mellan 0,71 och 0,72' }.vansterText, 0.71, 0.72) ]),
    g(R_RUTAN, RR, [ luc('672 − __ = 670', 2), luc('4583 − __ = 583', 4000), luc('3471 − __ = 3421', 50) ]),
    g(R_RUTAN, RR, [ luc('6742 − __ = 6532', 210), luc('8265 − __ = 7865', 400), luc('9341 − __ = 1500', 7841) ]),
    g(R_RUTAN, RR, [ luc('263,4 + __ = 263,8', 0.4), luc('5,73 − __ = 5,03', 0.7), luc('__ + 0,6 = 1', 0.4), luc('8,27 − __ = 8,07', 0.2) ]),
    g(R_MITT, PRES, [ enk('6,3 och 6,4', 6.35), enk('0,21 och 0,22', 0.215), enk('381 och 382', 381.5) ]),
    g(R_MITT, PRES, [ enk('2,35 och 2,3', 2.325), enk('0,58 och 0,7', 0.64) ]),
    g('', RR, [ enk('1 − 0,35 =', 0.65), enk('0,15 − 0,07 =', 0.08), enk('0,9 + 0,35 =', 1.25) ])
  ],
  '3A': [
    g({ rubrik: 'Ida hoppade 4,25 m i längdhopp. Nästa hopp var tre tiondels meter längre. Hur långt var det hoppet?' }.rubrik, RR, [ svar(4.55, 'm') ]),
    g({ rubrik: 'Ett snöre är 1 meter långt. Elias klipper av 0,25 meter. Hur lång är biten som är kvar?' }.rubrik, RR, [ svar(0.75, 'm') ]),
    g({ rubrik: 'Elsa sprang 100 meter på 14,3 sekunder. Felix var tre tiondelar långsammare. Vilken tid fick Felix?' }.rubrik, RR, [ svar(14.6, 's') ]),
    g({ rubrik: 'Cykelns mätare visar 1299,9 km. Mira cyklar 0,1 km till. Vad visar mätaren nu?' }.rubrik, RR, [ svar(1300, 'km') ]),
    g({ rubrik: 'Det finns två vägar till skolan. Den ena är 2,45 km och den andra är 2,8 km. Hur mycket kortare är den kortare vägen?' }.rubrik, RR, [ svar(0.35, 'km') ]),
    g({ rubrik: 'En termos rymmer 1 liter. Det finns 0,6 liter te i den. Hur mycket mer får plats?' }.rubrik, RR, [ svar(0.4, 'liter') ]),
    g({ rubrik: 'Ett paket väger 2,95 kg. Leo lägger i en bok som väger 0,1 kg. Hur mycket väger paketet nu?' }.rubrik, RR, [ svar(3.05, 'kg') ])
  ],
  '3B': [
    g({ rubrik: 'Omar hoppade 3,85 m i längdhopp. Nästa hopp var tre tiondels meter längre. Hur långt var det hoppet?' }.rubrik, RR, [ svar(4.15, 'm') ]),
    g({ rubrik: 'Ett snöre är 1 meter långt. Moa klipper av 0,35 meter. Hur lång är biten som är kvar?' }.rubrik, RR, [ svar(0.65, 'm') ]),
    g({ rubrik: 'Maja sprang 100 meter på 15,6 sekunder. Nils var fyra tiondelar långsammare. Vilken tid fick Nils?' }.rubrik, RR, [ svar(16, 's') ]),
    g({ rubrik: 'Cykelns mätare visar 2499,9 km. Ali cyklar 0,1 km till. Vad visar mätaren nu?' }.rubrik, RR, [ svar(2500, 'km') ]),
    g({ rubrik: 'Det finns två vägar till skolan. Den ena är 3,15 km och den andra är 3,6 km. Hur mycket kortare är den kortare vägen?' }.rubrik, RR, [ svar(0.45, 'km') ]),
    g({ rubrik: 'En termos rymmer 1 liter. Det finns 0,3 liter te i den. Hur mycket mer får plats?' }.rubrik, RR, [ svar(0.7, 'liter') ]),
    g({ rubrik: 'Ett paket väger 4,96 kg. Tea lägger i en bok som väger 0,1 kg. Hur mycket väger paketet nu?' }.rubrik, RR, [ svar(5.06, 'kg') ])
  ],
  '4A': [
    g(R_SF, RR, [ sf({ fraga: '0,6 + 0,5 = 0,11' }.fraga, 'Falskt'), sf({ fraga: '3,99 + 0,01 = 4' }.fraga, 'Sant'),
                  sf({ fraga: '1,07 − 0,1 = 1,06' }.fraga, 'Falskt'), sf({ fraga: '2 − 0,01 = 1,99' }.fraga, 'Sant') ]),
    g({ rubrik: 'Ture skrev 2,98 + 0,04 = 2,102. Vilket är det rätta svaret?' }.rubrik, RR, [ abc(null, ['A) 2,102', 'B) 3,02', 'C) 2,94', 'D) 3,2'], 'B') ]),
    g('', RR, [ txt({ fraga: 'Vilket tal är 5 tiondelar och 3 hundradelar större än 2,98?' }.fraga, 3.51) ]),
    g({ rubrik: 'Två decimaltal har summan 1. Det ena talet är 0,2 större än det andra. Vilka är talen?' }.rubrik, RR, [ luc('__ och __', [0.4, 0.6]) ]),
    g({ rubrik: 'I talet 3418 byts tiotalssiffran mot en nia. Hur mycket större blir talet?' }.rubrik, PB, [ svar(80) ]),
    g({ rubrik: 'Ella sprang 100 meter på 12,58 sekunder. På resultattavlan bytte tiondelssiffran och hundradelssiffran plats.' }.rubrik, null, [
      L(PB, txt(R_TAVLAN, 12.85, 's')), L(RR, txt(R_SKILLNAD, 0.27, 's')) ]),
    g('', RR, [ txt({ fraga: 'Ett tal minskas med en hundradel och blir 4. Vilket var talet?' }.fraga, 4.01) ])
  ],
  '4B': [
    g(R_SF, RR, [ sf({ fraga: '5,99 + 0,01 = 6' }.fraga, 'Sant'), sf({ fraga: '0,9 + 0,4 = 0,13' }.fraga, 'Falskt'),
                  sf({ fraga: '3 − 0,01 = 2,99' }.fraga, 'Sant'), sf({ fraga: '1,03 − 0,1 = 1,02' }.fraga, 'Falskt') ]),
    g({ rubrik: 'Vera skrev 4,97 + 0,05 = 4,102. Vilket är det rätta svaret?' }.rubrik, RR, [ abc(null, ['A) 5,2', 'B) 4,92', 'C) 4,102', 'D) 5,02'], 'D') ]),
    g('', RR, [ txt({ fraga: 'Vilket tal är 4 tiondelar och 6 hundradelar större än 5,97?' }.fraga, 6.43) ]),
    g({ rubrik: 'Två decimaltal har summan 2. Det ena talet är 0,4 större än det andra. Vilka är talen?' }.rubrik, RR, [ luc('__ och __', [0.8, 1.2]) ]),
    g({ rubrik: 'I talet 5236 byts hundratalssiffran mot en nia. Hur mycket större blir talet?' }.rubrik, PB, [ svar(700) ]),
    g({ rubrik: 'Hugo sprang 100 meter på 13,29 sekunder. På resultattavlan bytte tiondelssiffran och hundradelssiffran plats.' }.rubrik, null, [
      L(PB, txt(R_TAVLAN, 13.92, 's')), L(RR, txt(R_SKILLNAD, 0.63, 's')) ]),
    g('', RR, [ txt({ fraga: 'Ett tal ökas med en tusendel och blir 3. Vilket var talet?' }.fraga, 2.999) ])
  ]
};

/* ═════════════ MOMENT 4 TALS EGENSKAPER ═════════════ */
var R_JAMNA = { rubrik: 'Vilka tal är jämna?' }.rubrik, F_JAMNA = { fraga: 'Markera alla jämna tal:' }.fraga,
    R_DELBARA = { rubrik: 'Vilka tal är jämnt delbara med …' }.rubrik,
    R_D3 = { rubrik: 'Vilka tal är delbara med 3?' }.rubrik, F_D3 = { fraga: 'Markera alla tal som är delbara med 3.' }.fraga,
    R_D10 = { rubrik: 'Vilka tal är delbara med 10?' }.rubrik, F_D10 = { fraga: 'Markera alla tal som är delbara med 10.' }.fraga,
    R_D45 = { rubrik: 'Vilka tal är jämnt delbara med 4 och 5?' }.rubrik, F_D45 = { fraga: 'Markera alla som är delbara med både 4 och 5:' }.fraga,
    R_D35 = { rubrik: 'Vilka tal är jämnt delbara med 3 och 5?' }.rubrik, F_D35 = { fraga: 'Markera alla som är delbara med både 3 och 5:' }.fraga,
    R_TRE = { rubrik: 'Skriv tre tal som är delbara med 2, 3, 4 och 5' }.rubrik,
    F_TAL1 = { fraga: 'Tal 1 (delbart med 2, 3, 4 och 5):' }.fraga, F_TAL2 = { fraga: 'Tal 2:' }.fraga, F_TAL3 = { fraga: 'Tal 3:' }.fraga,
    F_UDDA = { fraga: 'Markera alla udda tal.' }.fraga,
    R_SAMMANSATTA = { rubrik: 'Vilka tal är sammansatta tal?' }.rubrik, F_SAMMANSATTA = { fraga: 'Markera alla sammansatta tal:' }.fraga,
    R_PRIMTAL = { rubrik: 'Vilka tal är primtal?' }.rubrik, F_PRIMTAL = { fraga: 'Markera alla primtal:' }.fraga,
    R_TVAFAKTORER = { rubrik: 'Faktorisera talet i två faktorer' }.rubrik,
    R_SAKNAS = { rubrik: 'Vilka primfaktorer saknas i faktoriseringen?' }.rubrik,
    R_FAKTORISERATS = { rubrik: 'Vilket tal har faktoriserats?' }.rubrik,
    R_TRADET = { rubrik: 'Primtalsfaktorisera. Gör faktorträdet.' }.rubrik,      // ordern 2026-12-07, punkt 2
    F_STORSTA = { fraga: 'Vilket tal har den största primtalsfaktorn?' }.fraga,
    F_GAR = { fraga: 'Går det?' }.fraga, R_D9 = { rubrik: 'Vilka tal är delbara med 9?' }.rubrik, F_D9 = { fraga: 'Markera alla tal som är delbara med 9.' }.fraga,
    SIFFROR = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], GRUPPER = ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    DELARE = ['2', '3', '4', '5', '6', '7', '8', '9'];
var EGEN = {
  '1A': [
    g(R_JAMNA, SB, [ alla(F_JAMNA, [7, 4, 16, 23, 27], [4, 16]) ]),
    g(R_DELBARA, DR, [
      alla({ fraga: '… 2' }.fraga, [27, 72, 70, 63, 45, 98, 100, 125, 3, 568, 73, 490], [72, 70, 98, 100, 568, 490]),
      alla({ fraga: '… 5' }.fraga, [27, 72, 70, 63, 45, 98, 100, 125, 3, 568, 73, 490], [70, 45, 100, 125, 490]) ]),
    g(R_D3, DR, [ alla(F_D3, [51, 74, 102, 233, 405], [51, 102, 405]) ]),
    g(R_D10, DR, [ alla(F_D10, [105, 340, 1000, 7060, 501], [340, 1000, 7060]) ]),
    g(R_D45, DR, [ alla(F_D45, [35, 40, 12, 120, 32, 87, 80, 400, 6, 115, 97, 528], [40, 120, 80, 400]) ]),
    g(R_D35, DR, [ alla(F_D35, [75, 85, 93, 150, 420, 5, 211], [75, 150, 420]) ]),
    g(R_TRE, DK, [ tre(F_TAL1, '60'), tre(F_TAL2, '120'), tre(F_TAL3, '180') ]),
    g('', null, [
      L(DK, alla({ fraga: 'Vilka siffror kan stå i rutan så att 4 ▢ 2 blir delbart med 3? Markera alla.' }.fraga, SIFFROR, [0, 3, 6, 9])),
      L(SB, alla(F_UDDA, [135, 246, 801, 1000, 77], [135, 801, 77])),
      L(DB, abc({ fraga: 'Vad betyder det att 24 är delbart med 6?' }.fraga, ['A) 24 · 6 är ett jämnt tal', 'B) 6 / 24 blir ett heltal', 'C) 24 / 6 blir ett heltal'], 'C')) ])
  ],
  '1B': [
    g(R_JAMNA, SB, [ alla(F_JAMNA, [9, 12, 21, 34, 45], [12, 34]) ]),
    g(R_DELBARA, DR, [
      alla({ fraga: '… 2' }.fraga, [33, 84, 55, 91, 60, 77, 200, 135, 7, 432, 89, 310], [84, 60, 200, 432, 310]),
      alla({ fraga: '… 5' }.fraga, [33, 84, 55, 91, 60, 77, 200, 135, 7, 432, 89, 310], [55, 60, 200, 135, 310]) ]),
    g(R_D3, DR, [ alla(F_D3, [87, 124, 201, 352, 711], [87, 201, 711]) ]),
    g(R_D10, DR, [ alla(F_D10, [230, 4005, 600, 9010, 99], [230, 600, 9010]) ]),
    g(R_D45, DR, [ alla(F_D45, [45, 60, 18, 160, 28, 99, 140, 300, 8, 135, 83, 640], [60, 160, 140, 300, 640]) ]),
    g(R_D35, DR, [ alla(F_D35, [60, 95, 81, 180, 330, 5, 127], [60, 180, 330]) ]),
    g(R_TRE, DK, [ tre(F_TAL1, '60'), tre(F_TAL2, '120'), tre(F_TAL3, '180') ]),
    g('', null, [
      L(DK, alla({ fraga: 'Vilka siffror kan stå i rutan så att 5 ▢ 2 blir delbart med 3? Markera alla.' }.fraga, SIFFROR, [2, 5, 8])),
      L(SB, alla(F_UDDA, [248, 513, 990, 69, 1001], [513, 69, 1001])),
      L(DB, abc({ fraga: 'Vad betyder det att 35 är delbart med 7?' }.fraga, ['A) 35 / 7 blir ett heltal', 'B) 7 / 35 blir ett heltal', 'C) 35 · 7 är ett udda tal'], 'A')) ])
  ],
  '2A': [
    g(R_SAMMANSATTA, PTB, [ alla(F_SAMMANSATTA, [3, 9, 11, 17, 25], [9, 25]) ]),
    g(R_PRIMTAL, PTB, [ alla(F_PRIMTAL, [5, 7, 15, 19, 21, 25, 27, 31], [5, 7, 19, 31]) ]),
    g(R_TVAFAKTORER, PTR, [ fpar(15, '3 · 5'), fpar(27, '3 · 9'), fpar(36, '2 · 18, 3 · 12, 4 · 9, 6 · 6'), fpar(12, '2 · 6, 3 · 4') ]),
    g(R_SAKNAS, PTK, [ luc('28 = 2 · 2 · __', 7), luc('60 = 2 · 2 · __ · 5', 3), luc('45 = __ · __ · 5', [3, 3]), luc('90 = 2 · __ · __ · 5', [3, 3]) ]),
    g(R_FAKTORISERATS, PTBL, [ enk('2 · 2 · 2 · 2 =', 16), enk('2 · 2 · 5 · 5 =', 100), enk('2 · 5 · 19 =', 190) ]),
    g(R_TRADET, PTM, [ ftrad(18, '2 · 3 · 3'), ftrad(32, '2 · 2 · 2 · 2 · 2'), ftrad(56, '2 · 2 · 2 · 7') ]),
    g('', null, [
      L(PTR, abc(F_STORSTA, ['A) 30', 'B) 49', 'C) 64', 'D) 26'], 'D')),
      L(PTM, abc({ fraga: 'Vem har primtalsfaktoriserat 24 rätt?' }.fraga, ['A) Ali: 24 = 4 · 6', 'B) Cem: 24 = 2 · 3 · 4', 'C) Bea: 24 = 2 · 2 · 2 · 3'], 'C')),
      L(PTB, jn({ fraga: 'Är 91 ett primtal?' }.fraga, 'Nej')) ])
  ],
  '2B': [
    g(R_SAMMANSATTA, PTB, [ alla(F_SAMMANSATTA, [5, 8, 13, 21, 29], [8, 21]) ]),
    g(R_PRIMTAL, PTB, [ alla(F_PRIMTAL, [3, 9, 11, 17, 23, 39, 33, 37], [3, 11, 17, 23, 37]) ]),
    g(R_TVAFAKTORER, PTR, [ fpar(21, '3 · 7'), fpar(32, '2 · 16, 4 · 8'), fpar(24, '2 · 12, 3 · 8, 4 · 6'), fpar(18, '2 · 9, 3 · 6') ]),
    g(R_SAKNAS, PTK, [ luc('20 = 2 · 2 · __', 5), luc('84 = 2 · 2 · __ · 7', 3), luc('63 = __ · __ · 7', [3, 3]), luc('150 = 2 · 3 · __ · __', [5, 5]) ]),
    g(R_FAKTORISERATS, PTBL, [ enk('2 · 2 · 2 · 3 =', 24), enk('3 · 3 · 5 · 5 =', 225), enk('2 · 3 · 17 =', 102) ]),
    g(R_TRADET, PTM, [ ftrad(24, '2 · 2 · 2 · 3'), ftrad(40, '2 · 2 · 2 · 5'), ftrad(60, '2 · 2 · 3 · 5') ]),
    g('', null, [
      L(PTR, abc(F_STORSTA, ['A) 45', 'B) 22', 'C) 81', 'D) 35'], 'B')),
      L(PTM, abc({ fraga: 'Vem har primtalsfaktoriserat 36 rätt?' }.fraga, ['A) Dan: 36 = 2 · 2 · 3 · 3', 'B) Elsa: 36 = 4 · 9', 'C) Fred: 36 = 2 · 3 · 6'], 'A')),
      L(PTB, jn({ fraga: 'Är 87 ett primtal?' }.fraga, 'Nej')) ])
  ],
  '3A': [
    g({ rubrik: 'En klass har 24 elever. Klassen ska delas i lika stora grupper, med minst 2 och högst 12 elever i varje grupp. Markera alla gruppstorlekar som går.' }.rubrik, DB,
      [ alla(null, GRUPPER, [2, 3, 4, 6, 8, 12]) ]),
    g({ rubrik: 'Ali har 45 kulor. Kan han dela kulorna lika mellan …' }.rubrik, DR, [
      jn({ fraga: '3 personer?' }.fraga, 'Ja'), jn({ fraga: '2 personer?' }.fraga, 'Nej'), jn({ fraga: '5 personer?' }.fraga, 'Ja'), jn({ fraga: '9 personer?' }.fraga, 'Ja') ]),
    g({ rubrik: 'Mira ställer 36 stolar i rader med lika många stolar i varje rad. Det ska vara fler än 4 och färre än 9 rader. Hur många stolar står i varje rad?' }.rubrik, DB, [ svar(6) ]),
    g({ rubrik: 'I en låda ligger färre än 30 äpplen. Om de läggs i påsar med 5 i varje blir inget över. Om de läggs i påsar med 2 i varje blir ett äpple över. Om de läggs i påsar med 3 i varje blir inget över. Hur många äpplen är det?' }.rubrik, PTP, [ svar(15) ]),
    g({ rubrik: 'Koden till skåpet är ett tvåsiffrigt primtal. Siffersumman är 10. Tiotalssiffran är större än entalssiffran. Vilken är koden?' }.rubrik, PTP, [ svar(73) ]),
    g({ rubrik: 'Vilket är det minsta antalet godisbitar, fler än 100, som kan delas lika mellan 2, 3 eller 5 barn?' }.rubrik, DK, [ svar(120) ]),
    g({ rubrik: 'Tyra har en kortlek med 52 kort. Hon vill dela ut alla kort lika till 4 spelare.' }.rubrik, DB, [
      jn(F_GAR, 'Ja'), txt({ fraga: 'Hur många kort får varje spelare?' }.fraga, 13) ])
  ],
  '3B': [
    g({ rubrik: 'En klass har 30 elever. Klassen ska delas i lika stora grupper, med minst 2 och högst 12 elever i varje grupp. Markera alla gruppstorlekar som går.' }.rubrik, DB,
      [ alla(null, GRUPPER, [2, 3, 5, 6, 10]) ]),
    g({ rubrik: 'Mia har 64 kulor. Kan hon dela kulorna lika mellan …' }.rubrik, DR, [
      jn({ fraga: '3 personer?' }.fraga, 'Nej'), jn({ fraga: '2 personer?' }.fraga, 'Ja'), jn({ fraga: '8 personer?' }.fraga, 'Ja'), jn({ fraga: '5 personer?' }.fraga, 'Nej') ]),
    g({ rubrik: 'Sam ställer 42 stolar i rader med lika många stolar i varje rad. Det ska vara fler än 4 och färre än 7 rader. Hur många stolar står i varje rad?' }.rubrik, DB, [ svar(7) ]),
    g({ rubrik: 'I en låda ligger färre än 40 äpplen. Om de läggs i påsar med 5 i varje blir inget över. Om de läggs i påsar med 2 i varje blir ett äpple över. Om de läggs i påsar med 7 i varje blir inget över. Hur många äpplen är det?' }.rubrik, PTP, [ svar(35) ]),
    g({ rubrik: 'Koden till skåpet är ett tvåsiffrigt primtal. Siffersumman är 8. Tiotalssiffran är mindre än entalssiffran. Vilken är koden?' }.rubrik, PTP, [ svar(17) ]),
    g({ rubrik: 'Vilket är det minsta antalet godisbitar, fler än 100, som kan delas lika mellan 2, 3 eller 7 barn?' }.rubrik, DK, [ svar(126) ]),
    g({ rubrik: 'Noa har 63 pärlor. Han vill trä alla pärlor lika på 9 halsband.' }.rubrik, DB, [
      jn(F_GAR, 'Ja'), txt({ fraga: 'Hur många pärlor blir det på varje halsband?' }.fraga, 7) ])
  ],
  '4A': [
    g({ rubrik: 'Jag är ett tvåsiffrigt tal. Jag är delbart med 3 och med 5. Min siffersumma är 6. Jag är större än 20. Vilket tal är jag?' }.rubrik, PTP, [ svar(60) ]),
    g(R_SF, null, [
      L(PTRES, sf({ fraga: 'Alla primtal är udda.' }.fraga, 'Falskt')),
      L(PTB, sf({ fraga: '1 är ett primtal.' }.fraga, 'Falskt')),
      L(DB, sf({ fraga: 'Ett tal som är delbart med 6 är alltid delbart med 3.' }.fraga, 'Sant')),
      L(PTB, sf({ fraga: '51 är ett primtal.' }.fraga, 'Falskt')) ]),
    g({ rubrik: 'Sam gjorde ett faktorträd för 72: 72 = 8 · 9, 8 = 2 · 4 och 9 = 3 · 3. Han skrev 72 = 2 · 4 · 3 · 3. Vad är fel?' }.rubrik, PTM, [
      abc(null, ['A) 8 · 9 är inte 72', 'B) 4 är inte ett primtal', 'C) 3 · 3 är inte 9'], 'B') ]),
    g({ rubrik: 'Markera alla tal som 36 är delbart med.' }.rubrik, DR, [ alla(null, DELARE, [2, 3, 4, 6, 9]) ]),
    g(R_D9, DR, [ alla(F_D9, [108, 234, 512, 819, 1007], [108, 234, 819]) ]),
    g('', DK, [ txt({ fraga: 'Vilket är det minsta talet som är delbart med 2, 3 och 5?' }.fraga, 30),
                txt({ fraga: 'Vilket är det minsta talet större än 100 som är delbart med 4 och 9?' }.fraga, 108) ]),
    g(R_TRADET, PTM, [ ftrad(84, '2 · 2 · 3 · 7'), ftrad(150, '2 · 3 · 5 · 5') ])
  ],
  '4B': [
    g({ rubrik: 'Jag är ett tvåsiffrigt tal. Jag är delbart med 4 och med 3. Min siffersumma är 9. Jag är mindre än 50. Vilket tal är jag?' }.rubrik, PTP, [ svar(36) ]),
    g(R_SF, null, [
      L(PTRES, sf({ fraga: '2 är det enda jämna primtalet.' }.fraga, 'Sant')),
      L(DB, sf({ fraga: 'Ett tal som är delbart med 3 är alltid delbart med 6.' }.fraga, 'Falskt')),
      L(PTB, sf({ fraga: '57 är ett primtal.' }.fraga, 'Falskt')),
      L(DB, sf({ fraga: 'Alla tal som slutar på 0 är delbara med 5.' }.fraga, 'Sant')) ]),
    g({ rubrik: 'Nora gjorde ett faktorträd för 90: 90 = 9 · 10, 9 = 3 · 3 och 10 = 2 · 6. Hon skrev 90 = 3 · 3 · 2 · 6. Vad är fel?' }.rubrik, PTM, [
      abc(null, ['A) 3 är inte ett primtal', 'B) 9 · 10 är inte 90', 'C) 2 · 6 är inte 10'], 'C') ]),
    g({ rubrik: 'Markera alla tal som 40 är delbart med.' }.rubrik, DR, [ alla(null, DELARE, [2, 4, 5, 8]) ]),
    g(R_D9, DR, [ alla(F_D9, [117, 352, 603, 729, 2006], [117, 603, 729]) ]),
    g('', DK, [ txt({ fraga: 'Vilket är det minsta talet som är delbart med 3, 4 och 5?' }.fraga, 60),
                txt({ fraga: 'Vilket är det minsta talet större än 200 som är delbart med 6 och 7?' }.fraga, 210) ]),
    g(R_TRADET, PTM, [ ftrad(126, '2 · 3 · 3 · 7'), ftrad(220, '2 · 2 · 5 · 11') ])
  ]
};

/* ── MOMENTET: Blad 1–4 i A och B. Varje blad loggar: varje grupp eller varje rad har ett löv. ── */
function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg && gr.rader.some(function(r){ return !r.logg; }))
        throw new Error('blad-k1-d1-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har en rad utan löv');
    });
  });
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d1', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: [1, 2, 3, 4].map(function(nr){ return { nr: nr, titel: '' }; }) },
    blad: function(bid){
      var d = B[String(bid || '').toUpperCase()]; if(!d) return null;
      return { titel: titel, stegvis: false, grupper: JSON.parse(JSON.stringify(d)) };
    },
    idn: function(){ return Object.keys(B); }
  };
}
var w = window;
w.BLAD_K1_D1_TIO     = moment('tio',     NAMN.tio,     TIO);
w.BLAD_K1_D1_STORLEK = moment('storlek', NAMN.storlek, STORLEK);
w.BLAD_K1_D1_POSRAK  = moment('posrak',  NAMN.posrak,  POSRAK);
w.BLAD_K1_D1_EGEN    = moment('egen',    NAMN.egen,    EGEN);
})();
