/* FAMILJ A · ARBETSSIDANS MOTOR — ak7-k1-d7-division.html
   Byte-identiskt utbrutet (hela scriptet, logik orörd). Egen generation.
   UTFASAD 2026-12-10 (Joachim, order k1 d7): d7 står i nytt format (blad-k1-d7-moment.js, blad-k1-d7-metod.js); ingen
   sida laddar filen längre. Borttagna (källans avsnitt 4 punkt 12): kopian av d5 (Division med 10, 100 och 1000),
   generatorerna (metodträningens banker är byggda) och förlängningsbladets intro och exempel. Förlängningsbladets
   nivåer är blad i blad-k1-d7-moment.js (Små tal Blad 2 och 4), utan lås. */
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
  {id:'_Vp4ALmm7AM', titel:'Division med stora tal', tag:'Föreläsning'},
  {id:'Tj8Z3GAw20k', titel:'Division med små tal',   tag:'Föreläsning'}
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

if(FORELASNINGAR.length === 0){
  lectureList.innerHTML = '<div class="placeholder-note" style="padding:24px;">'
    + '<span class="pn-icon">📽️</span>'
    + '<span>Föreläsningar för division läggs in här när länkarna är klara.</span>'
  + '</div>';
}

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
// egna generatorer och uppgiftsdata. Radtyper: se kärnan.
// ============================================================
// ============================================================
// UPPGIFTSDATA – stencilerna från Joachim
// ============================================================
// ============================================================
// GRUNDBLAD – Joachims original
// ============================================================
var GRUND_BLAD_SMA = {
  titel:'Division med små tal',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'12 / 0,1 =',    svar:120},
      {typ:'enkel', vansterText:'7 / 0,5 =',     svar:14},
      {typ:'enkel', vansterText:'19,76 / 0,1 =', svar:197.6},
      {typ:'enkel', vansterText:'34 / 0,5 =',    svar:68},
      {typ:'enkel', vansterText:'43 / 0,01 =',   svar:4300}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'6 / 0,2 =',  svar:30},
      {typ:'enkel', vansterText:'4 / 0,25 =', svar:16},
      {typ:'enkel', vansterText:'9 / 0,2 =',  svar:45},
      {typ:'enkel', vansterText:'7 / 0,25 =', svar:28},
      {typ:'enkel', vansterText:'3 / 0,02 =', svar:150}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'7 / 0,2 =',    svar:35},
      {typ:'enkel', vansterText:'7,6 / 0,1 =',  svar:76},
      {typ:'enkel', vansterText:'0,6 / 0,1 =',  svar:6},
      {typ:'enkel', vansterText:'0,08 / 0,001 =', svar:80}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'1,5 / 50 =',        svar:0.03},
      {typ:'brak', taljare:'0,8 · 0,4', namnare:'0,2', svar:1.6},
      {typ:'brak', taljare:'0,8 · 0,3', namnare:'0,1', svar:2.4}
    ]}
  ]
};

var GRUND_BLAD_STORA = {
  titel:'Division med stora tal',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'90 000 / 300 =',        svar:300},
      {typ:'enkel', vansterText:'600 000 / 200 =',       svar:3000},
      {typ:'enkel', vansterText:'120 000 000 / 40 000 =', svar:3000}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'750 000 / 300 =',         svar:2500},
      {typ:'enkel', vansterText:'72 000 / 900 =',          svar:80},
      {typ:'enkel', vansterText:'33 000 000 / 11 000 =',   svar:3000},
      {typ:'enkel', vansterText:'1 208 000 / 200 =',       svar:6040}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'brak', taljare:'0,5 · 8', namnare:'0,25', svar:16},
      {typ:'brak', taljare:'300 · 100', namnare:'0,5', svar:60000},
      {typ:'brak', taljare:'90 000 · 0,05', namnare:'45', svar:100},
      {typ:'brak', taljare:'30 · 1000', namnare:'20', svar:1500}
    ]}
  ]
};

