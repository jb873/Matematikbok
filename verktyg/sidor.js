/* sidor.js — EN upptäckare av elevens sidor, för alla svep och grindar.
 *
 * Varför filen finns (V9 i de delade plattformsreglerna, doc/KONVENTIONER.md):
 *   "Nya sidor måste in i grindarnas listor — annars växer material utanför mätningen."
 * Grindarnas sidlistor var förut handskrivna arrayer på två ställen och fyra ordagranna
 * kopior av samma readdir-funktion på fyra andra. En kopia driver isär: Mönster-bladet
 * mättes inte av nämnar- och flerruts-grinden förrän någon mindes att lägga till det
 * (108 -> 110 blad). Den sortens regel ska inte bäras av minne.
 *
 * Här finns mängderna EN gång, och de LETAS UPP PÅ DISK. En ny sida kommer in av sig själv.
 *
 *   alla()   — sanningsmängden: varje .html under ak7/ ak8/ ak9/ som laddar en bladmotor.
 *              Det är den mängd V9 mäts mot.
 *   blad()   — det svepen öppnar: delkapitlens index.html + åttans k1-blad + nians öva-blad.
 *   allaHtml() — varje .html i repot utom Arkiv (tonad-svepet mäter CSS, inte blad).
 *   GAMLA    — olänkade gamla sidor: ingen av mängderna tar med dem (KONVENTIONER, 2026-11-26).
 *
 * En bladsida känns igen på TVÅ sätt, och mängden är unionen — se noten vid MOTOR. Det andra
 * sättet (allt i bladmapparna utom namngivna undantag) gör att en NY motor kommer in av sig
 * själv, utan att någon måste minnas att utöka ett mönster. Att undantagen är sanna, och att
 * ingen motorfil står oladdad, prövas av verktyg/sidlist-grind.js (benet MOTORER).
 */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

/* Två vägar att känna igen en bladsida, och sanningsmängden är UNIONEN. Mätt 2026-10-01:
   mönstret alleni ger 38 sidor, mappen alleni 35 — och de 35 är inte en delmängd. Tre sidor
   (ak7/k3/d4-ekvationer, två av nians) bär sin motor inline eller via en modul utanför
   bladmapparna, och syns bara för mönstret. Elva motorfiler (sjuans blad-k1-d*, blad-ak8-alg1,
   blad-ak8-kvrot) står utanför mönstret och syns bara för mappen. Att välja en av vägarna hade
   tappat sidor åt ena eller andra hållet. */
/* OLÄNKADE GAMLA SIDOR (KONVENTIONER: "Olänkade gamla sidor mäts inte av grindarna; de står kvar som arkiv tills de tas
   bort. Joachim 2026-11-26."). Sidorna i nytt format ersätter dem; ingen sida länkar hit. Filerna står kvar orörda — de
   tas bara ur mängderna nedan, och därmed ur varje grinds sidlista. */
const GAMLA = new Set(['ak7/k3/d1-algebraiska-uttryck/index.html', 'ak7/k3/d3-forenkla-uttryck/index.html',
  'ak7/k3/d5-problemlosning/index.html',
  'ak7/k3/d2-monster/index.html']);   // olänkad sedan 2026-11-30: kapitelsidan pekar på d2-monster-nyformat (Joachim)
const MOTOR = /blad-karna|ak8-blad-ui|blad-k2-d|blad-k3-d|blad-ak8-d|ProbBlad|AK9_OVA/;
const MOTORMAPP = ['js/motor/blad', 'js/motor/problemlosning', 'js/motor/ekvationer-balans'];

/* Filer i motormapparna som INTE är bladmotorer. Varje rad är ett påstående med skäl, och
   sidlist-grinden prövar att påståendet håller. Allt annat i mapparna räknas som motor — så en
   ny motor kommer in av sig själv i stället för att behöva skrivas in i ett mönster.

   OBS att listan svarar på EN fråga: "definierar filen ett blad?" Den svarar INTE på frågan
   "visar det att sidan har rutor om filen laddas?" — de är olika. `ak8-blad-ui.js` är inget
   blad, men en sida som laddar det delade rut-UI:t HAR rutor, och därför står den kvar i
   MOTOR-mönstret. Mätt 2026-10-01: tas den ur mönstret tappas nians fördjupningssida, som
   bygger sin bladyta inline med `AK8_UI.keypadHTML` utan en egen motorfil. Den som läser
   detta som en motsägelse läser två frågor som en. */
