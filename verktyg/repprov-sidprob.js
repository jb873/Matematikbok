/* repprov-sidprob.js — REPETITIONSPROVETS SIDA I NÄMNAR- OCH FLERRUTS-GRINDEN (2026-12-05).

   Provsidan laddar det delade rut-UI:t (ak8-blad-ui.js, för keypaden) och är därför en bladsida i
   sidor.js — med rätta: den har rutor som eleven fyller och som rättas. Men den har inga blad,
   ingen Kontrollera-knapp och inga ✓/✗ per ruta; den rättas en gång, vid "Avsluta provet". Sjuans
   och åttans prober mätte därför noll blad på den, och en nolla är ett fynd, inte ett grönt svar.

   I stället för ett undantag (sidlist-grindens undantag får bara minska) ställer proben här
   SAMMA FRÅGOR till provets egen markup, genom elevens väg i en riktig browser:
     Starta testet → varje uppgift bläddras fram → varje ruta fylls (faktorträdet byggs med
     "Dela upp"/"Primtal") → Avsluta provet → Ja, avsluta och rätta → poängen läses på
     resultatuppslaget.

   LÄGE 'namnare'  — nämnaren (provets maxpoäng) är inte större än de synliga svarsenheterna; inga
                     dolda rutor i en visad uppgift; allt ifyllt ur facit = full pott på resultatsidan.
   LÄGE 'flerruts' — i varje uppgift med flera deluppgifter fylls den FÖRSTA fel och resten rätt:
                     uppgiften får inte räknas som rätt, och poängen ska vara exakt max − antal felfyllda.
                     (Provet har en ruta per deluppgift; "raden" är uppgiften.)
   LÄGE 'noll'     — terminsprovets rök (Joachim 2026-12-10): varje deluppgift fylls fel (som flerruts första del);
                     poängen ska bli 0.

   LÄGE 'kontroll' — kontroll-svepets fråga (en obesvarad ruta är inte fel): BARA uppgift 1 besvaras, rätt,
                     och provet avslutas. Varje uppgift bläddras sedan fram igen: ingen tom ruta får en markering
                     eller ett facit (uppgiftens text är densamma som före avslut), och bara uppgift 1 loggas.
                     Den besvarade delen jämförs med sin text efter ifyllningen (problemlösningens "+ Ny rad" ger
                     rader med fasta texter, 2026-12-16), och bladets bockar på den (.ovn-mark, .prob-svar-status, .eq-status)
                     räknas inte som ny text: den är besvarad och får sin markering. Detsamma gäller radernas besked (.rp-rad-besked).

   omslut(PROBE) — för verktyg som mäter rutor och keypad med sin EGEN prob (keypad-grind, yt-kontrakt):
                     Starta testet, bläddra fram varje uppslag med en uppgift, och kör verktygets prob där.
                     Resultaten slås ihop (listor läggs efter varandra, tal summeras).

   Facit läses ur provets data (svar, intervall, mellan, luckor, ordning, faktorträd; med mellanled
   innehållsfilens kedja) — samma tolkning som verktyg/repprov-grind.js, som prövar rättningen i node.

   ALGEBRAN (2026-12-11): en deluppgift med rader är en ruta (.rp-rader): proben fyller facits rader, en per rad i
   rutnätet, och lägger till rader med "+ Ny rad". Uttryck och förenklade svar fylls som de står i facit.

   PROBLEMLÖSNINGEN (2026-12-15): en prob-del är problemlösningsmotorns blad (.rp-prob), en ruta. Proben fyller facits
   lösning genom bladets egna rutor och knappar: Delarna (namn, uttryck, "+ Ny rad"), Sätt in värdet (beräkning, värde),
   Ekvation och Balansmetoden (facits rader, "+ Ny rad"), Svar (en rad, eller en per del). Fel: svaret + 7.

   BLOCKEN (2026-12-05): proben går bokens block med uppgifter (RepprovBok.poster(): ett faktorträd per block)
   och hittar varje del på sin data-nyckel. En del med luckor eller ordning har flera rutor (Repprov.antalRutor);
   i läget 'flerruts' fylls då delens första ruta fel. */
'use strict';
const fs = require('fs'), path = require('path');

