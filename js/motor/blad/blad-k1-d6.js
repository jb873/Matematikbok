/* FAMILJ A · ARBETSSIDANS MOTOR — ak7-k1-d6-multiplikation.html
   Byte-identiskt utbrutet (hela scriptet, logik orörd). Egen generation.
   UTFASAD 2026-12-09 (Joachim, order k1 d6): d6 står i nytt format (blad-k1-d6-moment.js, blad-k1-d6-metod.js); ingen
   sida laddar filen längre. Borttagna (källans avsnitt 4 punkt 8): kopian av d5 (Multiplikation med 10, 100 och 1000),
   generatorerna (metodträningens banker är byggda) och introt med "Knepet". Bladet Decimaltal större än 1 står i
   blad-k1-d6-moment.js (Små tal Blad 2). */
// ---- FLIKVÄXLING ----
var tabRow = document.getElementById('tab-row');
tabRow.querySelectorAll('.tab-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    var id = btn.dataset.tab;
    tabRow.querySelectorAll('.tab-btn').forEach(function(b){
      b.classList.toggle('is-active', b === btn);
    });
    document.querySelectorAll('.tab-panel').forEach(function(p){
      p.classList.toggle('is-active', p.dataset.panel === id);
    });
    window.scrollTo({top:0, behavior:'smooth'});
  });
});

// ---- FÖRELÄSNINGAR ----
// id = YouTube-videons id. Tumnagel hämtas automatiskt från YouTube.
var FORELASNINGAR = [
  {id:'a1VbnML4Q_M', titel:'Multiplikation med stora tal',         tag:'Föreläsning'},
  {id:'Ahtpc80E_wk', titel:'Multiplikation med små tal',           tag:'Föreläsning'},
  {id:'EocXr32R-jY', titel:'Multiplikation med stora och små tal', tag:'Föreläsning'}
];

var lectureList = document.getElementById('lecture-list');
var player = document.getElementById('lecture-player');
var frame = document.getElementById('lecture-frame');
var ytLink = document.getElementById('lecture-yt-link');
var aktivKort = null;

FORELASNINGAR.forEach(function(f){
  var card = document.createElement('div');
  card.className = 'lecture-card';
  card.innerHTML =
      '<div class="lecture-thumb">'
        + '<div class="lecture-play"><span>▶</span></div>'
      + '</div>'
    + '<div class="lecture-meta">'
      + '<div class="lecture-title">' + f.titel + '</div>'
      + '<div class="lecture-tag">' + f.tag + '</div>'
    + '</div>'
    + '<div class="lecture-state" data-state>Spela film</div>';
  card.addEventListener('click', function(){
    if(aktivKort === card){
      // klick på samma kort igen -> stäng
      stopPlayer();
      return;
    }
    if(aktivKort){
      aktivKort.classList.remove('is-playing');
      aktivKort.querySelector('[data-state]').textContent = 'Spela film';
    }
    aktivKort = card;
    card.classList.add('is-playing');
    card.querySelector('[data-state]').textContent = 'Spelas nu';
    // origin/widget_referrer hjälper YouTube känna igen domänen och
    // undvika "fel 153". location.origin är tomt vid file://-visning –
    // då hoppar vi över parametern så inbäddningen inte bryts.
    var origin = (location.origin && location.origin.indexOf('http') === 0)
      ? '&origin=' + encodeURIComponent(location.origin)
        + '&widget_referrer=' + encodeURIComponent(location.origin)
      : '';
    frame.innerHTML = '<iframe src="https://www.youtube.com/embed/' + f.id
      + '?rel=0&playsinline=1&enablejsapi=1' + origin + '" title="' + f.titel
      + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    ytLink.href = 'https://youtu.be/' + f.id;
    player.classList.add('is-open');
    // flytta spelaren direkt under det klickade kortet
    card.insertAdjacentElement('afterend', player);
    player.scrollIntoView({behavior:'smooth', block:'center'});
  });
  lectureList.appendChild(card);
});

function stopPlayer(){
  if(aktivKort){
    aktivKort.classList.remove('is-playing');
    aktivKort.querySelector('[data-state]').textContent = 'Spela film';
    aktivKort = null;
  }
  player.classList.remove('is-open');
  frame.innerHTML = '';
}

// ============================================================
// ÖVNINGSMOTOR – ligger i den delade kärnan blad-karna-b.js
// (heltals-släkten; laddas FÖRE denna fil). Här finns bara bladets
// uppgiftsdata. Radtyper: se kärnan.
// ============================================================
// ============================================================
// UPPGIFTSDATA – stencilerna från Joachim
// ============================================================

