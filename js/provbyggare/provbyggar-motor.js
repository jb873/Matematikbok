/* provbyggar-motor.js — DELAD PROVBYGGARE.
   Extraherad BYTE-IDENTISKT ur ak7-k1-ram.html (samma sätt karta-motorn bröts ut). Ingen ny logik.
   Mekanism = UI (skill-väljare grupperad per bok-delkapitel + färg-filter + hopfällning), test-tagning,
   sub-typ-gradare (numeric/flerval/product/brak), resultat + logg-hook + spärr-läsning via mastery.
   Content (taxonomi, generators, GEN_NOD, bok-delkapitel, mastery/belief-nycklar, forelasningTips) kommer
   via config i montera(). Globaler skuggas med samma namn → flyttad kod är oförändrad utom window.* → config.
   ── Elev-lokalt: läser/skriver bara via config.mastery (localStorage). Ingen nätväg i den här filen. ── */
(function(){
  // Slutsvarets form-hint i mellanled-subtypen, per svarform (elevtext som fält).
  // 'exakt' (förlängning, Joachim 2026-10-25): svaret är det förlängda bråket, inte ett förkortat — ingen hint.
  const FORMHINT = { enklaste: { hint: 'enklaste form' }, blandad: { hint: 'blandad form' }, brak: { hint: 'bråkform, enklaste form' }, exakt: { hint: '' } };
  // OBS: medvetet INTE 'use strict' — den flyttade koden kördes i ramens sloppy mode (t.ex.
  // generateTest:s safetyCounter läcker till global mellan snabb-/problem-looparna). Byte-identiskt.

  // ── Hjälpare (självförsörjande kopior; ramarnas egna generator-hjälpare rörs ej) ──
function isPrime(n){
  if(n<2)return false;
  if(n===2)return true;
  if(n%2===0)return false;
  for(let i=3;i*i<=n;i+=2)if(n%i===0)return false;
  return true;
}
function primeFactorize(n){
  const f=[];let x=n;
  for(let p=2;p*p<=x;p++){while(x%p===0){f.push(p);x/=p}}
  if(x>1)f.push(x);
  return f;
}
function randPick(arr){return arr[Math.floor(Math.random()*arr.length)]}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t;}return a||1;} // för enklaste form (gcd=1)
// Faktorledet (mellanled-typens förläng/förkort-led): celler = [täljarens led, nämnarens led], F = {slag, t, n, k}.
// Förläng: "2·3" eller "3·2" (* × x ⋅ godtas som gånger). Förkorta: "4/2" (: ÷ godtas). Samma regel som d3-bladet.
function faktorLedOk(F, celler){
  if(!celler) return false;
  function led(v, bas){
    const s = AK8_UI.avTusental(String(v || '')).replace(/\s+/g, '').replace(/[*×x⋅]/g, '·');
    const m = F.slag === 'forlang' ? s.match(/^(\d+)·(\d+)$/) : s.match(/^(\d+)[\/:÷](\d+)$/);
    if(!m) return null;
    const a = +m[1], b = +m[2];
    if(F.slag === 'forkort') return a === bas ? b : null;
    return a === bas ? b : (b === bas ? a : null);
  }
  const kt = led(celler[0], F.t), kn = led(celler[1], F.n);
  return kt !== null && kt === kn && kt === F.k;
}
function komma(x){return String(x).replace('.',',')}                    // 0.04 → "0,04" (svensk decimal)
// Seedbar PRNG (mulberry32) — BARA för seedad verifiering (byggFardigt seed). Ersätter Math.random
// under EN testgenerering och återställs direkt efteråt → deterministisk dump utan att röra elevens
// upplevelse (utan seed = native Math.random, byte-identiskt).
function mulberry32(seed){var a=seed>>>0;return function(){a|=0;a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};}

  // ── Fabriker (bygg generators: ProvbyggarMotor.gen.numeric/flerval/product/brak) ──
