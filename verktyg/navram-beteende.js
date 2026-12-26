/* navram-beteende.js — RAMEN SKA BETE SIG RÄTT, inte bara se rätt ut (order 2026-10-04).
 *
 * VARFÖR GRINDEN FINNS. Fyra fel slank förbi alla befintliga vakter, för de mäter STRUKTUR: att
 * knappar finns, att rutor går att rätta, att keypaden är tänd. Ingen mätte vad som HÄNDER när man
 * klickar. De två felen den här grinden fångar:
 *
 *   1. EN VARIANT SOM INTE BYTER NÅGOT. Klick på "Blad 2" valde bladet men stannade på blad 1,
 *      för delegeringen letade underflikar på synlighet och raden var redan gömd. Utifrån ser det
 *      ut som "det nya visas inte / det gamla står kvar". Strukturellt var allt rätt: knappen
 *      fanns, var klickbar och hade en handler.
 *   2. EN NIVÅRAD SOM INTE SPEGLAR DATAN. Raden får sitt antal ur sidans data; ritar den ett fast
 *      antal leder knappar in i tomhet.
 *
 * MÄTS SÅ:
 *   BEN A  För varje variant: klicka, och kräv att EXAKT EN arbetsyta är synlig.
 *   BEN B  Inom en grupp måste varianterna visa OLIKA arbetsytor. Två varianter som landar på
 *          samma yta är precis felet ovan — och det är det enda sättet att se det, eftersom båda
 *          klicken "lyckas" strukturellt. (Rutantal duger INTE som identitet: Beräkna blad 1 och
 *          blad 2 har båda 18 rutor, och på det byggde jag först ett falskt bevis.)
 *   BEN D  Varje variant är nåbar med ETT klick: ingen ligger gömd i en hopfälld grupp.
 *   BEN E  Efter klicket sitter markeringen (is-on) på den klickade varianten och ingen annan.
 *   BEN C  Antalet ritade .niva-btn = det antal ramen fick ur datan (window.__NAVRAM), där 0 och
 *          1 betyder ingen rad alls.
 *   BEN F  EN FLIK HAMNAR ALDRIG UNDER EN ANNAN FLIK (Joachim 2026-10-31). Har spalten flikar med
 *          rubrik får ingen rad ligga rubriklös bredvid dem — den ser ut att höra till fliken
 *          ovanför (d3: "Multiplikation med parentes" under "Minus eller plus framför parentes").
 *          Och på en sida med underflikar är varje flik en egen rubrik.
 *   BEN G  TILLBAKALÄNKARNA, på varje nivå och i varje flik: efter varje klick prövas varje synlig
 *          länk i sidhuvudet och brödsmulan. Målet ska finnas och ligga ovanför sidan (aldrig i
 *          sidans egen mapp eller under den), och "← Alla delkapitel" ska leda till en sida som
 *          listar just det här delkapitlet.
 *
 * KÖR:  node verktyg/navram-beteende.js [--sida <delsträng>] [--lista]
 *       --sabba delegering  låter varje variant peka på FÖRSTA ytan → BEN B måste fälla
 *       --sabba nivarad     ritar en extra nivåknapp → BEN C måste fälla
 *       --sabba tvaklick    fäller ihop en grupp → BEN D måste fälla
 *       --sabba markering   flyttar markeringen till en annan rad → BEN E måste fälla
 *       --sabba flikplatt   tar rubriken från spaltens sista flik → BEN F måste fälla
 *       --sabba tillbaka    pekar om "← Alla delkapitel" efter första klicket → BEN G måste fälla
 * Exit 1 vid brott. Ingen nätväg, ingen fil ändras. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const Sidor = require('./sidor');
const MP = require('./matpunkt').skapa('navram-beteende.js');
const args = process.argv.slice(2);
/* UPPGIFTSSIDORNA I NYTT FORMAT (sidlist-grind, Joachim 2026-12-24): varje uppgift.html öppnas EN gång (sidans första
   moment och blad, spärren upplåst, 1366 × 768). Ramen hör till filen, inte till adressen; uppgiftssidan har ingen ram —
   bladväxeln mäts av flik-grind.js — och frånvaron bevisas här som på de andra sidorna utan ram (V14). */
