/* elevtext-lista.js — LISTAN SOM JOACHIM GODKÄNNER ELEVTEXTERNA I (Joachim 2026-12-06).
   ────────────────────────────────────────────────────────────────────────────────────────────────
   Joachim kör inga kommandon. Han får en fil, elevtexter-att-godkanna.md i Hämtade filer, med de
   ogodkända mallarna ur elevtext-låset grupperade per sida, nyast först. Under varje rubrik står en
   kryssruta, "- [ ] Godkänd". Han kryssar rubriker och skriver en kommentar under en text som ska ändras.
   När han säger "godkänn elevtexterna" körs --godkann: de kryssade rubrikerna godkänns i låset,
   kommentarerna skrivs ut (de förs in i doc/KO.md som ändringar att göra) och filen skrivs om utan de
   godkända rubrikerna.

   Kör:  node verktyg/elevtext-lista.js --skriv <fil.md> [--git <git.exe>]
             skriv listan (låset ändras inte)
         node verktyg/elevtext-lista.js --skriv <fil.md> --sedan <ÅÅÅÅ-MM-DD> [--git <git.exe>]
             samma, med de godkända texter vars rad ändrats sedan datumet (granskning i efterhand)
         node verktyg/elevtext-lista.js --godkann <fil.md> [--git <git.exe>] [--torr]
             läs Joachims kryss och kommentarer, godkänn de kryssade rubrikernas filer med
             elevtext-grind.js --uppdatera <fil>, skriv ut kommentarerna och skriv om filen.
             --torr: bara läs och berätta, ändra varken låset eller filen.

   EN RUBRIK = EN MÄNGD FILER. En fil hör till exakt en rubrik (sidorna som laddar den avgör vilken),
   så ett kryss godkänner precis de texter som står under rubriken och inga andra. Har en kryssad
   rubriks fil fått nya texter sedan listan skrevs, godkänns den INTE (Joachim har inte sett dem); den
   står kvar i den nya listan med de nya texterna.

   INNEHÅLLSFILERNA (Joachim 2026-12-11): en text som står ordagrant i en innehållsfil i doc/innehall räknas
   som godkänd och står aldrig i listan. Listan visar bara texter som Code har skrivit själv. Prövningen är
   låsets egen (iInnehall i elevtext-grind.js).

   --skriv <fil.md> --sedan <ÅÅÅÅ-MM-DD>: listan tar också med GODKÄNDA texter vars rad ändrats sedan datumet
   (git blame), för granskning i efterhand. Datumet står i filen ("Urval: sedan …") och följer med när filen
   skrivs om. Ett kryss över en redan godkänd text betyder "läst, får stå": den stryks ur listan.
   Vid omskrivning står de okryssade rubrikernas texter kvar (om de finns kvar i källan) tillsammans med
   alla ogodkända texter.

   Extraktionen är elevtext-grind.js egen (läses ur filen, inte kopierad), så listan och låset kan inte
   glida isär. Git behövs bara för datumen (git blame); utan git står datumet som "?". */
'use strict';
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const ROT = process.cwd();
const GRIND = path.join(ROT, 'verktyg/elevtext-grind.js');
const BAS = 'https://jb873.github.io/Matematikbok/';

// ── Låsets egna funktioner: allt i elevtext-grind.js före "// ── Kör ──" ──
const LAS = (function () {
  const src = fs.readFileSync(GRIND, 'utf8'), i = src.indexOf('// ── Kör ──');
  if (i < 0) throw new Error('elevtext-lista: hittar inte "// ── Kör ──" i elevtext-grind.js');
  return new Function('require', 'process', 'console', '__filename', '__dirname',
    src.slice(0, i) + '\nreturn { kallor, extrahera, extraheraMall, attrMall, FALT_RE, ATTR_RE, REGISTER, iInnehall, INNEHALL };')
    (require, process, { log() {}, error: console.error }, GRIND, path.dirname(GRIND));
})();

