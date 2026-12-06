/* repprov-samling.js — SAMLINGSSIDAN FÖR KAPITLETS REPETITIONER (window.RepprovSamling), Joachim 2026-12-06.

   Kapitelsidan har ett kort, "Repetition" (js/kapitel/kapitel-lista.js), och det öppnar den här sidan. Här står
   kapitlets repetitioner, en per område ("Taluppfattning", senare "Bråk" och fler). Varje rad har bara namnet och en
   knapp: "Starta", "Fortsätt" om provet är påbörjat, eller "Resultat" efter avslut. Under spärren står en kort rad:
   "Kan göras igen sön 6 dec 14.32". Upplägget (antal uppgifter, poäng, miniräknare) står på provets startuppslag.

   DATA IN, SIDA UT. En repetition är en datafil (js/data/repprov/<id>.js, Repprov.registrera) och en provsida.
   Samlingssidan laddar datafilerna och listar dem:
     RepprovSamling.montera({ arskurs: 7, kapitel: 3, bas: '../../../', kapitelsida: 'ak7-k3.html',
       repetitioner: [ { prov: '<id>', fil: '<provsidan>' }, … ] });
   En ny repetition kräver ingen ny kod: en datafil, en provsida, och en rad i listan (och datafilens <script>).
   BARA REPETITIONER MED INNEHÅLL VISAS: en rad vars prov inte är registrerat, eller saknar uppgifter, ritas inte.
   Inget "Kommer senare".

   Samma kort som kapitelsidan (nav-card, guldkant, js/kapitel/navsida.css), ingen ny komponent. Raderna räknas av
   rader() utan DOM, så att verktyg/repprov-grind.js kan läsa dem. Se KONVENTIONER, REPETITIONSPROV. Ingen nätväg. */
(function(){
'use strict';

// ELEVTEXT som fält (elevtext-låset ser fältnamnen)
var TEXT = {
  hem:      { titel: 'Matematikbok' },
  arskurs:  { titel: 'Årskurs {n}' },
  kapitel:  { titel: 'Kapitel {n}' },
  kort:     { titel: 'Åk {n}' },
  sida:     { titel: 'Repetition' },
  tillbaka: { titel: '← Kapitel {n}' },
  fot:      { titel: 'Digitalt läromedel i matematik' },
  starta:   { etikett: 'Starta' },
  fortsatt: { etikett: 'Fortsätt' },
  resultat: { etikett: 'Resultat' },
  sparr:    { etikett: 'Kan göras igen {tid}' }
};
function txt(mall, n){ return String(mall).replace('{n}', n); }
function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// Raderna: [{ prov, fil, namn, knapp, sparr }] — bara repetitioner med innehåll. nu: tiden (för grinden).
function rader(lista, nu){
  var R = window.Repprov;
  return (lista || []).map(function(r){
    var def = R && R.hamta(r.prov);
    if(!def || !def.uppgifter || !def.uppgifter.length) return null;
    var st = R.status(def.id, nu);
    return { prov: def.id, fil: r.fil, namn: R.namn(def),
      knapp: (st.sparrad ? TEXT.resultat : (st.pagaende ? TEXT.fortsatt : TEXT.starta)).etikett,
      sparr: st.sparrad ? TEXT.sparr.etikett.replace('{tid}', R.tidKort(st.kanIgen)) : '' };
  }).filter(Boolean);
}

function radKort(r){
  var el = document.createElement('a');
  el.className = 'nav-card is-test';
  el.href = r.fil;
  el.setAttribute('data-prov', r.prov);
  el.innerHTML =
      '<div class="card-stripe" style="background:var(--gold);"></div>'
    + '<div class="card-body">'
      + '<div class="card-main">'
        + '<div class="card-title">' + esc(r.namn) + '</div>'
        + (r.sparr ? '<div class="card-meta card-sparr">' + esc(r.sparr) + '</div>' : '')
      + '</div>'
      + '<div class="card-badge starta">' + esc(r.knapp) + '</div>'
    + '</div>';
  return el;
}

function montera(cfg){
  cfg = cfg || {};
  var ar = cfg.arskurs, kap = cfg.kapitel, bas = cfg.bas || '';
  var arSida = bas + 'ak' + ar + '.html', kapSida = bas + cfg.kapitelsida;
  var html =
      '<nav class="topnav">'
    +   '<div class="nav-brand">Matematik<span class="nav-sep">·</span><span>' + esc(txt(TEXT.kort.titel, ar)) + '</span></div>'
    +   '<div class="nav-crumbs">'
    +     '<a href="' + esc(bas + 'index.html') + '">' + esc(TEXT.hem.titel) + '</a>'
    +     '<span class="crumb-sep">›</span>'
    +     '<a href="' + esc(arSida) + '">' + esc(txt(TEXT.arskurs.titel, ar)) + '</a>'
    +     '<span class="crumb-sep">›</span>'
    +     '<a href="' + esc(kapSida) + '">' + esc(txt(TEXT.kapitel.titel, kap)) + '</a>'
    +     '<span class="crumb-sep">›</span>'
    +     '<span class="crumb-current">' + esc(TEXT.sida.titel) + '</span>'
    +   '</div>'
    + '</nav>'
    + '<header class="hero">'
    +   '<div class="hero-eyebrow">' + esc(txt(TEXT.kapitel.titel, kap)) + ' · ' + esc(txt(TEXT.arskurs.titel, ar)) + '</div>'
    +   '<h1 class="hero-title">' + esc(TEXT.sida.titel) + '</h1>'
    +   '<a class="hero-back" href="' + esc(kapSida) + '">' + esc(txt(TEXT.tillbaka.titel, kap)) + '</a>'
    + '</header>'
    + '<main class="card-grid utan-etikett" id="repetition-grid"></main>'
    + '<footer><div>' + esc(TEXT.fot.titel) + '</div><span>' + esc(txt(TEXT.kapitel.titel, kap)) + '</span></footer>';
  var vard = document.createElement('div');
  vard.innerHTML = html;
  var forsta = document.body.querySelector('script');
  while(vard.firstChild) document.body.insertBefore(vard.firstChild, forsta);
  var grid = document.getElementById('repetition-grid');
  rader(cfg.repetitioner).forEach(function(r){ grid.appendChild(radKort(r)); });
}

window.RepprovSamling = { montera: montera, rader: rader, TEXT: TEXT };
})();
