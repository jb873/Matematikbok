/* lov-mal.js — LÄNKEN EFTER PROVET (order Joachim 2026-12-24, "Länken efter provet").

   Resultatsidan (js/repprov/repprov-bok.js) länkar varje löv med fel till ett mål. Målet bestäms här, av EN funktion
   (mal), och skrivs till js/data/lov-mal.js, som resultatsidan läser (Repprov.tranaAdress). Ingen handskriven tabell:
   allt läses ur det som redan finns.

   a. MOMENTET: lövet tränas i ett moment i k1-formatet för elevens årskurs → momentsidan, med momentet öppet
      (?moment=<id>). Årets moment = momentsidorna (verktyg/sidor.js) som årets kapitelsidor listar (årssidan →
      kapitelsidorna → delkapitlens fil, också åttans lån av sjuans sidor med ?ar=8). Ett moments löv = det dess blad
      loggar: momentsidan körs med attrapper och ger sina moment och länkar, och uppgiftssidornas momentdata (logg/nod
      på grupper och rader, problemlösningens typer) ger lövet. Flera moment med lövet: momentet i lövets eget kapitel
      (samma taxonomi) före andra, sedan den största andelen av momentets rader på lövet, sedan flest rader, sedan sidans
      ordning.
   b. UTANFÖR ÅRET: lövet ligger inte i årets utbud (arskursRelevans saknar årskursen; i åk 7 också visning.utbudslista
      null, "INTE I SJUANS UTBUD", Joachim 2026-12-24) → lövets befintliga drill: kartans djuplänk (KartaMotor.deeplink,
      ?ko=&formaga= eller ?bank=) i ramen som kunskapsläget/kartan för lövets taxonomi använder (ramPath). Ett löv utan
      generator eller bank har ingen drill.
   c. INTE MIGRERAT: lövets nuvarande Öva-sida — en delkapitelsida i årets kapitel som inte är en momentsida, och som
      listar lövet (DelkapitelSkal: utbudslista: '<id>', eller bokens blad: { fil, blad: [{ noder }] }).
   d. ETT MOMENT I EN ANNAN ÅRSKURS (Joachim 2026-12-25): ger a–c inget, och lövet tränas i ett moment i en annan
      årskurs → det momentet (samma val som a), med elevens ?ar= (resultatsidan lägger till det); målet bär ar: <årskursen>.
   Ett löv utan mål enligt a–d ger null; koppling-grind (LÄNKEN EFTER PROVET) fäller varje lov i provfilerna utan mål
   och en js/data/lov-mal.js som inte är aktuell.

   Kör:  node verktyg/lov-mal.js            (visar målen för provens löv; exit 1 om något lov saknar mål eller filen är gammal)
         node verktyg/lov-mal.js --skriv    (skriver js/data/lov-mal.js)
   Noll nätväg. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const Sidor = require('./sidor');
const las = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const finns = p => fs.existsSync(path.join(ROOT, p));
const P = path.posix;
// En länk på sidan `fran` (sökväg från roten) → sökväg från roten, utan ?query och #hash
const los = (fran, lank) => P.normalize(P.join(P.dirname(fran), String(lank).split(/[?#]/)[0]));
const fraga = lank => new URLSearchParams((String(lank).split('#')[0].split('?')[1]) || '');
const UTFIL = 'js/data/lov-mal.js';
/* Momentsidorna och uppgiftssidorna: samma upptäckt som grindarna (verktyg/sidor.js, Sidor.momentsidor; uppgiftssidorna
   ur verktyg/uppgiftssidor.js). */
const momentsidor = () => Sidor.momentsidor();
const uppgiftssidor = () => require('./uppgiftssidor').sidfiler();
const AR = [7, 8];   // årskurserna med prov på resultatsidan (js/data/repprov/ak7-*, ak8-*)
/* VÄNTAR PÅ MIGRERING (Joachim 2026-12-25, svar efter d9ff360): löv utan mål enligt a–d står i resultatet som text utan
   länk tills deras sidor byggs. Listan är namngiven, med skäl; ett löv här som får ett mål, eller ett löv utan mål som
   inte står här, fäller koppling-grind (LÄNKEN EFTER PROVET). */