// Småtal med förlängning och Lästal är ännu inte byggda
var GRUND_BLAD_SMAFORL = {
  titel:'Division med små tal – med förlängning',
  nivaPrefix:'k1d7',
  nivaer:{
    /* NIVÅ 1 — tre grupper om fyra. Faktorn i datan är den minsta tiopotens som gör nämnaren till
       ett heltal; rättaren prövar båda leden mot den, och svaret på värde. */
    1:{
      grupper:[
        {rubrik:'Beräkna med förlängning', mellanled:'kravt', logg:'div-rakna:sma', rader:[
          {typ:'brakForl', taljare:'55,2', namnare:'0,3',  faktor:10,  svar:184},
          {typ:'brakForl', taljare:'328',  namnare:'0,4',  faktor:10,  svar:820},
          {typ:'brakForl', taljare:'44,1', namnare:'0,03', faktor:100, svar:1470},
          {typ:'brakForl', taljare:'52,4', namnare:'0,04', faktor:100, svar:1310}
        ]},
        {rubrik:'Beräkna med förlängning', mellanled:'kravt', logg:'div-rakna:sma', rader:[
          {typ:'brakForl', taljare:'8,75',  namnare:'0,7',  faktor:10,  svar:12.5},
          {typ:'brakForl', taljare:'2,268', namnare:'0,09', faktor:100, svar:25.2},
          {typ:'brakForl', taljare:'72,6',  namnare:'0,06', faktor:100, svar:1210},
          {typ:'brakForl', taljare:'5,04',  namnare:'0,08', faktor:100, svar:63}
        ]},
        {rubrik:'Beräkna med förlängning', mellanled:'kravt', logg:'div-rakna:sma', rader:[
          {typ:'brakForl', taljare:'20',    namnare:'0,8',   faktor:10,   svar:25},
          {typ:'brakForl', taljare:'24,56', namnare:'0,4',   faktor:10,   svar:61.4},
          {typ:'brakForl', taljare:'3,15',  namnare:'0,003', faktor:1000, svar:1050},
          {typ:'brakForl', taljare:'0,63',  namnare:'0,7',   faktor:10,   svar:0.9}
        ]}
      ]
    },
    /* NIVÅ 2 — två grupper. Grupp 1 vänder på frågan: bråket står med en lucka där x hör hemma,
       värdet står till höger, och eleven fyller luckan. Ett svar per uppgift — docxen säger inte
       "visa mellanled" här, och uppgiften handlar om att se vilket tal som ger kvoten.
       Grupp 2 är förlängning som nivå 1, med tvåsiffriga nämnare (13, 16, 12, 15). */
    2:{
      grupper:[
        {rubrik:'Hur mycket är x?', logg:'div-rakna:sma', rader:[
          {typ:'brakLucka', luckaPos:'taljare', taljare:'__', namnare:'0,1', hoger:'19', svar:1.9},
          {typ:'brakLucka', luckaPos:'taljare', taljare:'__', namnare:'0,5', hoger:'2',  svar:1},
          {typ:'brakLucka', luckaPos:'namnare', taljare:'10', namnare:'__',  hoger:'50', svar:0.2},
          {typ:'brakLucka', luckaPos:'taljare', taljare:'__', namnare:'0,3', hoger:'16', svar:4.8}
        ]},
        {rubrik:'Beräkna med förlängning', mellanled:'kravt', logg:'div-rakna:sma', rader:[
          {typ:'brakForl', taljare:'3,90', namnare:'0,13',  faktor:100,  svar:30},
          {typ:'brakForl', taljare:'0,64', namnare:'0,016', faktor:1000, svar:40},
          {typ:'brakForl', taljare:'480',  namnare:'0,12',  faktor:100,  svar:4000},
          {typ:'brakForl', taljare:'90',   namnare:'0,15',  faktor:100,  svar:600}
        ]}
      ]
    },
    /* NIVÅ 3 — produkt i täljaren eller nämnaren. Står det en produkt räknas den ut i ett eget
       led först (prod:true), och därefter är raden nivå 1. Ledet styrs av datan, inte av
       rubriken: en uppgift utan produkt får inget sådant led. */
    3:{
      grupper:[
        {rubrik:'Beräkna med förlängning', mellanled:'kravt', logg:'div-rakna:sma', rader:[
          {typ:'brakForl', prod:true, taljare:'900 · 0,4', namnare:'0,03',      faktor:100,  svar:12000},
          {typ:'brakForl', prod:true, taljare:'0,04 · 0,4', namnare:'0,02',     faktor:100,  svar:0.8},
          {typ:'brakForl', prod:true, taljare:'0,1 · 6,3',  namnare:'0,3 · 0,3', faktor:100,  svar:7},
          {typ:'brakForl', prod:true, taljare:'0,0001',     namnare:'0,5 · 0,05', faktor:1000, svar:0.004}
        ]},
        {rubrik:'Talet x är större än 1. Ordna uttrycken i storleksordning, börja med det största.',
         loggarEj:'eleven ordnar uttryck, hon räknar inte ut en kvot', rader:[
          {typ:'ordnaKlick', storstForst:true, alt:[
            {t:'x', n:'0,5'}, {t:'x', n:'10'}, {t:'x', n:'0,25'}, {t:'x', n:'0,02'}
          ]}
        ]}
      ]
    }
  }
};

