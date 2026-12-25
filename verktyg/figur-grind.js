/* figur-grind.js — EN FIGUR UTAN FORMGIVNING ÄR INTE OFORMAD, DEN ÄR SVART (order 2026-10-04).
 *
 * VARFÖR GRINDEN FINNS. Prislapparna i åttans d3 ritades helsvarta med nästan svart text ovanpå,
 * och ingen vakt såg det. Orsaken var att klasserna .af-lapp, .af-lapp-namn och .af-lapp-pris
 * uppfanns utan CSS — och SVG:s DEFAULT-FYLLNING ÄR SVART. Samma fälla gällde sträckfigurens
 * linjer, som fick en TEXTSTIL (.af-matt) och därför ritades utan stroke, alltså osynliga.
 *
 * Ingen befintlig grind mäter figurernas färg: yt-kontraktet mäter rutor, synlig-grinden mäter
 * om en plats leder någonstans, tonad-svepet mäter opacitet på kort. Figurens inre var omätt.
 *
 * TRE BEN, alla mätta som EFFEKT i datorn:
 *   SVART     en yta (rect, polygon, circle, path) inuti svg.af-svg med fill rgb(0, 0, 0).
 *             Varje figur i boken är formgiven; svart betyder glömd CSS, inte ett val.
 *             En text får vara nästan svart — det är brödtextens färg — men inte en YTA.
 *   OSYNLIG   en <line> med stroke none eller stroke-width 0: linjen finns i koden men ritas inte.
 *   ETIKETT   en sidetikett ligger inte över en linje, och inte över en annan etikett. Mäts som
 *             geometri: polygonens kanter räknas om till skärmkoordinater och prövas mot varje
 *             etikettruta, med 2 px marginal.
 *   KONTRAST  en text som ligger inuti en yta måste skilja sig från ytans fyllning. Mäts som
 *             avstånd i RGB; samma färg på text och botten betyder oläslig text. En text som inte ligger på
 *             någon yta (tallinjens radnamn, stapelns och sträckans texter) mäts mot sidans bakgrund (2026-11-28).
 *   ETIKETT, staplarna och sträckan (2026-11-28): rektanglarnas sidor är kanter, och stapelns klasslösa texter
 *             utanför stapeln är sidetiketter — utom skalans tal, som ett streck pekar på.
 *
 * DRILLENS BANK (Joachim 2026-11-29): drillsidan (js/motor/arbetsyta/drill.html) visar ett blad i taget, och grinden
 * mätte bara det första — procent D6 har figurer först på blad 5, 6 och 8, k3d1 T3 på blad 5–8. Benet går nu igenom
 * hela banken med "Nytt blad": bankens alla författade blad och, för ett löv med nya tal efter banken, de tio första
 * nya (talen sås med lövet och bladnumret, så samma blad mäts varje gång). Varje figur bär bladets nummer i
 * utskriften. Ett blad i banken som inte nåddes är ett brott (BANKEN INTE GENOMGÅNGEN).
 *
 * NIVÅVARVET (2026-10-31): ett blad med egen nivårad bygger om sina figurer vid stegbyte. Grinden
 * klickade flikarna men aldrig stegen, så figurerna på nivå 2 och 3 i åttans d3 del 2 mättes inte.
 * Stegen låses upp och vandras med de delade snuttarna i niva-las-upp.js, som de andra grindarna.
 *
 * KÖR:  node verktyg/figur-grind.js [--sida <delsträng>] [--lista] [--bredd 1366x768]
 *       --bredd mäter vid den bredden (Chromebook 1366 × 768, 1536 × 864); utan den cdp-kors standard
 *       --sabba svart     målar en yta svart        → SVART-benet måste fälla
 *       --sabba osynlig   lägger in en <line> med en textklass → OSYNLIG-benet måste fälla
 *       --sabba kontrast  ger en text sin egen bottens färg → KONTRAST-benet måste fälla
 *       --sabba etikett   flyttar en etikett till en hörnpunkt → ETIKETT-benet måste fälla
 *       --sabba-blad <n>  sabotaget bara på drillens blad n (med --sida <bank>): visar att ett senare blad mäts
 * Exit 1 vid brott. Ingen nätväg, ingen fil ändras. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const Sidor = require('./sidor');
const MP = require('./matpunkt').skapa('figur-grind.js');
const args = process.argv.slice(2);
// --lista: bladsidorna och uppgiftssidorna i nytt format (Sidor.uppgiftssidor). Upptäckten nedan går elevens väg från
// momentsidorna (niva-las-upp.js); en listad uppgiftssida som den inte når fäller grinden (sidlist-grind 2026-12-24).
if(Sidor.lista(args, Sidor.blad().concat(Sidor.uppgiftssidor()))) process.exit(0);
const BARA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sida'));
const SABBA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sabba'));
const SABBA_BLAD = (i => i >= 0 ? +args[i + 1] : null)(args.indexOf('--sabba-blad'));
const NYA_EFTER_BANKEN = 10;   // ett löv med nya tal: de tio första nya bladen efter banken mäts också
const BREDD = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--bredd'));
const fileUrl = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');
const LAS_UPP = require('./niva-las-upp').snutt, STEG = require('./niva-las-upp').stegSnutt;
const NY = require('./niva-las-upp');   // sidorna i nytt format (jobb, nyPre)

const PROBE = `(function(){
  var SABBA_ALLA = ${JSON.stringify(SABBA)}, SABBA_BLAD = ${JSON.stringify(SABBA_BLAD)};
  /* DRILLSIDAN: monteringen #nf-drill bär banken (data-bank) och bladets bokstav (data-blad). BLAD är numret på bladet
     som är framme (1 = bankens första); null utanför drillsidan. */
  var DRILL = document.getElementById('nf-drill'), BLAD = DRILL ? 1 : null;
  ${LAS_UPP}
  ${STEG}
  var ut = { onerr: window.__onerr || null, figurer: 0, ritade: 0, ytor: 0, linjer: 0, texter: 0,
             brott: [], noter: [] };

  function rgb(s){
    var m = String(s).match(/rgba?\\((\\d+)[,\\s]+(\\d+)[,\\s]+(\\d+)/);
    return m ? [ +m[1], +m[2], +m[3] ] : null;
  }
  function avstand(a, b){
    if(!a || !b) return 999;
    return Math.abs(a[0]-b[0]) + Math.abs(a[1]-b[1]) + Math.abs(a[2]-b[2]);
  }
  function genomskinlig(s){ return /rgba\\(.*,\\s*0\\s*\\)/.test(String(s)) || String(s) === 'none'; }
  /* SIDANS BAKGRUND bakom en figur (2026-11-28): närmaste förälder med en ifylld bakgrundsfärg. En text som inte ligger
     på någon yta i figuren (tallinjens radnamn, stapelns och sträckans texter) står på den. */
  function bakgrund(el){
    for(var n = el; n && n.nodeType === 1; n = n.parentElement){ var c = getComputedStyle(n).backgroundColor; if(c && !genomskinlig(c) && c !== 'transparent') return c; }
    return 'rgb(255, 255, 255)';
  }
  // Ligger textens mitt på en yta i figuren? Ytan den ligger på, annars null.
  function ytaUnder(t, ytor){
    var tb = t.getBoundingClientRect(), mx = tb.left + tb.width / 2, my = tb.top + tb.height / 2, u = null;
    ytor.forEach(function(y){ var b = y.getBoundingClientRect(); if(mx >= b.left && mx <= b.right && my >= b.top && my <= b.bottom) u = y; });
    return u;
  }

  // Gå igenom varje figur som eleven kan se.
  // VARJE FIGUR I BLADETS YTA, ritad eller inte — och oavsett klass.
  //
  // Urvalet var förr svg.af-svg bland de RITADE, och då mättes sex figurer på en enda sida i hela
  // boken. Åttans d1 har sex af-svg i DOM:en och noll ritade när sidan öppnas; mönsterfigurerna
  // ritar <svg> helt utan klass (30 på d2-monster). Båda låg utanför grinden.
  //
  // Fyllning och stroke går att läsa på en OritaD figur — mätt: getComputedStyle gav
  // rgba(196,154,64,0.16) på en figur i ett blad som inte var framme. Geometri gör det inte, så
  // KONTRAST-benet mäter bara de ritade; det står i utskriften.
  //
  // GRÄNS: ett blad som byggs först vid klick finns inte i DOM:en när sidan öppnas, och syns inte
  // heller här (ak7/k3/d3-forenkla ger noll svg i bladytan).
  var ROTAR = '.blad-mount, .ovn-sheet, .ovn-wrap, .ak8-blad, .sheet';
  /* EN FLIK I TAGET. Fyllning och stroke går att läsa på en oritad figur, men GEOMETRIN gör det
     inte: en figur i en dold flik har inga rektanglar, och etikettbenen hoppade därför över just
     den figur granskningen gällde (L-figuren ligger i nivå 3). Flikarna klickas fram, och varje
     figur mäts medan dess flik är framme. */
  var nav = Array.prototype.slice.call(document.querySelectorAll('.blad-nav-btn, .blad-subnav-btn, .nr-rad'))
    .filter(function(b){ return !(DRILL && b.getAttribute('data-action') === 'nytt-blad'); });   // drillens Nytt blad: bankbenet nedan
  var rotar = Array.prototype.slice.call(document.querySelectorAll(ROTAR));
  if(!rotar.length) rotar = [document.body];
  var svgar = [];
  (nav.length ? nav : [null]).forEach(function(b){
    // GEOMETRI KRÄVER SATT LAYOUT. Mätningen skedde direkt efter klicket, och etiketternas
    // rutor var då inte på plats — en överlappning som syns i sidan fanns inte i mätningen.
    // Läsningen av offsetHeight tvingar fram en omflödning innan figurerna mäts.
    if(b){ if(b.disabled) return; b.click(); }
    samla();
    // Bladets egna steg: varje steg bygger nya figurer, och de mäts medan steget är framme.
    Array.prototype.forEach.call(document.querySelectorAll('[data-nivaer]'), function(ark){
      if(!ritad(ark)) return;
      nivaVarv(ark.closest('[id^="sheet-"]') || ark, function(){ samla(); });
    });
  });
  /* DRILLENS BANK (2026-11-29): "Nytt blad" genom hela banken; varje blad byggs om i monteringen och mäts medan det är
     framme. Bankens storlek läses ur källregistret (ForfattadKalla), samma källa som drillsidan ritar ur. */
  if(DRILL){
    var bank = DRILL.getAttribute('data-bank') || '', N = 0, nya = false;
    try {
      var dk = window.ForfattadKalla.delaBank(bank), kk = dk.K && dk.K.hamta(dk.ref);
      N = kk && kk.instanser ? kk.instanser.length : 0; nya = !!(kk && kk.nasta);
    } catch(e){}
    var tak = N + (nya ? ${NYA_EFTER_BANKEN} : 0);
    ut.drill = { bank: bank, forfattade: N, nya: nya ? ${NYA_EFTER_BANKEN} : 0, gangna: 1, bokstaver: [DRILL.getAttribute('data-blad')] };
    if(!N) ut.brott.push('BANKEN OK\\u00c4ND: "' + bank + '" finns inte i k\\u00e4llregistret \\u2014 bladen kan inte g\\u00e5s igenom.');
    for(var bi = 2; bi <= tak; bi++){
      var nb = document.querySelector('[data-action="nytt-blad"]');
      if(!nb || nb.hidden || nb.disabled) break;
      nb.click(); BLAD = bi;
      ut.drill.gangna = bi; ut.drill.bokstaver.push(DRILL.getAttribute('data-blad'));
      samla();
    }
    if(ut.drill.gangna < N) ut.brott.push('BANKEN INTE GENOMG\\u00c5NGEN: "' + bank + '" har ' + N + ' blad, men bara '
      + ut.drill.gangna + ' n\\u00e5ddes med Nytt blad.');
  }
  function samla(){
    void document.body.offsetHeight;
    Array.prototype.slice.call(document.querySelectorAll(ROTAR)).forEach(function(r){
      Array.prototype.forEach.call(r.querySelectorAll('svg'), function(x){
        // BARA DEN SOM ÄR RITAD NU. Mounterna finns i DOM:en oavsett flik, så en samling utan
        // synlighetskrav tog alla figurer i FÖRSTA varvet — och mätte dem medan de var dolda.
        // Geometribenen kräver att figuren är framme; de andra benen tar resten efteråt.
        if(!ritad(x) || svgar.indexOf(x) >= 0) return;
        svgar.push(x);
        matSvg(x, svgar.length - 1);
      });
    });
  }
  function ritad(s){
    var b = s.getBoundingClientRect();
    return s.getClientRects().length > 0 && b.width > 0 && b.height > 0;
  }
  function matSvg(sv, fi){
    ut.figurer++;
    var namn = (BLAD ? 'blad ' + BLAD + ': ' : '') + (sv.getAttribute('aria-label') || ('figur ' + (fi + 1))).slice(0, 44);
    // --sabba-blad n: sabotaget bara på drillens blad n.
    var SABBA = (SABBA_BLAD == null || BLAD === SABBA_BLAD) ? SABBA_ALLA : null;

    // SABBA återskapar exakt de tre fel som fanns på riktigt, inte påhittade varianter.
    if(SABBA === 'svart'){
      // Felet: en klass uppfanns utan CSS, och SVG:s default-fyllning är svart.
      var y0 = sv.querySelector('rect, polygon, circle, path');
      if(y0){ y0.style.fill = 'rgb(0, 0, 0)'; ut.noter.push('SABBA: m\\u00e5lade en yta svart i "' + namn + '"'); }
    }
    if(SABBA === 'osynlig'){
      // Felet: en TEXTSTIL sattes på ett <line>-element, som därför ritades utan stroke. Nivå 1
      // har inga linjer, så raden läggs in här — annars hade benet inte kunnat prövas alls.
      var l0 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l0.setAttribute('class', 'af-sokt-txt');       // en ren textklass: bär ingen stroke
      l0.setAttribute('x1', 4); l0.setAttribute('y1', 4);
      l0.setAttribute('x2', 40); l0.setAttribute('y2', 4);
      sv.appendChild(l0);
      ut.noter.push('SABBA: la in en <line> med en textklass i "' + namn + '"');
    }
    if(SABBA === 'etikett' && ritad(sv)){
      // Felet: en etikett flyttad in på figuren, så att den ligger över en linje.
      var t0 = sv.querySelector('text');
      var pg0 = sv.querySelector('polygon');
      /* Utan polygon (staplarna, sträckan; 2026-11-28): linjens startpunkt eller rektangelns hörn — förr gjorde sabotaget
         ingenting där. */
      var ln0 = pg0 ? null : sv.querySelector('line'), re0 = pg0 || ln0 ? null : sv.querySelector('rect');
      var p0 = pg0 ? (pg0.getAttribute('points') || '').trim().split(/\\s+/)[0].split(',')
             : ln0 ? [ln0.getAttribute('x1'), ln0.getAttribute('y1')] : re0 ? [re0.getAttribute('x'), re0.getAttribute('y')] : null;
      if(t0 && p0){
        t0.setAttribute('x', p0[0]); t0.setAttribute('y', p0[1]);
        ut.noter.push('SABBA: flyttade en etikett till en h\\u00f6rnpunkt i "' + namn + '"');
      }
    }
    if(SABBA === 'kontrast' && ritad(sv)){
      // Felet: nästan svart text ovanpå en svart yta — texten fick sin bottens egen färg.
      var ytor0 = Array.prototype.slice.call(sv.querySelectorAll('rect, polygon, circle, path'));
      Array.prototype.some.call(sv.querySelectorAll('text'), function(t){
        var tb = t.getBoundingClientRect(), mx = tb.left + tb.width / 2, my = tb.top + tb.height / 2;
        var tr = ytor0.filter(function(y){
          var b = y.getBoundingClientRect();
          return mx >= b.left && mx <= b.right && my >= b.top && my <= b.bottom;
        })[0];
        if(!tr) return false;
        t.style.fill = getComputedStyle(tr).fill;
        ut.noter.push('SABBA: gav en text sin egen bottens f\\u00e4rg i "' + namn + '"');
        return true;
      }) || Array.prototype.some.call(sv.querySelectorAll('text'), function(t){
        // Ingen text på en yta (tallinjens radnamn, staplarna, sträckan): en text på sidans bakgrund får bakgrundens färg.
        if(!t.getBoundingClientRect().width || ytaUnder(t, ytor0)) return false;
        t.style.fill = bakgrund(sv);
        ut.noter.push('SABBA: gav en text sidans bakgrundsf\\u00e4rg i "' + namn + '"');
        return true;
      });
    }

    // BEN 1 — svart yta
    sv.querySelectorAll('rect, polygon, circle, path').forEach(function(e){
      ut.ytor++;
      var f = getComputedStyle(e).fill;
      if(genomskinlig(f)) return;                       // medvetet ofylld: kanten bär formen
      var c = rgb(f);
      if(c && c[0] === 0 && c[1] === 0 && c[2] === 0){
        ut.brott.push('SVART YTA i "' + namn + '": <' + e.tagName.toLowerCase() + ' class="'
          + (e.getAttribute('class') || '') + '"> har fill ' + f
          + ' \\u2014 SVG:s default. Klassen saknar CSS.');
      }
    });

    // BEN 2 — osynlig linje
    sv.querySelectorAll('line').forEach(function(e){
      ut.linjer++;
      var c = getComputedStyle(e);
      if(c.stroke === 'none' || parseFloat(c.strokeWidth) === 0 || genomskinlig(c.stroke)){
        ut.brott.push('OSYNLIG LINJE i "' + namn + '": <line class="'
          + (e.getAttribute('class') || '') + '"> har stroke ' + c.stroke
          + ' och stroke-width ' + c.strokeWidth + ' \\u2014 den ritas inte.');
      }
    });

    // BEN 4 och 5 — ETIKETT MOT LINJE och ETIKETT MOT ETIKETT.
    // En etikett som korsar sin egen figur är oläslig; två som ligger på varandra är värre.
    // Polygonens kanter finns bara i points-attributet, så punkterna räknas om till skärm-
    // koordinater med getScreenCTM() och varje kant prövas mot varje etikettruta.
    if(ritad(sv)){
      var ctm = sv.getScreenCTM();
      var kanter = [];
      if(ctm){
        sv.querySelectorAll('polygon, polyline').forEach(function(pg){
          var pts = (pg.getAttribute('points') || '').trim().split(/\\s+/).map(function(par){
            var d = par.split(',');
            var pt = sv.createSVGPoint(); pt.x = parseFloat(d[0]); pt.y = parseFloat(d[1]);
            return pt.matrixTransform(ctm);
          }).filter(function(p){ return isFinite(p.x) && isFinite(p.y); });
          for(var i = 0; i < pts.length; i++) kanter.push([pts[i], pts[(i + 1) % pts.length]]);
        });
        /* RÄKTANGLARNAS SIDOR (2026-11-28): staplarna (SvgAndel.delStrip) ritas med rect, inte polygon — deras kanter
           fanns inte i benet. */
        sv.querySelectorAll('rect').forEach(function(re){
          var x = parseFloat(re.getAttribute('x')) || 0, y = parseFloat(re.getAttribute('y')) || 0;
          var w = parseFloat(re.getAttribute('width')), h = parseFloat(re.getAttribute('height'));
          if(!(w > 0 && h > 0)) return;
          var hp = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(function(q){ var pt = sv.createSVGPoint(); pt.x = q[0]; pt.y = q[1]; return pt.matrixTransform(ctm); });
          for(var i = 0; i < 4; i++) kanter.push([hp[i], hp[(i + 1) % 4]]);
        });
        sv.querySelectorAll('line').forEach(function(ln){
          var a = sv.createSVGPoint(); a.x = parseFloat(ln.getAttribute('x1')); a.y = parseFloat(ln.getAttribute('y1'));
          var b = sv.createSVGPoint(); b.x = parseFloat(ln.getAttribute('x2')); b.y = parseFloat(ln.getAttribute('y2'));
          kanter.push([a.matrixTransform(ctm), b.matrixTransform(ctm)]);
        });
      }
      // skär en sträcka en rektangel? (prövar rektangelns fyra sidor)
      function korsar(p, q, r){
        var M = 2;   // marginal: får komma nära, inte röra
        var x1 = r.left + M, y1 = r.top + M, x2 = r.right - M, y2 = r.bottom - M;
        if(x2 <= x1 || y2 <= y1) return false;
        function seg(ax, ay, bx, by, cx, cy, dx, dy){
          function d(px, py, qx, qy, rx, ry){ return (qx - px) * (ry - py) - (qy - py) * (rx - px); }
          var d1 = d(ax, ay, bx, by, cx, cy), d2 = d(ax, ay, bx, by, dx, dy);
          var d3 = d(cx, cy, dx, dy, ax, ay), d4 = d(cx, cy, dx, dy, bx, by);
          return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0));
        }
        var inne = function(px, py){ return px >= x1 && px <= x2 && py >= y1 && py <= y2; };
        if(inne(p.x, p.y) || inne(q.x, q.y)) return true;
        return seg(p.x, p.y, q.x, q.y, x1, y1, x2, y1) || seg(p.x, p.y, q.x, q.y, x2, y1, x2, y2)
            || seg(p.x, p.y, q.x, q.y, x2, y2, x1, y2) || seg(p.x, p.y, q.x, q.y, x1, y2, x1, y1);
      }
      var etiketter = Array.prototype.slice.call(sv.querySelectorAll('text'))
        .filter(function(t){ return t.getBoundingClientRect().width > 0; });
      /* LINJEBENET GÄLLER SIDETIKETTER. En punkt som NAMNGER ett ställe på linjen — tallinjens
         A, B, C, hörnbokstäverna, undertexten, enheten — ska ligga vid linjen; det är hela deras
         uppgift. Mätt: benet fällde 18 tallinjepunkter på d1-positionssystem, allihop rätt ritade.
         Sidetiketten är den som ska stå UTANFÖR, och den bär af-matt utan undergrupp. */
      var sidetiketter = etiketter.filter(function(t){
        var k = ' ' + (t.getAttribute('class') || '') + ' ';
        return k.indexOf(' af-matt ') >= 0
          && k.indexOf('af-horn') < 0 && k.indexOf('af-under') < 0 && k.indexOf('af-enhet') < 0
          && k.indexOf('af-lapp') < 0 && k.indexOf('af-sokt-txt') < 0;
      }).concat(etiketter.filter(function(t){
        /* STAPELNS TEXTER (SvgAndel, 2026-11-28): klasslösa texter som inte ligger på någon yta — texten ovanför den
           färgade delen och skalan under — står utanför stapeln och får inte korsa dess kanter. */
        return !t.getAttribute('class') && !ytaUnder(t, Array.prototype.slice.call(sv.querySelectorAll('rect, polygon, circle, path')))
          && !strecketPekar(t);
      }));
      /* SKALANS TAL namnger ett streck ("0 %", "30 %", "100 %" under stapeln): strecket slutar vid talet, inom dess bredd
         och högst 4 px från dess över- eller underkant. Som tallinjens tal ska det ligga vid strecket — undantaget. */
      function strecketPekar(t){
        if(!ctm) return false;
        var r = t.getBoundingClientRect();
        return Array.prototype.some.call(sv.querySelectorAll('line'), function(ln){
          return [['x1', 'y1'], ['x2', 'y2']].some(function(k){
            var pt = sv.createSVGPoint(); pt.x = parseFloat(ln.getAttribute(k[0])); pt.y = parseFloat(ln.getAttribute(k[1]));
            var q = pt.matrixTransform(ctm);
            return q.x >= r.left && q.x <= r.right && (Math.abs(q.y - r.top) <= 4 || Math.abs(q.y - r.bottom) <= 4);
          });
        });
      }
      sidetiketter.forEach(function(t){
        var r = t.getBoundingClientRect();
        var trafftes = kanter.some(function(k){ return korsar(k[0], k[1], r); });
        if(trafftes){
          ut.brott.push('ETIKETT MOT LINJE i "' + namn + '": "' + (t.textContent || '').trim()
            + '" ligger \\u00f6ver en linje i figuren');
        }
      });
      for(var ei = 0; ei < etiketter.length; ei++){
        for(var ej = ei + 1; ej < etiketter.length; ej++){
          var ra = etiketter[ei].getBoundingClientRect(), rb = etiketter[ej].getBoundingClientRect();
          /* RÖR INTE — Joachims formulering. Jag prövade 6 px luft och den regeln fällde
             PRISLAPPARNA, där namnet och priset hör ihop i samma lapp med flit. Två texter som
             står nära varandra är inte ett fel; två som ligger PÅ varandra är det. */
          var LUFT = 1;
          var over = !(ra.right <= rb.left - LUFT || rb.right <= ra.left - LUFT
                    || ra.bottom <= rb.top - LUFT || rb.bottom <= ra.top - LUFT);
          if(over){
            ut.brott.push('ETIKETT MOT ETIKETT i "' + namn + '": "'
              + (etiketter[ei].textContent || '').trim() + '" och "'
              + (etiketter[ej].textContent || '').trim() + '" \\u00f6verlappar');
          }
        }
      }
    }

    // BEN 3 — text mot sin botten. Kräver geometri: måste veta vilken yta texten ligger ovanpå.
    // En oritad figur har inga rektanglar att jämföra, och mäts därför inte här.
    if(!ritad(sv)) return;
    ut.ritade++;
    var ytor = Array.prototype.slice.call(sv.querySelectorAll('rect, polygon, circle, path'));
    sv.querySelectorAll('text').forEach(function(t){
      ut.texter++;
      var tf = rgb(getComputedStyle(t).fill);
      var tb = t.getBoundingClientRect();
      if(!tb.width) return;
      var mx = tb.left + tb.width / 2, my = tb.top + tb.height / 2;
      // vilken yta ligger texten OVANPÅ?
      var under = null;
      ytor.forEach(function(y){
        var b = y.getBoundingClientRect();
        if(mx >= b.left && mx <= b.right && my >= b.top && my <= b.bottom) under = y;
      });
      /* UTANFÖR VARJE YTA (2026-11-28): texten står på sidans bakgrund (tallinjens radnamn, stapelns och sträckans
         texter) och mäts mot den — förr mättes den inte alls. */
      if(!under){
        var bg = bakgrund(sv), db = avstand(tf, rgb(bg));
        ut.motBakgrund = (ut.motBakgrund || 0) + 1;
        if(db < 90) ut.brott.push('TEXT MOT SIDANS BAKGRUND i "' + namn + '": "' + (t.textContent || '').trim().slice(0, 18) + '" har fill '
          + getComputedStyle(t).fill + ' p\\u00e5 bakgrunden ' + bg + ' \\u2014 avst\\u00e5nd ' + db + ', texten g\\u00e5r inte att l\\u00e4sa.');
        return;
      }
      var yf = getComputedStyle(under).fill;
      if(genomskinlig(yf)) return;
      var d = avstand(tf, rgb(yf));
      if(d < 90){
        ut.brott.push('TEXT MOT SIN BOTTEN i "' + namn + '": "'
          + (t.textContent || '').trim().slice(0, 18) + '" har fill ' + getComputedStyle(t).fill
          + ' p\\u00e5 en yta med ' + yf + ' \\u2014 avst\\u00e5nd ' + d + ', texten g\\u00e5r inte att l\\u00e4sa.');
      }
    });
  }
  // Figurer som ALDRIG var framme mäts ändå på fyllning och stroke — de benen behöver ingen
  // geometri. Utan det här skulle en figur i en flik som aldrig öppnas falla ur grinden helt.
  Array.prototype.slice.call(document.querySelectorAll(ROTAR)).forEach(function(r){
    Array.prototype.forEach.call(r.querySelectorAll('svg'), function(x){
      if(svgar.indexOf(x) >= 0) return;
      svgar.push(x);
      matSvg(x, svgar.length - 1);
    });
  });
  return ut;
})()`;

const TMP = path.join(os.tmpdir(), 'figurgrind-' + process.pid + '.js');
fs.writeFileSync(TMP, PROBE);

let fel = 0, figurer = 0, ytor = 0, linjer = 0, texter = 0, sidorMedFigur = 0;
console.log('FIGUR-GRIND — en figur utan formgivning är inte oformad, den är svart'
  + (SABBA ? '  [SABBA: ' + SABBA + (SABBA_BLAD != null ? ', bara drillens blad ' + SABBA_BLAD : '') + ']' : '') + '\n');

/* SIDORNA: Sidor.blad() som förut, och sidorna i NYTT FORMAT (momentsidan, uppgiftssidans alla moment, blad,
   varianter och test, drillsidan) vid 1366 × 768 och 1536 × 864 — den delade upptäckaren i niva-las-upp.js (jobb). */
const NYPRE = path.join(os.tmpdir(), 'figurgrind-nypre-' + process.pid + '.js');
fs.writeFileSync(NYPRE, NY.nyPre);
NY.jobb(Sidor.blad(), BREDD, args).forEach(j => {
  const sida = j.sida;
  if(BARA && sida.indexOf(BARA) < 0) return;
  MP.forsok(sida);
  if(j.upptacktFel){ fel++; console.log('✗ ' + sida + ': ' + j.upptacktFel); }
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, j.fil)) + j.fraga, TMP,
    '--vanta-pa', 'blad', '--wait', '400', '--timeout', '60000']
    .concat(j.vy ? ['--viewport', j.vy, '--size', j.vy] : []).concat(j.ny ? ['--pre', NYPRE] : []), { encoding: 'utf8', timeout: 120000 });
  let u = null;
  try { u = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  if(!u){ console.log('? ' + sida + ': inget svar'); return; }
  const kort = sida.replace(/\/index\.html$/, '');
  if(u.onerr && u.onerr.length){ fel++; console.log('✗ ' + kort + ': JS-fel ' + u.onerr.slice(0, 2).join(' | ')); }

  // En sida utan figurer är utanför grindens område — men frånvaron bevisas (V14).
  MP.rakna(sida, u.figurer ? u.figurer : 1);
  MP.varde(sida, 'figurer', { figurer: u.figurer, ritade: u.ritade, ytor: u.ytor, linjer: u.linjer });
  // Drillens bank: hur många blad som gicks igenom, också på en drill utan figurer — ett bankbrott får inte tystna.
  if(u.drill) console.log('   drill ' + u.drill.bank + ': ' + u.drill.gangna + ' blad gångna (' + u.drill.forfattade + ' i banken'
    + (u.drill.nya ? ' + ' + u.drill.nya + ' nya' : '') + ') · ' + u.drill.bokstaver.join(' ') + (u.figurer ? '' : ' · inga figurer'));
  if(!u.figurer){
    if(u.brott && u.brott.length){ fel += u.brott.length; console.log('✗ ' + kort + ':\n     ' + u.brott.join('\n     ')); }
    return;
  }
  sidorMedFigur++; figurer += u.figurer; ytor += u.ytor; linjer += u.linjer; texter += u.texter;

  (u.noter || []).forEach(n => console.log('   ' + n));
  if(u.brott && u.brott.length){
    fel += u.brott.length;
    console.log('✗ ' + kort + ':\n     ' + u.brott.join('\n     '));
  } else {
    console.log('✓ ' + kort + ' (' + u.figurer + ' figurer, ' + u.ritade + ' ritade · '
      + u.ytor + ' ytor · ' + u.linjer + ' linjer · ' + u.texter + ' texter)');
  }
});
try { fs.unlinkSync(TMP); fs.unlinkSync(NYPRE); } catch(e){}

fel += MP.granska();
console.log('\n' + (fel ? '✗ FIGUR-GRIND RÖD (' + fel + ')' : '✓ FIGUR-GRIND GRÖN')
  + ' · ' + sidorMedFigur + ' sidor med figurer, ' + figurer + ' figurer, '
  + ytor + ' ytor, ' + linjer + ' linjer, ' + texter + ' texter');
process.exit(fel ? 1 : 0);
