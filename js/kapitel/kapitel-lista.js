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
        + '<div class="card-title">' + (d.titel || '') + '</div>'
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

/* REPETITIONSPROVETS KORT (Joachim 2026-12-05, KONVENTIONER REPETITIONSPROV): sist i listan, efter alla delkapitel.
   Inget delkapitel: guldkant, "Test" i stället för "Del N" och "Starta" i stället för "Öppet". Antal uppgifter och
   poäng härleds ur provets data (window.Repprov, js/repprov/repprov-karna.js), aldrig för hand. Under spärren
   står när testet kan göras igen. t = { prov: '<id>', fil }. Listan kan växa med fler test. */
// ELEVTEXTEN på testkortet, i fält som elevtext-låset ser
var TEST_TEXT = { num: { etikett: 'Test' }, meta: { etikett: '{n} uppgifter · {p} p · rättas vid avslut' },
  sparr: { etikett: 'Kan göras igen {tid}' }, starta: { etikett: 'Starta' }, fortsatt: { etikett: 'Fortsätt' }, resultat: { etikett: 'Resultat' } };
function testKort(t){
  var R = window.Repprov, def = R && R.hamta(t.prov);
  if(!def) return null;
  var st = R.status(def.id);
  var badge = (st.sparrad ? TEST_TEXT.resultat : (st.pagaende ? TEST_TEXT.fortsatt : TEST_TEXT.starta)).etikett;
  var meta = TEST_TEXT.meta.etikett.replace('{n}', def.uppgifter.length).replace('{p}', R.maxPoang(def));
  var el = document.createElement('a');
  el.className = 'nav-card is-test';
  el.href = t.fil;
  el.setAttribute('data-prov', def.id);
  el.innerHTML =
      '<div class="card-stripe" style="background:var(--gold);"></div>'
    + '<div class="card-body">'
      + '<div class="card-num">' + TEST_TEXT.num.etikett + '</div>'
      + '<div class="card-main">'
        + '<div class="card-title">' + (def.titel || '') + '</div>'
        + '<div class="card-desc">' + (def.sub || '') + '</div>'
        + '<div class="card-meta">' + meta + '</div>'
        + (st.sparrad ? '<div class="card-meta card-sparr">' + TEST_TEXT.sparr.etikett.replace('{tid}', R.tidText(st.kanIgen)) + '</div>' : '')
      + '</div>'
      + '<div class="card-badge starta">' + badge + '</div><div class="card-arrow">›</div>'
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
  (cfg.tester || []).forEach(function(t){ var k = testKort(t); if(k) grid.appendChild(k); });
}

window.KapitelLista = { montera: montera, noderFor: noderFor, testKort: testKort };
})();