// En sida är ett repetitionsprov om den laddar provets bok.
function ar(rot, sida){
  try { return /repprov-bok\.js/.test(fs.readFileSync(path.join(rot, sida), 'utf8')); } catch(e){ return false; }
}

/* VYPORTEN (2026-12-14): sidorna körs med en fast vyport. Utan den krymper Edge (headless) sitt fönster 34 px ungefär
   4 s efter start, på alla sidor; bokskalet bryter då om sidorna (resize), och en del kan hamna på ett annat uppslag
   mitt i proben. Det var testmiljön, inte knappsatsen (mätt 2026-12-14). Anropen lägger VYPORT till cdp-kor. */
const VYPORT = ['--viewport', '1366x768'];

const PRE = `(function(){ window.__onerr = []; window.addEventListener('error', function(e){ window.__onerr.push(e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno); }); try { localStorage.clear(); } catch(e){} })();`;

function probe(lage){
  return `(async function(){
  var LAGE = ${JSON.stringify(lage)};
  var ut = { onerr: window.__onerr, lage: LAGE, uppgifter: [], fel: [] };
  function vanta(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  async function tills(f, tak){ var t0 = Date.now(); while(Date.now() - t0 < (tak || 8000)){ var v = f(); if(v) return v; await vanta(50); } return null; }
  function synlig(el){ if(!el || !el.getBoundingClientRect) return false; var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; }
  function komma(x, dec){ return (dec != null ? Number(x).toFixed(dec) : String(x)).replace('.', ','); }
  // PROBLEMLÖSNINGEN: facits lösning i bladets form — x-delen är x, de andra delarna relationen med x, beräkningen
  // facits uträkning, svaret talet med enheten
  function probFacit(d, plus){
    var p = d.prob, xk = p.losning.x, en = p.enhet === 'grader' ? '°' : p.enhet ? ' ' + p.enhet : '', sist = p.delar.length - 1;
    var tal = function(i){ return komma(p.facit[i] + (i === sist ? plus || 0 : 0)); };
    var v = { rader: p.losning.led.map(function(r){ return r.slice(); }) };
    if(p.form === 'ekvation'){ v.svar = tal(0) + en; return v; }
    v.delar = p.delar.map(function(x, i){
      var k = x.nyckel, rel = p.relationer.filter(function(r){ return r.indexOf(k + ' = ') === 0; })[0];
      return [x.namn, k === xk ? 'x' : rel.slice(k.length + 3).split(xk).join('x'), k === xk ? null : p.losning.berakning[k], komma(p.facit[i]), tal(i) + en];
    });
    v.svar = p.delar.map(function(x, i){ return x.namn + ' ' + tal(i) + en; }).join(', ');
    return v;
  }
  function facit(d){
    if(d.prob) return probFacit(d);
    // ALGEBRAN (2026-12-11): uttrycket och det förenklade svaret som de står; raderna som facits rader (utan den tryckta
    // ekvationen, som står i rutnätet)
    if(d.rader) return d.ekvation ? d.led.slice(1) : d.led;
    // ÅK 8 ALGEBRA (2026-12-13): en förenkling med kedja i facit (kedja, parentesled) fylls med facits kedja; ett
    // uttryck med flera godtagna svar fylls med det första
    if(d.forenkla && d.led && (d.kedja || d.parentesled)) return d.led;
    if(d.uttryck || d.forenkla) return String([].concat(d.svar)[0]);
    // BOK 1 v2 (2026-12-11): markera = de rätta talen, valfri ordning = facits tal; ordsvaret står i visa
    if(d.markera) return d.ratt.map(String);
    if(d.valfriOrdning) return d.valfriOrdning.map(function(x){ return komma(x); });
    // visa: facit som innehållsfilen skriver det (bråkprovet: 3 2/5, 29/9; ordningens bråk), nattorder del 5
    if(d.ordning && Array.isArray(d.visa)) return d.visa.slice();
    if(d.luckor || d.ordning) return (d.luckor || d.ordning).map(function(x){ return komma(x); });
    if(d.mellanled || d.metodled || d.overslag) return d.led || null;
    if(d.intervall) return komma((d.intervall[0] + d.intervall[1]) / 2);
    if(d.mellan) return komma(Math.round(((d.mellan[0] + d.mellan[1]) / 2) * 1e9) / 1e9);
    if(d.visa != null) return String(d.visa);
    if(d.svar != null) return komma([].concat(d.svar)[0], d.decimaler);
    return null;
  }
  function felSvar(d){
    if(d.prob) return probFacit(d, 7);
    if(d.rader){ var fr = facit(d).map(function(r){ return r.slice(); }), sr = fr[fr.length - 1];
      if(sr[1]) sr[1] = komma([].concat(d.svar)[0] + 7); else sr[0] = komma([].concat(d.svar)[0] + 7); return fr; }
    if(d.uttryck || d.forenkla){ var us = String([].concat(d.svar)[0]);   // utan siffra (x²): + 7 sist
      return /[0-9]/.test(us) ? us.replace(/[0-9]+/, function(x){ return String(Number(x) + 7); }) : us + ' + 7'; }
    if(d.markera) return d.markera.map(String).filter(function(x){ return d.ratt.map(String).indexOf(x) < 0; }).slice(0, 1);
    if(d.valfriOrdning){ var vl = facit(d); vl[0] = komma(d.valfriOrdning[0] + 7); return vl; }
    if(d.ord) return String(d.visa).replace(/^[0-9]+/, function(x){ return String(Number(x) + 1); });
    if(d.luckor || d.ordning){ var l = facit(d); l[0] = komma((d.luckor || d.ordning)[0] + 7); return l; }
    if(d.mellanled || d.metodled) return komma([].concat(d.svar)[0] + 7);
    if(d.intervall) return komma(d.intervall[1] + 7);   // utanför intervallet (mitten + 7 kan ligga inom)
    if(d.mellan) return komma(d.mellan[1] + 7);
    if(d.svar != null) return komma([].concat(d.svar)[0] + 7, d.decimaler);
    var f = facit(d); return f == null ? null : komma(Number(f.replace(',', '.')) + 7, d.decimaler);
  }
  function primtal(n){ if(n < 2) return false; for(var p = 2; p * p <= n; p++) if(n % p === 0) return false; return true; }
  function skriv(inp, v){ inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); }
  // RADERNA: en rad per facitrad ("+ Ny rad" där rutnätet har för få), varje led i radens första textruta
  async function fyllRader(rr, lista){
    var grid = rr.querySelector('.eq-grid'), ny = rr.querySelector('.rp-ny-rad');
    var vl = function(){ return grid.querySelectorAll('.eq-vl .sida'); };
    while(vl().length < lista.length && ny){ ny.click(); await vanta(10); }
    var vs = vl(), hs = grid.querySelectorAll('.eq-hl .sida');
    for(var i = 0; i < vs.length; i++){ var x = lista[i] || ['', ''];
      [[vs[i], x[0]], [hs[i], x[1]]].forEach(function(p){ var t = p[0].querySelector('.seg-text'); fokus(t); skriv(t, p[1]); }); }
  }
  // PROBLEMLÖSNINGEN: bladets rutor fylls i elevens ordning, rader läggs till med bladets "+ Ny rad"
  async function fyllProb(el, v){
    var fyll = function(sida, text){ var i = sida && sida.querySelector('.seg-text'); if(i){ fokus(i); skriv(i, text == null ? '' : text); } };
    if(v.delar){
      var nyDel = el.querySelector('.prob-nydel');
      while(el.querySelectorAll('.prob-delrad').length < v.delar.length && nyDel){ nyDel.click(); await vanta(10); }
      var dr = el.querySelectorAll('.prob-delrad'), ir = el.querySelectorAll('.prob-insattrad');
      for(var i = 0; i < v.delar.length; i++){
        var x = v.delar[i], n = dr[i].querySelector('.prob-namn'); fokus(n); skriv(n, x[0]);
        fyll(dr[i].querySelector('.prob-uttryck'), x[1]);
        var b = ir[i].querySelector('.prob-berakning'); if(b && !b.hidden && x[2] != null) fyll(b, x[2]);
        fyll(ir[i].querySelector('.prob-varde'), x[3]);
      }
    }
    var nyRad = el.querySelector('.prob-knapprad button'), vl = function(){ return el.querySelectorAll('.prob-grid .eq-vl .sida'); };
    while(vl().length < v.rader.length && nyRad){ nyRad.click(); await vanta(10); }
    var vs = vl(), hs = el.querySelectorAll('.prob-grid .eq-hl .sida');
    for(var r = 0; r < v.rader.length; r++){ fyll(vs[r], v.rader[r][0]); fyll(hs[r], v.rader[r][1]); }
    var en = el.querySelector('.prob-svarrad-en .prob-svar');
    if(en || !v.delar) fyll(en || el.querySelector('.prob-svar'), v.svar);
    else [].forEach.call(el.querySelectorAll('.prob-svarlista .prob-svar'), function(sv, j){ fyll(sv, (v.delar[j] || [])[4]); });
  }
  // Rutan får fokus som när eleven klickar (2026-12-14): knappsatsen öppnas och stängs, som för eleven, så att en
  // ombrytning av boken när knappsatsen öppnas syns här (delen står då inte kvar på uppslaget). Som repprov-bok.js
  // fokusera: ett fönster utan fokus (headless) skickar inget focusin, då skickas det.
  function fokus(el){
    var fick = false, l = function(){ fick = true; };
    el.addEventListener('focusin', l); if(el.focus) el.focus({ preventScroll: true }); el.removeEventListener('focusin', l);
    if(!fick){ el.dispatchEvent(new FocusEvent('focus')); el.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); }
  }
  // Faktorträdet byggs med elevens knappar: dela av den minsta primfaktorn i taget.
  async function byggTrad(ft, tal){
    var knapp = function(k){ return ft.querySelector('.ft-meny ' + k); };
    ft.querySelector('.ft-rot').click(); await vanta(20);
    if(ft.querySelector('.ft-meny').hidden) return 'menyn öppnas inte på starttalet';
    async function nod(sti, n){
      var inp = ft.querySelector('input.ft-in[data-sti="' + sti + '"]');
      if(sti !== 'r'){ if(!inp) return 'rutan ' + sti + ' saknas'; fokus(inp); await vanta(20); }
      if(primtal(n)){ knapp('.ft-prim').click(); await vanta(20); return null; }
      var p = 2; while(n % p) p++;
      knapp('.ft-dela').click(); await vanta(20);
      var a = ft.querySelector('input.ft-in[data-sti="' + sti + '0"]'), b = ft.querySelector('input.ft-in[data-sti="' + sti + '1"]');
      if(!a || !b) return 'Dela upp ger inga två rutor under ' + sti;
      skriv(a, String(p)); skriv(b, String(n / p));
      return (await nod(sti + '0', p)) || (await nod(sti + '1', n / p));
    }
    return await nod('r', tal);
  }

  async function feltTrad(ft){
    ft.querySelector('.ft-rot').click(); await vanta(20);
    var b = ft.querySelector('.ft-meny .ft-prim'); if(!b || ft.querySelector('.ft-meny').hidden) return 'menyn öppnas inte på starttalet';
    b.click(); await vanta(20); return null;
  }

  // Direktläget (Terminsprovet, 2026-12-11): boken är startad när den öppnas, och startuppslaget har ingen knapp
  var bok = await tills(function(){ return window.RepprovBok && RepprovBok.prov && document.body.classList.contains('bok-oppen')
    && (document.querySelector('.scen > .uppslag .rp-knapp') || Repprov.las(RepprovBok.prov.id).pagaende); }, 20000);
  if(!bok){ ut.fel.push('boken öppnas inte, eller Starta testet syns inte'); return ut; }
  var def = RepprovBok.prov;
  ut.namnare = Repprov.maxPoang(def);
  ut.direkt = !!Repprov.las(def.id).pagaende;
  if(!ut.direkt) document.querySelector('.scen > .uppslag .rp-knapp').click();
  if(!(await tills(function(){ return Repprov.las(def.id).pagaende; }, 3000))){ ut.fel.push('Starta testet startar inget prov'); return ut; }

  var enheter = 0, dolda = 0, felfyllda = 0, fore = {}, raderPer = {};
  var poster = RepprovBok.poster(), delAv = {};
  def.uppgifter.forEach(function(u, i){ u.delar.forEach(function(d, k){ delAv[d.nyckel] = { u: u, d: d, i: i, k: k }; }); });
  // Gå till ett block och vänta tills det syns (bladvändningen)
  async function visaPost(p){
    RepprovBok.gaTillPost(p.id);
    var sel = '.scen > .uppslag .rp-del[data-nyckel="' + p.nycklar[0] + '"]';
    var e = await tills(function(){ var x = document.querySelector(sel); return x && synlig(x) ? x : null; }, 4000);
    await vanta(450);
    return e;
  }
  // OMBRYTNINGEN (2026-12-14): uppslaget får inte ritas om, och fönstret får inte ändra storlek, medan en uppgifts rutor
  // fylls i (knappsatsen öppnas och stängs, fokus ovan): annars bryter bokskalet om sidorna och uppgiften eleven skriver i
  // kan hamna på ett annat uppslag. Proben bläddrar inte tillbaka. (Vyporten är fast, VYPORT: Edges egen krympning.)
  var storlekar = 0; window.addEventListener('resize', function(){ storlekar++; });
  for(var pi = 0; pi < poster.length; pi++){
    var p = poster[pi];
    if(!(await visaPost(p))){ ut.fel.push('uppgift ' + p.nr + ' (' + p.id + ') syns aldrig i uppslaget'); continue; }
    var uppslag0 = document.querySelector('.scen > .uppslag'), storlekar0 = storlekar;
    for(var q = 0; q < p.nycklar.length; q++){
      var x = delAv[p.nycklar[q]], u = x.u, d = x.d, k = x.k;
      var delEl = document.querySelector('.scen > .uppslag .rp-del[data-nyckel="' + d.nyckel + '"]');
      var rad = raderPer[u.nr];
      if(!rad){ rad = raderPer[u.nr] = { nr: u.nr, delar: u.delar.length, synliga: 0, dolda: 0 }; ut.uppgifter.push(rad); }
      if(!delEl){ ut.fel.push('uppgift ' + u.nr + d.bokstav + ': delen syns inte'); continue; }
      var rutor = [].slice.call(delEl.querySelectorAll('input.rp-in, .ft, .rp-rader, .rp-markera, .rp-prob'));
      rutor.forEach(function(r){ var s = synlig(r) && !(r.disabled); if(s) rad.synliga++; else rad.dolda++; });
      var vantat = d.typ === 'faktortrad' ? 1 : Repprov.antalRutor(d);
      if(rutor.length !== vantat){ ut.fel.push('uppgift ' + u.nr + d.bokstav + ': ' + rutor.length + ' rutor, väntat ' + vantat); continue; }
      var foreDel = fore[u.nr] || ''; fore[u.nr] = foreDel + delEl.textContent;
      if(LAGE === 'kontroll' && (x.i > 0 || k > 0)) continue;   // bara en del besvaras
      var fel = LAGE === 'noll' || (LAGE === 'flerruts' && u.delar.length > 1 && k === 0);
      if(d.typ === 'faktortrad'){
        // fel: starttalet markeras som primtal (ett sammansatt tal är inget primtal)
        var t = fel ? await feltTrad(rutor[0]) : await byggTrad(rutor[0], d.tal);
        if(t) ut.fel.push('uppgift ' + u.nr + ': faktorträdet — ' + t);
      } else {
        var v = fel ? felSvar(d) : facit(d);
        if(v == null){ ut.fel.push('uppgift ' + u.nr + d.bokstav + ': inget facit'); continue; }
        if(d.rader) await fyllRader(rutor[0], v);
        else if(d.prob) await fyllProb(rutor[0], v);
        else if(d.markera) [].forEach.call(rutor[0].querySelectorAll('.valruta-btn'), function(b){ if(v.indexOf(b.getAttribute('data-val')) >= 0) b.click(); });
        else { var lista = Array.isArray(v) ? v : [v];
          rutor.forEach(function(r, j){ fokus(r); skriv(r, lista[j]); }); }
      }
      // Den besvarade delen jämförs med texten EFTER ifyllningen: problemlösningens "+ Ny rad" ger rader med egna fasta
      // texter (likhetstecken, etiketter), som kommer av elevens rader och inte av avslutet (2026-12-16).
      if(LAGE === 'kontroll') fore[u.nr] = foreDel + delEl.textContent;
      if(fel) felfyllda++;
    }
    await vanta(150);
    if(storlekar !== storlekar0 || document.querySelector('.scen > .uppslag') !== uppslag0)
      ut.fel.push('uppgift ' + p.nr + ' (' + p.id + '): boken bröts om medan rutorna fylldes' + (storlekar !== storlekar0 ? ' (fönstret ändrade storlek)' : ''));
  }
  ut.uppgifter.forEach(function(r){ enheter += r.synliga; dolda += r.dolda; });
  ut.enheter = enheter; ut.dolda = dolda; ut.felfyllda = felfyllda;

  // Direktläget (Terminsprovet, 2026-12-11): "Avsluta och rätta" sist i boken; annars rälens "Avsluta provet"
  var avs = document.querySelector('.rp-avsluta-rail');
  if(!avs || avs.hidden){ ut.fel.push('Avsluta provet syns inte medan provet pågår'); return ut; }
  if(ut.direkt){
    RepprovBok.gaTillPost('rp-res-v');
    var sist = await tills(function(){ var e = document.querySelector('.scen > .uppslag .rp-avsluta-sist'); return e && synlig(e) ? e : null; }, 4000);
    if(!sist){ ut.fel.push('Avsluta och rätta står inte sist i boken'); return ut; }
    sist.click();
  } else avs.click();
  await vanta(50);
  var dlg = document.querySelector('.rp-dialog-bakgrund');
  if(!dlg || dlg.hidden){ ut.fel.push('Avsluta provet öppnar ingen bekräftelse'); return ut; }
  dlg.querySelector('.rp-dialog-ja').click();
  var summa = await tills(function(){ var e = document.querySelector('.scen > .uppslag .rp-summa-tal'); return e && synlig(e) ? e : null; }, 4000);
  if(!summa){ ut.fel.push('resultatuppslaget visas inte efter avslut'); return ut; }
  ut.ratt = +summa.textContent;
  var senaste = Repprov.status(def.id).senaste;
  ut.lagrad = senaste ? senaste.poang : null;
  if(senaste){
    var res = Repprov.ratta(def, senaste.svar);
    ut.rattaUppgifter = def.uppgifter.filter(function(u){ return u.delar.length > 1 && res.uppgifter[u.nr].status === 'ratt'; }).map(function(u){ return u.nr; });
    ut.loggat = (senaste.loggat || []).length;
  }
  if(LAGE === 'kontroll'){
    // Efter avslut: varje uppgift igen. En tom ruta får ingen markering och inget facit.
    ut.rutor = 0; ut.tomma = 0; ut.markerade = 0; ut.facitPaTom = 0; ut.exempel = [];
    var MARK = /(^|\s)(correct|wrong|ok|fel|ratt|rp-ratt|rp-fel|ovn-ok|ovn-fel|ovn-mark)(\s|$)/;
    var efter = {};
    for(var j = 0; j < poster.length; j++){
      var pj = poster[j], uj = { nr: pj.nr };
      if(!(await visaPost(pj))){ ut.fel.push('uppgift ' + pj.nr + ' syns inte efter avslut'); continue; }
      var delar = pj.nycklar.map(function(n){ return document.querySelector('.scen > .uppslag .rp-del[data-nyckel="' + n + '"]'); }).filter(Boolean);
      // Den besvarade uppgiften (uppgift 1) får sin markering; bladets bockar (.ovn-mark, .prob-svar-status) räknas
      // därför inte som ny text där. De obesvarade jämförs med all text (2026-12-16). Radernas besked efter avslut
      // (.rp-rad-besked, "✓ Löst!", A9) är den besvarade delens markering på samma sätt (Ekvationer, 2026-12-17).
      efter[pj.nr] = (efter[pj.nr] || '') + delar.map(function(e){
        if(pj.nr !== def.uppgifter[0].nr) return e.textContent;
        var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll('.ovn-mark, .prob-svar-status, .eq-status, .rp-rad-besked'), function(m){ m.remove(); });
        return c.textContent; }).join('');
      [].concat.apply([], delar.map(function(e){ return [].slice.call(e.querySelectorAll('input.rp-in, .ft, .rp-rader, .rp-markera, .rp-prob')); })).forEach(function(r){
        ut.rutor++;
        var tom = r.tagName === 'INPUT' ? !r.value : r.classList.contains('rp-markera') ? !r.querySelector('.is-vald') : (r.classList.contains('rp-rader') || r.classList.contains('rp-prob')) ? ![].some.call(r.querySelectorAll('input'), function(i){ return i.value; }) : !r.querySelector('.ft-in');
        if(!tom) return;
        ut.tomma++;
        var m = [r].concat([].slice.call(r.querySelectorAll('*'))).some(function(x){ return MARK.test(String(x.className && x.className.baseVal != null ? x.className.baseVal : x.className)); })
          || MARK.test(String(r.parentNode.className || ''));
        if(m){ ut.markerade++; ut.exempel.push('uppgift ' + uj.nr + ': markerad'); }
      });
    }
    Object.keys(fore).forEach(function(nr){
      if(efter[nr] != null && efter[nr] !== fore[nr]){ ut.facitPaTom++; var a = fore[nr], b = efter[nr], s = 0; while(s < a.length && a[s] === b[s]) s++;
        ut.exempel.push('uppgift ' + nr + ': ny text efter avslut (före "' + a.slice(Math.max(0, s - 20), s + 40) + '", efter "' + b.slice(Math.max(0, s - 20), s + 40) + '")'); }
    });
  }
  ut.onerr = window.__onerr;
  return ut;
})()`;
}

