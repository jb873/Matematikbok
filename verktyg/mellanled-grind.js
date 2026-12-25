/* mellanled-grind.js — EN UPPGIFT SOM BEGÄR MELLANLED MÅSTE HA PLATS FÖR DET (order 2026-10-03).
 *
 * FELET den finns för. Uppgift 3 på sjuans fyra räknesätt heter "Beräkna med talsorterna var
 * för sig" — en metod som ÄR ett mellanled — och har en enda ruta. Eleven ombeds visa vägen i
 * ett fält som bara rymmer svaret. Samma fel har lagats flera gånger på olika blad, och utan
 * vakt är lagningen en prenumeration.
 *
 * SIGNALEN LÄSES UR DEN RENDERADE RUBRIKEN, inte ur en tolkning av metodnamn:
 *
 *   MARKÖR (auktoritativ)  rubriken innehåller "visa mellanled". Det är vad bygget ska lyda,
 *                          och grinden gör olydnaden röd. Nya mellanledsuppgifter ska bära
 *                          markören från start — då läser grinden EN entydig signal.
 *   LEGACY (ska krympa)    äldre uppgifter bär signalen i metodnamnet i stället. De står i
 *                          VOKABULAR nedan, en plats, varje post motiverad. Varje post ska
 *                          retrofittas med markören över tid; då töms listan och grinden blir
 *                          helt markör-driven. Listan får bara KRYMPA.
 *
 * Vokabulären är BEVIS-PRÖVAD: en post som inte längre matchar någon renderad rubrik någonstans
 * fäller grinden. En ursäkt som aldrig prövas är en gissning med auktoritet (samma krav som
 * EJ_MOTOR i sidor.js och SKAL i matpunkt.js).
 *
 * MÄTS SÅ: varje grupp (.ovn-grupp) läses. Bär rubriken signalen ska varje rad under den ha
 * plats för ett mellanled — två svarsrutor, eller en kedje-/mellanledsstruktur. En rad med EN
 * ruta och ingen struktur är brottet.
 *
 * KÖR:  node verktyg/mellanled-grind.js [--sida <delsträng>] [--lista] [--sabba]
 * Exit 1 vid brott. Ingen nätväg, ingen fil ändras. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const Sidor = require('./sidor');
const LAS_UPP = require('./niva-las-upp').snutt;   // nivåstegen upplåsta innan mätning
const MP = require('./matpunkt').skapa('mellanled-grind.js');
const args = process.argv.slice(2);
/* UPPGIFTSSIDORNA I NYTT FORMAT (sidlist-grind, Joachim 2026-12-24): varje moment, blad, variant och test
   (verktyg/uppgiftssidor.js, samma lista som keypad- och uppgift-grinden), spärren upplåst, elevens skärm 1366 × 768. */
const US = require('./uppgiftssidor'), UPPG = US.sidor();
if(Sidor.lista(args, Sidor.blad().concat(US.filer()))) process.exit(0);
const BARA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sida'));
// --sabba: för negativ verifiering. Behandlar en VANLIG grupp som om den bar markören, så att
// en enkel ruta måste fälla. Samma sorts krok som slump-fuzz --sabba.
const SABBA = args.includes('--sabba');
// --sabba drift: motprov för drift-benet (kravet i rubriken men inte i datan).
const SABBA_DRIFT = args.includes('drift');
// RADENS FLAGGA (2026-11-10, v3 k2 d2): en rad kan bära sitt eget krav (data-mellanled på raden), och det går
// före gruppens. Motprov, egna växlar (blandas inte med --sabba ovan):
//   --sabba-rad     tar bort ledets rutor på rader med krävt led → "rad utan plats" ska fälla
//   --sabba-genvag  öppnar genvägen i mellanledets rättning (ett led som redan är svaret godkänns) → genvägen ska fälla.
//                   Benet mäter Bråk d3 Förlänga bråk Blad 1 (Sidor.mellanledProv(), mellanledsraden i bladkärnan,
//                   window.provaMellanledLed; Joachim 2026-12-23 efter 013deaf punkt 9 — d2:s rättning, som benet
//                   pekade på förut, finns inte längre). Hittar benet inget mellanled att pröva skrivs det ÖVERHOPPAT
//                   och grinden är inte grön (exit 1): ett motprov som inte körs är inget motprov.
const SABBA_RAD = args.includes('--sabba-rad'), SABBA_GV = args.includes('--sabba-genvag');
const NYTT = require('./niva-las-upp').nyttSnutt;   // varje steg också efter "Nytt blad" (k = 3)
const fileUrl = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');

