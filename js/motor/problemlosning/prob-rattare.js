/* prob-rattare.js — RÄTTAREN för problemlösning (order 2026-09-23).

   Det nya och svåraste: eleven väljer SJÄLV vad x är, så uppgiften har inget facit att jämföra med.
   Rättaren läser steg 1 och prövar om resten hänger ihop med elevens eget val.

   METODENS FEM STEG — rättaren följer dem i ordning och STANNAR VID FÖRSTA FELET:
     1 uttryck     minst en del är x själv, och varje relation blir en IDENTITET med elevens
                   uttryck insatta ("x + 12" och "x − 12" är båda rätt, beroende på vad som är x)
     2 ekvation    elevens ekvation ska följa ur uppgiftens villkor med hennes egna uttryck insatta
     3 balansmetod kedjan från elevens egen ekvation; minst en rad för ekvationen plus en per
                   operation som krävs; sista raden x = tal med x i vänsterledet
     4 insättning  x in i elevens EGNA uttryck (ett tidigt fel straffas inte två gånger)
     5 svar        ett fält per del — alla delar besvaras alltid — rättat på tal och enhet

   Rätt räknat ur en felaktig modellering är FEL, och beskedet hamnar på steg 1: eleven har räknat
   rätt men löst fel problem, och modelleringen är det metoden tränar.

   Uppgifter med flera giltiga tolkningar (likbenta triangeln) bär grenar; rättaren väljer den gren
   elevens uttryck stämmer med och prövar resten mot den.

   Ren funktion: in uppgift + elevens svar, ut { status, steg, … }. Ingen DOM, ingen nätväg. */