/* Struket 2026-12-26 (Ekvationer d4 i k1-formatet): alg-ekv-parentes:resonera i åk 8 — sjuans Moment 3 Parentes i ekvation
   (ak7/k3/d4-ekvationer, ?moment=ekv-par) är nu dess mål, med ?ar=7 som åttans lån. */
const VANTAR = [
  { ar: 8, lov: 'alg-prob-procent:problem', skal: 'väntar på migrering (problemlösning med procent i åk 8)' },
  { ar: 8, lov: 'proc-ranta:rakna', skal: 'väntar på migrering (ränta, åk 8 procent)' },
  { ar: 8, lov: 'proc-forandringsfaktor:rakna', skal: 'väntar på migrering (förändringsfaktor, åk 8 procent)' },
  { ar: 8, lov: 'proc-ekvationer:rakna', skal: 'väntar på migrering (procent med ekvationer, åk 8 procent)' }
];

/* ── Taxonomierna (js/data/k<N>-taxonomi.js) ── */
function taxonomier(){
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  fs.readdirSync(path.join(ROOT, 'js/data')).filter(f => /^k\d+-taxonomi\.js$/.test(f)).sort()
    .forEach(f => vm.runInContext(las('js/data/' + f), ctx, { filename: f }));
  const nod = {};
  Object.keys(ctx).filter(k => /^K\d+_TAXONOMI$/.test(k)).sort().forEach(k => {
    const t = k.replace('_TAXONOMI', '');
    (ctx[k].noder || []).forEach(n => { if(!nod[n.id]) nod[n.id] = { n, tax: t }; });
  });
  return nod;
}
// Samma läsning som DelkapitelSkal.iUtbud / KapitelLista: utbudslista är en sträng eller en lista
function iLista(v, id){ const u = v && v.utbudslista; return Array.isArray(u) ? u.indexOf(id) >= 0 : u === id; }
function iUtbud(n, ar){
  if(!n || !n.arskursRelevans || !n.arskursRelevans['ak' + ar]) return false;
  if(ar === 7 && n.visning && n.visning.utbudslista === null) return false;   // INTE I SJUANS UTBUD
  return true;
}