/* LEGACY-VOKABULÄREN. Metodnamn som BÄR signalen utan att ha markören.
 *
 * Bara de två Joachim namngett står här. Jag har sett fler kandidater i materialet — "flytta
 * över", "kompensation", "dubbelparentes" — men vilka av dem som kräver mellanled är ett
 * pedagogiskt avgörande, inte ett mönster att gissa. De rapporteras i stället som kandidater.
 *
 * MÅL: noll poster. Varje post som får markören "visa mellanled" i sin rubrik ska strykas här. */
const VOKABULAR = [
  { nyckel: 'talsorterna var för sig',
    skal: 'metoden ÄR ett mellanled: 232 + 378 räknas 200+300, 30+70, 2+8 och summeras. Utan en ruta för ledet finns ingen plats för metoden.' },
  { nyckel: 'dubbla och halvera',
    skal: 'metoden byter om faktorerna i ett synligt steg (16 · 5 → 8 · 10). Steget är svaret på "hur", och det ska gå att skriva.' }
];

const PROBE = `(function(){
  var SABBA = ${SABBA};
  var SABBA_DRIFT = ${SABBA_DRIFT};  /* Nivåstegen upplåsta innan mätningen — delad snutt (verktyg/niva-las-upp.js). */
  ${LAS_UPP}
  ${NYTT}
  var SABBA_RAD = ${SABBA_RAD}, SABBA_GV = ${SABBA_GV};
  if(SABBA_GV && typeof window.provaDecBrakKravt === 'function'){
    window.provaDecBrakKravt = (function(f){ return function(a, b, c, d, fac){ var r = f(a, b, c, d, fac);
      if(r.orsak === 'genvagDecBrak'){ r.ledOk = true; r.ok = r.svarOk; r.status = r.ok ? 'ratt' : 'fel'; r.orsak = null; r.besked = ''; } return r; }; })(window.provaDecBrakKravt);
  }
  /* Mellanledsraden i bladkärnan (Bråk d3): genvägen öppen = ett led som är ett ensamt tal godkänns. */
  if(SABBA_GV && typeof window.provaMellanledLed === 'function'){
    window.provaMellanledLed = (function(f){ return function(){ var r = f.apply(this, arguments);
      if(r.orsak === 'genvag'){ r.ledOk = true; r.orsak = null; } return r; }; })(window.provaMellanledLed);
  }
  var VOK = ${JSON.stringify(VOKABULAR.map(v => v.nyckel))};
  function synlig(el){ return !!el.offsetParent; }
  var ut = { grupper: [], onerr: window.__onerr || null , drift: [] };

  // En rad har PLATS för mellanled om den har två svarsrutor, eller bär en kedje-/mellanledsstruktur.
  function harPlats(rad){
    var rutor = Array.prototype.filter.call(
      rad.querySelectorAll('input.ovn-in, input.ak8-in, input.seg-text, input.ak8-exprtxt'), synlig);
    if(rutor.length >= 2) return { ok: true, rutor: rutor.length };
    if(rad.querySelector('[data-mellan], .ak8-mel, .ak8-rad-kedja, .ovn-mellan, .eq-grid')) return { ok: true, struktur: true, rutor: rutor.length };
    return { ok: false, rutor: rutor.length };
  }

  function mat(yta){
    Array.prototype.forEach.call(document.querySelectorAll('.ovn-grupp'), function(g, gi){
      if(!synlig(g)) return;
      var rub = g.querySelector('.ovn-grupp-rubrik');
      var txt = rub ? (rub.textContent || '').replace(/\\s+/g, ' ').trim() : '';
      if(!txt) return;
      var lag = txt.toLowerCase();
      // KRAVET LIGGER I DATAN. Rubriken läses bara för att upptäcka DRIFT: säger den "visa
      // mellanled" medan datan är tyst har kravet tappats bort på vägen.
      var flagga = g.dataset.mellanled || '';
      var markor = /visa\\s+mellanled/.test(lag);
      var legacy = VOK.filter(function(v){ return lag.indexOf(v) >= 0; });
      // --sabba: låt FÖRSTA gruppen på ytan räknas som kravbärande, så en enkel ruta måste fälla.
      if(SABBA && gi === 0 && !flagga){ flagga = 'kravt'; txt = txt + '  [SABBA: behandlas som kravt]'; }
      // --sabba drift: ta BORT flaggan från en grupp som har den. Rubriken säger fortfarande
      // "visa mellanled", och då ska drift-benet fälla — det är regressionen migreringen stänger.
      if(SABBA_DRIFT && flagga){ flagga = ''; }
      if(!flagga && (markor || legacy.length)){
        ut.drift.push({ yta: yta, rubrik: txt.slice(0, 60),
          varfor: markor ? 'rubriken s\\u00e4ger "visa mellanled"' : 'metodnamnet "' + legacy[0] + '"' });
        return;
      }
      // RADENS FLAGGA går före gruppens (2026-11-10). En grupp utan egen flagga mäts ändå om en rad bär en.
      var radflaggade = g.querySelectorAll('.ovn-rad[data-mellanled], .ovn-brak-rad[data-mellanled], .ak8-rad[data-mellanled]').length;
      if(!flagga && !radflaggade) return;

      var rader = Array.prototype.filter.call(g.querySelectorAll('.ovn-rad, .ovn-brak-rad, .ak8-rad'), synlig);
      if(!rader.length) rader = [g];
      function radFlagga(r){ return (r.dataset && r.dataset.mellanled) || flagga; }
      /* KRÄVT LED PÅ RADEN i en bråkrad ("Skriv som bråk", nivå 2 c–f): svaret självt har två rutor (täljare och
         nämnare), så "två rutor" bevisar ingenting. Platsen för ledet är ledets egna rutor. */
      function egetLed(r){ return r.classList.contains('brak-svar-rad') && r.dataset.mellanled === 'kravt'; }
      if(SABBA_RAD) rader.forEach(function(r){ if(egetLed(r)){ var fl = r.querySelector('.brak-friv'); if(fl){ var eq = fl.nextElementSibling; fl.remove(); if(eq) eq.remove(); } } });
      var utan = [];
      rader.forEach(function(r, ri){
        // MEDVETET UTAN: raden säger själv att den inte har något mellanled, eller bär inget
        // svar alls (figurrad). Ingen av dem KAN ha plats — och båda är beslut, inte luckor.
        if(r.dataset && r.dataset.mellanledNej) return;
        if(!radFlagga(r)) return;
        if(!r.querySelector("input, .valruta-grid, .ovn-val-grid, .ovn-flerval-grid")) return;
        if(egetLed(r)){
          var led = r.querySelector('.brak-friv'), lr = led ? Array.prototype.filter.call(led.querySelectorAll('input'), synlig).length : 0;
          if(lr < 2) utan.push('rad ' + (ri + 1) + ' (krävt led, ' + lr + ' ledrutor)');
          return;
        }
        var p = harPlats(r);
        if(!p.ok) utan.push('rad ' + (ri + 1) + ' (' + p.rutor + ' ruta)');
      });
      /* GENVÄGEN (order 2026-10-09): ett mellanled som ÄR slutsvaret ska underkännas. Platsen räcker
         inte — prioriteringsregelns led godtog svaret i ledets ruta, och grinden såg bara att rutan
         fanns. Provet: skriv SLUTSVARET i radens mellanledsruta (och i svarsrutan), tryck Kontrollera;
         blir mellanledsrutan grön är genvägen öppen. Rutorna töms efteråt. */
      var genvag = [], provade = 0;
      var MEL = 'input[data-prioled], input[data-mellan], input[data-vl], input[data-mellanvarde], input[data-oms]';
      var satt = function(i, v){ i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); };
      var prov = [];
      /* FRIVILLIGT mellanled (mellanled: 'frivilligt', Joachim 2026-10-26 — decimaltal som bråk): ledet får
         lämnas tomt och rättas på värdet, så svaret i ledet är tillåtet. Genvägen provas bara där ledet krävs;
         platsen för ledet mäts ändå. */
      rader.forEach(function(r, ri){
        if(radFlagga(r) !== 'kravt') return;
        /* Bråkraden med krävt led: svaret (förkortat, radens data-t/n) i BÅDE ledet och svaret. Ledet
           får inte bli grönt — ett förkortat led är svaret. */
        if(egetLed(r)){
          var lt = r.querySelector('.friv-t'), ln = r.querySelector('.friv-n'), st = r.querySelector('.brak-t'), sn = r.querySelector('.brak-n');
          if(!lt || !ln || !st || !sn || r.dataset.t === undefined) return;
          satt(lt, r.dataset.t); satt(ln, r.dataset.n); satt(st, r.dataset.t); satt(sn, r.dataset.n);
          prov.push({ mel: lt, sv: st, extra: [ln, sn], rad: ri + 1, varde: r.dataset.t + '/' + r.dataset.n, radEl: r });
          return;
        }
        var mel = Array.prototype.filter.call(r.querySelectorAll(MEL), synlig)[0];
        var sv = Array.prototype.filter.call(r.querySelectorAll('input[data-svar]'), synlig).pop();
        if(!mel || !sv || mel === sv) return;
        var varde = String(sv.dataset.svar).replace('.', ',');
        satt(mel, varde); satt(sv, varde); prov.push({ mel: mel, sv: sv, rad: ri + 1, varde: varde });
      });
      if(prov.length){
        // Kontrollera-knappen kan ligga utanför arket (bladets wrap) — gå uppåt tills en förfader bär den.
        var kb = null; for(var anc = g; anc && !kb; anc = anc.parentElement){ kb = anc.querySelector && anc.querySelector('[data-action="kontroll"]'); }
        if(!kb) genvag.push('genvägen kunde inte provas: ingen Kontrollera-knapp hittades (ett prov som inte körs är inget prov)');
        if(kb){
          kb.click();
          prov.forEach(function(p){
            provade++;
            if(p.mel.classList.contains('correct')) genvag.push('rad ' + p.rad + ': mellanledet "' + p.varde + '" (= slutsvaret) godkändes');
          });
        }
        prov.forEach(function(p){ [p.mel, p.sv].concat(p.extra || []).forEach(function(i){ satt(i, ''); i.classList.remove('correct', 'wrong'); delete i.dataset.loggat; });
          Array.prototype.forEach.call((p.radEl || p.mel.parentElement).querySelectorAll('.ovn-mark, .ovn-fasit'), function(x){ x.remove(); }); });
      }
      ut.grupper.push({ yta: yta, rubrik: txt.slice(0, 60), signal: 'data:' + flagga,
                        rader: rader.length, utanPlats: utan, genvag: genvag, genvagProvade: provade });
    });
  }

  /* NIVÅRADEN är en flik till. Ett blad med steg visar bara det aktiva, så grinden klickar
     igenom stegen också — och frågar om knapparna PÅ NYTT varje gång, eftersom bladet byggs
     om vid klick och den gamla knappen då är ett löst element. */
  function synligMount(){
    return Array.prototype.filter.call(document.querySelectorAll('.blad-mount'), function(e){ return !e.hidden && e.offsetParent; })[0]
        || Array.prototype.filter.call(document.querySelectorAll('.ovn-sheet'), function(e){ return !!e.offsetParent; })[0]
        || document.body;
  }
  function nivaKnappar(){ return synligMount().querySelectorAll('.niva-rad .niva-btn'); }
  function klickaNiva(i){ var b = nivaKnappar()[i]; if(!b || b.disabled) return false; b.click(); return true; }

  var nav = Array.prototype.slice.call(document.querySelectorAll('.blad-nav-btn, .blad-subnav-btn, .plugg-dok, .nr-rad'));
  (nav.length ? nav : [null]).forEach(function(b){
    if(b){ if(b.disabled) return; b.click(); }
    var namn = b ? b.textContent.replace(/\\s+/g, ' ').trim().slice(0, 26) : '(enda)';
    /* NYTT BLAD (2026-11-10): varje steg mäts också efter "Nytt blad" (k = 3). */
    function medNytt(nm){ nyttVarv(synligMount(), function(i){ mat(nm + ' nytt ' + i); }); }
    var steg = nivaKnappar().length;
    if(steg < 2){ mat(namn); medNytt(namn); return; }
    for(var n = 0; n < steg; n++){ if(klickaNiva(n)){ mat(namn + ' niv\\u00e5 ' + (n + 1)); medNytt(namn + ' niv\\u00e5 ' + (n + 1)); } }
  });
  return ut;
})()`;

