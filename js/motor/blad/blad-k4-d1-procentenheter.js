/* blad-k4-d1-procentenheter.js — PROCENTENHETERNAS RADTYPER (åk 7, kapitel 4 Procent; F i åk 7, kärna i åk 8).
   BANTAD 2026-12-21 (Joachim, svar 5 efter d8e995d): bladen 1–6 och MOMENT är borta; avsnittet Procentenheter har tre
   moment i k1-formatet (blad-k4-procentenheter-moment.js, BLAD_K4_PE), och ingen sida läser de gamla bladen (Terminsprovet
   har egna data, js/data/repprov/ak8-tp-proc-6.js). Kvar står radtyperna (TYPER), som momentfilen, metodträningen
   (blad-k4-d1-metod.js, E1–E6) och drillens källa (k3-forfattad-kalla.js) bygger med. Den gamla innehållsfilen
   (doc/innehall/ak8-procent-moment5-procentenheter.md) står kvar.
   SVARSRADERNA (beslut Joachim 2026-12-18 och 2026-12-19), inga nya radtyper:
     Jämföra                  "Skillnaden = ▢ − ▢ = ▢" och Andelens rad, andelen räknad på det man jämför med.
     Procentenheter           samma kombinationsrad med enheten efter svarsrutan: "Förändringen = ▢ − ▢ = ▢
                              procentenheter" (kombo.enhet, blad-karna-b.js). Termerna godtar 5 och 5 %; svaret med
                              procenttecken ("2 %") är fel. Termerna är uppgiftens två tal, det större först (kombo.exakt).
     Två andelar              Andelens rad med en etikett före ("Skola A:", "I år:").
     Baklänges                kombinationsraden med enheten %: "▢ − ▢ = ▢ %" (kombo.vanster '', tecknet efter facit).
     Välj ord                 valrutan med "procent" och "procentenheter".
     Sant/falskt              ett påstående per deluppgift.
     Delen                    Delens stegrad; en procentsats som 100 % ("100 % = 60") utan enhet.
     Bråk                     Andelens rad som sjuans; delen genom det hela med decimaltal ("0,3/1,5") godtas med
                              decimalkomma eller punkt.
   NOD är lövet Procentenheter (proc-procentenheter:rakna, js/data/k4-taxonomi.js). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, NOD = 'proc-procentenheter:rakna';
function rund(v){ return Math.round(v * 1e6) / 1e6; }
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
// Radernas vänstertexter och enheter (elevtext i fält som låset ser).
var ORD = { forandringen: { vansterText: 'Förändringen' }.vansterText, skillnaden: { vansterText: 'Skillnaden' }.vansterText,
            andelen: { vansterText: 'Andelen' }.vansterText };
var E = { kr: 'kr', elever: 'elever', procent: '%', procentenheter: { enhet: 'procentenheter' }.enhet };
// x: { fraga (frågan på bokstavens rad, eller raden ovanför), forts (ingen egen bokstav), etikett ("Skola A:"), enhet }.
function med(r, x){ if(x){ if(x.fraga) r.fraga = x.fraga; if(x.forts) r.forts = true; if(x.etikett) r.etikett = x.etikett; } return r; }
/* "Förändringen = a − b = c" / "Skillnaden = a − b = c", med x.enhet "procentenheter" efter svaret. Termerna är
   uppgiftens två tal, det större först (kombo.exakt, Joachim 2026-12-19). */
function fr(ord, a, b, x){
  var k = { tecken: '−', vanster: ord, a: a, b: b, exakt: true }; if(x && x.enhet) k.enhet = x.enhet;
  return med({ typ: 'stegrad', helheter: [], kombo: k }, x);
}
/* BAKLÄNGES: "a − b = c %" eller "a + b = c %" (kombinationsraden utan vänstertext, enheten %). */
function bak(tecken, a, b, x){ return med({ typ: 'stegrad', helheter: [], kombo: { tecken: tecken, vanster: '', a: a, b: b, enhet: E.procent } }, x); }
/* ANDELENS RAD (sjuans, oförändrad): del/hela exakt, mellan (bråk med samma värde; null → bråkrutan valfri, facit
   hundradelarna), decimalform valfri, procent. Decimaltal i delen eller det hela: paret med komma eller punkt. */
function komma(t){ return String(t).replace('.', ','); }
function andel(del, hela, mellan, x){
  var v = del / hela, pr = rund(100 * v), ex = del + '/' + hela;
  if(ex.indexOf('.') >= 0) ex = komma(del) + '/' + komma(hela) + '|' + ex;
  var m = mellan ? { form: 'brak', svar: mellan } : { form: 'brak', svar: pr + '/100', valfri: true };
  return med({ typ: 'flerled', vansterText: ORD.andelen, led: [
    { form: 'exakt', svar: ex }, m, { form: 'decimal', svar: rund(v), valfri: true }, { form: 'procent', svar: pr } ] }, x);
}
/* DELENS STEGRAD: det hela, procenttalet, facitvägens steg, enheten ('' = ingen). */
function st(hela, procent, steg, enhet, x){ return med({ typ: 'stegrad', hela: hela, procent: procent, steg: steg, enhet: enhet }, x); }
/* NYTT VÄRDE: stegraden och kombinationsraden a tecken b med sin enhet (kenhet: "kr", eller "%" när stegradens 100 % är
   en procentsats). */
function tva(hela, procent, steg, enhet, tecken, a, b, kenhet, x){
  return med({ typ: 'stegrad', helheter: [ { hela: hela, procent: procent, steg: steg, enhet: enhet } ],
               kombo: { tecken: tecken, a: a, b: b, enhet: kenhet } }, x);
}
// Flerval, sant/falskt och välj ord med valrutan: ett rätt alternativ.
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
var VO = [{ alt: 'procent' }.alt, { alt: 'procentenheter' }.alt];
function val(alt, ratt, x){ return med({ typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }, x); }

window.BLAD_K4_D1_PROCENTENHETER = {
  // Momentfilen, testet och metodträningen (E1–E6) bygger med samma svarsrader.
  TYPER: { fr: fr, bak: bak, andel: andel, st: st, tva: tva, val: val, SF: SF, VO: VO, ORD: ORD, E: E, NOD: NOD, g: g }
};
})();
