/* ak8-blad-ui.js — DELAT UI-lager för åk8 Öva-blad (d1–d4).
   Presentation/interaktion — INGEN mattelogik. Motorernas generatorer och checkar är orörda;
   varje motor lånar bara UI härifrån. Innehåll:
     · numrering (grupp "N." + rad a/b/c)
     · auto-växande rutor (grow)
     · uttrycks-celler med bråk-/potens-byggare (ansCell/cellRead/insertWidget)
     · keypad fast längst ned på skärmen (keypadHTML) + inmatning (bindSheet)
     · enter → nästa ruta, auto-fokus, ✓/✗-bock + puls, clear-on-edit, auto-mellanslag i mellanled
     · skriv-ut-knapp
   Exponeras som window.AK8_UI. Laddas FÖRE blad-ak8-dN.js.  CSS: ak8-blad-ui.css. */
(function(){
  'use strict';

  // ── numerik (samma normalisering som motorerna) ──
  /* TALRUTAN LÄSER TALET — OCH BARA TALET (Joachim 2026-11-22). Förr parseFloat: den slutar läsa vid första tecken
     som inte hör till talet, så "22+1" lästes som 22 och "5.5 + 1" som 5,5 — en räkning efter talet godkändes.
     Nu: talet läses helt; efter det får bara en ENHET stå ("28 kr" → 28, "5 år" → 5, "60 km/h", "25 %", "12 cm²").
     Allt annat efter talet (+1, · 2, = 5, ², kr + 5) gör rutan oläslig = fel. Delad: alla talrutor går hit. */
  var ENHET_EFTER = /^[a-zåäö%°‰][a-zåäö%°‰²³\/.]*$/i;
  function pNum(s){
    if(s == null) return NaN;
    s = String(s).replace(/[\s ]/g, '').replace(/[−–—]/g, '-').replace(',', '.');   // FAS1: även en-/em-dash, ej bara U+2212
    if(s === '') return NaN;
    var m = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/i.exec(s);
    if(!m) return NaN;
    var rest = s.slice(m[0].length);
    if(rest !== '' && !ENHET_EFTER.test(rest)) return NaN;
    return parseFloat(m[0]);
  }
  /* TUSENTALSMELLANSLAG: 1 400 är samma tal som 1400, och båda skrivsätten ska godtas —
     "flera skrivsätt, samma värde" (doc/KONVENTIONER.md §3). Bara mellanslag MELLAN TVÅ SIFFROR
     tas bort, så att mellanslag kring räknetecken (3 · 4, autoSpace) och decimalkomma (6,8) är
     orörda: 1 400,5 blir 1400,5. Loopen klarar flera grupper (1 400 000 → 1400000), eftersom en
     global ersättning inte tar överlappande träffar. NBSP och narrow NBSP räknas som mellanslag
     — det är dem en kopierad siffra ur ett dokument ofta bär.
     pNum strippar ALLA mellanslag och behövde inget tillägg; det här finns för de rättare som
     använder parseInt på elevens text (provbyggaren, sjuans bråkblad). */
  function avTusental(s){
    var t = String(s == null ? '' : s), f;
    do { f = t; t = t.replace(/(\d)[\s  ](\d)/g, '$1$2'); } while(t !== f);
    return t;
  }
  // Heltalsläsning med samma sanering som pNum, men parseInt-semantik bevarad (en kvot-ruta som
  // får "1.5" ger 1, precis som förut). Ersätter rått parseInt(el.value, 10) i rättarna.
  function pInt(s){
    if(s == null) return NaN;
    var t = avTusental(s).replace(/[\s ]/g, '').replace(/[−–—]/g, '-').replace(',', '.');
    if(t === '') return NaN;
    /* TALRUTAN LÄSER TALET (Joachim 2026-11-22, som pNum): en räkning efter talet gör rutan oläslig ("8+1" lästes som
       8). En decimaldel läses bort som förut (parseInt-semantiken: "1.5" → 1) och en enhet efter talet godtas. */
    var m = /^[-+]?\d+/.exec(t);
    if(!m) return NaN;
    var rest = t.slice(m[0].length).replace(/^\.\d*/, '');
    if(rest !== '' && !ENHET_EFTER.test(rest)) return NaN;
    return parseInt(m[0], 10);
  }
  // Aritmetik-utvärderare (byte-identisk med mellanleds-motorn): + − · / parenteser.
  function evalArith(s){
    s = String(s).replace(/[\s ]/g, '').replace(/[−–—]/g, '-').replace(/[·×x]/g, '*').replace(/[÷:]/g, '/').replace(/,/g, '.');   // ÷ och : (tangentbordets division, KONVENTIONER K-H2) → /; sanering: en-/em-dash, ej bara U+2212
    if(!/^[-0-9.*/+()]*$/.test(s) || s === '') return NaN;
    var i = 0;
    function expr(){ var v = term(); while(s[i] === '+' || s[i] === '-'){ var o = s[i++], t = term(); v = o === '+' ? v + t : v - t; } return v; }
    function term(){ var v = factor(); while(s[i] === '*' || s[i] === '/'){ var o = s[i++], f = factor(); v = o === '*' ? v * f : v / f; } return v; }
    function factor(){ if(s[i] === '+'){ i++; return factor(); } if(s[i] === '-'){ i++; return -factor(); } if(s[i] === '('){ i++; var v = expr(); if(s[i] === ')') i++; return v; } var m = /^[0-9]*\.?[0-9]+/.exec(s.slice(i)); if(!m) return NaN; i += m[0].length; return parseFloat(m[0]); }
    var r = expr(); return i === s.length ? r : NaN;
  }
  function inTal(sm){ return '<input class="ak8-in' + (sm ? ' ak8-in-sm' : '') + '" inputmode="text" autocomplete="off">'; }

  // ── NUMRERING ──
  function gruppRubrik(nr, rubrik, hint){ return '<div class="ovn-grupp-rubrik">' + nr + '. ' + rubrik + '</div>' + (hint ? '<div class="ak8-hint">' + hint + '</div>' : ''); }
  // Injicerar bokstavs-etikett (a,b,c…) först i en .ak8-rad; hoppar över icke-uppgiftsrader.
  // EN ETIKETTKÄLLA (order 2026-09-21): en rad som bär egna deluppgifts-etiketter (.ak8-linje-nr — flera tallinjer i
  // samma rad, d2/d3) får INGEN radetikett; de inre etiketterna numreras i stället i gruppens löpande bokstavsföljd
  // (a, b … c). Förr satte bladmotorn a) på raden OCH tallinjen a) på första linjen → "a) a)".
  function injLabelN(html, bokIndex){
    if(!/^<div class="ak8-rad[^"]*">/.test(html)) return { html: html, antal: 0 };
    var n = 0, h = html.replace(/(class="ak8-linje-nr"[^>]*>)[a-z]\)/g, function(m, p){ return p + String.fromCharCode(97 + ((bokIndex + n++) % 26)) + ')'; });
    if(n) return { html: h, antal: n };
    return { html: html.replace(/^(<div class="ak8-rad[^"]*">)/, '$1<span class="ovn-label">' + String.fromCharCode(97 + (bokIndex % 26)) + ')</span>'), antal: 1 };
  }
  function injLabel(html, bokIndex){ return injLabelN(html, bokIndex).html; }
  // Renderar en grupps rader med bokstavs-numrering (reset per grupp). renderRad: (rad)->html.
  function renderGrupp(grupp, nr, renderRad){
    var html = gruppRubrik(nr, grupp.rubrik, grupp.hint), bokN = 0;
    /* K-A: en deluppgift får ingen bokstav. Deluppgifterna räknas i den RENDERADE raden — en rad
       med egna linje-etiketter (flera tallinjer i samma rad) bär så många deluppgifter den har,
       en vanlig rad med en svarsruta bär en, och en ren figurrad bär ingen. */
    var bitar = grupp.rader.map(renderRad);
    function delarI(h){
      var m = h.match(/class="ak8-linje-nr"/g);
      if(m) return m.length;
      return /<input/.test(h) ? 1 : 0;
    }
    var delar = bitar.reduce(function(a, h){ return a + delarI(h); }, 0);
    bitar.forEach(function(h){
      if(delar <= 1){ html += h; return; }               // en deluppgift: ingen bokstav
      var lb = injLabelN(h, bokN); html += lb.html; bokN += lb.antal;
    });
    return html;
  }
  // ── PER-RUTA-MARKERING (order 2026-09-21): i en rad med flera rutor visar VARJE ruta sin egen status
  //    (res.per = [bool …] i rutornas ordning); raden är rätt (✓) bara om alla rutor är rätt (res.ok). Saknar
  //    checken per (envärdes-rader, val-rader) markeras alla rutor med res.ok som förr. ──
  //    res.perCell = { roll: bool } markerar per svarscell ([data-r]) när en cell rymmer flera rutor (uttrycks-/bråkceller).
  function markeraRutor(el, res){
    var ins = el.querySelectorAll('.ak8-in'), per = res && res.per, perCell = res && res.perCell;
    var perOk = per && per.length === ins.length;
    Array.prototype.forEach.call(ins, function(i, k){
      if(i.closest('.ak8-extra')) return;
      // OBESVARAD RUTA FÄRGAS INTE. En rad kan vara delvis ifylld — då ska bara de rutor eleven
      // faktiskt skrivit i få en färg. En tom ruta är något hon inte hunnit till, inte ett fel.
      if(String(i.value).trim() === '') return;
      var ok = res.ok;
      if(perOk) ok = per[k];
      else if(perCell){ var c = i.closest('[data-r]'); if(c && c.dataset.r in perCell) ok = perCell[c.dataset.r]; }
      i.classList.add(ok ? 'ak8-ok' : 'ak8-fel');
    });
  }

  // ── FRI EQUALITY-KEDJA (DELAD): "uttryck = [led] = [led] … + led". Används av d6 (låna),
  //    d7 (förkorta/förenkla-innan) och division (två-varianter m.m.). EN ledruta = "=" + ansCell.
  //    kedjeCeller() ger led-cellernas expr i ordning (mata Likhetsrattare.provaKedja). "+ led"-knappen
  //    avslöjar nästa dolda extra-ruta (wiras i bindSheet). Ett enda "=" per del (inget efter uttrycket).
  function ledWrap(role, extra){ return '<span class="ak8-ledwrap' + (extra ? ' ' + extra : '') + '"><span class="ovn-text ak8-eq">=</span>' + ansCell(role) + '</span>'; }
  // FRI KEDJA (Joachims modell, 2026-09-15): startläge = ETT mellanled + svarsruta (L0, L1 synliga) —
  // minimikravet som påminner om att vägen ska visas. "+ led" avslöjar nästa dolda led (L2, L3) för den
  // som räknar i flera steg; "− led" tar bort det senast tillagda igen (töms + göms). Antalet är
  // elevens val, inte uppgiftens. Rättas på värde per led (provaKedja); formkravet ("förlängningen med
  // räknesättet kvar") uttrycks i uppgiften + kravet på minst ett ifyllt mellanled, inte av rättaren.
  var LED_TEXT = { mer: { titel: '+ led' }, mindre: { titel: '− led' } };   // elevtext som fält (låset ser titel:)
  function kedjaRadHTML(idx, qHTML){
    var celler = '';
    for(var k = 0; k < 4; k++) celler += ledWrap('L' + k, k >= 2 ? 'ak8-extra' : '');
    return '<div class="ak8-rad ak8-rad-kedja ak8-lana" data-idx="' + idx + '"><span class="ak8-q">' + qHTML + '</span>' + celler
      + '<button type="button" class="ak8-mer" data-mer>' + LED_TEXT.mer.titel + '</button><button type="button" class="ak8-mer ak8-mindre" data-mindre hidden>' + LED_TEXT.mindre.titel + '</button></div>';
  }
  // Tillagt led: avslöja nästa dolda / göm+töm det senast avslöjade. Knapparna följer läget.
  function ledAvsloja(rad){
    var d = rad.querySelector('.ak8-extra'); if(!d) return null;
    d.classList.remove('ak8-extra'); grow(d.querySelector('input')); ledKnappar(rad); return d;
  }
  function ledGom(rad, wrap){
    var synliga = [].filter.call(rad.querySelectorAll('.ak8-ledwrap'), function(w){ return !w.classList.contains('ak8-extra'); });
    var w = wrap || synliga[synliga.length - 1];
    if(!w || synliga.length <= 2) return null;                       // minimum (mellanled + svar) rörs aldrig
    w.querySelectorAll('.ak8-in').forEach(function(i){ i.value = ''; });
    // töm även byggda widgets (bråk/potens) så ledet är rent nästa gång det avslöjas
    var expr = w.querySelector('.ak8-expr'); if(expr) expr.innerHTML = txtHTML();
    w.classList.add('ak8-extra'); ledKnappar(rad);
    var kvar = [].filter.call(rad.querySelectorAll('.ak8-ledwrap'), function(x){ return !x.classList.contains('ak8-extra'); });
    return kvar[kvar.length - 1];
  }
  function ledKnappar(rad){
    var extra = rad.querySelectorAll('.ak8-extra').length, tot = rad.querySelectorAll('.ak8-ledwrap').length;
    var mer = rad.querySelector('[data-mer]'), mindre = rad.querySelector('[data-mindre]');
    if(mer) mer.hidden = extra === 0;
    if(mindre) mindre.hidden = (tot - extra) <= 2;
  }
  function kedjaCeller(radEl){ return [].slice.call(radEl.querySelectorAll('.ak8-cell .ak8-expr')); }

  // ── EVIDENSEN FÖLJER FÖRSTA FÖRSÖKET PER RUTA ──
  // Kontrollera loggade förr varje besvarad ruta vid VARJE tryck: fel svar gav [fel], rättat gav
  // [fel, ratt], och ett tredje tryck [fel, ratt, ratt]. Eftersom mastery räknar rätt-eventen kunde
  // eleven rätta sig fram till grönt. Nu räknas det första försöket; senare tryck ändrar vad hon
  // SER, inte vad som loggats. Flaggan sitter på elementet — ett nytt blad ger ett nytt försök.
  // el = rutan (eller radens element när svaret är en enhet av flera rutor).
  function loggaForstaForsoket(el, store, nod, ok){
    if(!el || !nod || !store || !store.loggaForsok) return false;
    if(el.dataset.loggat) return false;
    el.dataset.loggat = '1';
    store.loggaForsok(nod, ok ? 'ratt' : 'fel');
    return true;
  }

  // ── AUTO-VÄXANDE RUTA ──
  // opts.min = golv i pixlar (rutans egen bredd). Utan opts: åttans egna minimum per roll.
  //
  // MÅTTET ÄR EN FORM, INTE ETT TAK. En smal exponentruta ska SE ut som en exponent när den är
  // tom — men mellanledet i 3⁴ · 3⁵ skrivs 4 + 5, och då ska rutan följa med. För de rutor vars
  // bredd är formgiven i CSS läses måttet ur rutan själv och blir golv; för övriga gäller
  // rollkonstanten som förut.
  var EGET_MATT = '.ak8-pexp,.ak8-gpe,.ak8-pbase,.ak8-gpb';
  function egetMatt(inp){
    if(inp.dataset.golv == null){
      var inline = inp.style.width;
      inp.style.width = '';                                   // mät utan vår egen inline-bredd
      var w = Math.round(inp.getBoundingClientRect().width);
      inp.style.width = inline;
      if(w > 0) inp.dataset.golv = String(w);                  // osynlig ruta mäts nästa gång
    }
    return Number(inp.dataset.golv || 0);
  }
  // TAKET MÄTS, det är ingen konstant. Förr stannade varje ruta på 340 px oavsett hur mycket plats
  // raden hade. MÄTT på åttans d3, uppgift 3b: rutans eget facit (40 tecken, 334 px) rymdes med sex
  // pixlars marginal — men en längre text stannade på exakt 340 px fast raden slutade 246 px längre
  // höger, och efter ändringen växer samma ruta till 557 px. Ett tak på en pixel från att klippa är
  // inget tak, det är en slump.
  //
  // 340 är GOLV för taket, aldrig tak: finns inte så mycket plats — telefonvy, ruta i en tabellcell
  // — gäller 340 precis som förut, så ingen ruta i boken krymper av det här.
  function takFor(inp){
    // HÅLLAREN SÖKS FRÅN FÖRÄLDERN. closest() matchar elementet självt, och svarsrutan bär
    // .ovn-kedja — en sökning från rutan gav rutan tillbaka, mätte dess plats mot dess egen
    // högerkant (alltid noll) och föll tillbaka på golvet 340. Mätt: lång text stannade på exakt
    // 340 px fast raden slutade 246 px längre höger.
    var p = inp.parentElement;
    var holl = p && (p.closest('.ovn-rad, .ak8-rad, .ovn-grupp') || p);
    if(!holl) return 340;
    var h = holl.getBoundingClientRect(), r = inp.getBoundingClientRect();
    if(!h.width || !r.width) return 340;                 // omätbar (dold flik): behåll det gamla
    var pad = parseFloat(getComputedStyle(holl).paddingRight) || 0;
    /* TVÅ MÅTT, DET STÖRRE GÄLLER. grow mäter med rutan hoptryckt till 1ch, och då får allt plats
       på en rad — rutan ligger långt ut till höger och "platsen kvar" blir mindre än golvet. Men
       en ruta som växer bryter till en EGEN rad, och där har den hela radens bredd. Mätt: rutan
       låstes vid 340 px fast raden var 674 bred och texten behövde 614. */
    var kvarPaRaden = h.right - pad - r.left - 8;
    var helRad = h.width - pad - 40;        // 40 px: etikett/tecken som följer med på den egna raden
    return Math.max(340, Math.floor(Math.max(kvarPaRaden, helRad)));
  }
  // TEXTEN MÄTS, INTE BARA RUTANS SCROLLBREDD ("Breda rutor", Joachim 2026-12-10: måttet är ett golv i
  // varje svarsruta). grow räknade scrollWidth + 6, och i en ruta med utfyllnad och ram (border-box)
  // stod texten kvar bortom kanten. MÄTT med smalruta-svepet: k2:s bråkceller "1234" behöver 42 px och
  // fick 32, åttans byggda bråk "144" behöver 27 och fick 22, mellanledsrutorna i k2 d3 växte inte alls.
  // Kravet är textens bredd i rutans typsnitt plus utfyllnad och ram; rutan blir aldrig smalare än det,
  // upp till taket. En tom ruta har inget krav, så den ser ut precis som förut.
  var _matCtx = null;
  function textKrav(inp){
    if(!inp.value) return 0;
    if(!_matCtx){ try{ _matCtx = document.createElement('canvas').getContext('2d'); }catch(e){} if(!_matCtx) return 0; }
    var cs = getComputedStyle(inp);
    _matCtx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    var krav = Math.ceil(_matCtx.measureText(inp.value).width) + 2;
    if(cs.boxSizing === 'border-box'){
      krav += (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0)
            + (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0);
    }
    return krav;
  }
  function tackText(inp, tak){
    var krav = textKrav(inp), w = parseFloat(inp.style.width) || 0;
    if(krav > w) inp.style.width = Math.min(krav, tak) + 'px';
  }
  function grow(inp, opts){
    if(!inp) return;
    // Stående bråk-ruta (fr-ruta): KOMPAKT – storlek efter täljare/nämnare, INTE utdragen till textbredd.
    // Gäller BARA bråk byggda i en uttrycks-cell (.ak8-expr); förrenderade bråk-svar (d5/d7 kanoniska
    // bcell) ligger utanför .ak8-expr och behåller sin CSS-bredd.
    if(inp.classList.contains('fr-ruta')){
      if(!inp.closest('.ak8-expr')){
        // Förrenderat bråk-svar (d5/d7 kanoniska bcell): CSS-bredden är rutans FORM och behålls
        // när den är tom — men som golv. Förr returnerade grow här, och en täljare som var bredare
        // än formen klipptes tyst. Samma felklass som exponentrutan: ett mått utan koppling.
        var golvB = egetMatt(inp);
        inp.style.width = '1ch';
        var takB = takFor(inp);
        inp.style.width = Math.max(golvB, Math.min(inp.scrollWidth + 6, takB)) + 'px';
        tackText(inp, takB);
        return;
      }
      inp.style.width = '1ch';
      inp.style.width = Math.max(18, Math.min(inp.scrollWidth + 2, 120)) + 'px';
      tackText(inp, 120);
      return;
    }
    var min = (opts && opts.min) || (inp.classList.contains('ak8-exprtxt') ? 16 : (inp.classList.contains('ak8-pexp') ? 26 : inp.classList.contains('ak8-in-sm') ? 34 : 74));
    // Rutor vars bredd är formgiven för innehållet (potensens och grundpotensens bas/exponent):
    // CSS-måttet är GOLVET, inte ett tak som rollkonstanten får skriva över. Utan detta öppnade
    // exponentrutan som 26 px fast .pot sup .ak8-pexp bett om 44 — ett tecken i stället för 4 + 5.
    if(!(opts && opts.min) && inp.matches(EGET_MATT)) min = Math.max(min, egetMatt(inp));
    if(inp.value === '' && inp.classList.contains('ak8-exprtxt')){
      var ex = inp.closest('.ak8-expr');   // tom OCH ensam i cellen (inget bråk/potens byggt) → full svarsbredd
      if(ex && !ex.querySelector('.ovn-brak, .ak8-pot') && ex.querySelectorAll('.ak8-exprtxt').length === 1) min = 74;
    }
    inp.style.width = '1ch';
    var tak = takFor(inp);
    inp.style.width = Math.max(min, Math.min(inp.scrollWidth + 6, tak)) + 'px';
    tackText(inp, tak);
  }

  // VÄXT MED RUTANS EGET MÅTT SOM GOLV — för kärnor utanför åttans blad (sjuans bråk-släkt), där
  // rollkonstanterna inte gäller: en 26 px stegruta ska inte bli 74 px, den ska stanna på 26 och
  // växa först när talet kräver det. Tom ruta ser ut precis som förut.
  function vaxMedGolv(inp){
    if(!inp) return;
    var golv = egetMatt(inp);
    if(!golv) return;                    // osynlig ruta: mät inte, väx inte — nästa gång den syns
    grow(inp, { min: golv });
  }

  // ── UTTRYCKS-CELL (text + inbäddade bråk/potenser; byggs via keypadens byggar-knappar) ──
  function txtHTML(ph){ return '<input class="ak8-in ak8-exprtxt" inputmode="text" autocomplete="off"' + (ph ? '' : '') + '>'; }
  function fracHTML(){ return '<span class="ovn-brak"><span class="ovn-brak-taljare"><input class="ak8-in fr-ruta ak8-frt" inputmode="text" autocomplete="off"></span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare"><input class="ak8-in fr-ruta ak8-frn" inputmode="text" autocomplete="off"></span></span>'; }
  function potHTML(){ return '<span class="pot ak8-pot"><input class="ak8-in ak8-in-sm ak8-pbase" inputmode="text" autocomplete="off"><sup><input class="ak8-in ak8-in-sm ak8-pexp" inputmode="text" autocomplete="off"></sup></span>'; }
  function ansCell(role, ph){ return '<span class="ak8-cell" data-r="' + role + '"><span class="ak8-expr">' + txtHTML(ph) + '</span></span>'; }
  // FAS4: förrenderad TVÅFÄLTS-potenscell — bas-fält + upphöjt exponent-fält, var sitt platshållarord, så
  // eleven ser direkt att det är två fält (bas resp. exponent) i stället för en avklippt "bas^exp"-ruta som
  // krävde potens-knappen. cellRead läser den som kind:'pot' (en .ak8-pot, ingen ifylld exprtext). expWide =
  // bredare exp-fält för mellanledets OBERÄKNADE uttryck (t.ex. 4+5); .ak8-pexp ger uttrycks-läge (+ aktiv).
  function potAnsCell(role, basePh, expPh){
    // Fältbredden styrs av grow() ur platshållar-längden (ak8-in-sm-grenen) → "uttryck" (mellanled) blir
    // bredare än "tal"/"n" (svar) av sig självt; ingen inline-bredd behövs.
    return '<span class="ak8-cell" data-r="' + role + '"><span class="ak8-expr">'
      + '<span class="pot ak8-pot"><input class="ak8-in ak8-in-sm ak8-pbase" inputmode="text" autocomplete="off"' + (basePh ? '' : '') + '>'
      + '<sup><input class="ak8-in ak8-in-sm ak8-pexp" inputmode="text" autocomplete="off"' + (expPh ? '' : '') + '></sup></span>'
      + '</span></span>';
  }
  // ── STAPLAT KOMPLEX-BRÅK (DELAD byggsten) — ett bråk vars täljare OCH nämnare själva är
  //    uttrycks-celler (nästlade .ak8-expr). Låter förlänga-metoden VISA att nämnaren blir 1.
  //    Återanvänds i algebrans division av rationella uttryck + nian. Additivt: befintliga
  //    .ovn-brak-celler orörda. Serialisering/tokenisering rekurserar in i de nästlade cellerna. ──
  function kbSubExpr(){ return '<span class="ak8-expr ak8-kbsub">' + fracHTML() + txtHTML() + '</span>'; }
  function komplexBrakHTML(){
    return '<span class="ovn-kbrak">'
      + '<span class="ovn-kbrak-topp">' + kbSubExpr() + '</span>'
      + '<span class="ovn-kbrak-streck"></span>'
      + '<span class="ovn-kbrak-botten">' + kbSubExpr() + '</span>'
      + '</span>';
  }
  // En hel svarscell (data-r) vars uttryck ÄR ett komplex-bråk (för mellanled i förlänga-metoden).
  function komplexBrakCell(role){ return '<span class="ak8-cell" data-r="' + role + '"><span class="ak8-expr ak8-kbwrap">' + komplexBrakHTML() + '</span></span>'; }
  function exprSerialize(expr){
    var s = '';
    Array.prototype.forEach.call(expr.children, function(ch){
      if(ch.classList.contains('ak8-exprtxt')) s += ch.value;
      else if(ch.classList.contains('ovn-brak')) s += '(' + ch.querySelector('.ak8-frt').value + '/' + ch.querySelector('.ak8-frn').value + ')';
      else if(ch.classList.contains('ak8-pot')){ var b = pNum(ch.querySelector('.ak8-pbase').value), e = evalArith(ch.querySelector('.ak8-pexp').value); s += '(' + ((isFinite(b) && isFinite(e)) ? Math.pow(b, e) : 'NaN') + ')'; }
      else if(ch.classList.contains('ovn-kbrak')){ var top = ch.querySelector('.ovn-kbrak-topp .ak8-expr'), bot = ch.querySelector('.ovn-kbrak-botten .ak8-expr'); s += '((' + (top ? exprSerialize(top) : '') + ')/(' + (bot ? exprSerialize(bot) : '') + '))'; }
    });
    return s;
  }
  function cellRead(scope, role){
    var expr = scope.querySelector('.ak8-cell[data-r="' + role + '"] .ak8-expr'); if(!expr) return { kind:'val', num:NaN };
    var fracs = expr.querySelectorAll('.ovn-brak'), pots = expr.querySelectorAll('.ak8-pot'), texts = expr.querySelectorAll('.ak8-exprtxt');
    var textFilled = false; Array.prototype.forEach.call(texts, function(t){ if(t.value.trim() !== '') textFilled = true; });
    if(fracs.length === 1 && pots.length === 0 && !textFilled){
      var t = pNum(fracs[0].querySelector('.ak8-frt').value), n = pNum(fracs[0].querySelector('.ak8-frn').value);
      return { kind:'frac', t:t, n:n, num:(isFinite(t) && isFinite(n) && n !== 0) ? t / n : NaN };
    }
    if(pots.length === 1 && fracs.length === 0 && !textFilled){
      var b = pNum(pots[0].querySelector('.ak8-pbase').value), e = evalArith(pots[0].querySelector('.ak8-pexp').value);
      return { kind:'pot', base:b, exp:e, num:Math.pow(b, e) };
    }
    return { kind:'val', num: evalArith(exprSerialize(expr)) };
  }
  // ── EN BRÅKKNAPP (order 2026-09-21): står markören i en täljare eller nämnare skapas bråket DÄR — det stående bråket
  //    blir ett staplat komplexbråk (.ovn-kbrak) vars sida med markören får ett inre bråk, den andra sidan behåller sitt
  //    innehåll som vanlig ruta (får sitt inre bråk när eleven trycker där). Eleven bygger komplexbråket steg för steg,
  //    som på papper. Fungerar på alla djup, eftersom kbrakets sidor är .ak8-expr.
  function brakDar(active){
    var fr = active.closest('.ovn-brak'); if(!fr) return null;
    var frt = fr.querySelector('.ak8-frt'), frn = fr.querySelector('.ak8-frn'); if(!frt || !frn) return null;
    var oExpr = fr.parentNode; if(!oExpr || !oExpr.classList.contains('ak8-expr')) return null;
    var iTopp = active === frt, tVal = frt.value, nVal = frn.value;
    function sida(medBrak){ return '<span class="ak8-expr ak8-kbsub">' + (medBrak ? fracHTML() + txtHTML() : txtHTML()) + '</span>'; }
    var tmp = document.createElement('span');
    tmp.innerHTML = '<span class="ovn-kbrak" data-byggd="1"><span class="ovn-kbrak-topp">' + sida(iTopp) + '</span><span class="ovn-kbrak-streck"></span><span class="ovn-kbrak-botten">' + sida(!iTopp) + '</span></span>';
    var kb = tmp.firstChild;
    var inre = kb.querySelector('.ovn-brak'); inre.setAttribute('data-byggd', '1');
    // den andra sidan behåller sitt tal; sidan med markören: det som stod där hamnar i inre täljaren
    var andraTxt = kb.querySelector(iTopp ? '.ovn-kbrak-botten .ak8-exprtxt' : '.ovn-kbrak-topp .ak8-exprtxt'); andraTxt.value = iTopp ? nVal : tVal;
    inre.querySelector('.ak8-frt').value = iTopp ? tVal : nVal;
    if(!fr.hasAttribute('data-byggd')) kb.setAttribute('data-form', '1');   // förrenderat bråk (svarscell): ihopfällning återställer formen
    oExpr.replaceChild(kb, fr);
    return inre.querySelector('.ak8-frt');
  }
  // Ångra ett inre bråk: tomt, elevbyggt inre bråk i ett kbrak tas bort; är båda sidorna utan inre bråk fälls
  // komplexbråket ihop till det vanliga bråk det var (texterna blir täljare/nämnare igen).
  function inreBrakBort(active){
    if(!/ak8-(frt|frn)/.test(active.className)) return null;
    var fr = active.closest('.ovn-brak'); if(!fr || !fr.hasAttribute('data-byggd')) return null;
    var sub = fr.parentNode; if(!sub || !sub.classList.contains('ak8-kbsub')) return null;
    var kb = sub.closest('.ovn-kbrak'); if(!kb) return null;
    var tom = Array.prototype.every.call(fr.querySelectorAll('.ak8-in'), function(i){ return i.value === ''; }); if(!tom) return null;
    var next = fr.nextElementSibling; var kvar = (next && next.classList.contains('ak8-exprtxt')) ? next.value : '';
    if(next && next.classList.contains('ak8-exprtxt')) next.remove();
    fr.remove();
    var txt = sub.querySelector('.ak8-exprtxt'); if(!txt){ sub.insertAdjacentHTML('beforeend', txtHTML()); txt = sub.querySelector('.ak8-exprtxt'); }
    if(kvar && !txt.value) txt.value = kvar;
    if(!kb.querySelector('.ovn-brak') && kb.hasAttribute('data-byggd')){
      // fäll ihop till vanligt bråk
      var tT = kb.querySelector('.ovn-kbrak-topp .ak8-exprtxt'), tB = kb.querySelector('.ovn-kbrak-botten .ak8-exprtxt');
      var tmp = document.createElement('span'); tmp.innerHTML = fracHTML(); var plain = tmp.firstChild;
      if(!kb.hasAttribute('data-form')) plain.setAttribute('data-byggd', '1');
      plain.querySelector('.ak8-frt').value = tT ? tT.value : ''; plain.querySelector('.ak8-frn').value = tB ? tB.value : '';
      var iTopp = sub.classList.contains('ak8-kbsub') && sub.parentNode.classList.contains('ovn-kbrak-topp');
      kb.parentNode.replaceChild(plain, kb);
      return plain.querySelector(iTopp ? '.ak8-frt' : '.ak8-frn');
    }
    return txt;
  }
  function insertWidget(active, kind){
    if(kind === 'frac' && /ak8-(frt|frn)/.test(active.className)){ var d = brakDar(active); if(d) return d; }
    var expr = active.closest('.ak8-expr'); if(!expr) return null;
    var slot = active; while(slot.parentNode && slot.parentNode !== expr) slot = slot.parentNode;
    if(slot.parentNode !== expr) return null;
    var widget = kind === 'frac' ? fracHTML() : potHTML();
    slot.insertAdjacentHTML('afterend', widget + txtHTML());
    slot.nextElementSibling.setAttribute('data-byggd', '1');   // ELEVEN byggde den → får raderas bort (förrenderade widgets är cellens form och stannar)
    return slot.nextElementSibling.querySelector('input');   // kbrak → första nästlade rutan (topp-bråkets täljare)
  }
  function removeWidgetIfEmpty(active){
    if(active.value !== '') return null;
    var inre = inreBrakBort(active); if(inre) return inre;   // ångra ett inre bråk (EN bråkknapp) före kbrak-regeln nedan
    // Komplex-bråk (kbrak): markören i en tom cell inuti ett .ovn-kbrak → ta bort HELA komplex-bråket
    // om det är helt tomt (annars strandar scaffoldet — regexen nedan når bara det inre bråket). Är
    // något ifyllt lämnas det (undvik dataförlust). Det yttre uttrycket är kbrakets närmaste .ak8-expr.
    var kbrak = active.closest('.ovn-kbrak');
    if(kbrak && kbrak.hasAttribute('data-byggd')){
      var allTom = Array.prototype.every.call(kbrak.querySelectorAll('.ak8-in'), function(i){ return i.value === ''; });
      if(!allTom) return null;
      var oExpr = kbrak.closest('.ak8-expr'); if(!oExpr) return null;
      var kw = kbrak; while(kw.parentNode && kw.parentNode !== oExpr) kw = kw.parentNode;
      if(kw.parentNode !== oExpr) return null;
      var kprev = kw.previousElementSibling, knext = kw.nextElementSibling;
      if(knext && knext.classList.contains('ak8-exprtxt')) knext.remove();
      kw.remove();
      return kprev ? (kprev.tagName === 'INPUT' ? kprev : kprev.querySelector('input')) : oExpr.querySelector('input');
    }
    if(!/ak8-(frt|frn|pbase|pexp)/.test(active.className)) return null;
    var expr = active.closest('.ak8-expr'); if(!expr) return null; var w = active; while(w.parentNode && w.parentNode !== expr) w = w.parentNode;
    if(w.parentNode !== expr || !w.hasAttribute('data-byggd')) return null;   // förrenderad (potAnsCell, kanonisk bcell) → stannar
    var prev = w.previousElementSibling, next = w.nextElementSibling;
    if(next && next.classList.contains('ak8-exprtxt')) next.remove();
    w.remove();
    return prev ? (prev.tagName === 'INPUT' ? prev : prev.querySelector('input')) : expr.querySelector('input');
  }

  // ── RADERA = ÅNGRA DET SENASTE (2026-09-15, gäller alla celltyper: keypadens ⌫ och fysiskt Backspace) ──
  // Regel: radera tar bort det senaste eleven gjorde, oavsett vad — en siffra, en bråkruta, en operator,
  // ett helt tillagt mellanled. Förr togs en widget bara bort när markören stod i ett av DESS tomma fält;
  // i den tomma texten EFTER bråket hände ingenting → eleven var fast (samma fel som i potenskapitlet).
  //   1 fältet har tecken            → sista tecknet bort
  //   2 tomt widget-fält, syskonfält ifyllt → hoppa till det (nästa radering äter dess tecken)
  //   3 tom widget helt               → ta bort widgeten, markör i föregående ruta
  //   4 tom text, widget före         → hoppa in i widgetens sista fält (steg 2–3 tar sedan bort den)
  //   5 tom text, inget före, tillagt led → göm ledet igen, markör i föregående led
  // Returnerar rutan som ska ha fokus (eller null om inget mer att ångra).
  function widgetAv(inp){ var expr = inp.closest('.ak8-expr'); if(!expr) return null; var w = inp; while(w.parentNode && w.parentNode !== expr) w = w.parentNode; return w.parentNode === expr ? w : null; }
  function sistaRuta(el){ var ins = el.querySelectorAll('.ak8-in'); return ins.length ? ins[ins.length - 1] : null; }
  function radera(active){
    if(active.value !== ''){ active.value = active.value.slice(0, -1); return active; }
    // 2: tomt widget-fält med ifyllt syskon → dit
    var wi = /ak8-(frt|frn|pbase|pexp)/.test(active.className) ? widgetAv(active) : null;
    if(wi){
      var syskon = [].filter.call(wi.querySelectorAll('.ak8-in'), function(i){ return i !== active && i.value !== ''; });
      if(syskon.length) return syskon[syskon.length - 1];
    }
    // 3 (+ kbrak): helt tom widget bort
    var moved = removeWidgetIfEmpty(active); if(moved) return moved;
    // 3b: inne i ett KOMPLEX-bråk med innehåll kvar i den andra delen (täljare-/nämnar-uttrycket) → dit
    //     (närmast föregående ifyllda ruta, annars sista ifyllda) — annars fastnade raderingen i en tömd del.
    var kb = active.closest('.ovn-kbrak');
    if(kb){
      var alla = [].slice.call(kb.querySelectorAll('.ak8-in')), i = alla.indexOf(active), j;
      for(j = i - 1; j >= 0; j--) if(alla[j].value !== '') return alla[j];
      for(j = alla.length - 1; j > i; j--) if(alla[j].value !== '') return alla[j];
    }
    // 4: tom text med widget före → in i widgetens sista fält
    if(active.classList.contains('ak8-exprtxt')){
      var prev = active.previousElementSibling;
      if(prev && !prev.classList.contains('ak8-exprtxt')){ var s = sistaRuta(prev); if(s) return s; }
      // 5: första rutan i ett TILLAGT led som är tomt → göm ledet
      var wrap = active.closest('.ak8-ledwrap'), rad = active.closest('.ak8-rad');
      if(wrap && rad && !prev && !besvarad(wrap)){
        var synliga = [].filter.call(rad.querySelectorAll('.ak8-ledwrap'), function(w){ return !w.classList.contains('ak8-extra'); });
        if(synliga.length > 2 && synliga[synliga.length - 1] === wrap){ var till = ledGom(rad, wrap); return till ? sistaRuta(till) : null; }
      }
    }
    return null;
  }
  // ── OPERATOR-HOPP (FAS 1): ett räknesätt skrivet med markören i ett bråk-/potensfält hör inte hemma DÄR
  //    ("15+" i nämnaren) utan i texten EFTER widgeten — så uttrycket blir bråk + bråk. ──
  //    UNDANTAG · (mult/div-bladen, 2026-09-15): produkten HÖR hemma i täljare/nämnare — (5·4)/(6·7) är
  //    multiplikationens mellanled och hinten ber om den. Hoppade · ut kunde formen inte skrivas alls.
  //    Vill eleven ha · MELLAN två bråk (3/5 · 7/6) skriver hon det i texten efter bråket (Enter/tryck).
  var OPER = { '+':1, '−':1, '-':1, '/':1, '(':1, ')':1 };
  function operatorMal(active, key){
    if(!OPER[key] || !/ak8-(frt|frn|pbase|pexp)/.test(active.className)) return active;
    var w = widgetAv(active); if(!w) return active;
    var next = w.nextElementSibling;
    if(!next || !next.classList.contains('ak8-exprtxt')){ w.insertAdjacentHTML('afterend', txtHTML()); next = w.nextElementSibling; }
    return next;
  }

  // ── AUTO-MELLANSLAG + RIKTIGA TECKEN i uttrycks-rutor (markören bevaras) ──
  // Uppgiften står "15 − 2³" — då ska elevens rad se likadan ut, inte "15-8". Tre steg, i den här ordningen:
  //   1) riktiga tecken: bindestreck/en-dash/em-dash → − (U+2212), * och × → ·
  //   2) ETT mellanrum på var sida om ett räknetecken som står MELLAN två delar (inledande tecken står tätt: −5)
  //   3) markören flyttas till samma plats i den nya texten (räknat i tecken som inte är mellanslag)
  // Mellanrum som eleven skrivit själv INUTI ett tal (tusental: 4 800 000) lämnas i fred.
  // Rättningen påverkas inte: pNum och evalArith saneras bort både mellanrum och teckenvarianter.
  var UTTRYCKSRUTOR = '.ak8-mel,.ak8-exprtxt,.ak8-in-oms,.ak8-pexp,.ak8-gpe';
  function autoSpace(inp){
    var v = inp.value, pos = inp.selectionStart == null ? v.length : inp.selectionStart;
    var out = v.replace(/[-\u2013\u2014]/g, '\u2212').replace(/[*\u00d7]/g, '\u00b7');
    // = får mellanrum som räknetecknen: kedjan ska läsas "x + 3x = 4x", inte "x + 3x=4x".
    out = out.replace(/\s*([+\u2212\u00b7\/=])\s*/g, function(m, op, i){ return i === 0 ? op : ' ' + op + ' '; });
    if(!/[+\u2212\u00b7\/=]\s*$/.test(out)) out = out.replace(/\s+$/, '');   // mellanrummet efter ett tecken står kvar tills nästa del skrivits
    if(out === v) return;
    var before = v.slice(0, pos).replace(/\s+/g, '').length, np = 0, seen = 0;
    while(np < out.length && seen < before){ if(out[np] !== ' ') seen++; np++; }
    inp.value = out; try { inp.setSelectionRange(np, np); } catch(e){}
  }

  // ── FOKUS-BETEENDE (delat av bindSheet + bindKeypad) ──
  // Ordsvars-ruta (platsvärde: ental/tiondel …) ska INTE ha sifferknappsats → keypaden döljs när en
  // sådan ruta har fokus. Markören är data-nokeypad (opts.hideFor kan byta selektor).
  function arOrdruta(inp, sel){ return !!(inp && inp.matches && sel && inp.matches(sel)); }
  // Den fokuserade rutan får aldrig hamna bakom den fasta keypaden: hamnar den under keypadens
  // överkant (eller ovanför vyn) scrollas den fram. Körs bara vid FOKUS-BYTE, ej vid varje tangenttryck.
  function skrollaFram(kp, inp){
    if(!inp || !kp || kp.classList.contains('keypad-hidden')) return;
    var kr = kp.getBoundingClientRect(), ir = inp.getBoundingClientRect();
    if(ir.bottom > kr.top - 12 || ir.top < 8){
      try { inp.scrollIntoView({ block:'center', behavior:'smooth' }); } catch(e){ inp.scrollIntoView(); }
    }
  }

  /* HÄR LÅG KONTEXT-GRÅNINGEN (tillatnaTecken + graderaKeypad), borttagen 2026-10-03.
     Keypaden är numera ALLTID HELT UPPLÅST — alla tecken tända, på varje yta med inmatning,
     som en miniräknare (doc/KONVENTIONER.md §3). Eleven får välja fel operation; att välja
     räknesätt är elevens ansvar, inte gränssnittets, och rättaren säger efteråt om valet var
     rätt. En grå knapp talade om vilket räknesätt uppgiften ville ha och tog bort själva valet
     som skulle övas.
     Mätt före borttagningen: 100 av 103 ytor hade låsta knappar, 0 ytor helt tända.
     Vaktas av verktyg/keypad-grind.js, som fäller på varje låst knapp. Återinför inte. */

  // ── KEYPAD ──  opts: { ops:[...], builders:bool }
  var VARIABLER = ['x', 'y', 'a', 'b', 'c', 'n'];   // samma uppsättning som algebra-rättaren (alg-brak.js VARS)
  var FRAC_ICON = '<span class="kp-frac"><span class="kp-frac-t"></span><span class="kp-frac-l"></span><span class="kp-frac-n"></span></span>';
  var POT_ICON = '<span class="kp-pot"><span class="kp-pot-b"></span><span class="kp-pot-e"></span></span>';
  // Staplat komplex-bråk: två små bråk-glyfer kring ett tjockt streck (delad byggsten).
  var KBRAK_ICON = '<span class="kp-kbrak"><span class="kp-kbrak-f"></span><span class="kp-kbrak-l"></span><span class="kp-kbrak-f"></span></span>';
  // FAST LAYOUT (Joachim): keypaden ser ALLTID likadan ut, oavsett kapitel/uppgiftstyp. Knappar som
  // Alla knappar renderas TÄNDA (ingen .kp-inactive) — keypaden är en miniräknare. Tre block:
  //   siffror (3 kol, ⌫ ensam bredvid 0 på 0-raden, avskild från tecknen) · operatorer (2 kol:
  //   + − · / ( ) √ π) · byggare (1 smal kol: bråk över potens). Inget = (står i uppgiften).
  // FAS 1: nya knapparna ( ) √ π är grå (ingen rättare accepterar dem ännu — parenteser bara i
  //   evalArith-celler, √/π ingenstans). Bråk/potens grå tills builder-kontext. Operatorerna är
  //   aktiva som förr; den kontext-styrda gråningen (ur rättar-typ + band) är FAS 2, ej inkopplad här.
  function keypadHTML(opts){
    opts = opts || {};
    function k(key, label, cls){ return '<button type="button" class="kp-key' + (cls ? ' ' + cls : '') + '" data-key="' + key + '"' + (cls && cls.indexOf('kp-inactive') > -1 ? ' aria-disabled="true" tabindex="-1"' : '') + '>' + label + '</button>'; }
    var html = '<div class="keypad"><div class="keypad-digits">';
    ['7','8','9','4','5','6','1','2','3'].forEach(function(d){ html += k(d, d); });
    // 0-raden: komma · 0 · radera (⌫ ensam bredvid 0, avskild från operatorerna i nästa block)
    html += k(',', ',') + k('0', '0') + k('back', '⌫', 'util') + '</div>';
    // Operatorer (2 kol). Parenteser + √ + π är NYA → grå tills rättare/band aktiverar dem (FAS 2).
    html += '<div class="keypad-ops">';
    ['+', '−', '·', '/'].forEach(function(o){ html += k(o, o, 'op'); });
    html += k('(', '(', 'op') + k(')', ')', 'op');
    html += k('√', '√', 'op') + k('π', 'π', 'op');
    html += '</div>';
    // Variabler (2 kol × 3 rader — lägre än sifferblocket → keypadens HÖJD oförändrad). Algebra kräver
    // bokstäver; en elev på surfplatta kunde annars inte skriva ett algebraiskt svar alls. Grå tills rutan
    // säger vilka som gäller (data-vars), samma princip som ( ) √ π.
    var aktivaVars = ('' + (opts.vars || '')).split('');
    html += '<div class="keypad-vars">';
    // Alla sex variabler tända: vilken bokstav uppgiften använder är elevens att läsa ur
    // uppgiften, inte något keypaden ska avslöja genom att släcka de andra.
    VARIABLER.forEach(function(v){ html += k(v, v, 'varkey'); });
    html += '</div>';
    // Byggar-kolumnen (1 smal kol): bråk, potens och likhetstecken. Grå tills rutan säger att de
    // gäller. = ligger HÄR och inte bland operatorerna: ops-blocket är fullt på 2 kolumner, och en
    // tredje kolumn hade gjort keypaden bredare på en telefon där den redan spiller över. Den här
    // kolumnen har oanvänd höjd — tecknet kostar noll pixlar.
    var bi = '';   // byggar-knapparna (bråk, potens) är alltid tända
    html += '<div class="keypad-build">'
      + k('=', '=', 'op')
      + '<button type="button" class="kp-key op kp-fracbtn' + bi + '" data-key="frac" title="Bygg stående bråk"' + (bi ? ' aria-disabled="true" tabindex="-1"' : '') + '>' + FRAC_ICON + '</button>'
      + '<button type="button" class="kp-key op kp-potbtn' + bi + '" data-key="pot" title="Bygg potens: bas och exponent"' + (bi ? ' aria-disabled="true" tabindex="-1"' : '') + '>' + POT_ICON + '</button>'
      // (komplexbråks-knappen borttagen 2026-09-21 — Joachim: en knapp som gör rätt sak där markören står; opts.komplex ignoreras)
      + '</div>';
    return html + '</div>';
  }
  /* BLADETS BOKSTÄVER PÅ KNAPPSATSEN (TILLÄGG, Joachim 2026-11-21): knappsatsen visar bladets egna bokstäver,
     tagna ur bladets data (bladBokstaver i blad-karna-b.js). Variabelknapparna byter etikett och data-key —
     knapparna läser data-key när de trycks — och de som blir över döljs. Utan anrop: de sex vanliga, som förut.
     Fler bokstäver än platser är ett fel i bladet, inte något som tyst klipps bort. */
  function keypadBokstaver(kp, bokstaver){
    if(!kp) return;
    var lista = [];
    String(bokstaver || '').split('').forEach(function(c){ if(/[a-zåäö]/.test(c) && lista.indexOf(c) < 0) lista.push(c); });
    var knappar = kp.querySelectorAll('.kp-key.varkey');
    if(lista.length > knappar.length) throw new Error('KNAPPSATSEN: bladet har ' + lista.length + ' bokstäver (' + lista.join(' ') + '), knappsatsen ' + knappar.length + ' platser');
    // Rättaren läser samma bokstäver (Joachim 2026-11-24): förenkla-rättaren (AlgBrak) tolkar bladets egna variabler.
    if(window.AlgBrak && window.AlgBrak.bokstaver) window.AlgBrak.bokstaver(lista);
    // Bladets bokstäver står kvar på knappsatsen: keypad-grinden godtar en dold bokstavsplats bara efter dem
    // (Joachim 2026-12-05: en bokstav som bladets data döljer är rätt; allt annat dolt fäller)
    kp.setAttribute('data-bokstaver', lista.join(''));
    Array.prototype.forEach.call(knappar, function(b, i){
      var v = lista[i]; b.style.display = v ? '' : 'none';
      if(v){ b.setAttribute('data-key', v); b.textContent = v; }
    });
  }
  function printKnappHTML(){ return '<button type="button" class="ovn-skriv-ut" data-print>↗ Skriv ut bladet</button>'; }

  // ── RESULTAT-MARKERING (✓/✗ + puls) + CLEAR-ON-EDIT ──
  function markera(rowEl, ok){
    var old = rowEl.querySelector('.ovn-mark'); if(old) old.remove();
    var m = document.createElement('span'); m.className = 'ovn-mark ' + (ok ? 'ok' : 'fel'); m.textContent = ok ? '✓' : '✗';
    rowEl.appendChild(m);
    rowEl.classList.remove('just-checked'); void rowEl.offsetWidth; rowEl.classList.add('just-checked');
    setTimeout(function(){ rowEl.classList.remove('just-checked'); }, 550);
  }
  function rensaRad(rowEl){
    rowEl.querySelectorAll('.ak8-in.ak8-ok, .ak8-in.ak8-fel').forEach(function(i){ i.classList.remove('ak8-ok', 'ak8-fel'); });
    var mk = rowEl.querySelector('.ovn-mark'); if(mk) mk.remove();
    var f = rowEl.querySelector('.ak8-fasit'); if(f) f.remove();
    var oram = rowEl.querySelector('.ak8-ok-ram, .ak8-fel-ram'); if(oram) oram.classList.remove('ak8-ok-ram', 'ak8-fel-ram');
  }
  // Är svars-elementet BESVARAT? (minst en ifylld ruta eller ett markerat val). Kontrollera ska
  // bara rätta det som är ifyllt → "X av Y" räknar besvarade, inte alla (obesvarade hoppas över).
  function besvarad(el){
    if(!el) return false;
    if(el.querySelector('.sel')) return true;   // markerat val (korval/chip/tal/vf/ordna)
    var ins = el.querySelectorAll('.ak8-in');
    for(var i = 0; i < ins.length; i++){ if(ins[i].value && ins[i].value.trim()) return true; }
    return false;
  }

  // ── BIND (efter mount.innerHTML): keypad + grow + fokus + enter + clear-on-edit + skriv-ut ──
  /* K-D: BREDA MELLANLED BRYTS STRUKTURERAT. Raden bryter mellan sina flex-barn, och "=" och
     rutan efter det är två barn — därför kunde en rad sluta med ett ensamt likhetstecken medan
     rutan klämdes in på nästa. Paret binds ihop efter renderingen: tecknet och det första element
     som BÄR en ruta (en input, eller ett staplat bråk med rutor inuti) bryter som en enhet.
     Markering och facit skjuts in efter rutan och hamnar inuti paret; nextElementSibling är
     oförändrad, så grindarna som letar efter bocken ser samma sak som förut. */
  function ledPar(rot){
    if(!rot) return;
    rot.querySelectorAll('.ovn-rad, .ovn-brak-rad, .ovn-berakna, .ak8-rad').forEach(function(rad){
      Array.prototype.slice.call(rad.children).forEach(function(el){
        if(el.tagName === 'INPUT' || el.classList.contains('ovn-led-par')) return;
        if((el.textContent || '').trim() !== '=') return;
        /* Tecknet hör ihop med det som står EFTER det, vare sig det är en ruta, ett staplat bråk
           med rutor inuti eller ett givet tal ("12/36 = ▢/4" har ett givet bråk där). Undantaget
           är ett block (DIV) — det är en egen rad i sig och ska inte dras upp bredvid tecknet. */
        var ruta = el.nextElementSibling;
        if(!ruta || ruta.tagName === 'DIV') return;
        if((ruta.textContent || '').trim() === '=') return;
        var par = document.createElement('span');
        par.className = 'ovn-led-par' + (el.classList.contains('ovn-led-extra') ? ' ovn-led-extra' : '');
        if(el.hidden) par.hidden = true;
        rad.insertBefore(par, el);
        par.appendChild(el); par.appendChild(ruta);
      });
    });
  }

  /* K-K: SVARETS PLATS FÖLJER UPPGIFTENS FORM. Har raden ett likhetstecken står rutan direkt
     efter det (K-D band ihop paret). Saknas tecknet är svaret fritt: då får raden "Svar:" före
     rutan, och paret skjuts till radens högra kant så att rutan växer VÄNSTERUT och svarets
     högerkant står still — som i högermarginalen på papper.
     GRÄNSER: exakt EN svarsruta, inget likhetstecken, ingen lucka (.lucka är en del av uttrycket,
     inte ett svar) och ingen ruta inuti ett rutnät eller ett staplat bråk. */
  var SVAR_TEXT = { etikett: 'Svar:' };     // Joachims ordalydelse ur KONVENTIONER.md §3 (K-K)
  /* ANTALET RADER en text bryter över. Ett block har EN klientrektangel hur många rader det än
     har; en Range över innehållet ger en rektangel per radbox, oavsett display. */
  function radantal(el){
    if(!el) return 0;
    var r = document.createRange(); r.selectNodeContents(el);
    return r.getClientRects().length;
  }
  function svarsPlats(rot){
    if(!rot) return;
    function svarsrutor(rad){
      return Array.prototype.slice.call(rad.querySelectorAll('input.ovn-in, input.ak8-in'))
        .filter(function(i){
          return !i.classList.contains('lucka')
            && !i.closest('.ovn-brak, .brak, .alg-pyramid, .alg-magisk, .ovn-val-grid, .valruta-grid, .ovn-led-par');
        });
    }
    /* RITAT STRECK → RUTANS PLATS. Strecket är pappersnotation; rutan hör hemma där det står.
       Bara när raden har EN ruta och EN streckplats: två streck med en enda ruta ("skriv båda")
       betyder att rutan bär båda platserna, och då ändrar en flytt vad som rättas. */
    rot.querySelectorAll('.ovn-rad, .ak8-rad').forEach(function(rad){
      var rutor = svarsrutor(rad);
      if(rutor.length !== 1) return;
      var ruta = rutor[0];
      var noder = [], g = document.createTreeWalker(rad, NodeFilter.SHOW_TEXT, null), n;
      while((n = g.nextNode())) if(/_{2,}/.test(n.nodeValue)) noder.push(n);
      if(noder.length !== 1) return;
      var nod = noder[0];
      if((nod.nodeValue.match(/_{2,}/g) || []).length !== 1) return;   // två platser, en ruta
      var m = nod.nodeValue.match(/_{2,}/);
      var efter = nod.splitText(m.index);
      efter.nodeValue = efter.nodeValue.slice(m[0].length);
      nod.nodeValue = nod.nodeValue.replace(/\s+$/, ' ');
      efter.parentNode.insertBefore(ruta, efter);
    });

    rot.querySelectorAll('.ovn-rad, .ak8-rad').forEach(function(rad){
      if(rad.querySelector('.ovn-svarsrad')) return;                       // redan gjord
      /* RUTAN MITT I MENINGEN ("v veckor har ▢ dagar."): ingen "Svar:" — rutan står på sin plats i texten, som
         K-K:s ritade streck. Bara rader som bladkärnan märkt så (tillägg (a), 2026-11-21); andra rader rörs inte. */
      if(rad.hasAttribute('data-svar-i-meningen')) return;
      if((rad.textContent || '').indexOf('=') >= 0) return;                // har likhetstecken
      /* BILD-UPPGIFT: egen placering. Rutan bor inne i bildens omslutning, efter frågetexten,
         och där ska den stå — så såg sidan ut före K-K (810655b). Klättringen nedan steg upp
         till hela omslutningen, eftersom den bar precis en ruta, och svarsraden svalde bilden:
         "Svar:" hamnade före bilden och rutan slets 631 px från etiketten, utanför skärmen.
         Samma avgränsning som K-E gör mot uppställningens kolumnrutor. */
      if(rad.querySelector('.emoji-bild, .alg-figur, .fig-wrap, svg, img')) return;
      var rutor = svarsrutor(rad);
      if(rutor.length !== 1) return;                                       // inget enskilt svar
      var ruta = rutor[0];
      /* Rutan tar med sig det som hör ihop med den: en enhet efter rutan ("dm²") är en del av
         svaret, inte av frågan. Gå upp så länge omslutningen bär just den här rutan och inget
         annat svarsfält. */
      var flytt = ruta;
      while(flytt.parentElement && flytt.parentElement !== rad
            && flytt.parentElement.querySelectorAll('input').length === 1) flytt = flytt.parentElement;
      var mor = flytt.parentElement;
      if(!mor) return;

      /* ETIKETT: står redan ett kort ord före rutan ("Omkrets", "Area") är det svarets etikett.
         Två etiketter är värre än ingen. */
      var fore = flytt.previousElementSibling;
      var foreText = fore ? (fore.textContent || '').replace(/\s+/g, ' ').trim() : '';
      /* En ETIKETT är ett ORD, inte ett kort frågetal: "74" och "67" är frågan, "Omkrets" är
         etiketten. Utan den gränsen användes frågan som etikett och "Svar:" uteblev. */
      var ORD = /^[A-ZÅÄÖ][a-zåäöA-ZÅÄÖ]{3,}:?$/;         // "Omkrets", "Area", "Svar:"
      var befintlig = (fore && !fore.querySelector('input') && ORD.test(foreText)) ? fore : null;

      /* FLERRADIG FRÅGA: svaret på egen rad under frågan, högerställt. En text som bryter över
         flera rader har flera klientrektanglar — det är mätningen, inte en gissning. */
      var fraga = befintlig ? null : (fore || mor.querySelector('.ovn-text, .ak8-tal'));
      /* Bladet binds medan andra flikar ligger DOLDA, och ett dolt element har inga radboxar —
         mätningen kan alltså inte avgöra ensam. Därför två kriterier: radbrytning när den går att
         mäta, annars frågans längd. En fråga på mer än 24 tecken bryter på telefon, och det är där
         svaret ska ligga på egen rad. */
      var fragaText = fraga ? (fraga.textContent || '').replace(/s+/g, ' ').trim() : '';
      var flerradig = radantal(fraga) > 1 || fragaText.length > 24;

      var par = document.createElement('span');
      par.className = 'ovn-svarsrad' + (flerradig ? ' ovn-svarsrad-egen' : '');
      mor.insertBefore(par, flytt);
      if(befintlig) par.appendChild(befintlig);
      else {
        var txt = document.createElement('span');
        txt.className = 'ovn-svar-etikett';
        txt.textContent = SVAR_TEXT.etikett;
        par.appendChild(txt);
      }
      par.appendChild(flytt);
    });
  }

  /* MATEMATISK NOTATION — K-G, K-H och K-I på EN delad punkt (KONVENTIONER.md §3).
     Principen: mellanrum betyder operation, tätt ihop betyder delar som hör samman. */
  var TERM_F = '0-9xyabcn\\)';          // det som får stå FÖRE ett binärt tecken
  var TERM_E = '0-9xyabcn\\(';          // och EFTER
  function brakMarkup(t, n){
    return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span>'
         + '<span class="ovn-brak-strecket"></span>'
         + '<span class="ovn-brak-namnare">' + n + '</span></span>';
  }
  /* ENHET ELLER BRÅK: har ingen sida en siffra är det en enhet ("kr/kg", "km/h", "m/s") — men två
     ensamma bokstäver är ett bråk ("x/y"), så minst en sida måste vara längre än ett tecken.
     Samma gräns som minus-grindens bråkben mäter — en regel, ett ställe. */
  /* Eget namn: keypadens VARIABLER ligger högre upp i filen, och en andra deklaration med samma
     namn skrev över listan (sidan kastade "VARIABLER.forEach is not a function"). */
  var VARIABEL_BOKSTAV = /^[xyabcn]$/;        // bokens sex variabler (KONVENTIONER.md)
  function arEnhet(t, n){
    if(/[0-9]/.test(t) || /[0-9]/.test(n)) return false;          // en siffra ⇒ bråk
    if(VARIABEL_BOKSTAV.test(t) && VARIABEL_BOKSTAV.test(n)) return false;      // "x/y" är ett bråk
    return true;                                                  // "kr/kg", "km/h", "m/s"
  }
  /* En yttre parentes kring täljaren eller nämnaren behövs inte när bråket står staplat. */
  function skalaParentes(d){ return /^\([^()]*\)$/.test(d) ? d.slice(1, -1).trim() : d; }

  function mattextUt(rot){
    if(!rot) return;
    var noder = [], gang = document.createTreeWalker(rot, NodeFilter.SHOW_TEXT, null), n;
    while((n = gang.nextNode())) noder.push(n);
    noder.forEach(function(nod){
      var mor = nod.parentElement;
      if(!mor || mor.tagName === 'INPUT') return;
      if(mor.closest('.ovn-brak, .brak, .pot, sup, .keypad, .nr-lager, .blad-nav, .blad-subnav, .ovn-fasit')) return;
      var t = nod.nodeValue, fore = t;
      if(!/[0-9xyabcn]/.test(t)) return;

      // K-I: heltalet tätt mot det staplade bråket (datans hårda mellanslag bort).
      var efter = nod.nextSibling;
      if(efter && efter.nodeType === 1 && efter.classList
         && (efter.classList.contains('ovn-brak') || efter.classList.contains('brak'))){
      // Datan skriver blandad form med både hårt och vanligt mellanslag — båda är mellanrum.
        t = t.replace(/([0-9])[\s\u00a0]+$/, '$1');
      }

      // K-G: luft kring binära tecken, ingen luft vid förtecken eller runt parentesen.
      /* LOOKAHEAD, inte konsumtion: i "5·5·5·5" äter en vanlig matchning tecknet efter och
         hoppar därför över varannan operator — resultatet blev "5 · 5·5 · 5". */
      t = t.replace(new RegExp('([' + TERM_F + '])([+\\u2212\\u00b7\\u00d7=])(?=[' + TERM_E + '])', 'g'), '$1 $2 ');
      t = t.replace(/\(\s+(?=[0-9xyabcn\u2212])/g, '(');
      t = t.replace(new RegExp('([' + TERM_F + '])\\s+\\)', 'g'), '$1)');
      t = t.replace(/([+\u00b7\u00d7=,(])\s*\u2212\s+([0-9xyabcn])/g, function(h, tecken, tal){
        return tecken === '(' ? '(\u2212' + tal : tecken + ' \u2212' + tal;
      });
      /* ORDGRÄNS: en variabel står ensam. Utan den läses sista bokstaven i ett ord som koefficient,
         och "Beräkna (9 − 4)" drogs ihop till "Beräkna(9 − 4)". */
      t = t.replace(new RegExp('(^|[^0-9a-zA-ZåäöÅÄÖ])([0-9xyabcn])\\s+\\(([^)]*[0-9xyabcn][^)]*)\\)', 'g'), function(h, fore, f, inne){
        return /^[\s0-9xyabcn+\u2212\u00b7\u00d7\/,.]+$/.test(inne) ? fore + f + '(' + inne + ')' : h;
      });

      // K-H: platt bråk mellan tal eller variabler staplas. Enheter rörs inte.
      var traff = false;
      /* Täljare och nämnare: ett tal, en variabel ELLER en parentes. Med parentes gör
         bråkstrecket grupperingen, så den yttre parentesen faller bort när bråket staplas. */
      /* En DEL av ett bråk: ett tal (med tusentalsgrupper och eventuella decimaler), en
         variabel eller en parentes. Tusentalsmellanrummet hör till talet — utan det klipptes
         "90 000 / 300" till täljaren "000". */
      /* Första siffergruppen får vara hur lång som helst: "1000" och "7005" skrivs utan
         tusentalsmellanrum, och ett mönster som krävde högst tre siffror lämnade dem platta. */
      var DEL = '(\\([^()]*\\)|[0-9]+(?:[ \\u00a0][0-9]{3})*(?:,[0-9]+)?[a-zA-Z]?|[a-zA-Z])';
      var re = new RegExp('(^|[^\\w)])' + DEL + '\\s*\\/\\s*' + DEL + '(?![\\w])', 'g');
      var m, sist = 0, ut = [];
      while((m = re.exec(t))){
        var taljare = skalaParentes((m[2] || '').trim()), namnare = skalaParentes((m[3] || '').trim());
        if(!taljare || !namnare || arEnhet(taljare, namnare)) continue;
        traff = true;
        ut.push({ text: t.slice(sist, m.index + m[1].length) });
        ut.push({ brak: [taljare, namnare] });
        sist = m.index + m[0].length;
      }
      if(traff){
        ut.push({ text: t.slice(sist) });
        var frag = document.createDocumentFragment();
        ut.forEach(function(bit){
          if(bit.text !== undefined){ if(bit.text) frag.appendChild(document.createTextNode(bit.text)); }
          else { var sp = document.createElement('span'); sp.innerHTML = brakMarkup(bit.brak[0], bit.brak[1]);
                 frag.appendChild(sp.firstChild); }
        });
        nod.parentNode.replaceChild(frag, nod);
        return;
      }
      if(t !== fore) nod.nodeValue = t;
    });
  }

  /* K-E: KORTA SVAR FÅR KORTA RUTOR SOM VÄXER. Klassen .bred startar på 160 px och satt på nästan
     varje uttrycksruta — "2" fick lika mycket plats som "2,6x − 0,2y". Breda rutor från start är
     det som bryter raderna fult (K-D), så valet görs här, på ETT ställe, och läser FACITET.
     GOLVET mäts på en egen ruta i layouten: rutan på raden kan ligga i en dold flik, och en
     osynlig ruta är 0 px bred — mäts den, ser varje facit för långt ut och ingen ruta blir smal. */
  function smalaRutor(rot){
    if(!rot) return;
    var prov = document.createElement('input');
    prov.className = 'ovn-in';
    prov.style.cssText = 'position:absolute;left:-9999px;top:0;';
    document.body.appendChild(prov);
    var ps = getComputedStyle(prov);
    var golv = prov.getBoundingClientRect().width
      - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight)
      - parseFloat(ps.borderLeftWidth) - parseFloat(ps.borderRightWidth);
    prov.remove();
    if(!(golv > 0)) return;
    var matare = document.createElement('span');
    matare.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;left:-9999px;top:0;';
    document.body.appendChild(matare);
    rot.querySelectorAll('input.ovn-in.bred').forEach(function(inp){
      var d = inp.dataset;
      var f = d.visa ? d.visa
            : d.svar !== undefined ? String(d.svar)
            : d.forenkla !== undefined ? decodeURIComponent(d.forenkla) : null;
      if(!f) return;
      var st = getComputedStyle(inp);
      matare.style.font = st.font || (st.fontSize + ' ' + st.fontFamily);
      matare.textContent = f;
      /* TIO PIXLARS MARGINAL: bredden mäts vid bindningen, då webbtypsnittet kan vara utbytt mot
         reservtypsnittet, och ett facit som ligger på gränsen hamnade olika i bygget och i
         grinden ("12x + 8y": 71 px mot golvets 74). En ruta som får växa förlorar inget på att
         starta smal — regeln säger att behovet styr tillväxten, inte startbredden. */
      if(matare.getBoundingClientRect().width <= golv + 10) inp.classList.remove('bred');
    });
    matare.remove();
  }

  function bindSheet(mount, opts){
    opts = opts || {};
    // K-A: en deluppgift = ingen bokstav. Här passerar varje åttan-blad efter render, och det är
    // den enda punkt alla åttans ytor delar — kärnornas egna krokar nådde inte sidor som bygger
    // sin yta på annat sätt (mätt: ak8/k1 gav 23 bokstäver, varav 5 på ensamma deluppgifter).
    enDeluppgiftUtanBokstav(mount);
    // K-D och K-E: samma punkt, samma skäl — det är här alla åttans ytor passerar.
    mattextUt(mount);
    svarsPlats(mount);
    ledPar(mount);
    smalaRutor(mount);
    // Åter-bind (Börja om → renderBlad → bindSheet på SAMMA mount): ta bort förra bindningens mount-lyssnare
    // först. Förr staplades de → efter tre återställningar avslöjade ett "+ led"-klick flera led, och
    // focusin/keydown kördes flera gånger. Keypad-knapparna är nya element per render och binds om ändå.
    if(mount.__ak8lyss){ mount.__ak8lyss.forEach(function(l){ mount.removeEventListener(l[0], l[1], l[2]); }); }
    var lyss = mount.__ak8lyss = [];
    function pa(typ, fn, capture){ mount.addEventListener(typ, fn, !!capture); lyss.push([typ, fn, !!capture]); }
    var active = mount.querySelector('input');
    var kpEl = mount.querySelector('.keypad'), sisteFram = null, doljSel = opts.hideFor || '[data-nokeypad]';
    pa('focusin', function(e){
      if(e.target.tagName !== 'INPUT') return;
      if(active && active !== e.target) active.__exp = null;   // exponentläget hör till rutan det öppnades i
      active = e.target;
      var dolj = arOrdruta(active, doljSel); if(kpEl) kpEl.classList.toggle('keypad-hidden', dolj);
      if(!dolj && active !== sisteFram) skrollaFram(kpEl, active);
      sisteFram = active;
    });
    // keypad
    mount.querySelectorAll('.kp-key').forEach(function(btn){
      btn.addEventListener('mousedown', function(e){
        if(btn.classList.contains('kp-inactive')) return;   // FAS 2: grå knapp = inaktiv (utöver pointer-events)
        e.preventDefault();
        if(!active || active.disabled){ var first = mount.querySelector('input:not([disabled])'); if(first) active = first; else return; }
        var k = btn.dataset.key;
        if(k === 'frac' || k === 'pot'){
          var f = insertWidget(active, k);
          if(f){ active = f; f.focus(); var xp = f.closest('.ak8-expr'); if(xp) xp.querySelectorAll('.ak8-in').forEach(grow); return; }
          // Rutan bär ingen byggd struktur (en vanlig ruta på ett åttan-blad): exponent eller /.
          // Förr hände då ingenting alls — knappen var tänd men död.
          byggarKnapp(active, k); active.dispatchEvent(new Event('input', { bubbles:true })); active.focus(); return;
        }
        if(active.__exp && UPPHOJD[k]){ byggarKnapp(active, k); active.dispatchEvent(new Event('input', { bubbles:true })); active.focus(); return; }
        active.__exp = null;
        if(k === 'back'){
          var rad0 = active.closest('.ak8-rad');
          var till = radera(active);                          // ångra det senaste (tecken/widget/led) — alla celltyper
          if(till){ active = till; till.focus(); till.dispatchEvent(new Event('input', { bubbles:true })); }
          else if(rad0) rensaRad(rad0);
          return;
        }
        var mal = operatorMal(active, k);                     // räknesätt i bråkfält → texten efter widgeten
        if(mal !== active){ active = mal; grow(active); }
        active.value += k;
        active.dispatchEvent(new Event('input', { bubbles:true }));
        active.focus();
      });
    });
    // grow + clear-on-edit + auto-mellanslag
    pa('input', function(e){
      var t = e.target; if(!t.classList || !t.classList.contains('ak8-in')) return;
      if(t.matches && t.matches(UTTRYCKSRUTOR)) autoSpace(t);   // mellanrum + riktiga tecken i uttrycks-rutor
      grow(t);
      var rad = t.closest('.ak8-rad'); if(rad) rensaRad(rad);
    });
    // enter → nästa ruta; fysiskt Backspace i tom byggcell → ta bort strukturen (samma som keypadens ⌫,
    // som förr var enda vägen ut → en felklickad bråk-/potenscell gick ej att ångra med tangentbordet).
    pa('keydown', function(e){
      if(e.target.tagName !== 'INPUT') return;
      if(e.key === 'Backspace' && e.target.value === ''){
        // tom ruta: samma regel som keypadens ⌫ — hoppa in i widgeten före, ta bort tom widget, göm tillagt led
        var till = radera(e.target);
        if(till){ e.preventDefault(); till.focus(); till.dispatchEvent(new Event('input', { bubbles:true })); }
        return;
      }
      // räknesätt skrivet i ett bråk-/potensfält → hoppar till texten efter widgeten (FAS 1)
      if(OPER[e.key] && /ak8-(frt|frn|pbase|pexp)/.test(e.target.className) && e.target.closest('.ak8-expr')){
        var mal = operatorMal(e.target, e.key);
        if(mal !== e.target){ e.preventDefault(); mal.value += (e.key === '-' ? '−' : e.key === '*' ? '·' : e.key); grow(mal); mal.focus(); mal.dispatchEvent(new Event('input', { bubbles:true })); }
        return;
      }
      if(e.key !== 'Enter') return;
      e.preventDefault();
      var ins = Array.prototype.slice.call(mount.querySelectorAll('input:not([disabled])')), i = ins.indexOf(e.target);
      if(i > -1 && ins[i + 1]) ins[i + 1].focus();
    });
    // clear-on-edit även för knapp-baserade svar (chips/ordna/valjflera) vid klick
    pa('click', function(e){
      var b = e.target.closest && e.target.closest('.ak8-chip, .ak8-tal, .ak8-vf, .ak8-korval'); if(!b) return;
      var rad = b.closest('.ak8-rad'); if(rad) rensaRad(rad);
    }, true);
    // "+ led" / "− led" i fri kedja: avslöja nästa dolda led resp. göm det senast tillagda (delad för alla kedje-blad)
    pa('click', function(e){
      var b = e.target.closest && e.target.closest('[data-mer],[data-mindre]'); if(!b) return;
      var rad = b.closest('.ak8-rad'); if(!rad) return;
      if(b.hasAttribute('data-mer')){ var d = ledAvsloja(rad); if(d){ var i0 = d.querySelector('input'); if(i0){ i0.focus(); active = i0; } } }
      else { var till = ledGom(rad); if(till){ var s = sistaRuta(till); if(s){ s.focus(); active = s; } } rensaRad(rad); }
    });
    mount.querySelectorAll('.ak8-rad-kedja').forEach(ledKnappar);   // knapparnas startläge (− led gömd tills ett led lagts till)
    // initiala bredder + auto-fokus (utan att skrolla)
    mount.querySelectorAll('.ak8-in').forEach(grow);
    if(opts.focus !== false){ var f0 = mount.querySelector('.ak8-in:not([disabled])'); if(f0){ try { f0.focus({ preventScroll:true }); } catch(e){ f0.focus(); } } }
    // skriv ut
    var pr = mount.querySelector('[data-print]'); if(pr) pr.onclick = function(){ window.print(); };
  }

  // ── GRUPPENS ATTRIBUT UR DATAN ──
  // Tio filer byggde gruppomslaget själva, och ingen av dem bar mellanledsflaggan vidare när
  // kravet flyttades till datan. Attributen skrivs här, på ETT ställe: data-logg (mastery),
  // data-loggar-ej (medvetet ologgad grupp, skälet i markupen) och data-mellanled (kravet).
  function gruppAttr(g){
    if(!g) return '';
    return (g.logg ? ' data-logg="' + g.logg + '"' : '')
         + (g.loggStore ? ' data-logg-store="' + g.loggStore + '"' : '')
         + (g.loggarEj ? ' data-loggar-ej="' + g.loggarEj + '"' : '')
         + (g.mellanled ? ' data-mellanled="' + g.mellanled + '"' : '');
  }

  // ── K-A: EN DELUPPGIFT = INGEN BOKSTAV ──
  // Bokstaven skiljer deluppgifter åt; har gruppen bara en finns inget att skilja. Regeln mäts i
  // den FÄRDIGA sidan, i samma termer som verktyg/uppgift-grind.js, därför att de nio renderare
  // som skriver bokstaven räknar deluppgifter på nio olika sätt. Idempotent.
  //
  // .ovn-label bär två saker i boken: deluppgiftens bokstav ("a)") och, i två k2-kopior, gruppens
  // nummer ("1."). Bara bokstaven rörs.
  function enDeluppgiftUtanBokstav(rot){
    (rot || document).querySelectorAll('.ovn-grupp').forEach(function(g){
      var bok = [].filter.call(g.querySelectorAll('.ovn-label'), function(e){
        return /^[a-z\u00e5\u00e4\u00f6]\s*\)$/i.test((e.textContent || '').trim());
      });
      if(!bok.length) return;
      var barande = [].filter.call(g.querySelectorAll('.ovn-rad'), function(r){
        return r.querySelector('input, .valruta-grid, .ovn-val-grid, .ovn-flerval-grid');
      });
      if(Math.max(barande.length, bok.length) <= 1) bok.forEach(function(e){ e.remove(); });
    });
  }

  /* ── BYGGARKNAPPARNA I EN VANLIG RUTA (Joachim 2026-10-26) ──
     INGEN KNAPP FÅR SKRIVA ETT ORD I EN RUTA. Förr lades knappens namn till som text: i en vanlig
     ruta skrev bråkknappen "frac" och potensknappen "pot" (mätt i d3: "x" → "xpot" → "xpotfrac").
     Nu gör knapparna det de står för:
       potens  en UPPHÖJD exponent. Knappen skriver ² direkt — det vanligaste, och eleven ser att
               något hände — och öppnar exponentläget: siffror direkt efter blir upphöjda och
               ersätter tvåan (potens 3 → ³, potens 1 2 → ¹²). Varje annan knapp stänger läget.
       bråk    ett STAPLAT bråk där rutan kan bära det (en uttryckscell med bråkbyggare), annars /.
     Returnerar true om knappen är omhändertagen. */
  var UPPHOJD = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
                  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function byggarKnapp(inp, k){
    if(k === 'pot'){ inp.value += UPPHOJD['2']; inp.__exp = { orord: true }; return true; }
    if(inp.__exp){
      if(UPPHOJD[k]){
        if(inp.__exp.orord) inp.value = inp.value.slice(0, -1);
        inp.value += UPPHOJD[k]; inp.__exp.orord = false; return true;
      }
      inp.__exp = null;                                       // annan knapp: läget stängs, knappen skrivs som vanligt
    }
    if(k === 'frac'){ inp.value += '/'; return true; }
    return false;
  }

  /* ── BRÅKKNAPPEN I EN VANLIG RUTA (Joachim 2026-11-27, KONVENTIONER "Divisionsknappen") ──
     Knappen lägger in en STAPLAD bråkruta (täljare över nämnare) i rutan — inte tecknet "/". Den befintliga
     staplade bråkrutan återanvänds (fracHTML, uttryckscellen .ak8-expr): rutan blir en uttryckscell med det som
     stod i rutan, bråket och en ruta efter bråket. Den ursprungliga rutan står kvar, osynlig, och bär uttrycket
     (bråket skrivet med "/", täljare och nämnare med flera termer inom parentes) — rättningen läser bråket som
     division, och rutans facit, rättning och mastery är desamma som förut. Rätt och fel visas på cellen.
     Inte i en ruta som redan är del av ett bråk eller en uttryckscell, en ruta för en siffra (maxlength) eller en
     ordruta. "Börja om" tar bort cellen (brakRutorBort). */
  function brakDel(x){ x = String(x).trim(); return /[+\-−–·*\/:\s]/.test(x.replace(/^[−-]\d+(?:[.,]\d+)?$/, '0')) ? '(' + x + ')' : x; }
  function rutaUttryck(cell){
    var s = '';
    Array.prototype.forEach.call(cell.children, function(ch){
      if(ch.classList.contains('ak8-exprtxt')) s += ch.value;
      else if(ch.classList.contains('ovn-brak') && ch.querySelector('.ak8-frt')) s += brakDel(ch.querySelector('.ak8-frt').value) + '/' + brakDel(ch.querySelector('.ak8-frn').value);
      else if(ch.classList.contains('ovn-kbrak') || ch.classList.contains('ak8-pot')){ var t = document.createElement('span'); t.appendChild(ch.cloneNode(true)); s += exprSerialize(t); }
    });
    return s;
  }
  function brakIRuta(inp){
    if(!inp || inp.tagName !== 'INPUT' || inp.closest('.ovn-brak, .ak8-expr, .ovn-kbrak') || inp.getAttribute('maxlength')
       || inp.hasAttribute('data-nokeypad') || inp.__brakCell) return null;
    var cell = document.createElement('span');
    cell.className = 'ak8-expr ovn-ruta-uttryck';
    cell.innerHTML = txtHTML() + fracHTML() + txtHTML();
    var fore = cell.firstChild; fore.value = inp.value;                  // det som stod i rutan står före bråket
    inp.parentNode.insertBefore(cell, inp.nextSibling);
    inp.__stilFore = inp.getAttribute('style') || '';
    inp.style.cssText += ';position:absolute;opacity:0;width:1px;height:1px;min-width:0;padding:0;border:0;pointer-events:none;';
    inp.setAttribute('tabindex', '-1');
    inp.__brakCell = cell; cell.__barare = inp;
    function synka(){ inp.value = rutaUttryck(cell); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    // Cellens rutor växer med innehållet (en bredd per tecken, minst två).
    function vidd(r){ r.style.width = (Math.max(2, String(r.value).length) + 1.2) + 'ch'; }
    cell.addEventListener('input', function(e){ if(e.target !== inp){ if(e.target.classList.contains('ak8-in')) vidd(e.target); synka(); } });
    if(window.MutationObserver) new MutationObserver(function(){
      ['correct', 'wrong'].forEach(function(c){ cell.classList.toggle(c, inp.classList.contains(c)); });
    }).observe(inp, { attributes: true, attributeFilter: ['class'] });
    cell.querySelectorAll('.ak8-in').forEach(vidd);
    synka();
    return cell.querySelector('.ak8-frt');
  }
  // "Börja om": cellerna bort, rutorna tillbaka som de var.
  function brakRutorBort(rot){
    (rot || document).querySelectorAll('.ovn-ruta-uttryck').forEach(function(cell){
      var inp = cell.__barare;
      if(inp){ inp.setAttribute('style', inp.__stilFore || ''); if(!inp.getAttribute('style')) inp.removeAttribute('style'); inp.removeAttribute('tabindex'); inp.__brakCell = null; }
      cell.remove();
    });
  }

  // ── UNIVERSELL KEYPAD-BINDNING ──  för ytor UTAN ak8-widgets (öva-blad, prov, drillar, ovamer).
  // keypadHTML(...) monteras i mount; denna binder EN keypad som följer fokus, döljer sig för
  // ordsvars-rutor (data-nokeypad) och scrollar fram den aktiva rutan så den aldrig hamnar bakom
  // keypaden. Ingen egen keypad ska skrivas — alla ytor mäter mot den här. opts: { hideFor, ops }.
  function bindKeypad(mount, opts){
    opts = opts || {};
    // K-A även här: de sex k2-kopiorna bygger sina blad var för sig, men alla binder keypaden
    // genom den här funktionen. Det är den enda punkt de delar, och regeln är idempotent.
    enDeluppgiftUtanBokstav(mount);
    // K-D och K-E: samma punkt, samma skäl — det är här alla åttans ytor passerar.
    mattextUt(mount);
    svarsPlats(mount);
    ledPar(mount);
    smalaRutor(mount);
    var doljSel = opts.hideFor || '[data-nokeypad]';
    var kp = mount.querySelector('.keypad') || document.querySelector('.keypad');
    var active = mount.querySelector('input:not([disabled])'), sisteFram = null;
    mount.addEventListener('focusin', function(e){
      if(e.target.tagName !== 'INPUT') return;
      if(active && active !== e.target) active.__exp = null;   // exponentläget hör till rutan det öppnades i
      active = e.target;
      var dolj = arOrdruta(active, doljSel); if(kp) kp.classList.toggle('keypad-hidden', dolj);
      if(!dolj && active !== sisteFram) skrollaFram(kp, active);
      sisteFram = active;
    });
    if(kp) kp.querySelectorAll('.kp-key').forEach(function(btn){
      btn.addEventListener('mousedown', function(e){
        if(btn.classList.contains('kp-inactive')) return;   // FAS 2: grå knapp = inaktiv
        e.preventDefault();
        if(!active || active.disabled){ var f = mount.querySelector('input:not([disabled])'); if(f) active = f; else return; }
        var k = btn.dataset.key, ml = parseInt(active.getAttribute('maxlength') || '0', 10);
        // Byggartangenterna kan ägas av monteringen (kedjans rutor bygger sitt eget bråk-segment).
        // Utan hook, eller när den returnerar false, görs som förut.
        if(opts.byggare && (k === 'frac' || k === 'pot' || k === 'back')){
          if(opts.byggare(k, active) === true){ active.dispatchEvent(new Event('input', { bubbles: true })); return; }
        }
        // En uttryckscell kan bära ett staplat bråk och en potens — där bygger knappen strukturen.
        if((k === 'frac' || k === 'pot') && active.closest('.ak8-expr')){
          var w = insertWidget(active, k);
          if(w){ active = w; w.focus(); var xp = w.closest('.ak8-expr'); if(xp) xp.querySelectorAll('.ak8-in').forEach(grow); return; }
        }
        // Bråkknappen i en vanlig ruta: ett staplat bråk i rutan (brakIRuta), inte "/".
        if(k === 'frac'){ var fb = brakIRuta(active); if(fb){ active = fb; fb.focus({ preventScroll: true }); return; } }
        if(k === 'back'){ active.__exp = null; active.value = active.value.slice(0, -1); }
        else if(ml && active.value.length >= ml){ /* rutan är full: inget skrivs, inte heller en exponent */ }
        else if(byggarKnapp(active, k)){ /* omhändertagen: exponent eller / */ }
        else { active.value += k; }
        active.dispatchEvent(new Event('input', { bubbles:true }));
        active.focus({ preventScroll:true });
      });
    });
    mount.addEventListener('keydown', function(e){
      if(e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
      e.preventDefault();
      var ins = Array.prototype.slice.call(mount.querySelectorAll('input:not([disabled])')), i = ins.indexOf(e.target);
      if(i > -1 && ins[i + 1]) ins[i + 1].focus();
    });
    // Keypaden är SYNLIG som standard; döljs först när en ordsvars-ruta FAKTISKT har fokus (ej bara
    // för att sidans första ruta råkar vara ett ordsvar). Kolla document.activeElement, inte första input.
    var _af = document.activeElement;
    if(kp) kp.classList.toggle('keypad-hidden', !!(_af && _af.tagName === 'INPUT' && arOrdruta(_af, doljSel)));
  }

  // ── renderSheet — HELA bladets omslag som ETT kontrakt (FAS 2). ──
  // Emitterar exakt den form varje åk8-blad har: .ovn-sheet + h2 + .ovn-grupp×N (renderGrupp: numrering
  // N. + a/b/c) + kontrollrad (Kontrollera / Börja om / ev. extra knappar / Skriv ut) + .ovn-sammanf + keypad,
  // och kör bindSheet. Ett blad som monteras här KAN inte utelämna omslaget eller rubriken — det var luckan i
  // dk11 (html började med '' i st f '<div class="ovn-sheet"><h2>…'). Utseendet kommer ur ak8-blad-kanon.css.
  //   grupper[i]: { rubrik, rader, logg? }   logg → data-logg på .ovn-grupp (mastery per grupp)
  //   opts: { kontrollera(mount), reset(mount), resetLabel?, knappar?:[{attr,text,onclick(mount)}], keypad?:opts|false, print?:bool }
  function renderSheet(mount, titel, grupper, renderRad, opts){
    opts = opts || {};
    var html = '<div class="ovn-sheet"><h2>' + titel + '</h2>';
    grupper.forEach(function(g, gi){
      // data-mellanled: kravet står i DATAN (GM-hjälparen i bladens datafiler) och bärs hit, så
      // att verktyg/mellanled-grind.js läser en flagga i stället för att tolka rubriktexten.
      html += '<div class="ovn-grupp"' + gruppAttr(g) + '>' + renderGrupp(g, gi + 1, renderRad) + '</div>';
    });
    html += '<div class="ovn-kontroll-rad"><button type="button" class="ovn-kontroll" data-kontroll>Kontrollera</button>'
      + '<button type="button" class="ovn-aterstall" data-reset>' + (opts.resetLabel || 'Börja om') + '</button>';
    (opts.knappar || []).forEach(function(k){ html += '<button type="button" class="ovn-aterstall" ' + k.attr + '>' + k.text + '</button>'; });
    if(opts.print !== false) html += printKnappHTML();
    html += '</div><div class="ovn-sammanf" data-sammanf hidden></div></div>';
    if(opts.keypad !== false) html += keypadHTML(opts.keypad || undefined);
    mount.innerHTML = html;
    var k1 = mount.querySelector('[data-kontroll]'); if(k1 && opts.kontrollera) k1.onclick = function(){ opts.kontrollera(mount); };
    var k2 = mount.querySelector('[data-reset]');    if(k2 && opts.reset)       k2.onclick = function(){ opts.reset(mount); };
    (opts.knappar || []).forEach(function(k){ var b = mount.querySelector('[' + k.attr + ']'); if(b && k.onclick) b.onclick = function(){ k.onclick(mount); }; });
    bindSheet(mount);
    return mount;
  }

  /* ── KLICK-ORDNING (delad): alternativen numreras i den ordning eleven trycker ──────────
     alt      : lista med INNEHÅLL (text eller HTML — ett staplat bråk går lika bra som ett tal)
     opts     : { klass, altKlass, nrKlass, attr } — anroparens klassnamn och ev. extra attribut
     Ordningen läses ur numren, inte ur DOM-ordningen: eleven kan ändra sig. */
  function ordnaHTML(alt, opts){
    var o = opts || {};
    var knappar = alt.map(function(innehall, i){
      return '<button type="button" class="' + (o.altKlass || 'ordna-alt') + '" data-i="' + i + '">'
        + innehall + '</button>';
    }).join('');
    return '<span class="' + (o.klass || 'ordna-rad') + '"' + (o.attr || '') + '>' + knappar + '</span>';
  }

  /* Klicken. Binds på en rot och gäller varje ordna-rad under den. Numret bor i ett eget
     element, så ordningen går att läsa utan att gissa ur stilar. */
  function bindOrdna(rot, opts){
    if(!rot) return;
    var o = opts || {};
    var klass = o.klass || 'ordna-rad', altKlass = o.altKlass || 'ordna-alt', nrKlass = o.nrKlass || 'ordna-nr';
    rot.querySelectorAll('.' + klass).forEach(function(rad){
      rad.querySelectorAll('.' + altKlass).forEach(function(b){
        if(b.dataset.ordnaBunden === '1') return;      // en gång per knapp, även om roten binds igen
        b.dataset.ordnaBunden = '1';
        b.addEventListener('click', function(){
          if(rad.dataset.ordnaLast === '1') return;    // rättad rad tar inga fler klick
          var nr = b.querySelector('.' + nrKlass);
          if(nr){
            /* Avmarkering får inte lämna hål i numreringen: de som kom efter flyttas ned. */
            var taget = parseInt(nr.textContent, 10);
            nr.remove(); b.classList.remove('sel');
            rad.querySelectorAll('.' + nrKlass).forEach(function(n2){
              var v = parseInt(n2.textContent, 10);
              if(v > taget) n2.textContent = String(v - 1);
            });
            return;
          }
          var n = rad.querySelectorAll('.' + nrKlass).length + 1;
          b.classList.add('sel');
          var sp = document.createElement('span');
          sp.className = nrKlass; sp.textContent = String(n);
          b.appendChild(sp);
        });
      });
    });
  }

  /* ── TECKENRUTAN (delad, utbruten ur åttans d2/d3 2026-11-22 — Joachims beslut) ──────────────────────
     Knappar med ett val i taget (.ak8-chip i en .ak8-teckenslot): välj rätt tecken, platsvärde eller ord. Var förr
     en kopia i varje motor (blad-ak8-d2 och -d3); nu ETT ställe, som även bladkärnans radtyp 'tecken' använder.
     Stilen: tecken.css. Rättningen bor kvar hos anroparen (motorns CHECKS, kärnans kontroll-slinga).
       teckenKnappar(alt)          → knapparnas HTML, en per alternativ (data-val = alternativet)
       bindTecken(rot, valjare, vakt) → ett val i taget bland syskonknapparna; vakt = rättad knapp (ratt/fel) tar
                                     inga fler klick (d2:s beteende; d3 och kärnan utan vakt). */
  function teckenKnappar(alt){
    return (alt || []).map(function(a){ return '<button type="button" class="ak8-chip" data-val="' + a + '">' + a + '</button>'; }).join('');
  }
  function bindTecken(rot, valjare, vakt){
    if(!rot) return;
    rot.querySelectorAll(valjare).forEach(function(ch){
      ch.onclick = function(){
        if(vakt && (ch.className.indexOf('ratt') > -1 || ch.className.indexOf('fel') > -1)) return;
        ch.parentNode.querySelectorAll('.ak8-chip').forEach(function(o){ o.classList.toggle('sel', o === ch); });
      };
    });
  }

  /* Elevens ordning som index-lista. Tom lista = inget valt (obesvarat, inte fel). */
  function ordnaVald(radEl, opts){
    var o = opts || {};
    var altKlass = o.altKlass || 'ordna-alt', nrKlass = o.nrKlass || 'ordna-nr';
    var valda = Array.prototype.slice.call(radEl.querySelectorAll('.' + altKlass))
      .filter(function(b){ return !!b.querySelector('.' + nrKlass); });
    valda.sort(function(a, b){
      return parseInt(a.querySelector('.' + nrKlass).textContent, 10)
           - parseInt(b.querySelector('.' + nrKlass).textContent, 10);
    });
    return valda.map(function(b){ return parseInt(b.dataset.i, 10); });
  }

  window.AK8_UI = {
    ordnaHTML: ordnaHTML, bindOrdna: bindOrdna, ordnaVald: ordnaVald, teckenKnappar: teckenKnappar, bindTecken: bindTecken,
    enDeluppgiftUtanBokstav: enDeluppgiftUtanBokstav,
    gruppAttr: gruppAttr,
    pNum: pNum, pInt: pInt, avTusental: avTusental, evalArith: evalArith, inTal: inTal, bindKeypad: bindKeypad,
    gruppRubrik: gruppRubrik, injLabel: injLabel, injLabelN: injLabelN, renderGrupp: renderGrupp, renderSheet: renderSheet, markeraRutor: markeraRutor,
    brakIRuta: brakIRuta, brakRutorBort: brakRutorBort,
    grow: grow, takFor: takFor, EGET_MATT: EGET_MATT, vaxMedGolv: vaxMedGolv, loggaForstaForsoket: loggaForstaForsoket, autoSpace: autoSpace, ansCell: ansCell, potAnsCell: potAnsCell, cellRead: cellRead, exprSerialize: exprSerialize,
    komplexBrakHTML: komplexBrakHTML, komplexBrakCell: komplexBrakCell,
    ledPar: ledPar, smalaRutor: smalaRutor, mattextUt: mattextUt, svarsPlats: svarsPlats,
    ledWrap: ledWrap, kedjaRadHTML: kedjaRadHTML, kedjaCeller: kedjaCeller,
    keypadHTML: keypadHTML, keypadBokstaver: keypadBokstaver, printKnappHTML: printKnappHTML, bindSheet: bindSheet,
    markera: markera, rensaRad: rensaRad, besvarad: besvarad
  };
})();
