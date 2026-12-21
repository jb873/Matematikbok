/* kapitel-lista.js — KAPITELSIDANS DELKAPITELLISTA (window.KapitelLista), order 2026-09-25.

   Samma kort som navigationssidorna redan ritar (stripe · nummer · titel · beskrivning · badge),
   men som en anropbar funktion i stället för ett skript per sida. Åttans kapitel 2 är den första
   sidan som använder den; ak7-k3.html och ak8/k1/index.html rullar fortfarande sina egna och kan
   migreras hit senare.

   REGELN SOM BÄR PLATSERNA: ett delkapitel utan innehåll får kortet 'is-soon' — tonat, utan pil,
   och utan <a>. Ett kort får aldrig leda in i tomrum.

   STATUSEN HÄRLEDS UR FILEN, sätts aldrig för hand. Förr krävdes status:'open' tillsammans med en
   fil — och fältet drev isär från verkligheten: åttans elva delkapitel stod som BYGGER fast alla
   elva var byggda och i bruk, nians sju tomma skelett var klickbara. Nu är filen hela signalen.
   Ett status-fält i datan läses inte längre; kapitel-grinden fäller det som ligger kvar.

   NODERNA PER PLATS: en plats kan peka ut en utbudslista (visning.utbudslista i taxonomin). Då
   listas lövnodernas namn under beskrivningen, så att platsen visar vad den ska hålla innan den
   är byggd. utbudslista är en sträng ELLER en lista — samma lövnod kan höra hemma i sjuans
   kapitel och i åttans, med olika band. Den läsningen är DelkapitelSkal.iUtbud, och den delas.

   BAND PER KAPITEL: visning.niva är taket på drillens nivå. Den får vara ett tal (samma tak
   överallt) eller ett objekt med utbudslistans id som nyckel — { "k3d5": 1, "prob1": 3 } — så att
   samma nod kan ligga på olika band i sjuans och åttans kapitel. Se DelkapitelSkal.bandFor.

   Ingen nätväg. Stilen ligger i js/kapitel/navsida.css. */