/* ── Årets platser: årssidan → kapitelsidorna → delkapitlens fil ── */
function filerPa(sida){
  const ut = [], t = las(sida);
  const ta = s => { for(const m of s.matchAll(/fil:\s*'([^']+)'/g)) ut.push(los(sida, m[1])); };
  ta(t);
  // Kapitel som läser listan ur en datafil (åttans kapitel 1: js/data/ak8-k1-bok.js, fil från kapitelsidans mapp)
  for(const m of t.matchAll(/<script src="([^"?]*js\/data\/[^"?]*-bok\.js)/g)) ta(las(los(sida, m[1])));
  return ut.filter((f, i, a) => a.indexOf(f) === i && finns(f));
}
function arssida(ar){ return finns('ak' + ar + '.html') ? 'ak' + ar + '.html' : 'ak' + ar + '/index.html'; }
function platser(ar){
  const ut = [];
  filerPa(arssida(ar)).forEach(k => filerPa(k).forEach(f => { if(ut.indexOf(f) < 0) ut.push(f); }));
  return ut;
}

/* ── Uppgiftssidornas momentdata: moment → { löv: antal rader } ── */
function lovI(o, ut, sett){
  if(!o || typeof o !== 'object' || sett.has(o)) return; sett.add(o);
  for(const k of Object.keys(o)){
    const v = o[k];
    if(typeof v === 'string' && /^(logg|nod|lov)$/.test(k) && /^[a-z0-9åäö-]+(:[a-z0-9åäö-]+)?$/.test(v)) ut[v] = (ut[v] || 0) + 1;
    else if(v && typeof v === 'object') lovI(v, ut, sett);
  }
}
function uppgiftsdata(){
  const ut = {};
  uppgiftssidor().forEach(sida => {
    const html = las(sida), ctx = {}; ctx.window = ctx; ctx.document = {}; vm.createContext(ctx);
    (html.match(/<script src="[^"]*js\/motor\/(?:blad\/blad-|figur\/|problemlosning\/prob-bank-ak7)[^"?]*\.js(\?[^"]*)?"/g) || []).forEach(t => {
      const fil = los(sida, /src="([^"?]+)/.exec(t)[1]);
      try { vm.runInContext(las(fil), ctx, { filename: fil }); } catch(e){}
    });
    const mom = {}, ordning = [];
    const satt = (k, D) => { if(D && !mom[k]){ mom[k] = D; ordning.push(k); } };
    const karta = /MOMENTEN\s*=\s*\{([^}]*)\}/.exec(html);
    (karta ? karta[1].match(/['"]?[\w-]+['"]?\s*:\s*window\.\w+/g) || [] : []).forEach(par => {
      const m = /['"]?([\w-]+)['"]?\s*:\s*window\.(\w+)/.exec(par); satt(m[1], ctx[m[2]]);
    });
    const lista = /window\.(BLAD_\w+)\s*;[\s\S]*?\.momenten\(\)/.exec(html);
    if(lista && ctx[lista[1]] && typeof ctx[lista[1]].momenten === 'function')
      ctx[lista[1]].momenten().forEach(D => { if(D && D.MOMENT) satt(D.MOMENT.nivaId, D); });
    const data = { moment: {}, forsta: ordning[0] || null, typ: {} };
    ordning.forEach(k => {
      const D = mom[k], lov = {}; lovI(D, lov, new Set());
      if(typeof D.blad === 'function'){
        const M = D.MOMENT || {}, idn = typeof D.idn === 'function' ? D.idn().slice() : [];
        (M.blad || []).forEach(b => (M.varianter || ['']).forEach(v => idn.push(b.nr + v)));
        idn.forEach(b => { try { lovI(D.blad(b), lov, new Set()); } catch(e){} });
      }
      data.moment[k] = lov;
    });
    // Problemlösningen (k3 d5): ?typ=<id> → typens nod
    if(ctx.ProbBankAk7) (ctx.ProbBankAk7.TYPER || []).forEach(t => { if(t.nod) data.typ[t.id] = { [t.nod]: 1 }; });
    ut[sida] = data;
  });
  return ut;
}