function testNumericGen(genId, titel, omrade, makeItem){
  // opts.variant (valfritt): feature-set vidarebefordras till makeItem. Utan → makeItem(undefined),
  // och alla befintliga makeItem:s (function(){…}) ignorerar argumentet → byte-identiskt för åk7/åk8.
  return function(seen, opts){
    const subs = []; let tries = 0;
    while(subs.length < 4 && tries < 120){
      tries++;
      const it = makeItem(opts && opts.variant);
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      subs.push({ label:String.fromCharCode(97+subs.length)+')', type:'numeric', prompt:it.prompt, answer:it.ans, explanation:it.expl||'' });
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}
// Algebraiskt uttryck (poly): makeItem → {key, prompt, answer, vars?, expl}. answer = facit-uttrycket
// i förenklad form. Rättas på värde + form: rätt värde men oförenklat ger AlgBraks besked
// ("Rätt värde – men två termer hör ihop. Slå ihop dem.") i stället för bara fel.
function testPolyGen(genId, titel, omrade, makeItem){
  return function(seen, opts){
    const subs = []; let tries = 0;
    while(subs.length < 4 && tries < 120){
      tries++;
      const it = makeItem(opts && opts.variant);
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      subs.push({ label:String.fromCharCode(97+subs.length)+')', type:'poly', prompt:it.prompt, answer:it.answer, vars:it.vars||'xyabcn', explanation:it.expl||'' });
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}
function testFlervalGen(genId, titel, omrade, makeItem){
  return function(seen){
    const subs = []; let tries = 0;
    while(subs.length < 3 && tries < 120){
      tries++;
      const it = makeItem();
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      subs.push({ label:String.fromCharCode(97+subs.length)+')', type:'binary', q:it.q||'', prompt:it.prompt, options:it.options, answer:it.answer, explanation:it.expl||'' });
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}
function testProductGen(genId, titel, omrade, makeItem){
  return function(seen){
    const subs = []; let tries = 0;
    while(subs.length < 3 && tries < 120){
      tries++;
      const it = makeItem();
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      subs.push({ label:String.fromCharCode(97+subs.length)+')', type:'product', q:it.target+' = ___ · ___', target:it.target, operator:'·', antal:it.antal, answer:null });
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}
// Bråk-svar: makeItem → {key, prompt, talj, namn} där (talj/namn) är MÅL-bråket i enklaste form.
// gradeSub rättar på värde + enklaste form (gcd=1), samma regel som övriga förkortnings-färdigheter.
function testBrakGen(genId, titel, omrade, makeItem){
  return function(seen){
    const subs = []; let tries = 0;
    while(subs.length < 4 && tries < 120){
      tries++;
      const it = makeItem();
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      const sub = { label:String.fromCharCode(97+subs.length)+')', type:'brak', prompt:it.prompt, talj:it.talj, namn:it.namn, explanation:it.expl||'' };
      // Valfria fält (andelsuppgiften, Joachim 2026-10-25): en figur ritad ur samma tal som facit, och
      // formbeskedet "förkorta svaret" när värdet är rätt men inte i enklaste form. Utan dem: som förr.
      if(it.figur) sub.figur = it.figur;
      if(it.forkortaBesked) sub.forkortaBesked = true;
      subs.push(sub);
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}
// Flerstegs (mellanled): makeItem → {key, prompt, led:[{fraga, varde, facit?}], slutTalj, slutNamn, expl}.
// led = mellansteg (värde-rättade); slutTalj/slutNamn = slutsvar i enklaste form. Speglar drillens tresektion.
// FAKTORLED (förlänga och förkorta, Joachim 2026-10-25): ett led med faktor:{slag:'forlang'|'forkort', t, n, k}
// är inte värde-rättat — vid förlängning har varje led samma värde som bråket. Eleven skriver ledet,
// 2 · 3 över 9 · 3 eller 4/2 över 14/2, och det rättas som på d3-bladet: samma faktor uppe och nere, den
// faktor uppgiften gäller, och ett led som redan är svaret (ett ensamt tal) fälls.
function testMellanledGen(genId, titel, omrade, makeItem){
  // opts.variant (valfritt): config-vald variant vidarebefordras till makeItem, som får producera bara den.
  return function(seen, opts){
    const subs = []; let tries = 0;
    while(subs.length < 4 && tries < 120){
      tries++;
      const it = makeItem(opts);
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      // svarform = KRAVET på slutsvaret, som DATA (order 2026-09-16): 'enklaste' (default — blandad ELLER oäkta i lägsta
      // termer, samma regel som bladen) | 'blandad' | 'brak'. Sätts av generatorn (it.svarform) den dag ett test ska kräva
      // en form; förr var kravet hårdkodat i rättaren (oäkta → blandad) med en hint som råkade beskriva det.
      subs.push({ label:String.fromCharCode(97+subs.length)+')', type:'mellanled', prompt:it.prompt, led:it.led, slutTalj:it.slutTalj, slutNamn:it.slutNamn, svarform: it.svarform || 'enklaste', explanation:it.expl||'' });
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}
// Numerisk flerstegs (mellanled-num): makeItem → {key, prompt, led:[{fraga, varde, facit?}], slutVarde, slutHint?, expl}.
// EN talruta per led (värde-rättat) + slutled på värde. Additiv variant av testMellanledGen för numeriska
// färdigheter (potenser/tiopotenser/prioritering/stora tal). Bråk-mellanledet oförändrat.
function testMellanledNumGen(genId, titel, omrade, makeItem){
  return function(seen, opts){
    const subs = []; let tries = 0;
    while(subs.length < 4 && tries < 120){
      tries++;
      const it = makeItem(opts);
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      subs.push({ label:String.fromCharCode(97+subs.length)+')', type:'mellanled-num', prompt:it.prompt, led:it.led, slutVarde:it.slutVarde, slutHint:it.slutHint||'', explanation:it.expl||'' });
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}
// Grundpotens (gp): makeItem → {key, prompt, led:[{fraga, varde, facit?}]?, slutKoeff, slutExp, expl}.
// Valfria numeriska led + slutsvar i grundpotensform ▢·10^▢ (form-medveten: koeff i [1,10)). Speglar drillens gp-svar.
function testGpGen(genId, titel, omrade, makeItem){
  return function(seen, opts){
    const subs = []; let tries = 0;
    while(subs.length < 4 && tries < 120){
      tries++;
      const it = makeItem(opts);
      if(!it || seen.has(genId+'-'+it.key)) continue;
      seen.add(genId+'-'+it.key);
      subs.push({ label:String.fromCharCode(97+subs.length)+')', type:'gp', prompt:it.prompt, led:it.led||[], slutKoeff:it.slutKoeff, slutExp:it.slutExp, explanation:it.expl||'' });
    }
    return subs.length ? { generator:genId, title:titel, omrade:omrade, subs:subs } : null;
  };
}

  // ── Färg-metadata + förmåge-etiketter (defaults; kan överskrivas via config) ──
const FARG_INFO = [
  {namn:'Röd',    bg:'#D14A40'},
  {namn:'Orange', bg:'#E08529'},
  {namn:'Gul',    bg:'#E4BC34'},
  {namn:'Grön',   bg:'#6BA544'}
];
const FORMAGA_NAMN = {begrepp:'Begrepp', rakna:'Räkna', metod:'Metod', kommunikation:'Kommunikation', resonera:'Resonera', problem:'Problem', addsub:'Plus och minus', multdiv:'Gånger och delat'};

  // BRAK(täljare)(nämnare) → stående bråk (.ovn-brak). Gate på 'BRAK(' → prompts UTAN bråk lämnas
  // byte-identiska (åk7/åk8 orörda). Speglar öva-sidans uttryckHTML; bråkstreck = gruppering, aldrig /.
function brakUt(s){
  s = '' + s;
  if(s.indexOf('BRAK(') < 0) return s;
  // NÄSTLAT (order 2026-09-21, division som staplat bråk): BRAK(BRAK(3)(5))(BRAK(6)(7)) — innersta paret först (det saknar
  // parenteser), sedan det yttre vars innehåll nu är markup utan parenteser. Utan nästling: ett varv, byte-identiskt.
  for(var varv = 0; varv < 6 && s.indexOf('BRAK(') >= 0; varv++){
    s = s.replace(/BRAK\(([^()]*)\)\(([^()]*)\)/g, function(m, num, den){
      return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + num + '</span>'
        + '<span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + den + '</span></span>';
    });
  }
  return s;
}
// Potens-formatterare: bas^exp → bas<sup>exp</sup>. Provbyggaren saknade denna (bara brakUt fanns), så
// varje test-sträng med literalt ^ renderades rått (6^2, 0,1^3, ·10^18). ^ förekommer här BARA som
// exponent (inga regex/ankare når eleven), så en riktad ersättning är säker. Bas/exp = parentesgrupp,
// tal (ev. decimalkomma), variabelbokstav eller ▢.
function potUt(s){
  s = '' + s;
  if(s.indexOf('^') < 0) return s;
  return s.replace(/(\([^()]*\)|\d+(?:,\d+)?|[A-Za-zÀ-ÿ]|▢)\s*\^\s*(\([^()]*\)|▢|[−–-]?\d+|[A-Za-zÀ-ÿ]+)/g,
    function(m, bas, exp){ return bas + '<sup>' + exp + '</sup>'; });
}
// Matte-textformatterare: bråk OCH potens i ett svep. Används vid ALLA elevsynliga prompt/led/hint/facit.
function mattextUt(s){ return potUt(brakUt(s)); }
// Facit-textens egna bråk (brak-svar, mellanledets slutsvar): staplade när ramen begär det (åttan, rikTestUX —
// order 2026-09-21); åk7-ramarna får samma 't/n'-text som förr. Sätts i montera().
var BRAK_FACIT = false;
function fx(t, n){ return BRAK_FACIT ? 'BRAK(' + t + ')(' + n + ')' : t + '/' + n; }

  // ── Sub-typ-hanterare (config-oberoende: render/läs/återställ/gradera/facit) ──
function renderSubInput(qNum, subIdx, s){
  const idBase = `q${qNum}-s${subIdx}`;
  const label = s.label ? `<div class="test-sub-label">${s.label}</div>` : '';
  let inputHtml = '';

  if(s.type === 'binary'){
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt || s.q)}</span></div>
      <div class="test-sub-binary-row" data-sub-id="${idBase}">
        ${s.options.map(opt => `
          <button class="test-sub-binary-btn" data-val="${opt}">${mattextUt(opt)}</button>
        `).join('')}
      </div>
    `;
  } else if(s.type === 'sum' || s.type === 'product'){
    const op = s.operator;
    const inputs = Array.from({length:s.antal}).map((_,i) => `
      ${i>0 ? `<span class="test-sub-operator">${op}</span>` : ''}
      <input type="text" class="test-sub-input" inputmode="numeric" maxlength="3" data-sub-input="${idBase}-${i}">
    `).join('');
    inputHtml = `
      <div class="test-sub-q">Dela upp talet:</div>
      <div class="test-sub-input-row">
        <span class="test-sub-target">${s.target}</span>
        <span class="test-sub-eq">=</span>
        ${inputs}
      </div>
    `;
  } else if(s.type === 'primfakt'){
    inputHtml = `
      <div class="test-sub-q">Skriv talet <span class="num-inline">${s.target}</span> som produkt av enbart primtal:</div>
      <div class="test-sub-input-row">
        <span class="test-sub-target">${s.target}</span>
        <span class="test-sub-eq">=</span>
        <input type="text" class="test-sub-input" style="width:200px;text-align:left;padding:0 10px;" data-sub-input="${idBase}-str" aria-label="produkt av primtal">
      </div>
    `;
  } else if(s.type === 'gata'){
    inputHtml = `
      <div class="test-sub-q">${s.q}</div>
      <ul class="test-sub-clues">
        ${s.clues.map(c => `<li>${c}</li>`).join('')}
      </ul>
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Talet är</span>
        <input type="text" class="test-sub-input" inputmode="numeric" maxlength="4" data-sub-input="${idBase}-val">
      </div>
    `;
  } else if(s.type === 'numeric'){
    // LIKHETSTECKEN: en "räkna ut ett uttryck"-uppgift ska visa uttrycket följt av = [ruta], så
    // notationen motsvarar hur eleven skriver (0,8 + 0,3 = ▢), inte ett uttryck med en lös ruta under.
    // Beräknings-prompter känns igen på ledordet (Räkna ut / Beräkna / Skriv som vanligt tal); ett
    // explicit s.likhet (true/false) vinner över heuristiken. Lästal/frågor behåller "Svar:"-raden.
    const isCompute = (s.likhet === true || s.likhet === false)
      ? s.likhet
      : /^\s*(Räkna ut|Beräkna|Skriv som vanligt tal)\b/.test(s.prompt || '');
    inputHtml = isCompute ? `
      <div class="test-sub-input-row">
        <span class="num-inline">${mattextUt(s.prompt)}</span>
        <span class="test-sub-eq">=</span>
        <input type="text" class="test-sub-input" inputmode="decimal" style="width:120px;" data-sub-input="${idBase}-num">
        ${s.enhet ? `<span class="test-sub-eq">${s.enhet}</span>` : ''}
      </div>
    ` : `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Svar:</span>
        <input type="text" class="test-sub-input" inputmode="decimal" style="width:120px;" data-sub-input="${idBase}-num">
        ${s.enhet ? `<span class="test-sub-eq">${s.enhet}</span>` : ''}
      </div>
    `;
  } else if(s.type === 'brak'){
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      ${s.figur ? `<div class="test-sub-figur">${s.figur}</div>` : ''}
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Svar:</span>
        <span class="test-sub-brak">
          <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="4" data-sub-input="${idBase}-t" aria-label="täljare">
          <span class="tsb-streck"></span>
          <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="4" data-sub-input="${idBase}-n" aria-label="nämnare">
        </span>
      </div>
    `;
  } else if(s.type === 'mellanled'){
    // Flerstegs-bråk: ett led-fält per mellansteg (värde-rättat) + slutsvar (enklaste form).
    // Speglar drillens tresektions-rättning (mellanRatt/svarRatt) — drill-motorn orörd.
    const ledRows = (s.led || []).map((L, i) => L.faktor ? `
      <div class="tsm-led">
        <span class="tsm-fraga"><span class="num-inline">${mattextUt(L.fraga)}</span></span>
        <span class="test-sub-eq">=</span>
        <span class="test-sub-brak">
          <input type="text" class="test-sub-input tsb-cell tsb-led" inputmode="text" maxlength="9" data-sub-input="${idBase}-L${i}-t" aria-label="mellanled täljare">
          <span class="tsb-streck"></span>
          <input type="text" class="test-sub-input tsb-cell tsb-led" inputmode="text" maxlength="9" data-sub-input="${idBase}-L${i}-n" aria-label="mellanled nämnare">
        </span>
      </div>` : `
      <div class="tsm-led">
        <span class="tsm-fraga"><span class="num-inline">${mattextUt(L.fraga)}</span></span>
        <span class="test-sub-eq">=</span>
        <span class="test-sub-brak">
          <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="5" data-sub-input="${idBase}-L${i}-t" aria-label="mellanled täljare">
          <span class="tsb-streck"></span>
          <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="5" data-sub-input="${idBase}-L${i}-n" aria-label="mellanled nämnare">
        </span>
      </div>`).join('');
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-mellan">
        ${ledRows}
        <div class="tsm-led tsm-slut">
          <span class="tsm-fraga">Svar</span>
          <span class="test-sub-eq">=</span>
          ${s.svarform === 'exakt' ? '' : `<input type="text" class="test-sub-input tsb-hel" style="width:34px;text-align:center;margin-right:5px" inputmode="numeric" maxlength="3" data-sub-input="${idBase}-shel" aria-label="slutsvar heltalsdel">`}
          <span class="test-sub-brak">
            <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="4" data-sub-input="${idBase}-st" aria-label="slutsvar täljare">
            <span class="tsb-streck"></span>
            <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="4" data-sub-input="${idBase}-sn" aria-label="slutsvar nämnare">
          </span>
          <span class="tsm-hint">${(FORMHINT[s.svarform] || FORMHINT.enklaste).hint}</span>
        </div>
      </div>
    `;
  } else if(s.type === 'mellanled-num'){
    // Numerisk flerstegs: EN talruta per led (värde-rättat) + slutled. Additiv variant av 'mellanled'
    // för potenser/tiopotenser/prioritering/stora tal — bråk-mellanledet (täljare/nämnare) oförändrat.
    const ledRows = (s.led || []).map((L, i) => `
      <div class="tsm-led">
        <span class="tsm-fraga"><span class="num-inline">${mattextUt(L.fraga)}</span></span>
        <span class="test-sub-eq">=</span>
        <input type="text" class="test-sub-input tsn-cell" inputmode="decimal" maxlength="10" data-sub-input="${idBase}-L${i}-num" aria-label="mellanled värde">
      </div>`).join('');
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-mellan">
        ${ledRows}
        <div class="tsm-led tsm-slut">
          <span class="tsm-fraga">Svar</span>
          <span class="test-sub-eq">=</span>
          <input type="text" class="test-sub-input tsn-cell" inputmode="decimal" maxlength="10" data-sub-input="${idBase}-snum" aria-label="slutsvar värde">
          ${s.slutHint ? `<span class="tsm-hint">${mattextUt(s.slutHint)}</span>` : ''}
        </div>
      </div>
    `;
  } else if(s.type === 'gp'){
    // Grundpotens: valfria numeriska led (värde-rättade) + slutsvar i grundpotensform ▢·10^▢.
    // Form-medveten rättning (koeff i [1,10) + rätt värde) speglar drillens gp-check. Bråk-mellanledet orört.
    const ledRows = (s.led || []).map((L, i) => `
      <div class="tsm-led">
        <span class="tsm-fraga"><span class="num-inline">${mattextUt(L.fraga)}</span></span>
        <span class="test-sub-eq">=</span>
        <input type="text" class="test-sub-input tsn-cell" inputmode="decimal" maxlength="12" data-sub-input="${idBase}-L${i}-num" aria-label="mellanled värde">
      </div>`).join('');
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-mellan">
        ${ledRows}
        <div class="tsm-led tsm-slut">
          <span class="tsm-fraga">Svar</span>
          <span class="test-sub-eq">=</span>
          <span class="tsg-svar">
            <input type="text" class="test-sub-input tsn-cell" inputmode="decimal" maxlength="6" data-sub-input="${idBase}-gk" aria-label="koefficient">
            <span class="tsg-bas">· 10</span><sup class="tsg-exp"><input type="text" class="test-sub-input tsn-cell" inputmode="numeric" maxlength="3" data-sub-input="${idBase}-ge" aria-label="exponent" style="width:2.6em;"></sup>
          </span>
          <span class="tsm-hint">a·10ⁿ, 1 ≤ a &lt; 10</span>
        </div>
      </div>
    `;
  } else if(s.type === 'potensmult'){
    inputHtml = `
      <div class="test-sub-q">Skriv <span class="num-inline">${s.bas}<sup>${s.exp}</sup></span> som en upprepad multiplikation:</div>
      <div class="test-sub-input-row">
        <input type="text" class="test-sub-input" style="width:220px;text-align:left;padding:0 10px;" data-sub-input="${idBase}-pm" aria-label="upprepad multiplikation">
      </div>
    `;
  } else if(s.type === 'blandad'){
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Svar:</span>
        <input type="text" class="test-sub-input tsn-cell" inputmode="numeric" maxlength="3" style="width:44px;" data-sub-input="${idBase}-h" aria-label="heltal">
        <span class="test-sub-brak">
          <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="3" data-sub-input="${idBase}-bt" aria-label="täljare">
          <span class="tsb-streck"></span>
          <input type="text" class="test-sub-input tsb-cell" inputmode="numeric" maxlength="3" data-sub-input="${idBase}-bn" aria-label="nämnare">
        </span>
      </div>
    `;
  } else if(s.type === 'intervall'){
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Ditt tal:</span>
        <input type="text" class="test-sub-input" inputmode="decimal" style="width:120px;" data-sub-input="${idBase}-iv">
      </div>
    `;
  } else if(s.type === 'talfoljd'){
    // Fortsätt talföljden: eleven skriver de TVÅ nästkommande talen (två rutor).
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Svar:</span>
        <input type="text" class="test-sub-input" inputmode="decimal" style="width:90px;" data-sub-input="${idBase}-0">
        <span class="test-sub-eq">och</span>
        <input type="text" class="test-sub-input" inputmode="decimal" style="width:90px;" data-sub-input="${idBase}-1">
      </div>
    `;
  } else if(s.type === 'utvform'){
    // Skriv talet i utvecklad form (eleven skriver själv, ej flerval). Rättas på FORM (som öva-bladet).
    inputHtml = `
      <div class="test-sub-q">Skriv <span class="num-inline">${s.tal}</span> i utvecklad form:</div>
      <div class="test-sub-input-row">
        <span class="test-sub-target">${s.tal}</span>
        <span class="test-sub-eq">=</span>
        <input type="text" class="test-sub-input" style="width:230px;text-align:left;padding:0 10px;" data-sub-input="${idBase}-str" aria-label="utvecklad form">
      </div>
    `;
  } else if(s.type === 'markera'){
    // Markera FLERA tal som uppfyller villkoret (klicka-toggle). Speglar öva-bladets markera-flera.
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-markera-row" data-sub-id="${idBase}">
        ${s.options.map(opt => `<button class="test-sub-markera-btn" data-val="${opt}">${opt}</button>`).join('')}
      </div>
    `;
  } else if(s.type === 'poly'){
    // Algebraiskt uttryck i en ruta. data-vars säger vilka bokstäver keypaden ska tända.
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Svar:</span>
        <input type="text" class="test-sub-input" inputmode="text" data-vars="${s.vars || 'xyabcn'}" style="width:200px;text-align:left;padding:0 10px;" data-sub-input="${idBase}-poly" aria-label="uttryck">
      </div>
    `;
  } else if(s.type === 'ordsvar'){
    // Skriv svaret med ORD (t.ex. platsvärde: tiotal). Rättas mot ordet (tål plural/böjning).
    inputHtml = `
      <div class="test-sub-q"><span class="num-inline">${mattextUt(s.prompt)}</span></div>
      <div class="test-sub-input-row">
        <span class="test-sub-eq">Svar:</span>
        <input type="text" class="test-sub-input" data-nokeypad inputmode="text" style="width:170px;text-align:left;padding:0 10px;" data-sub-input="${idBase}-ord" aria-label="svar med ord">
      </div>
    `;
  }

  return `
    <div class="test-sub-item">
      ${label}
      ${inputHtml}
    </div>
  `;
}

function readSubAnswer(qNum, subIdx, s){
  const idBase = `q${qNum}-s${subIdx}`;
  if(s.type === 'binary'){
    const sel = document.querySelector(`[data-sub-id="${idBase}"] .is-selected`);
    return sel ? sel.dataset.val : null;
  } else if(s.type === 'sum' || s.type === 'product'){
    const vals = [];
    for(let i=0;i<s.antal;i++){
      const inp = document.querySelector(`[data-sub-input="${idBase}-${i}"]`);
      if(inp && inp.value.trim()) vals.push(inp.value.trim());
    }
    return vals.length === 0 ? null : vals;
  } else if(s.type === 'primfakt'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-str"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  } else if(s.type === 'gata'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-val"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  } else if(s.type === 'numeric'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-num"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  } else if(s.type === 'brak'){
    const t = document.querySelector(`[data-sub-input="${idBase}-t"]`);
    const n = document.querySelector(`[data-sub-input="${idBase}-n"]`);
    const tv = t && t.value.trim(), nv = n && n.value.trim();
    return (tv || nv) ? [tv || '', nv || ''] : null;
  } else if(s.type === 'mellanled'){
    const led = (s.led || []).map((L, i) => {
      const t = document.querySelector(`[data-sub-input="${idBase}-L${i}-t"]`);
      const n = document.querySelector(`[data-sub-input="${idBase}-L${i}-n"]`);
      return [(t && t.value.trim()) || '', (n && n.value.trim()) || ''];
    });
    const st = document.querySelector(`[data-sub-input="${idBase}-st"]`);
    const sn = document.querySelector(`[data-sub-input="${idBase}-sn"]`);
    const shel = document.querySelector(`[data-sub-input="${idBase}-shel"]`);
    const slut = [(st && st.value.trim()) || '', (sn && sn.value.trim()) || ''];
    const slutHel = (shel && shel.value.trim()) || '';
    const any = led.some(l => l[0] || l[1]) || slut[0] || slut[1] || slutHel;
    return any ? { led, slut, slutHel } : null;
  } else if(s.type === 'mellanled-num'){
    const led = (s.led || []).map((L, i) => {
      const el = document.querySelector(`[data-sub-input="${idBase}-L${i}-num"]`);
      return (el && el.value.trim()) || '';
    });
    const sEl = document.querySelector(`[data-sub-input="${idBase}-snum"]`);
    const slut = (sEl && sEl.value.trim()) || '';
    const any = led.some(v => v) || slut;
    return any ? { led, slut } : null;
  } else if(s.type === 'gp'){
    const led = (s.led || []).map((L, i) => {
      const el = document.querySelector(`[data-sub-input="${idBase}-L${i}-num"]`);
      return (el && el.value.trim()) || '';
    });
    const gk = document.querySelector(`[data-sub-input="${idBase}-gk"]`);
    const ge = document.querySelector(`[data-sub-input="${idBase}-ge"]`);
    const koeff = (gk && gk.value.trim()) || '', exp = (ge && ge.value.trim()) || '';
    const any = led.some(v => v) || koeff || exp;
    return any ? { led, koeff, exp } : null;
  } else if(s.type === 'potensmult'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-pm"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  } else if(s.type === 'blandad'){
    const h = document.querySelector(`[data-sub-input="${idBase}-h"]`);
    const t = document.querySelector(`[data-sub-input="${idBase}-bt"]`);
    const n = document.querySelector(`[data-sub-input="${idBase}-bn"]`);
    const hv = h && h.value.trim(), tv = t && t.value.trim(), nv = n && n.value.trim();
    return (hv || tv || nv) ? { hel: hv || '', t: tv || '', n: nv || '' } : null;
  } else if(s.type === 'intervall'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-iv"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  } else if(s.type === 'talfoljd'){
    const a = document.querySelector(`[data-sub-input="${idBase}-0"]`);
    const b = document.querySelector(`[data-sub-input="${idBase}-1"]`);
    const av = a && a.value.trim(), bv = b && b.value.trim();
    return (av || bv) ? [av || '', bv || ''] : null;
  } else if(s.type === 'utvform'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-str"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  } else if(s.type === 'markera'){
    const sel = document.querySelectorAll(`[data-sub-id="${idBase}"] .is-selected`);
    const vals = Array.prototype.map.call(sel, b => b.dataset.val);
    return vals.length ? vals : null;
  } else if(s.type === 'poly'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-poly"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  } else if(s.type === 'ordsvar'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-ord"]`);
    return inp && inp.value.trim() ? inp.value.trim() : null;
  }
  return null;
}

function restoreSubAnswer(qNum, subIdx, s, val){
  if(val === null || val === undefined) return;
  const idBase = `q${qNum}-s${subIdx}`;
  if(s.type === 'binary'){
    const btn = document.querySelector(`[data-sub-id="${idBase}"] [data-val="${val}"]`);
    if(btn){
      btn.classList.add('is-selected');
      // Wire others to deselect
    }
  } else if(s.type === 'sum' || s.type === 'product'){
    if(Array.isArray(val)){
      val.forEach((v,i) => {
        const inp = document.querySelector(`[data-sub-input="${idBase}-${i}"]`);
        if(inp) inp.value = v;
      });
    }
  } else if(s.type === 'primfakt'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-str"]`);
    if(inp) inp.value = val;
  } else if(s.type === 'gata'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-val"]`);
    if(inp) inp.value = val;
  } else if(s.type === 'numeric'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-num"]`);
    if(inp) inp.value = val;
  } else if(s.type === 'brak'){
    if(Array.isArray(val)){
      const t = document.querySelector(`[data-sub-input="${idBase}-t"]`); if(t) t.value = val[0] || '';
      const n = document.querySelector(`[data-sub-input="${idBase}-n"]`); if(n) n.value = val[1] || '';
    }
  } else if(s.type === 'mellanled'){
    if(val && val.led){
      val.led.forEach((l, i) => {
        const t = document.querySelector(`[data-sub-input="${idBase}-L${i}-t"]`); if(t) t.value = l[0] || '';
        const n = document.querySelector(`[data-sub-input="${idBase}-L${i}-n"]`); if(n) n.value = l[1] || '';
      });
      const st = document.querySelector(`[data-sub-input="${idBase}-st"]`); if(st) st.value = (val.slut && val.slut[0]) || '';
      const sn = document.querySelector(`[data-sub-input="${idBase}-sn"]`); if(sn) sn.value = (val.slut && val.slut[1]) || '';
      const shel = document.querySelector(`[data-sub-input="${idBase}-shel"]`); if(shel) shel.value = val.slutHel || '';
    }
  } else if(s.type === 'mellanled-num'){
    if(val && val.led){
      val.led.forEach((v, i) => {
        const el = document.querySelector(`[data-sub-input="${idBase}-L${i}-num"]`); if(el) el.value = v || '';
      });
      const sEl = document.querySelector(`[data-sub-input="${idBase}-snum"]`); if(sEl) sEl.value = val.slut || '';
    }
  } else if(s.type === 'gp'){
    if(val){
      (val.led || []).forEach((v, i) => { const el = document.querySelector(`[data-sub-input="${idBase}-L${i}-num"]`); if(el) el.value = v || ''; });
      const gk = document.querySelector(`[data-sub-input="${idBase}-gk"]`); if(gk) gk.value = val.koeff || '';
      const ge = document.querySelector(`[data-sub-input="${idBase}-ge"]`); if(ge) ge.value = val.exp || '';
    }
  } else if(s.type === 'potensmult'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-pm"]`); if(inp) inp.value = val;
  } else if(s.type === 'blandad'){
    if(val){
      const h = document.querySelector(`[data-sub-input="${idBase}-h"]`); if(h) h.value = val.hel || '';
      const t = document.querySelector(`[data-sub-input="${idBase}-bt"]`); if(t) t.value = val.t || '';
      const n = document.querySelector(`[data-sub-input="${idBase}-bn"]`); if(n) n.value = val.n || '';
    }
  } else if(s.type === 'intervall'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-iv"]`); if(inp) inp.value = val;
  } else if(s.type === 'talfoljd'){
    if(Array.isArray(val)){
      const a = document.querySelector(`[data-sub-input="${idBase}-0"]`); if(a) a.value = val[0] || '';
      const b = document.querySelector(`[data-sub-input="${idBase}-1"]`); if(b) b.value = val[1] || '';
    }
  } else if(s.type === 'utvform'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-str"]`); if(inp) inp.value = val;
  } else if(s.type === 'markera'){
    if(Array.isArray(val)) val.forEach(v => { const b = document.querySelector(`[data-sub-id="${idBase}"] [data-val="${v}"]`); if(b) b.classList.add('is-selected'); });
  } else if(s.type === 'poly'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-poly"]`); if(inp) inp.value = val;
  } else if(s.type === 'ordsvar'){
    const inp = document.querySelector(`[data-sub-input="${idBase}-ord"]`); if(inp) inp.value = val;
  }
}

// Markera-flera: klick TOGGLAR (flera samtidigt), till skillnad från binary (välj EN).
document.addEventListener('click', (e) => {
  const mbtn = e.target.closest('.test-sub-markera-btn');
  if(mbtn){ mbtn.classList.toggle('is-selected'); return; }
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.test-sub-binary-btn');
  if(!btn) return;
  const row = btn.closest('.test-sub-binary-row');
  if(!row) return;
  row.querySelectorAll('.test-sub-binary-btn').forEach(b => b.classList.remove('is-selected'));
  btn.classList.add('is-selected');
});

// Uttrycks-evaluerare (+ − · / parenteser, unärt minus, minus-varianter FAS1) — ingen eval/Function.
// Används av mellanled-num-led så en OMSKRIVNING ('17 + 8', '−7 + 8') värde-rättas som i öva-bladet;
// ett rent tal ('25') evalueras till sig självt → bakåtkompatibelt för befintliga mellanled-num-generatorer.
function pbEvalArith(str){
  var s = String(str).replace(/[−–—]/g,'-').replace(/[·×]/g,'*').replace(/[÷:]/g,'/')   /* : = division (K-H2) */.replace(/,/g,'.').replace(/\s+/g,'');
  if(s === '' || !/^[-+*/().0-9]+$/.test(s)) return NaN;
  var i = 0;
  function expr(){ var v = term(); while(s[i]==='+'||s[i]==='-'){ var o=s[i++]; var t=term(); v = o==='+'?v+t:v-t; } return v; }
  function term(){ var v = factor(); while(s[i]==='*'||s[i]==='/'){ var o=s[i++]; var f=factor(); v = o==='*'?v*f:v/f; } return v; }
  function factor(){ if(s[i]==='+'){ i++; return factor(); } if(s[i]==='-'){ i++; return -factor(); }
    if(s[i]==='('){ i++; var v=expr(); if(s[i]===')') i++; return v; }
    var m = /^[0-9]*\.?[0-9]+/.exec(s.slice(i)); if(!m) return NaN; i += m[0].length; return parseFloat(m[0]); }
  var r = expr(); return i === s.length ? r : NaN;
}
function gradeSub(s, ans){
  if(ans === null || ans === undefined || ans === '') return {status:'skipped'};

  if(s.type === 'binary'){
    return {status: ans === s.answer ? 'correct' : 'wrong', given: ans};
  }
  if(s.type === 'sum'){
    if(!Array.isArray(ans)) return {status:'skipped'};
    const nums = ans.map(v => AK8_UI.pInt(v));
    if(nums.some(isNaN) || nums.length !== s.antal) return {status:'wrong', given: ans.join(' + ')};
    if(nums.some(n => n < 1)) return {status:'wrong', given: ans.join(' + ')};
    const sum = nums.reduce((a,b) => a+b, 0);
    return {status: sum === s.target ? 'correct' : 'wrong', given: ans.join(' + ')};
  }
  if(s.type === 'product'){
    if(!Array.isArray(ans)) return {status:'skipped'};
    const nums = ans.map(v => AK8_UI.pInt(v));
    if(nums.some(isNaN) || nums.length !== s.antal) return {status:'wrong', given: ans.join(' · ')};
    if(nums.some(n => n < 2)) return {status:'wrong', given: ans.join(' · ')};
    const prod = nums.reduce((a,b) => a*b, 1);
    return {status: prod === s.target ? 'correct' : 'wrong', given: ans.join(' · ')};
  }
  if(s.type === 'primfakt'){
    // Eleven skrev "2·2·3" eller "2 · 2 · 3" – parsa
    const cleaned = String(ans).replace(/\s/g,'').replace(/[·*x×]/g,',');
    const parts = cleaned.split(',').map(p => parseInt(p)).filter(n => !isNaN(n));
    if(parts.length === 0) return {status:'wrong', given: ans};
    if(parts.some(n => !isPrime(n))) return {status:'wrong', given: ans};
    const prod = parts.reduce((a,b) => a*b, 1);
    return {status: prod === s.target ? 'correct' : 'wrong', given: ans};
  }
  if(s.type === 'gata'){
    const num = AK8_UI.pInt(ans);
    if(isNaN(num)) return {status:'wrong', given: ans};
    if(num === s.answer || (s.alt && s.alt.includes(num))) return {status:'correct', given: String(num)};
    return {status:'wrong', given: String(num)};
  }
  if(s.type === 'numeric'){
    const v = parseFloat(String(ans).replace(',','.').replace(/[−–—]/g,'-').replace(/\s/g,''));
    if(isNaN(v)) return {status:'wrong', given: String(ans)};
    return {status: Math.abs(v - s.answer) < 1e-6 ? 'correct' : 'wrong', given: String(ans)};
  }
  if(s.type === 'brak'){
    if(!Array.isArray(ans)) return {status:'skipped'};
    const t = AK8_UI.pInt(ans[0]), n = AK8_UI.pInt(ans[1]);
    if(isNaN(t) || isNaN(n) || n === 0) return {status:'wrong', given: fx(ans[0]||'?', ans[1]||'?')};
    const vardeOk = (t * s.namn === n * s.talj);   // t/n === talj/namn (samma värde)
    const enklast = (gcd(t, n) === 1);             // enklaste form (gcd=1)
    const besked = (vardeOk && !enklast && s.forkortaBesked && window.Likhetsrattare) ? ' — ' + window.Likhetsrattare.besked('forkorta') : '';
    return {status: (vardeOk && enklast) ? 'correct' : 'wrong', given: fx(t, n) + besked};
  }
  if(s.type === 'mellanled'){
    if(!ans || !ans.led) return {status:'skipped'};
    // Varje LED rättas på VÄRDE (valfri giltig korsförkortning godtas) — speglat från drillens mellanRatt.
    const ledOk = (s.led || []).every((L, i) => {
      if(L.faktor) return faktorLedOk(L.faktor, ans.led[i]);
      // FRIVILLIGT led (decimaltal som bråk, Joachim 2026-10-26): tomt är varken fel eller krav; ifyllt rättas på värdet.
      if(L.frivilligt && !(ans.led[i] && (String(ans.led[i][0]).trim() || String(ans.led[i][1]).trim()))) return true;
      const t = AK8_UI.pInt(ans.led[i] && ans.led[i][0]), n = AK8_UI.pInt(ans.led[i] && ans.led[i][1]);
      if(isNaN(t) || isNaN(n) || n === 0) return false;
      return Math.abs(t / n - L.varde) < 1e-9;
    });
    // SLUTSVAR: den DELADE tre-läges-regeln (Likhetsrattare.finalStatus) mot s.svarform — samma rättare som
    // öva-bladen, kravet ur data. Valfri heltals-ruta (shel) före bråket. Facit reducerat (gcd=1) av generatorn.
    const st = AK8_UI.pInt(ans.slut && ans.slut[0]), sn = AK8_UI.pInt(ans.slut && ans.slut[1]);
    const shelStr = ans.slutHel, harHel = !(shelStr == null || String(shelStr).trim() === '');
    const shel = harHel ? AK8_UI.pInt(shelStr) : 0;
    const brakTom = !(ans.slut && (String(ans.slut[0]).trim() || String(ans.slut[1]).trim()));
    let slutOk = false, besked = '';
    if(s.svarform === 'exakt'){                             // förlängning: just det förlängda bråket
      slutOk = !harHel && st === s.slutTalj && sn === s.slutNamn;
    } else if(s.slutNamn === 1){                            // facit är ett heltal
      slutOk = harHel && !isNaN(shel) && shel === s.slutTalj && (brakTom || st === 0);
    } else if(!isNaN(st) && !isNaN(sn) && sn !== 0 && !isNaN(shel)){
      const LR = window.Likhetsrattare;
      const fin = (s.slutTalj > s.slutNamn) ? { k:'mi', h: Math.floor(s.slutTalj / s.slutNamn), t: s.slutTalj % s.slutNamn, n: s.slutNamn } : { k:'br', t: s.slutTalj, n: s.slutNamn };
      const res = LR.finalStatus(LR.ffAv(harHel ? shel : null, st, sn), fin, s.svarform || 'enklaste');
      slutOk = res.status === 'ratt'; if(res.status === 'form') besked = LR.besked(res.orsak);
    }
    const given = (s.led || []).map((L, i) => (ans.led[i] ? fx(ans.led[i][0], ans.led[i][1]) : '?'))
      .concat([(harHel ? shel + ' ' : '') + (ans.slut ? fx(ans.slut[0], ans.slut[1]) : '?')]).join(' → ');
    return {status: (ledOk && slutOk) ? 'correct' : 'wrong', given: given + (besked && ledOk ? ' — ' + besked : '')};
  }
  if(s.type === 'mellanled-num'){
    if(!ans || !ans.led) return {status:'skipped'};
    const num = (x) => pbEvalArith(x);   // FAS2: led kan vara en OMSKRIVNING ('−7 + 8'), ej bara ett tal — värde-rättas
    // Varje LED rättas på VÄRDE (valfri giltig väg godtas) — samma princip som bråk-mellanledet.
    const ledOk = (s.led || []).every((L, i) => {
      const v = num(ans.led[i]);
      return !isNaN(v) && Math.abs(v - L.varde) < 1e-6;
    });
    const sv = num(ans.slut);
    const slutOk = !isNaN(sv) && Math.abs(sv - s.slutVarde) < 1e-6;
    const given = (s.led || []).map((L, i) => (ans.led[i] != null && ans.led[i] !== '' ? ans.led[i] : '?'))
      .concat([ans.slut != null && ans.slut !== '' ? ans.slut : '?']).join(' → ');
    return {status: (ledOk && slutOk) ? 'correct' : 'wrong', given: given};
  }
  if(s.type === 'gp'){
    if(!ans) return {status:'skipped'};
    const num = (x) => parseFloat(String(x).replace(',','.').replace(/[−–—]/g,'-').replace(/\s/g,''));
    const ledOk = (s.led || []).every((L, i) => { const v = num(ans.led && ans.led[i]); return !isNaN(v) && Math.abs(v - L.varde) < 1e-6; });
    const koeff = num(ans.koeff), exp = AK8_UI.pInt(ans.exp);   // DELAD parser: minusvarianter (U+2212) och tusentalsmellanslag
    // FORM-MEDVETEN (speglar drillens gp-check): koeff normaliserad [1,10) + rätt koeff/exponent (15·10¹⁷ underkänns → 1,5·10¹⁸).
    const slutOk = !isNaN(koeff) && koeff >= 1 && koeff < 10 && !isNaN(exp)
      && Math.abs(koeff - s.slutKoeff) < 1e-9 && exp === s.slutExp;
    const given = (s.led || []).map((L, i) => (ans.led && ans.led[i] != null && ans.led[i] !== '' ? ans.led[i] : '?'))
      .concat([(ans.koeff || '?') + '·10^' + (ans.exp || '?')]).join(' → ');
    return {status: (ledOk && slutOk) ? 'correct' : 'wrong', given: given};
  }
  // ── FAS1-breddning: nya quiz-typer (additiva; befintliga typer ovan är byte-identiska) ──
  if(s.type === 'potensmult'){
    // Skriv basen^exponent som upprepad multiplikation: rätt = exakt `exp` faktorer, alla = basen.
    const parts = String(ans).replace(/\s/g,'').replace(/[·*x×]/g,',').split(',').filter(p => p !== '');
    if(parts.length === 0) return {status:'wrong', given: ans};
    const ok = parts.length === s.exp && parts.every(p => parseInt(p) === s.bas);
    return {status: ok ? 'correct' : 'wrong', given: String(ans)};
  }
  if(s.type === 'blandad'){
    // Oäkta → blandad form, enklaste form. talj/namn = det oäkta bråket.
    if(!ans || typeof ans !== 'object') return {status:'skipped'};
    const h = AK8_UI.pInt(ans.hel), t = AK8_UI.pInt(ans.t), n = AK8_UI.pInt(ans.n);
    const given = (isNaN(h)?'?':h) + ' ' + fx(isNaN(t)?'?':t, isNaN(n)?'?':n);
    if(isNaN(h) || isNaN(t) || isNaN(n) || n === 0) return {status:'wrong', given: given};
    const vardeOk = ((h * n + t) * s.namn === s.talj * n);   // h + t/n === talj/namn (samma värde)
    const proper = (t >= 0 && t < n);                        // äkta bråkdel
    const enklast = (gcd(t, n) === 1);                       // enklaste form
    return {status: (vardeOk && proper && enklast) ? 'correct' : 'wrong', given: given};
  }
  if(s.type === 'intervall'){
    // Skriv ett tal i ett intervall — range-rättning (öppet/slutet via incLow/incHigh), inte exakt värde.
    const v = parseFloat(String(ans).replace(',','.').replace(/[−–—]/g,'-').replace(/\s/g,''));
    if(isNaN(v)) return {status:'wrong', given: String(ans)};
    const okLow = s.incLow ? (v >= s.min) : (v > s.min);
    const okHigh = s.incHigh ? (v <= s.max) : (v < s.max);
    return {status: (okLow && okHigh) ? 'correct' : 'wrong', given: String(ans)};
  }
  if(s.type === 'talfoljd'){
    // Två tal — BÅDA måste stämma (exakt värde). s.unordered=true → valfri ordning (t.ex. "vilka är talen?").
    if(!Array.isArray(ans)) return {status:'skipped'};
    const num = (x) => parseFloat(String(x).replace(',','.').replace(/[−–—]/g,'-').replace(/\s/g,''));
    const v0 = num(ans[0]), v1 = num(ans[1]), eps = 1e-6;
    const exakt = Math.abs(v0 - s.answers[0]) < eps && Math.abs(v1 - s.answers[1]) < eps;
    const bytt = s.unordered && Math.abs(v0 - s.answers[1]) < eps && Math.abs(v1 - s.answers[0]) < eps;
    const ok = !isNaN(v0) && !isNaN(v1) && (exakt || bytt);
    return {status: ok ? 'correct' : 'wrong', given: (ans[0]||'?') + ', ' + (ans[1]||'?')};
  }
  if(s.type === 'utvform'){
    // Rättas på FORM (som öva-bladets jamforUttryck): strippa ·×* + mellanslag, sortera tecken per term
    // och termerna → tål notation/ordning men skiljer multiplikativ form från additiv. Additiv nekas.
    const _normTerm = (t) => { var neg=false; if(t[0]==='+'){t=t.slice(1);} else if(t[0]==='-'){neg=true;t=t.slice(1);} return (neg?'-':'') + t.split('').sort().join(''); };
    const _norm = (x) => { var str=String(x).toLowerCase().replace(/[·×*]/g,'').replace(/\s/g,'').replace(/[−–—]/g,'-').replace(/,/g,'.'); var termer=str.replace(/-/g,'+-').split('+').filter(function(t){return t!=='';}); return termer.map(_normTerm).sort().join('+'); };
    return {status: _norm(ans) === _norm(s.answer) ? 'correct' : 'wrong', given: String(ans)};
  }
  if(s.type === 'markera'){
    // Markera-flera: EXAKT rätt mängd markerad — alla rätta med, inga fel med.
    if(!Array.isArray(ans)) return {status:'skipped'};
    const valt = ans.slice().sort().join(','), ratt = (s.correct || []).slice().sort().join(',');
    return {status: valt === ratt ? 'correct' : 'wrong', given: ans.join(', ') || '(inga)'};
  }
  if(s.type === 'poly'){
    // VÄRDE + FORM (AlgBrak.gradePoly). status 'form' = rätt värde, fel form → fel svar MED besked,
    // samma två lägen som bråkrättningen. Utan AlgBrak: ren formjämförelse (som utvform).
    const AB = (typeof window !== 'undefined') ? window.AlgBrak : null;
    if(AB && AB.gradePoly){
      const r = AB.gradePoly(ans, s.answer);
      if(r.status === 'ratt') return {status:'correct', given: String(ans)};
      return {status:'wrong', given: String(ans) + (r.besked ? ' — ' + r.besked : '')};
    }
    const _n = (x) => String(x).toLowerCase().replace(/[·×*\s]/g,'').replace(/[−–—]/g,'-').replace(/,/g,'.');
    return {status: _n(ans) === _n(s.answer) ? 'correct' : 'wrong', given: String(ans)};
  }
  if(s.type === 'ordsvar'){
    // Rättas mot ordet, tål plural/böjning (tiotal/tiotalet, tiondel/tiondelar/tiondelen) — som öva-bladet.
    const _norm = (x) => String(x).toLowerCase().replace(/[^a-zåäö]/g,'').replace(/(arna|erna|ar|er|na|en|et|s)$/,'');
    return {status: _norm(ans) === _norm(s.answer) ? 'correct' : 'wrong', given: String(ans)};
  }
  return {status:'skipped'};
}

// Svars-signatur för en fråga (variety i generateTest): läser BARA facit-fälten per sub-typ —
// rör ingen generator. Två frågor med samma signatur = samma svar → förkastas om de hamnar i rad.
function svarSignatur(q){
  if(!q || !q.subs || !q.subs.length) return null;
  var parts = q.subs.map(function(s){
    switch(s.type){
      case 'binary':        return 'b' + s.answer;
      case 'sum':           return 'su' + s.target;
      case 'product':       return 'pr' + s.target;
      case 'primfakt':      return 'pf' + s.target;
      case 'gata':          return 'g' + s.answer;
      case 'numeric':       return 'n' + s.answer;
      case 'poly':          return 'py' + s.answer;
      case 'brak':          { var d = gcd(s.talj, s.namn) || 1; return 'f' + (s.talj / d) + '/' + (s.namn / d); }
      case 'mellanled':     { var e = gcd(s.slutTalj, s.slutNamn) || 1; return 'm' + (s.slutTalj / e) + '/' + (s.slutNamn / e); }
      case 'mellanled-num': return 'mn' + s.slutVarde;
      case 'gp':            return 'gp' + s.slutKoeff + 'e' + s.slutExp;
      case 'potensmult':    return 'pm' + s.bas + '^' + s.exp;
      case 'blandad':       return 'bl' + s.talj + '/' + s.namn;
      case 'intervall':     return 'iv' + s.min + '_' + s.max;
      case 'talfoljd':      return 'tf' + (s.answers || []).join(',');
      case 'utvform':       return 'uv' + s.answer;
      case 'markera':       return 'mk' + (s.correct || []).slice().sort().join(',');
      case 'ordsvar':       return 'os' + s.answer;
      default:              return '?';
    }
  });
  return parts.join('|');
}

// Konfetti-regn vid alla rätt (åttans test-take, config.rikTestUX). Speglar drillarnas/rammarnas
// konfetti — självständigt DOM-mönster, .pb-konfetti-CSS åk8-scopad i ak8-k1-ram.html. Elev-lokalt.
function visaKonfetti(){
  var gammal = document.querySelector('.pb-konfetti-lager'); if(gammal) gammal.remove();
  var lager = document.createElement('div'); lager.className = 'pb-konfetti-lager'; document.body.appendChild(lager);
  var farger = ['#16a34a','#dc2626','#f59e0b','#3b82f6','#a855f7','#ec4899','#06b6d4'];
  for(var i = 0; i < 80; i++){
    var b = document.createElement('span'); b.className = 'pb-konfetti';
    b.style.left = (Math.random() * 100) + 'vw';
    b.style.background = farger[Math.floor(Math.random() * farger.length)];
    b.style.animationDuration = (2.5 + Math.random() * 2) + 's';
    b.style.animationDelay = (Math.random() * 0.8) + 's';
    b.style.width = (6 + Math.random() * 8) + 'px';
    b.style.height = (10 + Math.random() * 8) + 'px';
    lager.appendChild(b);
  }
  setTimeout(function(){ if(lager.parentNode) lager.remove(); }, 6000);
}

// (Keypad-bindningen bor numera i AK8_UI.bindKeypad — en delad implementation för alla ytor.)

function renderReviewSub(sr){
  const {sub, result} = sr;
  const cls = result.status; // correct, wrong, skipped
  const icon = result.status === 'correct' ? '✓' : result.status === 'wrong' ? '✗' : '–';

  let questionText = '';
  let correctAnswerText = '';

  if(sub.type === 'binary'){
    questionText = sub.prompt || sub.q;
    correctAnswerText = sub.answer + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'sum'){
    questionText = `${sub.target} = ___ + ___ + ___`;
    correctAnswerText = `Det finns många lösningar, t.ex. ${exempelTermer(sub.target, sub.antal).join(' + ')}.`;
  } else if(sub.type === 'product'){
    questionText = `${sub.target} = ___ · ___ · ___`;
    correctAnswerText = `Det finns flera lösningar, t.ex. ${exempelFaktorer(sub.target, sub.antal).join(' · ')}.`;
  } else if(sub.type === 'primfakt'){
    questionText = `Primtalsfaktorisera ${sub.target}`;
    correctAnswerText = `${sub.target} = ${sub.answerStr}`;
  } else if(sub.type === 'gata'){
    questionText = `Gåta: ${sub.clues.join(' ')}`;
    correctAnswerText = `Talet är ${sub.answer}${sub.alt && sub.alt.length ? ` (eller ${sub.alt.join(', ')})` : ''}.`;
  } else if(sub.type === 'numeric'){
    questionText = sub.prompt;
    correctAnswerText = komma(sub.answer) + (sub.enhet ? ` ${sub.enhet}` : '') + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'brak'){
    questionText = sub.prompt;
    correctAnswerText = fx(sub.talj, sub.namn) + ' (enklaste form)' + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'mellanled'){
    questionText = sub.prompt;
    const ledFacit = (sub.led || []).map(L => L.facit || (L.varde)).join(' → ');
    const bl = Math.floor(sub.slutTalj / sub.slutNamn) + ' ' + fx(sub.slutTalj % sub.slutNamn, sub.slutNamn);
    const slutText = (sub.svarform === 'exakt') ? fx(sub.slutTalj, sub.slutNamn)
      : (sub.slutNamn === 1) ? String(sub.slutTalj)
      : (sub.slutTalj > sub.slutNamn)
        ? (sub.svarform === 'blandad' ? bl + ' (blandad form)' : sub.svarform === 'brak' ? fx(sub.slutTalj, sub.slutNamn) + ' (bråkform)' : fx(sub.slutTalj, sub.slutNamn) + ' = ' + bl + ' (enklaste form)')
      : (fx(sub.slutTalj, sub.slutNamn) + ' (enklaste form)');
    correctAnswerText = (ledFacit ? ledFacit + ' → ' : '') + slutText + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'mellanled-num'){
    questionText = sub.prompt;
    const ledFacit = (sub.led || []).map(L => L.facit != null ? L.facit : L.varde).join(' → ');
    correctAnswerText = (ledFacit ? ledFacit + ' → ' : '') + komma(sub.slutVarde) + (sub.slutHint ? ` (${sub.slutHint})` : '') + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'gp'){
    questionText = sub.prompt;
    const ledFacit = (sub.led || []).map(L => L.facit != null ? L.facit : L.varde).join(' → ');
    correctAnswerText = (ledFacit ? ledFacit + ' → ' : '') + komma(sub.slutKoeff) + '·10^' + sub.slutExp + ' (grundpotensform)' + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'potensmult'){
    questionText = `Skriv ${sub.bas}^${sub.exp} som upprepad multiplikation`;
    correctAnswerText = Array(sub.exp).fill(sub.bas).join(' · ') + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'blandad'){
    questionText = sub.prompt;
    const bh = Math.floor(sub.talj / sub.namn), br = sub.talj % sub.namn, bg = gcd(br, sub.namn) || 1;
    correctAnswerText = bh + ' ' + fx(br / bg, sub.namn / bg) + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'intervall'){
    questionText = sub.prompt;
    correctAnswerText = 'ett tal ' + (sub.incLow ? '≥ ' : '> ') + komma(sub.min) + ' och ' + (sub.incHigh ? '≤ ' : '< ') + komma(sub.max) + (sub.exempel ? ' (t.ex. ' + sub.exempel + ')' : '');
  } else if(sub.type === 'talfoljd'){
    questionText = sub.prompt;
    correctAnswerText = komma(sub.answers[0]) + ', ' + komma(sub.answers[1]) + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'utvform'){
    questionText = `Skriv ${sub.tal} i utvecklad form`;
    correctAnswerText = sub.tal + ' = ' + sub.answer;
  } else if(sub.type === 'markera'){
    questionText = sub.prompt;
    correctAnswerText = (sub.correct || []).join(', ') + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'poly'){
    questionText = sub.prompt;
    correctAnswerText = sub.answer + (sub.explanation ? ` — ${sub.explanation}` : '');
  } else if(sub.type === 'ordsvar'){
    questionText = sub.prompt;
    correctAnswerText = sub.answer + (sub.explanation ? ` — ${sub.explanation}` : '');
  }

  return `
    <div class="test-review-sub ${cls}">
      <div class="test-review-sub-icon">${icon}</div>
      <div class="test-review-sub-body">
        ${sub.label ? `<div class="test-review-sub-label">${sub.label}</div>` : ''}
        <div class="test-review-sub-q">${mattextUt(questionText)}</div>
        <div class="test-review-sub-ans">
          ${result.status === 'wrong' ? `Ditt svar: <span class="your">${mattextUt(result.given || '(tomt)')}</span> · ` : ''}
          ${result.status === 'skipped' ? '<span style="font-style:italic">Överhoppad. </span>' : ''}
          ${result.status !== 'correct' ? `Rätt svar: <span class="corr">${mattextUt(correctAnswerText)}</span>` : `<span class="corr">${mattextUt(correctAnswerText.split('—')[0].trim() || 'Rätt!')}</span>`}
        </div>
      </div>
    </div>
  `;
}

function exempelTermer(target, antal){
  // Bara en exempel-uppdelning
  const result = [];
  let remaining = target;
  for(let i=0;i<antal-1;i++){
    const v = Math.max(1, Math.floor(remaining / (antal-i)));
    result.push(v);
    remaining -= v;
  }
  result.push(remaining);
  return result;
}

function exempelFaktorer(target, antal){
  const pf = primeFactorize(target);
  if(pf.length === antal) return pf;
  if(pf.length > antal){
    // Slå ihop några
    const result = pf.slice(0, antal-1);
    const rest = pf.slice(antal-1).reduce((a,b) => a*b, 1);
    result.push(rest);
    return result;
  }
  // pf.length < antal - kan inte alltid göra antal faktorer
  return pf;
}

  // ══════════════════════════════════════════════════════════════════════════════
  //  montera(config) — en instans av provbyggaren, bunden till ett kapitels content.
  //  config: { taxonomi, bokDelkapitel, generators, genNod, mastery, nav:{navTo,showView,
  //           updateTutorContext}, forelasningTips? , fargInfo?, formagaNamn? }
  // ══════════════════════════════════════════════════════════════════════════════
  function montera(config){
    function resolveTax(){ var t=config.taxonomi; return (typeof t==='function')?t():t; }
    function resolveMastery(){ var m=config.mastery; return (typeof m==='function')?m():m; }
    BRAK_FACIT = !!config.rikTestUX;                // åttan: staplade bråk även i facit-texten
    var TEST_GENERATORS = config.generators;        // content
    var GEN_NOD         = config.genNod;            // content
    var BOK_DELKAPITEL  = config.bokDelkapitel;     // bok-delkapitel-gruppering
    var FORELASNING_TIPS= config.forelasningTips || {};
    var FARG_INFO_C     = config.fargInfo || FARG_INFO;
    var FORMAGA_NAMN_C  = config.formagaNamn || FORMAGA_NAMN;
    var state = { testConfig:{ antal:6, typ:'snabb', del:null, nodes:null, fargFilter:[], collapsed:null, varianter:{}, _preselectDel:false, rikUX: !!config.rikTestUX }, test:null };
    function navTo(v,o){ return config.nav.navTo(v, o||{}); }
    function showView(v){ return config.nav.showView(v); }
    function updateTutorContext(){ if(config.nav.updateTutorContext) config.nav.updateTutorContext(); }

const NOD_GENS = {};
const GEN_NAMN = {};   // generatornamn → {gen, node} (snabb) — färdigt test i träningens ordning (config.gens)
Object.keys(TEST_GENERATORS).forEach(function(ko){
  ['snabb','problem'].forEach(function(kind){
    (TEST_GENERATORS[ko][kind] || []).forEach(function(gen){
      let node = null, namn = null;
      try { const probe = gen(new Set()); if(probe){ namn = probe.generator; node = GEN_NOD[namn]; } } catch(e){}
      if(node){ (NOD_GENS[node] = NOD_GENS[node] || []).push({ko:ko, gen:gen, kind:kind}); }
      if(node && kind === 'snabb' && !GEN_NAMN[namn]) GEN_NAMN[namn] = {gen:gen, node:node};
    });
  });
});

function nodFargState(node, matris){
  if(!(resolveMastery() && resolveMastery().masteryState)) return 0;
  return resolveMastery().masteryState((matris||{})[node], null, false, false);
}

function generateTest(config){
  const {antal, typ} = config;
  const nodes = config.nodes || [];
  let numProblem = 0, numSnabb = antal;
  if(typ === 'snabb-och-problem'){
    numProblem = Math.max(1, Math.round(antal * 0.3));
    numSnabb = antal - numProblem;
  }

  const seen = new Set();
  const questions = [];

  // Bygg snabbfrågor – plocka från generatorerna för de valda FÄRDIGHETERNA (noderna), slumpa
  const snabbGens = [];
  nodes.forEach(function(node){
    (NOD_GENS[node] || []).forEach(function(g){ if(g.kind === 'snabb') snabbGens.push({gen:g.gen, node:node}); });
  });
  const variantFor = (node) => ({ variant: (config.varianter || {})[node] });

  // antal = SVARBARA ITEMS (a–d-uppgifter), inte frågemallar. Räkna subs mot totalen och trunkera
  // sista frågan så att exakt `antal` items byggs ("6" → 6 saker att svara på).
  const snabbItems = () => questions.filter(q => q.kind === 'snabb').reduce((s,q) => s + q.subs.length, 0);
  // TÄCKNING (färdigt test, config.coverage) — FAS 4a: EN fråga per generator (= varje quiz-typ i de valda
  // noderna) med generatorns FULLA delfrågor (a–d, som bladets grupp). Ingen trunkering till 2, ingen
  // återbesöks-fyllnad, inget bortfall när `antal` nås — antal är HÄRLETT (summan), inte ett tak.
  //   Rotorsaken bakom "testet samplar i st.f. täcker" (nian dk1 FAS 3-fyndet, dk11): seed-fasen kapade
  //   varje fråga till 2 delfrågor och HOPPADE generatorer när antal var nått (→ noder saknades), och
  //   fyll-upen återbesökte generatorer (→ dubbla typer, olika sammansättning per laddning).
  //   Seedad före/efter: seed-fasens frågor är identiska (samma shuffle, samma gen-anrop i samma ordning);
  //   skillnaden är bara sammansättningen — fulla delfrågor, alla generatorer, inga återbesök.
  // Skapa-eget (coverage=false) → OFÖRÄNDRAD round-robin nedan (byte-identiskt).
  // TRÄNINGENS ORDNING (config.gens, order 2026-10-08): färdigt test som SPEGLAR öva — en fråga per
  //   generator i exakt den följd generatorerna står i listan (= öva-bladens uppgiftsordning, lätt → svårt).
  //   Ingen shuffle. Vaktas av verktyg/test-tacker-ova.js. Utan config.gens: oförändrat nedan.
  if(config.coverage && config.gens && config.gens.length){
    config.gens.forEach(function(namn){
      const g = GEN_NAMN[namn]; if(!g) return;
      const q = g.gen(seen, variantFor(g.node));
      if(q && q.subs && q.subs.length){ q.kind = 'snabb'; questions.push(q); }
    });
  } else if(config.coverage && snabbGens.length){
    const pool = snabbGens.map(function(sg){ return { gen: sg.gen, node: sg.node, items: 0, dead: false }; });
    shuffle(pool.slice()).forEach(function(p){
      const q = p.gen(seen, variantFor(p.node));
      if(q && q.subs && q.subs.length){ q.kind = 'snabb'; questions.push(q); p.items += q.subs.length; }
    });
  } else if(snabbGens.length){
    // Skapa-eget (coverage=false): OFÖRÄNDRAD round-robin → byte-identisk med tidigare.
    let gensShuffled = shuffle([...snabbGens]);
    let gIdx = 0;
    let safetyCounter = 0;
    let prevSig = null, varietyTries = 0;
    while(snabbItems() < numSnabb && safetyCounter < (config.rikUX ? 200 : 100)){
      safetyCounter++;
      const {gen, node} = gensShuffled[gIdx % gensShuffled.length];
      gIdx++;
      const q = gen(seen, variantFor(node));
      if(q && q.subs && q.subs.length){
        q.kind = 'snabb';
        const sig = svarSignatur(q);
        if(config.rikUX && sig !== null && sig === prevSig && varietyTries < 6){
          varietyTries++;
        } else {
          const kvar = numSnabb - snabbItems();
          if(q.subs.length > kvar) q.subs = q.subs.slice(0, kvar);
          if(q.subs.length){ questions.push(q); prevSig = sig; varietyTries = 0; }
        }
      }
      if(gIdx >= gensShuffled.length){
        gensShuffled = shuffle([...snabbGens]);
        gIdx = 0;
      }
    }
  }

  // Bygg problemfrågor – från de valda färdigheternas problem-generatorer
  const problemGens = [];
  nodes.forEach(function(node){
    (NOD_GENS[node] || []).forEach(function(g){ if(g.kind === 'problem') problemGens.push({gen:g.gen, node:node}); });
  });

  const problemItems = () => questions.filter(q => q.kind === 'problem').reduce((s,q) => s + q.subs.length, 0);
  safetyCounter = 0;
  while(problemItems() < numProblem && safetyCounter < 100){
    safetyCounter++;
    if(problemGens.length === 0) break;
    const {gen, node} = randPick(problemGens);
    const q = gen(seen, variantFor(node));
    if(q && q.subs && q.subs.length){
      q.kind = 'problem';
      const kvar = numProblem - problemItems();
      if(q.subs.length > kvar) q.subs = q.subs.slice(0, kvar);
      if(q.subs.length) questions.push(q);
    } else {
      // No more available
      break;
    }
  }

  // FAS 2 — slå ihop upprepade uppgiftstyper: en typ (kind+generator+omrade+title) förekommer HÖGST
  //   EN gång, med sina deluppgifter sammanslagna (två frågor à två → en fråga à fyra). Bevarar
  //   deluppgifterna (prompt/facit/nod) exakt — bara grupperingen ändras. Ordning = första förekomsten.
  const _mByTyp = {}, _merged = [];
  questions.forEach(function(q){
    const key = q.kind + '|' + q.generator + '|' + (q.omrade || '') + '|' + q.title;
    if(_mByTyp[key]){ _mByTyp[key].subs = _mByTyp[key].subs.concat(q.subs); }
    else { _mByTyp[key] = q; _merged.push(q); }
  });

  // Numrera frågorna och OM-etikettera deluppgifterna löpande (a, b, c … per fråga). Sammanslagningen
  // konkatenerar subs som byggdes som skilda frågor, så deras label måste sättas om — annars blir det
  // "a) b) a) b)". Bara subs som redan hade en etikett får en ny (rör inte de utan).
  _merged.forEach(function(q, i){
    q.number = i + 1;
    q.subs.forEach(function(s, si){
      if(s.label) s.label = (si < 26 ? String.fromCharCode(97 + si) : String(si + 1)) + ')';
      // Renderaren äger märkningen: strippa en ev. ledande etikett ur källtexten så det aldrig blir "a) a)".
      if(typeof s.prompt === 'string') s.prompt = s.prompt.replace(/^\s*[a-zA-Z]\)\s+/, '');
    });
  });
  return _merged;
}

function renderTestConfig(){
  state.currentKO = null;
  state.currentFormaga = null;

  const cfg = state.testConfig;
  const numProblem = cfg.typ === 'snabb-och-problem' ? Math.max(1, Math.round(cfg.antal * 0.3)) : 0;
  const numSnabb = cfg.antal - numProblem;

  // TAXONOMI-DRIVEN: väljaren speglar BOKENS delkapitel (taxonomins visning.utbudslista d1–d8), precis
  // som kartan/delkapitel-sidorna — inte ram-modellens DELAR_KO. Byggbar = noden har en test-generator
  // (NOD_GENS, bunden till samma fina bok-nod som kartan färgar). Kapitelnivå primär; ?del= filtrerar
  // till ETT bok-delkapitel; färg-filtret verkar över det visade.
  const TAX = (resolveTax() && resolveTax().noder) || [];
  const matris = (resolveMastery() && resolveMastery().lasMatris) ? resolveMastery().lasMatris() : {};
  const delFilter = (cfg.del && BOK_DELKAPITEL.some(d => d.del === cfg.del)) ? cfg.del : null;
  const delNamn = delFilter ? BOK_DELKAPITEL.find(d => d.del === delFilter).titel : null;
  // ÅRSKURS-SCOPING (FAS 2.E): visa bara noder som är relevanta för ramens årskurs. Noder utan
  // arskursRelevans = universella; noder scopade till ANNAN årskurs (t.ex. brak-lana {ak8:mal} i sjuans
  // k2-ram) filtreras bort → åttan-mål-noder läcker inte in i sjuans skapa-eget. Utan config.arskurs = som förr.
  const bokNoder = TAX.filter(n => n.niva === 'lovnod' && n.visning && n.visning.utbudslista
    && (!config.arskurs || !n.arskursRelevans || n.arskursRelevans[config.arskurs]));

  function minGruppOrd(nodes, g){
    return Math.min.apply(null, nodes.filter(n => (n.visning.grupp || 'Övrigt') === g).map(n => n.visning.gruppordning || 0));
  }
  function radAv(n){
    const byggbar = !!NOD_GENS[n.id];
    return { node: n.id, etikett: (n.kartLabel || n.namn), formaga: (n.visning.etikett || ''),
             byggbar, farg: byggbar ? nodFargState(n.id, matris) : null };
  }
  const delkapitel = BOK_DELKAPITEL
    .filter(d => !delFilter || d.del === delFilter)
    .map(d => {
      // utbudslista kan vara en lista (samma nod i flera kapitel — k3:s problemlösning)
      const dn = bokNoder.filter(n => Array.isArray(n.visning.utbudslista) ? n.visning.utbudslista.includes(d.del) : n.visning.utbudslista === d.del);
      const gnamn = [];
      dn.forEach(n => { const g = n.visning.grupp || 'Övrigt'; if(gnamn.indexOf(g) < 0) gnamn.push(g); });
      gnamn.sort((a, b) => minGruppOrd(dn, a) - minGruppOrd(dn, b));
      const undergrupper = gnamn.map(g => ({
        namn: g,
        rader: dn.filter(n => (n.visning.grupp || 'Övrigt') === g)
                 .sort((x, y) => (x.visning.radordning || 0) - (y.visning.radordning || 0))
                 .map(radAv)
      }));
      return { del: d.del, titel: d.titel, undergrupper };
    })
    .filter(d => d.undergrupper.length);

  const allaRader = [].concat.apply([], delkapitel.map(d => [].concat.apply([], d.undergrupper.map(u => u.rader))));
  const byggbara = allaRader.filter(r => r.byggbar);

  // Default-hopfällning: kollapsa delkapitel utan byggbara färdigheter (håller vyn överblickbar).
  if(cfg.collapsed === null){
    cfg.collapsed = delkapitel.filter(d => !d.undergrupper.some(u => u.rader.some(r => r.byggbar))).map(d => d.del);
  }

  // OPT-IN: inget förvalt från start (fargFilter tom). Färg-chip bulk-väljer; ?del= förväljer delkapitlet.
  function synkaFranFilter(){
    cfg.nodes = byggbara.filter(r => cfg.fargFilter.includes(r.farg)).map(r => r.node);
  }
  if(cfg.nodes === null){
    if(cfg._preselectDel && delFilter){ cfg.nodes = byggbara.map(r => r.node); cfg._preselectDel = false; }   // deeplink → förvälj delkapitlet
    else synkaFranFilter();
  }
  const valda = cfg.nodes || [];

  // Variant-väljare: en nod kan DEKLARERA varianter (config.varianter). Visas INLINE vid sin färdighet
  // i Färdigheter-listan när noden är vald (ej topp-panel). Valet lagras i cfg.varianter[nod].
  const varDekl = config.varianter || {};

  document.getElementById('test-config-body').innerHTML = `
    <div class="header-card">
      <div class="header-eyebrow">${config.eyebrow || 'Kapitel 1 · Taluppfattning'}</div>
      <h1 class="header-title">Skapa ditt eget test</h1>
      <p class="header-sub">Här ser du <strong>hela kapitlets</strong> färdigheter, grupperade efter <strong>bokens delkapitel</strong> – samma struktur som kartan. Fäll ihop det du inte vill se, filtrera på delkapitel eller mastery-färg för att fokusera (t.ex. alla dina orange färdigheter). Provet görs på skärmen; det rättas och färgar kartan.</p>
    </div>

    ${cfg.del ? `<div class="config-filter-note">Filtrerat till delkapitlet <strong>${delNamn}</strong>. <button class="cfn-clear" id="clear-del">Visa hela kapitlet</button></div>` : ''}

    <div class="test-config-card">
      <h3>Antal uppgifter</h3>
      <p class="config-desc">Så många uppgifter (a, b, c …) att svara på – de grupperas i frågor.</p>
      <div class="config-options" id="config-antal">
        ${[3,6,10,14].map(n => `
          <button class="config-option ${cfg.antal===n?'is-selected':''}" data-antal="${n}">
            ${n} uppgifter
          </button>
        `).join('')}
      </div>
    </div>

    <div class="test-config-card">
      <h3>Typ av frågor</h3>
      <p class="config-desc">Snabbfrågor är räkning och begrepp. Problemlösning kräver att man tänker längre.</p>
      <div class="config-options" id="config-typ">
        <button class="config-option ${cfg.typ==='snabb'?'is-selected':''}" data-typ="snabb">
          Bara snabbfrågor
        </button>
        <button class="config-option ${cfg.typ==='snabb-och-problem'?'is-selected':''}" data-typ="snabb-och-problem">
          Snabbfrågor + problem
        </button>
      </div>
    </div>

    <div class="test-config-card">
      <h3>Visa färger</h3>
      <p class="config-desc">Välj vilka mastery-färger som ska förväljas – som på kartan. T.ex. bara orange (halvlärt) eller allt utom grönt. Verkar över hela kapitlet.</p>
      <div class="config-options" id="config-farg">
        ${FARG_INFO.map((f,i) => `
          <button class="config-option ${cfg.fargFilter.includes(i)?'is-selected':''}" data-farg="${i}">
            <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${f.bg};margin-right:7px;vertical-align:-1px;"></span>${f.namn}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="test-config-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <h3 style="margin:0;">Färdigheter</h3>
        <button class="cfn-clear" id="toggle-all-groups">${cfg.collapsed.length >= delkapitel.length ? 'Fäll ut alla' : 'Fäll ihop alla'}</button>
      </div>
      <p class="config-desc">Grupperat efter <strong>bokens delkapitel</strong> – samma struktur som kartan. Färgprickar visar hur långt du kommit; färdigheter utan test-generator är märkta "byggs".</p>
      <div id="config-grupper">
        ${delkapitel.map(d => {
          const dRader = [].concat.apply([], d.undergrupper.map(u => u.rader));
          const dByggbara = dRader.filter(r => r.byggbar);
          const dValda = dRader.filter(r => valda.includes(r.node));
          const collapsed = cfg.collapsed.includes(d.del);
          return `
            <div class="config-group ${collapsed?'is-collapsed':''}">
              <div class="config-group-head" data-del="${d.del}">
                <span class="cg-chev">${collapsed?'▸':'▾'}</span>
                <span class="cg-titel"><span class="cg-delnr">Del ${d.del.replace(/^.*?(\d+)$/, '$1')}</span> ${d.titel}</span>
                <span class="cg-meta">${dByggbara.length ? `${dValda.length}/${dByggbara.length} valda` : 'byggs'}</span>
              </div>
              <div class="config-group-body">
                ${d.undergrupper.map(u => `
                  <div class="cg-subhead">${u.namn}</div>
                  ${u.rader.map(f => {
                    const checked = valda.includes(f.node);
                    const dimmed = f.byggbar && !checked && cfg.fargFilter.length && !cfg.fargFilter.includes(f.farg);
                    const dot = f.byggbar
                      ? `<span class="cb-dot" style="background:${FARG_INFO[f.farg].bg};" title="${FARG_INFO[f.farg].namn}"></span>`
                      : `<span class="cb-dot" style="background:transparent;border-style:dashed;box-shadow:none;"></span>`;
                    const vdek = varDekl[f.node];
                    const variantInline = (vdek && checked && vdek.alternativ && vdek.alternativ.length) ? `
                      <div class="config-variant-inline">
                        <span class="cvi-label">${vdek.titel}</span>
                        <div class="config-options config-variant" data-node="${f.node}">
                          ${vdek.alternativ.map(a => `<button class="config-option ${(cfg.varianter[f.node]||vdek.alternativ[0].key)===a.key?'is-selected':''}" data-vkey="${a.key}">${a.label}</button>`).join('')}
                        </div>
                      </div>` : '';
                    return `
                      <div class="config-checkbox ${checked?'is-checked':''} ${!f.byggbar?'is-disabled':''} ${dimmed?'is-dimmed':''}" data-node="${f.node}" ${!f.byggbar?'title="Byggs – ingen test-generator ännu"':''}>
                        ${dot}
                        <div class="cb-text">${f.etikett}${f.formaga?`<span class="cb-sub">${f.formaga}</span>`:''}${!f.byggbar?'<span class="cb-stub">byggs</span>':''}</div>
                        <div class="cb-square">${checked?'✓':''}</div>
                      </div>
                      ${variantInline}
                    `;
                  }).join('')}
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="config-summary">
      Du får <strong>${cfg.antal} uppgifter</strong>${cfg.typ==='snabb-och-problem'?` (${numSnabb} snabb + ${numProblem} problem)`:''} från <strong>${valda.length}</strong> ${valda.length===1?'vald färdighet':'valda färdigheter'}${delNamn?` i ${delNamn.toLowerCase()}`:' i kapitlet'}.
    </div>

    <div style="text-align:center;margin-top:18px;">
      <button class="btn primary" id="generate-test-btn" ${valda.length===0?'disabled':''}>Skapa test -></button>
    </div>
  `;

  document.querySelectorAll('#config-antal .config-option').forEach(btn => {
    btn.onclick = () => { cfg.antal = parseInt(btn.dataset.antal); renderTestConfig(); };
  });
  document.querySelectorAll('#config-typ .config-option').forEach(btn => {
    btn.onclick = () => { cfg.typ = btn.dataset.typ; renderTestConfig(); };
  });
  // Färg-chip: toggla färgen och HÄRLED urvalet på nytt (nodes=null → synk vid nästa render).
  document.querySelectorAll('#config-farg .config-option').forEach(btn => {
    btn.onclick = () => {
      const i = parseInt(btn.dataset.farg);
      if(cfg.fargFilter.includes(i)) cfg.fargFilter = cfg.fargFilter.filter(x => x !== i);
      else cfg.fargFilter = cfg.fargFilter.concat(i);
      cfg.nodes = null; // härled om ur filtret
      renderTestConfig();
    };
  });
  // Variant-chip: lagra valet för noden (skickas till dess generator i generateTest).
  document.querySelectorAll('#test-config-body .config-variant .config-option').forEach(btn => {
    btn.onclick = () => {
      const wrap = btn.closest('.config-variant');
      cfg.varianter = Object.assign({}, cfg.varianter, { [wrap.dataset.node]: btn.dataset.vkey });
      renderTestConfig();
    };
  });
  // Gruppuvud: fäll ihop / ut delkapitlet.
  document.querySelectorAll('#config-grupper .config-group-head').forEach(head => {
    head.onclick = () => {
      const del = head.dataset.del;
      if(cfg.collapsed.includes(del)) cfg.collapsed = cfg.collapsed.filter(x => x !== del);
      else cfg.collapsed = cfg.collapsed.concat(del);
      renderTestConfig();
    };
  });
  const toggleAll = document.getElementById('toggle-all-groups');
  if(toggleAll) toggleAll.onclick = () => {
    cfg.collapsed = cfg.collapsed.length >= delkapitel.length ? [] : delkapitel.map(d => d.del);
    renderTestConfig();
  };
  const clearDel = document.getElementById('clear-del');
  if(clearDel) clearDel.onclick = () => { cfg.del = null; cfg.nodes = null; renderTestConfig(); };
  // Färdighet-checkbox: manuell finjustering (byggbar = klickbar), lämnar filtret orört.
  document.querySelectorAll('#config-grupper .config-checkbox').forEach(cb => {
    cb.onclick = () => {
      if(cb.classList.contains('is-disabled')) return;
      const node = cb.dataset.node;
      const cur = cfg.nodes || [];
      cfg.nodes = cur.includes(node) ? cur.filter(x => x !== node) : cur.concat(node);
      renderTestConfig();
    };
  });
  document.getElementById('generate-test-btn').onclick = () => {
    if((cfg.nodes || []).length === 0) return;
    cfg.coverage = false;   // skapa-eget: respektera valt antal (ingen coverage-seedning) → byte-identiskt
    const questions = generateTest(cfg);
    state.test = {
      questions,
      answers: {},
      currentIdx: -1, // -1 = översikt
      startedAt: Date.now()
    };
    navTo('test-take');
  };

  showView('test-config');
  updateTutorContext();
}

function renderTestTake(){
  if(!state.test) { navTo('test-config'); return; }
  const t = state.test;
  // Färdigt test har inga inställningar → göm provbyggarens "Tillbaka till inställningar".
  const takeBack = document.getElementById('test-take-back');
  // FAS 3: i embed-läge (testet inbäddat i delkapitlets Test-panel) sköter parent-sidans flikrad +
  // "← Testlista" navigeringen → göm testets egen tillbaka-länk (den skulle nästla delkapitel-sidan).
  var _embed = !!(document.body && document.body.classList.contains('embed'));
  if(takeBack){
    if(_embed){ takeBack.style.display = 'none'; }
    else {
    // Färdigt test har inga inställningar. Kom eleven via en retur-länk (delkapitel-sidan) → visa
    // "tillbaka dit" i st.f. att gömma knappen. Annars (byggt i ramen) göms den som förr.
    var _ret = t.fardigt && t.fardigt.retur;
    if(_ret){
      takeBack.style.display = '';
      takeBack.setAttribute('href', _ret);
      if(t.fardigt.returTxt) takeBack.textContent = t.fardigt.returTxt;
      takeBack.onclick = null;   // låt <a href> navigera normalt tillbaka till delkapitlet
    } else {
      takeBack.style.display = t.fardigt ? 'none' : '';
      takeBack.onclick = (e) => { e.preventDefault(); navTo('test-config'); };
    }
    }
  }

  const body = document.getElementById('test-take-body');

  // HELA TESTET som ETT arbetsblad — alla frågor på samma sida, i ordning. Ingen översikt, ingen
  // steg-navigering, ingen progressrad. Eleven hoppar genom att lämna en ruta tom (som på papper).
  body.innerHTML = `
    <div class="test-worksheet">
      <div class="test-ws-head">
        <h2 class="test-ws-title">Ditt test – ${t.questions.length} ${t.questions.length === 1 ? 'fråga' : 'frågor'}</h2>
        <p class="test-ws-desc">Räkna igenom hela testet. Du behöver inte svara på alla – lämna en ruta tom för att hoppa över, precis som på ett papper.</p>
      </div>
      <div class="test-ws-questions">
        ${t.questions.map(q => `
          <div class="test-take-question" data-qnum="${q.number}">
            <div class="test-take-num">Fråga ${q.number}${q.kind==='problem'?' · Problemlösning':''}</div>
            <h3 class="test-take-title">${q.title}</h3>
            <div class="test-sub-list">
              ${q.subs.map((s,i) => renderSubInput(q.number, i, s)).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="test-ws-actions">
        <button class="btn primary" id="finish-test">Klar – se resultat</button>
        <button class="btn" id="print-test">Skriv ut</button>
        ${t.fardigt ? '' : '<button class="btn subtle" id="change-cfg">Ändra inställningar</button>'}
      </div>
    </div>
  `;

  // Återställ tidigare svar (alla frågor) om eleven kommer tillbaka till testet
  t.questions.forEach(q => q.subs.forEach((s,i) => {
    const key = `q${q.number}-s${i}`;
    if(t.answers[key] !== undefined) restoreSubAnswer(q.number, i, s, t.answers[key]);
  }));

  function saveAllAnswers(){
    t.questions.forEach(q => q.subs.forEach((s,i) => {
      const key = `q${q.number}-s${i}`;
      t.answers[key] = readSubAnswer(q.number, i, s);
    }));
  }

  document.getElementById('finish-test').onclick = () => { saveAllAnswers(); navTo('test-result'); };
  document.getElementById('print-test').onclick = () => { saveAllAnswers(); window.print(); };
  const _chg = document.getElementById('change-cfg');
  if(_chg) _chg.onclick = () => { saveAllAnswers(); navTo('test-config'); };

  // Keypad — EN delad implementation (AK8_UI): fast längst ned, följer fokus, döljs för ordsvar,
  // scrollar fram den aktiva rutan. Monteras när AK8_UI finns (alla fyra ramar laddar den nu).
  if(config.rikTestUX && window.AK8_UI){
    const kpWrap = document.createElement('div');
    kpWrap.innerHTML = AK8_UI.keypadHTML({ builders:false, ops:[',', '+', '·', '/', '−'] });
    if(kpWrap.firstChild){
      body.appendChild(kpWrap.firstChild); AK8_UI.bindKeypad(body);
      // Keypaden ska BARA synas när ett skriv-fält har fokus. bindKeypad döljer den för ordsvars-rutor,
      // men flervalsfrågor har inga input-fält alls → deras knappfokus triggar aldrig döljningen. Här
      // döljs keypaden så snart fokus INTE ligger på ett skrivbart fält (flerval, ingen fokus, ordsvar).
      const kp = body.querySelector('.keypad') || document.querySelector('.keypad');
      const uppdateraKeypad = function(){
        if(!kp) return;
        const af = document.activeElement;
        const skrivbar = !!(af && af.tagName === 'INPUT' && !af.matches('[data-nokeypad]') && body.contains(af));
        kp.classList.toggle('keypad-hidden', !skrivbar);
      };
      body.addEventListener('focusin', uppdateraKeypad);
      body.addEventListener('focusout', function(){ setTimeout(uppdateraKeypad, 0); });
      uppdateraKeypad();   // initialt dold tills ett skriv-fält fokuseras
    }
  }

  showView('test-take');
}

function renderTestResult(){
  if(!state.test) { navTo('test-config'); return; }
  const t = state.test;
  const body = document.getElementById('test-result-body');

  // Grade alla
  let correctCount = 0, wrongCount = 0, skippedCount = 0;
  const graded = t.questions.map(q => {
    const subResults = q.subs.map((s,i) => {
      const key = `q${q.number}-s${i}`;
      const result = gradeSub(s, t.answers[key]);
      if(result.status === 'correct') correctCount++;
      else if(result.status === 'wrong') wrongCount++;
      else skippedCount++;
      // LOGGA per nod → mastery-matrisen (SAMMA hook som drillarna via GEN_NOD) → färgar kartan.
      // En gång per prov (t.logged), bara försökta uppgifter (skippade loggas ej). Elev-lokalt, inget nät.
      // STORE-BESLUT (talform-familj FAS 3): bråk↔decimal-noderna (bd-*) är k1-hemvist — BÅDA ytorna läser
      // dem ur k1-loggen (karta union-merge + självskattning evidensK1). Deras evidens loggas därför till
      // k1-storen (window.Mastery), inte ram-storen. Samma loggStore:'k1'-princip som åk9 akr9-varianten.
      // Övriga noder → resolveMastery() (ram-storen) som förr → byte-identiskt. Targeted per nod, ej delatMed-överhaul.
      if(!t.logged && result.status !== 'skipped' && GEN_NOD[q.generator]){
        var _nod = GEN_NOD[q.generator];
        var _mast = (/^bd-/.test(_nod) && window.Mastery && window.Mastery.loggaForsok) ? window.Mastery : resolveMastery();
        if(_mast && _mast.loggaForsok) _mast.loggaForsok(_nod, result.status === 'correct' ? 'ratt' : 'fel');
      }
      return {sub: s, result, key};
    });
    return {q, subResults};
  });
  t.logged = true;   // provet loggas en gång; om-rendering av resultatet dubbelloggar inte

  const totalSubs = correctCount + wrongCount + skippedCount;
  const pct = totalSubs > 0 ? Math.round(correctCount / totalSubs * 100) : 0;

  // FAS 2: nästa test i delkapitlet (bara om resultatet kom från ett färdigt test med känt del+nr).
  // null när man är på det SISTA testet → ingen "Nästa test"-knapp (retur leder tillbaka till översikten).
  const nastaT = (t.fardigt && t.fardigt.del && t.fardigt.nr && config.nastaTest) ? config.nastaTest(t.fardigt.del, t.fardigt.nr) : null;
  // FAS 3: i embed (inbäddat test) navigerar parent-flikraden/"← Testlista" → göm testets egen retur-knapp.
  const _embedR = !!(document.body && document.body.classList.contains('embed'));

  // Hitta vilka generatorer som hade fel/överhoppade för föreläsningstips
  const weakGens = new Set();
  graded.forEach(({q, subResults}) => {
    if(subResults.some(sr => sr.result.status !== 'correct')){
      weakGens.add(q.generator);
    }
  });

  let emoji, title, msg;
  if(totalSubs === 0){
    emoji = '🤷'; title = 'Inget besvarat'; msg = 'Du hoppade över alla frågor. Försök igen!';
  } else if(pct === 100){
    emoji = '🌟'; title = 'Alla rätt!'; msg = 'Helt felfritt – imponerande jobb!';
  } else if(pct >= 80){
    emoji = '🎉'; title = 'Riktigt bra!'; msg = `Du klarade ${correctCount} av ${totalSubs} deluppgifter. Nästan i mål.`;
  } else if(pct >= 60){
    emoji = '👍'; title = 'Bra jobbat!'; msg = `${correctCount} av ${totalSubs} rätt. Lite mer träning på det du missade.`;
  } else if(pct >= 40){
    emoji = '💪'; title = 'På väg!'; msg = `${correctCount} av ${totalSubs} rätt. Titta gärna på förklaringarna nedan.`;
  } else {
    emoji = '🌱'; title = 'Bra att du försökte'; msg = `${correctCount} av ${totalSubs} rätt. Det här är ett område att jobba lite mer på.`;
  }

  body.innerHTML = `
    <div class="test-result-header">
      <div class="test-result-emoji">${emoji}</div>
      <h2 class="test-result-title">${title}</h2>
      <div class="test-result-score">${correctCount} / ${totalSubs}</div>
      <p class="test-result-msg">${msg}</p>
    </div>

    ${graded.map(({q, subResults}) => {
      const hasWrong = subResults.some(sr => sr.result.status === 'wrong' || sr.result.status === 'skipped');
      const tip = hasWrong ? FORELASNING_TIPS[q.generator] : null;

      return `
        <div class="test-review-card">
          <div class="test-review-q-num">Fråga ${q.number}${q.kind==='problem'?' · Problem':''}</div>
          <h3 class="test-review-q-title">${q.title}</h3>
          ${subResults.map(sr => renderReviewSub(sr)).join('')}
          ${tip ? `
            <div class="test-review-suggestion">
              💡 Titta gärna på <a href="${tip.url}" target="_blank">${tip.titel}</a> för att repetera.
            </div>
          ` : ''}
        </div>
      `;
    }).join('')}

    <div class="test-result-actions">
      ${t.fardigt ? `
        ${nastaT ? `<button class="btn primary" id="nasta-test">Nästa test: ${nastaT.titel} →</button>` : ''}
        <button class="btn${nastaT ? '' : ' primary'}" id="new-test">Gör ett nytt test</button>
        ${t.fardigt.harderTest ? '<button class="btn" id="level2-test">Test nivå 2</button>' : ''}
        ${(t.fardigt.retur && !_embedR) ? `<button class="btn subtle" id="retur-test">${t.fardigt.returTxt || '← Tillbaka'}</button>` : ''}
      ` : `
        <button class="btn primary" id="retry-test">Gör om samma test</button>
        <button class="btn" id="new-test">Nytt test</button>
        <button class="btn" onclick="window.print()">Skriv ut resultatet</button>
        <button class="btn subtle" onclick="navTo('kapitel')">Tillbaka till kapitlet</button>
      `}
    </div>
  `;

  // Färdigt test: ingen "Gör om samma"/skapa-eget — bara nytt färdigt test (+ ev. nivå 2 senare).
  const retryBtn = document.getElementById('retry-test');
  if(retryBtn) retryBtn.onclick = () => {
    t.answers = {};
    t.currentIdx = -1;
    navTo('test-take');
  };
  document.getElementById('new-test').onclick = () => {
    // Färdigt test → generera ett NYTT färdigt test för samma delkapitel (ej provbyggar-configen).
    if(t.fardigt){ byggFardigt(t.fardigt); return; }
    state.test = null;
    navTo('test-config');
  };
  const lvl2Btn = document.getElementById('level2-test');
  if(lvl2Btn) lvl2Btn.onclick = () => { if(t.fardigt && t.fardigt.harderTest) byggFardigt(t.fardigt.harderTest); };
  // Färdigt test med retur: "tillbaka till testsidan" → välj ett annat test (i st.f. att fastna i ramens
  // kapitel-vy, som är sjuans). Samma retur som take-back.
  const returBtn = document.getElementById('retur-test');
  if(returBtn) returBtn.onclick = () => { window.location.href = t.fardigt.retur; };
  // FAS 2: Nästa test → deeplink till nästa i delkapitlet (samma ram, samma retur, ev. embed bevaras).
  const nastaBtn = document.getElementById('nasta-test');
  if(nastaBtn) nastaBtn.onclick = () => {
    const f = t.fardigt;
    let url = location.pathname + '?view=test-fardigt&del=' + encodeURIComponent(f.del) + '&test=' + (f.nr + 1);
    if(f.retur) url += '&retur=' + encodeURIComponent(f.retur) + '&retur_txt=' + encodeURIComponent(f.returTxt || '← Tillbaka');
    if(/[?&]embed=1\b/.test(location.search)) url += '&embed=1';
    window.location.href = url;
  };

  // Konfetti vid ALLA rätt (åttan, config.rikTestUX) — samma belöning som drillarna.
  if(config.rikTestUX && totalSubs > 0 && pct === 100) visaKonfetti();

  showView('test-result');
  updateTutorContext();
}

    // ── NY additiv metod: bygg ett FÖRVALT (färdigt) test och gå DIREKT till take. Opåkallad av
    //    k1/k2 (de använder bara config-UI:t "Skapa test") → deras beteende är byte-identiskt.
    //    Rör INTE generering/rättning — återanvänder generateTest + EXAKT samma state.test-form
    //    som generate-test-btn (rad 937-944). Djup kan styras via opts.varianter (befintlig väg). ──
    function byggFardigt(o){
      o = o || {};
      var cfg = state.testConfig;
      cfg.nodes = (o.nodes || []).slice();
      cfg.antal = o.antal || 12;
      cfg.typ = o.typ || 'snabb';
      cfg.coverage = true;   // färdigt test: seeda ALLA valda noders typer → speglar öva-bladet fullt
      cfg.gens = o.gens ? o.gens.slice() : null;   // träningens ordning (generatornamn) — se generateTest
      if(o.varianter) cfg.varianter = o.varianter;
      // FAS 4 — seedad verifiering: seed → deterministisk generering (Math.random ersätts bara här,
      // återställs direkt). Verifierings-krok; utan seed exakt som förr. Seed:en stashas EJ → elevens
      // "Nytt test" använder native slump.
      var questions;
      if(o.seed != null){ var _mr = Math.random; Math.random = mulberry32(o.seed); try { questions = generateTest(cfg); } finally { Math.random = _mr; } }
      else { questions = generateTest(cfg); }
      // fardigt-params stashas på provet → resultat-vyns "Nytt test" genererar ett NYTT färdigt test
      // för SAMMA delkapitel (samma noder, nya tal), inte provbyggar-configen.
      state.test = { questions: questions, answers: {}, currentIdx: -1, startedAt: Date.now(),
        fardigt: { nodes: cfg.nodes.slice(), gens: cfg.gens, antal: cfg.antal, typ: cfg.typ, varianter: o.varianter || null,
          retur: o.retur || null, returTxt: o.returTxt || null,
          del: o.del || null, nr: o.nr || null } };   // FAS 2: delkapitel + testnummer → resultatvyns "Nästa test"
      navTo('test-take');
      return questions.reduce(function(s, q){ return s + q.subs.length; }, 0);   // antal svarbara items
    }

    return {
      render: { config: renderTestConfig, take: renderTestTake, result: renderTestResult },
      setDel: function(d){ state.testConfig.del = d; state.testConfig.nodes = null; state.testConfig.collapsed = null; state.testConfig._preselectDel = !!d; },
      byggFardigt: byggFardigt,
      state: state
    };
  }

  window.ProvbyggarMotor = {
    montera: montera,
    gen: { numeric: testNumericGen, flerval: testFlervalGen, product: testProductGen, brak: testBrakGen, mellanled: testMellanledGen, mellanledNum: testMellanledNumGen, gp: testGpGen, poly: testPolyGen },
    // REPETITIONSPROVET (Joachim 2026-12-05) rättar med provbyggarens rättning: samma gradeSub och isPrime, exporterade.
    // Additivt — provbyggarens egna sidor anropar dem som förut.
    gradeSub: gradeSub,
    isPrime: isPrime
  };
})();
