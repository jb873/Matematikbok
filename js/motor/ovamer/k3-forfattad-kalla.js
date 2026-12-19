/* k3-forfattad-kalla.js — RAMENS FÖRFATTADE KÄLLA (order 2026-11-19). Laddas SIST i ak7-k3-ram.html.

   ADDITIV: utan ?bank= i adressen gör filen INGENTING — ramens generatordrillar (?ko=&formaga=), översikten,
   provbyggaren och de färdiga testen går exakt som förut. Ingen rad i ovamer-k3.js ändras.

   VAD DEN GÖR: ett karta-löv kan deklarera en FÖRFATTAD BANK i stället för en generator
   (bank: '<källa>:<referens>', t.ex. 'prob-ak7:instruktion/1'). Kartan länkar då hit med ?bank=…, och
   drillen serverar ur banken:
     - banken per variant = de författade instanserna, en per blad (Blad A, B, C, D — samma position på
       bladet = samma variant). Ordningen är A → B → C → D.
     - "Nytt blad" = nästa bokstav (takregeln i författad form: samma band, nya tal).
     - EFTER D (order 2026-11-20): källan ger fler blad inom bandet (källans nasta(i); för problemlösningen
       gen-prob-ak7.js — exemplens meningar med nya tal, aldrig svårare). Ger källan inget blad till
       (variant som inte bär) visas knappen inte — inget dåligt blad serveras.
     - Horisonten: källan bär sin årskurs; över ramens årskurs serveras inget (översikten visas i stället).

   RENDERINGEN ÄR UPPGIFTSSIDANS: källan ritar med sin egen bladkomponent (för problemlösningen
   ProbBankAk7.rita → ProbBlad/ProbBlad2.render) och rättar med ProbRattare. Ingen ny problem-visare här.
   Källans filer laddas FÖRST NÄR en bank efterfrågas — ramen bär dem inte annars.

   En källa registreras i KALLOR nedan: vilka filer den behöver och hur instanserna hämtas. */