// ============================================================
// "GRUNDBLADET" – det första bladet Joachim skapat
// ============================================================
// Byggs rakt av (generatorerna och variantlägena borttagna 2026-12-09). Bladen står ordagrant i
// blad-k1-d6-moment.js (källans avsnitt 2.2).
var GRUND_BLAD_STORA = {
  titel:'Multiplikation med stora tal',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'800 · 6 =',     svar:4800},
      {typ:'enkel', vansterText:'23 · 2000 =',   svar:46000},
      {typ:'enkel', vansterText:'700 · 800 =',   svar:560000},
      {typ:'enkel', vansterText:'220 · 5000 =',  svar:1100000}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'6000 · 900 =',    svar:5400000},
      {typ:'enkel', vansterText:'4,5 · 20 000 =',  svar:90000},
      {typ:'enkel', vansterText:'3000 · 7,2 =',    svar:21600}
    ]},
    {rubrik:'Beräkna – vilket tal saknas?', rader:[
      {typ:'lucka', text:'200 · __ = 60 000',       svar:300},
      {typ:'lucka', text:'__ · 5000 = 150 000',     svar:30},
      {typ:'lucka', text:'4 000 000 = 800 · __',    svar:5000}
    ]}
  ]
};

var GRUND_BLAD_SMA = {
  titel:'Multiplikation med små tal',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'0,5 · 12 =',  svar:6},
      {typ:'enkel', vansterText:'0,1 · 24 =',  svar:2.4},
      {typ:'enkel', vansterText:'0,5 · 36 =',  svar:18},
      {typ:'enkel', vansterText:'0,1 · 72 =',  svar:7.2},
      {typ:'enkel', vansterText:'0,5 · 17 =',  svar:8.5}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'0,2 · 0,7 =',   svar:0.14},
      {typ:'enkel', vansterText:'0,3 · 0,4 =',   svar:0.12},
      {typ:'enkel', vansterText:'0,4 · 0,02 =',  svar:0.008},
      {typ:'enkel', vansterText:'6 · 0,007 =',   svar:0.042}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'0,3 · 2 · 0,6 =',  svar:0.36},
      {typ:'enkel', vansterText:'7 · 0,4 · 0,2 =',  svar:0.56},
      {typ:'enkel', vansterText:'0,3 · 0,5 · 0,4 =', svar:0.06}
    ]}
  ]
};

var GRUND_BLAD_STORASMA = {
  titel:'Multiplikation med stora och små tal',
  grupper:[
    {rubrik:'Beräkna med mellanled', rader:[
      {typ:'mellan', vansterText:'60 · 0,3 =',    mellan:'6·3',     svar:18},
      {typ:'mellan', vansterText:'300 · 0,02 =',  mellan:'3·2',     svar:6},
      {typ:'mellan', vansterText:'500 · 0,07 =',  mellan:'5·7',     svar:35},
      {typ:'mellan', vansterText:'7000 · 0,3 =',  mellan:'7·3',     svar:2100}
    ]},
    {rubrik:'Beräkna med mellanled', rader:[
      {typ:'mellan', vansterText:'11 000 · 0,07 =',    mellan:'11·7',  svar:770},
      {typ:'mellan', vansterText:'9 000 000 · 0,006 =', mellan:'9·6',  svar:54000},
      {typ:'mellan', vansterText:'17 000 · 0,02 =',    mellan:'17·2',  svar:340}
    ]}
  ]
};

var GRUND_BLAD_PROBLEM = {
  titel:'Problemuppgifter',
  intro:'Läs uppgiften, skriv din uträkning i rutan, och fyll sedan i svaret med rätt enhet. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Lös problemet', rader:[
      {typ:'problem',
       fraga:'Hur många sekunder är 200 minuter? <em>Svara i sekunder (s).</em>',
       svar:12000, enhet:'s'},
      {typ:'problem',
       fraga:'Ett kilo potatis kostar 15,95 kr. På en skola gör man av med 30 kg potatis under en vecka. '
         + 'Hur mycket betalar man för potatisen under 10 veckor? <em>Svara i kronor (kr).</em>',
       svar:4785, enhet:'kr'},
      {typ:'problem',
       fraga:'Ett rockband har gjort en hit. Deras låt har spelats 800 miljoner gånger. '
         + 'Bandet tjänar 0,06 kr per gång som låten spelats. '
         + 'Hur mycket pengar tjänar bandet på låten? <em>Svara i kronor (kr).</em>',
       svar:48000000, enhet:'kr'},
      {typ:'problem',
       fraga:'Per gillar att springa. Han springer med en steglängd på 129 cm. '
         + 'Han springer ett löppass med 8000 steg. Hur långt springer han? '
         + '<em>Svara i meter (m).</em>',
       svar:10320, enhet:'m'}
    ]}
  ]
};


// ============================================================
// ORKESTRERING – grundbladen rakt av (generatorerna borttagna 2026-12-09)
// ============================================================
bygg_blad(document.getElementById('sheet-stora'),    GRUND_BLAD_STORA);
bygg_blad(document.getElementById('sheet-sma'),      GRUND_BLAD_SMA);
bygg_blad(document.getElementById('sheet-storasma'), GRUND_BLAD_STORASMA);
bygg_blad(document.getElementById('sheet-problem'),  GRUND_BLAD_PROBLEM);