const EJ_MOTOR = {
  'delkapitel-skal.js': 'flikskalet (flikar, band, underflikar) — definierar inget blad',
  'ak8-blad-ui.js': 'delat rut-UI (keypad, grow, markeraRutor) — definierar inget blad, men dess närvaro visar att sidan har rutor'
};

/* MOTORFILER SOM ERSATTS AV EN MOMENTFIL (sidlist-grind, Joachim 2026-12-24). Kapitel 1:s gamla bladfiler visas inte
   längre: momentfilen bredvid bygger bladen, och de gamla filerna står kvar för verktygen som läser dem (momentfilernas
   egna anteckningar; att ta bort blad-k1-d1.js väntar på order, KO). Ingen sida laddar dem, så de är arkiv, inte död kod
   — som motorfilerna som bara Sidor.GAMLA laddar. Varje rad är ett påstående sidlist-grinden prövar: den gamla filen finns,
   ingen räknad sida laddar den, och momentfilen som ersatt den laddas av en räknad sida. Ett påstående som slutar hålla
   fäller grinden. */
const ARKIV_MOTOR = {
  'blad-k1-d1.js': 'blad-k1-d1-moment.js', 'blad-k1-d2.js': 'blad-k1-d2-moment.js', 'blad-k1-d3.js': 'blad-k1-d3-moment.js',
  'blad-k1d4.js': 'blad-k1-d4-moment.js', 'blad-k1-d5.js': 'blad-k1-d5-moment.js', 'blad-k1-d6.js': 'blad-k1-d6-moment.js',
  'blad-k1-d7.js': 'blad-k1-d7-moment.js'
};

/* prototyp/: sidor som prövas utanför boken (uppslaget, Joachim 2026-11-07). Ingen elevsida länkar dit,
   och grindarna ska inte räkna in dem — de verifieras med egna prov tills de blir en del av boken. */
const HOPPA = new Set(['Arkiv', '.git', 'node_modules', 'fonts', 'mallar', 'prototyp']);

function rel(p){ return path.relative(ROOT, p).replace(/\\/g, '/'); }

function htmlUnder(start){
  const ut = [];
  (function ga(d){
    if(!fs.existsSync(d)) return;
    for(const e of fs.readdirSync(d, { withFileTypes: true })){
      if(HOPPA.has(e.name)) continue;
      const p = path.join(d, e.name);
      if(e.isDirectory()) ga(p);
      else if(/\.html$/.test(e.name)) ut.push(p);
    }
  })(start);
  return ut;
}

/* Motorfilerna: allt i bladmapparna som inte uttryckligen är undantaget. */
function motorfiler(){
  const ut = [];
  MOTORMAPP.forEach(d => {
    const abs = path.join(ROOT, d);
    if(!fs.existsSync(abs)) return;
    fs.readdirSync(abs).filter(f => /\.js$/.test(f) && !EJ_MOTOR[f]).forEach(f => ut.push({ mapp: d, fil: f }));
  });
  return ut;
}

/* Sanningsmängden: sidor med en bladmotor, sedd BÅDA vägarna (se noten vid MOTOR).
   Mäter innehållet i filen, inte var den ligger — en bladsida i en ny mapp hittas ändå. */
function alla(){
  const motorer = motorfiler().map(m => '/' + m.fil);
  const ut = [];
  ['ak7', 'ak8', 'ak9'].forEach(a => htmlUnder(path.join(ROOT, a)).forEach(p => {
    const s = fs.readFileSync(p, 'utf8');
    if(MOTOR.test(s) || motorer.some(f => s.indexOf(f) >= 0)) ut.push(rel(p));
  }));
  return ut.filter(p => !GAMLA.has(p)).sort();
}

