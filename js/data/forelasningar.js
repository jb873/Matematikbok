/* forelasningar.js — FÖRELÄSNINGSREGISTER + delad montering av Föreläsning-fliken (åk8).
   Syster till AK8_FARDIGA.renderTestFlik: en anropbar funktion, inte ett mönster att kopiera.
   Det är KONTRAKTET som gör att ett nytt delkapitel ärver formen — testfliken ärvdes för att den
   var en funktion; föreläsningen ärvdes inte för att den var en inline-kopia i varje sjuan-blad.

   REGISTER: AK8_FORELASNINGAR[delId] = [ {id:'<YouTube-id>', titel:'…'}, … ]
     delId = delkapitlets id i AK8_K1_BOK (t.ex. 'kvadratrotter'). Tom lista = ingen film ännu →
     ytan märks ärligt tom (.forel-tom). En sida kan INTE skriva egen föreläsningstext: panelen
     ägs helt av renderForelFlik.

   INTEGRITET (samma regel som nian, commit 1ace065): INGEN extern hämtning vid sidöppning.
     Lokal play-platshållare, aldrig tumnagel från img.youtube.com. YouTube-embedden skapas först
     när eleven klickar play. Noll nätväg tills dess.

   Laddas av delkapitel-sidorna. Ren data + DOM. */