var GRUND_BLAD_LASTAL = {
  titel:'Lästal – division',
  intro:'Läs uppgiften och visa din beräkning i rutan. Skriv sedan svaret med rätt enhet. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Lös problemet', rader:[
      {typ:'problemTid',
       fraga:'Hur lång tid tar det att fylla en pool på 35 000 liter om den fylls med 100 liter per minut? '
         + '<em>Svara i timmar och minuter.</em>',
       timmar:5, minuter:50},
      {typ:'problem',
       fraga:'Algot har plockat 9 liter lingon. Han vill lägga bären i påsar som rymmer 0,5 liter. '
         + 'Hur många påsar behöver Algot? <em>Svara i antal påsar.</em>',
       svar:18, enhet:'påsar'},
      {typ:'problem',
       fraga:'Josefine ska hälla upp 18 liter saft i flaskor som rymmer 0,3 liter. '
         + 'Hur många flaskor behöver hon? <em>Svara i antal flaskor.</em>',
       svar:60, enhet:'flaskor'},
      {typ:'problem',
       fraga:'Kristoffer fyller år. Han köper 10 chokladbitar för 6,50 kr/st och 100 kolor för 1,50 kr/st. '
         + 'Hur mycket ska han betala? <em>Svara i kronor (kr).</em>',
       svar:215, enhet:'kr'},
      {typ:'problem',
       fraga:'Du cyklar fram och tillbaka till en sjö som ligger 6,4 km från ditt hem. '
         + 'Under en månad besöker du sjön 10 gånger. Hur långt cyklar du totalt? <em>Svara i kilometer (km).</em>',
       svar:128, enhet:'km'},
      {typ:'problem',
       fraga:'Ett kort på gymmet kostar 570 kronor i månaden. Under två månader tränar du 30 gånger. '
         + 'Vad blir kostnaden per träningspass? <em>Svara i kronor (kr).</em>',
       svar:38, enhet:'kr'}
    ]}
  ]
};

// ============================================================
// ORKESTRERING – grundbladen rakt av (generatorerna borttagna 2026-12-10)
// ============================================================
bygg_blad(document.getElementById('sheet-sma'),     GRUND_BLAD_SMA);
bygg_blad(document.getElementById('sheet-stora'),   GRUND_BLAD_STORA);
bygg_blad(document.getElementById('sheet-smaforl'), GRUND_BLAD_SMAFORL);
bygg_blad(document.getElementById('sheet-lastal'),  GRUND_BLAD_LASTAL);