/* Det svepen öppnar. Samma form som de fyra kopiorna hade, men utan att räkna upp sidorna:
   delkapitelmapparnas index.html, plus de kapitel som lägger bladen som egna filer. */
function blad(){
  const ut = [];
  ['ak7/k1', 'ak7/k2', 'ak7/k3', 'ak8/k2'].forEach(kap => {
    const d = path.join(ROOT, kap);
    if(!fs.existsSync(d)) return;
    fs.readdirSync(d, { withFileTypes: true }).filter(e => e.isDirectory() && !HOPPA.has(e.name)).forEach(e => {
      const p = path.join(d, e.name, 'index.html');
      if(fs.existsSync(p)) ut.push(rel(p));
    });
  });
  // ak7/k4 och ak8/k3 (sidlist-grind, Joachim 2026-12-24): procentens avsnitts- och momentsidor, som k1:s och k2:s
  // momentsidor ovan. Bara momentsidorna: ak7/k4/d1-procent/index.html leder vidare till Grunder och är ingen sida att
  // mäta. Bladen mäts per adress på uppgiftssidan (uppgiftssidor() nedan, adresserna i verktyg/uppgiftssidor.js).
  momentsidor().filter(p => /^(ak7\/k4|ak8\/k3)\//.test(p)).forEach(p => ut.push(p));
  ['ak8/k1', 'ak9/k1'].forEach(kap => {
    const d = path.join(ROOT, kap);
    if(!fs.existsSync(d)) return;
    fs.readdirSync(d).filter(f => /\.html$/.test(f) && f !== 'index.html').forEach(f => ut.push(kap + '/' + f));
  });
  // REPETITIONSPROVENS SIDOR UTANFÖR KAPITLEN (Terminsprovets bok.html, nattorder 2026-12-10): provsidan har rutor och
  // ska mätas av svepen som de andra provsidorna, fast den inte står i en delkapitelmapp
  alla().filter(p => ut.indexOf(p) < 0 && /js\/repprov\/repprov-bok\.js/.test(fs.readFileSync(path.join(ROOT, p), 'utf8'))).forEach(p => ut.push(p));
  return ut.filter(p => !GAMLA.has(p)).sort();
}

/* MELLANLEDETS MOTPROV (mellanled-grind --sabba-genvag, Joachim 2026-12-23 efter 013deaf punkt 9): bladet där
   motprovet öppnar genvägen och grinden ska fälla — Bråk d3 Förlänga bråk Blad 1 (mellanledsraden, rättad i bladkärnan
   med window.provaMellanledLed). Uppgiftssidorna står inte i blad() (de bygger ett blad per adress), så adressen står här. */
function mellanledProv(){ return ['ak7/k2/d3-forlanga-forkorta/uppgift.html?moment=ff-forlanga&blad=1A']; }

function allaHtml(){ return htmlUnder(ROOT).map(rel).filter(p => !GAMLA.has(p)).sort(); }

/* K1-FORMATETS SIDOR (sidlist-grind, Joachim 2026-12-24: "För in k1-formatets sidor (k4, åk 8 k3, k2 d1–d7) i
   verktyg/sidor.js … så att grindarna mäter dem"). Båda letas upp på disk, på FUNKTIONEN och inte på namnet:
     momentsidor()    — index.html som laddar skalet js/motor/arbetsyta/momentsida.js och monterar det (Momentsida,
                        K4Avsnitt eller M .montera); kartans sidor laddar momentsida.js bara för horisont-märket.
     uppgiftssidor()  — uppgift.html som laddar skalet js/motor/arbetsyta/arbetsyta.js.
   Förut bodde predikaten i niva-las-upp.js och uppgiftssidor.js, var för sig; nu läser de båda härifrån.
   Adresserna (?moment=…&blad=…, ?test=…) bygger verktyg/uppgiftssidor.js ur sidornas datafiler. */
function underAk(test){
  const ut = [];
  ['ak7', 'ak8', 'ak9'].forEach(a => htmlUnder(path.join(ROOT, a)).forEach(p => { const r = rel(p); if(test(r, p)) ut.push(r); }));
  return ut.filter(p => !GAMLA.has(p)).sort();
}
function momentsidor(){
  return underAk((r, p) => /\/index\.html$/.test(r) && (t => /js\/motor\/arbetsyta\/momentsida\.js/.test(t)
    && /(Momentsida|K4Avsnitt|\bM)\.montera\(/.test(t))(fs.readFileSync(p, 'utf8')));
}
function uppgiftssidor(){
  return underAk((r, p) => /\/uppgift\.html$/.test(r) && /js\/motor\/arbetsyta\/arbetsyta\.js/.test(fs.readFileSync(p, 'utf8')));
}

/* RAMARNA (sidlist-grind, Joachim 2026-12-24): metodträningens sidor — kapitlens ramar (<x>-ram.html i roten) och
   drillsidan. De är elevens sidor men inga bladsidor; en motorfil som bara de laddar (k2:s talbanker, som ramens drillar
   läser) är inte död kod. Skripten följs ett steg: en fil som ramen laddar och som själv laddar en motorfil på sökväg
   (k3-forfattad-kalla.js → gen-prob-ak7.js) räknas också; bara motorkod (js/motor/) följs så. Svaret är sökvägarna
   (från roten) som ramarna laddar. */
function ramar(){
  return fs.readdirSync(ROOT).filter(f => /-ram\.html$/.test(f)).concat(['js/motor/arbetsyta/drill.html'])
    .filter(f => fs.existsSync(path.join(ROOT, f))).sort();
}
function ramLaddar(){
  const ut = new Set();
  const las = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch(e){ return ''; } };
  ramar().forEach(sida => {
    const t = las(sida);
    (t.match(/<script src="[^"?]+/g) || []).map(x => rel(path.join(ROOT, path.dirname(sida), x.slice(13)))).forEach(js => {
      ut.add(js);
      // Bara motorkod följs: js/versionsmarken.js räknar upp varje fil i repot och laddar ingenting.
      if(/^js\/motor\//.test(js)) (las(js).match(/['"](js\/motor\/[\w\/.-]+\.js)['"]/g) || []).forEach(q => ut.add(q.slice(1, -1)));
    });
  });
  return [...ut].sort();
}

/* K2-RAMENS DEL 7 (Joachim 2026-12-26, svar på KO-punkten efter 45bd006): de tre drillarna och delkapitlets färdiga
   test i k2-ramen. Ramarna står annars utanför bladsvepen; yt-kontrakt och minus mäter de här adresserna med --ram.
   Varje adress mäts två gånger: uppgiften, och med #facit svarsvisningen (drillens "Rätt svar" efter ett tomt svar,
   testets resultat efter "Klar – se resultat"). */
function ramDel7(){
  const bas = ['ak7-k2-ram.html?ko=brak-div-bh', 'ak7-k2-ram.html?ko=brak-div-hb', 'ak7-k2-ram.html?ko=brak-div-bb',
               'ak7-k2-ram.html?view=test-fardigt&del=k2d7'];
  return bas.concat(bas.map(a => a + '#facit'));
}
/* Ramlägets klick (sätts först i probens text): med #facit trycks drillens Kontrollera eller testets Klar, tomt. */
const RAM_FACIT = "if(location.hash === '#facit'){ var _rk = document.getElementById('check') || document.getElementById('finish-test'); if(_rk) _rk.click(); }";

/* --lista i varje verktyg: skriver verktygets egen sidmängd och slutar. Det är så
   sidlist-grinden läser mängden — ur verktygets egen kod, inte ur dess källtext. */
function lista(args, mangd){
  if(!args.includes('--lista')) return false;
  console.log(mangd.join('\n'));
  return true;
}

module.exports = { alla, blad, allaHtml, momentsidor, uppgiftssidor, ramar, ramLaddar, ramDel7, RAM_FACIT, mellanledProv, lista, motorfiler, MOTOR, MOTORMAPP, EJ_MOTOR, ARKIV_MOTOR, GAMLA, ROOT };

if(require.main === module){
  const a = process.argv.slice(2);
  const m = a.includes('--blad') ? blad() : a.includes('--html') ? allaHtml() : alla();
  console.log(m.join('\n'));
}