(function(){
  'use strict';

  // ── REGISTER (delId → filmer). Håll nycklarna = AK8_K1_BOK.delkapitel[].id ──
  var AK8_FORELASNINGAR = {
    // Kvadratrötter (dk11) är NYTT stoff — sjuan har ingen genomgång att spegla. Joachim avgör om
    // han spelar in en; tills dess är ytan ärligt tom (inte fylld med annat).
    'kvadratrotter': [],
    // SJUAN (order 2026-09-23): nycklar på formen 'ak7-kN-dM'. Tom lista = ärligt tom yta, ingen
    // prosa på sidan. k3/d1 bar en kvarglömd kopia som lovade filmer om NEGATIVA TAL — fel ämne.
    // k1 Del 1 Positionssystem (kapitel 1 i nytt format, 2026-12-06): flyttade ordagrant ur blad-k1-d1.js.
    'ak7-k1-d1': [
      { id: 'QUrodq8ZHmM', titel: 'Begreppskunskap' },
      { id: 'NsSyKd5ndAE', titel: 'Positionssystemet' },
      { id: 'pq7sXrQpnPo', titel: 'Delbarhetsregler' },
      { id: 'rNdzIREh0bc', titel: 'Primtalsfaktorisera med faktorträd' },
      { id: 'sn23QGLVN2g', titel: 'Talföljder' },
      { id: 'AVcsB9Tf7_k', titel: 'Räkna i positionssystemet' }
    ],
    // k1 Del 2 Fyra räknesätt (nattens order punkt 3, 2026-12-07): flyttade ordagrant ur blad-k1-d2.js.
    'ak7-k1-d2': [
      { id: 'rG9H3F7CqH4', titel: 'Addition – uppställning' },
      { id: 'qsf2Cw-IGKk', titel: 'Addition – talsorterna var för sig' },
      { id: 'u7ERXjYMzKM', titel: 'Addition – flytta över' },
      { id: 'miO9qToMH1c', titel: 'Subtraktion – uppställning' },
      { id: 'yw2V8DiskeA', titel: 'Subtraktion – öka och minska lika' },
      { id: 'DaK1pfgXxvo', titel: 'Subtraktion – addition bakifrån' },
      { id: 'SMIh6rSfEN0', titel: 'Multiplikation – uppställning' },
      { id: 'm0UE9P8Dd6o', titel: 'Multiplikation – talsorterna var för sig' },
      { id: 'HxK0qilpKqw', titel: 'Division – kort division' }
    ],
    // k1 Del 3 Negativa tal (nattens order punkt 4, 2026-12-07): inga filmer i dag.
    'ak7-k1-d3': [],
    // k1 Del 4 Bråkform och decimalform (nattens order punkt 5, 2026-12-07): inga filmer i dag.
    'ak7-k1-d4': [],
    // k1 Del 5 Multiplikation och division med 10, 100 och 1000 (Joachim 2026-12-08): den gamla sidans film, under
    // momentet Multiplikation. Division har ingen film ("Kommer senare" på momentsidan).
    'ak7-k1-d5': [ { id: 'EDaUvrAVXy4', titel: 'Multiplikation med 10, 100 och 1000' } ],
    // k1 Del 6 Multiplikation med stora och små tal (Joachim 2026-12-09): den gamla sidans tre filmer, en per moment
    // (källans tabell i avsnitt 3), flyttade ordagrant ur blad-k1-d6.js. Momentsidan visar momentets nyckel.
    'ak7-k1-d6-stora':    [ { id: 'a1VbnML4Q_M', titel: 'Multiplikation med stora tal' } ],
    'ak7-k1-d6-sma':      [ { id: 'Ahtpc80E_wk', titel: 'Multiplikation med små tal' } ],
    'ak7-k1-d6-storasma': [ { id: 'EocXr32R-jY', titel: 'Multiplikation med stora och små tal' } ],
    // k1 Del 7 Division med stora och små tal (Joachim 2026-12-10): den gamla sidans två filmer, flyttade ordagrant ur
    // blad-k1-d7.js. "Division med stora tal" på Stora tal, "Division med små tal" på Små tal, båda på Stora och små tal.
    'ak7-k1-d7-stora':    [ { id: '_Vp4ALmm7AM', titel: 'Division med stora tal' } ],
    'ak7-k1-d7-sma':      [ { id: 'Tj8Z3GAw20k', titel: 'Division med små tal' } ],
    'ak7-k1-d7-storasma': [ { id: '_Vp4ALmm7AM', titel: 'Division med stora tal' },
                            { id: 'Tj8Z3GAw20k', titel: 'Division med små tal' } ],
    'ak7-k3-d1': [],
    'ak7-k3-d3': [],
    'ak7-k3-d4': [],
    // Problemlösning (order 2026-11-18, forts.): en genomgång per typ, samma namn som typen.
    'ak7-k3-d5': [
      { id: 'i32KuSLitLI', titel: 'Följa instruktion' },
      { id: 'YAcUxMijrx4', titel: 'Tal som följer varandra' },
      { id: 'VlMJXA95eVU', titel: 'Flera personer och saker' },
      { id: 'ZnhbsnpMrqo', titel: 'Omkrets' },
      { id: 'lmk_IgsQNeI', titel: 'Vinklar' }
    ]
  };

  // ELEVTEXT som fält (intro/varning/titel) — elevtext-låset ser bara kända fältnamn, inte textContent-tilldelningar.
  var TEXT = {
    tom:   { intro: 'Ingen föreläsning ännu för det här delkapitlet. Öva och färdighetsträna så länge – filmen läggs in här när den är klar.' },
    notis: { intro: 'Genomgångar till delkapitlets färdigheter. Filmerna laddas från YouTube först när du klickar på play – inget hämtas därifrån innan dess.' },
    spela: { titel: 'Spela film' }, spelas: { titel: 'Spelas nu' }, tagg: { titel: 'Föreläsning' },
    yt:    { titel: 'Filmen startar inte? Öppna den på YouTube ↗' }
  };

  function delkapitelFor(delNr){
    var bok = window.AK8_K1_BOK || { delkapitel: [] };
    return (bok.delkapitel || []).filter(function(d){ return d.nr === delNr; })[0] || null;
  }
  function videorFor(delId){ return AK8_FORELASNINGAR[delId] || []; }

  // CSS injiceras EN gång av modulen — kontraktet bär sitt eget utseende, sidan kopierar inget.
  // Använder sidans --tokens (navy/gold/paper) med fallbacks.
  var CSS = ''
    + '.forel-wrap{max-width:820px;margin:0 auto;padding:22px 24px 44px;}'
    + '.forel-notis{display:flex;gap:12px;align-items:flex-start;font-size:13.5px;color:var(--ink-soft,#3d3630);background:var(--paper-lt,#faf7f1);border:1px solid var(--paper-dk,#ede6d6);border-left:4px solid var(--gold,#9a7228);border-radius:6px;padding:12px 16px;margin-bottom:18px;line-height:1.55;}'
    + '.forel-notis .ikon{font-size:18px;flex-shrink:0;}'
    + '.forel-tom{font-size:14px;color:var(--ink-faint,#7a6e65);font-style:italic;background:var(--paper-lt,#faf7f1);border:1px dashed var(--paper-dk,#ede6d6);border-radius:8px;padding:18px 20px;line-height:1.6;}'
    + '.lecture-list{display:flex;flex-direction:column;gap:10px;}'
    + '.lecture-card{display:flex;align-items:center;gap:16px;background:var(--paper-lt,#faf7f1);border:1px solid var(--paper-dk,#ede6d6);border-radius:10px;padding:12px 16px;cursor:pointer;transition:border-color .15s,box-shadow .15s;}'
    + '.lecture-card:hover{border-color:var(--gold-lt,#c49a40);box-shadow:0 2px 10px rgba(15,30,46,.07);}'
    + '.lecture-card.is-playing{border-color:var(--gold,#9a7228);background:#fbf4e4;}'
    + '.lecture-thumb{position:relative;width:120px;height:68px;flex-shrink:0;border-radius:6px;overflow:hidden;background:linear-gradient(135deg,var(--navy,#0f1e2e),var(--navy-mid,#1c3550));display:flex;align-items:center;justify-content:center;}'
    + '.lecture-play{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.5);}'
    + '.lecture-play span{color:#fff;font-size:15px;margin-left:2px;}'
    + '.lecture-card:hover .lecture-play{background:var(--gold,#9a7228);border-color:var(--gold,#9a7228);}'
    + '.lecture-meta{flex:1;min-width:0;}'
    + '.lecture-title{font-size:16px;font-weight:600;color:var(--ink,#12110f);}'
    + '.lecture-tag{font-family:var(--cinzel,serif);font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-faint,#7a6e65);margin-top:3px;}'
    + '.lecture-state{font-family:var(--cinzel,serif);font-size:11px;letter-spacing:.06em;color:var(--gold,#9a7228);flex-shrink:0;}'
    + '.lecture-player{display:none;margin:12px 0;}.lecture-player.is-open{display:block;}'
    + '.lecture-frame{position:relative;width:100%;padding-top:56.25%;border-radius:10px;overflow:hidden;background:#000;}'
    + '.lecture-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;}'
    + '.lecture-yt-link{display:inline-block;margin-top:8px;font-size:12.5px;color:var(--blue,#2f6ea0);text-decoration:none;}.lecture-yt-link:hover{text-decoration:underline;}'
    + '@media(max-width:560px){.lecture-thumb{width:92px;height:52px;}}';
  function injiceraCss(){
    if(document.getElementById('ak8-forel-css')) return;
    var s = document.createElement('style'); s.id = 'ak8-forel-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  // Rendera Föreläsning-flikens innehåll. panelEl = <section data-panel="forelasning">, delNr = bokens nr.
  function renderForelFlik(panelEl, delNr){
    var dk = delkapitelFor(delNr);
    renderFilmer(panelEl, dk ? videorFor(dk.id) : []);
  }

  // Nyckel-ingången: samma yta, men delId anges direkt (sjuans delkapitel har ingen AK8_K1_BOK).
  function renderFlik(panelEl, delId){ renderFilmer(panelEl, videorFor(delId)); }

  function renderFilmer(panelEl, filmer){
    if(!panelEl) return;
    injiceraCss();
    filmer = filmer || [];
    var wrap = document.createElement('div'); wrap.className = 'forel-wrap';

    if(!filmer.length){
      var tom = document.createElement('div'); tom.className = 'forel-tom';
      tom.textContent = TEXT.tom.intro;
      wrap.appendChild(tom);
      panelEl.innerHTML = ''; panelEl.appendChild(wrap);
      return;
    }

    var notis = document.createElement('div'); notis.className = 'forel-notis';
    notis.innerHTML = '<span class="ikon">🎬</span><div>' + TEXT.notis.intro + '</div>';
    wrap.appendChild(notis);

    // en delad spelare som flyttas under det klickade kortet (samma som nian)
    var aktivKort = null;
    var player = document.createElement('div'); player.className = 'lecture-player';
    player.innerHTML = '<div class="lecture-frame"></div><a class="lecture-yt-link" target="_blank" rel="noopener">' + TEXT.yt.titel + '</a>';
    function stang(){
      if(aktivKort){ aktivKort.classList.remove('is-playing'); aktivKort.querySelector('.lecture-state').textContent = TEXT.spela.titel; }
      player.classList.remove('is-open'); player.querySelector('.lecture-frame').innerHTML = '';
      aktivKort = null;
    }
    function spela(card, f){
      if(aktivKort === card){ stang(); return; }
      stang();
      aktivKort = card; card.classList.add('is-playing'); card.querySelector('.lecture-state').textContent = TEXT.spelas.titel;
      var origin = (location.origin && location.origin.indexOf('http') === 0) ? '&origin=' + encodeURIComponent(location.origin) : '';
      player.querySelector('.lecture-frame').innerHTML = '<iframe src="https://www.youtube.com/embed/' + f.id
        + '?rel=0&playsinline=1' + origin + '" title="' + f.titel
        + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
      player.querySelector('.lecture-yt-link').href = 'https://youtu.be/' + f.id;
      player.classList.add('is-open');
      card.insertAdjacentElement('afterend', player);
      player.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    var lista = document.createElement('div'); lista.className = 'lecture-list';
    filmer.forEach(function(f){
      var card = document.createElement('div'); card.className = 'lecture-card';
      // INGEN extern tumnagel — lokal play-platshållare. YouTube laddas först vid klick (spela).
      card.innerHTML = '<div class="lecture-thumb"><span class="lecture-play"><span>▶</span></span></div>'
        + '<div class="lecture-meta"><div class="lecture-title">' + f.titel + '</div><div class="lecture-tag">' + TEXT.tagg.titel + '</div></div>'
        + '<div class="lecture-state">' + TEXT.spela.titel + '</div>';
      card.addEventListener('click', function(){ spela(card, f); });
      lista.appendChild(card);
    });
    wrap.appendChild(lista);
    panelEl.innerHTML = ''; panelEl.appendChild(wrap);
  }

  // renderFilmer exporteras för uppgiftssidans "Visa genomgång": samma yta, men bara bladets egen film.
  window.AK8_FOREL = { register: AK8_FORELASNINGAR, videorFor: videorFor, renderForelFlik: renderForelFlik, renderFlik: renderFlik,
                       renderFilmer: renderFilmer };
  window.FOREL     = window.AK8_FOREL;   // samma modul, namn utan årskurs (sjuan monterar mot denna)
})();