// Mallarna i en fil med raden där de står (samma extraktion som låset)
function medRad(rel) {
  const text = fs.readFileSync(path.join(ROT, rel), 'utf8'), ut = new Map(); let m;
  const nl = []; for (let i = text.indexOf('\n'); i >= 0; i = text.indexOf('\n', i + 1)) nl.push(i);
  const rad = i => { let lo = 0, hi = nl.length; while (lo < hi) { const h = (lo + hi) >> 1; if (nl[h] < i) lo = h + 1; else hi = h; } return lo + 1; };
  LAS.FALT_RE.lastIndex = 0;
  while ((m = LAS.FALT_RE.exec(text))) {
    const mall = LAS.extraheraMall(text, m.index + m[0].length);
    if (mall && /[a-zA-ZåäöÅÄÖ]/.test(mall)) { const k = m[1] + ' | ' + mall; if (!ut.has(k)) ut.set(k, rad(m.index + m[0].length)); }
  }
  LAS.ATTR_RE.lastIndex = 0;
  while ((m = LAS.ATTR_RE.exec(text))) {
    const mall = LAS.attrMall(m[3] !== undefined ? m[3] : m[4]);
    if (mall && /[a-zA-ZåäöÅÄÖ]/.test(mall) && !/</.test(mall)) { const k = m[1] + ' | ' + mall; if (!ut.has(k)) ut.set(k, rad(m.index)); }
  }
  return ut;
}

// Mallarna som inte står i någon innehållsfil: [{ fil, mall, rad, godkand }]. alla = false: bara de ogodkända.
function mallar(alla) {
  const reg = JSON.parse(fs.readFileSync(LAS.REGISTER, 'utf8')), ut = [];
  for (const f of LAS.kallor()) {
    let m; try { m = LAS.extrahera(f); } catch (e) { continue; }
    if (!m.length) continue;
    const g = new Set(reg[f] || []), val = m.filter(x => (alla || !g.has(x)) && !LAS.iInnehall(x));
    if (!val.length) continue;
    const r = medRad(f);
    for (const x of val) ut.push({ fil: f, mall: x, rad: r.get(x) || 0, godkand: g.has(x) });
  }
  return ut;
}
const nyaMallar = () => mallar(false);

