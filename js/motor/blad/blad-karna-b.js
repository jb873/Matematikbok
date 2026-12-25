/* ============================================================
   BLAD-MOTORN · HELTALS-SLÄKTEN — DELAD KÄRNA (blad-karna-b.js)
   ------------------------------------------------------------
   Sjuans arbetsblad har TVÅ släkter med olika kärna. Slå inte ihop dem.

   · Bråk-släkten   → blad-karna.js  (bruten ur ak7/k1/d4). Bärs av
     ak7/k1/d4, ak7/k2/d2, d3, d5, d6 och åttans nio k1-sidor.
     Radtyper: brakSvar, brakTillDec, rakna, brakSaknad, brakTillBanda,
     brakForlang (+ enkel, lucka, problem).
   · Heltals-släkten → DENNA FIL (bruten ur blad-k1-d5.js, 2026-09-19).
     Bärs av ak7/k1/d1, d2, d3, d5, d6, d7, d8, d10 och ak7/k3/d1, d7.
     Radtyper: enkel, lucka, mellan, problem (+ per blad: problemTid,
     brak, brakLucka, text, tvatal, term, ordna, talfoljd, …).

   Varför två kärnor: släkterna delar ursprung (enkel/lucka har samma
   markup) men har drivit isär i problem-radens elevtext (placeholder)
   och i visaKonfetti; bråk-släkten har dessutom k2-d5/d6:s omskrivna
   femleds-kedja. En sammanslagning kräver ett elevtext-beslut och
   bryter åttans byte-identitet — därför hålls de isär (beslut J.B.).

   Kontrakt: funktionerna här är globala function-deklarationer och
   laddas som klassiskt <script> FÖRE blad-<del>.js. Ett blad som
   behöver en radtyp kärnan saknar lägger till den HÄR (additivt),
   inte som lokal kopia av bladHTML/bygg_blad.

   Drift som samlades upp vid utbrytningen (unionen gäller för alla):
   · jamforEnhet: förkortning och hela ordet för samma enhet (kg/kilogram, h/timmar, st/stycken; Joachim 2026-12-08)
     + muggar/askar/liter/mil (d10/k3-d7) — alla i EN tabell.
   · jamforMellan: normaliserar minus (U+2212 → -) — bara d10/k3-d7
     gjorde det förr; samma fel som jamforTal hade (order 2026-09-18).
   ============================================================ */

// ============================================================
// ÖVNINGSMOTOR  – samma motor för alla fyra övningsblad
// ============================================================
//
// Varje övning beskrivs som ett "blad" med en lista av "rader".
// En rad är antingen:
//   - {typ:'enkel',  vansterText:'10 · 5 =',  svar:50}
//   - {typ:'lucka',  delar:['__ · 4,5 = 10'], luckPos:0, svar:???}
//                    (text med en lucka markerad som '__')
//   - {typ:'mellan', vansterText:'60 · 0,3 =', mellan:'6·3', svar:18}
//                    (eleven skriver först mellanled, sedan svar)
//
// 'exempel' (valfritt) visas som förinifyllt exempel ovanför rad-listan.
//
// Rad-lista grupperas av {grupp:'Beräkna', rader:[...]}.

// EGNA MARKERINGAR (order 2026-09-21): i en rad med flera rutor rensar varje ruta bara de ✓/✗ + facit som står
// direkt efter DEN rutan. Förr rensades hela radens/förälderns markeringar per ruta → bara sista rutans bock blev
// kvar, och en rad med A, B fel och C rätt visade ✓ (grön rad med fel kvar).
function egnaMarken(inp){ var nxt = inp.nextElementSibling; while(nxt && nxt.classList && (nxt.classList.contains('ovn-mark') || nxt.classList.contains('ovn-fasit'))){ var t = nxt; nxt = nxt.nextElementSibling; t.remove(); } }
function jamforTal(a, b){
  // tillåt komma eller punkt, ignorera mellanslag
  if(a == null) return false;
  var n = AK8_UI.pNum(a);   // DELAD parser (ak8-blad-ui): mellanslag/NBSP, alla minusvarianter (U+2212, –, —), komma → punkt.
                            // Förr lokal: 10 av 15 kopior tog inte keypadens '−' → negativt svar = NaN = fel (order 2026-09-18 FAS 1).
  if(isNaN(n)) return false;
  return Math.abs(n - b) < 1e-9;
}
function jamforMellan(a, b){
  // mellanled får skrivas med eller utan likhetstecken, mellanslag, ·/x/*, − → -
  // (minus-normaliseringen fanns bara i d10/k3-d7 förr; kärnan gör den alltid — som jamforTal.)
  if(a == null) return false;
  function norm(x){
    return String(x).toLowerCase()
      .replace(/[x×*]/g, '·')
      .replace(/:/g, '/')                       // : = division (K-H2)
      .replace(/\u2212/g, '-')
      .replace(/[\s=]/g, '')
      .replace(/,/g, '.');
  }
  /* TERMER OCH FAKTORER BYTER PLATS (Joachim 2026-12-10, nattorder del 2 punkt 1): ett led utan minus och parenteser
     godtas i varje ordning där termerna (+) och faktorerna (·) kan byta plats; delat med står kvar sist
     ("20 · 50 / 10" = "50 · 20 / 10", "1800 + 3200 + 900" = "900 + 1800 + 3200"). Ett led med minus eller
     parentes jämförs som det står. */
  function kanon(x){
    if(/[-()]/.test(x)) return x;
    return x.split('+').map(function(term){
      var d = term.split('/'); if(d.length > 2) return term;
      var f = d[0].split('·').sort().join('·');
      return d.length === 2 ? f + '/' + d[1] : f;
    }).sort().join('+');
  }
  return norm(a) === norm(b) || kanon(norm(a)) === kanon(norm(b));
}
// (hjälpare ur k1-d1, flyttade till kärnan 2026-09-19)
function jamforUttryck(a, godkanda){
  if(a == null) return false;
  function normTerm(t){
    var neg = false;
    if(t[0] === '+'){ t = t.slice(1); }
    else if(t[0] === '-'){ neg = true; t = t.slice(1); }
    /* FAKTORER, INTE TECKEN (2026-11-22): förr sorterades termens TECKEN, så "92" = "29" och "4/y" = "y/4" —
       "x + 92" godkändes för "x + 29". Nu: talen hålls hela, bokstäverna får byta plats (3x = x·3), och en term
       med division behåller sin ordning (division byter inte plats). Övriga tecken (parenteser, ^) som förr. */
    if(t.indexOf('/') >= 0) return (neg ? '-' : '') + t;
    var tal = (t.match(/\d+(?:\.\d+)?/g) || []).sort();
    var bok = (t.match(/[a-zåäö]/g) || []).sort();
    var rest = t.replace(/\d+(?:\.\d+)?/g, '').replace(/[a-zåäö·]/g, '').split('').sort().join('');
    return (neg ? '-' : '') + tal.join('·') + '|' + bok.join('') + (rest ? '|' + rest : '');
  }
  function norm(x){
    var s = String(x).toLowerCase()
      .replace(/[·×*]/g, '·')                   // gångertecknet står kvar som avgränsare mellan faktorerna
      .replace(/:/g, '/')                       // : = division (K-H2)
      .replace(/\s/g, '')
      .replace(/\u2212/g, '-')
      .replace(/,/g, '.');
    var termer = s.replace(/-/g, '+-').split('+').filter(function(t){ return t !== ''; });
    return termer.map(normTerm).sort().join('+');
  }
  var na = norm(a);
  return godkanda.some(function(g){ return norm(g) === na; });
}
// Jämför fritext mot en lista godkända svar (gemener, utan mellanslag).
function jamforText(a, godkanda){
  if(a == null) return false;
  function norm(x){
    return String(x).toLowerCase().replace(/\s/g,'').replace(/[.,!?]/g,'');
  }
  var na = norm(a);
  if(na === '') return false;
  return godkanda.some(function(g){ return norm(g) === na; });
}
// Symbolisk förenkling av linjärt uttryck med EN variabel → kanonisk form.
function forenklaKanon(uttryck){
  if(uttryck == null) return null;
  var s = String(uttryck).toLowerCase()
    .replace(/\u2212/g, '-').replace(/[×]/g, '*').replace(/·/g, '*').replace(/:/g, '/')   // : = division (K-H2)
    .replace(/\s/g, '').replace(/,/g, '.');
  if(s === '') return null;
  var vm = s.match(/[a-z]/);
  var v = vm ? vm[0] : null;
  if(v && new RegExp('[a-z]').test(s.replace(new RegExp(v,'g'),''))) return null;
  s = s.replace(/(\d|\))(\()/g, '$1*$2')
       .replace(/(\))(\d|[a-z]|\()/g, '$1*$2')
       .replace(/(\d)([a-z])/g, '$1*$2')
       .replace(/([a-z])(\d)/g, '$1*$2');
  function evalAt(xval){
    var e = v ? s.replace(new RegExp(v,'g'), '('+xval+')') : s;
    if(!/^[-+*/().\d]+$/.test(e)) return null;
    try{ var r = Function('"use strict";return ('+e+')')(); return (typeof r==='number'&&isFinite(r))?r:null; }
    catch(err){ return null; }
  }
  if(!v){ var c0 = evalAt(0); return c0===null?null:'C'+(Math.round(c0*1e6)/1e6); }
  var f0 = evalAt(0), f1 = evalAt(1);
  if(f0===null||f1===null) return null;
  return (Math.round((f1-f0)*1e6)/1e6) + v + '+' + (Math.round(f0*1e6)/1e6);
}
function jamforForenkla(a, facit){
  var na = forenklaKanon(a);
  if(na === null) return false;
  return na === forenklaKanon(facit);
}
// Symbolisk förenkling med FLERA variabler (x,y,a,b). Expanderar parenteser,
// multiplikation och division, samlar koefficienter per variabel + konstant.
// Returnerar kanonisk sträng, eller null om uttrycket inte kan tolkas.
function forenklaFler(uttryck){
  if(uttryck == null) return null;
  var s = String(uttryck).toLowerCase()
    .replace(/\u2212/g,'-').replace(/[×]/g,'*').replace(/·/g,'*').replace(/:/g,'/')   // : = division (K-H2)
    .replace(/\s/g,'').replace(/,/g,'.');
  if(s === '') return null;
  // vilka variabler förekommer?
  var vars = [];
  (s.match(/[a-z]/g)||[]).forEach(function(c){ if(vars.indexOf(c)<0) vars.push(c); });
  // implicit multiplikation
  s = s.replace(/(\d|\))(\()/g,'$1*$2')
       .replace(/(\))(\d|[a-z]|\()/g,'$1*$2')
       .replace(/(\d)([a-z])/g,'$1*$2')
       .replace(/([a-z])(\d)/g,'$1*$2')
       .replace(/([a-z])([a-z])/g,'$1*$2');
  function evalAt(vals){
    var e = s;
    for(var k in vals){ e = e.replace(new RegExp(k,'g'), '('+vals[k]+')'); }
    if(!/^[-+*/().\d]+$/.test(e)) return null;
    try{ var r = Function('"use strict";return ('+e+')')(); return (typeof r==='number'&&isFinite(r))?r:null; }
    catch(err){ return null; }
  }
  // konstant = värde då alla variabler = 0
  var noll = {}; vars.forEach(function(v){ noll[v]=0; });
  var c = evalAt(noll);
  if(c === null) return null;
  // koefficient för varje variabel: värde då just den = 1 (övriga 0), minus konstant
  var koef = {};
  for(var i=0;i<vars.length;i++){
    var vv = {}; vars.forEach(function(v){ vv[v]=0; }); vv[vars[i]] = 1;
    var f1 = evalAt(vv);
    if(f1 === null) return null;
    koef[vars[i]] = Math.round((f1 - c)*1e6)/1e6;
  }
  // kanonisk: variabler i bokstavsordning + konstant
  var delar = vars.slice().sort().map(function(v){ return koef[v]+v; });
  delar.push('C'+(Math.round(c*1e6)/1e6));
  return delar.join('|');
}
function jamforFler(a, facit){
  var na = forenklaFler(a);
  if(na === null) return false;
  return na === forenklaFler(facit);
}
// Jämför ett led på FORM (rätt tal och tecken; godtar mellanslag, ·/x/*,
// omkastad faktorordning 3·5=5·3 och omkastad termordning 15+2=2+15).
function jamforForm(a, godkanda){
  if(a == null) return false;
  function normTerm(t){
    var neg=false;
    if(t[0]==='+'){t=t.slice(1);} else if(t[0]==='-'){neg=true;t=t.slice(1);}
    var faktorer=t.split('·').filter(function(f){return f!=='';}).sort();
    return (neg?'-':'') + faktorer.join('·');
  }
  function norm(x){
    var s=String(x).toLowerCase().replace(/[×*x]/g,'·').replace(/:/g,'/').replace(/\s/g,'').replace(/\u2212/g,'-').replace(/,/g,'.');
    if(s==='') return '';
    var termer=s.replace(/-/g,'+-').split('+').filter(function(t){return t!=='';});
    return termer.map(normTerm).sort().join('+');
  }
  /* PARENTESER OCH BRÅK (2026-11-22, Prioriteringsregeln): "faktorer och termer får byta ordning" gäller på
     VARJE nivå — inuti en parentes också ("5·(4+3)" = "5·(3+4)", "(6+9)/5" = "(9+6)/5"). Ett bråk håller sina
     platser (täljare/nämnare byter inte), "4·15/6" = "(4·15)/6" (en parentes kring en ren produkt grupperar
     inget), "18:6" = "18/6" (K-H2). Den gamla jämförelsen står kvar: svaret godkänns om NÅGON av dem säger lika,
     så ingenting som godkändes förut underkänns. Går uttrycket inte att läsa (obalanserad parentes) gäller den gamla. */
  function forbered(x){
    return String(x).toLowerCase().replace(/[×*x]/g,'·').replace(/:/g,'/').replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.')
      .replace(/([0-9a-z)])\(/g,'$1·(').replace(/\)([0-9a-z(])/g,')·$1');          // 5(3+4) = 5·(3+4)
  }
  function summaLista(s){                       // → [[tecken, {num, den}], …] eller null
    var termer = [], buf = '', tecken = '+', djup = 0;
    for(var i = 0; i < s.length; i++){
      var c = s[i];
      if(c === '(') djup++;
      else if(c === ')'){ djup--; if(djup < 0) return null; }
      if(djup === 0 && (c === '+' || c === '-')){
        if(buf === ''){ if(c === '-') tecken = (tecken === '-' ? '+' : '-'); continue; }   // förtecken
        if(/[·\/]/.test(s[i - 1])){ buf += c; continue; }                                  // "3·-2": talets tecken
        termer.push([tecken, buf]); buf = ''; tecken = c; continue;
      }
      buf += c;
    }
    if(djup !== 0 || buf === '') return null;
    termer.push([tecken, buf]);
    var ut = [];
    for(var k = 0; k < termer.length; k++){ var t = termObj(termer[k][1]); if(!t) return null; ut.push([termer[k][0], t]); }
    return ut;
  }
  function termObj(t){                          // produkt/kvot på toppnivå → { num:[…], den:[…] }
    var num = [], den = [], buf = '', op = '·', djup = 0;
    function lagg(){
      if(buf === '') return false;
      var f = faktor(buf); if(!f) return false;
      var mal = op === '/' ? den : num, mot = op === '/' ? num : den;
      if(f.num){ f.num.forEach(function(x){ mal.push(x); }); f.den.forEach(function(x){ mot.push(x); }); } else mal.push(f.s);
      buf = ''; return true;
    }
    for(var i = 0; i < t.length; i++){
      var c = t[i];
      if(c === '(') djup++; else if(c === ')') djup--;
      if(djup === 0 && (c === '·' || c === '/')){ if(!lagg()) return null; op = c; continue; }
      buf += c;
    }
    if(!lagg()) return null;
    return { num: num, den: den };
  }
  function faktor(f){
    var neg = '';
    if(f[0] === '-'){ neg = '-'; f = f.slice(1); }
    if(f[0] === '(' && f[f.length - 1] === ')'){
      var d = 0, hel = true;
      for(var i = 0; i < f.length - 1; i++){ if(f[i] === '(') d++; else if(f[i] === ')') d--; if(d === 0){ hel = false; break; } }
      if(hel){
        var lista = summaLista(f.slice(1, -1)); if(!lista) return null;
        // En parentes kring EN term utan tecken grupperar inget: (4·15) är 4·15.
        if(lista.length === 1 && lista[0][0] === '+' && !neg) return { num: lista[0][1].num, den: lista[0][1].den };
        return { s: neg + '(' + summaText(lista) + ')' };
      }
    }
    if(/[()]/.test(f)) return null;
    return { s: neg + f };
  }
  function termText(o){ return o.num.slice().sort().join('·') + (o.den.length ? '/' + o.den.slice().sort().join('·') : ''); }
  function summaText(lista){ return lista.map(function(p){ return (p[0] === '-' ? '-' : '') + termText(p[1]); }).sort().join('+'); }
  function struktur(x){ var s = forbered(x); if(s === '') return null; var l = summaLista(s); return l ? summaText(l) : null; }

  var na=norm(a);
  if(na==='') return false;
  var sa = struktur(a);
  return godkanda.some(function(g){ if(norm(g)===na) return true; var sg = struktur(g); return sa !== null && sg !== null && sa === sg; });
}
// (hjälpare ur k1-d3, flyttade till kärnan 2026-09-19)
// MINUSTECKEN I MATEMATISK TEXT: − (U+2212), inte bindestreck (-) och inte tankstreck (–).
// Eleven skriver − i rutan (autoSpace byter tecknet), så uppgiftstexten måste visa samma tecken
// — annars står två olika minus på samma rad. Omvandlingen görs HÄR, i renderingen, så att
// DATAN kan fortsätta vara ASCII för rättarna: en omskriven datasträng hade tvingat varje
// rättare att känna tecknet.
//
// Regeln byter minus mellan två led (med mellanrum) och framför ett tal eller en parentes —
// aldrig inuti ett ord: "x-axeln" och "tre-vägs" behåller sitt bindestreck, för där står
// tecknet utan mellanrum.
function minusUt(s){
  if(s == null) return s;
  return String(s)
    .replace(/(^|[\s(=])[-\u2013](?=\d|\()/g, "$1\u2212")      // unärt: −5, −(x + 1)
    .replace(/(\S)\s[-\u2013]\s(?=\S)/g, "$1 \u2212 ");        // mellan två led: 4x − 9
}
// BRÅK STAPLAS. Ett snedstreck mellan två TERMER blir ett stående bråk; datan är kvar som ASCII
// för rättarna. En term är siffror och/eller EN variabel ("4b", "18x", "3", "y") — därför rörs
// inte "kr/kg" på prislapparna, där båda sidor är två bokstäver.
function brakUt(s){
  if(s == null) return s;
  /* ORDGRÄNSER: utan dem fångas "r/k" ur "kr/kg" och enheten blir ett bråk. Snedstrecket räknas
     bara när hela termen står på var sida — "4b/5" ja, "kr/kg" nej. */
  /* ETT HELT TAL PÅ VAR SIDA (K-H, 2026-12-10): talet får ha tusentalsgrupper och decimaler, som i den delade punkten
     (AK8_UI.mattextUt, DEL). Förr var termen bara siffror utan mellanrum och komma, och talet klipptes: "1,8 / 0,06"
     blev "1," följt av bråket 8/0 och ",06", och "36 000 / 90" blev "36 " följt av 000/90 (k1 d7:s flerval). */
  /* RUTAN SOM TÄLJARE (TILLÄGG, Joachim 2026-12-25, svar efter d9ff360): "☐/9" i en uppgiftstext (k2 d4 Mot 1/2 och 1
     Blad 3) är ett bråk och står staplat, med rutan i täljaren. */
  return String(s).replace(/(^|[^\w])(\d+(?:[  ]\d{3})*(?:,\d+)?[a-zA-Z]?|\u2610|[a-zA-Z]?)\s*\/\s*(\d+(?:[  ]\d{3})*(?:,\d+)?[a-zA-Z]?|[a-zA-Z]?)(?![\w])/g, function(m, f, t, n){
    if(!t || !n) return m;                       // inte ett bråk: lämna som det är
    return f + '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t
      + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n
      + '</span></span>';
  });
}
/* TALFÖLJDENS MELLANRUM (TILLÄGG, Joachim 2026-11-29, KONVENTIONER §3 "Talföljder"): talen i en talföljd står utan
   kommatecken och semikolon, med ett fast, längre mellanrum mellan sig, som en tabb. I datan skrivs mellanrummet som
   ett tabbtecken ("6\t11\t16\t21"); det ritas som ett tomt element med fast bredd (.ovn-foljd-mellan,
   karna-b-talfoljd.css). Samma element står mellan talen och rutorna i talföljdsraden (rad.tabb). Text utan tabb
   ritas som förut. */
var FOLJD_MELLAN = '<span class="ovn-foljd-mellan"></span>';
function foljdUt(s){ return s == null ? s : String(s).replace(/\t/g, FOLJD_MELLAN); }
// Ett tal i talföljden: decimalkomma, minus som −, tusentalen åtskilda ("64 000", "3 000 000").
function foljdTal(t){
  var s = String(t), neg = /^[-−]/.test(s), p = s.replace(/^[-−]/, '').split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + p.join(',');
}
// Elevsynlig matematik: minustecken, staplade bråk och talföljdens mellanrum. En plats, tre regler.
function matteUt(s){ return foljdUt(brakUt(minusUt(s))); }
window.BLAD_MINUS_UT = minusUt;   // figurmodulen och minus-grinden använder samma funktion
window.BLAD_BRAK_UT = brakUt;

/* FORMRUTAN (Joachim 2026-11-26, procent åk7 moment 1: "flerled får en form per led … varje led rättas på värde
   och form"). En ruta i en kedja eller en tabell, { form, svar }:
     brak         bråk med samma värde (likvärdiga bråk godtas) — staplad ruta, svar '3/4'
     enklaste     bråket i enklaste form — staplad ruta, bara paret svar ('3/4') godtas
     hundradelar  bråket med nämnaren 100 — staplad ruta, bara paret svar ('75/100') godtas
     decimal      ett decimaltal (inte bråk, inte procent) med svarets värde — svar 0.75
     procent      talet före tecknet % (tecknet står efter rutan) — svar 75
     exakt        (Joachim 2026-11-26, procent moment 2) bråket exakt som det står — delen genom det hela, rättas på
                  form: 48/600 godkänns, 8/100 inte — staplad ruta, bara paret svar godtas
   De staplade rutorna är bråksvarets (brakSvarB): täljare över nämnare, en evidens per bråk (nämnarrutan).
   VALFRITT LED (f.valfri, Joachim 2026-11-26): rutan får lämnas tom — den befintliga regeln "frivilligt mellanled"
   (data-krav="frivilligt"): tom är den varken fel eller räknad i nämnaren; ifylld rättas den som vanligt.
   AVRUNDAT SVAR (f.decimaler, BESLUT Joachim 2026-11-27, k1 d8 blad 1.2 "Avrunda miniräknarens svar", 2026-12-04):
   rutan (decimal eller procent) godkänner bara det korrekt avrundade värdet med exakt f.decimaler decimaler, avslutande
   nolla inräknad (0,300 och 30,0 %). Fel antal decimaler: beskedet "Avrunda som uppgiften säger". En enhet fel i sista
   siffran: "Nästan – avrunda först i sista steget". Facit visas med alla decimalerna. Se avrundatBesked.
   ENHETEN EFTER RUTAN (f.enhet, samma blad: "≈ ▢ kr"): enheten står efter rutan i samma omslutning, som procenttecknet.
   TVÅ FORMER AV BEFINTLIGA DELAR (Joachim 2026-12-08, k1 d4 i bladkärnan b):
     blandad      blandad form — heltalsruta före det staplade bråket, svar '1 3/4' ("7/4 = 1,75 = 1 3/4"). Heltalet
                  rättas på värde som en ruta (data-svar); bråkdelen som 'enklaste' (bara paret godtas). En evidens per
                  bråk (nämnarrutan); heltalsrutan loggar inte (data-blandadhel).
     taljare      bråk med given nämnare — bara täljaren söks, nämnaren står: { form: 'taljare', namnare: 100, svar: 15 }
                  ("9/60 = ▢/100 = ▢", "0,4 = ▢/5"). Täljaren rättas som det staplade bråksvaret mot paret svar/namnare;
                  den bär bråkets evidens (data-brakensam), eftersom det inte finns någon nämnarruta. */
function formRuta(f){
  var fri = f.valfri ? ' data-krav="frivilligt"' : '';
  if(f.form === 'blandad'){
    var bm = /^(\d+)\s+(\d+)\/(\d+)$/.exec(String(f.svar).trim());
    if(!bm) throw new Error('formRuta blandad: svaret ska vara "heltal täljare/nämnare", inte ' + f.svar);
    return '<span class="ovn-blandad" style="display:inline-flex;align-items:center;gap:4px;">'
      + '<input class="ovn-in brak-cell brak-hel" data-blandadhel="1" data-svar="' + bm[1] + '"' + fri + ' inputmode="numeric" autocomplete="off" aria-label="heltal">'
      + formRuta({ form: 'enklaste', svar: bm[2] + '/' + bm[3], valfri: f.valfri })
      + (f.enhet ? '<span class="ovn-text"> ' + f.enhet + '</span>' : '')   // ENHETEN (Joachim 2026-12-23): i samma omslutning
      + '</span>';
  }
  if(f.form === 'taljare'){
    var tpar = f.svar + '/' + f.namnare;
    return (f.enhet ? '<span class="ovn-enhetsruta" style="display:inline-flex;align-items:center;gap:4px;">' : '') + '<span class="ovn-brak brak-svar-frak">'
      + '<input class="ovn-in brak-cell" data-brakpar="' + encodeURIComponent(tpar) + '" data-brakensam="1"' + fri + ' data-brakdel="t" data-visa="' + tpar + '" inputmode="numeric" autocomplete="off" aria-label="täljare">'
      + '<span class="ovn-brak-strecket"></span>'
      + '<span class="ovn-brak-namnare">' + f.namnare + '</span>'
      + '</span>'
      // ENHETEN EFTER TÄLJARRUTAN (Joachim 2026-12-23, Bråk d3: "▢/6 dl"): i samma omslutning; utan f.enhet som förut.
      + (f.enhet ? '<span class="ovn-text"> ' + f.enhet + '</span></span>' : '');
  }
  if(f.form === 'brak' || f.form === 'enklaste' || f.form === 'hundradelar' || f.form === 'exakt'){
    /* FLERA PAR (f.svar 'a/b|c/d', procent Procentenheter 2026-12-18: "0,3/1,5" med decimalkomma eller punkt): rutorna
       godtar vart och ett av paren, facit visar det första. Ett par som förut. */
    var p = String(f.svar).split('/'), fvisa = String(f.svar).split('|')[0];
    var attr = f.form === 'brak' ? ' data-brakvarde="' + (parseFloat(p[0]) / parseFloat(p[1])) + '"'
                                 : ' data-brakpar="' + encodeURIComponent(f.svar) + '"';
    return '<span class="ovn-brak brak-svar-frak">'
      + '<input class="ovn-in brak-cell"' + attr + fri + ' data-brakdel="t" data-visa="' + fvisa + '" inputmode="numeric" autocomplete="off" aria-label="täljare">'
      + '<span class="ovn-brak-strecket"></span>'
      + '<input class="ovn-in brak-cell"' + attr + fri + ' data-brakdel="n" data-visa="' + fvisa + '" inputmode="numeric" autocomplete="off" aria-label="nämnare">'
      + '</span>';
  }
  var dec = f.decimaler != null ? ' data-decimaler="' + f.decimaler + '"' : '';
  var visa = f.decimaler != null ? Number(f.svar).toFixed(f.decimaler) : String(f.svar);
  var ruta = '<input class="ovn-in" data-pform="' + f.form + '" data-svar="' + f.svar + '" data-visa="' + visa.replace('.', ',')
    + '"' + dec + fri + ' inputmode="decimal" autocomplete="off">';
  if(f.form === 'procent') return '<span class="ovn-procentruta">' + ruta + '<span class="ovn-text"> %</span></span>';
  return f.enhet ? '<span class="ovn-enhetsruta">' + ruta + '<span class="ovn-text"> ' + f.enhet + '</span></span>' : ruta;
}
/* AVRUNDAT SVAR (f.decimaler): { ok, besked }. Talet läses som formrutan; antalet decimaler räknas i det eleven skrev. */
var AVRUNDA_BESKED = {
  decimaler: { hint: 'Avrunda som uppgiften säger' }.hint,
  nastan:    { hint: 'Nästan – avrunda först i sista steget' }.hint
};
function avrundatBesked(inp){
  var s = String(inp.value).replace(/(\d)\s+(?=\d)/g, '$1').replace(/−/g, '-').trim();
  if(inp.dataset.pform === 'procent') s = s.replace(/\s*%$/, '');
  if(!/^-?\d+(?:[.,]\d+)?$/.test(s)) return { ok: false, besked: null };
  var d = parseInt(inp.dataset.decimaler, 10), m = s.match(/[.,](\d+)$/), antal = m ? m[1].length : 0;
  var v = parseFloat(s.replace(',', '.')), facit = parseFloat(inp.dataset.svar), steg = Math.pow(10, -d);
  if(antal !== d) return { ok: false, besked: AVRUNDA_BESKED.decimaler };
  if(Math.abs(v - facit) < steg / 1000) return { ok: true, besked: null };
  /* "Nästan" BARA NÄR DET FINNS DECIMALER ATT AVRUNDA (Joachim 2026-12-10, nattorder del 2 punkt 3): talet som avrundas
     har decimaler (uppgiftens text har ett decimaltal, 37,46 ≈ 38). Ett helt tal till tiotal (4 872 ≈ 4 870) får inte
     beskedet: där är 4 871 inget avrundningssteg för mycket. */
  var radText = (inp.closest('.ovn-rad') || {}).textContent || '';
  if(d === 0 && !/\d,\d/.test(radText)) return { ok: false, besked: null };
  if(Math.abs(Math.abs(v - facit) - steg) < steg / 1000) return { ok: false, besked: AVRUNDA_BESKED.nastan };
  return { ok: false, besked: null };
}
// Formrutans rättning: värdet OCH formen. Decimal: ett tal med decimalkomma (eller punkt). Procent: talet, % får stå.
function formRutaOk(inp){
  var s = String(inp.value).replace(/(\d)\s+(?=\d)/g, '$1').replace(/−/g, '-').trim();
  if(inp.dataset.pform === 'procent') s = s.replace(/\s*%$/, '');
  if(!/^-?\d+(?:[.,]\d+)?$/.test(s)) return false;
  return Math.abs(parseFloat(s.replace(',', '.')) - parseFloat(inp.dataset.svar)) < 1e-9;
}
// Bråk med värde (likvärdiga godtas): båda rutorna ifyllda → kvoten; en ruta → att den kan höra till ett sådant bråk.
function brakVardeOk(inp){
  var v = parseFloat(inp.dataset.brakvarde), fr = inp.closest('.ovn-brak');
  function tal(d){ var e = fr.querySelector('[data-brakdel="' + d + '"]'), x = String(e ? e.value : '').trim(); return /^\d+$/.test(x) ? parseInt(x, 10) : null; }
  var t = tal('t'), n = tal('n'), mitt = inp.dataset.brakdel === 't' ? t : n;
  if(mitt === null || mitt === 0) return false;
  if(t !== null && n !== null) return Math.abs(t / n - v) < 1e-9;
  var k = inp.dataset.brakdel === 't' ? mitt / v : mitt * v;
  return Math.abs(k - Math.round(k)) < 1e-9 && Math.round(k) > 0;
}

/* STEGRADEN (TILLÄGG, Joachim 2026-11-27, procent åk7 moment 3 Delen — en utökning av flerled, beslut 2026-11-26).
   Tre rader under varandra; eleven väljer steget själv:
       100 % = ▢ kr
       ▢ % = ▢/▢ = ▢ kr        (det hela delat med delningstalet, staplat)
       ▢ % = ▢ · ▢ = ▢ kr
   Rättningen gäller värdet och att leden hänger ihop: STEGENS LISTA (Joachim 2026-11-27) — steget går jämnt upp i 100
   och i det givna procenttalet: 1, 2, 4, 5, 10, 20, 25 eller 50 %, och faktorn är alltid ett heltal (20 % för 75 %
   underkänns); steget · delningstalet = 100, faktorn · steget = det sökta procenttalet, och varje led har rätt
   värde. En ruta som beror på steget rättas mot elevens eget steg, och facit visar då den vägen.
   ETT LED SOM BARA UPPREPAR TALET FÅR LÄMNAS TOMT (Joachim 2026-11-27): är steget redan det sökta procenttalet
   (25 % = 400/4 = 100) får tredje raden stå tom; raden rättas då utan den, som formkedjans valfria led, och svaret i
   andra raden bär evidensen. Ifylld rättas tredje raden som vanligt.
   SPEGELVÄND (rad.spegel, Joachim 2026-11-27, moment 4 Det hela — samma radtyp, ingen ny):
       ▢ % = ▢          ▢ % = ▢/▢ = ▢          100 % = ▢ · ▢ = ▢          (Resten = ▢ − ▢ = ▢ med rad.rest)
     det givna procenttalet / delningstalet = steget, steget · faktorn = 100, och varje led har rätt värde. MITTRADEN
     får stå tom när det givna procenttalet redan är ett steg (20 % = 5 → 100 % = 5 · 5); tredje raden rättas då mot
     det steget. Tom mittrad när procenttalet inte är ett steg: rutorna räknas som obesvarade, och tredje radens led
     saknar steg och underkänns. Den fjärde raden (rad.rest) rättas på värde: ▢ − ▢ är värt resten, och svaret är resten.
     Data: { typ: 'stegrad', spegel: true, fraga?, procent, del, steg (facitvägen), enhet, enhetSvar?, rest?, enhetRest? }.
   BRÅKRADEN (rad.typ 'brakrad'): "25 % = ▢ , (▢ · 800)/▢ = ▢ · ▢ = ▢ kr" — bråket i enklaste form (formrutan
   'enklaste'), övriga led på värde. Data: { typ, fraga?, hela, procent, steg (facitvägen) | brak, enhet, enhetSvar? }.
   TVÅSTEG (rad.helheter + rad.kombo, Joachim 2026-11-28, procent moment 3 Blad 6 — samma radtyp, ingen ny): en stegrad
   per helhet, var och en med sin etikett ovanför när de är två ("7A:", "7B:"), och sist KOMBINATIONSRADEN
       ▢ + ▢ = ▢ elever          (eller ▢ − ▢ = ▢ enligt facit)
     rättad på värde, som Resten-raden: ▢ + ▢ (▢ − ▢) är värt svaret, och svaret är rätt; står bara den ena rutan
     ifylld prövas den mot sitt facit (vid + mot vilken som helst av de två termerna). Helheternas stegrader rättas som
     vanligt. Evidensen (loggningen) är kombinationsradens svar — uppgiftens svar, som restens.
     Data: { typ: 'stegrad', helheter: [{ etikett?, hela, procent, steg, enhet, enhetSvar? }], kombo: { tecken: '+'|'−', a, b, enhet } }.
   MITTRADENS ENHET (rad.enhetMitt, Joachim 2026-11-30, Delens metodträning D5 nr 3 b och c): enheten efter mittradens
   ruta när facits värde där kräver en annan form ("4 % = 25/25 = 1 elev"). Utan fältet radens enhet, som förut. */
var STEG_ORD = { resten: { text: 'Resten' }.text };   // fjärde radens ord (elevtext)
var STEG_TILLATNA = [1, 2, 4, 5, 10, 20, 25, 50];   // går jämnt upp i 100 (stegens lista, Joachim 2026-11-27)
function stegRund(v){ return Math.round(v * 1e6) / 1e6; }
function stegVisa(v){ return String(stegRund(v)).replace('.', ','); }
function stegTal(x){
  var s = String(x == null ? '' : x).replace(/(\d)\s+(?=\d)/g, '$1').replace(/[−–]/g, '-').trim().replace(/\s*%$/, '');
  return /^-?\d+(?:[.,]\d+)?$/.test(s) ? parseFloat(s.replace(',', '.')) : NaN;
}
function stegNara(a, b){ return !isNaN(a) && Math.abs(a - b) < 1e-9; }
function stegRuta(roll, visa, klass){
  return '<input class="ovn-in' + (klass ? ' ' + klass : '') + '" data-steg="' + roll + '" data-visa="' + stegVisa(visa)
    + '" inputmode="decimal" autocomplete="off">';
}
function stegradHtml(rad){
  var H = rad.hela, P = rad.procent, lik = '<span class="ovn-text" style="margin:0 3px;">=</span>';
  function txt(t){ return '<span class="ovn-text ovn-num">' + t + '</span>'; }
  function enh(ruta, e){ return e ? '<span class="ovn-enhetsruta">' + ruta + '<span class="ovn-text"> ' + e + '</span></span>' : ruta; }
  function pro(ruta){ return '<span class="ovn-procentruta">' + ruta + '<span class="ovn-text"> %</span></span>'; }
  function brak(t, n){ return '<span class="ovn-brak brak-svar-frak"><span class="ovn-brak-taljare" style="display:inline-flex;align-items:center;gap:4px;padding:0 4px 3px;">'
    + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare" style="padding:3px 4px 0;">' + n + '</span></span>'; }
  function led(c){ return '<div class="ovn-stegled" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">' + c + '</div>'; }
  var A = stegRund(H * P / 100), e1 = rad.enhet || '', e2 = rad.enhetSvar || e1, ut;
  if(rad.mr && rad.spegel){
    /* DET HELAS RAD MED MINIRÄKNARE (rad.spegel + rad.mr, Joachim 2026-12-05, sjuans avsnitt Det hela, F-momentet "Andel,
       del och hela med miniräknare" — samma radtyp, ingen ny): den spegelvända stegradens första rad och raden med ▢/▢
       (staplad), med 100 % och ≈; mittraden och raden "100 % = ▢ · ▢" faller bort.
           ▢ % = ▢ kr
           100 % = ▢/▢ ≈ ▢ kr          (23 % = 186 kr, 100 % = 186/0,23 ≈ 809 kr)
           Resten = ▢ − ▢ = ▢ kr      (d.rest: krävs; d.restTom: står tom — som i sjuans Det hela)
       Täljaren är delen (stegOk: 'h2'), nämnaren en formruta för decimalform (0,23 godkänns; 23 och 23/100 underkänns),
       svaret en formruta med decimaler och enhet (avrundningsregeln). Utan d.decimaler är raden exakt: "=" och det hela
       utan avrundning (Blad 3: "Räkna exakt", talen går jämnt ut). Stegens lista gäller inte (stegMittTom: falskt).
       Flera delar ("Butik A:", "Butik B:") står under varandra, med etiketten ovanför, i samma rad (ett försök, loggRad).
       Data: { typ: 'stegrad', spegel: true, mr: [{ etikett?, procent, del, decimaler?, enhet?, enhetSvar?, rest?, restTom?,
       enhetRest? }], fraga?, loggRad? }. */
    var ungH = '<span class="ovn-text" style="margin:0 3px;">≈</span>';
    function tomR(roll){ return '<input class="ovn-in" data-steg="' + roll + '" data-visa="" data-krav="frivilligt" inputmode="decimal" autocomplete="off">'; }
    ut = '<div class="ovn-tvasteg ovn-mr" style="flex-basis:100%;display:flex;flex-direction:column;gap:16px;">';
    rad.mr.forEach(function(d){
      var Pd = d.procent, Dd = d.del, Hd = stegRund(100 * Dd / Pd), Rd = stegRund(Hd - Dd), f1 = d.enhet || '', f2 = d.enhetSvar || f1, avrH = d.decimaler != null;
      ut += '<div style="display:flex;flex-direction:column;gap:10px;">'
        + (d.etikett ? '<span class="ovn-text ovn-steg-etikett">' + matteUt(d.etikett) + '</span>' : '')
        + '<div class="ovn-stegrad" data-spegel="1" data-mr="1" data-procent="' + Pd + '" data-del="' + Dd + '" data-svar="' + Hd + '"'
        + (d.rest ? ' data-rest="' + Rd + '"' : '') + (d.restTom ? ' data-resttom="1"' : '') + ' style="display:flex;flex-direction:column;gap:10px;">'
        + led(pro(stegRuta('p', Pd)) + lik + enh(stegRuta('del', Dd), f1))
        + led(txt('100 %') + lik + brak(stegRuta('h2', Dd), formRuta({ form: 'decimal', svar: stegRund(Pd / 100) })) + (avrH ? ungH : lik)
              + formRuta(avrH ? { form: 'decimal', svar: stegAvrunda(Hd, d.decimaler), decimaler: d.decimaler, enhet: f2 }
                              : { form: 'decimal', svar: Hd, enhet: f2 }))
        + (d.rest ? led(txt(STEG_ORD.resten) + lik + stegRuta('ra', Hd) + txt('−') + stegRuta('rb', Dd) + lik + enh(stegRuta('rc', Rd), d.enhetRest || f2))
          : d.restTom ? led(txt(STEG_ORD.resten) + lik + tomR('ra') + txt('−') + tomR('rb') + lik + enh(tomR('rc'), d.enhetRest || f2)) : '')
        + '</div></div>';
    });
    return ut + '</div>';
  }
  if(rad.mr) return stegMrHtml(rad, lik, txt);
  if(rad.helheter){
    var K = rad.kombo, Ks = stegRund(K.tecken === '+' ? K.a + K.b : K.a - K.b);
    /* MELLANLEDSRADEN (k1 d6 blad 1.1 "Decimaltal större än 1", Joachim 2026-12-04): utan helheter och med K.vanster
       ("2,1 · 0,4") står kombinationsraden ensam på bokstavens rad: 2,1 · 0,4 = ▢ + ▢ = ▢. Samma rättning på värde
       (KONVENTIONER: mellanled rättas på värde) — delprodukterna i valfri ordning och med valfri uppdelning, så länge
       ▢ + ▢ är värt produkten. Genvägen (ett led som redan är svaret, med 0 i den andra rutan) underkänns.
       MED MINUS (Joachim 2026-12-18, procent Förändring: "Förändringen = ▢ − ▢ = ▢", "Skillnaden = ▢ − ▢ = ▢"): tecknet
       följer kombo.tecken, som i tvåstegets kombinationsrad — ▢ − ▢ på värde, rutorna i facits ordning (stegOk), och
       genvägen underkänns som vid +. Utan tecken eller med '+' som förut.
       PROCENTENHETER (Joachim 2026-12-18, procent Procentenheter, beslut 1–3): kombo.enhet står efter svarsrutan
       ("Förändringen = ▢ − ▢ = ▢ procentenheter", baklänges "▢ − ▢ = ▢ %"), som tvåstegets "▢ + ▢ = ▢ elever". Termerna
       godtar 5 och 5 % (stegTal); med enheten 'procentenheter' är svaret med procenttecken fel ("2 %", data-pe, stegOk).
       Tom vänstertext (kombo.vanster '') ger raden utan "… =" först (baklänges). rad.etikett står före vänstertexten
       ("Gröna listan:"), som Andelens rad (formkedjans rad.etikett). Utan fälten som förut.
       UPPGIFTENS TAL (kombo.exakt, Joachim 2026-12-19, procent moment 4 och 5): förändringsraden och skillnadsraden
       ("Förändringen = ▢ − ▢ = ▢", "Skillnaden = ▢ − ▢ = ▢") kräver uppgiftens två tal, det större först — varje term
       jämförs med facits term på samma plats (data-exakt, stegOk): 46 − 32 = 14 rätt, 60 − 46 = 14 fel. Svaret som
       förut. Utan fältet rättas termerna på värde (KONVENTIONER: mellanled rättas på värde). */
    if(!rad.helheter.length && K.vanster != null){
      var Kminus = K.tecken === '−' || K.tecken === '-', Kpe = K.enhet === 'procentenheter';
      return '<div class="ovn-tvasteg ovn-stegrad" data-kombo="' + (Kminus ? '-' : '+') + '" data-mellanrad="1" data-ka="' + K.a + '" data-kb="' + K.b + '" data-svar="' + Ks
        + '"' + (Kpe ? ' data-pe="1"' : '') + (K.exakt ? ' data-exakt="1"' : '') + ' style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">'
        + (rad.etikett ? '<span class="ovn-text">' + matteUt(rad.etikett) + '</span>' : '')
        + (K.vanster !== '' ? txt(matteUt(K.vanster)) + lik : '') + stegRuta('ka', K.a) + txt(Kminus ? '−' : '+') + stegRuta('kb', K.b) + lik
        + enh(stegRuta('kc', Ks), K.enhet || '') + '</div>';
    }
    ut = '<div class="ovn-tvasteg" style="flex-basis:100%;display:flex;flex-direction:column;gap:16px;">';
    rad.helheter.forEach(function(h){
      // En helhet i det hela (h.spegel, procent moment 4 Blad 6) är en spegelvänd stegrad: procenttalet och delen.
      ut += '<div style="display:flex;flex-direction:column;gap:10px;">'
        + (h.etikett ? '<span class="ovn-text ovn-steg-etikett">' + h.etikett + '</span>' : '')
        + stegradHtml(h.spegel ? { typ: 'stegrad', spegel: true, procent: h.procent, del: h.del, steg: h.steg, enhet: h.enhet, enhetSvar: h.enhetSvar }
                               : { typ: 'stegrad', hela: h.hela, procent: h.procent, steg: h.steg, enhet: h.enhet, enhetSvar: h.enhetSvar })
        + '</div>';
    });
    return ut + '<div class="ovn-stegrad" data-kombo="' + (K.tecken === '+' ? '+' : '-') + '" data-ka="' + K.a + '" data-kb="' + K.b
      + '" data-svar="' + Ks + '" style="flex-basis:100%;display:flex;flex-direction:column;gap:10px;">'
      + led(stegRuta('ka', K.a) + txt(K.tecken === '+' ? '+' : '−') + stegRuta('kb', K.b) + lik + enh(stegRuta('kc', Ks), K.enhet || ''))
      + '</div></div>';
  }
  if(rad.typ === 'brakrad'){
    var p = String(rad.brak).split('/'), t = +p[0], n = +p[1];
    ut = '<div class="ovn-stegrad" data-stegtyp="brak" data-hela="' + H + '" data-procent="' + P + '" data-svar="' + A + '"'
      + ' style="flex-basis:100%;display:flex;flex-direction:column;gap:10px;">'
      + led(txt(P + ' %') + lik + formRuta({ form: 'enklaste', svar: rad.brak }) + txt(',')
        + brak(stegRuta('ba', t) + txt('· ' + H), stegRuta('bb', n)) + lik
        + stegRuta('bc', t) + txt('·') + stegRuta('be', H / n) + lik + enh(stegRuta('svar', A), e2))
      + '</div>';
    return ut;
  }
  if(rad.spegel){
    var D = rad.del, Hs = stegRund(100 * D / P), ss = rad.steg, vs = D * ss / P, Rr = stegRund(Hs - D);
    /* RESTEN-RADEN SOM STÅR TOM (rad.restTom, Joachim 2026-11-29): uppgiften frågar efter det hela, och raden står ändå
       under lästalet. Tom är den varken fel eller räknad (data-krav="frivilligt"); ifylld underkänns den — den sista
       ifyllda raden är svaret. Facit är tomt (data-visa ""), så den ifyllda rutan får bara sitt kryss. */
    function tomRuta(roll){ return '<input class="ovn-in" data-steg="' + roll + '" data-visa="" data-krav="frivilligt" inputmode="decimal" autocomplete="off">'; }
    /* ENHETSBYTET (rad.enhetsbyte = enheterna eleven kan välja, procent moment 4 Blad 6 nr 3): enheten efter svaret är en
       ruta, och svaret och enheten rättas som ett par mot facit (enhetsPar, som lästalens enhetsbyte): 2000 m och 2 km. */
    var svarEnh = rad.enhetsbyte ? stegRuta('svar', Hs) + '<input class="ovn-in enhet" data-steg="enh" data-visa="' + e2 + '" inputmode="text" autocomplete="off">'
                                 : enh(stegRuta('svar', Hs), e2);
    return '<div class="ovn-stegrad" data-spegel="1" data-procent="' + P + '" data-del="' + D + '" data-svar="' + Hs + '"'
      + (rad.rest ? ' data-rest="' + Rr + '"' : '') + (rad.restTom ? ' data-resttom="1"' : '')
      + (rad.enhetsbyte ? ' data-enhetsbyte="' + e2 + '"' : '') + ' style="flex-basis:100%;display:flex;flex-direction:column;gap:10px;">'
      + led(pro(stegRuta('p', P)) + lik + enh(stegRuta('del', D), e1))
      + led(pro(stegRuta('s', ss)) + lik + brak(stegRuta('h2', D), stegRuta('d', P / ss)) + lik + enh(stegRuta('v1', vs), e1))
      + led(txt('100 %') + lik + stegRuta('f', 100 / ss) + txt('·') + stegRuta('v2', vs) + lik + svarEnh)
      + (rad.rest ? led(txt(STEG_ORD.resten) + lik + stegRuta('ra', Hs) + txt('−') + stegRuta('rb', D) + lik
                        + enh(stegRuta('rc', Rr), rad.enhetRest || e2))
        : rad.restTom ? led(txt(STEG_ORD.resten) + lik + tomRuta('ra') + txt('−') + tomRuta('rb') + lik + enh(tomRuta('rc'), rad.enhetRest || e2)) : '')
      + '</div>';
  }
  var s = rad.steg, v = H * s / 100;
  return '<div class="ovn-stegrad" data-hela="' + H + '" data-procent="' + P + '" data-svar="' + A + '"'
    + ' style="flex-basis:100%;display:flex;flex-direction:column;gap:10px;">'
    + led(txt('100 %') + lik + enh(stegRuta('hel', H), e1))
    + led(pro(stegRuta('s', s)) + lik + brak(stegRuta('h2', H), stegRuta('d', 100 / s)) + lik + enh(stegRuta('v1', v), rad.enhetMitt || e1))
    + led(pro(stegRuta('p', P)) + lik + stegRuta('f', P / s) + txt('·') + stegRuta('v2', v) + lik + enh(stegRuta('svar', A), e2))
    + '</div>';
}
/* DELENS RAD MED MINIRÄKNARE (rad.mr, Joachim 2026-12-05, sjuans avsnitt Delen, F-momentet "Andel, del och hela med
   miniräknare" — samma radtyp, ingen ny): stegradens tredje rad ensam, med decimalformen som faktor.
       ETT STEG    ▢ % = ▢ · ▢ ≈ ▢ kr           (17 % = 0,17 · 386 ≈ 66 kr)
       TVÅ STEG    Kläder: ▢ % = ▢ · ▢ = ▢ kr    exakta rader, en per del
                   Spel:   ▢ % = ▢ · ▢ = ▢ kr
                   ▢ + ▢ ≈ ▢ kr                  kombinationsraden med ≈ (eller ▢ − ▢ ≈ ▢)
   Rutorna är formrutor (formRuta) och rättas på värde: procenttalet; decimalformen (formen 'decimal': 0,17 och 0,125
   godkänns, 17 och 17/100 underkänns); det hela; svaret. Faktorerna står i fast ordning, decimalform · det hela.
   Stegradens krav på steg och faktor (STEGENS LISTA) gäller inte. En rad med h.decimaler har ≈ före svaret, och svaret
   rättas enligt avrundningsregeln (formrutans decimaler, avrundatBesked: "Nästan – avrunda först i sista steget",
   "Avrunda som uppgiften säger"); utan h.decimaler är raden exakt: "=" och produkten utan avrundning.
   KOMBINATIONSRADEN (rad.kombo) är tvåstegets, rättad på värde som förut (stegOk: ▢ + ▢ är värt den exakta summan,
   termerna i valfri ordning vid +, en ensam term mot sitt facit). Med kombo.decimaler står ≈ före svaret, och svaret är
   en formruta med avrundningsregeln. Rundas delarna först blir summan en enhet fel: "Nästan".
   Data: { typ: 'stegrad', fraga?, loggRad?, mr: [{ etikett?, procent, hela, decimaler?, enhet? }],
           kombo?: { tecken: '+'|'−', a, b, decimaler, enhet? } }. Loggningen: rad.loggRad (ett försök per rad). */
function stegAvrunda(x, d){ var k = Math.pow(10, d); return Math.round(stegRund(x * k)) / k; }
function stegMrHtml(rad, lik, txt){
  var ung = '<span class="ovn-text" style="margin:0 3px;">≈</span>';
  var ut = '<div class="ovn-tvasteg ovn-mr" style="flex-basis:100%;display:flex;flex-direction:column;gap:14px;">';
  rad.mr.forEach(function(h){
    var prod = stegRund(h.procent * h.hela / 100), avr = h.decimaler != null;
    ut += '<div class="ovn-mr-rad" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">'
      + (h.etikett ? '<span class="ovn-text">' + matteUt(h.etikett) + '</span>' : '')
      + formRuta({ form: 'procent', svar: h.procent }) + lik
      + formRuta({ form: 'decimal', svar: stegRund(h.procent / 100) }) + txt('·')
      + formRuta({ form: 'decimal', svar: h.hela }) + (avr ? ung : lik)
      + formRuta(avr ? { form: 'decimal', svar: stegAvrunda(prod, h.decimaler), decimaler: h.decimaler, enhet: h.enhet }
                     : { form: 'decimal', svar: prod, enhet: h.enhet })
      + '</div>';
  });
  var K = rad.kombo;
  if(K){
    var Ks = stegRund(K.tecken === '+' ? K.a + K.b : K.a - K.b), Kavr = K.decimaler != null;
    ut += '<div class="ovn-stegrad" data-kombo="' + (K.tecken === '+' ? '+' : '-') + '" data-ka="' + K.a + '" data-kb="' + K.b
      + '" data-svar="' + Ks + '" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">'
      + stegRuta('ka', K.a) + txt(K.tecken === '+' ? '+' : '−') + stegRuta('kb', K.b) + (Kavr ? ung : lik)
      + formRuta(Kavr ? { form: 'decimal', svar: stegAvrunda(Ks, K.decimaler), decimaler: K.decimaler, enhet: K.enhet }
                      : { form: 'decimal', svar: Ks, enhet: K.enhet })
      + '</div>';
  }
  return ut + '</div>';
}
function stegLas(sr){ var o = {}; sr.querySelectorAll('[data-steg]').forEach(function(i){ o[i.dataset.steg] = stegTal(i.value); }); return o; }
function stegGiltigt(s, P){ return STEG_TILLATNA.indexOf(s) >= 0 && stegNara(P / s, Math.round(P / s)); }
// Tredje raden får stå tom när steget (giltigt) redan är det sökta procenttalet. Sätts på raden före rättningen.
function stegTredjeTom(sr){
  if(sr.dataset.stegtyp === 'brak' || sr.dataset.spegel) return false;
  var P = +sr.dataset.procent, s = stegTal((sr.querySelector('[data-steg="s"]') || {}).value);
  if(!stegGiltigt(s, P) || !stegNara(s, P)) return false;
  return [].every.call(sr.querySelectorAll('[data-steg="p"],[data-steg="f"],[data-steg="v2"],[data-steg="svar"]'),
    function(i){ return String(i.value).trim() === ''; });
}
var STEG_TREDJE = { p: 1, f: 1, v2: 1, svar: 1 }, STEG_MITT = { s: 1, h2: 1, d: 1, v1: 1 };
// SPEGELVÄND: mittraden får stå tom när det givna procenttalet redan är ett steg.
function stegMittTom(sr){
  if(!sr.dataset.spegel || sr.dataset.mr) return false;   // Det helas rad med miniräknare har ingen mittrad
  var P = +sr.dataset.procent;
  return stegGiltigt(P, P) && [].every.call(sr.querySelectorAll('[data-steg="s"],[data-steg="h2"],[data-steg="d"],[data-steg="v1"]'),
    function(i){ return String(i.value).trim() === ''; });
}
function stegOk(inp){
  var sr = inp.closest('.ovn-stegrad'), H = +sr.dataset.hela, P = +sr.dataset.procent, A = +sr.dataset.svar;
  var v = stegLas(sr), r = inp.dataset.steg;
  if(sr.dataset.kombo){
    // TVÅSTEG: kombinationsraden på värde (som Resten-raden).
    var ka = +sr.dataset.ka, kb = +sr.dataset.kb, plus = sr.dataset.kombo === '+';
    if(r === 'ka' || r === 'kb'){
      if(sr.dataset.exakt) return stegNara(v[r], r === 'ka' ? ka : kb);   // förändrings- och skillnadsraden: uppgiftens tal
      if(isNaN(v.ka) || isNaN(v.kb)) return plus ? stegNara(v[r], ka) || stegNara(v[r], kb) : stegNara(v[r], r === 'ka' ? ka : kb);
      if(sr.dataset.mellanrad && (stegNara(v.ka, 0) || stegNara(v.kb, 0))) return false;   // mellanledsraden: genvägen
      return stegNara(plus ? v.ka + v.kb : v.ka - v.kb, A);
    }
    if(sr.dataset.pe && /%\s*$/.test(String(inp.value).trim())) return false;   // procentenheter: "2 %" är fel
    return stegNara(v.kc, A);
  }
  if(sr.dataset.stegtyp === 'brak'){
    if(r === 'ba' || r === 'bb') return v.bb !== 0 && stegNara(v.ba * H / v.bb, A);
    if(r === 'bc' || r === 'be') return stegNara(v.bc * v.be, A);
    return stegNara(v.svar, A);
  }
  if(sr.dataset.spegel){
    var D = +sr.dataset.del, tom2 = sr.dataset.tom2 === '1', ss = tom2 ? P : v.s, okS = stegGiltigt(ss, P), Rr = +sr.dataset.rest;
    var visS = { d: P / ss, v1: D * ss / P, v2: D * ss / P, f: 100 / ss };
    if(visS[r] !== undefined){
      if(inp.dataset.visa0 === undefined) inp.dataset.visa0 = inp.dataset.visa;
      inp.dataset.visa = okS ? stegVisa(visS[r]) : inp.dataset.visa0;
    }
    if(r === 'p') return stegNara(v.p, P);
    if(r === 'del' || r === 'h2') return stegNara(v[r], D);
    if(r === 's') return okS;
    if(r === 'd') return okS && stegNara(v.d * ss, P);
    if(r === 'v1' || r === 'v2') return okS && stegNara(v[r], D * ss / P);
    if(r === 'f') return okS && stegNara(v.f * ss, 100);
    // Resten-raden som ska stå tom (det hela efterfrågas): en ifylld ruta är fel — den sista ifyllda raden är svaret.
    if(sr.dataset.resttom && (r === 'ra' || r === 'rb' || r === 'rc')) return false;
    // ▢ − ▢ på värde; står bara den ena ifylld prövas den mot det hela (ra) eller delen (rb).
    if(r === 'ra' || r === 'rb') return isNaN(v.ra) || isNaN(v.rb) ? stegNara(v[r], r === 'ra' ? A : D) : stegNara(v.ra - v.rb, Rr);
    if(r === 'rc') return stegNara(v.rc, Rr);
    if(sr.dataset.enhetsbyte){
      // ENHETSBYTET: talet i facits enhet är rätt; annars rättas talet och enheten som ett par (2 km = 2000 m).
      var fe = sr.dataset.enhetsbyte, rs = (sr.querySelector('[data-steg="svar"]') || {}).value, re = (sr.querySelector('[data-steg="enh"]') || {}).value;
      if(r === 'enh') return jamforEnhet(re, fe) || enhetsPar(rs, re, A, fe);
      return stegNara(v.svar, A) || enhetsPar(rs, re, A, fe);
    }
    return stegNara(v.svar, A);
  }
  var s = v.s, sOk = stegGiltigt(s, P);
  // Facit följer elevens eget steg när det är giltigt; annars facitvägen (data-visa0 bevarar den).
  var vis = { d: 100 / s, v1: H * s / 100, v2: H * s / 100, f: P / s };
  if(vis[r] !== undefined){
    if(inp.dataset.visa0 === undefined) inp.dataset.visa0 = inp.dataset.visa;
    inp.dataset.visa = sOk ? stegVisa(vis[r]) : inp.dataset.visa0;
  }
  if(r === 'hel' || r === 'h2') return stegNara(v[r], H);
  if(r === 's') return sOk;
  if(r === 'd') return sOk && stegNara(v.d * s, 100);
  if(r === 'v1' || r === 'v2') return sOk && stegNara(v[r], H * s / 100);
  if(r === 'p') return stegNara(v.p, P);
  if(r === 'f') return sOk && stegNara(v.f * s, P);
  return stegNara(v.svar, A);
}
// En evidens per rad: svarsrutan — eller andra radens svar när tredje raden står tom. Bråkradens bråk loggar inte.
function stegLoggar(inp){
  var sr = inp.closest('.ovn-stegrad');
  if(!sr) return true;
  if(sr.closest('.ovn-tvasteg')) return inp.dataset.steg === 'kc';   // tvåsteg: kombinationsradens svar är svaret
  if(sr.dataset.rest) return inp.dataset.steg === 'rc';      // det hela med rest: resten är svaret
  if(sr.dataset.resttom){
    // Den sista ifyllda raden är svaret: en ifylld Resten-rad (fel) bär evidensen, annars svaret i tredje raden.
    var _rf = [].some.call(sr.querySelectorAll('[data-steg="ra"],[data-steg="rb"],[data-steg="rc"]'), function(i){ return String(i.value).trim() !== ''; });
    if(_rf) return inp.dataset.steg === [].filter.call(sr.querySelectorAll('[data-steg="ra"],[data-steg="rb"],[data-steg="rc"]'),
      function(i){ return String(i.value).trim() !== ''; }).pop().dataset.steg;
    return inp.dataset.steg === 'svar';
  }
  if(sr.dataset.spegel) return inp.dataset.steg === 'svar';
  return inp.dataset.steg === 'svar' || (inp.dataset.steg === 'v1' && sr.dataset.tom3 === '1');
}

// GENVÄGEN I SKRIVA-RUTAN. Ska ett redan förenklat uttryck godtas där uppställningen var uppgiften?
// 'godtas' = dagens läge, varje uttryck med rätt värde godkänns. 'underkanns' = ett uttryck med
// lika få termer som facitet är slutsvaret, inte uppställningen, och faller.
//
// Gäller BARA uppgifter där eleven ställer upp själv (data-skriv utan figursidor). Med sidor i
// datan rättas rutan mot sidorna, och ett förenklat svar faller redan.
//
// Växeln står här, på ETT ställe, därför att svaret är Joachims och ändringen ska vara ett ord.
// 'underkanns' kräver dessutom ett besked, och besked är elevtext.
var SKRIV_FORENKLAT = 'underkanns';   // Joachims beslut 2026-10-04

// Kedjans knappar. Samma ordalydelse som åttans fria kedja (ak8-blad-ui) — texten står i ett
// fält så elevtext-låset ser den, och den är densamma på båda ytorna med flit.
var LED_TEXT = { mer: { titel: '+ led' }, mindre: { titel: '− led' } };


// ERSÄTTNINGSLEDETS FACIT, byggt mekaniskt ur det förenklade uttrycket och x-värdet:
// "9x + 7" med x = 3 blir "9 · 3 + 7", "1 - 4x" blir "1 − 4 · 3". En koefficient framför variabeln
// blir en multiplikation; en ensam variabel blir bara talet.
function insattningsFacit(uttryck, varde){
  /* varde är ETT tal (x = 3) eller en KARTA ({ x: 4, y: -2 }). Kartan behövs i nivå 3, där två
     variabler sätts in samtidigt — med ett enda tal fick y samma värde som x. */
  function tal(bokstav){
    var v = (varde && typeof varde === 'object') ? varde[String(bokstav).toLowerCase()] : varde;
    if(v === undefined || v === null) return null;
    var t = String(v);
    return Number(v) < 0 ? '(' + t + ')' : t;        // -2 i en produkt måste ha parentes
  }
  return minusUt(String(uttryck).replace(/(\d*)\s*([a-z])/gi, function(m, k, bok){
    var v = tal(bok);
    if(v === null) return m;                         // okänd variabel: rör den inte
    return k && k !== '1' ? k + ' · ' + v : v;
  }));
}
/* INSÄTTNINGEN (Joachim 2026-11-27, KONVENTIONER "Insättning"): första ledet när eleven sätter in ett tal i ett
   uttryck godkänns om det är VILKET LIKVÄRDIGT UTTRYCK SOM HELST med variabeln ersatt av talet — "2 · 4 + 7" och
   "4 + 4 + 7" är båda rätt för 2x + 7 med x = 4. Prövningen: inga bokstäver kvar; tal i elevens led som har ett
   variabelvärde byts tillbaka mot variabeln på alla sätt som går (varje förekomst för sig), och ledet godkänns om
   något sätt ger ett uttryck likvärdigt med uttrycket (AlgBrak.pointEqual). "8 + 7" och "15" har inget tal att byta
   tillbaka och underkänns — steget är då överhoppat. Värdena kommer ur raden (rad.x) eller ur facit-avskriften. */
function insattTokens(s){
  var ut = [], re = /\(\s*[-−–]\s*\d+(?:[.,]\d+)?\s*\)|\d+(?:[.,]\d+)?/g, m;
  while((m = re.exec(String(s)))){
    var v = parseFloat(m[0].replace(/[()\s]/g, '').replace(/[−–]/, '-').replace(',', '.'));
    ut.push({ i: m.index, j: m.index + m[0].length, v: v });
  }
  return ut;
}
function insattBokstaver(uttryck){
  var b = []; String(uttryck).replace(/[a-zåäö]/gi, function(c){ c = c.toLowerCase(); if(b.indexOf(c) < 0) b.push(c); return c; });
  return b;
}
// Alla sätt att byta tokens mot en av sina möjliga bokstäver (eller låta dem stå); fn(sträng) → true avbryter.
function insattVarianter(s, toks, fn){
  var n = Math.min(toks.length, 12), val = [];
  function steg(k){
    if(k === n){
      var t = String(s);
      for(var q = n - 1; q >= 0; q--) if(val[q]) t = t.slice(0, toks[q].i) + val[q] + t.slice(toks[q].j);
      return fn(t, val.slice(0, n));
    }
    var alt = [null].concat(toks[k].opt);
    for(var a = 0; a < alt.length; a++){ val[k] = alt[a]; if(steg(k + 1)) return true; }
    return false;
  }
  return steg(0);
}
function insattLikvardig(kand, mal){
  var A = window.AlgBrak; if(!A) return false;
  try { return A.pointEqual(A.parse(kand), mal); } catch(e){ return false; }
}
// Värdena ur facit-avskriften: "4 + 4 + 7" mot "x + x + 7" ger { x: 4 }. Null om ingen tilldelning ger uttrycket.
function insattVardenUrFacit(facit, uttryck){
  var A = window.AlgBrak, bok = insattBokstaver(uttryck); if(!A || !bok.length) return null;
  if(A.bokstaver) A.bokstaver(bok);
  var mal; try { mal = A.parse(uttryck); } catch(e){ return null; }
  var toks = insattTokens(facit).map(function(t){ return { i: t.i, j: t.j, v: t.v, opt: bok }; }), svar = null;
  insattVarianter(facit, toks, function(kand, val){
    var v = {};
    for(var k = 0; k < val.length; k++){
      if(!val[k]) continue;
      if(v[val[k]] !== undefined && Math.abs(v[val[k]] - toks[k].v) > 1e-9) return false;   // samma bokstav, olika tal
      v[val[k]] = toks[k].v;
    }
    if(bok.some(function(b){ return v[b] === undefined; }) || !insattLikvardig(kand, mal)) return false;
    svar = v; return true;
  });
  return svar;
}
// Elevens led: inga bokstäver; tal med ett variabelvärde byts tillbaka på alla sätt; likvärdigt med uttrycket?
function insattGodkand(elev, uttryck, varden){
  var A = window.AlgBrak; if(!A || !varden) return false;
  if(/[a-zåäö]/i.test(String(elev))) return false;
  var bok = Object.keys(varden); if(A.bokstaver) A.bokstaver(bok);
  var mal; try { mal = A.parse(uttryck); } catch(e){ return false; }
  var toks = insattTokens(elev).map(function(t){
    return { i: t.i, j: t.j, v: t.v, opt: bok.filter(function(b){ return Math.abs(varden[b] - t.v) < 1e-9; }) };
  }).filter(function(t){ return t.opt.length; });
  if(!toks.length) return false;
  return insattVarianter(elev, toks, function(kand){ return insattLikvardig(kand, mal); });
}
// Attributen på en insättningsruta: uttrycket med variabeln och värdena (JSON). Tomt om något saknas.
function insattAttr(uttryck, varden){
  if(!uttryck || !varden) return '';
  return ' data-insatt-uttr="' + encodeURIComponent(uttryck) + '" data-insatt-x="' + encodeURIComponent(JSON.stringify(varden)) + '"';
}
// rad.x är ett tal (en variabel) eller en karta ({ x: 4, y: -2 }).
function insattTal(t){ return typeof t === 'number' ? t : parseFloat(String(t).replace(/[−–]/, '-').replace(',', '.')); }   // '3,5' → 3.5
function insattVardenAv(uttryck, x){
  if(x && typeof x === 'object'){ var o = {}; Object.keys(x).forEach(function(k){ o[k] = insattTal(x[k]); }); return o; }
  var bok = insattBokstaver(uttryck); if(bok.length !== 1 || x === undefined || x === null) return null;
  var v = {}; v[bok[0]] = insattTal(x); return v;
}
window.BLAD_INSATT = { godkand: insattGodkand, vardenUrFacit: insattVardenUrFacit };   // för prober och fuzz

/* VALRUTORNA (Joachim 2026-11-27, KONVENTIONER "Valrutorna"): alla alternativ står på EN rad. Får de inte plats står
   de under varandra, ett per rad — aldrig fördelade två och en. Samma mönster som i samhällsboken. Mätt i sidan:
   raden läggs ut på en rad; bryts den (knapparna på olika höjd) får den klassen valruta-stapel (en kolumn). Mäts om
   när radens bredd ändras (ResizeObserver: fönstret, ett blad som visas) och när typsnitten har laddats. */
// Regeln gäller det nya formatet (uppgiftssidorna i arbetsytan och drillarna); de äldre sidorna står kvar (KO.md).
function valradGaller(el){ return !!(el && el.closest && el.closest('.nf-mount, .fk-d1-blad')); }
function valradOrdna(rot){
  ((rot || document).querySelectorAll ? (rot || document).querySelectorAll('.valruta-grid') : []).forEach(function(g){
    if(!g.offsetParent || !valradGaller(g)) return;
    var btn = [].filter.call(g.children, function(b){ return b.classList.contains('valruta-btn') && b.offsetParent !== null; });
    g.classList.remove('valruta-stapel'); g.style.flexDirection = ''; g.style.alignItems = '';
    if(btn.length < 2) return;
    var t0 = btn[0].offsetTop;
    if(btn.some(function(b){ return Math.abs(b.offsetTop - t0) > 2; })){
      g.classList.add('valruta-stapel'); g.style.flexDirection = 'column'; g.style.alignItems = 'flex-start';   // också utan karna-b-grund.css
    }
  });
}
function valradKoppla(rotEl){
  valradOrdna(rotEl);
  if(rotEl.__valradRO || !window.ResizeObserver) return;
  var bredd = -1;
  rotEl.__valradRO = new ResizeObserver(function(){
    var w = Math.round(rotEl.getBoundingClientRect().width);
    if(w === bredd) return;          // bara bredden: att ställa raden under varandra ändrar höjden, inte bredden
    bredd = w;
    // Uppställningen ändrar höjden på det observerade elementet: den görs i nästa bildruta, utanför observatörens
    // anrop — annars rapporterar webbläsaren "ResizeObserver loop completed with undelivered notifications".
    (window.requestAnimationFrame || setTimeout)(function(){ valradOrdna(rotEl); });
  });
  rotEl.__valradRO.observe(rotEl);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ valradOrdna(rotEl); });
}
window.BLAD_VALRAD = { ordna: valradOrdna, galler: valradGaller };   // grindarna mäter efter samma uppställning som sidan gör

window.BLAD_SKRIV_FORENKLAT = SKRIV_FORENKLAT;   // grindarna läser regeln i stället för att gissa

// "+ led" / "− led", samma knappar i varje kedja.
function ledKnappar(){
  return '<button type="button" class="ovn-led-knapp" data-mer>' + LED_TEXT.mer.titel + '</button>'
       + '<button type="button" class="ovn-led-knapp" data-mindre hidden>' + LED_TEXT.mindre.titel + '</button>';
}
// Ett VALFRITT led, dolt tills eleven trycker "+ led": sitt likhetstecken och ett uttryck värt samma
// som svaret. Står före det SYNLIGA likhetstecknet framför det obligatoriska ledet (rad.extraLed).
// Ordningen är bärande: AK8_UI.ledPar parar varje "=" med rutan efter, så det dolda tecknet måste
// stå före den dolda rutan — annars hamnar det obligatoriska ledet i ett dolt par.
function extraLed(svar, vars){
  return '<span class="ovn-text ovn-led-extra" style="margin:0 4px;" hidden>=</span>'
    + '<input class="ovn-in bred ovn-led-extra" data-mellanuttryck="' + encodeURIComponent(svar)
    + '" data-kp="uttryck" data-vars="' + vars + '" data-visa="' + minusUt(svar)
    + '" inputmode="text" autocomplete="off" hidden>';
}

// ETT LED SOM REDAN ÄR SLUTSVARET ÄR INGET LED (Joachim 2026-10-05). Samma prov som genvägen i
// skriv-rutan: ledet ska ha FLER TERMER än svaret. Ett led ÄR värt samma som svaret — det är
// formen som skiljer dem, inte värdet. Gäller båda kedjorna och alla led i dem.
// Otolkbart (parenteser, tomt) → termAntal ger undefined, jämförelsen blir falsk och ledet står
// kvar: "40 − (3x + 2)" är ett steg på vägen, inte ett svar.
function ledUtanGenvag(elev, svar){
  var AB = window.AlgBrak;
  if(!AB || !AB.termAntal) return true;
  try {
    var e = AB.termAntal(elev), f = AB.termAntal(svar);
    return !(e <= f);
  } catch(err){ return true; }
}

/* FÖRLÄNGNINGENS BESKED. Elevtext i FALT-fält; beskedet pekar ut FÖRSTA felet i ordningen,
   eftersom rutorna rättas i den ordning eleven skriver dem. */
var FORL_BESKED = {
  faktor:  { hint: 'Multiplicera täljaren och nämnaren med samma tal — det minsta av 10, 100 och 1000 som gör nämnaren till ett heltal.' },
  utskriven:{ hint: 'Skriv täljaren och nämnaren som de är, multiplicerade med samma tal.' },
  produkt: { hint: 'Räkna ut produkten först.' },
  rakna:   { hint: 'Räkna ut multiplikationen i täljaren och i nämnaren.' },
  storre:  { hint: 'Förläng med det minsta talet som gör nämnaren till ett heltal.' }
};
/* FÖRLÄNGNINGEN RÄTTAS PÅ VÄRDE (Joachim 2026-12-10, k1 d7, KONVENTIONER "Mellanled rättas på värde"): varje faktor
   godtas om täljaren och nämnaren förlängs med SAMMA tal och nämnaren blir ett heltal (55,2 / 0,3 med 10, 30 eller 100).
   Ledet efter är det förlängda bråket med den faktorn. Förr prövades båda rutorna mot datans faktor, den minsta
   tiopotensen; datans faktor är nu bara facit. */
function forlKandidater(varde, del){            // "55,2 · 10" mot delen 55,2 → [10]; null om det inte är en produkt
  var bitar = String(varde).split(/[·*x×]/);
  if(bitar.length !== 2) return null;
  var a = evalUttryck(bitar[0]), b = evalUttryck(bitar[1]), k = [];
  if(Math.abs(a - del) < 1e-9 && b > 0) k.push(b);
  if(Math.abs(b - del) < 1e-9 && a > 0) k.push(a);
  return k;
}
function forlHeltal(namnare, k){ var x = namnare * k; return Math.abs(x - Math.round(x)) < 1e-9 && Math.round(x) !== 0; }
/* Radens faktor: ur förlängningsledet (täljaren först, sedan nämnaren), annars ur det förlängda bråkets nämnare,
   annars ur dess täljare, sist datans. Bara en faktor som ger ett heltal i nämnaren räknas. */
function forlRad(rad){
  var led = rad.querySelectorAll('.ovn-in[data-forlled]'), fb = rad.querySelectorAll('.ovn-in[data-forlbrak]');
  var dT = evalUttryck(decodeURIComponent(led[0].dataset.forlled)), dN = evalUttryck(decodeURIComponent(led[1].dataset.forlled));
  function giltiga(inp, del){ return (forlKandidater(inp.value, del) || []).filter(function(k){ return forlHeltal(dN, k); }); }
  var kT = giltiga(led[0], dT), kN = giltiga(led[1], dN);
  var k = kT.filter(function(a){ return !kN.length || kN.some(function(b){ return Math.abs(a - b) < 1e-9; }); })[0];
  if(k === undefined) k = kT[0];
  if(k === undefined) k = kN[0];
  if(k === undefined && fb[1] && String(fb[1].value).trim() !== ''){ var kb = evalUttryck(fb[1].value) / dN; if(forlHeltal(dN, kb)) k = kb; }
  if(k === undefined && fb[0] && String(fb[0].value).trim() !== ''){ var ka = evalUttryck(fb[0].value) / dT; if(forlHeltal(dN, ka)) k = ka; }
  if(k === undefined) k = Number(led[0].dataset.forlfaktor);
  return { dT: dT, dN: dN, k: k, kT: kT, led: led };
}

/* Svenskt talformat utan flyttalsskräp: 2,268 · 100 är 226,8 och inget annat. */
/* Koefficienten i en täljare som bär en variabel: 'x' → 1, '3x' → 3, '0,5x' → 0,5. */
function koeffUr(t){
  var m = String(t).replace(/\s+/g, '').match(/^(-?[0-9]*(?:[.,][0-9]+)?)[xyabcn]$/);
  if(!m) return evalUttryck(t);
  if(m[1] === '' || m[1] === '+') return 1;
  if(m[1] === '-') return -1;
  return parseFloat(m[1].replace(',', '.'));
}
/* Alternativens värden, och ordningen störst först (eller minst först). */
/* ETT TAL UTAN NÄMNARE (k1 d4 v2, Joachim 2026-12-08): { t: '0,6' } är talet självt, inte t / n. */
function ordnaOrdning(alt, storstForst){
  var v = alt.map(function(a){ return a.n == null || a.n === '' ? koeffUr(a.t) : koeffUr(a.t) / evalUttryck(a.n); });
  return alt.map(function(a, i){ return i; }).sort(function(p, q){
    return storstForst === false ? v[p] - v[q] : v[q] - v[p];
  });
}
function talUt(v){
  var r = Math.round(v * 1e10) / 1e10;
  return String(r).replace('.', ',');
}

// Beskedet när genvägen tas. Elevtext i ett FALT-fält, Joachims ordalydelse.
var SKRIV_BESKED = { genvag: { hint: 'Det där är det förenklade svaret. Skriv först uttrycket som det ser ut innan du räknar ihop det.' } };
// Priokedjans och lästalskedjans genväg (ett ensamt tal i ledets ruta). Joachims ordalydelse 2026-10-09.
var PRIO_BESKED = { genvag: { hint: 'Det där är svaret. Skriv ett led där bara en del av räkningen är gjord.' } };
// Prislisteradens etikett (blad.remsa). Elevtext — Joachim 2026-11-24 ("bygg den enligt ditt förslag").
var REMSA_TEXT = { rubrik: { etikett: 'Prislista' } };

// PARENTESGRUPPERNA PÅ TOPPNIVÅ, i den ordning de står: "40 - (x + 3) - (2x - 1)" ger
// ["x + 3", "2x - 1"], "40 - (x + 3 + 2x - 1)" ger ["x + 3 + 2x - 1"]. Nästlade parenteser räknas
// som en del av sin yttre grupp — det är den yttersta som visar att en DEL står i parentes.
function parentesGrupper(uttryck){
  var t = String(uttryck || ''), ut = [], djup = 0, start = -1;
  for(var i = 0; i < t.length; i++){
    if(t[i] === '('){ if(djup === 0) start = i + 1; djup++; }
    else if(t[i] === ')'){ djup--; if(djup === 0 && start >= 0){ ut.push(t.slice(start, i)); start = -1; }
      if(djup < 0) return ut; }
  }
  return ut;
}

// SKILLNADEN MELLAN TVÅ OMKRETSAR. Delar elevens uttryck vid det FÖRSTA minustecknet på toppnivå
// (utanför alla parenteser) och prövar delarnas värden mot de två figurernas omkretsar.
//
// Att dela vid TOPPNIVÅN är det som skiljer uppställningen från mellanledet: "A - (B + C)" delas i
// två, medan "A - B - C" (parenteserna redan borttagna) ger en högerdel som inte är B:s omkrets.
// Det är rätt: då står mellanledet i fel ruta.
function delaVidMinus(uttryck){
  var t = String(uttryck), djup = 0;
  // Loopen börjar på 0, inte 1: en INLEDANDE PARENTES måste räknas. Förr startade den på 1 för
  // att hoppa över ett unärt minus, och då missades "(" i "(A) - (B)" — djupet blev negativt och
  // minustecknet hittades aldrig. Det unära minuset hanteras i stället av villkoret i > 0.
  for(var i = 0; i < t.length; i++){
    var c = t[i];
    if(c === '(') djup++;
    else if(c === ')') djup--;
    else if(i > 0 && djup === 0 && (c === '-' || c === '\u2212')) return [t.slice(0, i), t.slice(i + 1)];
  }
  return null;
}
// BRÅKSTRECKET PÅ TOPPNIVÅ: delar "(A)/(B)" i täljare och nämnare. Används för uppgifter vars
// uttryck ÄR ett bråk — då är mellanledet två rutor, en över och en under strecket.
function delaVidSlash(uttryck){
  var t = String(uttryck), djup = 0;
  for(var i = 0; i < t.length; i++){
    if(t[i] === '(') djup++;
    else if(t[i] === ')') djup--;
    else if(djup === 0 && t[i] === '/') return [t.slice(0, i), t.slice(i + 1)];
  }
  return null;
}
// Skalar bort ett yttre parentespar: "((a) - (b))" → "(a) - (b)"
function utanYttre(t){
  var s2 = String(t).trim();
  if(s2[0] !== '(' || s2[s2.length - 1] !== ')') return s2;
  var djup = 0;
  for(var i = 0; i < s2.length; i++){
    if(s2[i] === '(') djup++;
    else if(s2[i] === ')'){ djup--; if(djup === 0 && i < s2.length - 1) return s2; }
  }
  return s2.slice(1, -1);
}
// Sidlistan som ETT uttryck: ['4x + 2','x'] → '(4x + 2) + (x)'
function sidSumma(sidor){
  return (sidor || []).map(function(x){ return '(' + x + ')'; }).join(' + ');
}

// DELUPPGIFTENS BOKSTAV. Tom bokstav = ingen etikett: gruppen har bara en uppgift, och då finns
// inget att skilja den från. Funktionen finns för att regeln ska gälla varje radtyp, också de som
// skrivs i morgon — förr stod utskriften på tjugo ställen.
/* STORE-ROUTEN (Joachim 2026-12-23, Bråk d1 och d2 i k1-formatet): bladets data-logg-store väljer kapitlets store — k2
   (MasteryK2, bråken), k3 (MasteryK3), k4 (MasteryK4), annars k1 (Mastery). Förr stod uttrycket på sju ställen, utan k2. */
function loggStoreAv(el){
  var s = el && el.getAttribute && el.getAttribute('data-logg-store');
  return s === 'k2' ? window.MasteryK2 : s === 'k3' ? window.MasteryK3 : s === 'k4' ? window.MasteryK4 : window.Mastery;
}
/* Rutnätets och de tre sättens facit (ELEVTEXT som fält, ordagrant ur blad-k2-d1.js). */
var RUTNAT_TEXT = { du: { text: 'du markerade' }.text, ska: { text: 'ska vara' }.text,
                    tre: { text: 'tre olika bråk lika med' }.text, tex: { text: 't.ex.' }.text };
/* Mellanledsradens och stambråksradens texter (ELEVTEXT som fält, ordagrant ur blad-k2-d3.js; Bråk d3 2026-12-23). */
var MELLANLED_TEXT = { ratt: { text: 'rätt svar:' }.text, stam: { text: 'Ett stambråk:' }.text,
                       stamFacit: { text: '1 i täljaren, ett heltal ≥ 2 i nämnaren' }.text };
/* KONSTRUKTIONSRADENS VILLKOR (flyttat ur blad-k2-d4.js 2026-12-23, Bråk d4 i k1-formatet; dagens KONSTR, öppen: alla bråk
   som uppfyller villkoret godkänns). v = { taljare?, namnare?, min? ('1/2', '0'), max? ('1', '2/3'), distinkt? }: täljaren
   och nämnaren heltal ≥ 1, täljaren eller nämnaren den som står, bråket strikt mellan min och max (exakt, korsvis
   multiplikation), och med distinkt olika värden (4/8 och 1/2 är samma). svar = [{ t, n }] som eleven skrev (text).
   → { ok, per: [true|false per bråk] }. Global (window.provaKonstr) för grindar och prober. */
var KONSTR_TEXT = { tex: { hint: 'T.ex.' }.hint };
function konstrTal(x){ var m = /^\s*(\d+)(?:\s*\/\s*(\d+))?\s*$/.exec(String(x == null ? '' : x)); return m ? [parseInt(m[1], 10), m[2] ? parseInt(m[2], 10) : 1] : null; }
function provaKonstr(v, svar){
  var lo = v.min != null ? konstrTal(v.min) : null, hi = v.max != null ? konstrTal(v.max) : null, sett = {};
  var per = (svar || []).map(function(s){
    var ts = String(s.t == null ? '' : s.t).replace(/\s+/g, ''), ns = String(s.n == null ? '' : s.n).replace(/\s+/g, '');
    if(!/^\d+$/.test(ts) || !/^\d+$/.test(ns)) return false;
    var t = parseInt(ts, 10), n = parseInt(ns, 10);
    if(t < 1 || n < 1) return false;
    if(v.taljare != null && t !== v.taljare) return false;
    if(v.namnare != null && n !== v.namnare) return false;
    if(lo && !(t * lo[1] > lo[0] * n)) return false;
    if(hi && !(t * hi[1] < hi[0] * n)) return false;
    if(v.distinkt){ var a = t, b = n; while(b){ var r = a % b; a = b; b = r; } var k = (t / a) + '/' + (n / a); if(sett[k]) return false; sett[k] = 1; }
    return true;
  });
  return { ok: per.length > 0 && per.every(function(x){ return x; }), per: per };
}
window.provaKonstr = provaKonstr;
/* Mellanledsradens facit, staplat så som eleven skriver det (ur blad-k2-d3.js, Joachim 2026-10-25): 4/2 över 6/2 = 2/3. */
function mellanledFacitHTML(slag, t, n, k, blandad){
  var tkn = slag === 'forlang' ? ' · ' : '/', T = slag === 'forlang' ? t * k : t / k, N = slag === 'forlang' ? n * k : n / k;
  var st = function(a, b){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + a + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + b + '</span></span>'; };
  var eq = '<span class="ovn-text" style="margin:0 4px;">=</span>';
  var ut = st(t + tkn + k, n + tkn + k) + eq + st(T, N);
  if(blandad && T > N) ut += eq + '<span class="ovn-text ovn-num" style="margin-right:4px;">' + Math.floor(T / N) + '</span>' + (T % N ? st(T % N, N) : '');
  return ut;
}
/* MELLANLEDETS PRÖVNING (ur blad-k2-d3.js, Joachim 2026-10-25): vt och vn är ledets rutor. Förläng: talet och faktorn
   (2 · 3 eller 3 · 2), förkorta: talet delat med faktorn (4/2). ledOk: samma faktor uppe och nere och den faktor uppgiften
   säger. orsak 'genvag': en ruta i ledet är ett ensamt tal (svaret, inte steget) — fälls. Global (window.provaMellanledLed)
   så att mellanled-grind --sabba-genvag kan öppna genvägen och se grinden fälla; rättningen anropar den globala. */
function provaMellanledLed(slag, t, n, k, vt, vn){
  var led = function(v, bas){
    var s = AK8_UI.avTusental(String(v == null ? '' : v)).replace(/\s+/g, '').replace(/[*×x⋅]/g, '·');
    var m = slag === 'forlang' ? s.match(/^(\d+)·(\d+)$/) : s.match(/^(\d+)[\/:÷](\d+)$/);
    if(!m) return null;
    var a = +m[1], b2 = +m[2];
    if(slag === 'forkort') return a === bas ? b2 : null;
    return a === bas ? b2 : (b2 === bas ? a : null);
  };
  var ensam = function(v){ return /^\d+$/.test(String(v == null ? '' : v).replace(/\s+/g, '')); };
  var kt = led(vt, t), kn = led(vn, n);
  return { ledOk: kt !== null && kt === kn && kt === k, orsak: ensam(vt) || ensam(vn) ? 'genvag' : null };
}
window.provaMellanledLed = provaMellanledLed;
/* ══ BRÅK D5 (TILLÄGG, order Joachim 2026-12-23, "Bygg om Bråk d5 i k1-formatet") ══════════════════════════════════════
   Två radfamiljer flyttade hit, bara tillägg: utan radtyperna ritas och rättas allt som förut.
     brakSvar   BRÅKSVARSRADEN ur blad-k2-d5.js (svarBrakHTML och den femledade uppställningen, Joachim 2026-10-25):
                svaret i enklaste form, över 1 i blandad form, rättat exakt (heltal, täljare och nämnare var för sig), så
                9/6 underkänns där 1 1/2 krävs. Svarets rutor följer formen som i dag (heltal: en ruta; äkta bråk: täljare
                och nämnare; blandad form: alla tre). rad.steg: femledad uppställning, uppgift = förlängningen (t · f)/(n · f)
                = samma nämnare = sammanslaget = svaret; stegrutorna rättas på värdet (evalArith), var och en räknas, en tom
                ruta färgas inte. rad.lucka: luckraden "☐ − 3/4 = 1 1/4" — luckan är svarsrutan med alla tre rutorna och
                godtar ett heltal i heltalsrutan när svaret är ett heltal (2). rad.fraga: frågan och "Svar:". Utan
                uttryck och fråga: lästalets "Svar:". rad.enhet efter rutan. Svaret är EN enhet och EN evidens (gruppens
                löv); stegrutorna loggar inte.
     formKedja  RÄKNA MED FORMER ur blad-k2-d2.js: formkedjan (uppgift = mellanled = svar, åttans fria kedja
     blandKedja AK8_UI.kedjaRadHTML, rättad av Likhetsrattare.provaFormledKedja) och "Heltal och bråk" (svaret i blandad
                form, frivilliga led bakom "+ led"). rad.fraga: radens rubrik (svarsformen) på bokstavens rad. Raden är EN
                enhet och EN evidens på gruppens löv. ── */
// ELEVTEXT som fält (ordagrant ur blad-k2-d5.js och blad-k2-d2.js).
var BRAK5_TEXT = { svar: { etikett: 'Svar:' }.etikett, ratt: { text: 'rätt:' }.text };
function brak5Text(s){ return s.t === 0 ? String(s.hel) : (s.hel ? s.hel + ' ' : '') + s.t + '/' + s.n; }
function brak5Staplat(t, n){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n + '</span></span>'; }
function brak5Op(op){ return '<span class="ovn-text" style="margin:0 6px;">' + (op === '-' ? '\u2212' : op) + '</span>'; }
// Svarets rutor (svarBrakHTML). hela: heltal, täljare och nämnare oavsett svaret (luckan).
function brak5Rutor(svar, hela){
  var c = function(kl, aria){ return '<input class="ovn-in brak-cell brak5-cell ' + kl + '" inputmode="numeric" autocomplete="off" aria-label="' + aria + '">'; };
  if(!hela && svar.t === 0) return '<span class="brak-svar">' + c('brak-hel brak-heltal', 'heltal') + '</span>';
  return '<span class="brak-svar">' + (hela || svar.hel > 0 ? c('brak-hel', 'heltal') : '')
    + '<span class="ovn-brak brak-svar-frak">' + c('brak-t', 'täljare') + '<span class="ovn-brak-strecket"></span>' + c('brak-n', 'nämnare') + '</span></span>';
}
// Uppställningens rutor: ett bråk (gFrac) och förlängningen (t · f)/(n · f) (gProd), facit i data-svar.
function brak5Steg(t, n){
  var c = function(v){ return '<input class="ovn-in brak-steg-cell" data-svar="' + v + '" inputmode="numeric" autocomplete="off">'; };
  return '<span class="ovn-brak brak-stegfrak"><span class="ovn-brak-taljare">' + c(t) + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + c(n) + '</span></span>';
}
function brak5Prod(t, f, n){
  var c = function(v){ return '<input class="ovn-in brak-steg-cell smal" data-svar="' + v + '" inputmode="numeric" autocomplete="off">'; };
  var g = '<span class="prod-gng">\u00b7</span>';
  return '<span class="ovn-brak brak-stegfrak brak-prodfrak"><span class="ovn-brak-taljare">' + c(t) + g + c(f) + '</span><span class="ovn-brak-strecket"></span>'
    + '<span class="ovn-brak-namnare">' + c(n) + g + c(f) + '</span></span>';
}
/* BRÅKSVARETS PRÖVNING (ur blad-k2-d5.js): exakt — heltal, täljare och nämnare var för sig. hela (luckan): alla tre
   rutorna finns; ett heltalssvar står i heltalsrutan med bråkrutorna tomma, ett äkta bråk med heltalsrutan tom (eller 0).
   { status: 'tom' | 'ratt' | 'fel', ok }. Global (window.provaBrak5): grindarna prövar den utan sida. */
function provaBrak5(svar, hel, t, n, hela){
  var tom = function(v){ return String(v == null ? '' : v).replace(/[\s\u00a0\u202f]/g, '') === ''; };
  var tal = function(v){ var s = String(v == null ? '' : v).replace(/[\s\u00a0\u202f]/g, ''); return /^\d+$/.test(s) ? parseInt(s, 10) : NaN; };
  if(tom(hel) && tom(t) && tom(n)) return { status: 'tom', ok: false };
  var ok;
  if(svar.t === 0) ok = tal(hel) === svar.hel && (!hela || (tom(t) && tom(n)));
  else if(svar.hel === 0) ok = (tom(hel) || tal(hel) === 0) && tal(t) === svar.t && tal(n) === svar.n;
  else ok = tal(hel) === svar.hel && tal(t) === svar.t && tal(n) === svar.n;
  return { status: ok ? 'ratt' : 'fel', ok: ok };
}
window.provaBrak5 = provaBrak5;
/* BRÅK D6 (2026-12-23, "Bygg om Bråk d6 i k1-formatet"): dagens d6-rader (ur blad-k2-d6.js) i bladkärnan, se raderna
   mulHeltal, mulAndel, mulBrak och mulEkvation nedan. ELEVTEXT som fält (ordagrant ur blad-k2-d6.js). */
var MUL6_TEXT = { av: { text: 'av' }.text, x: { text: 'x =' }.text };
/* ══ BRÅK D7 (TILLÄGG, order Joachim 2026-12-24, "Bygg om Bråk d7 i k1-formatet") ══════════════════════════════════════
   DAGENS D7-RADER (ur blad-k2-d7.js) i bladkärnan, bara tillägg: divisionen som staplat (komplext) bråk och mellanledet
   som i dag.
     divBH  (t/n) / h  = t/n · [1/h] = [svaret]
     divHB  h / (t/n)  = h · [n/t] = [svaret]
     divBB  femstegskedjan (a/b)/(c/d) = (a/b · d/c)/(c/d · d/c) = [ad/bc]/[cd/dc] = [förkortat]/1 = [svaret]
   SVAR ÖVER 1 (beslut 2026-12-23, formkedjan från d2): [bråket i enklaste form] = [blandad form] som sista steg.
   rad.enheter: rutorna i ordning, { hel, t, n } var. Varje är en SVARSENHET som i dag (ett bråk: täljare och nämnare
   exakt, så att 2/6 underkänns där 1/3 krävs; heltal i talrutan; blandad form: alla tre), rättad med provaBrak5. En tom
   enhet färgas inte och räknas i nämnaren. Raden loggar EN evidens på gruppens löv och bara när alla enheter är
   ifyllda: rätt om alla är rätt (som HEL KEDJA). ✓/✗ efter raden när den är ifylld eller har ett fel; vid fel står hela
   uträkningen som facit. grupp.divExempel { a, b, c, d }: femstegskedjan färdigräknad överst i gruppen, utan bokstav
   (dagens metodexempel). Formgivning: karna-b-grund.css (.ovn-div7). */
function div7Enhet(s, statisk){
  if(statisk) return s.t === 0 ? '<span class="ovn-text ovn-num">' + s.hel + '</span>'
    : (s.hel ? '<span class="ovn-text ovn-num">' + s.hel + '</span>' : '') + brak5Staplat(s.t, s.n);
  var c = function(kl, aria){ return '<input class="ovn-in brak-cell brak5-cell ' + kl + '" inputmode="numeric" autocomplete="off" aria-label="' + aria + '">'; };
  var a = ' data-hel="' + s.hel + '" data-t="' + s.t + '" data-n="' + s.n + '"';
  if(s.t === 0) return '<span class="brak-svar div7-enhet"' + a + '>' + c('brak-hel brak-heltal', 'heltal') + '</span>';
  return '<span class="brak-svar div7-enhet"' + a + '>' + (s.hel > 0 ? c('brak-hel', 'heltal') : '')
    + '<span class="ovn-brak brak-svar-frak">' + c('brak-t', 'täljare') + '<span class="ovn-brak-strecket"></span>' + c('brak-n', 'nämnare') + '</span></span>';
}
function div7Kfr(uppe, nere){
  return '<span class="ovn-brak div7-kfr"><span class="ovn-brak-taljare">' + uppe + '</span><span class="ovn-brak-strecket"></span>'
    + '<span class="ovn-brak-namnare">' + nere + '</span></span>';
}
// Kedjan för en d7-rad; statisk: rutorna som färdiga tal (exemplet och facit).
function div7Kedja(rad, statisk){
  var eq = '<span class="ovn-text femled-eq">=</span>', gg = brak5Op('\u00b7'), st = brak5Staplat;
  var tal = function(x){ return '<span class="ovn-text ovn-num">' + x + '</span>'; };
  var E = rad.enheter.map(function(s){ return div7Enhet(s, statisk); }), grp = function(x){ return '<span class="femled-grp">' + x + '</span>'; };
  if(rad.typ === 'divBH') return grp(div7Kfr(st(rad.t, rad.n), tal(rad.h))) + eq + grp(st(rad.t, rad.n) + gg + E[0]) + E.slice(1).map(function(x){ return eq + grp(x); }).join('');
  if(rad.typ === 'divHB') return grp(div7Kfr(tal(rad.h), st(rad.t, rad.n))) + eq + grp(tal(rad.h) + gg + E[0]) + E.slice(1).map(function(x){ return eq + grp(x); }).join('');
  return grp(div7Kfr(st(rad.a, rad.b), st(rad.c, rad.d))) + eq
    + grp(div7Kfr(st(rad.a, rad.b) + gg + st(rad.d, rad.c), st(rad.c, rad.d) + gg + st(rad.d, rad.c))) + eq
    + grp(div7Kfr(E[0], E[1])) + eq + grp(div7Kfr(E[2], tal(1))) + E.slice(3).map(function(x){ return eq + grp(x); }).join('');
}
// Exemplet (grupp.divExempel): femstegskedjan med sina enheter uträknade.
function div7Exempel(x){
  var gcd7 = function(p, q){ while(q){ var r = p % q; p = q; q = r; } return p; };
  var pt = x.a * x.d, pn = x.b * x.c, g = gcd7(pt, pn), rt = pt / g, rn = pn / g, hel = Math.floor(rt / rn);
  var en = [{ hel: 0, t: pt, n: pn }, { hel: 0, t: x.c * x.d, n: x.d * x.c }, { hel: 0, t: rt, n: rn }, { hel: 0, t: rt, n: rn }];
  if(rn !== 1 && hel > 0) en.push({ hel: hel, t: rt - hel * rn, n: rn });
  return '<div class="ovn-brak-rad ovn-div7-exempel brak-femled">' + div7Kedja({ typ: 'divBB', a: x.a, b: x.b, c: x.c, d: x.d, enheter: en }, true) + '</div>';
}
/* "HELTAL OCH BRÅK" (ur blad-k2-d2.js, provaBlandKedja, Joachim 2026-11-10): svaret exakt i blandad form; rätt värde i
   annan form underkänns med rättarens besked. Leden är frivilliga: ett ifyllt led rättas på värdet, och ett led som
   redan är svaret underkänns. ledEls = de synliga ledens .ak8-expr i ordning. */
function rk5Tom(s){ return String(s == null ? '' : s).replace(/[\s\u00a0\u202f]/g, '') === ''; }
function rk5Heltal(s){ var x = String(s == null ? '' : s).replace(/[\s\u00a0\u202f]/g, '').replace(/[\u2212\u2013\u2014]/g, '-'); return /^-?\d+$/.test(x) ? parseInt(x, 10) : NaN; }
function rk5ProvaBland(ledEls, helS, tS, nS, varde){
  var R = window.Likhetsrattare, v = varde.t / varde.n, fin = { k: 'br', t: varde.t, n: varde.n };
  var cellStatus = ledEls.map(function(){ return null; });
  var fyllda = ledEls.filter(function(e){ return [].some.call(e.querySelectorAll('input'), function(i){ return !rk5Tom(i.value); }); });
  var svarFylld = !rk5Tom(helS) || !rk5Tom(tS) || !rk5Tom(nS);
  if(!fyllda.length && !svarFylld) return { status: 'tom', ok: false, svarOk: false, mellanOk: true, cellStatus: cellStatus, orsak: null, besked: '' };
  var mellan = { ok: true, orsak: null };
  fyllda.forEach(function(c){
    var ok = Math.abs(R.mixedEval(c) - v) < 1e-9, o = ok ? null : 'fel';
    if(ok && R.finalStatus(R.finalForm(c), fin, 'blandad').status === 'ratt'){ ok = false; o = 'genvagLed'; }
    cellStatus[ledEls.indexOf(c)] = ok ? 'ok' : 'fel';
    if(!ok && mellan.ok) mellan = { ok: false, orsak: o };
  });
  var st;
  if(!svarFylld) st = { status: 'fel' };
  else if(rk5Tom(tS) && rk5Tom(nS)){
    var x = AK8_UI.pNum(helS);
    st = (isFinite(x) && Math.abs(x - v) < 1e-9) ? { status: 'form', orsak: 'blandad' } : { status: 'fel' };
  } else {
    var h = rk5Tom(helS) ? 0 : rk5Heltal(helS);
    st = isFinite(h) ? R.finalStatus(R.ffAv(h, rk5Heltal(tS), rk5Heltal(nS)), fin, 'blandad') : { status: 'fel' };
  }
  var svarOk = st.status === 'ratt', ok = svarOk && mellan.ok;
  var orsak = (!mellan.ok && mellan.orsak !== 'fel') ? mellan.orsak : (st.status === 'form' ? st.orsak : null);
  return { status: ok ? 'ratt' : 'fel', ok: ok, svarOk: svarOk, mellanOk: mellan.ok, cellStatus: cellStatus,
           orsak: orsak, besked: orsak ? R.formledBesked(orsak) : '' };
}
// "+ led"/"− led" i Heltal och bråk följer läget; ett gömt led ritas om tomt (ur blad-k2-d2.js).
function rk5Knappar(row){
  var alla = row.querySelectorAll('.ak8-ledwrap').length, extra = row.querySelectorAll('.ak8-ledwrap.ak8-extra').length;
  var mer = row.querySelector('[data-bmer]'), mindre = row.querySelector('[data-bmindre]');
  if(mer) mer.hidden = extra === 0;
  if(mindre) mindre.hidden = (alla - extra) === 0;
}
function rk5LedGom(row, w){
  var roll = w.querySelector('[data-r]').getAttribute('data-r'), tmp = document.createElement('span');
  tmp.innerHTML = AK8_UI.ledWrap(roll, 'ak8-extra');
  w.parentNode.replaceChild(tmp.firstChild, w);
  rk5Knappar(row);
}
/* ══ /BRÅK D5 ══ */
/* INDRAG PÅ FORTSÄTTNINGSRADEN (Joachim 2026-12-23, Bråk d1 Bråk på tallinjen: "a) [tallinjen] A = ▢" och under den
   "B = ▢"): rad.forts med rad.indrag får en tom kolumn lika bred som bokstavens (ingen .ovn-label, så omnumreringen och K-A inte
   ser den), och kedjan står i linje med raden ovanför. Utan rad.indrag
   som förut. */
var INDRAG_BOKSTAV = '\u0001indrag';
function lbl(b){ if(b === INDRAG_BOKSTAV) return '<span class="ovn-indrag" aria-hidden="true" style="flex:0 0 auto;min-width:28px;"></span>';   // bokstavskolumnens bredd (.ovn-label), ingen bokstav
  return b ? '<span class="ovn-label">' + b + ')</span>' : ''; }
/* EN TABELL UTAN RUTOR bär inget svar (Joachim 2026-11-28, procent moment 3 Blad 6 nr 9: "Månadspeng – Liam 400 kr,
   Ida 300 kr") — den hör till uppgiften som en figur och tar ingen bokstav. Med en formruta i matrisen: som förut. */
function tabellUtanRuta(r){
  return r.typ === 'tabell' && !!r.matris && !r.matris.some(function(rr){ return rr.some(function(c){ return c && typeof c === 'object'; }); });
}
/* TYPVALET (Joachim 2026-11-28, procent delkapitel 2 Problemlösning; KONVENTIONER "Typvalet"). Ett tillägg i valrutan,
   ingen ny komponent: "Vad söks?  andelen  delen  det hela" före svarsraden, och svarsraden ligger DOLD (som "+ led").
   Valrutan rättar direkt vid klicket: fel val blir rött och raden visas inte — eleven väljer igen; rätt val blir grönt,
   valet låses och raden visas. Det FÖRSTA valet avgör om typvalet räknas som rätt och är det som loggas (typvalets
   egen nod, tv.logg). En dold svarsrad räknas i nämnaren som obesvarad. Börja om nollställer valet och döljer raden.
   Data: rad.typval (på stegraden, bråkraden och formkedjan — valet efter deluppgiftens fråga, raden dold) eller
   grupp.typval (efter rubriken; alla gruppens rader dolda, också flerval, tecken och ringa in; utan rader bara valet).
   tv = { fraga (valets fråga), alt (alternativen), ratt (det rätta alternativet), logg?: nod, loggStore? }.
   Elevtexten (fraga, alt) står i bladets data. Utan typval ritas och rättas allt som förut. */
function typvalHtml(tv){
  return '<div class="ovn-typval"' + (tv.logg ? ' data-logg="' + tv.logg + '"' + (tv.loggStore ? ' data-logg-store="' + tv.loggStore + '"' : '') : '')
    + ' style="flex-basis:100%;display:flex;align-items:center;gap:14px;flex-wrap:wrap;">'
    + '<span class="ovn-text">' + tv.fraga + '</span>'
    + '<div class="valruta-grid ovn-typval-grid" data-typval="1" data-ratt="' + encodeURIComponent(tv.ratt) + '" data-flera="">'
    + tv.alt.map(function(a){ return '<button type="button" class="valruta-btn" data-val="' + encodeURIComponent(a) + '">' + a + '</button>'; }).join('')
    + '</div></div>';
}
function typvalDold(inner){ return '<div class="ovn-typval-dold" hidden style="flex-basis:100%;">' + inner + '</div>'; }
/* FRÅGAN PÅ EGEN RAD — MED BOKSTAVEN (KONVENTIONER: "a) b) bara vid deluppgifter, också de på raden"; Joachim
   2026-11-21). Rader vars fråga står på en egen rad ovanför rutorna (talföljd, beräkningsraden med avskrift, lucka,
   berakna) lade frågan i en ruta med full bredd — bokstaven blev ensam på raden ovanför. Nu står bokstaven och
   frågan i samma rad. Utan bokstav: frågan ritas exakt som förut. */
function fragaPaRaden(html, bokstav, fragaHtml){
  var l = bokstav ? lbl(bokstav) : '';
  if(!l || html.slice(-l.length) !== l) return html + '<span class="ovn-text" style="flex-basis:100%;">' + fragaHtml + '</span>';
  return html.slice(0, -l.length) + '<div style="flex-basis:100%;display:flex;align-items:baseline;gap:10px;">' + l
    + '<span class="ovn-text">' + fragaHtml + '</span></div>';
}
/* ── TILLÄGG 2026-11-21 (order "Tolka och teckna uttryck", Joachims beslut (a)–(g) + avskriftsrutan).
   Alla är FRIVILLIGA: utan sin flagga i bladets data ritas och rättas varje rad exakt som förut. ── */
// (b, c) EN UTTRYCKSRUTA i en radtyp som annars tar tal (talföljd, tallinje): samma data-uttryck-rättning
// som radtypen 'uttryck' (jamforFler — likvärdiga uttryck godkänns). svar = facit, accept = fler former.
function uttrycksRuta(svar, accept, vars, halv, klass, stil){
  var acc = (accept || [svar]).join('|');
  return '<input class="ovn-in' + (klass ? ' ' + klass : '') + '" data-uttryck="' + encodeURIComponent(acc)
    + '" data-kp="uttryck" data-vars="' + (vars || 'x') + '" data-visa="' + minusUt(svar) + '"'
    + (halv ? ' data-halv="1"' : '') + (stil ? ' style="' + stil + '"' : '') + ' inputmode="text" autocomplete="off">';
}
// (f) TECKNET ½ som 1/2, bara i en ruta som bär data-halv: "½x" = (1/2)x, "3½" = (3 + 1/2).
function halvUt(v){ return String(v).replace(/(\d+)\s*½/g, '($1+1/2)').replace(/½/g, '(1/2)'); }
// (e) RADENS EGEN NOD: rad.logg (+ rad.loggStore, annars gruppens) läggs på radens yttersta element. Loggningen
// söker redan närmaste data-logg — raden först, gruppen sedan — så a-delen kan mata en nod och b-delen en annan.
function radMedLogg(radHtml, rad, grupp){
  if(!rad.logg || !/^<div[\s>]/.test(radHtml)) return radHtml;
  var forsta = radHtml.slice(0, radHtml.indexOf('>') + 1);
  if(/ data-logg=/.test(forsta)) return radHtml;                       // raden bär redan sin nod (problem)
  var store = rad.loggStore || grupp.loggStore;
  return '<div data-logg="' + rad.logg + '"' + (store ? ' data-logg-store="' + store + '"' : '') + radHtml.slice(4);
}
/* BLADETS BOKSTÄVER (TILLÄGG, Joachim 2026-11-21: knappsatsen visar bladets egna bokstäver, ur bladets data).
   Bokstäverna i facit för de rutor eleven SKRIVER i (uttryck, talföljd, tallinje, lucka …) — inte valrutor,
   val och flerval, där eleven klickar, och inte figurer. Ordning: första förekomst. Används av sidan med
   AK8_UI.keypadBokstaver; ett blad som inte frågas efter sina bokstäver påverkas inte. */
function bladBokstaver(blad){
  var ut = [], KLICK = { valruta: 1, paraihop: 1, val: 1, flerval: 1, svgfigur: 1, figur: 1, tecken: 1 };
  function ta(t){ (String(t == null ? '' : t).match(/[a-zåäö]/g) || []).forEach(function(c){ if(ut.indexOf(c) < 0) ut.push(c); }); }
  ((blad && blad.grupper) || []).forEach(function(gr){ (gr.rader || []).forEach(function(r){
    if(KLICK[r.typ]) return;
    // Svaret kan vara en lista med en uttrycksruta som lucka ({ uttryck }, 2026-12-01): uttryckets bokstäver.
    ta(r.vars); [].concat(r.svar == null ? [] : r.svar).forEach(function(x){ ta(x && typeof x === 'object' ? x.uttryck : x); });
    (r.accept || []).forEach(ta); (r.facit || []).forEach(ta);
    (r.enhetsbyte || []).forEach(ta);   // stegradens enhetsbyte: enheternas bokstäver (m, k för m och km)
    (r.rutor || []).forEach(function(x){ ta(x.svar); (x.accept || []).forEach(ta); });
  }); });
  return ut.join('');
}
// Ett ensamt tal (heltal eller decimaltal, ev. negativt) — inget räknetecken, ingen bokstav.
function ensamtTal(t){ return /^\s*[−-]?\s*\d+(?:[.,]\d+)?\s*$/.test(String(t == null ? '' : t)); }
/* DELVIS UTRÄKNAT (KONVENTIONER §3, Joachim 2026-11-22): där facit är ett TECKNAT TALUTTRYCK (inga bokstäver,
   inte ett ensamt tal) godtas den tecknade formen med termer och faktorer i valfri ordning ("2·8 + 4·10",
   "10·4 + 8·2" för "4·10 + 2·8"). Ett svar som har samma värde men där en operation ur facit är uträknad
   underkänns — helt ("56") eller delvis ("40 + 16", "4·10 + 16"). Uträknad = färre räkneoperationer än facit,
   eller ett tal som inte står i facit. Annan likvärdig form med facits egna tal godtas som förut ("2·2·9" bland
   faktoriseringarna av 36). Facit med bokstäver berörs inte. */
function taluttryck(t){ t = String(t == null ? '' : t); return !/[a-zåäö]/i.test(t) && !ensamtTal(t) && /\d/.test(t); }
function rakneOperationer(t){
  var s = String(t).replace(/\s/g, '').replace(/−/g, '-').replace(/[x×*]/gi, '·');
  return (s.match(/[+·\/:]/g) || []).length + (s.match(/[\d)]-/g) || []).length + (s.match(/[\d)]\(|\)\d/g) || []).length;
}
function uttryckTalen(t){
  return (String(t).replace(/(\d)\s+(?=\d)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []).map(function(x){ return parseFloat(x.replace(',', '.')); });
}
/* EN FAKTORISERING HAR INGEN FAKTOR 1 (KONVENTIONER §3, Joachim 2026-11-22): där facit är en produkt av tal
   ("6·6", "2·2·2·7") är talet självt gånger 1 den triviala formen, inte en faktorisering — "1·36" och "36·1"
   underkänns. Skälet är avsiktligt detta (talet självt / 1 är ingen faktorisering), inte att 36 saknas i facit. */
function trivialFaktorisering(svar, godkanda){
  function produkt(t){ var s = String(t).replace(/\s/g, '').replace(/[x×*]/gi, '·'); return /^\d+(?:[.,]\d+)?(?:·\d+(?:[.,]\d+)?)+$/.test(s) ? s : null; }
  if(!godkanda.some(produkt)) return false;
  var s = produkt(svar); if(!s) return false;
  var f = s.split('·').map(function(x){ return parseFloat(x.replace(',', '.')); });
  var varde = f.reduce(function(a, b){ return a * b; }, 1);
  return f.some(function(x){ return x === 1 || x === varde; });
}
function utraknat(svar, godkanda){
  var tal = godkanda.filter(taluttryck);
  if(!tal.length) return false;
  var utanParentes = String(svar).replace(/\(([^()+\-−]*)\)/g, '$1');      // (4·10) + (2·8) → 4·10 + 2·8
  if(jamforForm(utanParentes, tal)) return false;                                // den tecknade formen, valfri ordning
  if(rakneOperationer(svar) < Math.min.apply(null, tal.map(rakneOperationer))) return true;
  var finns = {}; tal.forEach(function(g){ uttryckTalen(g).forEach(function(x){ finns[x] = 1; }); });
  return uttryckTalen(svar).some(function(x){ return !finns[x]; });
}
// Visa ett tal med snyggt minustecken (− = U+2212) och decimalkomma
function visaTal(t){
  var s = String(t).replace('.', ',');
  return s.replace(/^-/, '\u2212');
}
// FAS2 (omskrivning till sjuan): en 'enkel'-uppgift som SUBTRAHERAR ett negativt tal (a − (−b) = a + b)
// får en omskrivningscell före svaret. Kravet bärs av UTTRYCKET (samma regex som åttans blad-ak8-d2 +
// drillen), tvåvägs: 8 − (−6) får cell, −12 + (−8) får ingen (inget dubbelminus).
function harDubbelMinus(fraga){ return /[−–-]\s*\(\s*[−–-]/.test(String(fraga)); }
// Värde-utvärderare (+ − · / parenteser, unärt minus, alla minus-varianter) — ingen eval. Omskrivningen
// rättas på VÄRDE, så en giltig men annorlunda skriven form ('8 + 6', '14') godtas. Speglar blad-ak8-d2.
function evalUttryck(str){
  var s = String(str).replace(/[−–—]/g,'-').replace(/[·×]/g,'*').replace(/[÷:]/g,'/')   /* : = division (K-H2) */.replace(/,/g,'.').replace(/\s+/g,'');
  if(s === '' || !/^[-+*/().0-9]+$/.test(s)) return NaN;
  var i = 0;
  function expr(){ var v = term(); while(s[i]==='+'||s[i]==='-'){ var o=s[i++]; var t=term(); v = o==='+'?v+t:v-t; } return v; }
  // IMPLICIT MULTIPLIKATION före en parentes: 4(8 + 12) är 4 · (8 + 12). Insättningen i ett
  // uttryck med parentes (Lina, d3 del 2) skrivs så, och utan regeln blev ledet NaN — alltid fel.
  function term(){ var v = factor(); while(s[i]==='*'||s[i]==='/'||s[i]==='('){ var o = s[i]==='(' ? '*' : s[i++]; var f=factor(); v = o==='*'?v*f:v/f; } return v; }
  function factor(){ if(s[i]==='+'){ i++; return factor(); } if(s[i]==='-'){ i++; return -factor(); }
    if(s[i]==='('){ i++; var v=expr(); if(s[i]===')') i++; return v; }
    var m = /^[0-9]*\.?[0-9]+/.exec(s.slice(i)); if(!m) return NaN; i += m[0].length; return parseFloat(m[0]); }
  var r = expr(); return i === s.length ? r : NaN;
}
// Kanonisk omskrivning för facit-visning: slår ihop yttre operator med inre tecken, tar bort parentesen.
function skrivOm(f){ return String(f).replace(/([+−–-])\s*\(\s*([+−–-]?)\s*([0-9]+(?:[.,][0-9]+)?)\s*\)/g,
  function(m, yttre, inre, tal){ var neg = (/[−–-]/.test(yttre)) !== (/[−–-]/.test(inre)); return (neg ? ' − ' : ' + ') + tal; }).replace(/\s*=\s*$/,'').replace(/\s{2,}/g,' ').trim(); }
// (hjälpare ur k1-d10/k3-d7, flyttade till kärnan 2026-09-19)
// Fritext ELLER uttryck/tal mot lista av godkända varianter: ·/x/* och komma/punkt normaliseras. Skild från
// jamforText (d1: ordsvar — tar bort skiljetecken, rör inte x som är variabel). Två funktioner, två namn.
function jamforFritext(a, godkanda){
  if(a == null) return false;
  function norm(x){
    return String(x).toLowerCase()
      .replace(/[x×*]/g, '·')
      .replace(/\s/g, '')
      .replace(/,/g, '.');
  }
  var na = norm(a);
  if(na === '') return false;
  for(var i = 0; i < godkanda.length; i++){
    if(na === norm(godkanda[i])) return true;
  }
  return false;
}
// Utvärderar ett aritmetiskt uttryck (·/× → *, − → -, , → .) säkert.
// Returnerar talet, eller null om uttrycket är ogiltigt/otillåtet.
function prioEval(uttryck){
  if(uttryck == null) return null;
  var e = String(uttryck)
    .replace(/[x×]/g, '*')
    .replace(/:/g, '/')                       // : = division (K-H2)
    .replace(/\u00b7/g, '*')
    .replace(/\u2212/g, '-')
    .replace(/\s/g, '')
    .replace(/,/g, '.');
  if(e === '') return null;
  if(!/^[-+*/().\d]+$/.test(e)) return null;
  try{
    var v = Function('"use strict";return (' + e + ')')();
    if(typeof v !== 'number' || !isFinite(v)) return null;
    return Math.round(v * 1e6) / 1e6;
  }catch(err){ return null; }
}
// UNIONEN av alla tio bladens tabeller (drift samlad 2026-09-19): nya synonymer läggs HÄR, inte per blad.
// Utanför jamforEnhet sedan 2026-10-10 så att enhetsbytet (nedan) läser samma synonymer.
var ENHET_ALIAS = {
  'sek':'s', 'sekund':'s', 'sekunder':'s',
  'kr':'kr', 'kronor':'kr', 'krona':'kr',
  'meter':'m', 'metrar':'m',
  'kilometer':'km',
  'centimeter':'cm',
  'pase':'påsar', 'påse':'påsar', 'pasar':'påsar', 'påsarna':'påsar',
  'flaska':'flaskor', 'flaskorna':'flaskor',
  'mugg':'muggar', 'muggarna':'muggar',
  'ask':'askar', 'askarna':'askar',
  'liter':'l',
  'mil':'mil',
  'styck':'st', 'stycken':'st'
};
function jamforEnhet(a, b){
  // Enhet rättas flexibelt: utan mellanslag och punkt, gemener, och förkortning och hela ordet för
  // SAMMA enhet godtas åt båda håll (Joachim 2026-12-08): kg/kilogram, m/meter, h/timmar, min/minuter,
  // l/liter, st/stycken, kr/kronor … Båda leden läses till sin kortform genom ENHET_ALIAS och
  // ENHET_ALIAS_SKALA (samma tabeller som enhetsbytet) och jämförs sedan. En annan enhet (km för m) är fel
  // här; den godtas bara i enhetsbytet, där talet räknas om.
  if(a == null) return false;
  function kort(x){
    var t = String(x).toLowerCase().replace(/\./g,'').replace(/\s/g,'');
    return ENHET_ALIAS[t] || ENHET_ALIAS_SKALA[t] || t;
  }
  var na = kort(a);
  return na !== '' && na === kort(b);
}
/* ENHETSBYTE (k1 d10, Joachims beslut 2026-10-10). I ett lästal godtas varje riktig enhet med rätt
   värde: Elsas 4 800 m och 4,8 km är samma svar. Svar och enhet rättas då som ETT PAR — talet räknat
   om till facitets enhet ska ge facit. "4,8 m" fälls: talet stämmer inte med sin enhet. Bara storheter
   med en känd skala byts; antal (muggar, askar) har ingen annan enhet och rättas som förut.
   Opt-in per rad (rad.enhetsbyte → data-enhetsbyte på .prob-rad). */
var ENHET_SKALA = {
  'längd': { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000, mil: 10000 },
  tid:     { s: 1, min: 60, h: 3600 },
  pengar:  { 'öre': 0.01, kr: 1 },
  volym:   { ml: 0.001, cl: 0.01, dl: 0.1, l: 1 },
  massa:   { g: 0.001, hg: 0.1, kg: 1, ton: 1000 }
};
var ENHET_ALIAS_SKALA = { 'millimeter':'mm', 'decimeter':'dm', 'minut':'min', 'minuter':'min',
  'timme':'h', 'timmar':'h', 'tim':'h', 'milliliter':'ml', 'centiliter':'cl', 'deciliter':'dl',
  'gram':'g', 'hekto':'hg', 'kilo':'kg', 'kilogram':'kg' };
function enhetSkala(e){
  var n = String(e == null ? '' : e).toLowerCase().replace(/\./g, '').replace(/\s/g, '');
  n = ENHET_ALIAS[n] || ENHET_ALIAS_SKALA[n] || n;
  for(var st in ENHET_SKALA) if(ENHET_SKALA[st][n] !== undefined) return { storhet: st, skala: ENHET_SKALA[st][n] };
  return null;
}
function enhetsPar(tal, enhet, facitTal, facitEnhet){
  var a = enhetSkala(enhet), b = enhetSkala(facitEnhet), v = AK8_UI.pNum(tal);
  if(!a || !b || a.storhet !== b.storhet || isNaN(v)) return false;
  var mal = facitTal * b.skala;
  return Math.abs(v * a.skala - mal) <= 1e-9 * Math.max(1, Math.abs(mal));
}

// ============================================================
// KONFETTI – när eleven får alla rätt
// ============================================================
function visaKonfetti(){
  // Plocka bort eventuell gammal konfetti
  var gammal = document.querySelector('.konfetti-lager');
  if(gammal) gammal.remove();
  var lager = document.createElement('div');
  lager.className = 'konfetti-lager';
  document.body.appendChild(lager);
  var färger = ['#16a34a','#dc2626','#f59e0b','#3b82f6','#a855f7','#ec4899','#06b6d4'];
  var antal = 80;
  for(var i = 0; i < antal; i++){
    var b = document.createElement('span');
    b.className = 'konfetti';
    b.style.left = (Math.random() * 100) + 'vw';
    b.style.background = färger[Math.floor(Math.random() * färger.length)];
    var duration = 2.5 + Math.random() * 2; // 2,5–4,5 sek
    var delay = Math.random() * 0.8;        // upp till 0,8 sek försening
    b.style.animationDuration = duration + 's';
    b.style.animationDelay = delay + 's';
    b.style.width = (6 + Math.random() * 8) + 'px';
    b.style.height = (10 + Math.random() * 8) + 'px';
    lager.appendChild(b);
  }
  // Städa upp efter att allt fallit klart
  setTimeout(function(){ if(lager.parentNode) lager.remove(); }, 6000);
}

// ── RADTYP 'uppstallning' (order 2026-10-07 "Uppställningen i datorn, även i öva") ──────────────
// En uppställning per deluppgift, ritad och rättad av Metodträningens yta
// (js/motor/metod/uppstallning-yta.js) — samma funktioner som ramen använder, inte en kopia.
// Kärnan bygger bara uppgiften ur radens data; ytan ritar och markerar varje svarsruta.
//   {typ:'uppstallning', metod:'mult', vansterText:'6,24 · 2 =', svar:12.48}
// Sidan laddar uppstallning-yta.js + uppstallning.css. Saknas ytan, eller går talen inte att
// ställa upp (multiplikator med tre siffror), kastar bladHTML ett fel — ingen tyst återgång.
function uppstUppgift(rad){
  if((rad.metod || 'mult') !== 'mult') return null;
  var m = String(rad.vansterText).replace(/\s/g, '').replace(/=$/, '').match(/^(\d+(?:,\d+)?)[·*](\d+(?:,\d+)?)$/);
  if(!m) return null;
  function mant(s){ return parseInt(s.replace(',', ''), 10); }
  function decs(s){ var i = s.indexOf(','); return i < 0 ? 0 : s.length - i - 1; }
  var a = m[1], b = m[2], mm = mant(a), dm = mant(b), dec = decs(a), dDec = decs(b), ans = mm * dm;
  if(dm >= 100) return null;
  // Samma form som ramens genTask (metod-mult.js) — ytan ritar efter den.
  if(dm < 10 && !dDec){
    if(!dec) return { kind:'enkel', mDisplay:a, d:dm, answer:ans };
    return { kind:'decimal', mDisplay:a, dec:dec, d:dm, answerIntStr:String(ans), answerValue:rad.svar };
  }
  return { kind:'tva', mDisplay:a, dDisplay:b, d:dm, ones:dm % 10, tens:Math.floor(dm / 10),
           p1:mm * (dm % 10), p2:mm * Math.floor(dm / 10), answer:ans,
           answerDisplay:(dec + dDec) ? String(rad.svar).replace('.', ',') : String(ans), answerValue:rad.svar };
}

function bladHTML(blad){
  var html = '<div class="ovn-sheet">'
    + '<h2>' + blad.titel + '</h2>'
    + (blad.intro ? '<p class="ovn-intro">' + blad.intro + '</p>' : '');

  if(blad.exempel){
    html += '<div class="ovn-exempel">' + blad.exempel + '</div>';
  }

  if(blad.stegvis){
    html += '<div class="steg-nav" data-stegnav>'
      + '<button type="button" class="steg-btn" data-steg="prev" disabled>← Föregående</button>'
      + '<span class="steg-info" data-steg-info>Avsnitt 1 av ' + blad.grupper.length + '</span>'
      + '<button type="button" class="steg-btn" data-steg="next">Nästa avsnitt →</button>'
      + '</div>';
  }

  var radNummer = 0, bokstavNr = 0;   // bokstavNr: deluppgifternas bokstäver (fortsättningsrader och figurer tar ingen)
  /* PRISLISTERADEN (blad.remsa, Joachim 2026-11-24 — förslaget "prislistan på en rad som följer med"): { varor:
     [[namn, pris], …], tom: sista uppgiften som använder listan, text: valfri rad under }. Listan står på EN rad
     överst och stannar under toppmenyn (position:sticky) medan eleven rullar genom uppgifterna 1–tom; efter den
     följer den inte med. Raden och uppgifterna 1–tom ligger i en gemensam yta (.ovn-remsa-omr) som håller den.
     Utan blad.remsa ritas bladet exakt som förut. Formgivning: karna-b-grund.css. */
  var _remsa = blad.remsa && blad.remsa.varor && blad.remsa.varor.length ? blad.remsa : null;
  var _remsaTom = _remsa ? Math.max(1, Math.min(_remsa.tom || blad.grupper.length, blad.grupper.length)) : 0;
  blad.grupper.forEach(function(grupp, gi){
    if(_remsa && gi === 0){
      html += '<div class="ovn-remsa-omr"><div class="ovn-remsa" role="note"><span class="ovn-remsa-rub">' + REMSA_TEXT.rubrik.etikett + '</span>'
        + _remsa.varor.map(function(v){ return '<span class="ovn-remsa-lapp">' + v[0] + '<b>' + v[1] + '</b></span>'; }).join('')
        + '</div>' + (_remsa.text ? '<div class="ovn-remsa-text">' + _remsa.text + '</div>' : '');
    }
    // data-logg (valfritt) märker en grupp vars besvarade rutor ska matas till mastery.
    // Utan data-logg loggas ingenting (opt-in) — de fyra äldre bladen rörs inte.
    // loggarEj: gruppen loggar INTE, och skälet står i markupen. En frånvaro säger inget —
    // den som läser ska se att det är ett beslut, inte något någon glömt (Joachim 2026-09-30).
    html += '<div class="ovn-grupp"' + (grupp.logg ? ' data-logg="' + grupp.logg + '"' : '') + (grupp.loggStore ? ' data-logg-store="' + grupp.loggStore + '"' : '') + (grupp.loggarEj ? ' data-loggar-ej="' + grupp.loggarEj + '"' : '')
      /* Mellanledskravet ur DATAN, inte ur rubriktexten: verktyg/mellanled-grind.js läser det
         här. En omformulerad rubrik ändrar då ingenting. */
      + (grupp.mellanled ? ' data-mellanled="' + grupp.mellanled + '"' : '') + '>';
    /* RUBRIKEN får bråkregeln men INTE minusregeln: rubriker är fri text, och ett tankstreck
       som skiljer två satser ("Förenkla uttrycket – visa mellanled") ska inte bli ett minustecken. */
    // foljdUt: en talföljd i rubriken (tabbtecken mellan talen) får talföljdens mellanrum; utan tabb som förut.
    html += '<div class="ovn-grupp-rubrik">' + (gi+1) + '. ' + foljdUt(brakUt(grupp.rubrik)) + '</div>';
    /* MENINGAR UNDER RUBRIKEN (TILLÄGG 2026-11-27, procent moment 4 Blad 6 nr 2 och 5): uppgiftens rader som står
       under rubriken i klartexten ("Pella: …", "Jacka A: …"), en per rad, som matematik (bråken staplade) — samma
       utseende som para ihops meningar. Utan grupp.meningar som förut. */
    if(grupp.meningar) html += '<div class="ovn-text ovn-meningar" style="line-height:1.8;margin:2px 0 8px;">' + grupp.meningar.map(matteUt).join('<br>') + '</div>';
    // BRÅK D7 (2026-12-24): metodexemplet överst, färdigräknat, utan bokstav. Utan grupp.divExempel som förut.
    if(grupp.divExempel) html += div7Exempel(grupp.divExempel);
    // EN DELUPPGIFT = INGEN BOKSTAV. "a)" finns för att man ska kunna säga "tal 4 b"; har gruppen
    // bara en uppgift finns inget att skilja, och bokstaven blir en etikett utan funktion
    // (Joachims granskning 2026-10-04). Figurrader bär inget svar och räknas inte med.
    /* FORTSÄTTNINGSRADEN (rad.forts, TILLÄGG Joachim 2026-11-30, Mönster steg 2 och 3): raden hör till deluppgiften
       före — "Differens: ▢ ▢ ▢ ▢" under "Antal platser: ▢ …", "Stämmer det? A. Ja B. Nej" under "2n + 9 ger: ▢ ▢ ▢" —
       och tar ingen egen bokstav. Den räknas inte som en deluppgift. Utan rad.forts som förut. */
    var _delar = grupp.rader.filter(function(r){ return r.typ !== 'figur' && r.typ !== 'svgfigur' && !tabellUtanRuta(r) && !r.forts; }).length;
    // TYPVALET PÅ GRUPPEN: valet efter rubriken, gruppens rader dolda tills valet är rätt.
    if(grupp.typval) html += '<div class="ovn-rad ovn-typval-rad">' + typvalHtml(grupp.typval) + '</div><div class="ovn-typval-dold" hidden>';
    grupp.rader.forEach(function(rad){
      var _radStart = html.length;
      radHTML(rad);
      if(rad.logg) html = html.slice(0, _radStart) + radMedLogg(html.slice(_radStart), rad, grupp);   // (e)
    });
    if(grupp.typval) html += '</div>';
    function radHTML(rad){
      // En figurrad bär inget svar — den hör till uppgiften och ska inte ta en bokstav, annars
      // hoppar deluppgifterna över a) varje gång en figur står först.
      if(rad.typ !== 'figur') radNummer++;
      /* Bokstaven räknas för sig (2026-12-04, k1 d6 blad 1.1 nr 5): en fortsättningsrad MITT i gruppen ("Rätt svar: ▢"
         under a), före b)) tar ingen bokstav och flyttar inte heller nästa — förr blev nästa deluppgift c). */
      if(rad.typ !== 'figur' && !rad.forts) bokstavNr++;
      var bokstav = _delar <= 1 || rad.forts ? '' : String.fromCharCode(96 + ((bokstavNr - 1) % 26) + 1); // a, b, c...
      if(rad.forts && rad.indrag && _delar > 1) bokstav = INDRAG_BOKSTAV;   // osynlig bokstav (lbl)
      // (radtyper ur k1-d10/k3-d7 — plugg till prov — flyttade till kärnan 2026-09-19; kolliderande namn omdöpta)
      /* FAKTORPARET (TILLÄGG, Joachim 2026-12-07, k1 d1 "Faktorisera talet i två faktorer": "15 = ▢ · ▢"): rad.par ger
         två rutor med gångertecknet emellan. Alla par godtas utom 1 · n (samma regel som faktorträdet): båda faktorerna
         är heltal minst 2 och produkten är talet. Paret rättas som en enhet (båda rutorna får samma utslag) och loggar en
         gång (data-logg-rad). Facit (rad.visa, parens lista ur facit) står efter den andra rutan; listan bor på raden
         (data-parvisa), inte i rutan, för rutan bär ett tal och inte listan. Utan rad.par som förut. */
      if(rad.typ === 'faktor' && rad.par){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '" data-logg-rad="1" data-parvisa="' + (rad.visa || '') + '">';
        html += lbl(bokstav);
        html += '<span class="ovn-text ovn-num">' + rad.tal + ' =</span>';
        html += '<input class="ovn-in" data-faktorpar="' + rad.tal + '" data-parpos="0" inputmode="numeric" autocomplete="off">';
        html += '<span class="ovn-text ovn-num">·</span>';
        html += '<input class="ovn-in" data-faktorpar="' + rad.tal + '" data-parpos="1" inputmode="numeric" autocomplete="off">';
        html += '</div>';
        return;
      }
      /* FAKTORTRÄDET (TILLÄGG, Joachim 2026-12-07, k1 d1 "Primtalsfaktorisera. Gör faktorträdet."): repetitionsprovets
         komponent (js/repprov/faktortrad.js, window.Faktortrad) oförändrad. Platsen ritas här; bygg_blad monterar trädet,
         och Kontrollera rättar det med komponentens egen regel (Faktortrad.ratta: varje uppdelning stämmer, 1 · n och 1
         som primtal är fel). Ett tomt träd räknas i nämnaren som obesvarat. Facit: rad.visa. */
      if(rad.typ === 'faktortrad'){
        html += '<div class="ovn-rad ovn-ft-rad" data-rad="' + radNummer + '" style="flex-wrap:wrap;align-items:flex-start;">';
        html += lbl(bokstav);
        html += '<div class="ovn-ftrad" data-ftrad="' + rad.tal + '" data-visa="' + (rad.visa || '') + '"></div>';
        html += '</div>';
        return;
      }
      if(rad.typ === 'faktor'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '"'
        + (rad.mellanled === 'nej' ? ' data-mellanled-nej="1"' : '') + '>';
        html += lbl(bokstav);
        html += '<span class="ovn-text ovn-num">' + rad.tal + ' =</span>';
        html += '<input class="ovn-in bred" data-faktor="' + rad.tal + '" data-antal="' + rad.antal
          + '" inputmode="text" autocomplete="off">';   // platshållare: ledning, ej exempel (facit-läcka borttagen)
        html += '</div>';
        return;
      }
      // FORKLARA: fritextsvar, ingen rätt/fel – visar facit vid kontroll
      if(rad.typ === 'forklara'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '" style="flex-direction:column;align-items:stretch;gap:8px;">';
        html += '<textarea class="prob-kladd" data-forklara="' + encodeURIComponent(rad.facit)
          + '" rows="3"></textarea>';
        html += '</div>';
        return;
      }
      // BRAKTEXT: visa bråk grafiskt (ev. med heltal framför), elev skriver decimalform
      if(rad.typ === 'brakText'){
        html += '<div class="ovn-brak-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        if(rad.heltal){
          html += '<span class="ovn-text ovn-num" style="font-size:22px;margin-right:2px;">' + rad.heltal + '</span>';
        }
        html += '<span class="ovn-brak">';
        html += '<span class="ovn-brak-taljare">' + rad.taljare + '</span>';
        html += '<span class="ovn-brak-strecket"></span>';
        html += '<span class="ovn-brak-namnare">' + rad.namnare + '</span>';
        html += '</span>';
        html += '<span class="ovn-text">=</span>';
        var acc = (rad.accept || [rad.svar]).join('|');
        html += '<input class="ovn-in" data-fritext="' + encodeURIComponent(acc)
          + '" data-visa="' + rad.svar + '" inputmode="decimal" autocomplete="off">';
        html += '</div>';
        return;
      }
      // BRÅKSVAR (staplat): talet visas, eleven skriver bråket i en STAPLAD ruta — täljare över
      // nämnare (K-H gäller svaret också, inte bara det som visas). Godkända former är datans:
      // accept: ['6/100','3/50']. Varje ruta rättas för sig mot paren (flerruts-regeln).
      // Order 2026-10-09 (k1 d10 Bråk 4). Radtypen ersätter fritext med snedstreck.
      if(rad.typ === 'brakSvarB'){
        var _bpar = (rad.accept || [rad.svar]).join('|');
        html += '<div class="ovn-brak-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        html += '<span class="ovn-text ovn-num">' + rad.fraga + '</span>';
        html += '<span class="ovn-text">=</span>';
        html += '<span class="ovn-brak brak-svar-frak">'
          + '<input class="ovn-in brak-cell" data-brakpar="' + encodeURIComponent(_bpar) + '" data-brakdel="t" data-visa="' + rad.svar + '" inputmode="numeric" autocomplete="off" aria-label="täljare">'
          + '<span class="ovn-brak-strecket"></span>'
          + '<input class="ovn-in brak-cell" data-brakpar="' + encodeURIComponent(_bpar) + '" data-brakdel="n" data-visa="' + rad.svar + '" inputmode="numeric" autocomplete="off" aria-label="nämnare">'
          + '</span>';
        html += '</div>';
        return;
      }
      /* ══ BRÅK D5 (2026-12-23): BRÅKSVARSRADEN (brakSvar) — se brak5Rutor. Klassen ovn-brak5 (inte brak-svar-rad: mellanled-grind
         läser den klassen som "Skriv som bråk" med eget led). Raden bär facit (data-hel, data-t, data-n, data-facit). ══ */
      if(rad.typ === 'brakSvar'){
        var _b5 = rad.svar, _b5a = ' data-hel="' + _b5.hel + '" data-t="' + _b5.t + '" data-n="' + _b5.n + '" data-facit="' + brak5Text(_b5) + '"';
        var _b5eq = '<span class="ovn-text femled-eq">=</span>', _b5en = rad.enhet ? '<span class="ovn-text brak5-enhet">' + rad.enhet + '</span>' : '';
        if(rad.steg){
          // FEMLEDAD UPPSTÄLLNING (blad-k2-d5.js): uppgift = (t · f)/(n · f) … = nt/L … = sammanslaget = svaret. Ett bråk som redan
          // har den gemensamma nämnaren förlängs inte (f = 1) och står kvar. Tre termer: tätare (femled-tre). Mellanledet krävs.
          var _s5 = rad.steg, _tm5 = function(del){ return _s5.termer.map(function(x){ return (x.op ? brak5Op(x.op) : '') + del(x); }).join(''); };
          html += '<div class="ovn-brak-rad ovn-brak5 brak-femled' + (_s5.termer.length > 2 ? ' femled-tre' : '') + '" data-rad="' + radNummer + '" data-mellanled="kravt"' + _b5a + '>' + lbl(bokstav)
            + '<span class="femled-grp">' + _tm5(function(x){ return brak5Staplat(x.t, x.n); }) + '</span>' + _b5eq
            + '<span class="femled-grp">' + _tm5(function(x){ return x.f === 1 ? brak5Staplat(x.t, x.n) : brak5Prod(x.t, x.f, x.n); }) + '</span>' + _b5eq
            + '<span class="femled-grp">' + _tm5(function(x){ return brak5Steg(x.nt, _s5.L); }) + '</span>' + _b5eq
            + '<span class="femled-grp">' + brak5Steg(_s5.kombT, _s5.kombN) + '</span>' + _b5eq
            + '<span class="femled-grp">' + brak5Rutor(_b5) + '</span>' + _b5en + '</div>';
          return;
        }
        html += '<div class="ovn-brak-rad ovn-brak5' + (rad.lucka ? ' brak5-lucka' : rad.fraga ? ' brak-fragerad' : '') + '" data-rad="' + radNummer + '"' + (rad.lucka ? ' data-hela="1"' : '') + _b5a + '>' + lbl(bokstav);
        if(rad.lucka) html += brak5Rutor(_b5, true) + '<span class="ovn-text ovn-num">' + matteUt(rad.lucka) + '</span>';
        else if(rad.fraga) html += '<span class="ovn-text brak-fragetext">' + matteUt(rad.fraga) + '</span><span class="brak-svarlabel">' + BRAK5_TEXT.svar + '</span>' + brak5Rutor(_b5) + _b5en;
        else if(rad.uttryck) html += '<span class="ovn-text ovn-num">' + matteUt(rad.uttryck) + '</span>' + _b5eq + brak5Rutor(_b5) + _b5en;
        else html += '<span class="brak-svarlabel">' + BRAK5_TEXT.svar + '</span>' + brak5Rutor(_b5) + _b5en;
        html += '</div>';
        return;
      }
      /* ══ BRÅK D6 (2026-12-23, "Bygg om Bråk d6 i k1-formatet"): DAGENS D6-RADER (ur blad-k2-d6.js), flyttade hit bredvid
         d5:s bråksvarsrad och med samma klass (ovn-brak5) och samma rättning: uppställningens rutor på värdet (evalArith),
         var och en räknas, en tom ruta färgas inte; svaret är EN enhet, exakt (provaBrak5: heltal, täljare och nämnare var
         för sig, så att 6/15 underkänns där 2/5 krävs), EN evidens på gruppens löv. Mellanledet som i dag:
           mulHeltal    h · t/n = (h · t)/n = (ht)/n = svaret
           mulBrak      t1/n1 · t2/n2 (rad.ord 'av': "av") = (t1 · t2)/(n1 · n2) = (t1t2)/(n1n2) = svaret
           mulAndel     t/n av N = (t · N)/n = (tN)/n = svaret (ett heltal: svarets heltalsruta)
           mulEkvation  "6/7 · x = 1   x = ▢" (x i enklaste form, över 1 i blandad form)
         Raden bär facit (data-hel, data-t, data-n, data-facit) och kravet på mellanled (data-mellanled, mellanled-grind). ══ */
      /* ══ BRÅK D7 (2026-12-24): DAGENS D7-RADER (divBH, divHB, divBB), se div7Kedja. Raden bär facit (hela uträkningen,
         data-facit-html) och kravet på mellanled (data-mellanled, mellanled-grind). ══ */
      if(rad.typ === 'divBH' || rad.typ === 'divHB' || rad.typ === 'divBB'){
        html += '<div class="ovn-brak-rad ovn-div7 brak-femled' + (rad.typ === 'divBB' ? ' div7-femsteg' : '') + '" data-rad="' + radNummer + '" data-mellanled="kravt"'
          + ' data-facit-html="' + encodeURIComponent(div7Kedja(rad, true)) + '">' + lbl(bokstav) + div7Kedja(rad, false) + '</div>';
        return;
      }
      if(rad.typ === 'mulHeltal' || rad.typ === 'mulBrak' || rad.typ === 'mulAndel' || rad.typ === 'mulEkvation'){
        var _m6 = rad.svar, _m6eq = '<span class="ovn-text femled-eq">=</span>';
        var _m6a = ' data-hel="' + _m6.hel + '" data-t="' + _m6.t + '" data-n="' + _m6.n + '" data-facit="' + brak5Text(_m6) + '"';
        if(rad.typ === 'mulEkvation'){
          html += '<div class="ovn-brak-rad ovn-brak5 brak-ekv-rad" data-rad="' + radNummer + '"' + _m6a + '>' + lbl(bokstav)
            + '<span class="ovn-text ovn-num">' + matteUt(rad.uttryck) + '</span><span class="ovn-text" style="margin:0 8px 0 22px;">'
            + MUL6_TEXT.x + '</span>' + brak5Rutor(_m6) + '</div>';
          return;
        }
        var _m6c = function(v){ return '<input class="ovn-in brak-steg-cell smal" data-svar="' + v + '" inputmode="numeric" autocomplete="off">'; };
        var _m6g = '<span class="prod-gng">\u00b7</span>';
        var _m6p = function(uppe, nere){ return '<span class="ovn-brak brak-stegfrak brak-prodfrak"><span class="ovn-brak-taljare">'
          + uppe.map(_m6c).join(_m6g) + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + nere.map(_m6c).join(_m6g) + '</span></span>'; };
        var _m6u, _m6l, _m6s;
        if(rad.typ === 'mulHeltal'){
          _m6u = '<span class="ovn-text ovn-num">' + rad.h + '</span>' + brak5Op('\u00b7') + brak5Staplat(rad.t, rad.n);
          _m6l = _m6p([rad.h, rad.t], [rad.n]); _m6s = brak5Steg(rad.h * rad.t, rad.n);
        } else if(rad.typ === 'mulAndel'){
          _m6u = brak5Staplat(rad.t, rad.n) + '<span class="ovn-text" style="margin:0 5px;">' + MUL6_TEXT.av + ' ' + rad.N + '</span>';
          _m6l = _m6p([rad.t, rad.N], [rad.n]); _m6s = brak5Steg(rad.t * rad.N, rad.n);
        } else {
          _m6u = brak5Staplat(rad.t1, rad.n1) + (rad.ord === 'av' ? '<span class="ovn-text" style="margin:0 6px;">' + MUL6_TEXT.av + '</span>' : brak5Op('\u00b7'))
            + brak5Staplat(rad.t2, rad.n2);
          _m6l = _m6p([rad.t1, rad.t2], [rad.n1, rad.n2]); _m6s = brak5Steg(rad.t1 * rad.t2, rad.n1 * rad.n2);
        }
        html += '<div class="ovn-brak-rad ovn-brak5 brak-femled" data-rad="' + radNummer + '" data-mellanled="kravt"' + _m6a + '>' + lbl(bokstav)
          + '<span class="femled-grp">' + _m6u + '</span>' + _m6eq + '<span class="femled-grp">' + _m6l + '</span>' + _m6eq
          + '<span class="femled-grp">' + _m6s + '</span>' + _m6eq + '<span class="femled-grp">' + brak5Rutor(_m6) + '</span></div>';
        return;
      }
      /* ══ BRÅK D5 (2026-12-23): RÄKNA MED FORMER (formKedja, blandKedja), ur blad-k2-d2.js. Radens rubrik (rad.fraga,
         svarsformen) står på bokstavens rad, kedjan under. Formkedjan: L0 och L1 synliga, L2 och L3 bakom "+ led"; varje cell
         har sitt facit i data-visa (L0 ett korrekt led, de andra svaret). Heltal och bråk: två frivilliga led bakom egna
         "+ led"/"− led" (attributen bytta, så att den delade "+ led"-logiken, som kräver två synliga led, inte tar raden). ══ */
      if(rad.typ === 'formKedja' || rad.typ === 'blandKedja'){
        var _rkL = lbl(bokstav), _rkF = rad.fraga ? fragaPaRaden(_rkL, bokstav, brakUt(rad.fraga)) : _rkL;
        var _rkA = ' data-rad="' + radNummer + '" data-facit-html="' + encodeURIComponent(rad.facitHTML) + '"';
        if(rad.typ === 'formKedja'){
          var _rk = AK8_UI.kedjaRadHTML(radNummer, rad.vansterHTML).replace(/^<div class="ak8-rad ak8-rad-kedja ak8-lana" data-idx="\d+">/, function(){
            return '<div class="ovn-brak-rad ak8-rad ak8-rad-kedja ak8-lana form-kedja"' + _rkA + ' data-formled="' + encodeURIComponent(JSON.stringify(rad.uppg)) + '"'
              + (rad.ejExaktHTML ? ' data-ejexakt-html="' + encodeURIComponent(rad.ejExaktHTML) + '"' : '') + '>' + _rkF; });
          _rk = _rk.replace('data-r="L0"', function(){ return 'data-r="L0" data-visa="' + rad.facitLed + '"'; });
          ['L1', 'L2', 'L3'].forEach(function(r){ _rk = _rk.replace('data-r="' + r + '"', function(){ return 'data-r="' + r + '" data-visa="' + rad.facitSvar + '"'; }); });
          html += _rk;
        } else {
          var _rkK = AK8_UI.kedjaRadHTML(0, '').match(/<button[\s\S]*<\/button>/)[0].replace('data-mer', 'data-bmer').replace('data-mindre', 'data-bmindre');
          html += '<div class="ovn-brak-rad ak8-rad ak8-rad-kedja ak8-lana bland-kedja"' + _rkA + ' data-mellanled="frivilligt" data-varde="' + rad.varde.t + '/' + rad.varde.n + '">'
            + _rkF + '<span class="ak8-q">' + rad.vansterHTML + '</span>' + AK8_UI.ledWrap('L0', 'ak8-extra') + AK8_UI.ledWrap('L1', 'ak8-extra')
            + '<span class="bland-svar"><span class="ovn-text ak8-eq">=</span>' + brak5Rutor(rad.svar) + '</span>' + _rkK + '</div>';
        }
        return;
      }
      // PRIOKEDJA: fri kedja med "+ led" — samma maskineri som Beräkna-kedjan (.ovn-berakna).
      // Varje led är ett steg i prioriteringsordningen och rättas på VÄRDE; ett led som redan är
      // slutsvaret (ett ensamt tal, ingen räkneoperation kvar) underkänns — genvägsregeln.
      // Det första ledet är obligatoriskt (mellanledskravet), fler läggs till med "+ led".
      // rad.led = ett exempel på ett korrekt led (visas som facit vid fel). Order 2026-10-09 (k1 d10).
      if(rad.typ === 'prioKedja'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        if(rad.avskrift){
          /* AVSKRIFT I PRIOKEDJAN (TILLÄGG, Joachim 2026-11-22, Prioriteringsregeln): uttrycket står tryckt på
             bokstavens rad; eleven skriver av det i en egen ruta (rättas på FORM, som beräkningsradens avskrift) och
             räknar sedan kedjan — varje led på VÄRDE, som förut. Utan rad.avskrift ritas raden exakt som förut. */
          html = fragaPaRaden(html, bokstav, '<span class="ovn-num">' + matteUt(rad.vansterText) + '</span>');
          html += '<div class="ovn-berakna">';
          var _pkAv = rad.avskrift, _pkacc = (_pkAv.accept || [_pkAv.visa]).join('|');
          // INSÄTTNING (2026-11-27): har det tryckta uttrycket en bokstav rättas avskriften som en insättning.
          var _pkIns = /[a-zåäö]/i.test(rad.vansterText || '') ? insattAttr(rad.vansterText, insattVardenUrFacit(_pkAv.visa, rad.vansterText)) : '';
          html += '<input class="ovn-in bred" data-form="' + encodeURIComponent(_pkacc) + '" data-visa="' + _pkAv.visa
            + '"' + _pkIns + ' inputmode="text" autocomplete="off" style="min-width:96px;">';
        } else {
          /* BOKSTAVEN PÅ UTTRYCKETS RAD (K-A, uppgiftssidan; Joachim 2026-11-25): kedjan är full bredd och
             bröts under bokstaven, som blev ensam ovanför uttrycket. Nu står bokstaven först i kedjan. Utan
             bokstav exakt som förut. */
          var _pl = bokstav ? lbl(bokstav) : '';
          if(_pl && html.slice(-_pl.length) === _pl) html = html.slice(0, -_pl.length); else _pl = '';
          html += '<div class="ovn-berakna">' + _pl;
          html += '<span class="ovn-text ovn-num">' + rad.vansterText + '</span>';
        }
        html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
        /* FRIVILLIGT FÖRSTA LED (rad.ledFrivilligt, Joachim 2026-11-24, Räkna med uttryck): på en rad med bara en
           räkneoperation finns inget led mellan avskriften och svaret. Den befintliga regeln "frivilligt mellanled"
           (data-krav="frivilligt"): tomt led är varken fel eller räknat; ifyllt rättas det som vanligt. */
        html += '<input class="ovn-in bred" data-prioled="' + rad.svar + '" data-visa="' + rad.led + '"'
          + (rad.ledFrivilligt ? ' data-krav="frivilligt"' : '') + ' inputmode="text" autocomplete="off">';
        html += '<span class="ovn-text ovn-led-extra" hidden>=</span>';
        html += '<input class="ovn-in bred ovn-led-extra" data-prioled="' + rad.svar + '" data-visa="' + rad.led + '" inputmode="text" autocomplete="off" hidden>';
        html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
        html += '<input class="ovn-in" data-svar="' + rad.svar + '" inputmode="decimal" autocomplete="off">';
        html += '<button type="button" class="ovn-led-knapp" data-mer>' + LED_TEXT.mer.titel + '</button>';
        html += '<button type="button" class="ovn-led-knapp" data-mindre hidden>' + LED_TEXT.mindre.titel + '</button>';
        html += '</div></div>';
        return;
      }
      // FLERVAL: välj flera tal ur en lista (t.ex. "vilka är delbara med 3")
      if(rad.typ === 'flerval'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '" style="flex-wrap:wrap;">';
        html += lbl(bokstav);
        var ratta = rad.ratt.map(function(x){ return String(x); }).join(',');
        html += '<div class="ovn-flerval-grid" data-ratt="' + ratta + '">';
        rad.tal.forEach(function(t){
          html += '<button type="button" class="ovn-flerval-btn" data-tal="' + t + '">' + t + '</button>';
        });
        html += '</div></div>';
        return;
      }
      // INTERVALL: öppet svar – vilket tal som helst inom intervallet godtas
      if(rad.typ === 'intervallEn'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '"'
        + (rad.mellanled === 'nej' ? ' data-mellanled-nej="1"' : '') + '>';
        html += lbl(bokstav);
        html += '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';
        html += '<input class="ovn-in bred" data-intmin="' + rad.min + '" data-intmax="' + rad.max
          + '" data-exkl="' + (rad.exkl ? '1' : '0') + '" inputmode="decimal" autocomplete="off">';
        html += '</div>';
        return;
      }
      // FÖLJD: talföljd – givna tal visas, eleven fyller i de tre nästa
      if(rad.typ === 'foljd'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '" style="flex-wrap:wrap;">';
        html += lbl(bokstav);
        html += '<span class="ovn-text ovn-num" style="font-size:19px;">'
          + rad.givna.join('   ') + '   …</span>';
        html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-left:6px;">';
        rad.nasta.forEach(function(t){
          html += '<input class="ovn-in" data-ordna="' + String(t).replace(/,/g,'.')
            + '" inputmode="decimal" autocomplete="off" style="width:80px;">';
        });
        html += '</div></div>';
        return;
      }
      // TEXT: en fråga, ett textsvar (ord eller uttryck)
      if(rad.typ === 'fragaText'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '"'
        + (rad.mellanled === 'nej' ? ' data-mellanled-nej="1"' : '') + '>';
        html += lbl(bokstav);
        html += '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';
        var accept = (rad.accept || [rad.svar]).join('|');
        html += '<input class="ovn-in bred" data-fritext="' + encodeURIComponent(accept)
          + '" data-visa="' + rad.svar + '" inputmode="text" autocomplete="off">';
        html += '</div>';
        return;
      }
      // ORDNA: tal som ska sorteras – eleven skriver i ordning i fält
      if(rad.typ === 'ordningsfoljd'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '" style="flex-wrap:wrap;">';
        html += lbl(bokstav);
        html += '<span class="ovn-text" style="width:100%;font-size:16px;color:var(--ink-faint);">Talen: '
          + rad.tal.join('  ·  ') + '</span>';
        html += '<div style="display:flex;gap:8px;flex-wrap:wrap;width:100%;margin-top:6px;">';
        rad.ordning.forEach(function(t, i){
          html += '<input class="ovn-in" data-ordna="' + rad.ordning[i].replace(/,/g,'.')
            + '" inputmode="decimal" autocomplete="off" style="width:74px;"'
            + '>';
        });
        html += '</div></div>';
        return;
      }
      // VAL: flervalsfråga – knappar, en är rätt
      if(rad.typ === 'val'){
        html += '<div class="ovn-rad" data-rad="' + radNummer + '" style="flex-wrap:wrap;">';
        html += lbl(bokstav);
        /* VALFRI FRAGETEXT (additiv): para-ihop-uppgifter behover visa VILKET uttryck som ska
           matchas. Utan fraga ritas raden precis som forut. */
        if(brakUt(rad.fraga)) html += '<span class="ovn-text" style="min-width:150px;">' + rad.fraga + '</span>';
        html += '<div class="ovn-val-grid" data-valsvar="' + rad.svar.replace(/,/g,'.') + '">';
        rad.alternativ.forEach(function(alt){
          html += '<button type="button" class="ovn-val-btn" data-val="' + alt.replace(/,/g,'.')
            + '">' + alt + '</button>';
        });
        html += '</div></div>';
        return;
      }
      // (radtyp ur k1-d7/d8, flyttad till kärnan 2026-09-19)
      if(rad.typ === 'problemTid'){
        // Problem med tidssvar: timmar + minuter i två fält
        html += '<div class="prob-rad" data-rad="' + radNummer + '">';
        html += '<div class="prob-fraga">';
        html += lbl(bokstav);
        html += '<span>' + rad.fraga + '</span>';
        html += '</div>';
        html += '<div class="prob-kladd-rubrik">Min uträkning</div>';
        html += '<textarea class="prob-kladd" rows="3" '
          + '></textarea>';
        html += '<div class="prob-svar-rad">';
        html += '<span class="prob-label">Svar:</span>';
        html += '<input class="ovn-in" data-svar="' + rad.timmar + '" '
          + 'inputmode="numeric" autocomplete="off" style="width:70px;">';
        html += '<span class="ovn-text" style="margin:0 2px;">h</span>';
        html += '<input class="ovn-in" data-svar="' + rad.minuter + '" '
          + 'inputmode="numeric" autocomplete="off" style="width:70px;">';
        html += '<span class="ovn-text" style="margin:0 2px;">min</span>';
        html += '</div>';
        html += '</div>';
        return;
      }
      if(rad.typ === 'problem'){
        // Problem har egen layout: fråga + kladdruta + svar/enhet
        html += '<div class="prob-rad" data-rad="' + radNummer + '"' + (rad.logg ? ' data-logg="' + rad.logg + '"' : '')
          + (rad.enhetsbyte ? ' data-enhetsbyte' : '') + '>';
        html += '<div class="prob-fraga">';
        html += lbl(bokstav);
        html += '<span>' + rad.fraga + '</span>';
        html += '</div>';
        html += '<div class="prob-kladd-rubrik">Min uträkning</div>';
        if(rad.kedja){
          /* UTRÄKNINGEN RÄTTAS (opt-in rad.kedja, k1 d10 2026-10-09): Beräkna-kedjan i stället för
             kladdrutan — varje led rättas på VÄRDE mot svaret, ett ensamt tal är genvägen och
             underkänns. Samma ledtyp som priokedjan (data-prioled). rad.led = ett korrekt exempelled. */
          html += '<div class="ovn-berakna prob-kedja">';
          html += '<input class="ovn-in bred" data-prioled="' + rad.svar + '" data-visa="' + rad.led + '" inputmode="text" autocomplete="off">';
          html += '<span class="ovn-text ovn-led-extra" hidden>=</span>';
          html += '<input class="ovn-in bred ovn-led-extra" data-prioled="' + rad.svar + '" data-visa="' + rad.led + '" inputmode="text" autocomplete="off" hidden>';
          html += '<button type="button" class="ovn-led-knapp" data-mer>' + LED_TEXT.mer.titel + '</button>';
          html += '<button type="button" class="ovn-led-knapp" data-mindre hidden>' + LED_TEXT.mindre.titel + '</button>';
          html += '</div>';
        } else {
        html += '<textarea class="prob-kladd" rows="3" '
          + '></textarea>';
        }
        html += '<div class="prob-svar-rad">';
        html += '<span class="prob-label">Svar:</span>';
        /* LÄSTALETS SVARSRUTA VÄXER (K-E, Joachim 2026-12-10): rutans mått är golvet och den växer med innehållet —
           "48 000 000" (k1 d6) klipptes i den fasta rutan. Som alla svarsrutor (VAXER); klassen märker lästalets ruta. */
        html += '<input class="ovn-in ovn-lastalsvar" data-svar="' + rad.svar + '" '
          + 'inputmode="decimal" autocomplete="off">';
        /* rad.enhet === '' (TILLÄGG 2026-12-07, k1 d3): lästalet har ingen enhet i facit ("På vilken våning står
           hissen nu?" → −2) — ingen enhetsruta. Alla andra lästal som förut. */
        if(rad.enhet !== ''){
        html += '<span class="prob-label">Enhet:</span>';   // namnet står FRAMFÖR rutan, inte i den
        /* LÅNG ENHET (k1 d5 2026-12-08, "kartonger"): rutan är 90px (kanonen) och rymmer sju bokstäver. En längre
           enhet får en ruta som rymmer den; alla andra rutor är som förut (ingen stil). */
        var _ebr = String(rad.enhet).length > 7 ? ' style="width:calc(' + String(rad.enhet).length + 'ch + 24px)"' : '';
        html += '<input class="ovn-in enhet" data-enhet="' + rad.enhet + '"' + _ebr + ' '
          + 'inputmode="text" autocomplete="off">';
        }
        html += '</div>';
        html += '</div>';
        return;
      }
      // (radtyper ur k1-d7/d8, flyttade till kärnan 2026-09-19)
      // Bråk-uppgifter: täljare/nämnare visas som riktigt bråk
      /* FÖRLÄNGNING I TVÅ LED (d7, division med små tal). Uppgiften står staplad, sedan skriver
         eleven förlängningen utskriven, sedan det förlängda bråket, sedan svaret. */
      /* ORDNA MED KLICK: alternativen är staplade bråk och numreras i tryckordning. Den rätta
         ordningen räknas ur alternativen och ligger på raden, så rättningen och facitraden
         läser samma sanning. */
      if(rad.typ === 'ordnaKlick'){
        var _ord = ordnaOrdning(rad.alt, rad.storstForst !== false);
        /* ETT TAL UTAN NÄMNARE (k1 d4 v2, Joachims ja 2026-12-08): { t: '0,6' } ritas som vanligt tal, bråken
           staplade som förut. Ordningen och rättningen som förut. */
        var _innehall = rad.alt.map(function(a){
          if(a.n == null || a.n === '') return '<span class="ovn-text ovn-num">' + minusUt(a.t) + '</span>';
          return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + minusUt(a.t) + '</span>'
            + '<span class="ovn-brak-strecket"></span>'
            + '<span class="ovn-brak-namnare">' + minusUt(a.n) + '</span></span>';
        });
        html += '<div class="ovn-brak-rad ovn-ordnaklick-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        html += AK8_UI.ordnaHTML(_innehall, { klass:'ovn-ordnaklick', altKlass:'ovn-ordnaklick-alt',
          nrKlass:'ovn-ordnaklick-nr', attr:' data-ordning="' + _ord.join(',') + '"'
            + (rad.storstForst === false ? ' data-minst-forst="1"' : '') });
        html += '</div>';
        return;
      }
      if(rad.typ === 'brakForl'){
        /* Täljarens och nämnarens VÄRDEN: produkten uträknad om det står en. Led 1 skriver det
           förenklade talet gånger faktorn, så kedjan inte bär produkten en gång till. */
        var pT = evalUttryck(rad.taljare), pN = evalUttryck(rad.namnare);
        var fT = pT * rad.faktor;
        var fN = pN * rad.faktor;
        var ledT = rad.prod ? talUt(pT) : rad.taljare;
        var ledN = rad.prod ? talUt(pN) : rad.namnare;
        html += '<div class="ovn-brak-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        html += '<span class="ovn-brak"><span class="ovn-brak-taljare">' + minusUt(rad.taljare) + '</span>'
             + '<span class="ovn-brak-strecket"></span>'
             + '<span class="ovn-brak-namnare">' + minusUt(rad.namnare) + '</span></span>';
        html += '<span class="ovn-text">=</span>';
        /* PRODUKTLEDET (rad.prod): produkten uträknad, staplat. Båda rutorna krävs — den sida
           som inte bar en produkt skrivs av oförändrad. */
        if(rad.prod){
          html += '<span class="ovn-brak">'
            + '<span class="ovn-brak-taljare"><input class="ovn-in" data-forlprod="' + talUt(pT)
            + '" inputmode="decimal" autocomplete="off"></span>'
            + '<span class="ovn-brak-strecket"></span>'
            + '<span class="ovn-brak-namnare"><input class="ovn-in" data-forlprod="' + talUt(pN)
            + '" inputmode="decimal" autocomplete="off"></span></span>';
          html += '<span class="ovn-text">=</span>';
        }
        // LED 1: utskriven förlängning, en ruta i täljaren och en i nämnaren
        html += '<span class="ovn-brak">'
          + '<span class="ovn-brak-taljare"><input class="ovn-in" data-forlled="' + encodeURIComponent(ledT)
          + '" data-forlfaktor="' + rad.faktor + '" inputmode="text" autocomplete="off"></span>'
          + '<span class="ovn-brak-strecket"></span>'
          + '<span class="ovn-brak-namnare"><input class="ovn-in" data-forlled="' + encodeURIComponent(ledN)
          + '" data-forlfaktor="' + rad.faktor + '" inputmode="text" autocomplete="off"></span></span>';
        html += '<span class="ovn-text">=</span>';
        // LED 2: det förlängda bråket, staplat och strikt
        html += '<span class="ovn-brak">'
          + '<span class="ovn-brak-taljare"><input class="ovn-in" data-forlbrak="' + talUt(fT)
          + '" inputmode="decimal" autocomplete="off"></span>'
          + '<span class="ovn-brak-strecket"></span>'
          + '<span class="ovn-brak-namnare"><input class="ovn-in" data-forlbrak="' + talUt(fN)
          + '" inputmode="decimal" autocomplete="off"></span></span>';
        html += '<span class="ovn-text">=</span>';
        html += '<input class="ovn-in" data-svar="' + rad.svar + '" inputmode="decimal" autocomplete="off">';
        html += '</div>';
        return;
      }
      if(rad.typ === 'brak' || rad.typ === 'brakLucka'){
        html += '<div class="ovn-brak-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        /* FAKTORN I TÄLJARE OCH NÄMNARE (tillägg 2026-12-23, Bråk d3 luckraden: "3/7 = (3 · ▢)/(7 · ▢) = 12/28",
           "21/28 = (21/▢)/(28/▢) = 3/4"): luckaPos 'bada', rad.vanster (bråket före, staplat), rad.taljare och rad.namnare
           med '__', båda luckorna bär rad.svar; rad.hoger staplat. Utan luckaPos 'bada' som förut. */
        var _lb = rad.typ === 'brakLucka' && rad.luckaPos === 'bada';
        if(_lb && rad.vanster) html += '<span class="ovn-text ovn-num">' + matteUt(rad.vanster) + '</span><span class="ovn-text">=</span>';
        // Bråk-blocket
        html += '<span class="ovn-brak">';
        if(_lb){
          var _lbIn = '<input class="ovn-in lucka" data-svar="' + rad.svar + '" inputmode="numeric" autocomplete="off" style="width:56px;height:34px;font-size:17px;">';
          html += '<span class="ovn-brak-taljare">' + rad.taljare.split('__').join(_lbIn) + '</span>'
            + '<span class="ovn-brak-strecket"></span>'
            + '<span class="ovn-brak-namnare">' + rad.namnare.split('__').join(_lbIn) + '</span>';
        } else if(rad.typ === 'brakLucka' && rad.luckaPos === 'taljare'){
          // täljaren innehåller en lucka, t.ex. "706 · __"
          var tBitar = rad.taljare.split('__');
          html += '<span class="ovn-brak-taljare">' + tBitar[0]
            + '<input class="ovn-in lucka" data-svar="' + rad.svar
            + '" inputmode="decimal" autocomplete="off" style="width:64px;height:34px;font-size:17px;">'
            + (tBitar[1] !== undefined ? tBitar[1] : '') + '</span>';
          html += '<span class="ovn-brak-strecket"></span>';
          html += '<span class="ovn-brak-namnare">' + rad.namnare + '</span>';
        } else if(rad.typ === 'brakLucka' && rad.luckaPos === 'namnare'){
          html += '<span class="ovn-brak-taljare">' + rad.taljare + '</span>';
          html += '<span class="ovn-brak-strecket"></span>';
          var nBitar = rad.namnare.split('__');
          html += '<span class="ovn-brak-namnare">' + nBitar[0]
            + '<input class="ovn-in lucka" data-svar="' + rad.svar
            + '" inputmode="decimal" autocomplete="off" style="width:64px;height:34px;font-size:17px;">'
            + (nBitar[1] !== undefined ? nBitar[1] : '') + '</span>';
        } else {
          html += '<span class="ovn-brak-taljare">' + rad.taljare + '</span>';
          html += '<span class="ovn-brak-strecket"></span>';
          html += '<span class="ovn-brak-namnare">' + rad.namnare + '</span>';
        }
        html += '</span>';
        html += '<span class="ovn-text">=</span>';
        if(rad.typ === 'brakLucka'){
          // facit står efter likhetstecknet (eleven löser luckan i bråket)
          html += '<span class="ovn-text ovn-num">' + (_lb ? matteUt(rad.hoger) : rad.hoger) + '</span>';
        } else {
          html += '<input class="ovn-in" data-svar="' + rad.svar
            + '" inputmode="decimal" autocomplete="off">';
        }
        html += '</div>';
        return;
      }
      // (radtyper ur k1-d3, flyttade till kärnan 2026-09-19)
      // Storleksordna: visa talmängden, eleven skriver i ordning i rutor
      if(rad.typ === 'ordna'){
        var sorterat = rad.tal.slice().sort(function(a,b){ return rad.fallande ? b-a : a-b; });
        html += '<div class="ovn-rad ovn-ordna-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        html += '<span class="ovn-ordna-prompt">' + (rad.fraga || (rad.fallande ? 'Störst till minst:' : 'Minst till störst:')) + '</span>';
        html += '<span class="ovn-ordna-set">{ ' + rad.tal.map(function(t){ return visaTal(t); }).join(', ') + ' }</span>';
        html += '<span class="ovn-ordna-svar">';
        sorterat.forEach(function(v, k){
          if(k>0) html += '<span class="ovn-ordna-pil">' + (rad.fallande ? '>' : '<') + '</span>';
          html += '<input class="ovn-in ovn-ordna-in" data-svar="' + v + '" inputmode="text" autocomplete="off">';
        });
        html += '</span>';
        html += '</div>';
        return;
      }
      // Talföljd: vissa termer givna, andra (null) är ifyllnadsrutor
      // FIGUR: mönstrets tre första figurer, ritade ur regeln (SvgMonster). Inget svar.
      /* RUTNÄTET (Joachim 2026-12-23, Bråk d1 i k1-formatet; flyttat ur blad-k2-d1.js, innehållsfilens avvikelse 11 — "Markera
         rätt antal rutor så andelen stämmer"): rad.etikett (bråket, staplat) och rad.celler rutor att klicka (markerad eller
         inte). Rättas som dagens blad på ANTALET markerade rutor mot rad.antal: en enhet i nämnaren, en evidens. Ingen ruta
         markerad = obesvarad. Rättningen i Kontrollera (.ovn-rutnat). */
      /* MELLANLEDSRADEN (Joachim 2026-10-25; flyttad ur blad-k2-d3.js till bladkärnan 2026-12-23, Bråk d3 i k1-formatet):
         förläng 2/9 = (2 · 3)/(9 · 3) = 6/27, förkorta 4/14 = (4/2)/(14/2) = 2/7. rad.slag 'forlang' | 'forkort', rad.t, rad.n,
         rad.k (faktorn). rad.fastN: svarets nämnare står ("= ▢/24"). rad.blandad: efter svaret blandad form ("72/20 =
         (72/4)/(20/4) = 18/5 = 3 3/5"). rad.fore: text före bråket ("Förläng med 8:", "och"); rad.efter: text efter kedjan
         ("och 3/8"). Raden är EN enhet och EN evidens och rättas i Kontrollera som dagens d3: samma faktor uppe och nere,
         rätt faktor, ett led som redan är svaret (ett ensamt tal) fälls, och svarsrutorna rätt. */
      if(rad.typ === 'mellanled'){
        var _mk = rad.k, _mf = rad.slag === 'forlang', _mT = _mf ? rad.t * _mk : rad.t / _mk, _mN = _mf ? rad.n * _mk : rad.n / _mk;
        var _mbl = rad.blandad && _mT > _mN ? { hel: Math.floor(_mT / _mN), t: _mT % _mN } : null;
        var _min = function(kl, attr, im, aria, bred){ return '<input class="ovn-in brak-cell ovn-ml-in ' + kl + '"' + attr + ' inputmode="' + im
          + '" autocomplete="off" aria-label="' + aria + '"' + (bred ? ' style="min-width:64px;"' : '') + '>'; };
        var _mled = function(tal){ return _mf ? tal + '·' + _mk + '|' + _mk + '·' + tal : tal + '/' + _mk; };
        var _msv = function(kl, v, aria){ return _min(kl, ' data-svar="' + v + '" data-visa="' + v + '"', 'numeric', aria); };
        var _mst = function(t, n){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n + '</span></span>'; };
        var _meq = '<span class="ovn-text" style="margin:0 4px;">=</span>';
        html += '<div class="ovn-rad ovn-mlrad" data-rad="' + radNummer + '" data-slag="' + (_mf ? 'forlang' : 'forkort') + '" data-t="' + rad.t
          + '" data-n="' + rad.n + '" data-k="' + _mk + '"' + (_mbl ? ' data-blandad="1"' : '') + '>' + lbl(bokstav);
        if(rad.fore) html += '<span class="ovn-text" style="margin-right:6px;">' + matteUt(rad.fore) + '</span>';
        html += _mst(rad.t, rad.n) + _meq
          + _mst(_min('ovn-ml-led ovn-ml-t', ' data-mellan="' + _mled(rad.t) + '" data-visa="' + _mled(rad.t).split('|')[0] + '"', 'text', 'täljarens led', true),
                 _min('ovn-ml-led ovn-ml-n', ' data-mellan="' + _mled(rad.n) + '" data-visa="' + _mled(rad.n).split('|')[0] + '"', 'text', 'nämnarens led', true))
          + _meq + _mst(_msv('ovn-ml-svt', _mT, 'täljare'), rad.fastN ? _mN : _msv('ovn-ml-svn', _mN, 'nämnare'));
        if(_mbl) html += _meq + _msv('ovn-ml-hel', _mbl.hel, 'heltal') + (_mbl.t ? _mst(_msv('ovn-ml-blt', _mbl.t, 'täljare'), _msv('ovn-ml-bln', _mN, 'nämnare')) : '');
        if(rad.efter) html += '<span class="ovn-text" style="margin-left:8px;">' + matteUt(rad.efter) + '</span>';
        html += '</div>';
        return;
      }
      /* STAMBRÅKSRADEN (flyttad ur blad-k2-d3.js 2026-12-23): öppen, alla 1/n med n ≥ 2 godkänns. EN enhet, EN evidens. */
      if(rad.typ === 'stambrak'){
        html += '<div class="ovn-rad ovn-stamrad" data-rad="' + radNummer + '">' + lbl(bokstav)
          + '<span class="ovn-text" style="margin-right:10px;">' + MELLANLED_TEXT.stam + '</span>'
          + '<span class="ovn-brak"><span class="ovn-brak-taljare"><input class="ovn-in brak-cell ovn-stam-in ovn-stam-t" data-visa="1" inputmode="numeric" autocomplete="off" aria-label="täljare"></span>'
          + '<span class="ovn-brak-strecket"></span>'
          + '<span class="ovn-brak-namnare"><input class="ovn-in brak-cell ovn-stam-in ovn-stam-n" data-visa="5" inputmode="numeric" autocomplete="off" aria-label="nämnare"></span></span></div>';
        return;
      }
      /* KONSTRUKTIONSRADEN (flyttad ur blad-k2-d4.js 2026-12-23, Bråk d4 i k1-formatet; dagens KONSTR): rad.antal staplade
         bråkrutor (1 eller 3, åtskilda med komma), öppen — alla bråk som uppfyller rad.villkor godkänns (provaKonstr).
         rad.exempel ('8/9, 8/13, 8/15') är facits exempel: rutornas data-visa och "T.ex." vid fel. EN enhet, EN evidens. */
      if(rad.typ === 'konstr'){
        var _kv = rad.villkor || {}, _kex = String(rad.exempel || '').split(/\s*,\s*/), _kn = rad.antal || 1;
        html += '<div class="ovn-rad ovn-konstrrad" data-rad="' + radNummer + '" data-villkor="' + encodeURIComponent(JSON.stringify({ taljare: _kv.taljare, namnare: _kv.namnare,
          min: _kv.min, max: _kv.max, distinkt: !!_kv.distinkt })) + '" data-exempel="' + encodeURIComponent(rad.exempel || '') + '">' + lbl(bokstav);
        for(var _ki = 0; _ki < _kn; _ki++){
          var _kp = String(_kex[_ki] || _kex[0] || '').split('/');
          if(_ki) html += '<span class="ovn-text" style="margin:0 6px 0 2px;">,</span>';
          html += '<span class="ovn-brak ovn-konstr-brak"><span class="ovn-brak-taljare"><input class="ovn-in brak-cell ovn-konstr-in ovn-konstr-t" data-visa="' + (_kp[0] || '')
            + '" inputmode="numeric" autocomplete="off" aria-label="täljare"></span><span class="ovn-brak-strecket"></span>'
            + '<span class="ovn-brak-namnare"><input class="ovn-in brak-cell ovn-konstr-in ovn-konstr-n" data-visa="' + (_kp[1] || '')
            + '" inputmode="numeric" autocomplete="off" aria-label="nämnare"></span></span>';
        }
        html += '</div>';
        return;
      }
      if(rad.typ === 'rutnat'){
        var _rn = '';
        for(var _ri = 0; _ri < rad.celler; _ri++) _rn += '<span class="ovn-rut" data-i="' + _ri + '"></span>';
        html += '<div class="ovn-rad ovn-rutnatrad" data-rad="' + radNummer + '">' + lbl(bokstav)
          + (rad.etikett != null ? '<span class="ovn-text ovn-num ovn-rut-etikett">' + matteUt(String(rad.etikett)) + '</span>' : '')
          + '<span class="ovn-rutnat" data-facit="' + rad.antal + '">' + _rn + '</span></div>';
        return;
      }
      /* TRE OLIKA SÄTT (Joachim 2026-12-23, Bråk d1; flyttat ur blad-k2-d1.js, avvikelse 11 — "Skriv två hela i bråkform på
         tre olika sätt"): rad.antal staplade bråkrutor med komma emellan. Rättas som dagens blad: alla bråken har värdet
         rad.varde och inga två är samma bråk (2/1, 4/2 och 6/3 godtas). En enhet i nämnaren, en evidens. Alla rutor tomma =
         obesvarad. Rättningen i Kontrollera (.ovn-tresatt). */
      if(rad.typ === 'treSatt'){
        var _ts3 = [];
        for(var _ti = 0; _ti < (rad.antal || 3); _ti++) _ts3.push('<span class="ovn-brak brak-svar-frak">'
          + '<input class="ovn-in brak-cell ovn-tresatt-in" data-brakdel="t" inputmode="numeric" autocomplete="off" aria-label="täljare">'
          + '<span class="ovn-brak-strecket"></span>'
          + '<input class="ovn-in brak-cell ovn-tresatt-in" data-brakdel="n" inputmode="numeric" autocomplete="off" aria-label="nämnare">'
          + '</span>');
        html += '<div class="ovn-rad ovn-tresatt" data-rad="' + radNummer + '" data-varde="' + rad.varde + '">' + lbl(bokstav)
          + _ts3.join('<span class="ovn-text ovn-tresatt-komma">,</span>') + '</div>';
        return;
      }
      if(rad.typ === 'svgfigur'){
        /* REN FIGURRAD: bara en SVG, ingen svarsruta. 'bild' ritar en figur OCH en svarsruta,
           och gav data-svar=undefined nar raden bara skulle visa figuren. Additiv, oberoende av
           figurmodul — anroparen skickar fardig SVG. */
        html += '<div class="ovn-rad ovn-figurrad"><div class="alg-bild">' + (rad.svg || '') + '</div></div>';
        return;
      }
      if(rad.typ === 'figur'){
        html += '<div class="ovn-rad ovn-figurrad">'
          + (window.SvgMonster ? window.SvgMonster.treForsta(rad.familj, { alt: rad.alt || '' }) : '')
          + '</div>';
        return;
      }

      // TABELL: "fyll i tabellen". Tomma celler är vanliga svarsrutor — de rättas, räknas och
      // loggas av kärnans slinga, så tabellen behöver ingen egen rättning.
      /* TABELL MED FORMRUTOR (TILLÄGG, Joachim 2026-11-26, procent åk7 moment 1): rad.matris = raderna, varje cell
         en text (matematik, bråk staplas) eller en formruta { form, svar, bokstav? } — samma ruta som formkedjan.
         rad.huvud = 'rad' (första raden är rubriker) eller 'kolumn' (första kolumnen). Utan matris: som förut. */
      if(rad.typ === 'tabell' && rad.matris){
        html += '<div class="ovn-rad ovn-tabellrad" data-rad="' + radNummer + '">' + (tabellUtanRuta(rad) ? '' : lbl(bokstav));
        html += '<table class="monster-tabell ovn-formtabell"><tbody>';
        rad.matris.forEach(function(rr, ri){
          html += '<tr>' + rr.map(function(c, ci){
            var th = (rad.huvud === 'rad' && ri === 0) || (rad.huvud === 'kolumn' && ci === 0);
            var inner = (c && typeof c === 'object') ? lbl(c.bokstav) + formRuta(c) : matteUt(String(c));
            return th ? '<th>' + inner + '</th>' : '<td>' + inner + '</td>';
          }).join('') + '</tr>';
        });
        html += '</tbody></table></div>';
        return;
      }
      if(rad.typ === 'tabell'){
        html += '<div class="ovn-rad ovn-tabellrad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        html += '<table class="monster-tabell"><tbody>';
        html += '<tr><th>' + rad.etiketter[0] + '</th>'
              + rad.huvud.map(function(h){ return '<td>' + h + '</td>'; }).join('') + '</tr>';
        html += '<tr><th>' + rad.etiketter[1] + '</th>'
              + rad.varden.map(function(v, k){
                  return '<td>' + (v === null
                    ? '<input class="ovn-in ovn-tabellruta" data-svar="' + rad.facit[k] + '" inputmode="decimal" autocomplete="off">'
                    : visaTal(v)) + '</td>';
                }).join('') + '</tr>';
        html += '</tbody></table></div>';
        return;
      }

      // ÖPPEN TALFÖLJD: eleven gör en EGEN följd. Inget facit — villkoret är svaret.
      if(rad.typ === 'talfoljdOppen'){
        html += '<div class="ovn-rad ovn-oppenfoljd" data-rad="' + radNummer + '"'
              + ' data-villkor="' + encodeURIComponent(JSON.stringify(rad.villkor)) + '"'
              + ' data-rutor="' + rad.rutor + '">';
        html += lbl(bokstav);
        for(var oi = 0; oi < rad.rutor; oi++){
          if(oi > 0) html += '<span class="ovn-foljd-komma">,</span>';
          html += '<input class="ovn-in ovn-oppen-in" inputmode="text" autocomplete="off">';
        }
        html += '</div>';
        return;
      }

      if(rad.typ === 'talfoljd'){
        html += '<div class="ovn-rad ovn-foljd-rad" data-rad="' + radNummer + '">';
        html += lbl(bokstav);
        /* (b) TILLÄGG: rad.fraga står före följden; rad.uttryckSvar gör de tomma rutorna till uttrycksrutor
           ("n, n + 1, n + 2"), givna termer visas som matematik; rad.fortsatt === false tar bort ", …". */
        if(rad.fraga) html = fragaPaRaden(html, bokstav, rad.tabb ? matteUt(rad.fraga) : brakUt(rad.fraga));
        /* TABB (TILLÄGG, Joachim 2026-11-29, KONVENTIONER §3 "Talföljder"): rad.tabb ritar talföljden utan
           kommatecken — ett fast mellanrum (FOLJD_MELLAN) mellan talen och rutorna, och inget ", …" efter. Talen med
           tusentalen åtskilda (foljdTal); ett bråk ('1/17') staplat, och dess ruta en staplad bråkruta (formRuta
           'brak': likvärdiga bråk godtas). Rutans facit visas som talet står (data-foljd, data-visa). */
        if(rad.tabb){
          // rad.fore: en kort etikett på samma rad, före talen ("Figur 1–6:").
          if(rad.fore) html += '<span class="ovn-text">' + matteUt(rad.fore) + '</span>';
          html += '<span class="ovn-foljd-led ovn-foljd-tabb">';
          rad.termer.forEach(function(t, k){
            if(k > 0) html += FOLJD_MELLAN;
            var f = rad.facit && rad.facit[k];
            if(t === null && /\//.test(String(f))) html += formRuta({ form: 'brak', svar: f });
            else if(t === null) html += '<input class="ovn-in ovn-foljd-in" data-svar="' + f + '" data-foljd="1" data-visa="' + foljdTal(f) + '" inputmode="text" autocomplete="off">';
            else html += '<span class="ovn-text ovn-num ovn-foljd-tal">' + (/\//.test(String(t)) ? brakUt(String(t)) : minusUt(foljdTal(t))) + '</span>';
          });
          html += '</span></div>';
          return;
        }
        html += '<span class="ovn-foljd-led">';
        rad.termer.forEach(function(t, k){
          if(k>0) html += '<span class="ovn-foljd-komma">,</span>';
          if(t === null){
            if(rad.uttryckSvar) html += uttrycksRuta(rad.facit[k], rad.accept && rad.accept[k], rad.vars, rad.halv, 'ovn-foljd-in');
            else html += '<input class="ovn-in ovn-foljd-in" data-svar="' + rad.facit[k] + '" inputmode="text" autocomplete="off">';
          } else {
            html += '<span class="ovn-text ovn-num ovn-foljd-tal">' + (rad.uttryckSvar ? matteUt(t) : visaTal(t)) + '</span>';
          }
        });
        if(rad.fortsatt !== false) html += '<span class="ovn-foljd-komma">, …</span>';
        html += '</span>';
        html += '</div>';
        return;
      }
      // (ur k1-d1, flyttat till kärnan 2026-09-19)
      // Tallinje: SVG med pilar A/B/C, eleven skriver vad varje pil pekar på
      /* (c) TILLÄGG: rad.rutor = [{ v, svar, accept }] ger en tallinje där rutorna står PÅ strecken, under
         linjen, där etiketterna står — "x", "x + 1" och tomma rutor att fylla med uttryck. Strecken är jämna
         steg (rad.streck: { v, etikett }); etiketterna är matematik (minus som −). Rutorna är vanliga
         uttrycksrutor (data-uttryck): kärnans slinga rättar, räknar och loggar dem. Utan rad.rutor ritas
         tallinjen som förut, med pilar och talsvar. */
      if(rad.typ === 'tallinje' && rad.rutor){
        var TW = 620, TH = 92, tx0 = 30, tx1 = 590, ty = 30, tmn = rad.min, tmx = rad.max;
        var tpx = function(v){ return tx0 + (v - tmn) / (tmx - tmn) * (tx1 - tx0); };
        html += '<div class="ovn-rad ovn-tallinje-rad" data-rad="' + radNummer + '" style="flex-direction:column;align-items:flex-start;gap:10px;">';
        html += lbl(bokstav);
        if(rad.fraga) html += '<span class="ovn-text">' + brakUt(rad.fraga) + '</span>';
        var ts = '<svg viewBox="0 0 ' + TW + ' ' + TH + '" width="' + TW + '" height="' + TH + '" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;">';
        ts += '<line x1="' + tx0 + '" y1="' + ty + '" x2="' + tx1 + '" y2="' + ty + '" stroke="#333" stroke-width="2"/>';
        ts += '<polygon points="' + tx1 + ',' + ty + ' ' + (tx1 - 9) + ',' + (ty - 4) + ' ' + (tx1 - 9) + ',' + (ty + 4) + '" fill="#333"/>';
        rad.streck.forEach(function(t){
          var x = tpx(t.v);
          ts += '<line x1="' + x + '" y1="' + (ty - 8) + '" x2="' + x + '" y2="' + (ty + 8) + '" stroke="#333" stroke-width="2"/>';
          if(t.etikett !== undefined) ts += '<text x="' + x + '" y="' + (ty + 32) + '" text-anchor="middle" font-size="17" fill="#333">' + minusUt(t.etikett) + '</text>';
        });
        ts += '</svg>';
        html += '<div class="alg-bild ovn-tallinje-yta" style="position:relative;width:' + TW + 'px;max-width:100%;">' + ts;
        rad.rutor.forEach(function(r){
          html += '<span class="ovn-tallinje-ruta" style="position:absolute;left:' + (tpx(r.v) / TW * 100).toFixed(3) + '%;top:'
            + ((ty + 12) / TH * 100).toFixed(3) + '%;transform:translateX(-50%);display:inline-flex;align-items:center;white-space:nowrap;">'
            + uttrycksRuta(r.svar, r.accept, rad.vars, rad.halv) + '</span>';
        });
        html += '</div></div>';
        return;
      }
      if(rad.typ === 'tallinje'){
        html += '<div class="ovn-rad ovn-tallinje-rad" data-rad="' + radNummer + '" style="flex-direction:column;align-items:flex-start;gap:10px;">';
        html += lbl(bokstav);
        // bygg SVG
        var W=620, H=70, x0=30, x1=590, mn=rad.min, mx=rad.max;
        function px(v){ return x0 + (v-mn)/(mx-mn)*(x1-x0); }
        var s='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;">';
        s+='<line x1="'+x0+'" y1="48" x2="'+x1+'" y2="48" stroke="#333" stroke-width="2"/>';
        s+='<polygon points="'+x1+',48 '+(x1-9)+',44 '+(x1-9)+',52" fill="#333"/>';
        // delstreck
        rad.streck.forEach(function(t){
          var x=px(t.v);
          s+='<line x1="'+x+'" y1="'+(t.lang?40:44)+'" x2="'+x+'" y2="'+(t.lang?56:52)+'" stroke="#333" stroke-width="'+(t.lang?2:1)+'"/>';
          if(t.etikett!==undefined) s+='<text x="'+x+'" y="68" text-anchor="middle" font-size="12" fill="#555">'+visaTal(t.etikett)+'</text>';
        });
        // pilar
        rad.pilar.forEach(function(p){
          var x=px(p.v);
          s+='<line x1="'+x+'" y1="14" x2="'+x+'" y2="40" stroke="#c0392b" stroke-width="2"/>';
          s+='<polygon points="'+x+',44 '+(x-4)+',37 '+(x+4)+',37" fill="#c0392b"/>';
          s+='<circle cx="'+x+'" cy="9" r="9" fill="#c0392b"/>';
          s+='<text x="'+x+'" y="13" text-anchor="middle" font-size="11" fill="#fff" font-weight="bold">'+p.namn+'</text>';
        });
        s+='</svg>';
        html += '<div class="alg-bild" style="width:100%;">' + s + '</div>';
        // svarsrutor: en per pil
        html += '<span class="ovn-tallinje-svar" style="display:flex;gap:14px;flex-wrap:wrap;">';
        rad.pilar.forEach(function(p){
          html += '<span style="display:inline-flex;align-items:center;gap:5px;"><span class="ovn-text ovn-num">'+p.namn+' =</span>'
            + '<input class="ovn-in" data-svar="' + p.v + '" inputmode="decimal" autocomplete="off" style="width:80px;"></span>';
        });
        html += '</span></div>';
        return;
      }
      // räkna om bokstav per grupp
      html += '<div class="ovn-rad" data-rad="' + radNummer + '"'
        + (rad.mellanled === 'nej' ? ' data-mellanled-nej="1"' : '')
        + (rad.typ === 'uttryck' && rad.efter !== undefined ? ' data-svar-i-meningen="1"' : '')   // (a)
        /* Formkedjan som börjar med sitt tecken ("≈ ▢ kr", k1 d8 blad 1.2): rutan står efter tecknet, inget fritt svar
           (K-K:s "Svar:" gäller rader utan tecken). */
        + (rad.typ === 'flerled' && rad.vansterText == null && rad.led && rad.led[0] && rad.led[0].tecken ? ' data-svar-i-meningen="1"' : '')
        + (rad.loggRad ? ' data-logg-rad="1"' : '')   // EN EVIDENS PER RAD (rad.loggRad, se rättningen)
        + (rad.helKedja ? ' data-kedja-hel="1"' : '') + '>';   // HEL KEDJA (rad.helKedja, se rättningen)
      html += lbl(bokstav);
      if(rad.typ === 'uppstallning'){
        // INGEN TYST ÅTERGÅNG (beslut 2026-10-08): kan raden inte ritas som uppställning ska det
        // synas — ett fel, inte en vanlig svarsruta som ser riktig ut men saknar uppställningen.
        // Grindarna fäller sidans JS-fel; namnare-grind namnger det här felet.
        if(!window.UppstYta) throw new Error('UPPSTÄLLNING KAN INTE RITAS: sidan laddar inte js/motor/metod/uppstallning-yta.js ("' + rad.vansterText + '")');
        var _uppst = uppstUppgift(rad);
        if(!_uppst) throw new Error('UPPSTÄLLNING KAN INTE RITAS: "' + rad.vansterText + '" går inte att ställa upp med metoden '
          + (rad.metod || 'mult') + ' (multiplikatorn har högst två siffror)');
        html += '<div class="ovn-uppst" data-metod="mult" data-svar="' + rad.svar + '">'
          + UppstYta.mult.html(_uppst, { tips:false }) + '</div>';
      } else if(rad.typ === 'enkel'){
        html += '<span class="ovn-text ovn-num">' + rad.vansterText + '</span>';
        // FAS2: subtraktion av negativt tal → omskrivningscell (värde-rättad) före svaret. Klassen
        // ak8-in-oms ger uttrycks-läge på den delade keypaden (+ · ( ) aktiva); data-oms = rättvärdet.
        if(harDubbelMinus(rad.vansterText)){
          html += '<input class="ovn-in bred ak8-in-oms" data-oms="' + rad.svar
            + '" inputmode="text" autocomplete="off">';
          html += '<span class="ovn-text">=</span>';
        }
        /* rad.bred (TILLÄGG 2026-12-07, k1 d1): den breda rutan för ett långt svar ("1999,999"). Bredden efter facit är
           GOLVET, och rutan växer med det eleven skriver (Joachim 2026-12-10, K-E: alla svarsrutor växer). Klassen ovn-langsvar, inte bred: AK8_UI tar bort bred från en ruta vars
           facit mäts smalare än golvet + 10 px, och rutan stod då smalare än facit från start. Bredden följer facit (nattens order
           1d, 2026-12-07): --facit-ch = facits antal tecken (karna-b-grund.css). Utan som förut. */
        html += '<input class="ovn-in' + (rad.bred ? ' ovn-langsvar" style="--facit-ch:' + String(rad.svar).length : '') + '" data-svar="' + rad.svar
          + '" inputmode="decimal" autocomplete="off">';
      } else if(rad.typ === 'intervall'){
        // Skriv tal strikt mellan min och max. Två rutor som standard, en ruta om enkelt:true.
        html += '<span class="ovn-text ovn-num">' + rad.vansterText + '</span>';
        html += '<input class="ovn-in ovn-intervall" data-min="' + rad.min + '" data-max="' + rad.max
          + '" data-par="' + radNummer + '" inputmode="decimal" autocomplete="off">';
        if(!rad.enkelt){
          html += '<input class="ovn-in ovn-intervall" data-min="' + rad.min + '" data-max="' + rad.max
            + '" data-par="' + radNummer + '" inputmode="decimal" autocomplete="off">';
        }
        /* ENHETEN EFTER RUTAN (TILLÄGG 2026-12-07, k1 d1 lästal "Skriv en tid som tvåan kan ha fått. ▢ s"): en ruta
           (rad.enkelt) och enheten i samma omslutning, som textradens enhet. Utan rad.enhet som förut. */
        if(rad.enhet && rad.enkelt){
          var _ie = html.lastIndexOf('<input class="ovn-in ovn-intervall"');
          html = html.slice(0, _ie) + '<span class="ovn-enhetsruta">' + html.slice(_ie) + '<span class="ovn-text"> ' + rad.enhet + '</span></span>';
        }
      } else if(rad.typ === 'uttryck'){
        // Bokstäverna rutan ska erbjuda: radens egna vars, annars de som facit använder.
        // svaret är ett algebraiskt uttryck (rättas normaliserat)
        if(rad.likhet){
          html += '<span class="ovn-text ovn-num">' + rad.fraga + '</span>';
          html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
        } else if(rad.efter !== undefined){
          // (a) TILLÄGG: rutan MITT I meningen ("v veckor har ▢ dagar."): frågan flyter inte ut, texten efter följer rutan.
          html += '<span class="ovn-text">' + brakUt(rad.fraga) + '</span>';
        } else {
          html += '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';
        }
        var acceptU = (rad.accept || [rad.svar]).join('|');
        html += '<input class="ovn-in bred" data-uttryck="' + encodeURIComponent(acceptU)
          + '" data-kp="uttryck" data-vars="' + varsAv(rad)
          + '" data-visa="' + rad.svar + '"' + (rad.halv ? ' data-halv="1"' : '') + ' inputmode="text" autocomplete="off">';
        if(rad.efter) html += '<span class="ovn-text">' + brakUt(rad.efter) + '</span>';   // (a)
      } else if(rad.typ === 'parentes'){
        /* FRÅGETEXT (tillägg 2026-11-24, d3 steg 1 nr 5b "Förenkla först … och beräkna sedan värdet när x = 6."):
           valfri rad.fraga står på bokstavens rad, som på luckan och beräkningsraden. Utan fraga som förut. */
        if(rad.fraga) html = fragaPaRaden(html, bokstav, brakUt(rad.fraga));
        /* PARENTES: uttrycket = mellanled = svar. Mellanledet rättas mot UTTRYCKET av
           MellanledRattare (samma termer, parenteserna borttagna, tecknen bytta efter minus),
           slutsvaret av AlgBrak.gradePoly via data-forenkla — alltså ärvd värde+form-rättning.
           Kravet kommer ur raden eller gruppen, annars räknas det fram ur uttrycket (regel 7). */
        var _pk = rad.mellanled || grupp.mellanled
          || (window.MellanledRattare ? window.MellanledRattare.kravAv(rad.uttryck) : null) || 'kravt';
        var _pv = rad.vars || 'xy';
        /* EXTRA LED (d3 del 2, Joachim 2026-10-26): vid minus framför en produkt av två parenteser
           räcker ett led, och "+ led" ger fler. Det obligatoriska ledet rättas efter regeln som förut;
           det valfria står FÖRE det — produkten kvar inom parentes — och rättas på värde. */
        var _px = !!rad.extraLed && _pk !== 'nej' && !delaVidSlash(rad.uttryck);
        if(_px) html += '<div class="ovn-berakna" style="margin-top:0;width:auto;flex:1;">';
        /* uttryckHtml: uppgiften VISAS med staplat bråk, medan uttryck (ren text) matar rättaren.
           Boken visar bråket stående, och ett bråk skrivet på en rad är en annan uppgift att läsa. */
        html += '<span class="ovn-text ovn-num">' + (rad.uttryckHtml || matteUt(rad.uttryck)) + '</span>';
        if(_px) html += extraLed(rad.svar, _pv);
        html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
        /* mellanled:'nej' = raden har MEDVETET inget mellanled, och då ritas ingen ruta. Nivå 3:s
           bråkuppgift är fallet: uttrycket är ett bråk av två parenteser, och mellanledsregeln —
           samma termer, parenteserna borttagna — beskriver inte det steget. Att rita en ruta som
           ingen regel kan rätta vore att be eleven om något som inte går att bedöma. */
        if(_pk !== 'nej'){
          /* ÄR UTTRYCKET ETT BRÅK blir mellanledet TVÅ rutor, staplade: parenteserna borttagna i
             täljaren och i nämnaren var för sig. Varje ruta bär SIN del, och den befintliga
             mellanledsrättaren körs två gånger — samma regel, tillämpad på två ställen. */
          var _pb = delaVidSlash(rad.uttryck);
          if(_pb){
            html += '<span class="ovn-brak">'
              + '<span class="ovn-brak-taljare"><input class="ovn-in" data-parentesmellan="'
              + encodeURIComponent(utanYttre(_pb[0])) + '" data-krav="' + _pk
              + '" data-kp="uttryck" data-vars="' + _pv + '" inputmode="text" autocomplete="off"></span>'
              + '<span class="ovn-brak-strecket"></span>'
              + '<span class="ovn-brak-namnare"><input class="ovn-in" data-parentesmellan="'
              + encodeURIComponent(utanYttre(_pb[1])) + '" data-krav="' + _pk
              + '" data-kp="uttryck" data-vars="' + _pv + '" inputmode="text" autocomplete="off"></span>'
              + '</span>';
          } else {
            html += '<input class="ovn-in bred" data-parentesmellan="' + encodeURIComponent(rad.uttryck)
              + '" data-krav="' + _pk + '" data-kp="uttryck" data-vars="' + _pv + '" inputmode="text" autocomplete="off">';
          }
          html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
        }
        /* data-visa: facitraden läser den för en forenkla-ruta. Utan den stod det
           "rätt svar: undefined" för varje fel svar på raden. */
        html += '<input class="ovn-in bred" data-forenkla="' + encodeURIComponent(rad.svar)
          + '" data-kp="uttryck" data-vars="' + _pv + '" data-visa="' + minusUt(rad.svar)
          + (rad.brak ? '" data-tillat-brak="1' : '') + (rad.tillatEtta ? '" data-tillat-etta="1' : '')
          + '" inputmode="text" autocomplete="off">';
        if(_px) html += ledKnappar() + '</div>';
        /* VALFRI VARDERUTA: uppgiften kan bade be om forenkling och om vardet for ett givet x.
           Dokumentets egen form ar EN uppgift, sa den ritas som en rad och inte som tva. */
        if(rad.varde){
          /* K-B: beräkningen är en KEDJA i tre led — skriv av det förenklade uttrycket, ersätt
             variabeln med siffror, genomför beräkningen. Varje ruta bär sitt eget facit, så att
             grindarna kan fylla dem; "+ led" lägger till ett steg när beräkningen kräver det. */
          var _bv = rad.varde, _bx = _bv.x;
          var _bins = insattningsFacit(rad.svar, _bx);
          html += '<div class="ovn-berakna">';
          html += '<span class="ovn-text">' + _bv.etikett + '</span>';
          html += '<input class="ovn-in bred" data-forenkla="' + encodeURIComponent(rad.svar)
            + '" data-kp="uttryck" data-vars="' + (rad.vars || 'x') + '" data-visa="' + minusUt(rad.svar)
            + '"' + (rad.tillatEtta ? ' data-tillat-etta="1"' : '') + ' inputmode="text" autocomplete="off">';
          html += '<span class="ovn-text">=</span>';
          html += '<input class="ovn-in bred" data-insatt="' + encodeURIComponent(_bins)
            + '" data-insatt-vars="' + (rad.vars || 'x') + '" data-insatt-varde="' + _bv.svar + '"'
            + insattAttr(rad.svar, insattVardenAv(rad.svar, _bx))
            + ' data-kp="uttryck" data-visa="' + _bins + '" inputmode="text" autocomplete="off">';
          html += '<span class="ovn-text ovn-led-extra" hidden>=</span>';
          html += '<input class="ovn-in bred ovn-led-extra" data-mellanvarde="' + _bv.svar
            + '" data-kp="uttryck" data-visa="' + _bv.svar + '" inputmode="text" autocomplete="off" hidden>';
          html += '<span class="ovn-text">=</span>';
          html += '<input class="ovn-in" data-svar="' + _bv.svar + '" inputmode="decimal" autocomplete="off">';
          html += '<button type="button" class="ovn-led-knapp" data-mer>' + LED_TEXT.mer.titel + '</button>';
          html += '<button type="button" class="ovn-led-knapp" data-mindre hidden>' + LED_TEXT.mindre.titel + '</button>';
          html += '</div>';
        }
      } else if(rad.typ === 'likbent'){
        /* LIKBENT TRIANGEL, öppen uppgift: eleven ger ETT exempel på sidor. Rättas på likheten
           2 · ben + bas = omkretsen, inte mot ett facit — många svar är riktiga. */
        var _lv = rad.vars || 'x';
        /* INGA ETIKETTER (Joachims granskning): rutorna är två sidor, inte "ben" och "bas".
           Rättaren prövar därför båda tilldelningarna. Rutorna är smala — i varje står ett kort
           uttryck, och grow växer dem om det behövs. */
        if(brakUt(rad.fraga)) html += '<span class="ovn-text">' + rad.fraga + '</span>';
        html += '<input class="ovn-in" data-likben="' + encodeURIComponent(rad.omkrets)
          + '" data-kp="uttryck" data-vars="' + _lv + '" data-visa="' + minusUt(rad.exempelBen || '')
          + '" inputmode="text" autocomplete="off">';
        html += '<input class="ovn-in" data-likbas="' + encodeURIComponent(rad.omkrets)
          + '" data-kp="uttryck" data-vars="' + _lv + '" data-visa="' + minusUt(rad.exempelBas || '')
          + '" inputmode="text" autocomplete="off">';
      } else if(rad.typ === 'skrivforenkla'){
        /* SKRIVA = FÖRENKLA: två rutor i stället för en. Eleven SKRIVER uppställningen i den
           första och FÖRENKLAR i den andra; står det minus framför en parentes kommer
           mellanledsrutan emellan. Figuren och frågetexten är valfria — en omkrets har figur, ett
           problem har text, och båda använder samma rad. */
        var _kv = rad.vars || varsAv(rad);
        /* SKILLNAD mellan två figurers omkretsar: uppställningen är "(A:s sidor) - (B:s sidor)".
           Den skrivs aldrig ut på sidan (R2) — den är facit och underlag för mellanledet, som får
           sitt krav automatiskt eftersom det står minus framför en parentes. */
        var _kskillnad = !!(rad.sidorA && rad.sidorB);
        /* FRI KEDJA: skillnadsuppgiften har den alltid, och raden kan be om den själv
           (rad.frikedja). Vägen från uppställningen till svaret kan gå över ett eller två steg
           beroende på hur eleven räknar — antalet led ska följa räkningen, inte tvärtom. */
        var _kfri = !!rad.frikedja || _kskillnad;
        var _ku = rad.skriv || (_kskillnad
                 ? '(' + rad.sidorA.join(' + ') + ') - (' + rad.sidorB.join(' + ') + ')'
                 : (rad.sidor ? rad.sidor.join(' + ') : ''));
        var _km = rad.mellanled || grupp.mellanled
          || (rad.skriv && window.MellanledRattare ? window.MellanledRattare.kravAv(rad.skriv) : null);
        /* mellanled:'nej' på raden = MEDVETET inget led, även om gruppen kräver det: ledet vore en
           kopia av svaret (7(x + 4) → 7x + 28). Flaggan räknas ur uttrycket i datan (d3 del 2). */
        if(_km === 'nej') _km = null;
        /* BOKSTAVEN PÅ FRÅGANS RAD (K-A, uppgiftssidan: "a) b) … också de på raden"; Joachim 2026-11-25): med
           frågetext stod bokstaven ensam ovanför kolumnen. Nu flyttas den in på frågans rad (under en eventuell
           figur). Utan fråga men med figur står bokstaven BREDVID figuren, i höjd med dess överkant (Joachims beslut
           samma dag). Utan bokstav ritas raden exakt som förut. */
        var _kl = ((rad.fraga || rad.svg) && bokstav) ? lbl(bokstav) : '';
        if(_kl && html.slice(-_kl.length) === _kl) html = html.slice(0, -_kl.length); else _kl = '';
        html += '<div style="display:flex;flex-direction:column;gap:10px;width:100%;">';
        if(rad.svg) html += (_kl && !rad.fraga)
          ? '<div style="display:flex;align-items:flex-start;gap:10px;">' + _kl
            + '<div class="alg-bild" style="flex:1;min-width:0;">' + rad.svg + '</div></div>'
          : '<div class="alg-bild">' + rad.svg + '</div>';
        if(rad.fraga) html += _kl
          ? '<div style="display:flex;align-items:baseline;gap:10px;">' + _kl
            + '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span></div>'
          : '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';
        /* EXTRA LED (rad.extraLed): som parentesraden — det obligatoriska ledet rättas efter regeln,
           och "+ led" lägger ett valfritt steg FÖRE det. Inte den fria kedjan: där rättas även det
           första ledet bara på värde. */
        var _kx = !!rad.extraLed && !_kfri && !!_km && !!rad.skriv;
        html += (_kfri || _kx) ? '<div class="ovn-berakna">'
                 : '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">';
        html += '<input class="ovn-in bred" data-skriv="' + encodeURIComponent(_ku) + '"'
          + (rad.sidor ? ' data-sidor="' + encodeURIComponent(rad.sidor.join('|')) + '"' : '')
          + (_kskillnad ? ' data-sidor-a="' + encodeURIComponent(rad.sidorA.join('|'))
             + '" data-sidor-b="' + encodeURIComponent(rad.sidorB.join('|')) + '"' : '')
          + (rad.delar ? ' data-delar="' + encodeURIComponent(rad.delar.join('|')) + '"' : '')
          + ' data-kp="uttryck" data-vars="' + _kv + '" data-visa="' + minusUt(_ku)
          + '" inputmode="text" autocomplete="off">';
        /* Det FÖRSTA ledet i en fri kedja är obligatoriskt när regel 7 gäller: det ritas synligt
           och ingår i nämnaren. Utan det hade den fria kedjan tagit bort mellanledskravet — och
           kravet är uppgiftens, inte knappens. */
        if(_kfri && _km && rad.skriv){
          html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
          html += '<input class="ovn-in bred" data-mellanuttryck="' + encodeURIComponent(rad.svar)
            + '" data-kp="uttryck" data-vars="' + _kv + '" data-visa="' + minusUt(rad.svar)
            + '" inputmode="text" autocomplete="off">';
        }
        if(_km && rad.skriv && !_kfri){
          if(_kx) html += extraLed(rad.svar, _kv);
          html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
          html += '<input class="ovn-in bred" data-parentesmellan="' + encodeURIComponent(rad.skriv)
            + '" data-krav="' + _km + '" data-kp="uttryck" data-vars="' + _kv
            + '" inputmode="text" autocomplete="off">';
        }
        /* SKILLNADSUPPGIFTEN får den FRIA KEDJAN i stället för ett fast mellanled: vägen från
           "(A) − (B)" till svaret kan gå över ett eller två steg beroende på hur eleven räknar.
           Ledet är ett UTTRYCK och ska vara värt samma som svaret (data-mellanuttryck). */
        if(_kfri){
          // Dolt tills eleven trycker "+ led" — samma som Beräkna-kedjans extra steg.
          html += '<span class="ovn-text ovn-led-extra" hidden>=</span>';
          html += '<input class="ovn-in bred ovn-led-extra" data-mellanuttryck="' + encodeURIComponent(rad.svar)
            + '" data-kp="uttryck" data-vars="' + _kv + '" data-visa="' + minusUt(rad.svar)
            + '" inputmode="text" autocomplete="off" hidden>';
        }
        html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
        html += '<input class="ovn-in bred" data-forenkla="' + encodeURIComponent(rad.svar)
          + '" data-kp="uttryck" data-vars="' + _kv + '" data-visa="' + minusUt(rad.svar)
          + (rad.brak ? '" data-tillat-brak="1' : '')
          + '" inputmode="text" autocomplete="off">';
        if(_kfri || _kx) html += ledKnappar();
        html += '</div></div>';
      } else if(rad.typ === 'forenkla'){
        // FÖRENKLA (k3 d3): svaret är ett uttryck som ska vara förenklat så långt det går.
        // Rättas av AlgBrak.gradePoly — värde + skriven form, två åtskilda besked. data-vars öppnar
        // variabelknapparna på keypaden för just den här rutan.
        // Utan frågetext står rubriken för frågan ("Beskriv mönstret med en formel") — då ska
        // varken texten eller likhetstecknet ritas, bara rutan.
        var _fr = rad.fragaHtml || rad.fraga || '';
        if(_fr){
          html += '<span class="ovn-text ovn-num">' + _fr + '</span>';
          html += '<span class="ovn-text" style="margin:0 4px;">=</span>';
        }
        html += '<input class="ovn-in bred" data-forenkla="' + encodeURIComponent(rad.svar) + '" data-kp="uttryck" data-vars="' + (rad.vars || 'xy')
          + '" data-visa="' + rad.svar + '"' + (rad.tillatEtta ? ' data-tillat-etta="1"' : '') + ' inputmode="text" autocomplete="off"' + (rad.placeholder ? '' : '') + '>';   // ingen platshållartext (Joachim)
      } else if(rad.typ === 'omkrets'){
        // OMKRETS UR FIGUR: figuren (SVG ur svg-algebrafigur.js) + ett förenklat uttryck som svar.
        html += '<div style="display:flex;flex-direction:column;gap:10px;width:100%;">';
        html += '<div class="alg-bild">' + rad.svg + '</div>';
        html += '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">';
        html += '<span class="ovn-text">' + (rad.fraga || 'Omkrets') + '</span>';
        // MED SIDOR I DATA: en kedjeruta — uppställningen och förenklingen i SAMMA ruta
        // ("x + 3x + x + 3x = 8x"). Utan sidor: som förr, bara det förenklade uttrycket.
        html += rad.sidor
          ? '<input class="ovn-in bred ovn-kedja" data-omkrets="' + encodeURIComponent(rad.svar)
            + '" data-sidor="' + encodeURIComponent(rad.sidor.join('|')) + '" data-kp="uttryck" data-vars="' + (rad.vars || 'xy')
            + '" data-visa="' + rad.sidor.join(' + ') + ' = ' + rad.svar + '" inputmode="text" autocomplete="off">'
          : '<input class="ovn-in bred" data-forenkla="' + encodeURIComponent(rad.svar) + '" data-kp="uttryck" data-vars="' + (rad.vars || 'xy')
            + '" data-visa="' + rad.svar + '" inputmode="text" autocomplete="off">';
        html += '</div></div>';
      } else if(rad.typ === 'oppet'){
        // ÖPPET SVAR: eleven skriver ETT EGET uttryck med bestämt antal termer som förenklas till målet.
        // Många svar är rätt — rättas mot (1) antal termer, (2) värdet. Formen granskas INTE (det ska
        // vara oförenklat).
        html += '<span class="ovn-text" style="min-width:150px;">' + (rad.fraga || '') + '</span>';
        html += '<input class="ovn-in bred" data-oppet="' + encodeURIComponent(rad.mal) + '" data-termer="' + (rad.termer || 4)
          + '" data-kp="uttryck" data-vars="' + (rad.vars || 'x') + '" data-visa="' + rad.mal + '" inputmode="text" autocomplete="off">';
      } else if(rad.typ === 'pyramid'){
        // ADDITIONSPYRAMID: varje ruta = summan av de två under. Rutor med 'fast' är givna, övriga
        // fylls i. EN RUTA = ETT SVAR (egen markering) — flerrutsrad enligt order 2026-09-21.
        html += '<div class="alg-pyramid">';
        rad.rader.forEach(function(r){
          html += '<div class="alg-pyr-rad">';
          r.forEach(function(c){
            /* Rutan är elevsynlig text: minustecknet formateras här, inte i datan. */
            html += (c.fast !== undefined)
              ? '<span class="alg-ruta alg-ruta-fast">' + minusUt(c.fast) + '</span>'
              : '<input class="ovn-in alg-ruta" data-forenkla="' + encodeURIComponent(c.svar) + '" data-kp="uttryck" data-vars="' + (rad.vars || 'xy')
                + '" data-visa="' + minusUt(c.svar) + '" inputmode="text" autocomplete="off">';
          });
          html += '</div>';
        });
        html += '</div>';
      } else if(rad.typ === 'magisk'){
        // MAGISK KVADRAT: rad, kolumn och diagonal ger samma summa = 3 · mittrutan. Lösningen är
        // entydig ur de givna rutorna (kontrollerat vid konstruktionen) → varje ruta rättas mot sitt
        // eget värde och visar egen markering.
        html += '<div class="alg-magisk-wrap">';
        if(rad.summa) html += '<div class="alg-magisk-summa">Summan: <em>' + rad.summa + '</em></div>';
        html += '<div class="alg-magisk">';
        rad.rutor.forEach(function(c){
          html += (c.fast !== undefined)
            ? '<span class="alg-ruta alg-ruta-fast">' + minusUt(c.fast) + '</span>'
            : '<input class="ovn-in alg-ruta" data-forenkla="' + encodeURIComponent(c.svar) + '" data-kp="uttryck" data-vars="' + (rad.vars || 'xy')
              + '" data-visa="' + minusUt(c.svar) + '" inputmode="text" autocomplete="off">';
        });
        html += '</div></div>';
      } else if(rad.typ === 'sidor'){
        // ÖPPEN OMKRETS (C5): figuren + TVÅ sidor som tillsammans ska ge den angivna omkretsen.
        // Paret är svaret → båda rutorna får samma markering, men var och en visar den själv.
        html += '<div style="display:flex;flex-direction:column;gap:10px;width:100%;">';
        if(rad.svg) html += '<div class="alg-bild">' + rad.svg + '</div>';
        html += '<div class="alg-sidor" data-halva="' + encodeURIComponent(rad.halva) + '" data-visa="' + rad.visa + '">';
        html += '<input class="ovn-in bred" data-sida="1" data-kp="uttryck" data-vars="' + (rad.vars || 'x') + '" inputmode="text" autocomplete="off">';
        html += '<span class="ovn-text" style="margin:0 6px;">och</span>';
        html += '<input class="ovn-in bred" data-sida="2" data-kp="uttryck" data-vars="' + (rad.vars || 'x') + '" inputmode="text" autocomplete="off">';
        html += '</div></div>';
      } else if(rad.typ === 'ordtext'){
        // fritext som tolkning (rättas mot lista av godkända formuleringar)
        /* rad.ensam (TILLÄGG 2026-12-07, k1 d1 lästal): frågan står i rubriken; raden är bara rutan. Utan som förut. */
        if(!rad.ensam) html += '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';
        var acceptT = (rad.accept || [rad.svar]).join('|');
        html += '<input class="ovn-in bred" data-nokeypad data-text="' + encodeURIComponent(acceptT)
          + '" data-visa="' + rad.svar + '" inputmode="text" autocomplete="off">';
      } else if(rad.typ === 'bild'){
        // SVG-bild + uttrycks- eller numeriskt svar
        /* BOKSTAVEN PÅ FRÅGANS RAD (K-A, uppgiftssidan; Joachim 2026-11-25): med frågetext stod bokstaven ensam
           ovanför bilden och frågan. Nu står den först på frågans rad, under bilden. Utan fråga eller utan bokstav
           exakt som förut. */
        var _bl = (rad.fraga && bokstav) ? lbl(bokstav) : '';
        if(_bl && html.slice(-_bl.length) === _bl) html = html.slice(0, -_bl.length); else _bl = '';
        html += '<div style="display:flex;flex-direction:column;gap:10px;width:100%;">';
        html += '<div class="alg-bild">' + rad.svg + '</div>';
        html += '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' + _bl;
        html += '<span class="ovn-text">' + (rad.fraga||'') + '</span>';
        if(rad.svarTyp === 'uttryck' && rad.sidor){
          // OMKRETS UR FIGUREN: kedjeruta (uppställning = förenkling), som omkrets-raden.
          html += '<input class="ovn-in bred ovn-kedja" data-omkrets="' + encodeURIComponent(rad.svar)
            + '" data-sidor="' + encodeURIComponent(rad.sidor.join('|')) + '" data-kp="uttryck" data-vars="' + (rad.vars || 'xy')
            + '" data-visa="' + rad.sidor.join(' + ') + ' = ' + rad.svar + '" inputmode="text" autocomplete="off">';
        } else if(rad.svarTyp === 'uttryck'){
          var accB = (rad.accept || [rad.svar]).join('|');
          html += '<input class="ovn-in bred" data-uttryck="' + encodeURIComponent(accB)
            + '" data-kp="uttryck" data-vars="' + varsAv(rad)
            + '" data-visa="' + rad.svar + '" inputmode="text" autocomplete="off">';
        } else if(rad.svarTyp === 'text'){
          var accBt = (rad.accept || [rad.svar]).join('|');
          html += '<input class="ovn-in bred" data-nokeypad data-text="' + encodeURIComponent(accBt)
            + '" data-visa="' + rad.svar + '" inputmode="text" autocomplete="off">';
        } else {
          html += '<input class="ovn-in" data-svar="' + rad.svar + '" inputmode="decimal" autocomplete="off">';
          if(rad.enhet) html += '<span class="ovn-text">' + rad.enhet + '</span>';   // (2026-11-26) "▢ %"
        }
        html += '</div></div>';
      } else if(rad.typ === 'valruta'){
        // Välj rätt uttryck bland alternativ (kan ha flera rätta). Valfri SVG ovanför.
        /* BOKSTAVEN PÅ FRÅGANS RAD (KONVENTIONER: "a) b) bara vid deluppgifter, också de på raden"; Joachim
           2026-11-21). Förr stod bokstaven ensam på en rad ovanför frågan, eftersom frågan och knapparna ligger i
           en kolumn med full bredd. Nu flyttas den in i kolumnen, före frågan (eller före knapparna när frågan
           saknas). Utan bokstav ritas raden exakt som förut. */
        var _vb = bokstav ? lbl(bokstav) : '';
        if(_vb && html.slice(-_vb.length) === _vb) html = html.slice(0, -_vb.length); else _vb = '';
        html += '<div style="display:flex;flex-direction:column;gap:10px;width:100%;">';
        if(rad.svg) html += '<div class="alg-bild">' + rad.svg + '</div>';
        var ratta = (rad.ratt || []).join('|');
        var flera = rad.flera ? '1' : '';
        /* MATTE (TILLÄGG 2026-11-26, procent åk7): rad.matte = true ritar frågan och alternativen som matematik
           (bråken staplade, K-H). Värdet som rättas (data-val) är datans text, som förut. Utan flaggan som förut. */
        var _vm = rad.matte ? matteUt : function(x){ return x; };
        var _vg = '<div class="valruta-grid" data-ratt="' + encodeURIComponent(ratta) + '" data-flera="' + flera + '">';
        rad.alt.forEach(function(a){
          _vg += '<button type="button" class="valruta-btn" data-val="' + encodeURIComponent(a) + '">' + _vm(a) + '</button>';
        });
        _vg += '</div>';
        if(rad.matte && rad.fraga) rad = Object.assign({}, rad, { fraga: matteUt(rad.fraga) });
        if(!_vb){
          html += '<span class="ovn-text" style="min-width:160px;">' + (rad.fraga||'') + '</span>' + _vg;
        } else if(rad.fraga){
          html += '<div style="display:flex;align-items:baseline;gap:10px;">' + _vb + '<span class="ovn-text" style="min-width:160px;">' + rad.fraga + '</span></div>' + _vg;
        } else {
          html += '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' + _vb + _vg + '</div>';
        }
        html += '</div>';
      } else if(rad.typ === 'paraihop'){
        /* PARA IHOP (TILLÄGG, Joachim 2026-11-21: "Para-ihop är EN deluppgift"). En rad = en deluppgift med EN
           bokstav (ingen alls om den är gruppens enda, K-A). Valfri fråga (bokstaven står på dess rad),
           meningarna (rad.meningar: "A. …", "B. …") under varandra, sedan varje post (rad.par: {fraga, ratt}) med
           bokstavsknapparna (rad.alt) på samma rad. Varje post rättas och loggas som en valruta. */
        var _pb = bokstav ? lbl(bokstav) : '';
        if(_pb && html.slice(-_pb.length) === _pb) html = html.slice(0, -_pb.length); else _pb = '';
        // rad.matte (TILLÄGG 2026-11-26, procent åk7): meningarna och posterna som matematik (bråken staplade).
        var _pm = rad.matte ? matteUt : function(x){ return x; };
        html += '<div style="display:flex;flex-direction:column;gap:10px;width:100%;">';
        if(rad.fraga) html += '<div style="display:flex;align-items:baseline;gap:10px;">' + _pb + '<span class="ovn-text">' + rad.fraga + '</span></div>';
        else if(_pb) html += _pb;
        if(rad.meningar) html += '<div class="ovn-text" style="line-height:1.8;">' + rad.meningar.map(_pm).join('<br>') + '</div>';
        rad.par.forEach(function(pp){
          html += '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;"><span class="ovn-text" style="min-width:240px;">' + _pm(pp.fraga) + '</span>'
            + '<div class="valruta-grid" data-ratt="' + encodeURIComponent([].concat(pp.ratt).join('|')) + '" data-flera="">';
          rad.alt.forEach(function(a){
            html += '<button type="button" class="valruta-btn" data-val="' + encodeURIComponent(a) + '">' + a + '</button>';
          });
          html += '</div></div>';
        });
        html += '</div>';
      } else if(rad.typ === 'stegrad' || rad.typ === 'brakrad'){
        // STEGRADEN och BRÅKRADEN (2026-11-27, procent moment 3): frågan på bokstavens rad, sedan raderna (stegradHtml).
        if(rad.fraga) html = fragaPaRaden(html, bokstav, matteUt(rad.fraga));
        /* ETIKETTEN PÅ STEGRADEN (Joachim 2026-12-19, procent moment 5 Blad 6 uppgift 4 b: "Skola A:", "Skola B:", som i
           facit): rad.etikett på egen rad ovanför stegraden, efter frågan, som en rad "Klass A:" (rad.fraga utan bokstav)
           och tvåstegets etiketter. Gäller den vanliga stegraden (inte helheter eller mr, som har egna etiketter).
           Utan fältet som förut. */
        if(rad.etikett && rad.typ === 'stegrad' && !rad.helheter && !rad.mr)
          html += '<span class="ovn-text" style="flex-basis:100%;">' + matteUt(rad.etikett) + '</span>';
        html += rad.typval ? typvalHtml(rad.typval) + typvalDold(stegradHtml(rad)) : stegradHtml(rad);   // typvalet
      } else if(rad.typ === 'flerled' && (rad.led || []).some(function(l){ return l.form || l.text != null; })){
        /* FORMKEDJAN (TILLÄGG, Joachim 2026-11-26, procent åk7 moment 1): flerled med en FORM PER LED —
           "12/16 = 3/4 = 0,75 = 75 %". Varje led är en formruta (formRuta: bråk, enklaste form, hundradelar,
           decimalform, procentform) eller en given text ({ text: '75 %' }). Kedjan börjar med rad.vansterText (givet,
           staplat) eller med första ledet; led.tecken = '≈' i stället för '=' före ledet (tredjedelar). Valfritt:
           rad.etikett före kedjan ("blå:"), rad.svg — figuren ovanför kedjan. Utan form/text i leden: som förut.
           TECKNET FÖRE FÖRSTA LEDET (k1 d8 blad 1.2, 2026-12-04: "≈ ▢ kr"): har första ledet ett eget tecken och kedjan
           ingen vansterText står tecknet före rutan. Utan led.tecken som förut. */
        var _fk = '', _fforst = true;
        if(rad.etikett) _fk += '<span class="ovn-text">' + matteUt(rad.etikett) + '</span>';
        if(rad.vansterText != null){ _fk += '<span class="ovn-text ovn-num">' + matteUt(rad.vansterText) + '</span>'; _fforst = false; }
        rad.led.forEach(function(l){
          if(!_fforst || l.tecken) _fk += '<span class="ovn-text" style="margin:0 3px;">' + (l.tecken || '=') + '</span>';
          _fforst = false;
          _fk += l.text != null ? '<span class="ovn-text ovn-num">' + matteUt(l.text) + '</span>' : formRuta(l);
        });
        if(rad.typval){
          // TYPVALET: deluppgiftens fråga på bokstavens rad, valet, och kedjan dold tills valet är rätt.
          if(rad.fraga) html = fragaPaRaden(html, bokstav, matteUt(rad.fraga));
          html += typvalHtml(rad.typval) + typvalDold('<div class="ovn-formkedja" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">' + _fk + '</div>');
        }
        else if(rad.svg) html += '<div style="display:flex;flex-direction:column;gap:10px;"><div class="alg-bild">' + rad.svg + '</div>'
          + '<div class="ovn-formkedja" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">' + _fk + '</div></div>';
        /* FRÅGAN OVANFÖR KEDJAN (k1 d8 blad 1.2, 2026-12-04: "Miniräknaren visar 0,368421053." och sedan
           "0,368421053 ≈ ▢ = ▢ %"): frågan på bokstavens rad, kedjan hel på raden under (K-D: bryts strukturerat,
           aldrig mitt i kedjan). Som typvalets layout, utan valet. */
        else if(rad.fraga){
          html = fragaPaRaden(html, bokstav, matteUt(rad.fraga));
          html += '<div class="ovn-formkedja" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">' + _fk + '</div>';
        }
        else html += _fk;
      } else if(rad.typ === 'flerled'){
        // Horisontell likhetskedja: uppgift = [insättning] = [förenkling] = [svar]
        // led-objekt: {accept:[...], visa:'...'} ; sista ledet {svar:tal}
        // Stöd för bråk i visat uttryck via rad.vansterHtml (annars rad.vansterText).
        if(rad.avskrift){
          /* AVSKRIFTSRUTAN (TILLÄGG, Joachim 2026-11-21): eleven skriver SJÄLV av uttrycket med talet insatt
             ("200 + 60 · 5") — det insatta uttrycket står aldrig tryckt. Rutan rättas på FORM som kedjans led
             (data-form, jamforForm: faktorer och termer får byta ordning). Uttrycket med variabeln får stå
             tryckt (rad.vansterText), på egen rad ovanför kedjan; rad.fraga likaså. */
          if(rad.fraga) html = fragaPaRaden(html, bokstav, brakUt(rad.fraga));
          /* Utan fråga ÄR det tryckta uttrycket uppgiftstexten ("Beräkna. a) 4 + 3 · 6") — bokstaven på dess rad
             (KONVENTIONER: bokstaven på samma rad som uppgiftstexten). Med fråga som förut, på egen rad under. */
          if(!rad.fraga && (rad.vansterHtml || rad.vansterText)) html = fragaPaRaden(html, bokstav, '<span class="ovn-num">' + (rad.vansterHtml || matteUt(rad.vansterText)) + '</span>');
          else if(rad.vansterHtml || rad.vansterText) html += '<span class="ovn-text ovn-num" style="flex-basis:100%;">' + (rad.vansterHtml || matteUt(rad.vansterText)) + '</span>';
          var _av = rad.avskrift, _avacc = (_av.accept || [_av.visa]).join('|');
          // INSÄTTNING (2026-11-27): uttrycket med variabeln (rad.uttryck, annars raden före i gruppen) → rättas som insättning.
          var _avU = rad.uttryck || rad.insattUttryck, _avIns = _avU ? insattAttr(_avU, insattVardenUrFacit(_av.visa, _avU)) : '';
          html += '<input class="ovn-in bred" data-form="' + encodeURIComponent(_avacc)
            + '" data-visa="' + _av.visa + '"' + _avIns + ' inputmode="text" autocomplete="off" style="min-width:96px;">';
        } else {
          html += '<span class="ovn-text ovn-num">' + (rad.vansterHtml || rad.vansterText) + '</span>';
        }
        html += '<span class="ovn-text" style="margin:0 3px;">=</span>';
        rad.led.forEach(function(led, li){
          var arSvar = (li === rad.led.length - 1);
          if(arSvar){
            html += '<input class="ovn-in" data-svar="' + led.svar + '" inputmode="decimal" autocomplete="off" style="min-width:70px;">';
            if(rad.avskrift && rad.enhet) html += '<span class="ovn-text">' + rad.enhet + '</span>';   // enheten efter svaret ("28 kr")
          } else {
            var acc = (led.accept || [led.visa]).join('|');
            html += '<input class="ovn-in bred" data-form="' + encodeURIComponent(acc)
              + '" data-visa="' + led.visa + '" inputmode="text" autocomplete="off" style="min-width:96px;">';
            html += '<span class="ovn-text" style="margin:0 3px;">=</span>';
          }
        });
      } else if(rad.typ === 'text' && rad.enhet){
        /* ENHETEN EFTER RUTAN (TILLÄGG 2026-11-26, procent åk7: "Hur många procent …? ▢ %"): rutan och enheten i
           samma omslutning, så att K-K:s svarspar tar med enheten. En kort talruta (K-E). Utan enhet som förut. */
        /* rad.ensam och rad.bred (TILLÄGG 2026-12-07, k1 d1 lästal): ensam = frågan står i rubriken, raden är rutan och
           enheten; bred = den breda rutan (ett stort tal, "150 000 000 km"; bredden efter facit är golvet, rutan växer). Utan som förut. */
        if(!rad.ensam) html += '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';
        html += '<span class="ovn-enhetsruta"><input class="ovn-in' + (rad.bred ? ' ovn-langsvar" style="--facit-ch:' + String(rad.svar).length : '') + '" data-svar="' + rad.svar
          + '" inputmode="decimal" autocomplete="off"><span class="ovn-text"> ' + rad.enhet + '</span></span>';
      } else if(rad.typ === 'text'){
        if(!rad.ensam) html += '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';   // rad.ensam: se ovan
        html += '<input class="ovn-in bred" data-svar="' + rad.svar
          + '" inputmode="decimal" autocomplete="off">';
      } else if(rad.typ === 'term'){
        // Dela upp ett tal i summa av termer – godtar alla korrekta uppdelningar
        html += '<span class="ovn-text" style="min-width:140px;">' + rad.fraga + '</span>';
        html += '<input class="ovn-in bred" data-term="' + rad.summa + '" data-antal="' + (rad.antal||2)
          + '" inputmode="text" autocomplete="off">';   // platshållare: ledning, ej exempel (10+8=18 var facit-läcka)
      } else if(rad.typ === 'tvatal'){
        // Två tal i valfri ordning. rad.ensam (2026-12-07): frågan står i rubriken, raden är "▢ och ▢".
        if(!rad.ensam) html += '<span class="ovn-text" style="flex:1;min-width:160px;">' + brakUt(rad.fraga) + '</span>';
        html += '<input class="ovn-in" data-tvatal="' + rad.tal.join(',') + '" data-pos="0" inputmode="decimal" autocomplete="off" style="width:80px;">';
        html += '<span class="ovn-text">och</span>';
        html += '<input class="ovn-in" data-tvatal="' + rad.tal.join(',') + '" data-pos="1" inputmode="decimal" autocomplete="off" style="width:80px;">';
      } else if(rad.typ === 'tecken'){
        /* TECKENRUTAN (TILLÄGG, Joachim 2026-11-22, Prioriteringsregeln "sätt in +, − eller · i rutorna"): åttans
           teckenruta, utbruten till delad komponent (AK8_UI.teckenKnappar/bindTecken, tecken.css). text har '___' där
           rutorna står; ratt = det rätta tecknet per ruta. Varje ruta rättas som en valruta (en ruta = ett svar). */
        var _tbit = rad.text.split('___'), _trat = [].concat(rad.ratt), _ttxt = '';
        /* rad.matte (tillägg 2026-12-23, Bråk d4 "5/9 ▢ 7/9"): texten som matematik, bråken staplade (matteUt). Utan som förut. */
        _tbit.forEach(function(b, bi){
          if(b !== '') _ttxt += rad.matte ? matteUt(b) : b;
          if(bi < _tbit.length - 1) _ttxt += '<span class="ak8-teckenslot ovn-tecken" data-ratt="' + encodeURIComponent(_trat[Math.min(bi, _trat.length - 1)]) + '">'
            + AK8_UI.teckenKnappar(rad.alt) + '</span>';
        });
        html += '<span class="ovn-text ovn-num" style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;">' + _ttxt + '</span>';
      } else if(rad.typ === 'lucka'){
        // text innehåller '__' där luckan ska sitta. FLERA LUCKOR (d3 del 2, "▢ suddgummin och ▢
        // anteckningsböcker"): svar är då en lista, en per lucka, och varje ruta bär sitt eget facit.
        var bitar = rad.text.split('__'), _lsv = [].concat(rad.svar);
        /* TALFÖLJD I MENINGEN (rad.tabb, TILLÄGG Joachim 2026-11-30, Mönster steg 2 och 3, KONVENTIONER §3 "Talföljder"):
           "8   11   14   17   Differensen är ▢", "11   ▢   25   32   ▢   46" — tabbtecken i texten blir talföljdens
           fasta mellanrum och minus blir − (matteUt); rutans facit visas som talet står ("−3", "0,4": data-foljd).
           Rättningen som förut (data-svar). Utan rad.tabb som förut. */
        var _lut = rad.tabb ? matteUt : function(x){ return x; };
        /* UTTRYCKSRUTAN SOM LUCKA (TILLÄGG Joachim 2026-12-01, Mönster steg 4): en lucka vars svar är { uttryck, accept? }
           är bladkärnans uttrycksruta (data-uttryck, variabeln rad.vars): "Differensen är ▢. Tal nummer 0 är ▢. Uttrycket
           är ▢". Rättningen är uttrycksrutans (KONVENTIONER fall 2 när facit har bokstäver). Med rad.tabb står frågan
           (talföljden på raden ovanför) också med talföljdens mellanrum. Utan dem som förut. */
        if(rad.fraga) html = fragaPaRaden(html, bokstav, rad.tabb ? matteUt(rad.fraga) : brakUt(rad.fraga));
        /* LUCKAN I EN TÄLJARE (tillägg 2026-11-24, metodträningens R2 nr 5 "[□ | 4] + 3 = 8"): direkt efter luckan
           "/<tal>" → luckan står som täljare i ett staplat bråk med talet som nämnare (K-H). Annars som förut. */
        /* LUCKAN I EN NÄMNARE (tillägg 2026-12-23, Bråk d1 Hela tal i bråkform: "3 = 12/▢"): direkt före luckan "<tal>/" →
           luckan står som nämnare i ett staplat bråk med talet som täljare, spegelbilden av luckan i en täljare. */
        var _lt = null;
        bitar.forEach(function(b, bi){
          var _ln = bi > 0 ? /^\/(\d+)/.exec(b) : null;
          if(_ln) b = b.slice(_ln[0].length);
          _lt = bi < bitar.length - 1 ? /(\d+)\/$/.exec(b) : null;
          if(_lt) b = b.slice(0, -_lt[0].length);
          if(b !== '') html += '<span class="ovn-text ovn-num">' + _lut(b) + '</span>';
          if(bi < bitar.length - 1){
            var _lsvar = _lsv[Math.min(bi, _lsv.length - 1)];
            var _lin = _lsvar && typeof _lsvar === 'object' && _lsvar.uttryck != null
              ? uttrycksRuta(_lsvar.uttryck, _lsvar.accept || [_lsvar.uttryck], rad.vars || 'n', false, 'lucka')
              : '<input class="ovn-in lucka" data-svar="' + _lsvar + '"'
                + (rad.tabb ? ' data-foljd="1" data-visa="' + foljdTal(_lsvar) + '"' : '') + ' inputmode="decimal" autocomplete="off">';
            var _nast = /^\/(\d+)/.exec(bitar[bi + 1] || '');
            /* SKILJETECKNET STANNAR VID RUTAN (rad.tabb, 2026-12-01): "Differensen är ▢. Tal nummer 0 är ▢." — punkten eller
               kommat direkt efter rutan står i samma omslutning som rutan, så att raden aldrig bryts mellan dem. */
            var _skilje = !_nast && rad.tabb ? /^[.,:;!?]/.exec(bitar[bi + 1] || '') : null;
            if(_skilje){ bitar[bi + 1] = bitar[bi + 1].slice(1); _lin = '<span class="ovn-lucka-hop" style="display:inline-flex;align-items:center;white-space:nowrap;">'
              + _lin + '<span class="ovn-text ovn-num">' + _skilje[0] + '</span></span>'; }
            html += _nast ? '<span class="ovn-brak ovn-lucka-brak"><span class="ovn-brak-taljare">' + _lin
              + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + _nast[1] + '</span></span>'
              : _lt ? '<span class="ovn-brak ovn-lucka-brak"><span class="ovn-brak-taljare">' + _lt[1]
              + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + _lin + '</span></span>' : _lin;
          }
        });
      } else if(rad.typ === 'berakna'){
        /* BERÄKNA PÅ ETT GIVET UTTRYCK (d3 del 2, Lina): uttrycket står i uppgiften, och kedjan är
           Beräkna-kedjans — ersätt variabeln med talet, räkna, svaret. Ersättningsledet byggs
           mekaniskt ur uttrycket med samma funktion som K-B:s kedja; "+ led" ger ett steg till. */
        var _rb = insattningsFacit(rad.uttryck, rad.x);
        if(rad.fraga) html = fragaPaRaden(html, bokstav, brakUt(rad.fraga));
        html += '<div class="ovn-berakna">';
        html += '<input class="ovn-in bred" data-insatt="' + encodeURIComponent(_rb)
          + '" data-insatt-vars="' + (rad.vars || 'x') + '" data-insatt-varde="' + rad.svar + '"'
          + insattAttr(rad.uttryck, insattVardenAv(rad.uttryck, rad.x))
          + ' data-kp="uttryck" data-visa="' + _rb + '" inputmode="text" autocomplete="off">';
        html += '<span class="ovn-text ovn-led-extra" hidden>=</span>';
        html += '<input class="ovn-in bred ovn-led-extra" data-mellanvarde="' + rad.svar
          + '" data-kp="uttryck" data-visa="' + rad.svar + '" inputmode="text" autocomplete="off" hidden>';
        html += '<span class="ovn-text">=</span>';
        html += '<input class="ovn-in" data-svar="' + rad.svar + '" inputmode="decimal" autocomplete="off">';
        if(rad.enhet) html += '<span class="ovn-text">' + rad.enhet + '</span>';
        html += '<button type="button" class="ovn-led-knapp" data-mer>' + LED_TEXT.mer.titel + '</button>';
        html += '<button type="button" class="ovn-led-knapp" data-mindre hidden>' + LED_TEXT.mindre.titel + '</button>';
        html += '</div>';
      } else if(rad.typ === 'overslag'){
        // [Vänster] (≈ eller =) [mellanled-input] = [svar-input]
        /* FRÅGA OCH ENHET (TILLÄGG, Joachim 2026-12-10, k1 d8 — svar på frågan före order 3): rad.fraga står på
           bokstavens rad och raden hel under, som formkedjans fråga ("Elin köper tre varor … Avrunda varje pris till
           tiotal." och sedan "48,90 + 31,50 + 19,95 ≈ ▢ = ▢ kr"); rad.enhet står efter svarsrutan, i samma omslutning
           (K-K). data-visa = facits FÖRSTA led, som facitraden visar när ledet är fel: mellan kan vara en lista med
           båda ordningarna ("400 + 500|500 + 400"). Utan fraga och enhet ritas raden som förut. */
        var mellanTecken = rad.tecken || '=';
        var _ov = '<span class="ovn-text ovn-num">' + rad.vansterText + '</span>'
          + '<span class="ovn-text" style="margin:0 2px;">' + mellanTecken + '</span>'
          + '<input class="ovn-in bred" data-mellan="' + rad.mellan + '" data-visa="' + String(rad.mellan).split('|')[0]
          + '" inputmode="text" autocomplete="off">'
          + '<span class="ovn-text">=</span>';
        var _ovSvar = '<input class="ovn-in" data-svar="' + rad.svar + '" inputmode="decimal" autocomplete="off">';
        _ov += rad.enhet ? '<span class="ovn-enhetsruta">' + _ovSvar + '<span class="ovn-text"> ' + rad.enhet + '</span></span>' : _ovSvar;
        if(rad.fraga){
          html = fragaPaRaden(html, bokstav, matteUt(rad.fraga));
          html += '<div class="ovn-formkedja" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">' + _ov + '</div>';
        } else html += _ov;
      } else if(rad.typ === 'prio'){
        // Lodrät uppställning: uppgiftsrad överst, sedan steg-rad(er) med
        // [vänsterled-ruta] = [svar-ruta]. Vänsterledet rättas på värde, svaret exakt.
        html = html.replace('class="ovn-rad"', 'class="ovn-rad prio-rad"');
        html += '<div class="prio-block">';
        html += '<div class="prio-uppgift"><span class="ovn-num">' + rad.vansterText + '</span><span class="prio-eq">=</span></div>';
        var steg = rad.steg || [];
        steg.forEach(function(st, si){
          var arSista = (si === steg.length - 1);
          html += '<div class="prio-steg">';
          html += '<input class="ovn-in prio-vl" data-vl="' + st.vlValue + '" inputmode="text" autocomplete="off">';
          html += '<span class="prio-eq">=</span>';
          if(arSista){
            html += '<input class="ovn-in prio-svar" data-svar="' + rad.svar + '" inputmode="decimal" autocomplete="off">';
          } else {
            html += '<span class="prio-tom"></span>';
          }
          html += '</div>';
        });
        html += '</div>';
        html += '</div>';
        return;
      } else if(rad.typ === 'mellan'){
        // [Vänster]  = [mellanled-input]  = [svar-input]
        html += '<span class="ovn-text ovn-num">' + rad.vansterText + '</span>';
        // FACIT VISAR FÖRSTA LEDET (Joachim 2026-12-10, nattorder del 2 punkt 4), som överslagsraden: data-visa.
        html += '<input class="ovn-in bred" data-mellan="' + rad.mellan + '" data-visa="' + String(rad.mellan).split('|')[0]
          + '" inputmode="text" autocomplete="off">';
        html += '<span class="ovn-text">=</span>';
        html += '<input class="ovn-in" data-svar="' + rad.svar
          + '" inputmode="decimal" autocomplete="off">';
      }
      html += '</div>';
    }
    html += '</div>';
    if(_remsa && gi === _remsaTom - 1) html += '</div>';   // prislisteradens yta slutar efter sista uppgiften som använder den
    radNummer = 0; bokstavNr = 0; // bokstäver räknas om per grupp
  });

  // räkna om labels per grupp
  html += '</div>';

  // Knappsats – samma stil som öva-delen
  html += '<div class="ovn-wrap" style="padding-top:0;">';
  // Keypaden ligger INTE i bladet: en per sida monteras i body av bygg_blad (se där).

  html += '<div class="ovn-kontroll-rad">'
    + '<button type="button" class="ovn-kontroll" data-action="kontroll">Kontrollera</button>'
    /* "Börja om" (KONVENTIONER, uppgiftssidan; Joachim 2026-11-21): kärnans default matchar standarden ordagrant —
       förr "Återställ", som drev isär från problemlösningens "Börja om". */
    + '<button type="button" class="ovn-aterstall" data-action="reset">Börja om</button>'
    + (kanNyttBlad(blad) ? '<button type="button" class="ovn-aterstall" data-action="nytt-blad">↻ Nytt blad med andra tal</button>' : '')
  + '</div>';

  html += '<div class="ovn-sammanf" data-sammanf style="display:none;"></div>';

  html += '<div class="ovn-skriv-ut"><button type="button" data-action="print">↗ Skriv ut bladet</button></div>';
  html += '</div>';
  return html;
}

  // Variablerna en uttrycksruta ska erbjuda: radens vars om den finns, annars bokstäverna i facit
  // (AlgBraks sex: x y a b c n). Utan detta står bokstavsknapparna grå och eleven kan inte svara.
  function varsAv(rad){
    if(rad && rad.vars) return rad.vars;
    var t = String((rad && rad.svar) || '') + ' ' + (((rad && rad.accept) || []).join(' '));
    var ut = '';
    ['x', 'y', 'a', 'b', 'c', 'n'].forEach(function(v){ if(t.indexOf(v) >= 0 && ut.indexOf(v) < 0) ut += v; });
    return ut || 'x';
  }

/* VALT STEG per blad i den här sidvisningen. Elevens FRAMSTEG bor i NivaRad:s egna
   localStorage-nycklar; det här är bara vilken knapp som är intryckt just nu. */
var NIVA_VAL = {};

/* NIVÅRADEN RITAD (eller OMRITAD) på en yta. Tillståndet — vad som är upplåst — läses av
   NivaRad när raden ritas, så varje upplåsning måste rita om raden. Bladet byggs INTE om:
   elevens svar och sammanfattningen står kvar. */
function ritaNivaRad(rotEl){
  var def = rotEl && rotEl.__nivaDef;
  if(!def || !window.NivaRad) return;
  var bid = String(rotEl.id || '').replace('sheet-', '');
  var antal = NivaRad.antal(def);
  var vald = NIVA_VAL[bid] || 1;
  if(!def.nivaer || !def.nivaer[vald]) vald = 1;
  var hall = document.createElement('div');
  hall.innerHTML = NivaRad.html({ antal: antal, niva: vald,
    prefix: def.nivaPrefix || 'blad', bladId: bid });
  var ny = hall.firstChild;
  if(!ny) return;
  var gammal = rotEl.querySelector('.niva-rad');
  if(gammal && gammal.parentElement) gammal.parentElement.replaceChild(ny, gammal);
  else {
    var rub = rotEl.querySelector('h2');
    if(rub) rub.insertAdjacentElement('afterend', ny);
    else rotEl.insertAdjacentElement('afterbegin', ny);
  }
  NivaRad.bind(rotEl, function(n){ NIVA_VAL[bid] = n; bygg_blad(rotEl, def); });
}

/* NYTT BLAD (2026-11-10, åk8 k2 d1): ett nytt blad byggs av BLADETS egen funktion (blad.nyttBlad, t.ex.
   blad-ak8-alg1.js: samma blad med nästa frö) eller, som förut, av sidans globala byggSheet (sjuans k1 d5–d7).
   SKYDDET: knappen ritas, och det automatiska bytet sker, bara när något av dem finns — åttans algebra hade
   kanGenerera men ingen byggSheet, så knappen var död ("byggSheet is not defined") och "Nytt blad med andra
   tal kommer …" följdes aldrig av något blad. */
function kanNyttBlad(blad){
  return !!(blad && blad.kanGenerera) && (typeof blad.nyttBlad === 'function' || typeof byggSheet === 'function');
}
function byggNyttBlad(rotEl, blad, variant){
  if(typeof blad.nyttBlad === 'function') return blad.nyttBlad(rotEl, variant);
  if(typeof byggSheet === 'function') return byggSheet(rotEl.id.replace('sheet-',''), variant, false);
}

// Faktorträdets markering (✓/✗ och facit efter trädet) bort.
function ftradRensa(d){
  d.classList.remove('correct', 'wrong');
  var n = d.nextElementSibling;
  while(n && n.classList && (n.classList.contains('ovn-mark') || n.classList.contains('ovn-fasit'))){ var t = n; n = n.nextElementSibling; t.remove(); }
}
function bygg_blad(rotEl, blad){
  /* NIVÅER I ETT BLAD — delad funktion, inte en kopia per motorfil (A1). Bär datan `nivaer`
     ({1:{...}, 2:{...}}) väljer kärnan steget, ritar den delade NivaRad-raden under rubriken och
     bygger om bladet vid klick. Stegets fält (titel, intro, exempel, grupper) vinner över
     bladets. Ett blad utan `nivaer` går förbi orört — fjorton bladsidor delar den här kärnan. */
  if(blad && blad.nivaer){
    var _bid = String(rotEl.id || '').replace('sheet-', '');
    var _antal = window.NivaRad ? NivaRad.antal(blad) : 1;
    var _vald = NIVA_VAL[_bid] || 1;
    if(!blad.nivaer[_vald]) _vald = 1;
    var _steg = Object.assign({}, blad, blad.nivaer[_vald]);
    delete _steg.nivaer;
    _steg.niva = _vald;
    _steg.nivaAntal = _antal;
    rotEl.__nivaDef = blad;        // full definition kvar på ytan, för omritning av raden
    bygg_blad(rotEl, _steg);
    /* Antalet steg i DOM:en: grindarna ska kunna mäta att raden speglar datan utan att läsa
       datafilen. Samma linje som data-logg och data-mellanled. */
    var _ark = rotEl.querySelector('.ovn-sheet') || rotEl;
    _ark.setAttribute('data-nivaer', _antal);
    _ark.setAttribute('data-niva-prefix', blad.nivaPrefix || 'blad');
    ritaNivaRad(rotEl);
    return;
  }
  /* INSÄTTNINGEN (2026-11-27): en beräkningsrad med avskrift (flerled) utan eget uttryck får uttrycket med variabeln
     ur raden före i gruppen ("Fyll i ett uttryck för omkretsen: x + x + 7" → "Beräkna omkretsen när x = 4"). */
  ((blad && blad.grupper) || []).forEach(function(gr){
    var forra = null;
    (gr.rader || []).forEach(function(r){
      if(!r) return;
      if(r.typ === 'flerled' && r.avskrift && !r.uttryck && forra) r.insattUttryck = forra;
      if(typeof r.svar === 'string' && /[a-zåäö]/i.test(r.svar)) forra = r.svar;
    });
  });
  rotEl.innerHTML = bladHTML(blad);
  valradKoppla(rotEl);   // valrutorna: på en rad, eller under varandra (2026-11-27)
  /* FAKTORTRÄDEN (rad.typ 'faktortrad', 2026-12-07): repetitionsprovets komponent monteras på sin plats. En ändring i
     trädet tar bort trädets egen markering, som en ändrad ruta. Utan komponenten på sidan: ett fel, ingen tyst ruta. */
  rotEl.querySelectorAll('.ovn-ftrad').forEach(function(d){
    if(!window.Faktortrad) throw new Error('FAKTORTRÄDET KAN INTE RITAS: sidan laddar inte js/repprov/faktortrad.js');
    var t = window.Faktortrad.skapa({ tal: parseInt(d.dataset.ftrad, 10), onAndring: function(){ ftradRensa(d); } });
    d.__ft = t; d.appendChild(t.el);
  });

  // K-A: bort med bokstaven där gruppen bara har EN deluppgift. Mäts i den färdiga sidan, i
  // samma termer som vakten — kärnornas egna räkningar av "deluppgift" går isär.
  if(window.AK8_UI && AK8_UI.enDeluppgiftUtanBokstav) AK8_UI.enDeluppgiftUtanBokstav(rotEl);
  // K-A: bort med bokstaven där gruppen bara har EN deluppgift. Mäts i den färdiga sidan, i
  // samma termer som vakten — kärnornas egna räkningar av "deluppgift" går isär.
  if(window.AK8_UI && AK8_UI.enDeluppgiftUtanBokstav) AK8_UI.enDeluppgiftUtanBokstav(rotEl);
  // Räkna om radbokstäver så att varje grupp börjar om från 'a'
  rotEl.querySelectorAll('.ovn-grupp').forEach(function(g){
    var bok = 96;
    g.querySelectorAll('.ovn-label').forEach(function(etikett){
      bok++;
      etikett.textContent = String.fromCharCode(bok) + ')';
    });
  });

  var inputs = Array.from(rotEl.querySelectorAll('.ovn-in'));
  var fokus = 0;

  // Tab/Enter -> nästa input. Ångra rättning så fort man ändrar.
  inputs.forEach(function(inp, i){
    inp.addEventListener('focus', function(){ fokus = i; });
    inp.addEventListener('input', function(){
      inp.classList.remove('correct','wrong');
      egnaMarken(inp);   // rutans egen ✓/✗ + facit bort vid ändring (inte grannarnas)
      // Mellanrum runt räknetecken i mellanledsrutan: DELAD rutin (AK8_UI.autoSpace), samma som
      // åttans blad och k3. Här låg förr en egen som bara kände + och − — den skrev "5·2 − 3",
      // mellanrum runt minus men inte runt gånger. Två rutiner för samma sak driver isär.
      if(inp.dataset.form !== undefined && window.AK8_UI && AK8_UI.autoSpace) AK8_UI.autoSpace(inp);
    });
  });

  // Knappsats – EN delad AK8_UI-keypad per sida (inte en per blad): monteras i document.body (utanför
  // blad-mounts/ev. transform) och binds mot hela sidan → följer fokus över alla blad, Enter→nästa ruta,
  // kontext-gråning, ⌫. Mönstret ur d1/d2 (a320f04), sedan 2026-09-19 kärnans för alla blad.
  if(window.AK8_UI && !document.getElementById('ovn-keypad-shared')){
    var _kw = document.createElement('div'); _kw.innerHTML = AK8_UI.keypadHTML();
    var _kp = _kw.firstChild; if(_kp){
      _kp.id = 'ovn-keypad-shared'; document.body.appendChild(_kp); AK8_UI.bindKeypad(document.body);
      // Synlig bara när ett blad syns. Förr låg keypaden inne i bladet och försvann med Öva-panelen; i body
      // måste den själv dölja sig på Föreläsning/Färdighetsträning/Test (egna ytor, egna keypads). Flikbyte =
      // klass-/hidden-ändring på paneler/mounts → MutationObserver. När ett blad syns lämnas beslutet till
      // bindKeypads ordsvars-regel (data-nokeypad) så de två inte drar åt olika håll.
      var _syn = function(){
        var bladSyns = Array.prototype.some.call(document.querySelectorAll('.ovn-sheet'), function(el){ return el.getClientRects().length > 0; });
        var a = document.activeElement;
        var dolj = !bladSyns || !!(a && a.tagName === 'INPUT' && a.matches('[data-nokeypad]'));
        // Skriv bara vid FAKTISK ändring: classList.add/remove sätter attributet även när inget ändras →
        // observern skulle trigga sig själv i all oändlighet.
        if(_kp.classList.contains('keypad-hidden') !== dolj) _kp.classList.toggle('keypad-hidden', dolj);
      };
      new MutationObserver(_syn).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'hidden', 'style'] });
      _syn();
    }
  }

  // Uppställningar: en ändrad ruta tappar sin markering (och uppställningens ✓/✗), som .ovn-in.
  // Minnesrutorna stryks som i Metodträningen (ytans egen bindning).
  rotEl.querySelectorAll('.ovn-uppst').forEach(function(box){
    box.addEventListener('input', function(e){
      if(!e.target.classList.contains('mult-upp-ans')) return;
      e.target.classList.remove('correct', 'wrong');
      var mk = box.nextElementSibling; if(mk && mk.classList.contains('ovn-mark')) mk.remove();
    });
  });
  if(window.UppstYta && rotEl.querySelector('.ovn-uppst')) UppstYta.mult.bindMinne(rotEl);
  /* BRÅK D5 (2026-12-23): RÄKNA MED FORMER. Formkedjans celler bygger staplade bråk med bråkknappen → åttans bindning
     (AK8_UI.bindSheet: "+ led"/"− led", ⌫ ur ett byggt bråk, växande rutor), som på d2:s gamla blad; bara på ett blad med
     kedjor. Heltal och bråk: egna "+ led"/"− led"; en ändrad ruta tar bort radens markering. Bråksvarsraden: en ändrad
     svarsruta tar bort radens ✓/✗ och facit (svaret är en enhet). Utan raderna händer inget. */
  if(window.AK8_UI && AK8_UI.bindSheet && rotEl.querySelector('.form-kedja, .bland-kedja')) AK8_UI.bindSheet(rotEl, { focus: false });
  rotEl.querySelectorAll('.bland-kedja').forEach(function(row){
    var mer = row.querySelector('[data-bmer]'), mindre = row.querySelector('[data-bmindre]');
    mer.addEventListener('click', function(){
      var d = row.querySelector('.ak8-ledwrap.ak8-extra'); if(!d) return;
      d.classList.remove('ak8-extra'); var i0 = d.querySelector('input'); if(i0){ AK8_UI.grow(i0); i0.focus(); }
      AK8_UI.rensaRad(row); rk5Knappar(row);
    });
    mindre.addEventListener('click', function(){
      var syn = row.querySelectorAll('.ak8-ledwrap:not(.ak8-extra)'); if(!syn.length) return;
      rk5LedGom(row, syn[syn.length - 1]); AK8_UI.rensaRad(row);
      var kvar = row.querySelectorAll('.ak8-ledwrap:not(.ak8-extra) .ak8-in');
      var f = kvar.length ? kvar[kvar.length - 1] : row.querySelector('.bland-svar input'); if(f) f.focus();
    });
    row.addEventListener('input', function(){
      AK8_UI.rensaRad(row);
      row.querySelectorAll('.bland-svar .brak-cell').forEach(function(c){ c.classList.remove('correct', 'wrong'); });
    });
    rk5Knappar(row);
  });
  rotEl.querySelectorAll('.ovn-brak5').forEach(function(row){
    row.addEventListener('input', function(e){
      if(!e.target.classList || !e.target.classList.contains('brak5-cell')) return;
      row.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      row.querySelectorAll('.brak5-cell').forEach(function(c){ c.classList.remove('correct', 'wrong'); });
    });
  });
  // BRÅK D7 (2026-12-24): en ändring tar bort radens ✓/✗, facit och den ändrade enhetens färg.
  rotEl.querySelectorAll('.ovn-div7').forEach(function(row){
    row.addEventListener('input', function(e){
      var en = e.target.closest && e.target.closest('.div7-enhet'); if(!en) return;
      row.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      en.querySelectorAll('.brak5-cell').forEach(function(c){ c.classList.remove('correct', 'wrong'); });
    });
  });

  // Flervalsknappar – markera valt alternativ
  rotEl.querySelectorAll('.ovn-val-grid').forEach(function(grid){
    grid.querySelectorAll('.ovn-val-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        grid.querySelectorAll('.ovn-val-btn').forEach(function(b){
          b.classList.remove('is-vald','correct','wrong');
        });
        btn.classList.add('is-vald');
        grid.dataset.valt = btn.dataset.val;
      });
    });
  });

  // Multi-select-knappar – toggla av/på (välj flera)
  rotEl.querySelectorAll('.ovn-flerval-grid').forEach(function(grid){
    grid.querySelectorAll('.ovn-flerval-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        btn.classList.toggle('is-vald');
        btn.classList.remove('correct','wrong','missad');
      });
    });
  });

  // Valruta-knappar: enkel- eller flerval
  // ── VÄXANDE RUTOR: VARJE SVARSRUTA växer med innehållet (AK8_UI.grow — samma funktion som åttans blad använder).
  // Golvet är rutans EGET mått, så tomma rutor ser ut precis som förut (KONVENTIONER K-E och "Måttet är ett golv, inte
  // ett tak"). ALLA SVARSRUTOR (Joachim 2026-12-10, "inget nytt beslut"): regeln gäller redan alla svarsrutor i kärnan b,
  // också de breda (ovn-langsvar: bredden efter facit är golvet) och de fasta talrutorna (data-svar), luckorna,
  // enhetsrutan, bråkets rutor och rutnätens rutor. Förr växte bara uttrycksrutorna och några till, uppräknade här.
  // Uppställningens siffror (uppstallning-yta.js, .mult-upp-ans) är inga .ovn-in och rörs inte.
  var VAXER = '.ovn-in';
  // Listan är kärnans EGEN utsaga om vilka rutor som ska växa, och ytkontraktet läser den här
  // i stället för att gissa.
  window.BLAD_VAXER = VAXER;
  // EN mätning, EN funktion: AK8_UI.vaxMedGolv läser rutans eget mått och använder det som golv.
  // Förr mättes bredden här, med 90 px som reserv när mätningen gav 0 — och en ruta som låg i en
  // DOLD flik när bladet bands mättes just så. Ordna-rutan (56 px) öppnade 90 px av det skälet.
  // Nu hoppas en osynlig ruta över i stället för att gissa; nästa gång den syns mäts den rätt.
  function vaxRuta(inp){
    if(!inp || !window.AK8_UI || !AK8_UI.vaxMedGolv) return;
    /* MARKUPENS EGEN BREDD ÄR GOLVET (2026-12-10): luckan i ett staplat bråk (64 px), timmar och minuter (70 px), den
       långa enhetsrutan (calc) bär sin bredd i style. egetMatt mäter utan inline-bredd och fick då klassens mått;
       här mäts rutan MED sin bredd innan den växt första gången. En osynlig ruta mäts nästa gång den syns. */
    if(inp.dataset.golv == null && inp.dataset.golvEget){
      var _gw = Math.round(inp.getBoundingClientRect().width);
      if(_gw > 0) inp.dataset.golv = String(_gw);
    }
    AK8_UI.vaxMedGolv(inp);
    /* KLIPPT EFTER VÄXTEN (2026-12-04): grow() räknar scrollWidth + 6, men rutan här är border-box med 6 px
       utfyllnad och 2 px ram per sida, så texten kan stå kvar bortom kanten. MÄTT på k1 d8 Avrunda
       miniräknarens svar: "12341234" 83 px text, 74 px plats, 9 px klippt. Klipper rutan fortfarande läggs
       överskottet till, upp till radens tak. En ruta som inte klipper rörs inte. */
    var over = inp.scrollWidth - inp.clientWidth, w = parseFloat(inp.style.width) || 0;
    if(over > 0 && w){
      var tak = AK8_UI.takFor ? AK8_UI.takFor(inp) : w;
      if(w < tak) inp.style.width = Math.min(w + over + 1, tak) + 'px';
    }
  }
  // KEDJANS LED: "+ led" visar nästa dolda steg, "− led" gömmer och tömmer det senaste.
  // Svarsrutan och de två obligatoriska leden rörs aldrig — minimum är K-B:s tre steg.
  rotEl.querySelectorAll('.ovn-berakna').forEach(function(kedja){
    /* De dolda delarna letas upp VID KLICKET, inte här. AK8_UI.ledPar körs efter bindningen och
       lägger "=" och rutan i ett nytt par (.ovn-led-par.ovn-led-extra, dolt). En lista tagen här
       saknade paret: "+ led" visade rutan, men paret stod kvar som [hidden], och rättningen hoppar
       över allt inuti ett dolt element — ledet syntes men rättades aldrig (mätt i del 1, nivå 2–3). */
    var mer = kedja.querySelector('[data-mer]'), mindre = kedja.querySelector('[data-mindre]');
    function stall(visa){
      var extra = Array.prototype.slice.call(kedja.querySelectorAll('.ovn-led-extra'));
      extra.forEach(function(e){ e.hidden = !visa; });
      if(mer) mer.hidden = visa;
      if(mindre) mindre.hidden = !visa;
      if(visa) extra.forEach(function(e){ if(e.tagName === 'INPUT') vaxRuta(e); });
    }
    if(mer) mer.addEventListener('click', function(){ stall(true); });
    if(mindre) mindre.addEventListener('click', function(){
      kedja.querySelectorAll('input.ovn-led-extra').forEach(function(e){ e.value = ''; e.classList.remove('correct', 'wrong'); });
      stall(false);
    });
  });

  // MELLANRUM KRING TECKEN (AK8_UI.autoSpace — samma funktion som åttans blad och k3:s d4/d5):
  // eleven skriver 3+4 och rutan visar 3 + 4, utan att markören flyttar sig. Uttrycksrutor bara;
  // en ruta med ett rent tal ska inte få mellanrum.
  /* K-D och K-E bor i AK8_UI: samma funktioner som åttans ytor och sjuans bråkblad använder.
     En layoutregel som skrivs om i varje kärna blir tre regler som glider isär. */
  if(window.AK8_UI && AK8_UI.mattextUt) AK8_UI.mattextUt(rotEl);   // K-G/K-H/K-I
  if(window.AK8_UI && AK8_UI.svarsPlats) AK8_UI.svarsPlats(rotEl);  // K-K
  if(window.AK8_UI && AK8_UI.ledPar) AK8_UI.ledPar(rotEl);
  if(window.AK8_UI && AK8_UI.smalaRutor) AK8_UI.smalaRutor(rotEl);

  rotEl.querySelectorAll(VAXER).forEach(function(inp){
    if(inp.tagName !== 'INPUT') return;
    if(inp.style.width && inp.dataset.golv == null) inp.dataset.golvEget = '1';
    // mellanledet är ett uttryck (3 + 4 · 2 − 8) även utan data-vars — det ska ha mellanrum
    var uttrycksruta = inp.matches('[data-vars],[data-mellan],[data-oms],[data-prioled]');
    vaxRuta(inp);
    inp.addEventListener('input', function(){
      if(uttrycksruta && window.AK8_UI && AK8_UI.autoSpace) AK8_UI.autoSpace(inp);
      vaxRuta(inp);
    });
  });

  // TECKENRUTAN (tillägg 2026-11-22): delad bindning; ett nytt val tar bort förra rättningens markering i rutan.
  if(window.AK8_UI && AK8_UI.bindTecken && rotEl.querySelector('.ovn-tecken')){
    AK8_UI.bindTecken(rotEl, '.ovn-tecken .ak8-chip', false);
    rotEl.querySelectorAll('.ovn-tecken .ak8-chip').forEach(function(ch){
      ch.addEventListener('click', function(){ ch.parentNode.querySelectorAll('.ak8-chip').forEach(function(o){ o.classList.remove('ratt', 'fel'); }); });
    });
  }
  // RUTNÄTET (2026-12-23): en klickad ruta markeras eller avmarkeras; förra rättningens färg på rutan försvinner.
  rotEl.querySelectorAll('.ovn-rut').forEach(function(r){
    r.addEventListener('click', function(){ r.classList.toggle('fylld'); r.classList.remove('ratt', 'fel'); });
  });
  rotEl.querySelectorAll('.valruta-grid').forEach(function(grid){
    var flera = grid.dataset.flera === '1';
    if(grid.dataset.typval){
      /* TYPVALET: rättas direkt. Fel val rött, raden dold, eleven väljer igen; rätt val grönt, låst, raden visas.
         Första valet loggas (typvalets nod) och avgör poängen (data-forsta). */
      grid.querySelectorAll('.valruta-btn').forEach(function(btn){
        btn.addEventListener('click', function(){
          if(grid.dataset.klar) return;
          var ok = decodeURIComponent(btn.dataset.val) === decodeURIComponent(grid.dataset.ratt);
          grid.querySelectorAll('.valruta-btn').forEach(function(b){ b.classList.remove('is-vald', 'correct', 'wrong'); });
          btn.classList.add('is-vald', ok ? 'correct' : 'wrong');
          if(!grid.dataset.forsta){
            grid.dataset.forsta = ok ? 'ratt' : 'fel';
            var _tg = grid.closest('[data-logg]'), _tn = _tg && _tg.getAttribute('data-logg'), _ts = _tg && _tg.getAttribute('data-logg-store');
            var _tst = loggStoreAv(_tg);
            if(_tn && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(grid, _tst, _tn, ok);
          }
          if(!ok) return;
          grid.dataset.klar = '1';
          var tv = grid.closest('.ovn-typval'), dold = null;
          if(tv && tv.nextElementSibling && tv.nextElementSibling.classList.contains('ovn-typval-dold')) dold = tv.nextElementSibling;
          else if(tv && tv.parentElement && tv.parentElement.nextElementSibling && tv.parentElement.nextElementSibling.classList.contains('ovn-typval-dold')) dold = tv.parentElement.nextElementSibling;
          if(dold){
            dold.hidden = false;
            (window.requestAnimationFrame || setTimeout)(function(){ valradOrdna(dold); });
            var f0 = dold.querySelector('input.ovn-in'); if(f0) f0.focus();
          }
        });
      });
      return;
    }
    grid.querySelectorAll('.valruta-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        if(flera){
          btn.classList.toggle('is-vald');
        } else {
          grid.querySelectorAll('.valruta-btn').forEach(function(b){ b.classList.remove('is-vald','correct','wrong'); });
          btn.classList.add('is-vald');
        }
      });
    });
  });

  // Kontroll / Börja om / Skriv ut
  var forstaForsoket = true; // 0-1 fel på första försöket -> nytt blad
  rotEl.querySelector('[data-action="kontroll"]').addEventListener('click', function(){
    var ratt = 0, totalt = 0;
    // Vid stegvis läge: rätta bara det synliga avsnittet
    var aktivaInputs = blad.stegvis
      ? inputs.filter(function(inp){ var g = inp.closest('.ovn-grupp'); return g && !g.classList.contains('steg-dold'); })
      : inputs;
    // Sid-paret (typ 'sidor') rättas som PAR i en egen loop nedan — hoppas över här, annars räknas
    // rutorna en gång till i nämnaren och facit-kedjan saknar data-svar.
    aktivaInputs = aktivaInputs.filter(function(inp){ return inp.dataset.sida === undefined; });
    // Den öppna talföljden rättas som EN enhet mot villkoret, i egen loop nedan — rutorna har
    // inget data-svar och skulle annars räknas som obesvarade fel.
    aktivaInputs = aktivaInputs.filter(function(inp){ return !inp.classList.contains('ovn-oppen-in'); });
    // TRE OLIKA SÄTT rättas som EN enhet i egen loop nedan (rutorna har inget data-svar).    (2026-12-23)
    aktivaInputs = aktivaInputs.filter(function(inp){ return !inp.classList.contains('ovn-tresatt-in'); });
    // MELLANLEDSRADEN och STAMBRÅKSRADEN rättas som EN enhet var i egna loopar nedan.    (2026-12-23, Bråk d3)
    aktivaInputs = aktivaInputs.filter(function(inp){ return !inp.classList.contains('ovn-ml-in') && !inp.classList.contains('ovn-stam-in'); });
    // KONSTRUKTIONSRADEN rättas som EN enhet i egen loop nedan (rutorna har inget data-svar).    (2026-12-23, Bråk d4)
    aktivaInputs = aktivaInputs.filter(function(inp){ return !inp.classList.contains('ovn-konstr-in'); });
    // BRÅK D5 (2026-12-23): bråksvarsraden (svaret en enhet, uppställningens steg) och Heltal och bråk rättas i egna loopar nedan.
    aktivaInputs = aktivaInputs.filter(function(inp){ return !inp.classList.contains('brak5-cell') && !inp.classList.contains('brak-steg-cell'); });
    /* TRAPPAN (Joachims regel 2026-10-07): i förlängningens rad är rutorna EFTER radens första
       fel tysta — varken markering eller facitrad — tills ledet före är rätt. Bara den första
       felande rutan får sitt besked. Listan håller de rader som redan fått sitt fel och
       nollställs per Kontrollera-tryck, eftersom den bor i passet. */
    var _forlFelRad = [];
    var _kedjaStopp = [];   // HEL KEDJA (rad.helKedja): raderna som redan har en tom eller felaktig ruta i detta tryck
    // STEGRADEN: tredje raden som bara upprepar talet och står tom rättas inte (stegTredjeTom).
    rotEl.querySelectorAll('.ovn-stegrad').forEach(function(sr){
      if(stegTredjeTom(sr)) sr.dataset.tom3 = '1'; else delete sr.dataset.tom3;
      if(stegMittTom(sr)) sr.dataset.tom2 = '1'; else delete sr.dataset.tom2;
    });
    aktivaInputs.forEach(function(inp){
      var rad = inp.parentElement;
      // Ta bort rutans EGNA tidigare fasit + markering (inte grannarnas — se egnaMarken)
      egnaMarken(inp);
      inp.classList.remove('correct','wrong','just-checked');
      // OBESVARAD RUTA RÄTTAS INTE. Den räknas i nämnaren (uppgiften finns kvar att göra) men får
      // varken markering, kryss, facit eller loggning. Samma regel som sid-paren redan hade.
      // Utan den gav ett enda Kontrollera bort hela bladets facit.
      /* FRIVILLIGT MELLANLED: en tom rad är varken fel eller räknad i nämnaren (Joachim
         2026-10-04). Måste ligga FÖRE den vanliga tom-ruta-regeln, som räknar tomma i nämnaren. */
      /* EN DOLD RUTA ÄR INGEN SVARSENHET. Kedjans extra led är gömda tills eleven trycker
         "+ led", och nämnaren ska räkna det hon ser. Utan den här raden gav ett tomt blad
         63 av 71 i stället för 63 av 63. */
      /* TYPVALET: en ruta som bara är dold därför att typvalet inte är gjort räknas som obesvarad (Joachim 2026-11-28, c)
         — med samma undantag som en synlig tom ruta (valfritt led, tom tredje rad eller mittrad). */
      var _tvd = inp.closest('.ovn-typval-dold');
      if(_tvd && _tvd.hidden && !inp.hidden && inp.parentElement.closest('[hidden]') === _tvd){
        if(inp.dataset.krav === 'frivilligt') return;
        if(STEG_TREDJE[inp.dataset.steg] && inp.closest('.ovn-stegrad').dataset.tom3 === '1') return;
        if(STEG_MITT[inp.dataset.steg] && inp.closest('.ovn-stegrad').dataset.tom2 === '1') return;
        totalt++; return;
      }
      if(inp.hidden || inp.closest('[hidden]')) return;
      if(inp.dataset.krav === 'frivilligt' && String(inp.value).trim() === '') return;
      if(STEG_TREDJE[inp.dataset.steg] && inp.closest('.ovn-stegrad').dataset.tom3 === '1') return;
      if(STEG_MITT[inp.dataset.steg] && inp.closest('.ovn-stegrad').dataset.tom2 === '1') return;
      /* HEL KEDJA (rad.helKedja, Joachim 2026-12-24, Bråk d3 "____/100 = ____"): raden är rätt bara när varje ruta är
         rätt. Rutorna rättas i ordning; efter radens första tomma eller felaktiga ruta är resten tyst (ingen markering,
         inget facit, ingen loggning), som trappan. 0,6 med tom täljare: inte klar. Raden loggar en gång (rad.loggRad),
         och bara när alla rutor är ifyllda. Utan fältet som förut. */
      var _hk = inp.closest('[data-kedja-hel]');
      if(_hk && _kedjaStopp.indexOf(_hk) >= 0){ totalt++; return; }
      if(_hk && String(inp.value).trim() === ''){ _kedjaStopp.push(_hk); totalt++; return; }
      if(String(inp.value).trim() === ''){ totalt++; return; }
      var ok, _besked = null;
      if(inp.dataset.steg !== undefined){
        ok = stegOk(inp);   // STEGRADEN (2026-11-27): värdet och att leden hänger ihop
      } else if(inp.dataset.parentesmellan !== undefined){
        /* MELLANLEDET: termvis mot uttrycket, aldrig på värde — ett värdeprov hade godkänt
           slutsvaret skrivet här, och då är kravet tomt. Beskedet säger VAD som är fel. */
        var _rm = window.MellanledRattare
          ? window.MellanledRattare.grade(inp.value, decodeURIComponent(inp.dataset.parentesmellan), inp.dataset.krav)
          : { status: 'fel' };
        ok = _rm.status === 'ratt';
        if(_rm.besked) _besked = _rm.besked;
      } else if(inp.dataset.insatt !== undefined){
        /* ERSÄTTNINGSLEDET: eleven har bytt variabeln mot ett tal, men ännu inte räknat.
           Tre krav, alla mekaniska: inget variabeltecken kvar, rätt värde, och LIKA MÅNGA TERMER
           som uttrycket — annars är det slutsvaret som står här, och steget är överhoppat. */
        var _iv = evalUttryck(inp.value);
        var _imal = parseFloat(inp.dataset.insattVarde);
        var _ivars = new RegExp('[' + (inp.dataset.insattVars || 'x') + ']', 'i');
        var _iled = decodeURIComponent(inp.dataset.insatt);
        ok = !_ivars.test(inp.value) && !isNaN(_iv) && Math.abs(_iv - _imal) < 1e-9;
        if(inp.dataset.insattUttr !== undefined){
          /* INSÄTTNINGEN (Joachim 2026-11-27): vilket likvärdigt uttryck som helst med variabeln ersatt av talet
             ("4 + 4 + 7" och "2 · 4 + 7" för 2x + 7, x = 4) — ersätter regeln om lika många termer. */
          try { ok = insattGodkand(inp.value, decodeURIComponent(inp.dataset.insattUttr), JSON.parse(decodeURIComponent(inp.dataset.insattX))); }
          catch(e){ ok = false; }
        } else if(ok && window.AlgBrak && window.AlgBrak.termAntal){
          try { ok = window.AlgBrak.termAntal(inp.value) === window.AlgBrak.termAntal(_iled); }
          catch(e){ /* otolkbart led: värdet har redan avgjort */ }
        }
      } else if(inp.dataset.mellanuttryck !== undefined){
        /* TILLAGT LED I EN UTTRYCKSKEDJA: ett steg på vägen, alltså värt samma som svaret. Till
           skillnad från Beräkna-kedjans led är det här ett UTTRYCK — AlgBrak avgör, inte evalUttryck. */
        var _mu = window.AlgBrak;
        var _mf = decodeURIComponent(inp.dataset.mellanuttryck);
        try { ok = !!_mu && _mu.pointEqual(_mu.parse(inp.value), _mu.parse(_mf)); }
        catch(e){ ok = false; }
        if(ok && !ledUtanGenvag(inp.value, _mf)){ ok = false; _besked = SKRIV_BESKED.genvag.hint; }
      } else if(inp.dataset.forlprod !== undefined){
        /* PRODUKTLEDET: ett TAL, inte en produkt. Tre fel fälls med samma besked —
           produkten kvar oräknad, fel produkt, och ett led som redan är förlängt. */
        var _pf = evalUttryck(inp.dataset.forlprod);
        var _pv = evalUttryck(inp.value);
        var _harTecken = /[·*x×]/.test(String(inp.value));
        ok = !_harTecken && !isNaN(_pv) && Math.abs(_pv - _pf) < 1e-9;
        if(!ok) _besked = FORL_BESKED.produkt.hint;
      } else if(inp.dataset.forlled !== undefined){
        /* LED 1: delen multiplicerad med en faktor, utskrivet. Faktorn godtas om den gör nämnaren till ett heltal
           och är densamma i täljaren och nämnaren (forlRad, på värde — Joachim 2026-12-10). */
        var _fr = forlRad(inp.closest('.ovn-brak-rad'));
        var _arN = inp === _fr.led[1];
        var _kand = forlKandidater(inp.value, _arN ? _fr.dN : _fr.dT);
        ok = false;
        if(_kand){
          ok = _kand.some(function(k){
            if(!forlHeltal(_fr.dN, k)) return false;
            // nämnaren: samma faktor som täljaren, när täljaren har en
            return !_arN || !_fr.kT.length || _fr.kT.some(function(t){ return Math.abs(t - k) < 1e-9; });
          });
          if(!ok) _besked = _kand.length ? FORL_BESKED.faktor.hint : FORL_BESKED.utskriven.hint;
        } else if(String(inp.value).trim() !== '') _besked = FORL_BESKED.utskriven.hint;
      } else if(inp.dataset.forlbrak !== undefined){
        /* LED 2: det förlängda bråket med radens faktor (ur led 1), strikt uträknat. 552 / 3 efter "· 10" godtas,
           5520 inte — värdet ska vara uträknat med faktorn i ledet före. */
        var _fr2 = forlRad(inp.closest('.ovn-brak-rad'));
        var _fbAlla = inp.closest('.ovn-brak-rad').querySelectorAll('.ovn-in[data-forlbrak]');
        var _fdel = inp === _fbAlla[1] ? _fr2.dN : _fr2.dT;
        var _fv = evalUttryck(inp.value);
        ok = !isNaN(_fv) && Math.abs(_fv - _fdel * _fr2.k) < 1e-9 * Math.max(1, Math.abs(_fdel * _fr2.k));
        if(!ok && !isNaN(_fv)) _besked = FORL_BESKED.rakna.hint;
      } else if(inp.dataset.mellanvarde !== undefined){
        // TILLAGT LED: ett steg på vägen, alltså samma värde som svaret.
        var _mv = evalUttryck(inp.value);
        ok = !isNaN(_mv) && Math.abs(_mv - parseFloat(inp.dataset.mellanvarde)) < 1e-9;
        if(ok && !ledUtanGenvag(inp.value, inp.dataset.mellanvarde)){ ok = false; _besked = SKRIV_BESKED.genvag.hint; }
      } else if(inp.dataset.likben !== undefined || inp.dataset.likbas !== undefined){
        /* LIKBENT: rutorna rättas TILLSAMMANS — 2 · ben + bas ska vara värt omkretsen. Båda
           rutorna får samma dom, för det är likheten som är svaret, inte den enskilda sidan. */
        var _lo = decodeURIComponent(inp.dataset.likben || inp.dataset.likbas);
        var _lr = inp.closest('.ovn-rad');
        var _lben = _lr && _lr.querySelector('[data-likben]');
        var _lbas = _lr && _lr.querySelector('[data-likbas]');
        var _bv = _lben ? String(_lben.value).trim() : '';
        var _sv = _lbas ? String(_lbas.value).trim() : '';
        var _LA = window.AlgBrak;
        ok = false;
        if(_LA && _bv && _sv){
          try {
            /* BÅDA TILLDELNINGARNA: utan etiketter vet rättaren inte vilken ruta som är benet.
               Håller 2 · A + B eller 2 · B + A är svaret riktigt — eleven har gett sidorna i en
               likbent triangel, och i vilken ordning hon skrev dem är inte uppgiften. */
            var _noll = _LA.parse('0');
            var _benP = _LA.parse(_bv), _basP = _LA.parse(_sv);
            var _mal = _LA.parse(_lo);
            ok = !_LA.pointEqual(_benP, _noll) && !_LA.pointEqual(_basP, _noll)
              && (_LA.pointEqual(_LA.parse('2 * (' + _bv + ') + (' + _sv + ')'), _mal)
               || _LA.pointEqual(_LA.parse('2 * (' + _sv + ') + (' + _bv + ')'), _mal));
          } catch(e){ ok = false; }
        }
      } else if(inp.dataset.skriv !== undefined){
        /* UPPSTÄLLNINGEN, inte värdet ännu: med figurens sidor i datan måste elevens uttryck ha
           SAMMA TERMER som sidorna (AlgBrak.sammaTermer, samma funktion som omkretskedjan
           använder). I ett problem finns inga sidor — där räcker värdelikhet, eftersom flera
           skrivsätt är lika riktiga ("x + x + 55 + 2x" och "x + (x + 55) + 2x"). */
        var _AB = window.AlgBrak;
        var _ks = decodeURIComponent(inp.dataset.skriv);
        var _kd = inp.dataset.sidor ? decodeURIComponent(inp.dataset.sidor).split('|').filter(Boolean) : null;
        var _dA = inp.dataset.sidorA ? decodeURIComponent(inp.dataset.sidorA).split('|').filter(Boolean) : null;
        var _dB = inp.dataset.sidorB ? decodeURIComponent(inp.dataset.sidorB).split('|').filter(Boolean) : null;
        if(!_AB) ok = false;
        else if(_dA && _dB){
          /* SKILLNAD: elevens uttryck ska vara en subtraktion där vänsterdelen är värd A:s
             omkrets och högerdelen B:s. Båda skrivsätten godtas — sidorna utskrivna, eller
             omkretsarna uträknade först (Joachims beslut). */
          var _dl = delaVidMinus(inp.value);
          ok = false;
          if(_dl){
            try {
              ok = _AB.pointEqual(_AB.parse(_dl[0]), _AB.parse(sidSumma(_dA)))
                && _AB.pointEqual(_AB.parse(_dl[1]), _AB.parse(sidSumma(_dB)));
            } catch(e){ ok = false; }
          }
          if(ok && SKRIV_FORENKLAT === 'underkanns' && _AB.termAntal){
            var _sl = inp.closest('.ovn-rad');
            var _m2 = _sl ? _sl.querySelector('.ovn-in[data-forenkla]') : null;
            var _f2 = _m2 ? decodeURIComponent(_m2.dataset.forenkla) : null;
            try { if(_f2 && _AB.termAntal(inp.value) <= _AB.termAntal(_f2)){ ok = false; _besked = SKRIV_BESKED.genvag.hint; } }
            catch(e){ /* otolkbart: värdeprovet har redan avgjort */ }
          }
        }
        else if(_kd && _kd.length) ok = _AB.sammaTermer(inp.value, _kd);
        else {
          try {
            ok = _AB.pointEqual(_AB.parse(inp.value), _AB.parse(_ks));
            // GENVÄGEN: se SKRIV_FORENKLAT högst upp i filen. I 'godtas'-läget gör raden ingenting.
            if(ok && SKRIV_FORENKLAT === 'underkanns' && _AB.termAntal){
              var _fs = inp.closest('.ovn-rad');
              var _slut = _fs ? _fs.querySelector('.ovn-in[data-forenkla]') : null;
              var _mal = _slut ? decodeURIComponent(_slut.dataset.forenkla) : null;
              if(_mal && _AB.termAntal(inp.value) <= _AB.termAntal(_mal)){
                ok = false;
                _besked = SKRIV_BESKED.genvag.hint;   // säger VAD som brast, i stället för att visa facit
              }
            }
          } catch(e){ ok = false; }
        }
        /* DELARNA SKA STÅ I PARENTES (Joachim 2026-10-05). Parentesen visar att delarna är egna
           uttryck; utan den är uppställningen redan ett mellanled. Prövas på VÄRDET av det som
           står i parentes, inte på hur många parenteser eleven valt: en grupp eller två, båda
           rätt, så länge de tillsammans är värda delarnas summa. */
        if(ok && inp.dataset.delar !== undefined && _AB){
          var _dd = decodeURIComponent(inp.dataset.delar).split('|').filter(Boolean);
          var _gr = parentesGrupper(inp.value);
          try {
            ok = _gr.length > 0
              && _AB.pointEqual(_AB.parse(_gr.join(' + ')), _AB.parse(_dd.join(' + ')));
          } catch(e){ ok = false; }
        }
      } else if(inp.dataset.forenkla !== undefined){
        // FÖRENKLA: värde + skriven form (AlgBrak.gradePoly). 'form' = rätt värde men inte förenklat
        // → räknas som fel, men beskedet talar om VAD som är kvar att göra (samma två lägen som bråken).
        /* data-tillat-brak: svaret FÅR innehålla ett bråk. "1 − 4b/5" är ett färdigt uttryck, inte
           en orörd division — regeln "räkna ut divisionen" gäller 28x/2, inte 4b/5. */
        /* data-tillat-etta (Joachim 2026-11-24, d3 steg 2: "likvärdiga svar godkänns, t.ex. 1y = y"): koefficienten 1
           utskriven godtas. Utan attributet som förut. */
        var _rfo = (inp.dataset.tillatBrak || inp.dataset.tillatEtta)
          ? { tillatBrak: !!inp.dataset.tillatBrak, tillatEtta: !!inp.dataset.tillatEtta } : undefined;
        var _rf = window.AlgBrak ? window.AlgBrak.gradePoly(inp.value, decodeURIComponent(inp.dataset.forenkla), _rfo) : { status: 'fel' };
        ok = _rf.status === 'ratt';
        if(_rf.status === 'form') _besked = _rf.besked;
        else if(_rf.parsefel) _besked = _rf.besked;
      } else if(inp.dataset.omkrets !== undefined){
        // OMKRETS SOM KEDJA: uppställningen (figurens sidor adderade) + förenklingen i samma ruta.
        // Bara slutsvaret är inte "fel värde" — det saknar uppställningen, och beskedet säger det.
        var _so = decodeURIComponent(inp.dataset.sidor || '').split('|').filter(Boolean);
        var _rk = window.AlgBrak ? window.AlgBrak.gradeOmkrets(inp.value, _so, decodeURIComponent(inp.dataset.omkrets)) : { status: 'fel' };
        ok = _rk.status === 'ratt';
        if(!ok && _rk.besked) _besked = _rk.besked;
      } else if(inp.dataset.oppet !== undefined){
        // ÖPPET SVAR: eget uttryck med bestämt antal termer som förenklas till målet.
        var _ro = window.AlgBrak ? window.AlgBrak.gradeOppet(inp.value, decodeURIComponent(inp.dataset.oppet), parseInt(inp.dataset.termer, 10)) : { status: 'fel' };
        ok = _ro.status === 'ratt';
        if(_ro.besked) _besked = _ro.besked;
      } else if(inp.dataset.uttryck !== undefined){
        var godk = decodeURIComponent(inp.dataset.uttryck).split('|');
        var _uv = inp.dataset.halv ? halvUt(inp.value) : inp.value;          // (f) ½ bara där bladet ber om det
        ok = jamforUttryck(_uv, godk)
          || godk.some(function(g){ return jamforForenkla(_uv, g); })
          || godk.some(function(g){ return jamforFler(_uv, g); });
        /* UTTRYCKSFORMEN (KONVENTIONER, Joachim 2026-11-21): där facit är ett UTTRYCK godtas inte det uträknade
           värdet — "37" för "25 + 12" underkänns. Samma princip som "redan löst godtas inte": formen är det
           uppgiften tränar. Ett ensamt tal godtas bara där facit självt är ett ensamt tal. */
        if(ok && ensamtTal(_uv) && !godk.some(ensamtTal)) ok = false;
        // Där facit är en produkt: talet självt gånger 1 är ingen faktorisering ("1·36") — prövas först, det är skälet.
        if(ok && trivialFaktorisering(_uv, godk)) ok = false;
        // ...och inte heller delvis uträknat: en operation ur ett tecknat taluttryck får inte vara uträknad ("40 + 16").
        if(ok && utraknat(_uv, godk)) ok = false;
      } else if(inp.dataset.form !== undefined){
        if(inp.dataset.insattUttr !== undefined){   // insättningen (2026-11-27): vilket likvärdigt uttryck som helst
          try { ok = insattGodkand(inp.value, decodeURIComponent(inp.dataset.insattUttr), JSON.parse(decodeURIComponent(inp.dataset.insattX))); }
          catch(e){ ok = jamforForm(inp.value, decodeURIComponent(inp.dataset.form).split('|')); }
        } else
        ok = jamforForm(inp.value, decodeURIComponent(inp.dataset.form).split('|'));
      } else if(inp.dataset.text !== undefined){
        ok = jamforText(inp.value, decodeURIComponent(inp.dataset.text).split('|'));
      } else if(inp.dataset.oms !== undefined){
        // FAS2: omskrivningscellen rättas på VÄRDE (giltig men annorlunda skriven form godtas)
        var ov = evalUttryck(inp.value);
        ok = !isNaN(ov) && Math.abs(ov - parseFloat(inp.dataset.oms)) < 1e-9;
      } else if(inp.dataset.mellan){
        // FLERA GODTAGBARA MELLANLED: facit får vara en |-lista. "Talsorterna var för sig" kan
        // skrivas som talsorternas summor (500 + 100 + 10) eller utskrivet (200 + 300 + 30 + 70 + 2 + 8),
        // och båda visar metoden. Ett ensamt facit fungerar som förut.
        ok = String(inp.dataset.mellan).split('|').some(function(f){ return jamforMellan(inp.value, f); });
      } else if(inp.dataset.enhet){
        ok = jamforEnhet(inp.value, inp.dataset.enhet);
        // ENHETSBYTE: en annan enhet är rätt när paret (svarets tal, enheten) stämmer med facit
        var _ebRad = !ok && inp.closest('[data-enhetsbyte]'), _ebSvar = _ebRad && _ebRad.querySelector('[data-svar]');
        if(_ebSvar) ok = enhetsPar(_ebSvar.value, inp.value, parseFloat(_ebSvar.dataset.svar), inp.dataset.enhet);
      } else if(inp.dataset.term !== undefined){
        // dela upp i termer – godtar alla korrekta summor
        var malSumma = parseFloat(inp.dataset.term);
        var malAntal = parseInt(inp.dataset.antal, 10);
        var termer = String(inp.value).replace(/\u2212/g,'-').replace(/\s/g,'').split('+');
        var summa = 0, giltigt = true;
        if(termer.length !== malAntal) giltigt = false;
        termer.forEach(function(t){
          var v = parseFloat(t.replace(',','.'));
          if(isNaN(v)) giltigt = false; else summa += v;
        });
        ok = giltigt && Math.abs(summa - malSumma) < 1e-9;
      } else if(inp.dataset.tvatal !== undefined){
        // två tal i valfri ordning – båda fälten ska tillsammans matcha
        var malTal = inp.dataset.tvatal.split(',').map(function(x){ return parseFloat(x); });
        var v = parseFloat(String(inp.value).replace(',','.'));
        ok = !isNaN(v) && malTal.some(function(m){ return Math.abs(m-v)<1e-9; });
      } else if(inp.dataset.min !== undefined){
        // intervall: talet ska ligga strikt mellan min och max, och de två fälten i paret ska skilja sig
        var lo = parseFloat(inp.dataset.min), hi = parseFloat(inp.dataset.max);
        var vi = parseFloat(String(inp.value).replace(',','.'));
        var inomIntervall = !isNaN(vi) && vi > lo && vi < hi;
        // hitta parets andra fält
        var par = rotEl.querySelectorAll('.ovn-intervall[data-par="' + inp.dataset.par + '"]');
        var olika = true;
        if(par.length === 2){
          var v0 = parseFloat(String(par[0].value).replace(',','.'));
          var v1 = parseFloat(String(par[1].value).replace(',','.'));
          if(!isNaN(v0) && !isNaN(v1) && Math.abs(v0 - v1) < 1e-9) olika = false;
        }
        ok = inomIntervall && olika;
      } else if(inp.dataset.fritext !== undefined){
        // fritext/uttryck/decimaltal – jämför mot lista av godkända varianter (d10:s jamforText)
        ok = jamforFritext(inp.value, decodeURIComponent(inp.dataset.fritext).split('|'));
      } else if(inp.dataset.ordna !== undefined){
        // sorteringsfält – jämför positionens tal
        ok = jamforTal(inp.value, parseFloat(inp.dataset.ordna));
      } else if(inp.dataset.intmin !== undefined){
        // intervall (en ruta) – vilket tal som helst inom gränserna godtas; data-exkl=1 → strikt
        var vI = parseFloat(String(inp.value).replace(',', '.'));
        var mnI = parseFloat(inp.dataset.intmin), mxI = parseFloat(inp.dataset.intmax);
        if(isNaN(vI)) ok = false;
        else if(inp.dataset.exkl === '1') ok = vI > mnI && vI < mxI;
        else ok = vI >= mnI && vI <= mxI;
      } else if(inp.dataset.faktorpar !== undefined){
        // FAKTORPARET (rad.par): båda rutorna heltal minst 2, produkten är talet; samma utslag i båda rutorna
        var _fpr = inp.closest('.ovn-rad'), _fpi = _fpr ? [].slice.call(_fpr.querySelectorAll('input[data-faktorpar]')) : [inp];
        var _fpv = _fpi.map(function(i){ var s = String(i.value).replace(/\s/g, ''); return /^\d+$/.test(s) ? parseInt(s, 10) : NaN; });
        ok = _fpv.length === 2 && _fpv[0] >= 2 && _fpv[1] >= 2 && _fpv[0] * _fpv[1] === parseInt(inp.dataset.faktorpar, 10);
      } else if(inp.dataset.faktor !== undefined){
        // faktorisering – godtar alla korrekta uppdelningar
        var malTalF = parseInt(inp.dataset.faktor, 10);
        var malAntalF = parseInt(inp.dataset.antal, 10);
        var delar = String(inp.value).replace(/\u2212/g,'-')
          .replace(/[x×*]/g,'·').replace(/\s/g,'').split('·');
        var produkt = 1, giltigtF = true;
        if(delar.length !== malAntalF) giltigtF = false;
        delar.forEach(function(d){
          var dv = parseInt(d, 10);
          if(isNaN(dv) || dv < 2) giltigtF = false;
          else produkt *= dv;
        });
        ok = giltigtF && produkt === malTalF;
      } else if(inp.dataset.vl !== undefined){
        // Prioritering, vänsterled: rättas på värde
        var elevVarde = prioEval(inp.value);
        ok = elevVarde !== null && Math.abs(elevVarde - parseFloat(inp.dataset.vl)) < 1e-6;
      } else if(inp.dataset.prioled !== undefined){
        // PRIOKEDJANS LED: rätt VÄRDE, och fortfarande en räkning — ett ensamt tal är slutsvaret
        // skrivet i ledets ruta (genvägsregeln). Ett negativt tal räknas som ensamt tal.
        var _plv = prioEval(inp.value);
        var _plUtanTecken = String(inp.value).replace(/\s/g, '').replace(/^[-−]/, '');
        var _plVarde = _plv !== null && Math.abs(_plv - parseFloat(inp.dataset.prioled)) < 1e-6;
        var _plRakning = /[+\-−·*x×\/:()]/.test(_plUtanTecken);
        ok = _plVarde && _plRakning;
        if(_plVarde && !_plRakning) _besked = PRIO_BESKED.genvag.hint;
      } else if(inp.dataset.pform !== undefined){
        // FORMRUTAN (2026-11-26): decimalform eller procentform — värdet och formen (formRutaOk).
        ok = formRutaOk(inp);
        // AVRUNDAT SVAR (f.decimaler, BESLUT 2026-11-27): exakt antal decimaler, och de två beskeden.
        if(inp.dataset.decimaler !== undefined){ var _avr = avrundatBesked(inp); ok = _avr.ok; _besked = _avr.besked; }
      } else if(inp.dataset.brakvarde !== undefined){
        // BRÅK MED VÄRDE (formrutan 'brak', 2026-11-26): likvärdiga bråk godtas (brakVardeOk).
        ok = brakVardeOk(inp);
      } else if(inp.dataset.brakdel !== undefined){
        // STAPLAT BRÅKSVAR: rutan rättas mot paren, med grannrutan som villkor när den är ifylld.
        var _bp = decodeURIComponent(inp.dataset.brakpar).split('|').map(function(p){ return p.split('/'); });
        var _bfr = inp.closest('.ovn-brak');
        var _btv = String((_bfr.querySelector('[data-brakdel="t"]') || {}).value || '').trim();
        var _bnv = String((_bfr.querySelector('[data-brakdel="n"]') || {}).value || '').trim();
        var _bi = inp.dataset.brakdel === 't' ? 0 : 1, _bmin = _bi === 0 ? _btv : _bnv, _bann = _bi === 0 ? _bnv : _btv;
        // Grannen är villkor bara när den hör till NÅGOT godkänt par: 4 över 10 (facit 3/10) ger
        // täljaren fel och nämnaren rätt, varje ruta för sig. 6 över 50 (godkänt 6/100 och 3/50)
        // ger båda fel — båda talen finns i par, men inte i samma.
        var _bannIPar = _bann !== '' && _bp.some(function(p){ return p[1 - _bi] === _bann; });
        ok = _bp.some(function(p){ return p[_bi] === _bmin && (!_bannIPar || p[1 - _bi] === _bann); });
      } else {
        ok = jamforTal(inp.value, parseFloat(inp.dataset.svar));
        // ENHETSBYTE: 4,8 är rätt när enhetsrutan säger km (facit 4 800 m) — och fel när den säger m
        var _ebRad2 = !ok && inp.closest('[data-enhetsbyte]'), _ebEnh = _ebRad2 && _ebRad2.querySelector('[data-enhet]');
        if(_ebEnh) ok = enhetsPar(inp.value, _ebEnh.value, parseFloat(inp.dataset.svar), _ebEnh.dataset.enhet);
      }
      /* TRAPPAN. En rad med förlängningsled rättas i DOM-ordning: täljare och nämnare i led 1,
         sedan led 2, sedan svaret. Så fort en ruta är fel tystnar resten av raden — de räknas
         kvar i nämnaren (uppgiften finns att göra) men får varken markering, facit eller
         loggning, eftersom eleven inte fått besked om dem. */
      var _trappa = inp.closest('.ovn-brak-rad');
      if(_trappa && !_trappa.querySelector('.ovn-in[data-forlled]')) _trappa = null;
      if(_trappa && _forlFelRad.indexOf(_trappa) >= 0){ totalt++; return; }
      if(_trappa && !ok) _forlFelRad.push(_trappa);
      if(_hk && !ok) _kedjaStopp.push(_hk);   // HEL KEDJA: resten av raden tyst
      totalt++;
      // FAS 2 · loggning: bara grupper med data-logg matar mastery. En besvarad (ej tom) ruta
      // loggas som försök — FEL registreras som 'fel' (orange), rätt som 'ratt'. Grupp 4
      // (decimaler) saknar data-logg → matar inte mastery. Tidsspärren i mastery.js kollapsar
      // upprepade Kontrollera-klick i samma pass, så retention inte blåses upp.
      // Noden söks på NÄRMASTE förälder med data-logg — raden först, gruppen sedan. En rad som
      // tränar något annat än sin grupp bär då sin egen nod (Joachims beslut 2026-09-30: logga
      // per deluppgift när antal och formel står i samma uppgift).
      var _grEl = inp.closest('[data-logg]') || inp.closest('.ovn-grupp');
      var _loggNod = _grEl && _grEl.getAttribute('data-logg');
      // STORE-ROUTE: k1-taxonomin bor i window.Mastery, k3 (algebra) i window.MasteryK3. Utan route
      // hamnade algebra-evidensen i k1-storen. data-logg-store sätts av bladets data (grupp.loggStore).
      var _store = loggStoreAv(_grEl);
      // MELLANLED LOGGAR INTE. Omskrivningscellen (data-oms) och förlängningens två led
      // (data-forlled, data-forlbrak) är steg i samma uppgift — svarsrutan bär loggen. Utan
      // undantaget ger en förlängningsuppgift fem evidenspunkter i stället för en.
      if(_loggNod && inp.dataset.oms === undefined
         && inp.dataset.forlled === undefined && inp.dataset.forlbrak === undefined
         && inp.dataset.forlprod === undefined
         && inp.dataset.prioled === undefined            // kedjans led är steg, svarsrutan loggar
         && (inp.dataset.brakdel !== 't' || inp.dataset.brakensam !== undefined)   // staplat svar: EN evidens per bråk
                                                         // (nämnarrutan; formen 'taljare' har bara täljarrutan)
         && inp.dataset.blandadhel === undefined         // blandad form: bråkets nämnarruta bär evidensen
         && stegLoggar(inp)                              // stegraden: en evidens per rad (svarsrutan)
         && !inp.closest('[data-logg-rad]')              // rad.loggRad: raden loggar en gång, efter loopen
         && String(inp.value).trim() !== ''
         && window.AK8_UI && AK8_UI.loggaForstaForsoket){
        AK8_UI.loggaForstaForsoket(inp, _store, _loggNod, ok);
      }
      // Bocken/krysset – stor, syns tydligt
      var mark = document.createElement('span');
      mark.className = 'ovn-mark ' + (ok ? 'ok' : 'fel');
      mark.textContent = ok ? '✓' : '✗';
      if(ok){
        inp.classList.add('correct','just-checked');
        ratt++;
        inp.insertAdjacentElement('afterend', mark);
      } else {
        inp.classList.add('wrong','just-checked');
        var facit;
        if(inp.dataset.steg !== undefined) facit = inp.dataset.visa;          // stegraden: elevens väg (stegOk)
        else if(inp.dataset.oms !== undefined){ var _vt = rad.querySelector('.ovn-num'); facit = _vt ? skrivOm(_vt.textContent) : inp.dataset.oms.replace('.', ','); }
        else if(inp.dataset.uttryck !== undefined) facit = inp.dataset.visa;
        else if(inp.dataset.form !== undefined) facit = inp.dataset.visa;
        else if(inp.dataset.text !== undefined) facit = inp.dataset.visa;
        else if(inp.dataset.mellan) facit = inp.dataset.visa || inp.dataset.mellan;   // överslagsraden: facits första led
        else if(inp.dataset.enhet) facit = inp.dataset.enhet;
        else if(inp.dataset.term !== undefined) facit = 'summan ska bli ' + inp.dataset.term.replace('.', ',');
        else if(inp.dataset.tvatal !== undefined) facit = inp.dataset.tvatal.split(',').join(' och ');
        else if(inp.dataset.min !== undefined) facit = 'ett tal mellan ' + inp.dataset.min.replace('.', ',') + ' och ' + inp.dataset.max.replace('.', ',') + ' (två olika)';
        else if(inp.dataset.fritext !== undefined) facit = inp.dataset.visa;
        else if(inp.dataset.ordna !== undefined) facit = inp.dataset.ordna.replace('.', ',');
        else if(inp.dataset.intmin !== undefined) facit = 'ett tal mellan ' + String(parseFloat(inp.dataset.intmin)).replace('.', ',') + ' och ' + String(parseFloat(inp.dataset.intmax)).replace('.', ',');
        else if(inp.dataset.faktorpar !== undefined) facit = inp.dataset.parpos === '1' && inp.closest('.ovn-rad') ? inp.closest('.ovn-rad').dataset.parvisa : '';   // parens facit efter andra rutan, första tom
        else if(inp.dataset.faktor !== undefined) facit = 'produkt = ' + parseInt(inp.dataset.faktor, 10) + ', ' + parseInt(inp.dataset.antal, 10) + ' faktorer (minst 2 var)';
        else if(inp.dataset.vl !== undefined) facit = 'ledet ska bli ' + String(parseFloat(inp.dataset.vl)).replace('.', ',');
        else if(inp.dataset.prioled !== undefined) facit = inp.dataset.visa;   // ett korrekt led, t.ex. 2 + 12
        else if(inp.dataset.brakdel !== undefined) facit = inp.dataset.visa;   // bråket, staplat av matteUt
        else if(inp.dataset.pform !== undefined) facit = inp.dataset.visa;     // formrutan (decimal/procent)
        else if(inp.dataset.foljd !== undefined) facit = inp.dataset.visa;     // talföljdens ruta (rad.tabb): "64 000"
        else if(inp.dataset.omkrets !== undefined) facit = inp.dataset.visa;   // "3x + 5x + 4x = 12x"
        else if(inp.dataset.skriv !== undefined) facit = inp.dataset.visa;    // uppställningen
        else if(inp.dataset.likben !== undefined || inp.dataset.likbas !== undefined) facit = inp.dataset.visa;
        else if(inp.dataset.insatt !== undefined) facit = inp.dataset.visa;      // ersättningsledet
        else if(inp.dataset.forlprod !== undefined) facit = minusUt(inp.dataset.forlprod);
        else if(inp.dataset.forlled !== undefined)
          facit = minusUt(decodeURIComponent(inp.dataset.forlled)) + ' · ' + inp.dataset.forlfaktor;
        else if(inp.dataset.forlbrak !== undefined) facit = minusUt(inp.dataset.forlbrak);
        else if(inp.dataset.mellanvarde !== undefined) facit = inp.dataset.visa; // tillagt led
        else if(inp.dataset.mellanuttryck !== undefined) facit = inp.dataset.visa;
        else if(inp.dataset.parentesmellan !== undefined){
          /* Mellanledet: facitet byggs ur uttrycket av rättarens egen funktion. Grenen behövs
             även när beskedet räcker — utan den föll raden igenom till dataset.svar, som inte
             finns på den här rutan. */
          var _mt = window.MellanledRattare
            ? window.MellanledRattare.facitTermer(decodeURIComponent(inp.dataset.parentesmellan)) : null;
          facit = _mt ? _mt.map(function(x, k){
            return k === 0 ? x : (String(x)[0] === '-' ? ' - ' + String(x).slice(1) : ' + ' + x);
          }).join('') : '';
        }
        else if(inp.dataset.forenkla !== undefined) facit = inp.dataset.visa;
        else if(inp.dataset.oppet !== undefined) facit = 'ett eget uttryck med ' + inp.dataset.termer + ' termer som förenklas till ' + inp.dataset.visa;
        else facit = inp.dataset.svar.replace('.', ',');
        var f = document.createElement('span');
        f.className = 'ovn-fasit';
        // minusUt på facitet: här passerar VARJE facit, oavsett vilket data-attribut det kom ur
      /* BESKEDET är elevtext och sätts som text. FACIT är matematik och sätts som HTML, så att
         bråket står staplat även här (Joachims regel gäller facitraderna med). Innehållet kommer
         ur bokens egen data, inte ur elevens inmatning. */
      /* Beskedet behöver ingen egen spärr: trappan ovan släpper bara radens första felande
         ruta ända hit, så beskedet kan aldrig sättas två gånger på samma rad. */
      if(_besked) f.textContent = _besked;
      else f.innerHTML = 'rätt svar: ' + matteUt(facit);
        inp.insertAdjacentElement('afterend', mark);
        // TOMT FACIT (Resten-raden som ska stå tom, 2026-11-29): rutan får bara sitt kryss, ingen facitrad.
        if(_besked || String(facit) !== '') mark.insertAdjacentElement('afterend', f);
      }
      // Ta bort blink-klassen efter animationen
      setTimeout(function(){ inp.classList.remove('just-checked'); }, 500);
    });
    /* EN EVIDENS PER RAD (rad.loggRad, Joachim 2026-12-05, k1 d8 blad 1.2): procentraden "0,368421053 ≈ ▢ = ▢ %" är ETT
       försök, rätt bara om varje ruta i raden är rätt (en tom ruta är inte rätt). Rutorna loggar inte var för sig (loopen
       ovan hoppar över dem); raden loggar här, när någon ruta i den är ifylld — och bara första försöket. Utan rad.loggRad
       som förut. */
    rotEl.querySelectorAll('[data-logg-rad]').forEach(function(rr){
      /* En ruta som får stå tom (data-krav=frivilligt: Resten-raden som står tom, ett valfritt led) och står tom räknas
         inte: raden är rätt när de övriga rutorna är rätta (Det hela med miniräknare, 2026-12-05). Ifylld räknas den. */
      var _ri = [].slice.call(rr.querySelectorAll('input.ovn-in')).filter(function(i){ return !(i.dataset.krav === 'frivilligt' && String(i.value).trim() === ''); });
      if(!_ri.some(function(i){ return String(i.value).trim() !== ''; })) return;
      // HEL KEDJA (rad.helKedja): en tom ruta betyder inte klar, och raden loggar inte.
      if(rr.dataset.kedjaHel && _ri.some(function(i){ return String(i.value).trim() === ''; })) return;
      var _rok = _ri.every(function(i){ return i.classList.contains('correct'); });
      var _rg = rr.closest('[data-logg]') || rr.closest('.ovn-grupp'), _rn = _rg && _rg.getAttribute('data-logg');
      var _rs = loggStoreAv(_rg);
      if(_rn && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(rr, _rs, _rn, _rok);
    });
    /* KLICKRUTNÄTEN LOGGAR OCKSÅ (order 2026-10-09). Förr loggade bara rutorna i loopen ovan, så en
       grupp med data-logg men bara valrutnät (delbarhet, primtal, "närmast 2,8") gav ingen evidens alls
       — loggnings-grind.js fann det. Bara ett BESVARAT rutnät loggar, och bara första försöket. */
    function loggaGrid(grid, ok){
      var _gg = grid.closest('[data-logg]') || grid.closest('.ovn-grupp'), _ng = _gg && _gg.getAttribute('data-logg');
      var _sg = loggStoreAv(_gg);
      if(_ng && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(grid, _sg, _ng, ok);
    }
    // Rätta valruta-grids (välj rätt uttryck, ev. flera rätta)
    /* TEXTALTERNATIV (rättat 2026-11-21, "Tolka och teckna uttryck"): ett alternativ med ord ("x korvar och y
       glassar") jämförs ordagrant. Förr gick allt genom uttrycksjämförelsen, och jamforUttryck sorterar tecknen
       i varje term — två meningar med samma bokstäver ("x glassar och y korvar") blev då lika och ett fel val
       godkändes. Uttryck och tal (inga ord: högst två bokstäver i följd) jämförs som förut, så "4 · x" = "4·x". */
    function valSamma(v, r){
      if(String(v).replace(/\s+/g, ' ').trim() === String(r).replace(/\s+/g, ' ').trim()) return true;
      if(/[a-zA-ZåäöÅÄÖ]{3,}/.test(v + ' ' + r)) return false;
      return jamforUttryck(v, [r]) || jamforFler(v, r);
    }
    rotEl.querySelectorAll('.valruta-grid').forEach(function(grid){
      if(blad.stegvis){ var gg = grid.closest('.ovn-grupp'); if(gg && gg.classList.contains('steg-dold')) return; }
      totalt++;
      // TYPVALET: redan rättat vid klicket och loggat där; det första valet avgör poängen. Markeringen står kvar.
      if(grid.dataset.typval){ if(grid.dataset.forsta === 'ratt') ratt++; return; }
      var ratta = decodeURIComponent(grid.dataset.ratt).split('|');
      var flera = grid.dataset.flera === '1';
      var valda = [];
      /* OBESVARAD VALRUTA (Joachim 2026-12-09, KO "Kontrollera ger bort facit i valrutan"): inget valt alternativ =
         obesvarad. Den räknas i nämnaren men markeras inte, och inget alternativ visas som rätt — samma regel som
         teckenrutan. En besvarad valruta rättas som förut: det valda grönt eller rött, de rätta gröna. */
      var _harVal = !!grid.querySelector('.valruta-btn.is-vald');
      grid.querySelectorAll('.valruta-btn').forEach(function(b){
        b.classList.remove('correct','wrong');
        var bv = decodeURIComponent(b.dataset.val);
        var arRatt = ratta.some(function(r){ return valSamma(bv, r); });
        if(b.classList.contains('is-vald')){
          valda.push(bv);
          b.classList.add(arRatt ? 'correct' : 'wrong');
        } else if(arRatt && _harVal){
          b.classList.add('correct'); // visa de rätta även om ej valda, när eleven har svarat
        }
      });
      // rätt om: valt minst ett, och alla valda är rätta, och (om ej flera) exakt ett valt
      var allaValdaRatt = valda.length>0 && valda.every(function(v){ return ratta.some(function(r){ return valSamma(v, r); }); });
      var antalRatta = ratta.length;
      var ok = allaValdaRatt && (flera ? valda.length===antalRatta : valda.length===1);
      if(ok) ratt++;
      if(valda.length) loggaGrid(grid, ok);
    });
    /* TECKENRUTAN (tillägg 2026-11-22): varje ruta är ett svar, som en valruta. Ingen vald knapp = obesvarad
       (räknas i nämnaren, ingen markering). Fel val: det valda blir rött och det rätta grönt, som valrutan. */
    rotEl.querySelectorAll('.ovn-tecken').forEach(function(slot){
      if(blad.stegvis){ var gg = slot.closest('.ovn-grupp'); if(gg && gg.classList.contains('steg-dold')) return; }
      totalt++;
      var _tr = decodeURIComponent(slot.dataset.ratt), _tv = slot.querySelector('.ak8-chip.sel');
      slot.querySelectorAll('.ak8-chip').forEach(function(c){ c.classList.remove('ratt', 'fel'); });
      if(!_tv) return;
      var _tok = _tv.dataset.val === _tr;
      _tv.classList.add(_tok ? 'ratt' : 'fel');
      if(!_tok) slot.querySelectorAll('.ak8-chip').forEach(function(c){ if(c.dataset.val === _tr) c.classList.add('ratt'); });
      if(_tok) ratt++;
      loggaGrid(slot, _tok);
    });
    /* ORDNA MED KLICK: hela raden är ETT svar. Ingen vald ruta = obesvarad, och obesvarat är
       varken rätt eller fel — men räknas i nämnaren, uppgiften finns kvar att göra. */
    rotEl.querySelectorAll('.ovn-ordnaklick').forEach(function(rad){
      if(blad.stegvis){ var gg = rad.closest('.ovn-grupp'); if(gg && gg.classList.contains('steg-dold')) return; }
      totalt++;
      var ratt_ord = String(rad.dataset.ordning || '').split(',').filter(function(x){ return x !== ''; });
      var vald = AK8_UI.ordnaVald(rad, { altKlass:'ovn-ordnaklick-alt', nrKlass:'ovn-ordnaklick-nr' });
      rad.classList.remove('ovn-ordna-ok', 'ovn-ordna-fel');
      var gamlaFacit = rad.parentElement && rad.parentElement.querySelector('.ovn-fasit');
      if(gamlaFacit) gamlaFacit.remove();
      if(!vald.length) return;                       // obesvarad: ingen markering, inget facit
      var okOrd = vald.length === ratt_ord.length
        && vald.every(function(i, p){ return String(i) === ratt_ord[p]; });
      rad.classList.add(okOrd ? 'ovn-ordna-ok' : 'ovn-ordna-fel');
      rad.dataset.ordnaLast = '1';                   // rättad rad tar inga fler klick
      if(okOrd){ ratt++; return; }
      /* FACIT: alternativen i rätt ordning, staplade som de står i uppgiften. Tecknet mellan dem följer ordningen:
         < när den är minst först (storstForst: false), > när den är störst först (Joachim 2026-12-09; förr alltid >). */
      var alts = Array.prototype.slice.call(rad.querySelectorAll('.ovn-ordnaklick-alt'));
      var fas = document.createElement('div');
      fas.className = 'ovn-fasit';
      fas.innerHTML = 'rätt ordning: ' + ratt_ord.map(function(i){
        return alts[Number(i)] ? alts[Number(i)].innerHTML.replace(/<span class="ovn-ordnaklick-nr">[\s\S]*?<\/span>/, '') : '?';
      }).join(' <span class="ovn-text">' + (rad.dataset.minstForst ? '&lt;' : '&gt;') + '</span> ');
      rad.insertAdjacentElement('afterend', fas);
    });
    // RUTNÄTET (2026-12-23): antalet markerade rutor mot facit. Hela rutnätet är ETT svar; markerade rutor färgas.
    rotEl.querySelectorAll('.ovn-rutnat').forEach(function(rn){
      totalt++;
      var rad = rn.closest('.ovn-rad') || rn, rutor = [].slice.call(rn.querySelectorAll('.ovn-rut'));
      rad.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      rutor.forEach(function(r){ r.classList.remove('ratt', 'fel'); });
      var fyllt = rutor.filter(function(r){ return r.classList.contains('fylld'); }).length, facit = parseInt(rn.dataset.facit, 10);
      if(!fyllt) return;   // obesvarad: räknad, men inte rättad
      var okN = fyllt === facit;
      rutor.forEach(function(r){ if(r.classList.contains('fylld')) r.classList.add(okN ? 'ratt' : 'fel'); });
      var mkN = document.createElement('span'); mkN.className = 'ovn-mark ' + (okN ? 'ok' : 'fel'); mkN.textContent = okN ? '✓' : '✗';
      rad.appendChild(mkN);
      if(okN) ratt++;
      else { var fN = document.createElement('span'); fN.className = 'ovn-fasit'; fN.textContent = RUTNAT_TEXT.du + ' ' + fyllt + ', ' + RUTNAT_TEXT.ska + ' ' + facit; rad.appendChild(fN); }
      var _gN = rad.closest('[data-logg]') || rad.closest('.ovn-grupp'), _nN = _gN && _gN.getAttribute('data-logg');
      if(_nN && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(rad, loggStoreAv(_gN), _nN, okN);
    });
    // TRE OLIKA SÄTT (2026-12-23): alla bråken har radens värde och inga två är samma bråk. Raden är ETT svar.
    rotEl.querySelectorAll('.ovn-tresatt').forEach(function(rad){
      totalt++;
      var rutor = [].slice.call(rad.querySelectorAll('.ovn-tresatt-in'));
      rad.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      rutor.forEach(function(i){ i.classList.remove('correct', 'wrong', 'just-checked'); });
      if(rutor.every(function(i){ return String(i.value).trim() === ''; })) return;   // obesvarad
      var varde = parseFloat(rad.dataset.varde), sedda = {}, olika = true, giltiga = true;
      [].slice.call(rad.querySelectorAll('.ovn-brak')).forEach(function(b){
        var t = parseInt(b.querySelector('[data-brakdel="t"]').value, 10), n = parseInt(b.querySelector('[data-brakdel="n"]').value, 10);
        if(!isFinite(t) || !isFinite(n) || n === 0 || Math.abs(t / n - varde) > 1e-9){ giltiga = false; return; }
        if(sedda[t + '/' + n]) olika = false; sedda[t + '/' + n] = 1;
      });
      var okT = giltiga && olika;
      rutor.forEach(function(i){ if(String(i.value).trim() !== '') i.classList.add(okT ? 'correct' : 'wrong', 'just-checked'); });
      var mkT = document.createElement('span'); mkT.className = 'ovn-mark ' + (okT ? 'ok' : 'fel'); mkT.textContent = okT ? '✓' : '✗';
      rad.appendChild(mkT);
      if(okT) ratt++;
      else { var fT = document.createElement('span'); fT.className = 'ovn-fasit';
             fT.textContent = RUTNAT_TEXT.tre + ' ' + String(varde).replace('.', ',') + ' (' + RUTNAT_TEXT.tex + ' ' + [1, 2, 3].map(function(k){ return (varde * k) + '/' + k; }).join(', ') + ')';
             rad.appendChild(fT); }
      var _gT = rad.closest('[data-logg]') || rad.closest('.ovn-grupp'), _nT = _gT && _gT.getAttribute('data-logg');
      if(_nT && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(rad, loggStoreAv(_gT), _nT, okT);
    });
    /* MELLANLEDSRADEN (2026-12-23, ur blad-k2-d3.js, Joachim 2026-10-25): raden är EN enhet, ledet och svaret. Ledet: i
       täljaren det givna talet och faktorn (2 · 3 eller 3 · 2), i nämnaren samma faktor; vid förkortning talet delat med
       faktorn (4/2). Samma faktor uppe och nere, och den faktor uppgiften säger. Ett led som är ett ensamt tal är genvägen
       (svaret, inte steget) och fälls. */
    rotEl.querySelectorAll('.ovn-mlrad').forEach(function(row){
      totalt++;
      row.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      var celler = [].slice.call(row.querySelectorAll('.ovn-ml-in'));
      celler.forEach(function(c){ c.classList.remove('correct', 'wrong', 'just-checked'); });
      if(celler.every(function(c){ return String(c.value).trim() === ''; })) return;   // obesvarad
      var slag = row.dataset.slag, t = +row.dataset.t, n = +row.dataset.n, k = +row.dataset.k;
      var ledOk = window.provaMellanledLed(slag, t, n, k, row.querySelector('.ovn-ml-t').value, row.querySelector('.ovn-ml-n').value).ledOk, svarOk = true;
      row.querySelectorAll('.ovn-ml-in[data-svar]').forEach(function(c){
        var cOk = String(c.value).trim() !== '' && AK8_UI.pInt(c.value) === +c.dataset.svar;
        if(!cOk) svarOk = false;
        if(String(c.value).trim() !== '') c.classList.add(cOk ? 'correct' : 'wrong');
      });
      row.querySelectorAll('.ovn-ml-led').forEach(function(c){ if(String(c.value).trim() !== '') c.classList.add(ledOk ? 'correct' : 'wrong'); });
      var okM = ledOk && svarOk, mkM = document.createElement('span');
      mkM.className = 'ovn-mark ' + (okM ? 'ok' : 'fel'); mkM.textContent = okM ? '✓' : '✗';
      row.appendChild(mkM);
      if(okM) ratt++;
      else { var fM = document.createElement('span'); fM.className = 'ovn-fasit';
             fM.innerHTML = MELLANLED_TEXT.ratt + ' ' + mellanledFacitHTML(slag, t, n, k, row.dataset.blandad === '1'); row.appendChild(fM); }
      var _gM = row.closest('[data-logg]') || row.closest('.ovn-grupp'), _nM = _gM && _gM.getAttribute('data-logg');
      if(_nM && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(row, loggStoreAv(_gM), _nM, okM);
    });
    // STAMBRÅKSRADEN (2026-12-23, ur blad-k2-d3.js): täljaren 1, nämnaren ett heltal ≥ 2. Raden är EN enhet.
    rotEl.querySelectorAll('.ovn-stamrad').forEach(function(rad){
      totalt++;
      rad.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      var tEl = rad.querySelector('.ovn-stam-t'), nEl = rad.querySelector('.ovn-stam-n');
      tEl.classList.remove('correct', 'wrong'); nEl.classList.remove('correct', 'wrong');
      var tv = String(tEl.value || '').trim(), nv = String(nEl.value || '').trim();
      if(tv === '' && nv === '') return;   // obesvarad
      var tOk = AK8_UI.avTusental(tv) === '1', nOk = /^\d+$/.test(AK8_UI.avTusental(nv)) && AK8_UI.pInt(nv) >= 2, okS = tOk && nOk;
      if(tv !== '') tEl.classList.add(tOk ? 'correct' : 'wrong');
      if(nv !== '') nEl.classList.add(nOk ? 'correct' : 'wrong');
      var mkS = document.createElement('span'); mkS.className = 'ovn-mark ' + (okS ? 'ok' : 'fel'); mkS.textContent = okS ? '✓' : '✗';
      rad.appendChild(mkS);
      if(okS) ratt++;
      else { var fS = document.createElement('span'); fS.className = 'ovn-fasit'; fS.textContent = MELLANLED_TEXT.stamFacit; rad.appendChild(fS); }
      var _gS = rad.closest('[data-logg]') || rad.closest('.ovn-grupp'), _nS = _gS && _gS.getAttribute('data-logg');
      if(_nS && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(rad, loggStoreAv(_gS), _nS, okS);
    });
    /* KONSTRUKTIONSRADEN (2026-12-23, ur blad-k2-d4.js): villkoret (provaKonstr), varje bråk markeras för sig. Raden är EN
       enhet och EN evidens; alla rutor tomma = obesvarad. Fel: "T.ex." och facits exempel. */
    rotEl.querySelectorAll('.ovn-konstrrad').forEach(function(rad){
      totalt++;
      rad.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      var bra = [].slice.call(rad.querySelectorAll('.ovn-konstr-brak'));
      rad.querySelectorAll('.ovn-konstr-in').forEach(function(c){ c.classList.remove('correct', 'wrong', 'just-checked'); });
      if([].slice.call(rad.querySelectorAll('.ovn-konstr-in')).every(function(c){ return String(c.value).trim() === ''; })) return;   // obesvarad
      var vK = JSON.parse(decodeURIComponent(rad.dataset.villkor));
      var resK = provaKonstr(vK, bra.map(function(b){ return { t: AK8_UI.avTusental(b.querySelector('.ovn-konstr-t').value), n: AK8_UI.avTusental(b.querySelector('.ovn-konstr-n').value) }; }));
      bra.forEach(function(b, i){ b.querySelectorAll('.ovn-konstr-in').forEach(function(c){ if(String(c.value).trim() !== '') c.classList.add(resK.per[i] ? 'correct' : 'wrong'); }); });
      var mkK = document.createElement('span'); mkK.className = 'ovn-mark ' + (resK.ok ? 'ok' : 'fel'); mkK.textContent = resK.ok ? '✓' : '✗';
      rad.appendChild(mkK);
      if(resK.ok) ratt++;
      else if(rad.dataset.exempel){ var fK = document.createElement('span'); fK.className = 'ovn-fasit';
             fK.innerHTML = KONSTR_TEXT.tex + ' ' + matteUt(decodeURIComponent(rad.dataset.exempel)); rad.appendChild(fK); }
      var _gK = rad.closest('[data-logg]') || rad.closest('.ovn-grupp'), _nK = _gK && _gK.getAttribute('data-logg');
      if(_nK && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(rad, loggStoreAv(_gK), _nK, resK.ok);
    });
    /* BRÅK D5 (2026-12-23): BRÅKSVARSRADEN (ur blad-k2-d5.js). Uppställningens steg rättas på värdet (evalArith: "1·4", "8/2"
       och "4" är rätt), var och en räknas, en tom ruta färgas inte och loggar inte. Svaret är EN enhet (provaBrak5): ✓/✗ och
       facit efter raden, EN evidens på gruppens löv. */
    rotEl.querySelectorAll('.ovn-brak5').forEach(function(row){
      row.querySelectorAll('.brak-steg-cell').forEach(function(c){
        c.classList.remove('correct', 'wrong', 'just-checked');
        totalt++;
        if(String(c.value).trim() === '') return;
        var v5 = AK8_UI.evalArith(c.value), okC = isFinite(v5) && Math.abs(v5 - parseFloat(c.dataset.svar)) < 1e-9;
        if(okC) ratt++;
        c.classList.add(okC ? 'correct' : 'wrong');
      });
      totalt++;
      row.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      var bx5 = [].slice.call(row.querySelectorAll('.brak-svar .brak5-cell'));
      bx5.forEach(function(b){ b.classList.remove('correct', 'wrong', 'just-checked'); });
      var v5r = function(k){ var e = row.querySelector('.brak-svar .brak-' + k); return e ? e.value : ''; };
      var r5 = provaBrak5({ hel: +row.dataset.hel, t: +row.dataset.t, n: +row.dataset.n }, v5r('hel'), v5r('t'), v5r('n'), row.dataset.hela === '1');
      if(r5.status === 'tom') return;   // obesvarad: räknas i nämnaren, ingen markering
      bx5.forEach(function(b){ if(String(b.value).trim() !== '') b.classList.add(r5.ok ? 'correct' : 'wrong'); });
      var mk5 = document.createElement('span'); mk5.className = 'ovn-mark ' + (r5.ok ? 'ok' : 'fel'); mk5.textContent = r5.ok ? '✓' : '✗';
      row.appendChild(mk5);
      if(r5.ok) ratt++;
      else { var f5 = document.createElement('span'); f5.className = 'ovn-fasit'; f5.innerHTML = MELLANLED_TEXT.ratt + ' ' + matteUt(row.dataset.facit); row.appendChild(f5); }
      var _g5 = row.closest('[data-logg]') || row.closest('.ovn-grupp'), _n5 = _g5 && _g5.getAttribute('data-logg');
      if(_n5 && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(row, loggStoreAv(_g5), _n5, r5.ok);
    });
    /* BRÅK D7 (2026-12-24): DAGENS D7-RADER. Varje enhet rättas exakt (provaBrak5) och räknas; en tom enhet färgas inte.
       ✓ när alla enheter är ifyllda och rätt; ✗ och hela uträkningen som facit när någon ifylld enhet är fel. EN evidens på
       gruppens löv, bara när alla enheter är ifyllda (rätt om alla är rätt). */
    rotEl.querySelectorAll('.ovn-div7').forEach(function(row){
      row.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      var alla = true, fyllda = true, fel7 = false;
      row.querySelectorAll('.div7-enhet').forEach(function(en){
        var bx = [].slice.call(en.querySelectorAll('.brak5-cell'));
        bx.forEach(function(b){ b.classList.remove('correct', 'wrong', 'just-checked'); });
        totalt++;
        var v7 = function(k){ var x = en.querySelector('.brak-' + k); return x ? x.value : ''; };
        var r7 = provaBrak5({ hel: +en.dataset.hel, t: +en.dataset.t, n: +en.dataset.n }, v7('hel'), v7('t'), v7('n'));
        if(r7.status === 'tom'){ fyllda = false; alla = false; return; }
        bx.forEach(function(b){ if(String(b.value).trim() !== '') b.classList.add(r7.ok ? 'correct' : 'wrong'); });
        if(r7.ok) ratt++; else { alla = false; fel7 = true; }
      });
      if(fyllda || fel7){
        var mk7 = document.createElement('span'); mk7.className = 'ovn-mark ' + (alla ? 'ok' : 'fel'); mk7.textContent = alla ? '✓' : '✗';
        row.appendChild(mk7);
      }
      if(fel7){ var f7 = document.createElement('span'); f7.className = 'ovn-fasit div7-fasit'; f7.innerHTML = MELLANLED_TEXT.ratt + ' ' + decodeURIComponent(row.dataset.facitHtml); row.appendChild(f7); }
      if(!fyllda) return;
      var _g7 = row.closest('[data-logg]') || row.closest('.ovn-grupp'), _n7 = _g7 && _g7.getAttribute('data-logg');
      if(_n7 && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(row, loggStoreAv(_g7), _n7, alla);
    });
    /* BRÅK D5 (2026-12-23): FORMKEDJAN (Räkna med former, ur blad-k2-d2.js). Mellanled, tillagda led och svar rättas som EN
       enhet av Likhetsrattare.provaFormledKedja; beskedet säger vad som är fel, facit visar ett korrekt led och svaret.
       Cellerna bakom "+ led" som inte lagts till räknas inte. */
    rotEl.querySelectorAll('.form-kedja').forEach(function(row){
      AK8_UI.rensaRad(row);
      totalt++;
      var celler = AK8_UI.kedjaCeller(row).filter(function(e){ return !e.closest('.ak8-extra'); });
      var uppg = JSON.parse(decodeURIComponent(row.dataset.formled));
      var rk = window.Likhetsrattare.provaFormledKedja(celler, uppg);
      if(rk.status === 'tom') return;
      celler.forEach(function(c, k){
        var st = rk.cellStatus[k]; if(!st) return;
        c.querySelectorAll('.ak8-in').forEach(function(inp){ if(String(inp.value).trim() !== '') inp.classList.add(st === 'ok' ? 'ak8-ok' : 'ak8-fel'); });
      });
      AK8_UI.markera(row, rk.ok);
      if(rk.ok) ratt++;
      else {
        var bes = rk.besked && row.dataset.ejexaktHtml ? rk.besked.replace('{brak}', decodeURIComponent(row.dataset.ejexaktHtml)) : rk.besked;
        var fk = document.createElement('span'); fk.className = 'ak8-fasit ovn-fasit';
        fk.innerHTML = (bes ? bes + ' ' : '') + BRAK5_TEXT.ratt + ' ' + decodeURIComponent(row.dataset.facitHtml);
        row.appendChild(fk);
      }
      var _gk = row.closest('[data-logg]'), _nk = _gk && _gk.getAttribute('data-logg');
      if(_nk && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(row, loggStoreAv(_gk), _nk, rk.ok);
    });
    // BRÅK D5 (2026-12-23): HELTAL OCH BRÅK (ur blad-k2-d2.js): svaret i blandad form, frivilliga led (rk5ProvaBland).
    rotEl.querySelectorAll('.bland-kedja').forEach(function(row){
      AK8_UI.rensaRad(row);
      var celler = row.querySelectorAll('.bland-svar .brak-cell');
      celler.forEach(function(c){ c.classList.remove('correct', 'wrong', 'just-checked'); });
      totalt++;
      var leds = AK8_UI.kedjaCeller(row).filter(function(e){ return !e.closest('.ak8-extra'); });
      var q5 = function(k){ var e = row.querySelector('.bland-svar .brak-' + k); return e ? e.value : ''; };
      var vd = row.dataset.varde.split('/');
      var rb = rk5ProvaBland(leds, q5('hel'), q5('t'), q5('n'), { t: parseInt(vd[0], 10), n: parseInt(vd[1], 10) });
      if(rb.status === 'tom') return;
      leds.forEach(function(c, k){
        var st = rb.cellStatus[k]; if(!st) return;
        c.querySelectorAll('.ak8-in').forEach(function(inp){ if(!rk5Tom(inp.value)) inp.classList.add(st === 'ok' ? 'ak8-ok' : 'ak8-fel'); });
      });
      celler.forEach(function(c){ if(!rk5Tom(c.value)) c.classList.add(rb.svarOk ? 'correct' : 'wrong'); });
      AK8_UI.markera(row, rb.ok);
      if(rb.ok) ratt++;
      else {
        var fb = document.createElement('span'); fb.className = 'ak8-fasit ovn-fasit';
        fb.innerHTML = (rb.besked ? rb.besked + ' ' : '') + BRAK5_TEXT.ratt + ' ' + decodeURIComponent(row.dataset.facitHtml);
        row.appendChild(fb);
      }
      var _gb = row.closest('[data-logg]'), _nb = _gb && _gb.getAttribute('data-logg');
      if(_nb && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(row, loggStoreAv(_gb), _nb, rb.ok);
    });
    // ÖPPEN TALFÖLJD: rättas mot villkoret, inte mot ett facit. Hela raden är ETT svar.
    rotEl.querySelectorAll('.ovn-oppenfoljd').forEach(function(rad){
      totalt++;
      var rutor = [].slice.call(rad.querySelectorAll('.ovn-oppen-in'));
      rad.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(x){ x.remove(); });
      rutor.forEach(function(i){ i.classList.remove('correct', 'wrong', 'just-checked'); });
      if(rutor.every(function(i){ return String(i.value).trim() === ''; })) return;   // obesvarad
      var villkor = JSON.parse(decodeURIComponent(rad.dataset.villkor));
      var res = window.MonsterVillkor
        ? window.MonsterVillkor.prova(rutor.map(function(i){ return i.value; }), villkor, parseInt(rad.dataset.rutor, 10))
        : { status: 'fel' };
      var okO = res.status === 'ratt';
      rutor.forEach(function(i){
        if(String(i.value).trim() === '') return;                 // tom ruta färgas inte
        i.classList.add(okO ? 'correct' : 'wrong', 'just-checked');
      });
      // marker() finns bara i bråk-kärnan; den här kärnan bygger bocken själv.
      var mkO = document.createElement('span');
      mkO.className = 'ovn-mark ' + (okO ? 'ok' : 'fel');
      mkO.textContent = okO ? '✓' : '✗';
      rad.appendChild(mkO);
      if(okO) ratt++;
      else if(res.besked){
        var fo = document.createElement('span'); fo.className = 'ovn-fasit';
        fo.textContent = res.besked; rad.appendChild(fo);
      }
    });

    // Rätta öppna sid-par (typ 'sidor'): a + b = halva omkretsen. Paret = ETT svar i nämnaren,
    // men båda rutorna får sin egen markering (flerruts-regeln).
    rotEl.querySelectorAll('.alg-sidor').forEach(function(box){
      totalt++;
      var a = box.querySelector('[data-sida="1"]'), b = box.querySelector('[data-sida="2"]');
      [a, b].forEach(function(i){ i.classList.remove('correct', 'wrong', 'just-checked'); egnaMarken(i); });
      if(!String(a.value).trim() && !String(b.value).trim()) return;   // obesvarad: räknad, men inte rättad
      var res = window.AlgBrak ? window.AlgBrak.gradeSidor(a.value, b.value, decodeURIComponent(box.dataset.halva)) : { status: 'fel' };
      var okS = res.status === 'ratt';
      [a, b].forEach(function(i){
        i.classList.add(okS ? 'correct' : 'wrong', 'just-checked');
        var mk = document.createElement('span'); mk.className = 'ovn-mark ' + (okS ? 'ok' : 'fel'); mk.textContent = okS ? '✓' : '✗';
        i.insertAdjacentElement('afterend', mk);
      });
      if(okS) ratt++;
      else {
        var fs2 = document.createElement('span'); fs2.className = 'ovn-fasit';
        fs2.textContent = res.besked || ('sidorna ska tillsammans ge omkretsen ' + box.dataset.visa);
        box.appendChild(fs2);
      }
      var _gr = box.closest('.ovn-grupp'), _nod = _gr && _gr.getAttribute('data-logg');
      var _st = loggStoreAv(_gr);
      if(_nod && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(box, _st, _nod, okS);
    });

    // Rätta uppställningar (typ 'uppstallning'): EN uppställning = ETT svar i nämnaren, och varje
    // svarsruta markeras för sig av ytan — samma rättning siffra för siffra som Metodträningen.
    // Rutorna låses inte: eleven rättar de röda och trycker igen. Minnessiffrorna rättas inte.
    rotEl.querySelectorAll('.ovn-uppst').forEach(function(box){
      totalt++;
      var rutor = Array.prototype.slice.call(box.querySelectorAll('.mult-upp-ans'));
      rutor.forEach(function(i){ i.classList.remove('correct', 'wrong'); });
      var gm = box.nextElementSibling; if(gm && gm.classList.contains('ovn-mark')) gm.remove();
      if(rutor.every(function(i){ return !String(i.value).trim(); })) return;   // obesvarad: räknad, men inte rättad
      var res = UppstYta.mult.ratta(box, { las:false });
      var mk = document.createElement('span'); mk.className = 'ovn-mark ' + (res.ratt ? 'ok' : 'fel'); mk.textContent = res.ratt ? '✓' : '✗';
      box.insertAdjacentElement('afterend', mk);
      if(res.ratt) ratt++;
      // Loggning ur bladets data (data-logg på raden eller gruppen), inte ur adressen.
      var _gu = box.closest('[data-logg]') || box.closest('.ovn-grupp'), _nu = _gu && _gu.getAttribute('data-logg');
      var _su = loggStoreAv(_gu);
      if(_nu && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(box, _su, _nu, res.ratt);
    });

    // Rätta flervalsfrågor
    rotEl.querySelectorAll('.ovn-val-grid').forEach(function(grid){
      totalt++;
      var ratt_svar = grid.dataset.valsvar;
      var valt = grid.dataset.valt;
      grid.querySelectorAll('.ovn-val-btn').forEach(function(b){ b.classList.remove('correct','wrong'); });
      // Har eleven inte valt något är uppgiften OBESVARAD, och då markeras ingenting — allra
      // minst det rätta alternativet. Här färgades det rätta svaret grönt även med noll tryck,
      // vilket pekade ut svaret precis lika tydligt som ett facit på en tom ruta. Samma regel,
      // samma skäl. Uppgiften räknas ändå i nämnaren (totalt ovan), så den finns kvar att göra.
      if(!valt) return;
      grid.querySelectorAll('.ovn-val-btn').forEach(function(b){
        if(b.dataset.val === ratt_svar) b.classList.add('correct');
        else if(b.dataset.val === valt) b.classList.add('wrong');
      });
      if(valt === ratt_svar) ratt++;
      loggaGrid(grid, valt === ratt_svar);
    });
    // Rätta multi-select (delbarhet): alla rätta valda, inga felaktiga
    rotEl.querySelectorAll('.ovn-flerval-grid').forEach(function(grid){
      totalt++;
      var rattaTal = grid.dataset.ratt.split(',');
      var alltRatt = true;
      grid.querySelectorAll('.ovn-flerval-btn').forEach(function(b){
        b.classList.remove('correct','wrong','missad');
        var arRatt = rattaTal.indexOf(b.dataset.tal) >= 0;
        var arVald = b.classList.contains('is-vald');
        if(arVald && arRatt){ b.classList.add('correct'); }
        else if(arVald && !arRatt){ b.classList.add('wrong'); alltRatt = false; }
        else if(!arVald && arRatt){ b.classList.add('missad'); alltRatt = false; }
      });
      if(alltRatt) ratt++;
      if(grid.querySelector('.ovn-flerval-btn.is-vald')) loggaGrid(grid, alltRatt);
    });
    /* FAKTORTRÄDEN (2026-12-07): ett träd är ett svar. Rättas med komponentens regel (Faktortrad.ratta); ett tomt träd
       räknas i nämnaren utan markering, som en tom ruta. Loggas som en ruta: första försöket, på närmaste data-logg. */
    rotEl.querySelectorAll('.ovn-ftrad').forEach(function(d){
      if(!d.__ft || !window.Faktortrad) return;
      if(blad.stegvis){ var _fg = d.closest('.ovn-grupp'); if(_fg && _fg.classList.contains('steg-dold')) return; }
      totalt++;
      ftradRensa(d);
      var _fres = window.Faktortrad.ratta(parseInt(d.dataset.ftrad, 10), d.__ft.varde());
      if(_fres === 'tom') return;
      var _fok = _fres === 'ratt';
      if(_fok) ratt++;
      d.classList.add(_fok ? 'correct' : 'wrong');
      var _fgr = d.closest('[data-logg]') || d.closest('.ovn-grupp'), _fnod = _fgr && _fgr.getAttribute('data-logg');
      var _fst = loggStoreAv(_fgr);
      if(_fnod && window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(d, _fst, _fnod, _fok);
      var _fm = document.createElement('span');
      _fm.className = 'ovn-mark ' + (_fok ? 'ok' : 'fel'); _fm.textContent = _fok ? '✓' : '✗';
      d.insertAdjacentElement('afterend', _fm);
      if(!_fok && d.dataset.visa){
        var _ff = document.createElement('span'); _ff.className = 'ovn-fasit';
        _ff.innerHTML = 'rätt svar: ' + matteUt(d.dataset.ftrad + ' = ' + d.dataset.visa);
        _fm.insertAdjacentElement('afterend', _ff);
      }
    });
    // Förklaringsfrågor – visa exempelfacit (rättas inte)
    rotEl.querySelectorAll('[data-forklara]').forEach(function(ta){
      var gammalFacit = ta.parentElement.querySelector('.forklara-facit');
      if(gammalFacit) gammalFacit.remove();
      var facit = decodeURIComponent(ta.dataset.forklara);
      var fd = document.createElement('div');
      fd.className = 'forklara-facit';
      fd.style.cssText = 'margin-top:8px;padding:10px 14px;background:var(--bg-warm);border-left:3px solid var(--gold);border-radius:6px;font-size:14px;color:var(--ink-soft);';
      fd.innerHTML = '<strong>Exempel på svar:</strong> ' + facit;
      ta.insertAdjacentElement('afterend', fd);
    });
    var sam = rotEl.querySelector('[data-sammanf]');
    sam.style.display = 'block';
    sam.classList.remove('ok','delvis');
    if(ratt === totalt){
      sam.classList.add('ok');
      sam.innerHTML = '<div class="ovn-sammanf-icon">✓</div>'
        + '<span class="ovn-sammanf-titel">Allt rätt!</span>'
        + ratt + ' av ' + totalt + ' &mdash; jättebra jobbat!';
      // Konfetti regnar
      visaKonfetti();
    } else {
      sam.classList.add('delvis');
      sam.textContent = 'Du fick ' + ratt + ' av ' + totalt + ' rätt. Titta på de rödmarkerade rutorna.';
    }
    sam.scrollIntoView({behavior:'smooth', block:'center'});

    /* STEGET KLARAT → nästa steg nått. Nyckeln är NivaRad:s egen (prefix_naddNivaN_bladId),
       den som flik-grinden letar upp i källan och mäter. Kravet (högst två fel) bor i modulen. */
    if(blad.niva && window.NivaRad){
      var _lastUpp = NivaRad.klarade(blad.nivaPrefix || 'blad',
        String(rotEl.id || '').replace('sheet-', ''), blad.niva, blad.nivaAntal || 1, ratt, totalt);
      /* Hänglåset satt kvar till nästa sidladdning utan den här raden: raden läser tillståndet
         när den ritas, inte när nyckeln skrivs. */
      if(_lastUpp) ritaNivaRad(rotEl);
    }

    // Valfri callback (används bl.a. för att låsa upp Stencil B)
    if(typeof blad.onResultat === 'function'){ blad.onResultat(ratt, totalt); }

    // Automatiskt nytt blad om eleven klarade 0-1 fel på FÖRSTA försöket
    // (slarvfel räcker inte för att låsa upp samma blad – men 2+ fel betyder
    //  att hen bör få rätta och försöka igen utan att bladet byts).
    var fel = totalt - ratt;
    if(forstaForsoket && fel <= 1 && kanNyttBlad(blad) && blad.genId){
      // Visa en mjuk meddelandetext och byt blad efter en kort paus
      setTimeout(function(){
        var sam2 = rotEl.querySelector('[data-sammanf]');
        if(sam2){
          var info = document.createElement('div');
          info.style.cssText = 'margin-top:14px;font-size:14px;font-weight:normal;color:#15803d;';
          info.textContent = 'Nytt blad med andra tal kommer …';
          sam2.appendChild(info);
        }
      }, 1600);
      setTimeout(function(){
        // markera att vi börjat en ny "session" på bladet, så nytt blad genereras
        byggNyttBlad(rotEl, blad, 'A');
      }, 3200);
    }
    forstaForsoket = false;
  });

  rotEl.querySelector('[data-action="reset"]').addEventListener('click', function(){
    // Bråkknappens celler (ak8-blad-ui.js, brakIRuta) bort — rutorna tillbaka som de var (2026-11-27).
    if(window.AK8_UI && AK8_UI.brakRutorBort) AK8_UI.brakRutorBort(rotEl);
    inputs.forEach(function(inp){
      inp.value = '';
      inp.classList.remove('correct','wrong','just-checked');
    });
    rotEl.querySelectorAll('.valruta-btn').forEach(function(b){ b.classList.remove('is-vald','correct','wrong'); });
    // TYPVALET (e): valet nollställs och raden döljs igen. Loggningen står kvar (första försöket på bladet).
    rotEl.querySelectorAll('.ovn-typval-grid').forEach(function(g){ delete g.dataset.forsta; delete g.dataset.klar; });
    rotEl.querySelectorAll('.ovn-typval-dold').forEach(function(d){ d.hidden = true; });
    rotEl.querySelectorAll('.ovn-tecken .ak8-chip').forEach(function(c){ c.classList.remove('sel', 'ratt', 'fel'); });   // teckenrutan
    rotEl.querySelectorAll('.ovn-ftrad').forEach(function(d){ ftradRensa(d); if(d.__ft) d.__ft.satt(null); });   // faktorträden tomma
    rotEl.querySelectorAll('.ovn-rut').forEach(function(r){ r.classList.remove('fylld', 'ratt', 'fel'); });   // rutnätet (2026-12-23)
    /* BRÅK D5 (2026-12-23, ur blad-k2-d2.js): formkedjans celler tomma (byggda bråk bort, en tom textruta kvar), tillagda
       led gömda och knapparna i startläget; Heltal och bråk: leden gömda och tomma. */
    rotEl.querySelectorAll('.form-kedja').forEach(function(row){
      AK8_UI.rensaRad(row);
      row.querySelectorAll('.ak8-expr').forEach(function(e){
        e.querySelectorAll('[data-byggd]').forEach(function(w){ w.remove(); });
        var txt = e.querySelectorAll('.ak8-exprtxt');
        for(var k = 1; k < txt.length; k++) txt[k].remove();
        if(txt[0]){ txt[0].value = ''; AK8_UI.grow(txt[0]); }
      });
      [].slice.call(row.querySelectorAll('.ak8-ledwrap')).forEach(function(w, k){ if(k >= 2) w.classList.add('ak8-extra'); });
      var mer = row.querySelector('[data-mer]'), mindre = row.querySelector('[data-mindre]');
      if(mer) mer.hidden = false;
      if(mindre) mindre.hidden = true;
    });
    rotEl.querySelectorAll('.bland-kedja').forEach(function(row){
      AK8_UI.rensaRad(row);
      row.querySelectorAll('.ak8-ledwrap').forEach(function(w){ rk5LedGom(row, w); });
    });
    rotEl.querySelectorAll('.ovn-fasit, .ovn-mark').forEach(function(f){ f.remove(); });
    // Nollställ flervalsknappar – ta bort vald, rätt och fel
    rotEl.querySelectorAll('.ovn-val-grid').forEach(function(grid){
      grid.querySelectorAll('.ovn-val-btn').forEach(function(b){
        b.classList.remove('is-vald','correct','wrong');
      });
      delete grid.dataset.valt;
    });
    // Nollställ multi-select
    rotEl.querySelectorAll('.ovn-flerval-btn').forEach(function(b){
      b.classList.remove('is-vald','correct','wrong','missad');
    });
    rotEl.querySelectorAll('.forklara-facit').forEach(function(f){ f.remove(); });
    rotEl.querySelectorAll('.ovn-uppst input').forEach(function(i){ i.value = ''; i.classList.remove('correct', 'wrong', 'struck'); });
    rotEl.querySelectorAll('.ovn-ordnaklick').forEach(function(rad){
      rad.classList.remove('ovn-ordna-ok', 'ovn-ordna-fel');
      delete rad.dataset.ordnaLast;
      rad.querySelectorAll('.ovn-ordnaklick-nr').forEach(function(n){ n.remove(); });
      rad.querySelectorAll('.ovn-ordnaklick-alt').forEach(function(b){ b.classList.remove('sel'); });
    });
    var sam = rotEl.querySelector('[data-sammanf]');
    sam.style.display = 'none';
    sam.textContent = '';
    forstaForsoket = true;
    if(inputs[0]) inputs[0].focus();
  });

  var nyttBtn = rotEl.querySelector('[data-action="nytt-blad"]');
  if(nyttBtn){
    nyttBtn.addEventListener('click', function(){
      byggNyttBlad(rotEl, blad, 'B');
    });
  }

  rotEl.querySelector('[data-action="print"]').addEventListener('click', function(){
    window.print();
  });

  // Steg-navigering: visa ett avsnitt (en grupp) i taget
  if(blad.stegvis){
    var grupper = Array.from(rotEl.querySelectorAll('.ovn-grupp'));
    var stegInfo = rotEl.querySelector('[data-steg-info]');
    var prevBtn = rotEl.querySelector('[data-steg="prev"]');
    var nextBtn = rotEl.querySelector('[data-steg="next"]');
    var aktuellt = 0;
    function visaSteg(i){
      aktuellt = Math.max(0, Math.min(grupper.length-1, i));
      grupper.forEach(function(g, gi){ g.classList.toggle('steg-dold', gi !== aktuellt); });
      stegInfo.textContent = 'Avsnitt ' + (aktuellt+1) + ' av ' + grupper.length;
      prevBtn.disabled = (aktuellt === 0);
      nextBtn.disabled = (aktuellt === grupper.length-1);
      var nav = rotEl.querySelector('[data-stegnav]');
      if(nav) nav.scrollIntoView({behavior:'smooth', block:'nearest'});
    }
    prevBtn.addEventListener('click', function(){ visaSteg(aktuellt-1); });
    nextBtn.addEventListener('click', function(){ visaSteg(aktuellt+1); });
    visaSteg(0);
  }

  /* ORDNA MED KLICK: delad bindning (AK8_UI.bindOrdna). Beteendet bor i modulen, klasserna
     är sjuans. */
  if(window.AK8_UI && AK8_UI.bindOrdna){
    AK8_UI.bindOrdna(rotEl, { klass:'ovn-ordnaklick', altKlass:'ovn-ordnaklick-alt',
      nrKlass:'ovn-ordnaklick-nr' });
  }
  if(inputs[0]) inputs[0].focus();
}

