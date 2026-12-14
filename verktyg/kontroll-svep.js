/* kontroll-svep.js — mäter rutor OCH valrutnät (valrutnäten tillagda 2026-10-02) — KONTROLLERA FÅR INTE GE BORT FACIT (order 2026-09-30).

   En elev rapporterade det: svara på EN uppgift, tryck Kontrollera, och alla andra visas som fel
   med rätt svar utskrivet. Bladet är förbrukat efter första trycket.

   Värst drabbas det noggranna arbetssättet: vissa elever gör en uppgift i taget och trycker
   Kontrollera efter varje. Det är precis vad bladen ska tillåta.

   REGELN
     · Kontrollera rättar bara rutor eleven SVARAT i
     · Tomma rutor lämnas omarkerade — ingen färg, inget kryss
     · Facit visas bara för en ruta eleven svarat i, och först efter rättning
     · Den obesvarade rutan räknas ändå i nämnaren: uppgiften finns kvar att göra

   MÄTS SÅ: svara rätt på EN ruta, tryck Kontrollera, och räkna hur många TOMMA rutor som fick
   en markering eller ett facit. Allt över noll är brottet eleven såg.

   UPPGIFTSSIDORNA I NYTT FORMAT (Joachim 2026-12-08, punkt 5): varje moment, blad och variant ur sidans egna datafiler
   (verktyg/uppgiftssidor.js, samma lista som loggnings-, uppgift- och keypad-grinden), nivåerna upplåsta (preLas).
   Förr läste svepet bara Sidor.blad(), och de sidorna mättes inte alls. Sidor med egen bladkomponent utan MOMENTEN-
   karta (k3 d5 Problemlösning, ProbBlad) står utanför listan, som i de andra grindarna.

   KÖR:  node verktyg/kontroll-svep.js [--sida <delsträng>] [--sabba grid]
   Exit 1 när en tom ruta rättas. Ingen nätväg, ingen fil ändras. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const Sidor = require('./sidor');
const US = require('./uppgiftssidor');   // uppgiftssidorna i nytt format
const LAS_UPP = require('./niva-las-upp').snutt;   // nivåstegen upplåsta innan mätning
const NYTT = require('./niva-las-upp').nyttSnutt, NYTT_K = require('./niva-las-upp').NYTT_K;   // och efter "Nytt blad"
const MP = require('./matpunkt').skapa('kontroll-svep.js');   // V14
const args = process.argv.slice(2);
if(Sidor.lista(args, sidor())) process.exit(0);
const BARA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sida'));
const fileUrl = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');

const PROBE = `(function(){
  function synlig(el){ return !!el.offsetParent; }
  function status(i){
    var c = ' ' + (i.className || '') + ' ';
    return /\\s(correct|ak8-ok)\\s/.test(c) ? 'ratt' : /\\s(wrong|ak8-fel)\\s/.test(c) ? 'fel' : '';
  }
  function facitEl(root){
    return Array.prototype.filter.call(root.querySelectorAll('.ovn-fasit, .ak8-fasit'), synlig);
  }
  function kontrollKnapp(){
    return Array.prototype.slice.call(document.querySelectorAll('button'))
      .filter(function(b){ return /kontroll/i.test(b.textContent) && synlig(b); })[0];
  }

  var ut = { onerr: null, blad: [] };
  /* NIVÅRADEN: ett blad med steg visar bara det aktiva, och ett ostett steg är ett omätt
     blad. Svepet lägger till ett jobb per extra steg och frågar om knapparna på nytt per
     varv — bladet byggs om vid klick, så en hållen knapp är ett löst element. */
  function synligMount(){
    return Array.prototype.filter.call(document.querySelectorAll('.blad-mount'), function(e){ return !e.hidden && e.offsetParent; })[0]
        || Array.prototype.filter.call(document.querySelectorAll('.ovn-sheet'), function(e){ return !!e.offsetParent; })[0]
        || document.body;
  }
  /* Bara den DELADE raden vandras: bladet anmäler sina steg i data-nivaer. Se filhuvudet för
     mätningen bakom gränsen. */
  /* EGEN NIVÅRAD (2026-10-10): sjuans k2-kopior ritar nivåraden själva, utan data-nivaer, och deras
     nivå 2 mättes aldrig. Raden godtas därför också i en SYNLIG montering (.blad-mount) — aldrig i hela
     dokumentet: gränsen ovan kom av att knappar i ett DOLT blad gav "Lästal nivå 2" (ce75253). */
  function nivaKnappar(){
    var m = synligMount();
    var ark = m.querySelector('[data-nivaer]') || (m.matches && m.matches('[data-nivaer]') ? m : null)
           || (m !== document.body && m.classList && m.classList.contains('blad-mount') && m.querySelector('.niva-rad') ? m : null);
    return ark ? ark.querySelectorAll('.niva-rad .niva-btn') : [];
  }
  /* Stegen låses upp först — delad snutt, se verktyg/niva-las-upp.js. */
  ${LAS_UPP}
  ${NYTT}
  /* Uppgiftssidan i nytt format är ETT blad per adress (window.__KS_ETT_BLAD, satt av svepets pre): växeln (A, B,
     Föreläsning) klickas inte — A och B har egna adresser, och Föreläsning är inget blad. */
  var nav = window.__KS_ETT_BLAD ? [] : Array.prototype.slice.call(document.querySelectorAll('.blad-nav-btn, .blad-subnav-btn, .nr-rad'));
  var jobb = (nav.length ? nav : [null]).map(function(b){ return { knapp: b, niva: null }; });
  /* NYTT BLAD (2026-11-10): varje blad och steg m\u00e4ts ocks\u00e5 efter "Nytt blad" \u2014 ${NYTT_K} egna jobb, som vart
     och ett klickar fliken och steget p\u00e5 nytt och sedan trycker Nytt blad en g\u00e5ng. Bladet saknar knappen \u2192
     jobbet m\u00e4ter ingenting. */
  function kor(j){
    var b = j.knapp;
    var nivaNamn = (j.niva === null ? '' : ' niv\u00e5 ' + (j.niva + 1)) + (j.nytt ? ' nytt ' + j.nytt : '');
    if(b){ if(b.disabled) return; b.click(); }
    if(j.niva === null){
      if(!j.nytt){ var steg = nivaKnappar().length; for(var n = 1; n < steg; n++) jobb.push({ knapp: b, niva: n }); }
      else { var n0 = nivaKnappar()[0]; if(n0 && !n0.disabled) n0.click(); }   // ett tidigare jobb kan ha lämnat ett annat steg framme
    } else {
      var nb = nivaKnappar()[j.niva]; if(!nb || nb.disabled) return; nb.click();
    }
    if(j.nytt){ if(!nyttKlick(synligMount())) return; }
    else for(var nk = 1; nk <= ${NYTT_K}; nk++) jobb.push({ knapp: b, niva: j.niva, nytt: nk });
    /* Den SYNLIGA monteringen (2026-12-08): uppgiftssidorna i nytt format ritar A och B, och den första .ovn-sheet är
       då ofta den dolda — förr mättes ingenting där. På de äldre sidorna är den första synliga densamma som förut. */
    var mount = synligMount();
    var rutor = Array.prototype.filter.call(mount.querySelectorAll('input.ovn-in, input.ak8-in'), synlig)
      .filter(function(i){ return !i.disabled && !i.readOnly; });
    // Valrutnäten mäts med samma regel som rutorna. Ett blad som BARA har rutnät mättes förut
    // inte alls — det föll ur på raden nedan.
    var grids = Array.prototype.filter.call(
      mount.querySelectorAll('.ovn-val-grid, .tl-valgrid, .val-rad, .ovn-flerval-grid, .valruta-grid'), synlig);   // valruta-grid: bladkärnan b (2026-12-08)
    // UPPSTÄLLNINGAR (radtyp 'uppstallning'): uppställningen är EN enhet, som mellanledet. En helt
    // tom uppställning är obesvarad — ingen av dess rutor får markeras. Rutorna bär inte .ovn-in och
    // står därför utanför listan ovan; utan det här mätte svepet runt raden.
    var uppst = Array.prototype.filter.call(mount.querySelectorAll('.ovn-uppst'), synlig);
    if(!rutor.length && !grids.length && !uppst.length) return;
    // Vilka rutnät är OBESVARADE när vi trycker? Dem får rättningen inte markera.
    /* Ett blad med BARA valrutnät (Välja metod, typvalet; 2026-12-08): ett rutnät besvaras i stället för en ruta —
       dess första knapp klickas. Om svaret är rätt spelar ingen roll; provet gäller de andra rutnäten. */
    if(!rutor.length && grids.length){ var g0 = grids.filter(function(g){ return !g.querySelector('.is-vald, .selected'); })[0];
      var k0 = g0 && Array.prototype.filter.call(g0.querySelectorAll('button'), synlig)[0]; if(k0) k0.click(); }
    var gridsUtanVal = grids.filter(function(g){ return !g.querySelector('.is-vald, .selected'); });

    // EN ruta besvaras; resten lämnas tomma. Finns facit i DOM skrivs det rätta svaret, annars
    // en etta — provet gäller de ANDRA rutorna, och om det besvarade är rätt eller fel spelar
    // ingen roll för dem. Utan reserven testades åttans blad aldrig: deras facit bor i radens
    // data, inte i ett attribut, så ingen ruta besvarades och provet mätte ingenting.
    var mal = rutor.filter(function(i){ return i.getAttribute('data-svar') || i.getAttribute('data-visa'); })[0] || rutor[0] || null;
    var svarad = mal;
    if(mal){
      mal.focus(); mal.dispatchEvent(new Event('focusin', { bubbles: true }));
      mal.value = mal.getAttribute('data-svar') || mal.getAttribute('data-visa') || '1';
      mal.dispatchEvent(new Event('input', { bubbles: true }));
    }
    var kn = kontrollKnapp();
    if(!kn){ ut.blad.push({ blad: (b ? b.textContent.trim() : '(enda)') + nivaNamn, fel: 'ingen Kontrollera-knapp' }); return; }
    var facitFore = facitEl(mount).length;
    kn.click();
    if(window.__KS_SABBA === 'grid') mount.querySelectorAll('.valruta-btn').forEach(function(x){ x.classList.add('wrong'); });   // --sabba grid

    var tomma = rutor.filter(function(i){ return i !== svarad && String(i.value).trim() === ''; });
    var markerade = tomma.filter(function(i){ return status(i) !== ''; });
    var facitEfter = facitEl(mount);
    // facit som hör till en TOM ruta
    var facitPaTom = facitEfter.filter(function(f){
      var rad = f.parentElement;
      // Radens första SYNLIGA ruta (2026-11-10): ett dolt led bakom "+ led" står först i Heltal och bråk,
      // och det är ingen ruta eleven lämnat tom.
      var i = rad && Array.prototype.filter.call(rad.querySelectorAll('input.ovn-in, input.ak8-in'), synlig)[0];
      return i && String(i.value).trim() === '';
    });
    // Ett obesvarat rutnät som fått correct/wrong pekar ut svaret. Vi räknar rutnäten, inte
    // knapparna: ett rutnät med en grön knapp har gett bort sin uppgift, hur många knappar det
    // än har.
    var valUtanVal = gridsUtanVal.filter(function(g){ return g.querySelector('.correct, .wrong'); });
    var uppstMarkerade = 0;
    uppst.forEach(function(u){
      var c = Array.prototype.slice.call(u.querySelectorAll('.mult-upp-ans'));
      if(c.every(function(i){ return String(i.value).trim() === ''; }))
        uppstMarkerade += c.filter(function(i){ return status(i) !== ''; }).length
          + (u.nextElementSibling && u.nextElementSibling.classList.contains('ovn-mark') ? 1 : 0);
    });
    ut.blad.push({
      blad: (b ? b.textContent.trim() : '(enda)') + nivaNamn,
      rutor: rutor.length, tomma: tomma.length,
      markerade: markerade.length,
      facitPaTom: facitPaTom.length,
      valRutnat: grids.length, valObesvarade: gridsUtanVal.length, valUtanVal: valUtanVal.length,
      uppst: uppst.length, uppstMarkerade: uppstMarkerade,
      valExempel: valUtanVal.slice(0, 2).map(function(g){
        var k = g.querySelector('.correct');
        return (k ? k.textContent.trim().slice(0, 14) : '?') + ' markerad utan val';
      }),
      svaradStatus: svarad ? status(svarad) : '(ingen ruta med facit)',
      exempel: facitPaTom.slice(0, 2).map(function(f){ return f.textContent.replace(/\\s+/g, ' ').trim().slice(0, 34); })
    });
  }
  /* length läses varje varv: nivåjobben läggs till medan listan betas av. */
  for(var ji = 0; ji < jobb.length; ji++) kor(jobb[ji]);
  ut.onerr = window.__onerr || null;
  return ut;
})()`;

// Bladsidorna i alla tre årskurserna.
// Sidmängden bor i verktyg/sidor.js — EN upptäckare för alla svep (V9). Här låg förut en
// ordagrann kopia av samma readdir-funktion; fyra verktyg bar var sin.
function sidor(){ return Sidor.blad().concat(nyaFiler()); }
// Uppgiftssidorna i nytt format: varje moment, blad och variant (adressen med ?moment=…&blad=…) och deras filer.
function nyaAdresser(){ return US.sidor(); }
function nyaFiler(){ return nyaAdresser().map(a => a.split('?')[0]).filter((f, i, a) => a.indexOf(f) === i); }

const TMP = path.join(os.tmpdir(), 'kontrollsvep-' + process.pid + '.js');
fs.writeFileSync(TMP, PROBE);
let fel = 0, blad = 0, sidorMatta = 0;
const perArskurs = {};
console.log('KONTROLL-SVEP — en obesvarad ruta är inte fel\n');
/* REPETITIONSPROVET (2026-12-05) har ingen Kontrollera: det rättas vid "Avsluta provet". Samma fråga ställs dit
   (verktyg/repprov-sidprob.js, läge 'kontroll'): bara uppgift 1 besvaras, provet avslutas, och ingen tom ruta får
   en markering eller ett facit — och bara den besvarade uppgiften loggas. */
const RP = require('./repprov-sidprob');
function kontrolleraProv(sida){
  const pf = path.join(os.tmpdir(), 'kontrollsvep-rp-' + process.pid + '.js'), pre = path.join(os.tmpdir(), 'kontrollsvep-rppre-' + process.pid + '.js');
  fs.writeFileSync(pf, RP.probe('kontroll')); fs.writeFileSync(pre, RP.PRE);
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, sida)), pf, '--pre', pre,
                               '--vanta-pa', 'laddad', '--timeout', '120000'].concat(RP.VYPORT), { encoding: 'utf8', timeout: 180000 });
  let u = null; try { u = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  try { fs.unlinkSync(pf); fs.unlinkSync(pre); } catch(e){}
  if(!u || u.rutor == null){ fel++; console.log('✗ ' + sida + ': inget svar' + (u && u.fel && u.fel.length ? ' — ' + u.fel.join(' ; ') : '')); return; }
  sidorMatta++;
  const brott = (u.fel || []).slice();
  if(u.onerr && u.onerr.length) brott.push('JS-fel ' + u.onerr.join(' | '));
  if(u.markerade) brott.push(u.markerade + ' tomma rutor markerade');
  if(u.facitPaTom) brott.push(u.facitPaTom + ' uppgifter fick ny text (facit?) efter avslut');
  if(u.loggat !== 1) brott.push('en besvarad uppgift men ' + u.loggat + ' loggade');
  MP.rakna(sida, 1); blad++;
  MP.varde(sida, 'prov', { rutor: u.rutor, tomma: u.tomma, markerade: u.markerade, facitPaTom: u.facitPaTom });
  fel += brott.length;
  console.log((brott.length ? '✗ ' : '✓ ') + sida.replace(/\/index\.html$/, '') + ' · prov (' + u.rutor + ' rutor, ' + u.tomma
    + ' lämnades tomma, avslutat; ' + u.loggat + ' uppgift loggad)' + (brott.length ? '\n     ' + brott.concat(u.exempel || []).join('\n     ') : ''));
}
Sidor.blad().forEach(sida => {   // de äldre bladsidorna; uppgiftssidorna i nytt format mäts per adress nedan
  if(BARA && sida.indexOf(BARA) < 0) return;
  MP.forsok(sida);
  if(RP.ar(ROOT, sida)){ kontrolleraProv(sida); return; }
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, sida)), TMP,
                               '--vanta-pa', 'blad', '--timeout', '60000'], { encoding: 'utf8', timeout: 120000 });
  let u = null;
  try { u = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  if(!u){ console.log('? ' + sida + ': inget svar'); return; }
  sidorMatta++;
  const ar = sida.slice(0, 3);
  perArskurs[ar] = perArskurs[ar] || { blad: 0, trasiga: 0 };
  if(u.onerr && u.onerr.length){ fel++; console.log('✗ ' + sida + ': JS-fel ' + u.onerr.join(' | ')); }
  MP.rakna(sida, (u.blad || []).length);
  (u.blad || []).forEach(x => {
    blad++; perArskurs[ar].blad++;
    // V11 vaktar de värden ett BESKED vilar på. Ger proben inget besked — "ingen Kontrollera-
    // knapp" — finns inget att vakta, och grinden säger det högt med ett ?. Anmälan står därför
    // EFTER den returen. (Nian har nio sådana sidor: drill- och provsidor som svepet öppnar men
    // inte kan döma. Ingen av dem är en bladsida, så V14 kräver dem inte heller.)
    if(x.fel){ console.log('? ' + sida + ' · ' + x.blad + ': ' + x.fel); return; }
    MP.varde(sida, x.blad, { rutor: x.rutor, tomma: x.tomma, markerade: x.markerade,
                             facitPaTom: x.facitPaTom, valRutnat: x.valRutnat, valUtanVal: x.valUtanVal });
    const brott = x.markerade + x.facitPaTom + (x.valUtanVal || 0) + (x.uppstMarkerade || 0);
    if(!brott){
      console.log('✓ ' + sida.replace(/\/index\.html$/, '') + ' · ' + x.blad
        + ' (' + x.rutor + ' rutor, ' + x.tomma + ' lämnades tomma'
        + (x.valRutnat ? ', ' + x.valRutnat + ' valrutnät varav ' + x.valObesvarade + ' obesvarade' : '')
        + (x.uppst ? ', ' + x.uppst + ' obesvarade uppställningar' : '') + ')');
      return;
    }
    fel += brott; perArskurs[ar].trasiga++;
    console.log('✗ ' + sida.replace(/\/index\.html$/, '') + ' · ' + x.blad
      + ': ' + x.markerade + ' tomma rutor markerade, ' + x.facitPaTom + ' fick facit'
      + (x.valUtanVal ? ', ' + x.valUtanVal + ' obesvarade valrutnät markerade' : '')
      + (x.uppstMarkerade ? ', ' + x.uppstMarkerade + ' markeringar i obesvarade uppställningar' : '')
      + (x.exempel.length ? '\n     ' + x.exempel.join(' | ') : '')
      + ((x.valExempel && x.valExempel.length) ? '\n     ' + x.valExempel.join(' | ') : ''));
  });
});
/* UPPGIFTSSIDORNA I NYTT FORMAT: en adress per moment, blad och variant. Mätpunkten heter "<adress> @1366x768" — V14
   läser sidorna i nytt format på det namnet (verktyg/matpunkt.js). */
/* --sabba grid: varje valruta märks fel vid Kontrollera, också i obesvarade rutnät — svepet ska fälla. */
const SABBA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sabba'));
const PRE_NY = US.preLas('window.__KS_ETT_BLAD = true;' + (SABBA ? ' window.__KS_SABBA = ' + JSON.stringify(SABBA) + ';' : ''));
nyaAdresser().forEach(adr => {
  if(BARA && adr.indexOf(BARA) < 0) return;
  const nyckel = adr + ' @1366x768', fil = adr.split('?')[0], fraga = adr.slice(fil.length);
  MP.forsok(nyckel);
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, fil)) + fraga, TMP, '--pre', PRE_NY,
                               '--vanta-pa', 'laddad', '--viewport', '1366x768', '--timeout', '60000'], { encoding: 'utf8', timeout: 120000 });
  let u = null;
  try { u = JSON.parse((r.stdout || '').trim().split('\n').filter(l => l.trim().startsWith('{')).pop()); } catch(e){}
  if(!u){ fel++; console.log('✗ ' + adr + ': inget svar'); return; }
  sidorMatta++;
  const ar = adr.slice(0, 3);
  perArskurs[ar] = perArskurs[ar] || { blad: 0, trasiga: 0 };
  if(u.onerr && u.onerr.length){ fel++; console.log('✗ ' + adr + ': JS-fel ' + u.onerr.join(' | ')); }
  MP.rakna(nyckel, (u.blad || []).filter(x => !x.fel).length);
  (u.blad || []).forEach(x => {
    if(x.fel){ console.log('? ' + adr + ' · ' + x.blad + ': ' + x.fel); return; }
    blad++; perArskurs[ar].blad++;
    MP.varde(nyckel, x.blad, { rutor: x.rutor, tomma: x.tomma, markerade: x.markerade,
                               facitPaTom: x.facitPaTom, valRutnat: x.valRutnat, valUtanVal: x.valUtanVal });
    const brott = x.markerade + x.facitPaTom + (x.valUtanVal || 0) + (x.uppstMarkerade || 0);
    if(brott){ fel += brott; perArskurs[ar].trasiga++; }
    console.log((brott ? '✗ ' : '✓ ') + adr + (x.blad === '(enda)' ? '' : ' · ' + x.blad)
      + ' (' + x.rutor + ' rutor, ' + x.tomma + ' lämnades tomma'
      + (x.valRutnat ? ', ' + x.valRutnat + ' valrutnät varav ' + x.valObesvarade + ' obesvarade' : '') + ')'
      + (brott ? ': ' + x.markerade + ' tomma rutor markerade, ' + x.facitPaTom + ' fick facit'
        + (x.valUtanVal ? ', ' + x.valUtanVal + ' obesvarade valrutnät markerade' : '')
        + (x.uppstMarkerade ? ', ' + x.uppstMarkerade + ' markeringar i obesvarade uppställningar' : '')
        + (x.exempel.length ? '\n     ' + x.exempel.join(' | ') : '') : ''));
  });
});
try { fs.unlinkSync(PRE_NY); } catch(e){}
try { fs.unlinkSync(TMP); } catch(e){}

console.log('\nPER ÅRSKURS');
Object.keys(perArskurs).sort().forEach(a => {
  const p = perArskurs[a];
  console.log('  ' + a + ': ' + p.blad + ' blad, ' + p.trasiga + ' ger bort facit');
});
fel += MP.granska();   // V14: en sida i listan måste ge minst en mätpunkt
console.log('\n' + (fel ? '✗ KONTROLL-SVEP RÖTT (' + fel + ')' : '✓ KONTROLL-SVEP GRÖNT')
  + ' · ' + blad + ' blad på ' + sidorMatta + ' sidor');
process.exit(fel ? 1 : 0);