(function(){
  'use strict';
  /* REGISTRET DELAS (Joachim 2026-11-24): metodträningens drill öppnas som en egen sida med uppgiftssidans upplägg
     (js/motor/arbetsyta/drill.html). Den sidan använder samma källor härifrån (window.ForfattadKalla) och sätter
     window.FK_EGEN_SIDA före laddningen, så att ramens bankläge nedan inte körs där. Sökvägarna är från sajtens rot.
     Per källa, för drillsidan: krav = filer ramen redan bär men en egen sida måste ladda; delkapitel = sidan
     Tillbaka och brödsmulan leder till; knapprader = bladkomponentens knapprad (Arbetsyta.placera); arbetsyta(b) =
     bladet i uppgiftssidans form. */
  var KALLOR = {
    // Problemlösning åk7 (js/motor/problemlosning/prob-bank-ak7.js): referens '<typ>/<variant>'
    'prob-ak7': {
      css: ['js/motor/keypad.css', 'js/motor/problemlosning/prob-blad.css'],
      skript: ['js/motor/ekvationer-balans/ekv-parser.js', 'js/motor/ekvationer-balans/ekv-kedja.js',
               'js/motor/problemlosning/prob-modell.js', 'js/motor/problemlosning/prob-rattare.js',
               'js/motor/problemlosning/gen-prob-ak7.js',   // behöver GEN_AK8_ALG1 (ramen laddar gen-ak8-alg1.js)
               'js/motor/problemlosning/prob-blad.js', 'js/motor/problemlosning/prob-blad2.js',
               'js/motor/problemlosning/prob-bank-ak7.js'],
      hamta: function(ref){ return window.ProbBankAk7 && window.ProbBankAk7.drillKalla(ref); },
      knappsats: function(){ return window.ProbBankAk7 && window.ProbBankAk7.knappsats(); },
      krav: ['js/motor/blad/ak8-blad-ui.js', 'js/motor/figur/svg-algebrafigur.js', 'js/data/band-ak8-alg1.js', 'js/motor/blad/gen-ak8-alg1.js'],
      delkapitel: { namn: 'Problemlösning', adress: 'ak7/k3/d5-problemlosning-nyformat/index.html', arskurs: 7, kapitel: 3 },
      knapprader: '.nf-yta .prob-kort .actions',
      // Uppgiftssidans form (som d5:s uppgift.html): "1." på frågans rad och arbetsytans rutor.
      arbetsyta: function(b){ var c = {}; Object.keys(b || {}).forEach(function(k){ c[k] = b[k]; }); c.numrering = 'tal'; c.arbetsyta = true; return c; }
    },
    /* Del 1 Algebraiska uttryck åk7, metodträningens banker (js/motor/blad/blad-k3-d1-metod.js, Joachim 2026-11-24):
       referens = lövet ('T1' … 'R6'). Ritas med bladkärnan (bygg_blad) — samma komponent och samma uppgiftstyper som
       bladen; kärnan monterar sin egen delade knappsats. Stilen är uppgiftssidans (kanon + kärnans typfiler) med
       uppgiftssidans färger, som ramen saknar; den laddas bara i det här bankläget. Mastery: k3-storen och, för
       prioriteringsregeln, k1-storen (mastery.js). */
    'k3d1': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/blad/karna-b-talfoljd.css', 'js/motor/blad/tecken.css', 'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d1-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      // nya-tal.js: räknelöven R1, R3–R5 har nya tal efter banken (kroken nedan; Joachim 2026-11-26).
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/blad/blad-k3-d1-typer.js', 'js/motor/ovamer/nya-tal.js',
               'js/motor/blad/blad-k3-d1-metod.js'],
      hamta: function(ref){ return window.BLAD_K3_D1_METOD && window.BLAD_K3_D1_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/alg-brak.js', 'js/motor/blad/ak8-blad-ui.js', 'js/motor/figur/svg-algebrafigur.js'],
      delkapitel: { namn: 'Algebraiska uttryck', adress: 'ak7/k3/d1-algebraiska-uttryck-nyformat/index.html', arskurs: 7, kapitel: 3 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'          // källans rita lägger själv bladet i en ny .ovn-wrap per blad
    },
    /* Del 3 Förenkla uttryck åk7, metodträningens banker (js/motor/blad/blad-k3-d3-metod.js, Joachim 2026-11-25): referens
       = lövet ('P1' … 'P7', och grenarna 1–4). Byggd som k3d1: banken i en fil, ritad med bladkärnan och d3:s uppgiftstyper
       (blad-k3-d3-typer.js, samma som bladen). Räknelöven har nya tal efter banken (nya-tal.js, se kroken nedan).
       Mastery: k3-storen och, för negativa tal, k1-storen (mastery.js). */
    'k3d3': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/blad/karna-b-talfoljd.css', 'js/motor/blad/tecken.css', 'js/motor/blad/ak8-blad-ui.css', 'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d1-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/mellanled-rattare.js', 'js/motor/figur/svg-tallinje.js',
               'js/motor/blad/blad-k3-d3-typer.js', 'js/motor/ovamer/nya-tal.js', 'js/motor/blad/blad-k3-d3-metod.js'],
      hamta: function(ref){ return window.BLAD_K3_D3_METOD && window.BLAD_K3_D3_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/alg-brak.js', 'js/motor/blad/ak8-blad-ui.js', 'js/motor/figur/svg-algebrafigur.js'],
      delkapitel: { namn: 'Förenkla uttryck', adress: 'ak7/k3/d3-forenkla-uttryck-nyformat/index.html', arskurs: 7, kapitel: 3 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 4 Procent, Del 1, metodträningens banker (js/motor/blad/blad-k4-d1-metod.js, Joachim 2026-11-26):
       referens = lövet ('B1' … 'B7', 'A1' … 'A7', 'D1' … 'D7', 'H1' … 'H7', 'F1' … 'F6', 'E1' … 'E6'; Förändringens rader ur blad-k4-d1-forandring.js, Procentenheternas ur blad-k4-d1-procentenheter.js; Andelens svarsrad ur blad-k4-d1-andelen.js, Delens stegrad ur blad-k4-d1-delen.js, Det helas spegelvända stegrad ur blad-k4-d1-hela.js). Ritas med bladkärnan och bladens byggstenar (blad-k4-d1-procent.js: formkedjan,
       figurerna). B2–B6, A1–A3, D1–D3, H1–H3 och F1–F5 har nya tal efter banken: mallen först, sedan lövets talregel (NyaTal.medTalregel, kroken nedan).
       Mastery: kapitel 4:s store (mastery-k4.js). */
    'k4d1': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/blad/ak8-blad-ui.css', 'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d1-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/mastery-k4.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/figur/svg-andel.js',
               'js/motor/figur/svg-tallinje.js', 'js/motor/ovamer/nya-tal.js', 'js/motor/blad/blad-k4-d1-procent.js',
               'js/motor/figur/svg-algebrafigur.js', 'js/motor/blad/blad-k4-d1-andelen.js', 'js/motor/blad/blad-k4-d1-delen.js',
               'js/motor/blad/blad-k4-d1-hela.js', 'js/motor/blad/blad-k4-d1-forandring.js', 'js/motor/blad/blad-k4-d1-procentenheter.js',
               'js/motor/blad/blad-k4-d1-metod.js'],
      hamta: function(ref){ return window.BLAD_K4_D1_METOD && window.BLAD_K4_D1_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/alg-brak.js', 'js/motor/blad/ak8-blad-ui.js'],
      // AVSNITTEN (Joachims beslut 2026-12-01): lövets avsnitt — B Grunder, A Andelen, D Delen, H Det hela, F Förändring
      // (avsnitt 5, 2026-12-18), E Procentenheter (avsnitt 6, 2026-12-18).
      delkapitel: function(ref){
        var a = { B: ['Grunder', 'grunder'], A: ['Andelen', 'andelen'], D: ['Delen', 'delen'], H: ['Det hela', 'det-hela'], F: ['Förändring', 'forandring'], E: ['Procentenheter', 'procentenheter'] }[String(ref || '').charAt(0)] || ['Grunder', 'grunder'];
        return { namn: a[0], adress: 'ak7/k4/' + a[1] + '/index.html', arskurs: 7, kapitel: 4 };
      },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 1 Positionssystem och talförståelse åk7, metodträningens banker (js/motor/blad/blad-k1-d1-metod.js,
       Joachim 2026-12-07): referens = lövet ('siffror-begrepp' … 'delbarhet-konstruera', ett per d1-löv i K1_TAXONOMI).
       Ritas med bladkärnan, samma radtyper som bladen (ordna, talföljd, teckenrutan, faktorparet). Löven med talregler
       har nya tal efter banken (NyaTal.medTalregel, kroken nedan). Mastery: k1-storen (mastery.js), på lövets nod. */
    'k1d1': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/blad/karna-b-talfoljd.css', 'js/motor/blad/karna-b-ordna.css', 'js/motor/blad/tecken.css', 'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d1-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js',
               'js/motor/blad/blad-k1-d1-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D1_METOD && window.BLAD_K1_D1_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Positionssystem och talförståelse', adress: 'ak7/k1/d1-positionssystem/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 2 Fyra räknesätt åk7, metodträningens bank (js/motor/blad/blad-k1-d2-metod.js, nattens order
       punkt 3, Joachim 2026-12-07): referens = lövet ('mult-metoder-faktorer'). Bladkärnans flerled, nya tal efter
       banken (NyaTal.medTalregel). Mastery: k1-storen (mastery.js), på lövets nod. */
    'k1d2': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d2-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/data/k1-taxonomi.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js',
               'js/motor/blad/blad-k1-d2-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D2_METOD && window.BLAD_K1_D2_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Fyra räknesätt', adress: 'ak7/k1/d2-fyraraknesatt/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 3 Negativa tal åk7, metodträningens bank (js/motor/blad/blad-k1-d3-metod.js, nattens order punkt 4,
       Joachim 2026-12-07): referens = lövet ('neg-begrepp-begrepp'). Bladkärnans rader som Blad 1 (lucka, ordna, talföljd,
       teckenrutan, ruta), nya tal efter filens talregler (NyaTal.medTalregel). Räknelöven länkar k3 d3:s N1–N5 (källan k3d3).
       Mastery: k1-storen (mastery.js), på lövets nod. */
    'k1d3': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/blad/karna-b-talfoljd.css', 'js/motor/blad/karna-b-ordna.css', 'js/motor/blad/tecken.css', 'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d3-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js', 'js/motor/blad/blad-k1-d3-moment.js',
               'js/motor/blad/blad-k1-d3-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D3_METOD && window.BLAD_K1_D3_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Negativa tal', adress: 'ak7/k1/d3-negativa-tal/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 4 Bråkform och decimalform åk7, metodträningens banker (js/motor/blad/blad-k1-d4-metod.js, nattens
       order punkt 5, Joachim 2026-12-07): referens = lövet ('bd-vaxla-rakna', 'bd-tillbrak-rakna', 'bd-hundra-rakna',
       'bd-forlang-rakna'). Ritas med bladkärnan b (blad-karna-b.js), som d4:s blad sedan 2026-12-08 (Joachims svar punkt 2:
       formkedjans blandade form och bråk med given nämnare). Nya tal efter filens talregler (NyaTal.medTalregel). Mastery: k1-storen (mastery.js), på lövets nod. */
    'k1d4': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d4-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js', 'js/motor/blad/blad-k1-d4-moment.js',
               'js/motor/blad/blad-k1-d4-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D4_METOD && window.BLAD_K1_D4_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Bråkform och decimalform', adress: 'ak7/k1/d4-brak-decimal/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 5 Multiplikation och division med 10, 100 och 1000 åk7, metodträningens banker
       (js/motor/blad/blad-k1-d5-metod.js, Joachim 2026-12-08): referens = lövet ('mult-pow10', 'div-pow10'). Ritas med
       bladkärnan b (blad-karna-b.js), som d5:s blad: ruta, lucka och mellanledet på värde (prioKedja). Nya tal efter filens
       talregler (NyaTal.medTalregel). Mastery: k1-storen (mastery.js), på lövets nod. */
    'k1d5': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d5-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js', 'js/motor/blad/blad-k1-d5-moment.js',
               'js/motor/blad/blad-k1-d5-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D5_METOD && window.BLAD_K1_D5_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Multiplikation och division med 10, 100 och 1000', adress: 'ak7/k1/d5-tiopotenser/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 6 Multiplikation med stora och små tal åk7, metodträningens banker (js/motor/blad/blad-k1-d6-metod.js,
       Joachim 2026-12-09): referens = lövet ('stora', 'sma', 'storasma'). Ritas med bladkärnan b (blad-karna-b.js), som
       d6:s blad: ruta, lucka och mellanledet på värde (prioKedja). Nya tal efter filens talregler (NyaTal.medTalregel).
       Mastery: k1-storen (mastery.js), på lövets nod. */
    'k1d6': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d6-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js', 'js/motor/blad/blad-k1-d6-moment.js',
               'js/motor/blad/blad-k1-d6-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D6_METOD && window.BLAD_K1_D6_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Multiplikation med stora och små tal', adress: 'ak7/k1/d6-multiplikation/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 7 Division med stora och små tal åk7, metodträningens banker (js/motor/blad/blad-k1-d7-metod.js,
       Joachim 2026-12-10): referens = lövet ('stora', 'sma', 'storasma'). Ritas med bladkärnan b (blad-karna-b.js), som
       d7:s blad: ruta, lucka, mellanledet på värde (prioKedja) och förlängningsraden (brakForl). Nya tal efter filens
       talregler (NyaTal.medTalregel); d5:s och d6:s blad laddas så att deras tal inte dras. Mastery: k1-storen. */
    'k1d7': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d7-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js', 'js/motor/blad/blad-k1-d5-moment.js',
               'js/motor/blad/blad-k1-d6-moment.js', 'js/motor/blad/blad-k1-d7-moment.js', 'js/motor/blad/blad-k1-d7-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D7_METOD && window.BLAD_K1_D7_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Division med stora och små tal', adress: 'ak7/k1/d7-division/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    },
    /* Kapitel 1 Del 8 Avrundning och överslagsräkning åk7, metodträningens banker (js/motor/blad/blad-k1-d8-metod.js,
       Joachim 2026-12-10): referens = lövet ('avrundning', 'overslag'). Ritas med bladkärnan b (blad-karna-b.js), som
       d8:s blad: avrundningsregelns ruta (formkedjan med decimaler) och överslagsraden. Nya tal efter filens talregler
       (NyaTal.medTalregel); d8:s blad och test laddas så att deras uppgifter inte dras. Mastery: k1-storen. */
    'k1d8': {
      css: ['js/motor/blad/ak7-delkapitel-kanon.css', 'js/motor/blad/ak7-k1blad-kanon.css', 'js/motor/blad/karna-b-grund.css',
            'js/motor/keypad.css'],
      stil: ':root{--navy:#0f1e2e;--navy-mid:#1a3045;--blue:#1b4b8a;--blue-lt:#2560a8;--green:#2d6a4f;'
          + "--body:'Source Serif 4',Georgia,serif;--c-rakna:#16a34a;--rod:#b23b2e;--rod-lt:#c0392b;--las:#9a9388;}"
          + ".fk-drill{--mono:'Source Serif 4',Georgia,serif;}"
          + '.fk-drill .fk-d8-blad{max-width:900px;margin:18px auto 0;padding:0 28px;}',
      skript: ['js/mastery.js', 'js/motor/blad/blad-karna-b.js', 'js/motor/ovamer/nya-tal.js',
               'js/motor/blad/blad-k1-d8-moment.js', 'js/motor/blad/blad-k1-d8-metod.js'],
      hamta: function(ref){ return window.BLAD_K1_D8_METOD && window.BLAD_K1_D8_METOD.drillKalla(ref); },
      knappsats: function(){ return document.getElementById('ovn-keypad-shared'); },
      krav: ['js/motor/blad/ak8-blad-ui.js'],
      delkapitel: { namn: 'Avrundning och överslagsräkning', adress: 'ak7/k1/d8-avrundning/index.html', arskurs: 7, kapitel: 1 },
      knapprader: '.nf-yta .ovn-kontroll-rad',
      montering: 'nf-mount'
    }
  };
  /* NYA TAL EFTER BANKEN (KONVENTIONER, METODTRÄNING; Joachim 2026-11-25): ett löv som bär `mall` (mallarna, lövets
     talregler och hur ett blad byggs) får sin nasta(i) av den delade mekanismen i js/motor/ovamer/nya-tal.js — banken
     först, sedan samma form med nya tal. Källan anger bara data; ingen källa bygger en egen generator. Ett löv utan
     `mall` (valuppgifter, ringa in, tolka, teckna, tillämpning) serverar bara sina författade uppgifter. */
  Object.keys(KALLOR).forEach(function(id){
    var K = KALLOR[id], h = K.hamta;
    // Ett löv vars mall bär talregel (procent, kapitel 4) får samma mekanism med lövets talregel (NyaTal.medTalregel).
    K.hamta = function(ref){ var k = h(ref); return (k && k.mall && !k.nasta && window.NyaTal)
      ? (k.mall.talregel ? window.NyaTal.medTalregel(k) : window.NyaTal.medNasta(k)) : k; };
  });

  /* VERSIONSMÄRKNINGEN (KONVENTIONER §2, VERSIONSMÄRKTA LÄNKAR; Joachim 2026-12-05): en fil som laddas här får sitt
     ?v=<märke> ur registret js/versionsmarken.js, som sidan laddar före den här filen. Utan registret: adressen som den är. */
  function marke(adress){ return window.Versionsmarke ? window.Versionsmarke(adress) : adress; }
  function laddaCss(href){ var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = marke(href); document.head.appendChild(l); }
  function laddaSkript(lista, klar){
    var i = 0;
    (function nasta(){
      if(i >= lista.length) return klar(true);
      var s = document.createElement('script'); s.src = marke(lista[i++]);
      s.onload = nasta; s.onerror = function(){ klar(false); };
      document.body.appendChild(s);
    })();
  }
  // 'k3d1:T1' → { kallId: 'k3d1', ref: 'T1', K: källan }
  function delaBank(bank){
    var p = String(bank || '').indexOf(':');
    var kallId = p > 0 ? bank.slice(0, p) : bank, ref = p > 0 ? bank.slice(p + 1) : '';
    return { kallId: kallId, ref: ref, K: KALLOR[kallId] || null };
  }
  window.ForfattadKalla = { KALLOR: KALLOR, delaBank: delaBank, laddaCss: laddaCss, laddaSkript: laddaSkript, marke: marke };
  if(window.FK_EGEN_SIDA) return;                     // drillsidan: registret räcker

  var q; try { q = new URLSearchParams(location.search); } catch(e){ return; }
  var bank = q.get('bank');
  if(!bank) return;                                   // ← inget bank-läge: ramen är orörd

  var ELEVENS_AR = 7;                                 // ak7-k3-ram.html är sjuans kapitel 3-ram

  // ELEVTEXT som fält (elevtext-låset ser fältnamnen). Joachim sätter ordalydelsen.
  var TEXT = { nytt: { titel: 'Nytt blad' } };

  var CSS = ''
    + '.fk-drill .prob-kort{max-width:none;margin:0;padding:6px 28px 18px;}'
    + '.fk-nytt{display:flex;justify-content:flex-start;margin:4px 28px 24px;}';

  function nar(fn){ if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  function tillOversikt(){ if(typeof window.renderOversikt === 'function') window.renderOversikt(); }
  var _b = delaBank(bank), ref = _b.ref, K = _b.K;

  nar(function(){
    if(!K){ tillOversikt(); return; }
    K.css.forEach(laddaCss);
    var st = document.createElement('style'); st.textContent = CSS + (K.stil || ''); document.head.appendChild(st);
    laddaSkript(K.skript, function(ok){
      var kalla = ok ? K.hamta(ref) : null;
      if(!kalla || !kalla.instanser || !kalla.instanser.length || kalla.arskurs > ELEVENS_AR){ tillOversikt(); return; }
      var hero = document.getElementById('hero'); if(hero) hero.style.display = 'none';
      var app = document.getElementById('app'); if(!app) return;

      var yta = document.createElement('div'); yta.className = 'fk-drill'; yta.setAttribute('data-bank', bank);
      var mount = document.createElement('div'); mount.className = 'fk-mount';
      var rad = document.createElement('div'); rad.className = 'fk-nytt';
      var nytt = document.createElement('button'); nytt.type = 'button'; nytt.className = 'btn primary'; nytt.textContent = TEXT.nytt.titel;
      nytt.setAttribute('data-action', 'nytt-blad');
      rad.appendChild(nytt); yta.appendChild(mount); yta.appendChild(rad); app.appendChild(yta);

      // Blad nr i: källans nasta(i) när den finns (fler blad efter D), annars bara de författade.
      function instans(i){ return kalla.nasta ? kalla.nasta(i) : (kalla.instanser[i] || null); }
      var start = 0, onskad = (q.get('blad') || '').toUpperCase();
      for(var s = 0; s < 60 && onskad; s++){ var x = instans(s); if(!x) break; if(x.bokstav === onskad){ start = s; break; } }
      var nu = start;
      function visa(i){
        nu = i;
        var inst = instans(i);
        kalla.rita(mount, inst.blad);
        yta.setAttribute('data-blad', inst.bokstav);
        rad.hidden = !instans(i + 1);                 // inget nästa blad → ingen knapp (inget dåligt blad)
        try { var u = new URLSearchParams(location.search); u.set('blad', inst.bokstav); history.replaceState(null, '', '?' + u.toString()); } catch(e){}
      }
      nytt.addEventListener('click', function(){ if(instans(nu + 1)){ visa(nu + 1); window.scrollTo(0, 0); } });
      visa(start);
      K.knappsats();
    });
  });
})();