const TMP = path.join(os.tmpdir(), 'mellanledgrind-' + process.pid + '.js');
fs.writeFileSync(TMP, PROBE);
const PRE_LAS = US.preLas('');

let fel = 0, grupper = 0, markorGrupper = 0, legacyGrupper = 0, drift = 0;
const sedda = {};          // vilka vokabulär-poster som faktiskt träffade en rubrik
console.log('MELLANLED-GRIND — en uppgift som begär mellanled måste ha plats för det\n');

let genvagProvade = 0;
(SABBA_GV ? Sidor.mellanledProv() : Sidor.blad().concat(UPPG)).forEach(sida => {
  if(BARA && sida.indexOf(BARA) < 0) return;
  const ny = !SABBA_GV && UPPG.indexOf(sida) >= 0, fil = sida.split('?')[0], fraga = sida.slice(fil.length);
  MP.forsok(sida);
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, fil)) + fraga, TMP,
    '--vanta-pa', 'blad', '--timeout', '60000'].concat(ny ? ['--pre', PRE_LAS, '--viewport', '1366x768'] : []), { encoding: 'utf8', timeout: 120000 });
  let u = null;
  try { u = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  if(!u){ if(ny) fel++; console.log((ny ? '✗ ' : '? ') + sida + ': inget svar'); return; }
  if(u.onerr && u.onerr.length){ fel++; console.log('✗ ' + sida + ': JS-fel ' + u.onerr.slice(0, 2).join(' | ')); }
  MP.rakna(sida, (u.grupper || []).length);

  // DRIFT: rubriken begär mellanled men datan är tyst. Det är kravet som tappats bort på vägen,
  // och den enda vägen tillbaka till läget före omläggningen.
  (u.drift || []).forEach(d => {
    drift++; fel++;
    sedda[(d.varfor.match(/metodnamnet "(.*)"/) || [])[1] || ''] = 1;
    console.log('✗ ' + sida.replace(/\/index\.html$/, '') + ' · ' + d.yta + ' · "' + d.rubrik
      + '": ' + d.varfor + ', men gruppen saknar mellanled i datan');
  });
  (u.grupper || []).forEach(g => {
    grupper++; genvagProvade += g.genvagProvade || 0;
    markorGrupper++;   // alla flaggade grupper räknas lika: kravet står i datan
    MP.varde(sida, g.rubrik, { rader: g.rader, utanPlats: g.utanPlats.length });
    const adress = sida.replace(/\/index\.html$/, '') + ' · ' + g.yta + ' · "' + g.rubrik + '"';
    if(g.genvag && g.genvag.length){
      fel += g.genvag.length;
      console.log('✗ ' + adress + ' [' + g.signal + ']: GENVÄGEN ÖPPEN — ' + g.genvag.length + ' mellanled godtog slutsvaret\n     ' + g.genvag.slice(0, 4).join(' · '));
    }
    if(!g.utanPlats.length){ if(!(g.genvag && g.genvag.length)) console.log('✓ ' + adress + ' [' + g.signal + '] ' + g.rader + ' rader, alla med plats' + (g.genvagProvade ? ' · genvägen stängd (' + g.genvagProvade + ' provade)' : '')); return; }
    fel += g.utanPlats.length;
    console.log('✗ ' + adress + ' [' + g.signal + ']: ' + g.utanPlats.length + ' av ' + g.rader
      + ' rader UTAN plats för mellanled\n     ' + g.utanPlats.slice(0, 6).join(' · '));
  });
});
try { fs.unlinkSync(TMP); fs.unlinkSync(PRE_LAS); } catch(e){}