/* ── Momentsidorna: körs med attrapper; ger momenten (id som skalet, m.id eller m<nr>) och deras länkar ── */
function attrapp(lankar){
  const e = { children: [], attrs: {}, style: {}, dataset: {}, textContent: '', innerHTML: '', hidden: false, disabled: false,
    classList: { add(){}, remove(){}, toggle(){}, contains(){ return false; } },
    appendChild(c){ return c; }, append(){}, prepend(){}, insertBefore(c){ return c; }, replaceChildren(){}, remove(){},
    setAttribute(k, v){ this.attrs[k] = v; if(k === 'href') lankar.push(v); }, getAttribute(k){ return this.attrs[k]; },
    addEventListener(){}, querySelector(){ return attrapp(lankar); }, querySelectorAll(){ return []; }, closest(){ return null; } };
  Object.defineProperty(e, 'href', { set(v){ lankar.push(v); this._h = v; }, get(){ return this._h; } });
  return e;
}
function momentsidan(sida){
  const html = las(sida), lankar = [], mom = [];
  const ctx = { console: { log(){}, warn(){}, error(){} }, URLSearchParams, URL, encodeURIComponent, decodeURIComponent,
    setTimeout(){}, clearTimeout(){}, requestAnimationFrame(){}, MutationObserver: function(){ this.observe = function(){}; } };
  ctx.window = ctx; ctx.self = ctx;
  ctx.location = { search: '', hash: '', href: 'http://x/' + sida, pathname: '/' + sida, replace(){}, assign(){} };
  ctx.localStorage = ctx.sessionStorage = { getItem(){ return null; }, setItem(){}, removeItem(){} };
  ctx.history = { replaceState(){}, pushState(){} };
  ctx.document = { getElementById(){ return attrapp(lankar); }, createElement(){ return attrapp(lankar); }, createTextNode(){ return {}; },
    querySelector(){ return attrapp(lankar); }, querySelectorAll(){ return []; }, addEventListener(){}, body: attrapp(lankar),
    documentElement: attrapp(lankar), currentScript: null };
  vm.createContext(ctx);
  for(const m of html.matchAll(/<script src="([^"?]+)[^"]*"><\/script>/g)){
    if(!/js\/(data|motor\/blad|motor\/problemlosning|motor\/figur)\//.test(m[1])) continue;
    try { vm.runInContext(las(los(sida, m[1])), ctx, { filename: m[1] }); } catch(e){}
  }
  const M = { el(){ return attrapp(lankar); }, elevensAr(s){ return s; }, horisontLov(){ return ''; }, horisont(){ return ''; },
    horisontGren(){ return ''; }, sektion(){ return { body: attrapp(lankar), satt(){} }; }, sektionKommer(){}, metodtraning(){ return null; },
    montera(o){ (o.moment || []).forEach(m => mom.push(m)); } };
  ctx.Momentsida = new Proxy(M, { get: (t, k) => k in t ? t[k] : function(){ return attrapp(lankar); } });
  ctx.Arbetsyta = new Proxy({ retur(){ return new URLSearchParams(''); } }, { get: (t, k) => k in t ? t[k] : function(){} });
  for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){ try { vm.runInContext(m[1], ctx, { filename: sida }); } catch(e){} }
  return mom.map((m, i) => {
    const fore = lankar.length;
    if(m.valj && !m.kommer) try { m.valj(); } catch(e){}   // attrapperna räcker till länkarna; ett fel efteråt spelar ingen roll
    return { id: m.id || ('m' + (i + 1)), lankar: m.valj && !m.kommer ? lankar.slice(fore) : [] };
  });
}