// ── Var en fil syns: sidan själv, sidorna som laddar den, eller (laddas i kod) filerna som nämner den ──
function laddasAv() {
  const VM = require(path.join(ROT, 'verktyg/versionsmarkera.js')), ut = {};
  const rel = p => path.relative(ROT, p).split(path.sep).join('/');
  for (const s of VM.sidor()) for (const l of VM.lankar(s).lankar) { const f = rel(l.fil); (ut[f] = ut[f] || []).push(s); }
  return ut;
}
function gitKor(GIT, args) {
  const r = spawnSync(GIT, args, { cwd: ROT, encoding: 'utf8', maxBuffer: 256 << 20 });
  return r.status === 0 ? r.stdout : '';
}
function grupper(nya, GIT) {
  const laddas = laddasAv(), blame = {}, namner = {};
  const tid = (fil, rad) => {
    if (!blame[fil]) {
      const rader = []; let cur = null;
      for (const l of gitKor(GIT, ['blame', '--line-porcelain', '--', fil]).split('\n')) {
        const h = /^([0-9a-f]{40}) \d+ (\d+)/.exec(l);
        if (h) { cur = { rad: +h[2] }; continue; }
        if (cur && l.startsWith('author-time ')) cur.t = +l.slice(12);
        if (cur && l.startsWith('\t')) rader[cur.rad] = cur;
      }
      blame[fil] = rader;
    }
    return (blame[fil][rad] || {}).t || 0;
  };
  const iKod = fil => namner[fil] || (namner[fil] = gitKor(GIT, ['grep', '-l', '-F', path.basename(fil), '--', '*.js', '*.html'])
    .split('\n').filter(x => x && x !== fil && !/^(verktyg|Arkiv|mallar)\//.test(x) && x !== 'js/versionsmarken.js'));
  const sidorFor = fil => {
    if (fil.endsWith('.html')) return { sidor: [fil], kod: false };
    const s = laddas[fil] || [];
    return s.length ? { sidor: [...new Set(s)].sort(), kod: false } : { sidor: iKod(fil).sort(), kod: true };
  };
  const g = new Map();
  for (const n of nya) {
    const v = sidorFor(n.fil), nyckel = (v.kod ? 'KOD:' + n.fil + '#' : '') + v.sidor.join('|');
    if (!g.has(nyckel)) g.set(nyckel, { sidor: v.sidor, kod: v.kod, poster: [] });
    g.get(nyckel).poster.push(Object.assign({}, n, { t: tid(n.fil, n.rad) }));
  }
  const lista = [...g.values()];
  lista.forEach(x => { x.poster.sort((a, b) => b.t - a.t || a.fil.localeCompare(b.fil) || a.rad - b.rad); x.ny = x.poster[0].t; });
  lista.sort((a, b) => b.ny - a.ny || b.poster.length - a.poster.length);
  return lista;
}

// ── Listan ──
const datum = t => t ? new Date(t * 1000).toISOString().slice(0, 10) : '?';
const lank = s => '[' + s + '](' + BAS + s.replace(/index\.html$/, '') + ')';
const KRYSS = '- [ ] Godkänd';
function punkt(p) {
  const k = p.mall.indexOf(' | '), falt = p.mall.slice(0, k), text = p.mall.slice(k + 3);
  return '- ' + text.replace(/\|/g, '\\|') + ' · `' + falt + '` · ' + p.fil + ':' + p.rad + ' · ' + datum(p.t);
}
function rubrik(g) {
  if (g.kod) return 'Laddas i kod: ' + g.poster[0].fil;
  if (g.sidor.length <= 3) return g.sidor.join(' · ');
  return g.sidor.length + ' sidor: ' + [...new Set(g.poster.map(p => p.fil))].join(', ');
}
function skrivLista(lista, ut, sedan) {
  const tot = lista.reduce((s, g) => s + g.poster.length, 0), md = [];
  const ej = lista.reduce((s, g) => s + g.poster.filter(p => !p.godkand).length, 0);
  md.push('# Elevtexter att godkänna', '');
  md.push('Ur elevtext-låset, ' + new Date().toISOString().slice(0, 10) + '.', '');
  md.push('En text som står ordagrant i en innehållsfil i `' + LAS.INNEHALL + '` räknas som godkänd och står inte här. Här står bara texter som Code har skrivit själv: hjälptexter, besked, knappar, rubriker på sidorna och liknande.', '');
  if (sedan) {
    md.push('Urval: sedan ' + sedan + '. Listan tar med texter som Code har skrivit eller ändrat sedan ' + sedan + ', också de som redan är godkända i låset (utgångsläget 2026-12-11), och alla texter som inte är godkända.', '');
    md.push('**' + tot + ' texter** under ' + lista.length + ' rubriker. ' + (ej ? ej + (ej === 1 ? ' av dem är inte godkänd i låset.' : ' av dem är inte godkända i låset.') : 'Alla är godkända i låset.') + ' Varje text står en gång.', '');
  } else md.push('**' + tot + ' ogodkända texter** under ' + lista.length + ' rubriker. Varje text står en gång.', '');
  md.push('- **Godkänn en rubrik** genom att kryssa i dess ruta: ändra `- [ ] Godkänd` till `- [x] Godkänd`. Krysset godkänner alla texter under rubriken.' + (sedan ? ' För en text som redan är godkänd betyder krysset att du har läst den och att den får stå.' : ''));
  md.push('- **Ska en text ändras:** skriv en kommentar på en egen rad direkt under texten. Kommentaren förs in i KO som en ändring att göra. En rubrik med en kommentar kan ändå kryssas, om resten är bra.');
  md.push('- **Säg "godkänn elevtexterna"** när du är klar. Då godkänns de kryssade rubrikerna, kommentarerna förs in i KO och en ny fil utan de godkända rubrikerna läggs här.');
  md.push('- **Rubriken** är sidans adress. En text i en fil som flera sidor laddar står under alla de sidorna; är de fler än tre står antalet i rubriken och adresserna under den. "Laddas i kod" är en fil som ingen sida länkar till direkt.');
  md.push('- **Ordningen** är nyast först. En punkt är texten som eleven läser (`{}` står för ett tal eller ett ord som fylls i), fältet, filen med rad och datumet då raden senast ändrades.', '');
  md.push('## Innehåll', '');
  lista.forEach((g, i) => md.push((i + 1) + '. ' + rubrik(g) + ' (' + g.poster.length + ', senast ' + datum(g.ny) + ')'));
  md.push('');
  lista.forEach((g, i) => {
    md.push('---', '');
    if (g.kod) {
      md.push('## ' + (i + 1) + '. Laddas i kod: `' + g.poster[0].fil + '`', '');
      md.push('Ingen sida länkar filen. Den nämns i: ' + (g.sidor.length ? g.sidor.map(s => '`' + s + '`').join(', ') : '(ingen fil)') + '.');
    } else if (g.sidor.length <= 3) {
      md.push('## ' + (i + 1) + '. ' + g.sidor.map(lank).join(' · '));
    } else {
      md.push('## ' + (i + 1) + '. ' + g.sidor.length + ' sidor', '');
      md.push('Sidorna: ' + g.sidor.map(lank).join(', ') + '.');
    }
    md.push('', KRYSS, '');
    g.poster.forEach(p => md.push(punkt(p)));
    md.push('');
  });
  fs.writeFileSync(ut, md.join('\n'), 'utf8');
  return { mallar: tot, rubriker: lista.length };
}

// ── Läs Joachims fil: kryss, punkter och kommentarer per rubrik ──
const PUNKT_RE = /^- (.*) · `([A-Za-z]+)` · (\S+\.(?:js|html)):(\d+) · (\d{4}-\d{2}-\d{2}|\?)(.*)$/;
function lasLista(fil) {
  const rader = fs.readFileSync(fil, 'utf8').replace(/^﻿/, '').split(/\r?\n/), avsnitt = [];
  let a = null;
  for (const r of rader) {
    const h = /^## (\d+)\. (.*)$/.exec(r);
    if (h) { a = { nr: +h[1], rubrik: h[2].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'), kryssad: false, filer: new Set(), poster: [], kommentarer: [] }; avsnitt.push(a); continue; }
    if (!a) continue;
    const t = r.trim();
    if (!t || t === '---' || /^Sidorna: /.test(t) || /^Ingen sida länkar filen\./.test(t)) continue;
    const k = /^- \[( |x|X)\] Godkänd\s*(.*)$/.exec(t);
    if (k) { a.kryssad = k[1] !== ' '; if (k[2]) a.kommentarer.push({ till: null, text: k[2] }); continue; }
    const p = PUNKT_RE.exec(r);
    if (p) {
      const post = { mall: p[2] + ' | ' + p[1].replace(/\\\|/g, '|'), fil: p[3], rad: +p[4], text: p[1].replace(/\\\|/g, '|') };
      a.filer.add(post.fil); a.poster.push(post);
      if (p[6].trim()) a.kommentarer.push({ till: post, text: p[6].trim().replace(/^[-–—:·]\s*/, '') });
      continue;
    }
    // Allt annat är Joachims: en kommentar under senaste punkten (eller rubriken), eller en punkt han skrivit om
    const f = /(\S+\.(?:js|html)):(\d+)/.exec(t);
    if (f) a.filer.add(f[1]);
    a.kommentarer.push({ till: a.poster[a.poster.length - 1] || null, text: t.replace(/^[-*>]\s*/, '') });
  }
  return avsnitt;
}

function godkann(fil, GIT, torr) {
  const avsnitt = lasLista(fil), nya = nyaMallar(), perFil = {};
  const sedan = (/^Urval: sedan (\d{4}-\d{2}-\d{2})\./m.exec(fs.readFileSync(fil, 'utf8')) || [])[1] || null;
  nya.forEach(n => (perFil[n.fil] = perFil[n.fil] || new Set()).add(n.mall));
  const allaFiler = [...new Set([...LAS.kallor(), ...Object.keys(JSON.parse(fs.readFileSync(LAS.REGISTER, 'utf8')))])];
  const godkanda = [], vagrade = [], kommentarer = [], lasta = [];
  for (const a of avsnitt) {
    a.kommentarer.forEach(k => kommentarer.push({ nr: a.nr, rubrik: a.rubrik, kryssad: a.kryssad, fil: k.till && k.till.fil, rad: k.till && k.till.rad, text: k.till && k.till.text, kommentar: k.text }));
    if (!a.kryssad) continue;
    const listade = new Set(a.poster.map(p => p.mall));
    for (const f of [...a.filer].sort()) {
      const nu = perFil[f] || new Set();
      const osedda = [...nu].filter(m => !listade.has(m));
      const krock = allaFiler.filter(x => x !== f && x.includes(f));
      if (!nu.size) { lasta.push({ nr: a.nr, fil: f }); continue; }   // redan godkänd: läst, får stå
      if (osedda.length) { vagrade.push({ nr: a.nr, fil: f, skal: osedda.length + ' text(er) har tillkommit sedan listan skrevs', osedda }); continue; }
      if (krock.length) { vagrade.push({ nr: a.nr, fil: f, skal: 'sökvägen ingår i ' + krock.join(', ') }); continue; }
      godkanda.push({ nr: a.nr, fil: f, mallar: nu.size });
    }
  }
  if (!torr) for (const g of godkanda) {
    const r = spawnSync(process.execPath, [GRIND, '--uppdatera', g.fil], { cwd: ROT, encoding: 'utf8', env: process.env });
    if (r.status !== 0) throw new Error('elevtext-grind --uppdatera ' + g.fil + ' misslyckades:\n' + r.stdout + r.stderr);
  }
  let ny = null;
  if (!torr) {
    // Den nya listan: de okryssade rubrikernas texter som finns kvar i källan och inte står i en innehållsfil,
    // och alla ogodkända texter (en text står en gång)
    const reg = JSON.parse(fs.readFileSync(LAS.REGISTER, 'utf8')), poster = new Map(), rader = {};
    for (const a of avsnitt) if (!a.kryssad) for (const p of a.poster) {
      if (!fs.existsSync(path.join(ROT, p.fil))) continue;
      const r = rader[p.fil] || (rader[p.fil] = medRad(p.fil));
      if (!r.has(p.mall) || LAS.iInnehall(p.mall)) continue;
      poster.set(p.fil + '\n' + p.mall, { fil: p.fil, mall: p.mall, rad: r.get(p.mall), godkand: (reg[p.fil] || []).includes(p.mall) });
    }
    for (const n of nyaMallar()) poster.set(n.fil + '\n' + n.mall, n);
    ny = skrivLista(grupper([...poster.values()], GIT), fil, sedan);
  }
  return { rubriker: avsnitt.length, kryssade: avsnitt.filter(a => a.kryssad).map(a => a.nr), godkanda, lasta, vagrade, kommentarer, ny };
}

// ── Kör ──
const arg = n => { const i = process.argv.indexOf(n); return i >= 0 ? process.argv[i + 1] : null; };
const GIT = arg('--git') || process.env.GIT || 'git';
if (arg('--skriv')) {
  const sedan = arg('--sedan');
  if (sedan && !/^\d{4}-\d{2}-\d{2}$/.test(sedan)) { console.error('elevtext-lista: --sedan vill ha ÅÅÅÅ-MM-DD'); process.exit(2); }
  // --sedan: alla texter utanför innehållsfilerna, sedan de ogodkända plus de godkända vars rad ändrats sedan datumet
  const lista = sedan ? grupper(mallar(true), GIT).map(g => {
    const t0 = Date.parse(sedan + 'T00:00:00') / 1000;
    g.poster = g.poster.filter(p => !p.godkand || p.t >= t0); if (g.poster.length) g.ny = g.poster[0].t; return g;
  }).filter(g => g.poster.length).sort((a, b) => b.ny - a.ny || b.poster.length - a.poster.length) : grupper(nyaMallar(), GIT);
  const r = skrivLista(lista, arg('--skriv'), sedan);
  console.log('elevtext-lista: ' + r.mallar + ' texter under ' + r.rubriker + ' rubriker i ' + arg('--skriv'));
} else if (arg('--godkann')) {
  const torr = process.argv.includes('--torr');
  const r = godkann(arg('--godkann'), GIT, torr);
  console.log(JSON.stringify(r, null, 1));
  console.log('elevtext-lista' + (torr ? ' (torr)' : '') + ': ' + r.kryssade.length + ' kryssade av ' + r.rubriker + ' rubriker; ' +
    r.godkanda.length + ' filer godkända (' + r.godkanda.reduce((s, g) => s + g.mallar, 0) + ' texter), ' + r.lasta.length + ' filer redan godkända (lästa), ' + r.vagrade.length + ' vägrade; ' +
    r.kommentarer.length + ' kommentarer' + (r.ny ? '; ny lista: ' + r.ny.mallar + ' texter under ' + r.ny.rubriker + ' rubriker' : ''));
} else {
  console.error('Kör: node verktyg/elevtext-lista.js --skriv <fil.md> [--sedan ÅÅÅÅ-MM-DD] | --godkann <fil.md> [--torr] [--git <git.exe>]');
  process.exit(2);
}