// Vokabulären är bevis-prövad: en post som inte träffar någon rubrik är gammal och ska bort.
console.log('\nLEGACY-VOKABULÄR (' + VOKABULAR.length + ' poster — mål: noll)');
VOKABULAR.forEach(v => {
  // Posten är befogad så länge NÅGON grupp bär metodnamnet utan flagga. Bär alla flaggan är
  // posten gammal — listan har gjort sitt och ska krympa.
  const traff = !!sedda[v.nyckel];
  if(traff) console.log('  · "' + v.nyckel + '" — drift kvar: ' + v.skal);
  else console.log('  ✓ "' + v.nyckel + '" — alla s\u00e5dana grupper b\u00e4r nu flaggan; posten kan tas bort');
});

fel += MP.granska();
// MOTPROVET MÅSTE HA MÄTT NÅGOT: utan en enda prövad genväg är benet överhoppat, inte grönt.
if(SABBA_GV && !genvagProvade){ fel++; console.log('\n✗ BENET --sabba-genvag ÖVERHOPPAT: inget mellanled att pröva på ' + Sidor.mellanledProv().join(', ') + ' — motprovet mätte ingenting'); }
else if(SABBA_GV) console.log('\n  --sabba-genvag: ' + genvagProvade + ' mellanled prövade med genvägen öppen');
console.log('\n' + grupper + ' grupper med mellanledskrav i DATAN'
  + (drift ? ' · ' + drift + ' med kravet bara i rubriken (drift)' : ' · ingen drift'));
console.log(fel ? '✗ MELLANLED-GRIND RÖD (' + fel + ')' : '✓ MELLANLED-GRIND GRÖN');
process.exit(fel ? 1 : 0);