/* ── Kartläggningen ── */
function bygg(){
  const NOD = taxonomier(), UPPG = uppgiftsdata(), MOMSIDOR = momentsidor();
  // Ramen per taxonomi: kunskapslägets/kartans config (taxonomi: window.K<N>_TAXONOMI, ramPath)
  const RAM = {};
  Sidor.allaHtml().filter(f => /\/(kunskapslage|karta)\/index\.html$/.test(f)).sort().forEach(f => {
    const t = las(f), tx = /taxonomi:\s*window\.(K\d+)_TAXONOMI/.exec(t), r = /ramPath:\s*'([^']+)'/.exec(t);
    if(tx && r && !RAM[tx[1]]) RAM[tx[1]] = los(f, r[1]);
  });
  const lovPaUppgift = (fran, lank) => {
    const f = los(fran, lank), q = fraga(lank), D = UPPG[f];
    if(!D || q.get('stod')) return null;   // stödets länk (?stod=) är inte momentets blad
    if(q.get('typ')) return D.typ[q.get('typ')] || null;
    return D.moment[q.get('moment') || D.forsta] || null;
  };
  const ar = {};
  AR.forEach(a => {
    const pl = platser(a), moment = [], ova = [];
    pl.forEach((sida, si) => {
      if(MOMSIDOR.indexOf(sida) >= 0){
        const tax = (/js\/data\/(k\d+)-taxonomi\.js/.exec(las(sida)) || [])[1];
        momentsidan(sida).forEach(m => {
          const lov = {};
          m.lankar.forEach(l => { const x = lovPaUppgift(sida, l); if(x) Object.keys(x).forEach(k => { lov[k] = (lov[k] || 0) + x[k]; }); });
          if(Object.keys(lov).length) moment.push({ sida, id: m.id, lov, tax: tax ? tax.toUpperCase() : null, ordning: si });
        });
      } else {
        const t = las(sida), lov = new Set();
        for(const m of t.matchAll(/utbudslista:\s*'([^']+)'/g))
          Object.values(NOD).forEach(x => { if(x.n.niva === 'lovnod' && iLista(x.n.visning, m[1])) lov.add(x.n.id); });
        ova.push({ sida, lov, ordning: si });
      }
    });
    // Bokens blad: datafilerna som kapitelsidorna laddar (…-bok.js), fil från kapitelsidans mapp
    filerPa(arssida(a)).forEach(k => {
      for(const m of las(k).matchAll(/<script src="([^"?]*js\/data\/[^"?]*-bok\.js)/g)){
        const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
        try { vm.runInContext(las(los(k, m[1])), ctx); } catch(e){ continue; }
        Object.values(ctx).forEach(b => (b && Array.isArray(b.delkapitel) ? b.delkapitel : []).forEach(d => {
          if(!d.fil) return; const sida = los(k, d.fil), o = ova.find(x => x.sida === sida);
          if(o) (d.blad || []).forEach(bl => (bl.noder || []).forEach(n => o.lov.add(n)));
        }));
      }
    });
    ar[a] = { moment, ova };
  });

  // Momentet i årskursen `a` som tränar lövet (fall a och d)
  function momentI(lov, a){
    const x = NOD[lov], A = ar[a];
    if(!A) return null;
    const kand = A.moment.filter(m => m.lov[lov]);
    if(!kand.length) return null;
    const tot = m => Object.values(m.lov).reduce((s, v) => s + v, 0);
    kand.sort((p, q) => ((q.tax === (x && x.tax)) - (p.tax === (x && x.tax)))
      || (q.lov[lov] / tot(q) - p.lov[lov] / tot(p)) || (q.lov[lov] - p.lov[lov]) || (p.ordning - q.ordning));
    return { typ: 'moment', sida: kand[0].sida, moment: kand[0].id };
  }
  function mal(lov, a){
    const x = NOD[lov], A = ar[a];
    if(!A) return null;
    // a. momentet
    const m0 = momentI(lov, a);
    if(m0) return m0;
    // b. utanför året: lövets drill (finns ingen drill prövas c och d)
    if(x && !iUtbud(x.n, a)){
      const n = x.n, ram = RAM[x.tax];
      if(ram && (n.generator || n.bank) && !(n.visning && n.visning.kommer)){
        if(n.bank && !n.generator) return { typ: 'drill', sida: ram, bank: n.bank };
        const p = n.id.split(':');
        const ko = p.length === 2 ? p[0] : n.parent, formaga = p.length === 2 ? p[1] : ((n.visning && n.visning.formagaKey) || 'rakna');
        return { typ: 'drill', sida: ram, ko, formaga };
      }
    }
    // c. inte migrerat: Öva-sidan
    const o = A.ova.filter(s => s.lov.has(lov)).sort((p, q) => p.ordning - q.ordning)[0];
    if(o) return { typ: 'ova', sida: o.sida };
    // d. ett moment i en annan årskurs (Joachim 2026-12-25): det momentet, med elevens ?ar= (resultatsidan lägger till det)
    for(const b of AR.filter(y => y !== a)){
      const m = momentI(lov, b);
      if(m) return Object.assign(m, { ar: b });
    }
    return null;
  }
  return { mal, NOD, ar };
}

/* ── Provens löv (js/data/repprov/ak<N>-*.js): lov på uppgifter och delar ── */
function provLov(){
  const ut = [];
  fs.readdirSync(path.join(ROOT, 'js/data/repprov')).filter(f => /^ak\d-.*\.js$/.test(f)).sort().forEach(f => {
    const a = parseInt(f.slice(2, 3), 10);
    for(const m of las('js/data/repprov/' + f).matchAll(/\blov:\s*'([^']+)'/g))
      if(!ut.some(x => x.ar === a && x.lov === m[1])) ut.push({ ar: a, lov: m[1], fil: f });
  });
  return ut;
}