(function(){
'use strict';

var EPS = 1e-9;
var EP = (typeof window !== 'undefined' && window.EkvParser) ||
         (typeof require === 'function' ? require('../ekvationer-balans/ekv-parser.js') : null);
var MOD = (typeof window !== 'undefined' && window.ProbModell) ||
          (typeof require === 'function' ? require('./prob-modell.js') : null);

// ELEVTEXT som fält — hint: är ett av fältnamnen elevtext-låset känner (verktyg/elevtext-grind.js:32),
// så beskeden syns i låsets lista. Joachim sätter den slutliga ordalydelsen.
var BESKED = {
  delSaknas:      { hint: 'Varje del ska ha ett uttryck – en del saknas.' },
  ejTolkat:       { hint: 'Uttrycket gick inte att tolka.' },
  ingenX:         { hint: 'En av delarna ska vara x själv – börja med att välja vilken.' },
  relationBryts:  { hint: 'Uttrycken stämmer inte med vad uppgiften säger om delarna.' },
  ekvationOlaslig:{ hint: 'Ekvationen gick inte att tolka.' },
  ekvationLost:   { hint: 'Det här är svaret, inte ekvationen. Ekvationen ska visa villkoret i uppgiften.' },
  ekvationFel:    { hint: 'Ekvationen följer inte ur uppgiften och dina uttryck.' },
  ingenLosning:   { hint: 'Ekvationen har ingen entydig lösning.' },
  radOlaslig:     { hint: 'Raden gick inte att tolka.' },
  radFoljerEj:    { hint: 'Raden följer inte ur raden ovanför.' },
  upprepning:     { hint: 'Raden är samma som raden före. Varje rad ska vara ett nytt steg.' },
  forFaRader:     { hint: 'Visa ett steg i taget – det behövs fler rader innan x står ensamt.' },
  ejLost:         { hint: 'Sista raden ska vara x = tal, med x i vänsterledet.' },
  insattningFel:  { hint: 'Värdet stämmer inte med ditt eget uttryck.' },
  insattningKedja:{ hint: 'Leden i rutan är inte lika mycket värda.' },
  svarSaknas:     { hint: 'Alla delar ska ha ett svar.' },
  svarTalFel:     { hint: 'Fel värde.' },
  svarEnhetSaknas:{ hint: 'Talet är rätt – men enheten saknas.' },
  foljdFel:       { hint: 'Värdet stämmer inte.' },
  // Bara metod-rättaren (pilot-typen); lydelserna är Joachims (order 2026-11-25). De andra typerna har kvar sina.
  ekvationGerEj:  { hint: 'Ekvationen ger inte uppgiftens lösning.' },
  svarEnhetFel:   { hint: 'Talet är rätt – men enheten är fel.' },
  insattningSaknas:{ hint: 'Visa insättningen – skriv talet i stället för x.' }
};

function tom(v){ return v == null || String(v).trim() === ''; }
function parOpts(u){ return { variabel: (u.variabel || 'x') }; }

// Elevens uttryck insatta i en relation/villkor: "C = H + 12" → "(x+12) = (x) + 12"
function satt(str, uttryck){
  var s = String(str);
  Object.keys(uttryck).forEach(function(k){
    s = s.replace(new RegExp(k + '(?![0-9])', 'g'), '(' + uttryck[k] + ')');
  });
  return s;
}
function sidor(str){
  var d = String(str).split('=');
  return d.length === 2 ? { vl: d[0], hl: d[1] } : null;
}

// ── STEG 1 ────────────────────────────────────────────────────────────────────────────────────
// Prövar elevens uttryck mot EN gren. Returnerar null när allt stämmer, annars felet.
function provaUttryck(u, gren, uttryck){
  var opts = parOpts(u), nycklar = MOD.nycklarAv(u);
  var antalX = 0;
  for(var i = 0; i < nycklar.length; i++){
    var k = nycklar[i];
    if(tom(uttryck[k])) return { steg: 'uttryck', del: k, besked: BESKED.delSaknas.hint };
    var p = EP.parseSida(uttryck[k], opts);
    if(!p) return { steg: 'uttryck', del: k, besked: BESKED.ejTolkat.hint };
    if(Math.abs(p.a - 1) < EPS && Math.abs(p.b) < EPS) antalX++;
  }
  // MINST en del ska vara x själv. (Inte 'exakt en': i en likbent triangel är två delar lika
  // stora och skrivs båda som x — 50 + x + x = 180. Att skriva ALLA delar som x fångas ändå, av
  // identitetstestet nedan: 'C = H + 12' kan inte bli identitet med både H och C satta till x.)
  if(antalX === 0) return { steg: 'uttryck', besked: BESKED.ingenX.hint };

  for(var j = 0; j < gren.relationer.length; j++){
    var rel = sidor(satt(gren.relationer[j], uttryck));
    if(!rel) return { steg: 'uttryck', relation: gren.relationer[j], besked: BESKED.relationBryts.hint };
    var L = EP.parseSida(rel.vl, opts), H = EP.parseSida(rel.hl, opts);
    if(!L || !H) return { steg: 'uttryck', relation: gren.relationer[j], besked: BESKED.ejTolkat.hint };
    if(Math.abs(L.a - H.a) > 1e-7 || Math.abs(L.b - H.b) > 1e-7)
      return { steg: 'uttryck', relation: gren.relationer[j], besked: BESKED.relationBryts.hint };
  }
  return null;
}

// ── STEG 2 ────────────────────────────────────────────────────────────────────────────────────
// Villkoret med elevens egna uttryck insatta ÄR den förväntade ekvationen. Alla ekvivalenta former
// godtas (2x + 12 = 48, x + x + 12 = 48, 48 = 2x + 12) — samma lösning och samma x-koefficient.
// Ett redan löst "x = 18" godtas INTE: det är svaret, inte ekvationen.
function provaEkvation(u, gren, uttryck, rad1){
  var opts = parOpts(u);
  if(!rad1 || tom(rad1.vl) || tom(rad1.hl)) return { steg: 'ekvation', besked: BESKED.ekvationOlaslig.hint };
  var elev = EP.parseEkvation(rad1.vl, rad1.hl, opts);
  if(!elev) return { steg: 'ekvation', besked: BESKED.ekvationOlaslig.hint };
  if(!EP.harUnikLosning(elev)) return { steg: 'ekvation', besked: BESKED.ingenLosning.hint };
  if(EP.arLost(rad1.vl, rad1.hl, opts)) return { steg: 'ekvation', besked: BESKED.ekvationLost.hint };

  for(var i = 0; i < gren.villkor.length; i++){
    var v = sidor(satt(gren.villkor[i], uttryck));
    if(!v) continue;
    var vant = EP.parseEkvation(v.vl, v.hl, opts);
    if(!vant) continue;
    if(EP.sammaLosning(vant, elev) && Math.abs(Math.abs(elev.A) - Math.abs(vant.A)) < 1e-7)
      return null;
  }
  return { steg: 'ekvation', besked: BESKED.ekvationFel.hint };
}

// ── STEG 3 ────────────────────────────────────────────────────────────────────────────────────
// Kedjan: varje rad följer ur den föregående, sista raden x = tal. Minsta antal rader räknas ur
// elevens EGEN ekvation (en rad för ekvationen plus en per operation som krävs).
// UPPREPNING (Joachim 2026-10-21, samma regel som balansmetodens kedja): en rad med samma termer i
// samma led som raden före är ingen operation och fälls — annars kunde raderna fyllas ut till kravet.
function provaKedja(u, rader){
  var opts = parOpts(u);
  var ifyllda = rader.filter(function(r){ return r && !tom(r.vl) && !tom(r.hl); });
  var forra = EP.parseEkvation(ifyllda[0].vl, ifyllda[0].hl, opts);
  for(var i = 1; i < ifyllda.length; i++){
    var e = EP.parseEkvation(ifyllda[i].vl, ifyllda[i].hl, opts);
    if(!e) return { steg: 'balans', rad: i + 1, besked: BESKED.radOlaslig.hint };
    if(!EP.sammaLosning(forra, e)) return { steg: 'balans', rad: i + 1, besked: BESKED.radFoljerEj.hint };
    if(EP.upprepar(ifyllda[i - 1], ifyllda[i])) return { steg: 'balans', rad: i + 1, besked: BESKED.upprepning.hint };
    forra = e;
  }
  var sista = ifyllda[ifyllda.length - 1];
  if(!EP.arLost(sista.vl, sista.hl, opts)) return { steg: 'balans', rad: ifyllda.length, besked: BESKED.ejLost.hint };
  var minst = EP.minstaAntalRader(ifyllda[0].vl, ifyllda[0].hl, opts);
  if(minst != null && ifyllda.length < minst)
    return { steg: 'balans', rad: ifyllda.length, kravRader: minst, besked: BESKED.forFaRader.hint };
  return { losning: EP.losningAv(forra) };
}

// ── STEG 5 ────────────────────────────────────────────────────────────────────────────────────
// Svaret rättas på TAL och ENHET; resten av texten ignoreras ("Calle är 30 kg" = "30 kg").
var ENHETSORD = {
  'år': ['år', 'ar'], 'kr': ['kr', 'kronor', 'kronor.'], 'kg': ['kg', 'kilo', 'kilogram'],
  'cm': ['cm'], 'm': ['m', 'meter'], 'dl': ['dl'], 'st': ['st', 'stycken'],
  'grader': ['grader', 'grad', '°'], 'cm²': ['cm2', 'cm²', 'kvadratcentimeter'], 'm²': ['m2', 'm²', 'kvadratmeter'],
  // Saker som räknas i antal: ordet självt eller "st" (Joachim 2026-11-25). Finns bara i pilot-typen.
  'kulor': ['kulor', 'st', 'stycken'], 'böcker': ['böcker', 'st', 'stycken'], 'pennor': ['pennor', 'st', 'stycken'],
  'kakor': ['kakor', 'st', 'stycken'], 'klistermärken': ['klistermärken', 'st', 'stycken'],
  'kort': ['kort', 'st', 'stycken'], 'elever': ['elever', 'st', 'stycken']
};
// Talet i ett svar: "30 kg", "Calle är 30 kg", "3/4 kg" och det byggda bråket "(3)/(4) kg" ska alla
// ge samma värde — två skrivsätt får aldrig ge olika utfall. Enhetsorden plockas bort, sedan prövas
// hela uttrycket med parsern; först om det inte går tas första talet i texten.
function talUr(text){
  var s = String(text).replace(/(\d)[  ](?=\d{3}\b)/g, '$1').replace(/−/g, '-').replace(/,/g, '.');
  var utanOrd = s.replace(/[a-zåäöA-ZÅÄÖ°²]+/g, ' ').trim();
  if(utanOrd !== '' && EP){
    var p = EP.parseSida(utanOrd);
    if(p && Math.abs(p.a) < EPS && isFinite(p.b)) return p.b;
  }
  var m = s.match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}
// VÄRDET I EN RUTA. Rutan får bära uträkningen, inte bara svaret:
//   "30"  ·  "18 + 12"  ·  "18 + 12 = 30"   → alla är värda trettio.
// Står flera led i rutan måste de vara lika mycket värda (samma regel som beräkningsrutorna).
function vardeUr(text, opts){
  var led = String(text == null ? '' : text).split('=').map(function(d){ return d.trim(); }).filter(function(d){ return d !== ''; });
  if(!led.length) return { fel: 'tom' };
  var varden = [];
  for(var i = 0; i < led.length; i++){
    // Ett led som är UTTRYCKET självt (x + 12) har inget värde — det är bara upprepat ur steg 1,
    // precis som i metodens skiss: x + 12 = 18 + 12 = 30. Det hoppas över.
    var p = EP && opts && opts.variabel && EP.parseSida(led[i], opts);
    if(p && Math.abs(p.a) > 1e-9) continue;
    var v = talUr(led[i]);
    if(v === null) return { fel: 'otolkat' };
    varden.push(v);
  }
  if(!varden.length) return { fel: 'otolkat' };
  for(var j = 1; j < varden.length; j++) if(Math.abs(varden[j] - varden[0]) > 1e-6) return { fel: 'kedjebrott' };
  return { varde: varden[varden.length - 1] };
}

function harEnhet(text, enhet){
  if(!enhet) return true;
  var s = String(text).toLowerCase().replace(/[.,;:!?]/g, ' ');
  var former = ENHETSORD[enhet] || [String(enhet).toLowerCase()];
  return former.some(function(e){
    var ee = String(e).toLowerCase();
    // Ett tecken som enhet (°) får stå direkt efter talet: "70°" (Joachim 2026-12-16, order "Problemlösningen i
    // Terminsprovet"). Ett enhetsord (kr, cm) står som förut fritt från tal och bokstäver.
    var fore = /^[a-zåäö]/.test(ee) ? '(^|[^a-zåäö0-9])' : '(^|[^a-zåäö])';
    return new RegExp(fore + ee.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-zåäö0-9]|$)').test(s + ' ');
  });
}
function provaSvarsfalt(text, varde, enhet, opts){
  if(tom(text)) return { fel: BESKED.svarSaknas.hint };
  var vr = vardeUr(text, opts);
  if(vr.fel === 'kedjebrott') return { fel: BESKED.insattningKedja.hint };
  if(vr.fel || Math.abs(vr.varde - varde) > 1e-6) return { fel: BESKED.svarTalFel.hint };
  if(!harEnhet(text, enhet)) return { fel: BESKED.svarEnhetSaknas.hint, enhetSaknas: true };
  return null;
}

// ── HUVUDET ───────────────────────────────────────────────────────────────────────────────────
// svar = { uttryck:{del→str}, rader:[{vl,hl}…]  (rad 1 = elevens ekvation),
//          insattning:{del→str}?, foljd:str?, svar:{del→str} }
function ratta(u, svar){
  svar = svar || {};
  var uttryck = svar.uttryck || {}, opts = parOpts(u);
  var grenar = MOD.grenarAv(u);

  // STEG 1 — pröva grenarna; den gren elevens uttryck stämmer med bär resten av rättningen.
  var gren = null, forstaFel = null;
  for(var g = 0; g < grenar.length; g++){
    var fel = provaUttryck(u, grenar[g], uttryck);
    if(!fel){ gren = grenar[g]; break; }
    if(!forstaFel) forstaFel = fel;
  }
  if(!gren) return Object.assign({ status: 'fel' }, forstaFel);

  var sant = MOD.varden(u, gren);
  if(sant.fel) return { status: 'fel', steg: 'uppgift', besked: 'Uppgiften går inte att lösa entydigt (' + sant.fel + ').' };

  // varje ruta bär sitt eget omdöme i det steg där felet ligger; stegen före är godkända
  var per = { uttryck: {}, insattning: {}, svar: {} };
  MOD.nycklarAv(u).forEach(function(k){ per.uttryck[k] = true; });

  // STEG 2 — ekvationen (rad 1 i kedjan)
  var rader = (svar.rader || []).filter(function(r){ return r && (!tom(r.vl) || !tom(r.hl)); });
  if(!rader.length) return { status: 'fel', steg: 'ekvation', besked: BESKED.ekvationOlaslig.hint, gren: gren.id, per: per };
  var ekvFel = provaEkvation(u, gren, uttryck, rader[0]);
  if(ekvFel) return Object.assign({ status: 'fel', gren: gren.id, per: per }, ekvFel);

  // STEG 3 — balansmetoden
  var kedja = provaKedja(u, rader);
  if(kedja.steg) return Object.assign({ status: 'fel', gren: gren.id, per: per }, kedja);

  // STEG 4 — insättningen i elevens EGNA uttryck
  var x = kedja.losning, varden = {};
  MOD.nycklarAv(u).forEach(function(k){ varden[k] = EP.varde(uttryck[k], x, opts); });
  if(svar.insattning){
    var nycklar = MOD.nycklarAv(u), insFel = null;
    for(var i = 0; i < nycklar.length; i++){
      var k2 = nycklar[i], t = svar.insattning[k2], b = null;
      if(tom(t)) b = BESKED.svarSaknas.hint;
      else {
        var vr = vardeUr(t, opts);
        if(vr.fel === 'kedjebrott') b = BESKED.insattningKedja.hint;
        else if(vr.fel || Math.abs(vr.varde - varden[k2]) > 1e-6) b = BESKED.insattningFel.hint;
      }
      per.insattning[k2] = !b;
      if(b && !insFel) insFel = { status: 'fel', steg: 'insattning', del: k2, besked: b, gren: gren.id };
    }
    if(insFel) return Object.assign(insFel, { per: per });
  }

  // Följdfrågan (Area: / Omkrets:) — mellan balansmetoden och svaret
  if(u.foljdfraga){
    var mal = MOD.utvardera(u.foljdfraga.uttryck, sant.varden);
    var f = provaSvarsfalt(svar.foljd, mal, u.foljdfraga.enhet, opts);
    per.foljd = !f;
    if(f) return { status: 'fel', steg: 'foljd', besked: f.fel, enhetSaknas: !!f.enhetSaknas, gren: gren.id, per: per };
  }

  // STEG 5 — svaret: ett fält per del, alla delar besvaras alltid
  var svarDelar = u.svarDelar || MOD.nycklarAv(u), svarFalt = svar.svar || {}, svarFel = null;
  for(var s = 0; s < svarDelar.length; s++){
    var d = svarDelar[s];
    var r = provaSvarsfalt(svarFalt[d], sant.varden[d], u.enhet, opts);
    per.svar[d] = !r;
    if(r && !svarFel) svarFel = { status: 'fel', steg: 'svar', del: d, besked: r.fel, enhetSaknas: !!r.enhetSaknas, gren: gren.id };
  }
  if(svarFel) return Object.assign(svarFel, { per: per });

  return { status: 'ratt', steg: null, gren: gren.id, losning: x, varden: sant.varden, per: per };
}

// ══ METOD-RÄTTAREN — PILOT (order 2026-11-23): bara typen "Flera personer och saker" (typ 'delar'). ══════
// Rättar METODEN, inte en uppställning. Variabelvalet är fritt (Noah = x eller Ella = x). Bias: GODTA giltigt
// arbete — ett felaktigt "fel" är värre än ett uteblivet. Ingen symbolisk motor: uppgiftens entydiga lösning
// är känd ur modellen, och elevens rader prövas mot den.
//   · Delarna        rättas INTE (elevens egen uppställning; svaret fångar en felaktig).
//   · Ekvationen     godtas när den har en entydig lösning som är en av uppgiftens sanna delvärden (då är
//                    elevens x någon av delarna), och inte redan är löst ("x = 12" är svaret, inte ekvationen).
//   · Balansmetoden  giltig algebra: varje rad har samma lösning som raden ovanför, ingen upprepning, sista
//                    raden x = tal, och minst så många rader som ekvationen kräver (samma regler som förut).
//   · Sätt in värdet beräkningsrutan och värdet rättas mot elevens EGET x insatt i hennes eget uttryck;
//                    beräkningsrutan ska dessutom visa insättningen ("12 + 6"), inte bara värdet (visarInsattning).
//   · Svaret         EN rad för hela uppgiften (lasSvarsrad nedan): rätt tal och rätt enhet för varje del.
//                    Står en dels namn vid talet knyts talet till den delen (ombytta svar fångas); annars
//                    godtas det för en del vars värde det har (en gång per del).
// Ut: { status, steg, besked, ekvation:t/f/null, rader:[t/f/null per ifylld kedjerad], delrader:[{berakning,
//       varde}], svar:t/f/null, enhetSaknas, svarDelar:{nyckel→t/f/null}, foljd, x }. Ett omdöme null =
//       obedömt (tom ruta, eller inget att pröva mot).
// Inte inskriven i KONVENTIONER än (Joachim låser modellen när piloten känns rätt).
var METOD_PILOT = { delar: true };
function arMetodRattning(u){ return !!(u && METOD_PILOT[u.typ]); }

function lika(a, b){ return a != null && b != null && Math.abs(a - b) < 1e-6; }
// INSÄTTNINGEN I BERÄKNINGSRUTAN (order 2026-11-25): talet insatt för x, t.ex. "12 + 6" när delen är x + 6
// och elevens x = 12. Ett led i rutan räknas som insättningen när det inte är ett ensamt tal och elevens x
// står i det ("12 + 6", "12 + 6 = 18", "x + 6 = 12 + 6 = 18", "4·11"). Ett ensamt tal ("18", "x + 6 = 18")
// eller en annan uträkning med samma värde ("10 + 8") är ingen insättning. Värdet prövas för sig (vardeUr).
function visarInsattning(text, x, opts){
  if(x == null) return false;
  return String(text).split('=').some(function(led){
    var l = led.replace(/−/g, '-').trim();
    if(!l) return false;
    var p = EP.parseSida(l, opts);
    if(p && Math.abs(p.a) > 1e-9) return false;                                   // uttrycket självt, x + 6
    var kompakt = l.replace(/(\d)[  ](?=\d{3}\b)/g, '$1').replace(/\s+/g, '');
    if(/^-?\(?-?\d+(?:[.,]\d+)?\)?$/.test(kompakt)) return false;                // ett ensamt tal
    var tal = (kompakt.match(/\d+(?:[.,]\d+)?/g) || []).map(function(t){ return parseFloat(t.replace(',', '.')); })
              .concat(talenI(l).map(function(t){ return t.v; }));                 // också bråket "(11)/(5)"
    return tal.some(function(v){ return lika(v, Math.abs(x)); });
  });
}
function smaOrd(s){ return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
// svar = { rader:[{vl,hl}…] (rad 1 = ekvationen), delrader:[{ namn, uttryck, berakning|null, varde }], svar:str, foljd }
function rattaMetod(u, svar){
  svar = svar || {};
  var opts = parOpts(u), ut = { status: 'fel', steg: null, besked: '', ekvation: null, rader: [], delrader: [], foljd: null, x: null };
  function forstaFel(steg, besked){ if(!ut.steg){ ut.steg = steg; ut.besked = besked; } }

  // Uppgiftens sanna delvärden (alla grenar): elevens x ska vara ett av dem.
  var grenar = MOD.grenarAv(u), gren = null, sant = null, alla = [];
  grenar.forEach(function(g){
    var v = MOD.varden(u, g); if(v.fel) return;
    if(!gren){ gren = g; sant = v.varden; }
    Object.keys(v.varden).forEach(function(k){ alla.push(v.varden[k]); });
  });
  if(!sant) return { status: 'fel', steg: 'uppgift', besked: 'Uppgiften går inte att lösa entydigt.' };
  function arSant(x){ return alla.some(function(v){ return lika(v, x); }); }

  // ── EKVATIONEN + BALANSMETODEN ──
  var rader = (svar.rader || []).filter(function(r){ return r && (!tom(r.vl) || !tom(r.hl)); });
  var e0 = null, x = null, kedjaKlar = false;
  if(!rader.length) forstaFel('ekvation', BESKED.ekvationOlaslig.hint);
  else {
    var r0 = rader[0];
    e0 = (!tom(r0.vl) && !tom(r0.hl)) ? EP.parseEkvation(r0.vl, r0.hl, opts) : null;
    if(!e0){ ut.ekvation = false; forstaFel('ekvation', BESKED.ekvationOlaslig.hint); }
    else if(!EP.harUnikLosning(e0)){ ut.ekvation = false; e0 = null; forstaFel('ekvation', BESKED.ingenLosning.hint); }
    else if(EP.arLost(r0.vl, r0.hl, opts)){ ut.ekvation = false; e0 = null; forstaFel('ekvation', BESKED.ekvationLost.hint); }
    else {
      ut.ekvation = arSant(EP.losningAv(e0));
      if(!ut.ekvation) forstaFel('ekvation', BESKED.ekvationGerEj.hint);
    }
    // Kedjan: giltig algebra från elevens EGEN ekvation (också när ekvationen inte ger rätt lösning —
    // räknandet bedöms för sig, ett tidigt fel straffas inte två gånger).
    if(e0){
      var forra = e0, bruten = false;
      for(var i = 1; i < rader.length; i++){
        var ri = rader[i];
        var e = (!tom(ri.vl) && !tom(ri.hl)) ? EP.parseEkvation(ri.vl, ri.hl, opts) : null;
        var b = !e ? BESKED.radOlaslig.hint
              : !EP.sammaLosning(forra, e) ? BESKED.radFoljerEj.hint
              : EP.upprepar(rader[i - 1], ri) ? BESKED.upprepning.hint : null;
        if(b){ ut.rader[i] = false; forstaFel('balans', b); bruten = true; break; }
        ut.rader[i] = true; forra = e;
      }
      var sista = rader[rader.length - 1];
      if(!bruten){
        if(rader.length < 2 || !EP.arLost(sista.vl, sista.hl, opts)) forstaFel('balans', BESKED.ejLost.hint);
        else {
          var minst = EP.minstaAntalRader(rader[0].vl, rader[0].hl, opts);
          if(minst != null && rader.length < minst){ ut.rader[rader.length - 1] = false; forstaFel('balans', BESKED.forFaRader.hint); }
          else kedjaKlar = true;
        }
      }
      // ELEVENS x: sista radens värde när kedjan når x = tal, annars ekvationens lösning
      x = (!bruten && rader.length >= 2 && EP.arLost(sista.vl, sista.hl, opts)) ? EP.losningAv(forra) : EP.losningAv(e0);
    }
  }
  ut.rader[0] = ut.ekvation;
  ut.x = x;

  // ── SÄTT IN VÄRDET: elevens x i elevens eget uttryck ──
  var delrader = svar.delrader || [];
  delrader.forEach(function(d, i){
    var o = { berakning: null, varde: null };
    var mal = (x != null && !tom(d.uttryck) && EP.parseSida(d.uttryck, opts)) ? EP.varde(d.uttryck, x, opts) : null;
    var harX = mal != null && Math.abs(EP.parseSida(d.uttryck, opts).a) > 1e-9;
    [['berakning', d.berakning], ['varde', d.varde]].forEach(function(p){
      if(p[1] == null || mal == null) return;
      // Beräkningsrutan ska visa INSÄTTNINGEN (order 2026-11-25) — en TOM beräkningsruta är fel (Joachim
      // 2026-11-25), och rätt värde räcker inte där. Den tomma värderutan är som förut obedömd.
      if(tom(p[1])){
        if(p[0] === 'berakning' && harX){ o.berakning = false; forstaFel('insattning', BESKED.insattningSaknas.hint); }
        return;
      }
      var vr = vardeUr(p[1], opts);
      o[p[0]] = !vr.fel && lika(vr.varde, mal);
      if(!o[p[0]]){ forstaFel('insattning', vr.fel === 'kedjebrott' ? BESKED.insattningKedja.hint : BESKED.insattningFel.hint); return; }
      if(p[0] === 'berakning' && harX && !visarInsattning(p[1], x, opts)){ o.berakning = false; forstaFel('insattning', BESKED.insattningSaknas.hint); }
    });
    ut.delrader[i] = o;
  });

  // ── FÖLJDFRÅGAN (om uppgiften har en) ──
  if(u.foljdfraga && !tom(svar.foljd)){
    var f = provaSvarsfalt(svar.foljd, MOD.utvardera(u.foljdfraga.uttryck, sant), u.foljdfraga.enhet, opts);
    ut.foljd = !f; if(f) forstaFel('foljd', f.fel);
  }

  // ── SVARET: EN rad för hela uppgiften (order 2026-11-24) — tal + enhet för varje del ──
  var sv = lasSvarsrad(u, svar.svar, sant);
  ut.svar = sv.svar; ut.enhetSaknas = sv.enhetSaknas; ut.enhetFel = !!sv.enhetFel; ut.svarDelar = sv.delar;
  if(sv.svar === null) forstaFel('svar', BESKED.svarSaknas.hint);
  else if(!sv.svar) forstaFel('svar', sv.besked);

  var rattDelar = ut.delrader.every(function(o){ return o.berakning !== false && o.varde !== false; });
  if(ut.ekvation === true && kedjaKlar && rattDelar && ut.svar === true && ut.foljd !== false && !ut.steg &&
     (!u.foljdfraga || ut.foljd === true)) ut.status = 'ratt';
  return ut;
}

// SVARSRADEN (order 2026-11-24): eleven skriver hela svaret på EN rad — fri mening eller bara värdena:
//   "Noah är 12 år och Ella är 18 år" · "Noah 12 år, Ella 18 år" · "12 år och 18 år" · "12 och 18 år".
// Läsningen:
//   1  Delarnas namn hittas i raden (längsta först; "7A" och "kulor i varje påse" blir inga tal), och en
//      ensam versal som är EN dels initial ("N = 12 år"). Namnen maskeras innan talen läses.
//   2  Talen läses ur resten (decimalkomma, tusental "1 000").
//   3  NAMN KNYTER ETT TAL till en del när raden är skriven namn-före-tal ("Noah är 12 år …") eller
//      tal-före-namn ("12 år är Noah …") och precis ett namn står i talets lucka. Ett knutet tal med fel
//      värde är fel — så fångas ombytta svar. Står inget namn vid talet godtas det för en ledig del med
//      samma värde ("12 och 18 år").
//   4  Varje del som frågan ber om ska ha sitt tal. Ett tal som inte är någon dels värde är fel — utom
//      när det står i uppgiftens text (eleven upprepar "tillsammans 30 år").
//   5  Enheten ska stå direkt efter minst ett av delarnas tal ("12 och 18 år", "Noah är 12 år och Ella 18").
// Ut: { svar: true/false/null (tom), enhetSaknas, besked, delar:{nyckel→true/false/null} }.
// Ett tal: decimalkomma, tusental ("1 000"), och bråk ("11/5", knappsatsens "(11)/(5)") — samma värde i
// alla skrivsätt ger samma dom (§3), som i de andra svarsfälten.
var TAL_ETT = '\\d{1,3}(?:[  ]\\d{3}(?!\\d))+(?:[.,]\\d+)?|\\d+(?:[.,]\\d+)?';
var TAL_I_RAD = new RegExp('\\(?\\s*(' + TAL_ETT + ')\\s*\\)?(?:\\s*\\/\\s*\\(?\\s*(' + TAL_ETT + ')\\s*\\)?)?', 'g');
function talenI(s){
  var ut = [], m, tal = function(t){ return parseFloat(t.replace(/[  ]/g, '').replace(',', '.')); };
  TAL_I_RAD.lastIndex = 0;
  while((m = TAL_I_RAD.exec(s))){
    var v = tal(m[1]); if(m[2] != null) v = v / tal(m[2]);
    var slut = m.index + m[0].replace(/\s+$/, '').length;
    ut.push({ v: v, s: m.index, e: slut });
  }
  return ut;
}
function rx(s){ return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
// Måttenheter som är FEL enhet om uppgiften har en annan ("44 kg" när svaret är i år). Bara mått — ord som
// "elever" eller "kulor" efter ett tal är inget enhetsfel.
var MATTENHETER = ['år', 'ar', 'kr', 'kronor', 'öre', 'kg', 'kilo', 'kilogram', 'g', 'gram', 'hg', 'mm', 'cm', 'dm', 'm',
                   'meter', 'km', 'mil', 'l', 'liter', 'dl', 'cl', 'ml', 'st', 'stycken', 'h', 'min', 's', 'timmar',
                   'minuter', 'sekunder', 'grader', 'grad', '°', 'cm2', 'cm²', 'm2', 'm²'];
function enhetDirektEfter(raw, pos, enhet){
  var rest = raw.slice(pos).toLowerCase(), former = ENHETSORD[enhet] || [String(enhet).toLowerCase()];
  return former.some(function(e){ return new RegExp('^\\s*' + rx(String(e).toLowerCase()) + '(?![a-zåäö0-9])').test(rest); });
}
function lasSvarsrad(u, text, sant){
  var ut = { svar: null, enhetSaknas: false, besked: '', delar: {} };
  var fragar = u.svarDelar || MOD.nycklarAv(u);
  fragar.forEach(function(k){ ut.delar[k] = null; });
  if(tom(text)) return ut;
  var raw = String(text).replace(/−/g, '-'), lc = raw.toLowerCase(), mask = lc.split(''), traffar = [];

  // 1 — namnen, längsta först; sedan initialer (versal, ensam, unik — inte "I", som är ett ord)
  (u.delar || []).map(function(d){ return { k: d.nyckel, n: smaOrd(d.namn) }; }).filter(function(x){ return x.n; })
    .sort(function(a, b){ return b.n.length - a.n.length; })
    .forEach(function(x){
      var re = new RegExp('(^|[^a-zåäö0-9])(' + rx(x.n).replace(/ /g, '\\s+') + ')(?=[^a-zåäö0-9]|$)', 'g'), m;
      while((m = re.exec(lc))){
        var s0 = m.index + m[1].length, e0 = s0 + m[2].length;
        if(mask.slice(s0, e0).indexOf('§') < 0){ for(var i = s0; i < e0; i++) mask[i] = '§'; traffar.push({ k: x.k, s: s0 }); }
        re.lastIndex = e0;
      }
    });
  var initial = {};
  (u.delar || []).forEach(function(d){ var c = String(d.namn || '').charAt(0); if(/[A-ZÅÄÖ]/.test(c) && c !== 'I') (initial[c] = initial[c] || []).push(d.nyckel); });
  var reI = /(^|[^A-Za-zÅÄÖåäö0-9])([A-ZÅÄÖ])(?=[^A-Za-zÅÄÖåäö0-9]|$)/g, mi;
  while((mi = reI.exec(raw))){
    var s1 = mi.index + mi[1].length, ks = initial[mi[2]];
    if(mask[s1] !== '§' && ks && ks.length === 1){ mask[s1] = '§'; traffar.push({ k: ks[0], s: s1 }); }
    reI.lastIndex = s1 + 1;
  }

  // 2 — talen ur den maskerade raden
  var tal = talenI(mask.join(''));
  if(!tal.length){ ut.svar = false; ut.besked = BESKED.svarTalFel.hint; return ut; }

  // 3 — vilket namn hör till vilket tal? Luckorna mellan talen; konventionen avgörs av första/sista luckan.
  function iLucka(a, b){ var ks = []; traffar.forEach(function(t){ if(t.s >= a && t.s < b && ks.indexOf(t.k) < 0) ks.push(t.k); }); return ks; }
  var lucka = [];
  for(var g = 0; g <= tal.length; g++) lucka.push(iLucka(g ? tal[g - 1].e : 0, g < tal.length ? tal[g].s : Infinity));
  var fore = lucka[0].length > 0, efter = !fore && lucka[tal.length].length > 0;
  var del = {};
  (u.delar || []).forEach(function(d){ del[d.nyckel] = { v: sant[d.nyckel], tagen: false }; });
  var fel = false;
  tal.forEach(function(t, i){
    var ks = fore ? lucka[i] : efter ? lucka[i + 1] : [];
    if(ks.length !== 1 || !del[ks[0]] || del[ks[0]].tagen) return;
    del[ks[0]].tagen = true; t.del = ks[0]; t.ok = lika(t.v, del[ks[0]].v);
    if(!t.ok) fel = true;
  });
  // fria tal: en ledig del med samma värde — de efterfrågade delarna först
  var ordning = fragar.concat(Object.keys(del).filter(function(k){ return fragar.indexOf(k) < 0; }));
  var iTexten = talenI(String(u.fraga || '')).map(function(t){ return t.v; });
  tal.forEach(function(t){
    if(t.del) return;
    var k = ordning.filter(function(k2){ return !del[k2].tagen && lika(del[k2].v, t.v); })[0];
    if(k){ del[k].tagen = true; t.del = k; t.ok = true; return; }
    if(!iTexten.some(function(v){ return lika(v, t.v); })){ t.ok = false; fel = true; }   // 4 — inget delvärde
  });
  tal.forEach(function(t){ if(t.del && ut.delar.hasOwnProperty(t.del)) ut.delar[t.del] = t.ok; });
  if(fel){ ut.svar = false; ut.besked = BESKED.svarTalFel.hint; return ut; }
  if(fragar.some(function(k){ return !del[k].tagen; })){ ut.svar = false; ut.besked = BESKED.svarSaknas.hint; return ut; }

  // 5 — enheten: direkt efter minst ett av talen, med eller utan blanksteg ("11 år" = "11år"); och inget
  //     av delarnas tal får bära en ANNAN måttenhet ("44 kg" i en åldersuppgift) — fel enhet fångas.
  if(u.enhet){
    var egna = (ENHETSORD[u.enhet] || [String(u.enhet)]).map(function(e){ return String(e).toLowerCase(); });
    var annan = tal.some(function(t){
      var m2 = t.del && raw.slice(t.e).toLowerCase().match(/^\s*([a-zåäö°²]+)/);
      return !!(m2 && MATTENHETER.indexOf(m2[1]) >= 0 && egna.indexOf(m2[1]) < 0);
    });
    if(annan){ ut.svar = false; ut.enhetFel = true; ut.besked = BESKED.svarEnhetFel.hint; return ut; }
    if(!tal.some(function(t){ return t.del && enhetDirektEfter(raw, t.e, u.enhet); })){
      ut.svar = false; ut.enhetSaknas = true; ut.besked = BESKED.svarEnhetSaknas.hint; return ut;
    }
  }
  ut.svar = true;
  return ut;
}

var API = { ratta: ratta, BESKED: BESKED, provaUttryck: provaUttryck, provaEkvation: provaEkvation,
            provaKedja: provaKedja, talUr: talUr, harEnhet: harEnhet,
            rattaMetod: rattaMetod, arMetodRattning: arMetodRattning, METOD_PILOT: METOD_PILOT, lasSvarsrad: lasSvarsrad };
if(typeof window !== 'undefined') window.ProbRattare = API;
if(typeof module !== 'undefined' && module.exports) module.exports = API;
})();
