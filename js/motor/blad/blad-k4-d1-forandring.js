/* blad-k4-d1-forandring.js — FÖRÄNDRINGENS RADTYPER (åk 7, kapitel 4 Procent, avsnitt 5; F i åk 7, kärna i åk 8).
   BANTAD 2026-12-22 (order Joachim, "Bygg om Förändring i k1-formatet"): bladen 1–6 och MOMENT är borta; avsnittet
   Förändring har tre moment i k1-formatet (blad-k4-forandring-moment.js, BLAD_K4_FO), och ingen sida läser de gamla
   bladen (Terminsprovet har egna data, js/data/repprov/). Kvar står radtyperna (TYPER), som momentfilen och
   metodträningen (blad-k4-d1-metod.js, F1–F6) bygger med. Den gamla innehållsfilen
   (doc/innehall/ak8-procent-moment4-forandring.md) står kvar.
   SVARSRADERNA (beslut Joachim 2026-12-18), inga nya radtyper:
     Procentuell förändring   "Förändringen = ▢ − ▢ = ▢" — stegradens kombinationsrad med kombo.vanster (som k1 d6,
                              nu med minus: blad-karna-b.js); termerna är uppgiftens två tal, det större först
                              (kombo.exakt, Joachim 2026-12-19), svaret på värde; sedan Andelens rad som fortsättningsrad
                              (rad.forts, ingen egen bokstav). "x % mer/fler/dyrare": samma med "Skillnaden =". En
                              etikett före raden ("A:", 2026-12-22) som i Procentenheter.
     Andelens rad             sjuans fasta rad, oförändrad (Joachim 2026-12-18): "Andelen = ▢ = ▢ = ▢ = ▢ %" — ruta 1
                              delen/det hela EXAKT (förändringen delad med det ursprungliga värdet; delad med det nya
                              värdet är fel), ruta 2 ett bråk med samma värde, ruta 3 decimalform (valfri), ruta 4
                              procent. Bråket får vara större än 1. Facitkedjor med tre bråk ("30/250 = 3/25 = 12/100 =
                              12 %"): bråkrutan har det första (3/25), 12/100 där är också rätt (på värde). Kedjor utan
                              bråk ("150/50 = 3 = 300 %", "150/100 = 1,5 = 150 %"): bråkrutan är valfri (andel(…, null)),
                              talet står i decimalrutan.
     Nytt värde               Delens stegrad "100 % = ▢ | ▢ % = ▢/▢ = ▢ | ▢ % = ▢ · ▢ = ▢" och kombinationsraden
                              "▢ + ▢ = ▢" eller "▢ − ▢ = ▢" (Delens tvåsteg, rad.helheter + rad.kombo). Bara höjningen i
                              kronor: stegraden ensam.
     Vanliga fel              flerval och sant/falskt med valrutan, inga fritexter; "Räkna rätt." med raderna ovan.
   NOD är lövet Förändring (proc-forandring:rakna, js/data/k4-taxonomi.js). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, NOD = 'proc-forandring:rakna';
function rund(v){ return Math.round(v * 1e6) / 1e6; }
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
// Radernas vänstertexter (elevtext i fält som låset ser).
var ORD = { forandringen: { vansterText: 'Förändringen' }.vansterText, skillnaden: { vansterText: 'Skillnaden' }.vansterText,
            andelen: { vansterText: 'Andelen' }.vansterText };
var E = { kr: 'kr', foljare: 'följare', deltagare: 'deltagare' };
// x: { fraga (deluppgiftens text på bokstavens rad), forts (fortsättningsrad, ingen bokstav), etikett ("A:" före raden) }.
function med(r, x){ if(x){ if(x.fraga) r.fraga = x.fraga; if(x.forts) r.forts = true; if(x.etikett) r.etikett = x.etikett; } return r; }
/* "Förändringen = a − b = c" / "Skillnaden = a − b = c": kombinationsraden med vänstertext (kombo.vanster). Termerna är
   uppgiftens två tal, det större först (kombo.exakt, Joachim 2026-12-19). */
function fr(ord, a, b, x){ return med({ typ: 'stegrad', helheter: [], kombo: { tecken: '−', vanster: ord, a: a, b: b, exakt: true } }, x); }
/* ANDELENS RAD (sjuans, oförändrad): del/hela exakt, mellan (bråk med samma värde; null → bråkrutan valfri, facit
   hundradelarna), decimalform valfri, procent. */
function andel(del, hela, mellan, x){
  var v = del / hela, pr = rund(100 * v);
  var m = mellan ? { form: 'brak', svar: mellan } : { form: 'brak', svar: pr + '/100', valfri: true };
  return med({ typ: 'flerled', vansterText: ORD.andelen, led: [
    { form: 'exakt', svar: del + '/' + hela }, m, { form: 'decimal', svar: rund(v), valfri: true }, { form: 'procent', svar: pr } ] }, x);
}
/* DELENS STEGRAD: det hela, procenttalet, facitvägens steg, enheten. */
function st(hela, procent, steg, enhet, x){ return med({ typ: 'stegrad', hela: hela, procent: procent, steg: steg, enhet: enhet }, x); }
/* NYTT VÄRDE: stegraden och kombinationsraden a tecken b (Delens tvåsteg med en helhet). */
function tva(hela, procent, steg, enhet, tecken, a, b, x){
  return med({ typ: 'stegrad', helheter: [ { hela: hela, procent: procent, steg: steg, enhet: enhet } ],
               kombo: { tecken: tecken, a: a, b: b, enhet: enhet } }, x);
}
// Flerval och sant/falskt med valrutan: ett rätt alternativ.
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
function val(alt, ratt, x){ return med({ typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }, x); }

window.BLAD_K4_D1_FORANDRING = {
  // Momentfilen och metodträningen (F1–F6) bygger med samma svarsrader.
  TYPER: { fr: fr, andel: andel, st: st, tva: tva, val: val, SF: SF, ORD: ORD, E: E, NOD: NOD, g: g }
};
})();