/* ── Datafilen: alla lövnoder i taxonomierna och provens löv, per årskurs ── */
function data(B){
  const ut = {};
  AR.forEach(a => {
    ut[a] = {};
    const lov = Object.keys(B.NOD).filter(id => B.NOD[id].n.niva === 'lovnod');
    provLov().filter(p => p.ar === a).forEach(p => { if(lov.indexOf(p.lov) < 0) lov.push(p.lov); });
    lov.sort().forEach(id => { const m = B.mal(id, a); if(m) ut[a][id] = m; });
  });
  return ut;
}
function text(d){
  return '/* lov-mal.js — GENERERAD av verktyg/lov-mal.js --skriv (LÄNKEN EFTER PROVET, Joachim 2026-12-24). Ändra inte för\n' +
    '   hand: målen läses ur momentsidorna, kapitelsidorna och taxonomin, och koppling-grind fäller en fil som inte är\n' +
    '   aktuell. Per årskurs: löv → { typ: moment | drill | ova, sida (från roten), moment | ko, formaga | bank }. */\n' +
    'window.LOV_MAL = {\n' + Object.keys(d).map(a => {
      const k = Object.keys(d[a]);
      return ' "' + a + '": {\n' + k.map(id => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(d[a][id])).join(',\n') + '\n }';
    }).join(',\n') + '\n};\n';
}

function kontroll(){
  const B = bygg(), d = data(B), brott = [], vantar = [], inaktuella = [];
  const iVantar = p => VANTAR.find(v => v.ar === p.ar && v.lov === p.lov);
  provLov().forEach(p => { if(!B.mal(p.lov, p.ar)){ const v = iVantar(p); if(v) vantar.push(Object.assign({}, p, { skal: v.skal })); else brott.push(p); } });
  // En rad i VANTAR vars löv har fått ett mål (eller inte längre står i något prov) är gammal och fäller.
  VANTAR.forEach(v => { if(B.mal(v.lov, v.ar) || !provLov().some(p => p.ar === v.ar && p.lov === v.lov)) inaktuella.push(v); });
  const aktuell = finns(UTFIL) && las(UTFIL) === text(d);
  return { B, d, brott, vantar, inaktuella, aktuell, text: text(d) };
}
module.exports = { bygg, kontroll, provLov, UTFIL, VANTAR };

if(require.main === module){
  const k = kontroll();
  if(process.argv.includes('--skriv')){ fs.writeFileSync(path.join(ROOT, UTFIL), k.text); console.log('skrev ' + UTFIL); process.exit(0); }
  const per = {};
  provLov().forEach(p => {
    const m = k.B.mal(p.lov, p.ar), nyck = 'åk ' + p.ar + ' ' + (m ? m.typ : 'INGET MÅL');
    (per[nyck] = per[nyck] || []).push(p.lov + (m ? ' → ' + m.sida + (m.moment ? '?moment=' + m.moment : m.ko ? '?ko=' + m.ko + '&formaga=' + m.formaga : m.bank ? '?bank=' + m.bank : '') : '  (' + p.fil + ')'));
  });
  Object.keys(per).sort().forEach(n => { console.log(n + ' (' + per[n].length + ')'); per[n].forEach(r => console.log('   ' + r)); });
  console.log(k.aktuell ? '✓ ' + UTFIL + ' är aktuell' : '✗ ' + UTFIL + ' är inte aktuell — kör node verktyg/lov-mal.js --skriv');
  k.vantar.forEach(v => console.log('· åk ' + v.ar + ' ' + v.lov + ': ' + v.skal + ' (text utan länk)'));
  k.inaktuella.forEach(v => console.log('✗ VÄNTAR-raden åk ' + v.ar + ' ' + v.lov + ' är gammal: lövet har ett mål eller står inte i något prov'));
  console.log(k.brott.length ? '✗ ' + k.brott.length + ' lov i provfilerna utan mål' : '✓ alla lov i provfilerna har ett mål (utom de namngivna, som väntar på migrering)');
  process.exit(k.brott.length || k.inaktuella.length || !k.aktuell ? 1 : 0);
}
