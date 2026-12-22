/* blad-k4-d1-andelen-mr.js — SVARSRADEN FÖR ANDELEN MED MINIRÄKNARE (åk 7, kapitel 4 Procent; F i åk 7, kärna i åk 8).
   Sedan 2026-12-22 (order Joachim, "Bygg om Andelen i k1-formatet") står miniräknarbladen (oförändrade) och testet i
   momentfilen blad-k4-andelen-moment.js, momentet Andelen med miniräknare (an-miniraknare, lövet proc-andelmr:rakna);
   den här filen bär bara radtyperna (TYPER). Bladen finns i historiken (före 2026-12-22).
   SVARSRADEN (Joachim 2026-12-05): "Andelen = ▢ ≈ ▢ = ▢ %" — Andelens rad (formkedjan, en form per led) med ≈-ledet
   från blad 1.2 (KONVENTIONER: PROCENTRADEN MED MINIRÄKNARENS VISNING). Ingen ny radtyp.
     ruta 1  bråket delen/det hela, rättas på värde — formrutan 'brak' (likvärdiga bråk godtas: 400/5000 och 4/50)
     ruta 2  decimalform med decimaler: 2 (svaret i hela procent) eller 3 (procent med en decimal); tecknet före är ≈
     ruta 3  procentform med decimaler: 0 eller 1
   AVRUNDNINGSREGELN (KONVENTIONER: AVRUNDADE SVAR, som blad 1.2): rätt antal decimaler, avslutande nolla inräknad.
   LOGGNINGEN: raden loggar ett försök (rad.loggRad, KONVENTIONER: PROCENTRADEN ÄR ETT FÖRSÖK). g(rubrik, rader,
   meningar): gruppen med meningar under rubriken (hitta felet). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER;
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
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

window.BLAD_K4_D1_ANDELEN_MR = {
  // Svarsraden, valrutan och gruppen för momentfilens Andelen med miniräknare.
  TYPER: { andel: andel, val: val, g: g, HEL: HEL, DEC: DEC }
};
})();