const US = require('./uppgiftssidor'), UPPG_FILER = US.filer();
if(Sidor.lista(args, Sidor.blad().concat(UPPG_FILER))) process.exit(0);
const BARA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sida'));
const SABBA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sabba'));
const fileUrl = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');

const PROBE = `(function(){
  var SABBA = ${JSON.stringify(SABBA)};
  var ut = { onerr: window.__onerr || null, harRam: !!document.querySelector('.nr-lager'),
             grupper: [], brott: [], noter: [] };
  if(!ut.harRam) return ut;

  function synlig(e){ return !!(e && e.offsetParent); }
  /* ARBETSYTAN: det element som bär uppgifterna. Tre släkten finns — sjuans/åttans ark
     (#sheet-*), plugg-sidans dokumentyta (#plugg-aktivt) och bladmounten. Identiteten är
     ELEMENTETS id plus dess rubrik, aldrig rutantalet: två olika blad kan ha lika många rutor. */
  function synligaYtor(){
    var ark = Array.prototype.filter.call(document.querySelectorAll('[id^="sheet-"]'), synlig);
    if(ark.length) return ark.map(function(e){
      var h = e.querySelector('h2, h3');
      return e.id + '/' + (h ? h.textContent.replace(/\\s+/g, ' ').trim().slice(0, 40) : '');
    });
    var pa = document.getElementById('plugg-aktivt');
    if(synlig(pa)){
      var ph = pa.querySelector('h2, h3');
      return ['plugg-aktivt/' + (ph ? ph.textContent.replace(/\\s+/g, ' ').trim().slice(0, 40) : '')];
    }
    return Array.prototype.filter.call(document.querySelectorAll('.blad-mount'), synlig)
      .map(function(e){ return e.id; });
  }

  if(SABBA === 'nivarad'){
    // En extra nivåknapp → BEN C måste fälla.
    var vard = document.querySelector('.niva-rad-vard');
    if(vard){
      var r = vard.querySelector('.niva-rad') || vard.appendChild(document.createElement('div'));
      r.className = 'niva-rad';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'niva-btn'; b.dataset.niva = '1'; b.textContent = 'Niv\\u00e5 1';
      r.appendChild(b);
      ut.noter.push('SABBA: la en extra niv\\u00e5knapp');
    }
    /* Finns ingen ram-rad på sidan saboteras BLADETS rad i stället — annars kan provet bara
       fälla på en av de två platserna, och då bevisar det inte att båda mäts. */
    var ark = document.querySelector('[data-nivaer] .niva-rad');
    if(ark){
      var b2 = document.createElement('button');
      b2.type = 'button'; b2.className = 'niva-btn'; b2.dataset.niva = '9';
      b2.textContent = 'Niv\\u00e5 9';
      ark.appendChild(b2);
      ut.noter.push('SABBA: la en extra niv\\u00e5knapp i BLADETS rad');
    }
  }

  // ── BEN C: nivåraden speglar datan ──────────────────────────────────────────────────────
  var anmalt = window.__NAVRAM || null;
  /* RAMENS rad mäts mot ramens data. Ett BLAD kan bära en egen rad ur sin egen data (stegen
     hör till bladet — nyckeln är <prefix>_naddNiva<n>_<bladId>), och den hör inte hit: en
     räkning av alla .niva-btn på sidan blandade ihop de två och fällde en korrekt sida. */
  var ramVard = document.querySelector('.niva-rad-vard');
  var ritade = ramVard ? ramVard.querySelectorAll('.niva-btn').length
                       : document.querySelectorAll('.niva-btn').length;
  /* BLADETS egen rad: antalet knappar ska vara exakt det antal steg bladet anmäler i
     data-nivaer, och ett steg ritas aldrig som en ensam knapp. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-nivaer]'), function(ark){
    var vantat = parseInt(ark.getAttribute('data-nivaer'), 10);
    var egna = ark.querySelectorAll('.niva-rad .niva-btn').length;
    var bor = vantat >= 2 ? vantat : 0;
    if(egna !== bor){
      ut.brott.push('BLADETS NIVARAD SPEGLAR INTE DATAN: ' + egna + ' knappar ritade i bladet, '
        + 'men datan ger ' + vantat + ' steg = ' + bor + ' knappar');
    }
  });
  ut.niva = { anmaltAntal: anmalt ? anmalt.nivaAntal : null,
              forvantade: anmalt ? anmalt.forvantadeNivaknappar : null, ritade: ritade };
  if(!anmalt){
    ut.brott.push('NIVARAD OMATBAR: ramen anmalde inget nivaantal (window.__NAVRAM saknas) - da kan grinden inte avgora om raden speglar datan');
  } else if(ritade !== anmalt.forvantadeNivaknappar){
    ut.brott.push('NIVARAD SPEGLAR INTE DATAN: ' + ritade + ' nivaknappar ritade, men datan ger '
      + anmalt.nivaAntal + ' niva(er) = ' + anmalt.forvantadeNivaknappar + ' knappar');
  }

  // ── BEN A+B: varje variant byter yta, och varianterna i en grupp visar OLIKA ytor ────────
  var huvud = Array.prototype.slice.call(document.querySelectorAll('.nr-huvud'));
  var uppg = huvud.filter(function(h){
    var hh = h.querySelector('.nr-huvud-h');
    return hh && /Uppgifter/.test(hh.textContent);
  })[0];
  if(!uppg){ ut.brott.push('INGEN UPPGIFTER-RUBRIK att prova'); aterstall(); return ut; }

  // ── BEN F: en flik hamnar aldrig under en annan flik ───────────────────────────────────
  if(SABBA === 'flikplatt'){
    var sista = Array.prototype.slice.call(uppg.querySelectorAll('.nr-grp')).filter(function(g){ return g.querySelector('.nr-grp-h'); }).pop();
    if(sista){
      sista.removeChild(sista.querySelector('.nr-grp-h'));
      sista.classList.remove('nr-grp-fast'); sista.classList.add('nr-grp-platt', 'is-open');
      ut.noter.push('SABBA: tog rubriken fr\\u00e5n spaltens sista flik');
    }
  }
  var spaltGrp = Array.prototype.slice.call(uppg.querySelectorAll('.nr-grp'));
  var medRubrik = spaltGrp.filter(function(g){ return g.querySelector('.nr-grp-h'); });
  var rubrikText = function(g){ return g.querySelector('.nr-grp-h').textContent.replace(/[\\s\\u25be\\u25b8]+/g, ' ').trim(); };
  if(medRubrik.length){
    spaltGrp.forEach(function(g, gi){
      if(g.querySelector('.nr-grp-h')) return;
      var ovan = spaltGrp.slice(0, gi).filter(function(x){ return x.querySelector('.nr-grp-h'); }).pop();
      var rader = Array.prototype.map.call(g.querySelectorAll('.nr-rad'), function(r){ return r.textContent.replace(/\\s+/g, ' ').trim().slice(0, 32); });
      ut.brott.push('FLIK UNDER ANNAN FLIK: "' + rader.join('", "') + '" saknar egen rubrik och ligger '
        + (ovan ? 'under "' + rubrikText(ovan) + '"' : 'rubriklöst bland flikarna') + ' — varje flik ska vara en egen rubrik');
    });
  }
  /* Sidor med underflikar: varje flik (bladnav-knapp) ska stå som egen rubrik i spalten. */
  if(document.querySelector('.blad-subnav')){
    var rubriker = medRubrik.map(rubrikText);
    Array.prototype.forEach.call(document.querySelectorAll('#blad-nav .blad-nav-btn'), function(b){
      var t = b.textContent.replace(/\\s+/g, ' ').trim().replace(/^\\d+/, '');
      if(rubriker.indexOf(t) < 0) ut.brott.push('FLIKEN "' + t + '" HAR INGEN EGEN RUBRIK i spalten');
    });
  }

  // ── BEN G: tillbakalänkarna, mätta efter varje klick (node prövar målen) ────────────────
  ut.lankar = [];
  function samlaLankar(var_){
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function(a){
      if(!synlig(a)) return;
      /* Tillbakalänkar: brödsmulan och varje länk som börjar med en vänsterpil ("← Alla
         delkapitel"). Klassen räcker inte: plugg-sidans "Var står jag? … →" är en .hero-back som
         leder framåt, till kunskapsläget. */
      if(!(a.matches('.nav-crumbs a') || /^\\s*\\u2190/.test(a.textContent))) return;
      ut.lankar.push({ efter: var_, text: a.textContent.replace(/\\s+/g, ' ').trim().slice(0, 32), href: a.href,
                       alla: /Alla delkapitel/i.test(a.textContent) });
    });
  }
  samlaLankar('(start)');

  /* BEN D — ETT KLICK RÄCKER. Mäts FÖRE någon grupprubrik klickats: är varianten gömd i en
     hopfälld grupp måste eleven fälla ut den först, och då är ett byte två klick. */
  var allaRader = Array.prototype.slice.call(uppg.querySelectorAll('.nr-rad'));
  if(SABBA === 'tvaklick'){
    /* Sabotaget SKAPAR felet i st\u00e4llet f\u00f6r att leta upp det: efter r\u00e4ttelsen finns ingen
       en-variantgrupp kvar att f\u00e4lla ihop, och ett motprov som inte kan f\u00e4lla bevisar ingenting.
       H\u00e4r byggs precis det som var fel \u2014 en grupp med EN variant, hopf\u00e4lld. */
    var v0 = uppg.querySelector('.nr-rad:not([disabled])');
    if(v0){
      var ny = document.createElement('div'); ny.className = 'nr-grp';
      var h0 = document.createElement('div'); h0.className = 'nr-grp-h'; h0.textContent = 'Sabbad grupp';
      var kropp = document.createElement('div'); kropp.className = 'nr-grp-body'; kropp.hidden = true;
      /* SYSKON till den yttersta gruppen, aldrig inuti den: .nr-grp.is-open .nr-grp-body är
         en ättlingsregel och hade satt display:block även på en nästlad hopfälld kropp. */
      var topp = v0.closest('.nr-grp') || v0;
      topp.parentNode.insertBefore(ny, topp);
      kropp.appendChild(v0); ny.appendChild(h0); ny.appendChild(kropp);
      ut.noter.push('SABBA: la en variant i en hopf\u00e4lld grupp med EN variant');
    }
  }
  /* GÄLLER GRUPPEN MED EN VARIANT. Har gruppen FLERA varianter är dragspelet avsikten: öppna
     området, välj dokument. Joachims krav gällde den grupp som bara har ETT blad — där finns inget
     att välja mellan, och utfällningen är ett steg utan innehåll. Mätt: utan den här gränsen fällde
     benet 27 äkta flervariantgrupper på fyra sidor. */
  allaRader.forEach(function(v){
    if(v.disabled) return;
    var grp = v.closest('.nr-grp');
    var syskon = grp ? grp.querySelectorAll('.nr-rad').length : 1;
    if(syskon > 1) return;
    if(!synlig(v)){
      ut.brott.push('KRAVER TVA KLICK: "' + v.textContent.replace(/\s+/g, ' ').trim().slice(0, 28)
        + '" ligger gomd i en hopfalld grupp — ett byte ska kosta ETT klick');
    }
  });

  var gr = Array.prototype.slice.call(uppg.querySelectorAll('.nr-grp'));
  gr.forEach(function(g, gi){
    var gh = g.querySelector('.nr-grp-h');
    if(gh) gh.click();
    var namn = gh ? gh.textContent.replace(/[\\s\\u25be\\u25b8]+/g, ' ').trim() : '(rubrikl\\u00f6s)';
    var varianter = Array.prototype.slice.call(g.querySelectorAll('.nr-rad'));
    var sedda = {}, rad = { grupp: namn, varianter: [] };

    varianter.forEach(function(v, vi){
      if(v.disabled){ rad.varianter.push({ titel: v.textContent.trim().slice(0, 28), kommer: true }); return; }
      if(SABBA === 'delegering' && vi > 0){
        // Peka varianten på FÖRSTA varianten → två varianter landar på samma yta.
        varianter[0].click();
        ut.noter.push('SABBA: variant ' + (vi + 1) + ' i "' + namn + '" pekar pa den forsta');
      } else {
        v.click();
      }
      var ytor = synligaYtor();
      var titel = v.textContent.replace(/\\s+/g, ' ').trim().slice(0, 28);
      rad.varianter.push({ titel: titel, ytor: ytor.length, yta: ytor[0] || '(ingen)' });
      if(SABBA === 'tillbaka' && !ut.sabbadTillbaka){
        var hb = document.querySelector('.hero-back');
        if(hb){ hb.setAttribute('href', '../../index.html'); ut.sabbadTillbaka = true; ut.noter.push('SABBA: "' + hb.textContent.trim() + '" pekar om efter klick p\\u00e5 "' + titel + '"'); }
      }
      samlaLankar(namn + ' / ' + titel);

      if(ytor.length !== 1){
        ut.brott.push('EJ EXAKT EN YTA: "' + namn + ' / ' + titel + '" visar ' + ytor.length
          + ' arbetsytor' + (ytor.length > 1 ? ' samtidigt (' + ytor.slice(0, 3).join(' + ') + ')' : ''));
      }
      /* BEN E — MARKERINGEN FÖLJER BLADET. Efter klicket ska is-on sitta på den klickade
         varianten och ingen annan. En markering som pekar på något annat än det som visas är
         värre än ingen alls: den säger att eleven är någon annanstans än hon är. */
      if(SABBA === 'markering' && vi === 0 && varianter.length > 1){
        v.classList.remove('is-on'); varianter[1].classList.add('is-on');
        ut.noter.push('SABBA: flyttade markeringen till en annan rad');
      }
      if(SABBA !== 'delegering'){
        var markerade = Array.prototype.slice.call(uppg.querySelectorAll('.nr-rad.is-on'));
        if(markerade.length !== 1 || markerade[0] !== v){
          ut.brott.push('MARKERINGEN FOLJER INTE BLADET: efter klick pa "' + titel + '" ar '
            + (markerade.length === 0 ? 'ingen rad markerad'
               : markerade.length > 1 ? markerade.length + ' rader markerade'
               : '"' + markerade[0].textContent.replace(/\s+/g, ' ').trim().slice(0, 28) + '" markerad'));
        }
      }
      var nyckel = ytor[0] || '(ingen)';
      if(sedda[nyckel] !== undefined){
        ut.brott.push('TVA VARIANTER, SAMMA YTA: "' + namn + '" — "' + sedda[nyckel] + '" och "'
          + titel + '" landar bada pa ' + nyckel + ' (klicket byter ingenting)');
      }
      sedda[nyckel] = titel;
    });
    ut.grupper.push(rad);
  });

  function aterstall(){}
  return ut;
})()`;