/* Verktygets egen prob, körd på varje uppslag med en uppgift efter "Starta testet". probeUttryck är verktygets
   prob-text — ett uttryck "(function(){ … })()" — och läggs in ordagrant. */
function omslut(probeUttryck){
  return '(async function(){\n'
    + '  function vanta(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }\n'
    + '  async function tills(f, tak){ var t0 = Date.now(); while(Date.now() - t0 < (tak || 8000)){ var v = f(); if(v) return v; await vanta(50); } return null; }\n'
    + '  var en = function(){ return ' + probeUttryck + '; };\n'
    + '  var ok = await tills(function(){ return window.RepprovBok && RepprovBok.prov && document.body.classList.contains("bok-oppen") && (document.querySelector(".scen > .uppslag .rp-knapp") || Repprov.las(RepprovBok.prov.id).pagaende); }, 20000);\n'
    + '  if(!ok) return { onerr: ["repprov: boken öppnas inte, eller Starta testet syns inte"] };\n'
    + '  if(!Repprov.las(RepprovBok.prov.id).pagaende) document.querySelector(".scen > .uppslag .rp-knapp").click();\n'
    + '  await tills(function(){ return Repprov.las(RepprovBok.prov.id).pagaende; }, 3000);\n'
    + '  var hop = null, sett = {};\n'
    + '  var upg = RepprovBok.poster();\n'
    + '  for(var i = 0; i < upg.length; i++){\n'
    + '    var nyc = upg[i].nycklar[0];\n'
    + '    RepprovBok.gaTillPost(upg[i].id);\n'
    + '    await tills(function(){ return document.querySelector(".scen > .uppslag .rp-del[data-nyckel=\\"" + nyc + "\\"]"); }, 4000);\n'
    + '    await vanta(450);\n'
    + '    var syns = [].map.call(document.querySelectorAll(".scen > .uppslag [data-repprov-uppgift]"), function(e){ return e.getAttribute("data-repprov-uppgift"); }).join(",");\n'
    // uppslaget känns igen på delarna (faktorträden: samma uppgift på flera uppslag)
    + '    var delar = [].map.call(document.querySelectorAll(".scen > .uppslag .rp-del[data-nyckel]"), function(e){ return e.getAttribute("data-nyckel"); }).join(",");\n'
    + '    if(sett[delar]) continue; sett[delar] = 1;\n'
    + '    syns = syns.split(",").filter(function(x, i, a){ return a.indexOf(x) === i; }).join(",");\n'
    + '    var r = await en(), namn = "uppgift " + syns.replace(/,/g, "+");\n'
    + '    if(!hop){ hop = r; Object.keys(r).forEach(function(k){ if(Array.isArray(r[k])) r[k].forEach(function(x){ if(x && typeof x === "object" && "yta" in x) x.yta = namn; }); }); continue; }\n'
    + '    Object.keys(r).forEach(function(k){\n'
    + '      if(Array.isArray(r[k])){ r[k].forEach(function(x){ if(x && typeof x === "object" && "yta" in x) x.yta = namn; }); hop[k] = (hop[k] || []).concat(r[k]); }\n'
    + '      else if(typeof r[k] === "number") hop[k] = (hop[k] || 0) + r[k];\n'
    + '      else hop[k] = r[k];\n'
    + '    });\n'
    + '  }\n'
    + '  return hop || {};\n'
    + '})()';
}

module.exports = { ar, PRE, VYPORT, probe, omslut };