(function(){
'use strict';

function iUtbud(visning, id){
  if(window.DelkapitelSkal && window.DelkapitelSkal.iUtbud) return window.DelkapitelSkal.iUtbud(visning, id);
  var u = visning && visning.utbudslista;
  return Array.isArray(u) ? u.indexOf(id) >= 0 : u === id;
}

// Lövnodernas namn för en utbudslista, i gruppernas och radernas ordning.
function noderFor(tax, id){
  var noder = (tax && tax.noder) || [];
  return noder.filter(function(n){ return n.niva === 'lovnod' && n.visning && iUtbud(n.visning, id); })
    .sort(function(a, b){
      var g = (a.visning.gruppordning || 0) - (b.visning.gruppordning || 0);
      return g || ((a.visning.radordning || 0) - (b.visning.radordning || 0));
    })
    .map(function(n){ return n.visning.titel || n.namn; });
}

/* HORISONT-MÄRKET PÅ KORTET (KO "Åttans elev på sjuans F-sida", rättat 2026-12-21): ett kort med hz ('F', 'FF', 'R'
   eller årskursen) får momentsidornas märke framför titeln (klasserna i js/motor/arbetsyta/horisont.css, som sidan
   laddar). Bara kort som bär fältet; utan det som förut. */
function hzMarke(hz){
  if(!hz) return '';
  var k = { F: 'hz-f', FF: 'hz-ff', R: 'hz-r' }[hz] || 'hz-nu';
  return '<span class="hz ' + k + '">' + String(hz).replace(/[^0-9FR]/g, '') + '</span>';
}
function kort(d, tax){
  var arFordjupning = d.typ === 'fordjupning' || /fördjupning/i.test(d.titel || '');
  // Kantfärgen säger vad kortet ÄR (prov, fördjupning, vanligt delkapitel) — inte vilken sida det
  // ligger på. Blå överallt är Joachims beslut 2026-09-29; förr var k1 blå och k2/k3 gröna.
  var stripe = d.typ === 'prov' ? 'var(--gold)' : (arFordjupning ? '#7c6a9c' : 'var(--blue)');
  var badge = d.fil
    ? '<div class="card-badge open">Öppet</div><div class="card-arrow">›</div>'
    : '<div class="card-badge ' + (d.typ === 'prov' ? 'prov' : 'soon') + '">'
        + (d.typ === 'prov' ? 'Prov' : 'Kommer senare') + '</div>';
  var namn = d.utbud ? noderFor(tax, d.utbud) : [];
  var rad = namn.length ? '<div class="card-noder">' + namn.join(' · ') + '</div>' : '';
  var inner =
      '<div class="card-stripe" style="background:' + stripe + ';"></div>'
    + '<div class="card-body">'
      + '<div class="card-num">Del ' + d.nr + '</div>'
      + '<div class="card-main">'
        + '<div class="card-title">' + hzMarke(d.hz) + (d.titel || '') + '</div>'
        + '<div class="card-desc">' + (d.sub || d.desc || '') + '</div>'
        + rad
      + '</div>'
      + badge
    + '</div>';

  var el;
  if(d.fil){
    el = document.createElement('a'); el.className = 'nav-card'; el.href = d.fil;
  } else {
    // platsen syns, är tonad och går inte att klicka på
    el = document.createElement('div'); el.className = 'nav-card is-soon';
    el.setAttribute('aria-disabled', 'true');
  }
  // Kortets SLAG står i markupen, inte bara i färgen: ett öppet prov-kort får badgen "open" och
  // vore annars omöjligt att skilja från ett vanligt delkapitel utifrån. Grinden läser den här.
  if(d.typ === 'prov') el.className += ' is-prov';
  if(arFordjupning) el.className += ' is-fordjupning';
  el.innerHTML = inner;
  return el;
}

/* REPETITIONENS KORT (Joachim 2026-12-06, KONVENTIONER REPETITIONSPROV): sist i listan, efter alla delkapitel. Inget
   delkapitel: guldkant och taggen "Test" i stället för "Del N". Bara namnet, "Repetition": ingen beskrivning, inget om
   uppgifter, poäng, rättning eller spärr. Kortet öppnar samlingssidan med kapitlets repetitioner (js/repprov/repprov-samling.js),
   där varje repetition har sin rad. fil = samlingssidan. (2026-12-05 hade kortet provets namn, beskrivning och upplägg.) */
// ELEVTEXTEN på kortet, i fält som elevtext-låset ser
var TEST_TEXT = { num: { etikett: 'Test' }, titel: { etikett: 'Repetition' } };
function testKort(fil){
  if(!fil) return null;
  var el = document.createElement('a');
  el.className = 'nav-card is-test';
  el.href = fil;
  el.innerHTML =
      '<div class="card-stripe" style="background:var(--gold);"></div>'
    + '<div class="card-body">'
      + '<div class="card-num">' + TEST_TEXT.num.etikett + '</div>'
      + '<div class="card-main">'
        + '<div class="card-title">' + TEST_TEXT.titel.etikett + '</div>'
      + '</div>'
      + '<div class="card-arrow">›</div>'
    + '</div>';
  return el;
}

function montera(cfg){
  cfg = cfg || {};
  var grid = document.getElementById(cfg.mount || 'delkapitel-grid');
  if(!grid) return;
  var tax = (typeof cfg.taxonomi === 'function') ? cfg.taxonomi() : cfg.taxonomi;
  /* F-AVSNITT UTAN INNEHÅLL VISAS INTE (Joachims beslut 2026-12-01, KONVENTIONER "Avsnitt märkta F"): ett avsnitt med
     innehåll som är kärna en senare årskurs (f: true) står i kapitlets struktur men ritas först när det har en fil —
     inget "Kommer senare" för det. MOMENT SOM VISAS NÄR DE HAR INNEHÅLL (visasMedFil: true, Joachim 2026-12-04, åttans
     kapitel 3 Procent): samma regel för ett moment som inte är F — det står i strukturen och ritas först med en fil.
     Alla andra platser som förut. */
  (cfg.delkapitel || []).forEach(function(d){ if((d.f || d.visasMedFil) && !d.fil) return; grid.appendChild(kort(d, tax)); });
  var rep = testKort(cfg.repetition); if(rep) grid.appendChild(rep);
}

window.KapitelLista = { montera: montera, noderFor: noderFor, testKort: testKort };
})();