/* MIGRERADE SIDOR — MÅSTE ha ramen. Utan listan var en migrerad sida som TAPPAT ramen bara "utan-ram"
   (utanför grindens område) → grönt. Nu är frånvaro ett brott. Ny migrerad sida → en rad här. */
const MASTE_HA_RAM = [
  // ak7/k1/d1-positionssystem: i nytt format sedan 2026-12-06 (momentsida-grind och uppgift-grind mäter den).
  // ak7/k1/d2-fyraraknesatt: likaså sedan 2026-12-07 (nattens order punkt 3).
  // ak7/k1/d3-negativa-tal: likaså sedan 2026-12-07 (nattens order punkt 4).
  // ak7/k1/d4-brak-decimal: likaså sedan 2026-12-08 (nattens order punkt 5).
  'ak7/k1/d5-tiopotenser', 'ak7/k1/d6-multiplikation', 'ak7/k1/d7-division', 'ak7/k1/d8-avrundning',
  'ak7/k1/d10-pluggtillprov', 'ak8/k2/d1-algebraiska-uttryck', 'ak8/k2/d3-parentes',
  // ak7/k2/d1-andel-antal och ak7/k2/d2-byta-form: i nytt format sedan 2026-12-23 (Bråk d1 och d2 i k1-formatet).
  // ak7/k2/d3-forlanga-forkorta: likaså sedan 2026-12-23 (Bråk d3 i k1-formatet).
  // ak7/k2/d4-jamfora-brak: likaså sedan 2026-12-23 (Bråk d4 i k1-formatet).
  // ak7/k2/d5-addsub-brak: likaså sedan 2026-12-23 (Bråk d5 i k1-formatet).
  // ak7/k2/d6-multiplikation-brak: likaså sedan 2026-12-23 (Bråk d6 i k1-formatet).
  // ak7/k2/d7-division-brak: likaså sedan 2026-12-24 (Bråk d7 i k1-formatet).
  // ak7/k3/d4-ekvationer: likaså sedan 2026-12-26 (Ekvationer d4 i k1-formatet).
];

/* BEN G i node: länkarna sidan samlade efter varje klick. Målet ska finnas, ligga ovanför sidans
   mapp, och "← Alla delkapitel" ska leda till en sida som listar delkapitlet (dess mappnamn står
   i målets källa). En länk som är fel efter EN variant räcker för brott — felet anmält per variant. */
function provaLankar(sida, lankar){
  const brott = [], sidMapp = path.dirname(path.join(ROOT, sida)), mappNamn = path.basename(sidMapp);
  const sett = {};
  lankar.forEach(l => {
    if(!/^file:/.test(l.href)) return;
    const mal = decodeURIComponent(l.href.replace(/^file:\/\/\//, '').replace(/[?#].*$/, ''));
    const nyckel = l.text + '→' + mal;
    const fel = [];
    if(!fs.existsSync(mal)) fel.push('målet finns inte (' + path.relative(ROOT, mal).replace(/\\/g, '/') + ')');
    else {
      const relUpp = path.relative(path.dirname(mal), sidMapp);
      if(relUpp === '' || relUpp.startsWith('..') || path.isAbsolute(relUpp)) fel.push('leder inte uppåt (' + path.relative(ROOT, mal).replace(/\\/g, '/') + ')');
      else if(l.alla && fs.readFileSync(mal, 'utf8').indexOf(mappNamn) < 0) fel.push('leder till ' + path.relative(ROOT, mal).replace(/\\/g, '/') + ', som inte listar ' + mappNamn);
    }
    if(fel.length && !sett[nyckel]){ sett[nyckel] = 1; brott.push('TILLBAKALÄNK FEL efter "' + l.efter + '": "' + l.text + '" ' + fel.join(', ')); }
  });
  return brott;
}

const TMP = path.join(os.tmpdir(), 'navrambet-' + process.pid + '.js');
fs.writeFileSync(TMP, PROBE);
const PRE_LAS = US.preLas('');

let fel = 0, sidorMedRam = 0, varianter = 0;
console.log('NAVRAM-BETEENDE — varje variant byter yta, nivåraden speglar datan'
  + (SABBA ? '  [SABBA: ' + SABBA + ']' : '') + '\n');

Sidor.blad().concat(UPPG_FILER).forEach(sida => {
  if(BARA && sida.indexOf(BARA) < 0) return;
  const ny = UPPG_FILER.indexOf(sida) >= 0;
  MP.forsok(sida);
  /* MOMENTSIDAN I NYTT FORMAT (Joachim 2026-12-07, nattens order 1a): inga uppgifter på sidan — de står på
     uppgiftssidan. Samma undantag som brytnings- och keypad-grinden (matpunkt.js SKAL); sidan mäts inte här. */
  if(/\/index\.html$/.test(sida) && /js\/motor\/arbetsyta\/momentsida\.js/.test(fs.readFileSync(path.join(ROOT, sida), 'utf8'))){
    console.log('· ' + sida.replace(/\/index\.html$/, '') + ': momentsida i nytt format — inga uppgifter på sidan (undantag)'); return; }
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, sida)), TMP,
    '--vanta-pa', 'laddad', '--timeout', '60000'].concat(ny ? ['--pre', PRE_LAS, '--viewport', '1366x768'] : []), { encoding: 'utf8', timeout: 120000 });
  let u = null;
  try { u = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  if(!u){ if(ny) fel++; console.log((ny ? '✗ ' : '? ') + sida + ': inget svar'); return; }
  const kort = sida.replace(/\/index\.html$/, '');
  if(u.onerr && u.onerr.length){ fel++; console.log('✗ ' + kort + ': JS-fel ' + u.onerr.slice(0, 2).join(' | ')); }

  // Sidor utan ramen är utanför grindens område — men frånvaron BEVISAS (V14).
  if(!u.harRam){
    if(MASTE_HA_RAM.indexOf(kort) >= 0){ fel++; console.log('✗ ' + kort + ': MIGRERAD SIDA UTAN RAM — ramen ritades inte (står i MASTE_HA_RAM)'); }
    MP.rakna(sida, 1); MP.varde(sida, 'utan-ram', { harRam: 0 }); return; }
  sidorMedRam++;

  const antal = (u.grupper || []).reduce((a, g) => a + g.varianter.length, 0);
  varianter += antal;
  MP.rakna(sida, antal + 1);
  MP.varde(sida, 'nivarad', { ritade: u.niva.ritade, forvantade: u.niva.forvantade });
  (u.grupper || []).forEach(g => g.varianter.forEach(v =>
    MP.varde(sida, 'variant:' + g.grupp + '/' + v.titel, { ytor: v.kommer ? 0 : v.ytor })));

  (u.noter || []).forEach(n => console.log('   ' + n));
  u.brott = (u.brott || []).concat(provaLankar(sida, u.lankar || []));
  if(u.brott && u.brott.length){
    fel += u.brott.length;
    console.log('✗ ' + kort + ':\n     ' + u.brott.join('\n     '));
  } else {
    console.log('✓ ' + kort + ' (' + antal + ' varianter, var och en på egen yta · '
      + u.niva.ritade + ' nivåknappar = datans ' + u.niva.anmaltAntal + ')');
  }
});
try { fs.unlinkSync(TMP); fs.unlinkSync(PRE_LAS); } catch(e){}
// En listad sida som inte ens finns i sidlistan (omdöpt/borttagen) ska också synas.
if(!BARA) MASTE_HA_RAM.forEach(k => { if(!Sidor.blad().some(s => s.replace(/\/index\.html$/, '') === k)){ fel++; console.log('✗ ' + k + ': står i MASTE_HA_RAM men finns inte bland bladsidorna'); } });

fel += MP.granska();
console.log('\n' + (fel ? '✗ NAVRAM-BETEENDE RÖD (' + fel + ')' : '✓ NAVRAM-BETEENDE GRÖN')
  + ' · ' + sidorMedRam + ' sidor med ramen, ' + varianter + ' varianter provade');
process.exit(fel ? 1 : 0);
