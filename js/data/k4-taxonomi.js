/* k4-taxonomi.js — PROCENT-taxonomin (maskinläsbar nodstruktur för kapitel 4, åk 7). Joachim 2026-11-26 (väg b).
   Samma form, fältnamn och konventioner som k1-, k2- och k3-taxonomi.js:
     { id, namn, parent, niva, arskursRelevans, roll, formaga, generator, begrepp, visning }
   Områden har dessutom { grupp, implemented }.

   ── OMRÅDET Procent med sex lövnoder, alla åk 7 och kärna:
        proc-tillprocent:rakna   Från bråk och decimalform till procentform   (moment 1, Blad 1–4); sedan 2026-12-22 sjuans
                                 avsnitt 1 Grunder moment 1 Tre former (order Joachim 2026-12-22, Grunder i k1-formatet)
        proc-standardbrak:rakna  Standardbråk                                 (Grunder moment 2, samma order)
        proc-formenklast:rakna   Enklaste form                                (Grunder moment 3, samma order)
        proc-hundradelar:rakna   Hundradelar                                  (Grunder moment 4, samma order)
        proc-franprocent:rakna   Från procentform till bråk och decimalform   (moment 1, Blad 5); sedan 2026-12-22 Grunder
                                 moment 5 Från procent (samma order)
        proc-hundraprocent:rakna Det hela är 100 %                            (Grunder moment 6, samma order)
        proc-andelen:rakna       Andelen                                      (moment 2, Blad 1–6); sedan 2026-12-22 sjuans
                                 avsnitt 2 moment 4 Lästal (k1-formatet, order Joachim 2026-12-22, Andelen i k1-formatet)
        proc-andelforlanga:rakna Förlänga                                     (sjuans avsnitt 2 moment 1, samma order)
        proc-andelforkorta:rakna Förkorta                                     (sjuans avsnitt 2 moment 2, samma order)
        proc-andelenklast:rakna  Enklaste form                                (sjuans avsnitt 2 moment 3, samma order)
        proc-andeljamfor:rakna   Jämföra och hitta felet                      (sjuans avsnitt 2 moment 5, samma order)
        proc-andelmr:rakna       Andelen med miniräknare                      (sjuans avsnitt 2 moment 6, F i åk 7, kärna i
                                 åk 8: åttans moment 3 länkar hit; samma order)
        proc-delenenprocent:rakna 1 %-steget                                  (sjuans avsnitt 3 Delen moment 1; order Joachim
                                 2026-12-22, Delen och Det hela i k1-formatet)
        proc-delentioprocent:rakna 10 %-steget                                (Delen moment 2, samma order)
        proc-delenbrak:rakna     Procent som bråk                             (Delen moment 3, samma order)
        proc-delen:rakna         Delen                                        (moment 3, Blad 1–6); sedan 2026-12-22 Delen
                                 moment 4 Lästal (samma order)
        proc-delenjamfor:rakna   Jämföra och hitta felet                      (Delen moment 5, samma order)
        proc-delenmr:rakna       Delen med miniräknare                        (Delen moment 6, F i åk 7, kärna i åk 8: åttans
                                 moment 3 länkar hit; samma order)
        proc-helaenprocent:rakna 1 %-steget                                   (sjuans avsnitt 4 Det hela moment 1, samma order)
        proc-helatioprocent:rakna 10 %-steget                                 (Det hela moment 2, samma order)
        proc-helabrak:rakna      Procent som bråk                             (Det hela moment 3, samma order)
        proc-hela:rakna          Det hela                                     (moment 4, Blad 1–6); sedan 2026-12-22 Det hela
                                 moment 4 Lästal (samma order)
        proc-helajamfor:rakna    Jämföra och hitta felet                      (Det hela moment 5, samma order)
        proc-helamr:rakna        Det hela med miniräknare                     (Det hela moment 6, F i åk 7, kärna i åk 8:
                                 åttans moment 3 länkar hit; samma order)
        proc-valja:metod         Välja metod                                  (delkapitel 2 Problemlösning: typvalet, Joachim 2026-11-28)
        proc-forandring:rakna    Procentuell förändring                       (avsnitt 5 Förändring, F i åk 7 och kärna i åk 8:
                                 åttans moment 4; Joachim 2026-12-18; rollen kärna som Procentenheter, efter planen
                                 procent-ak8-plan-v2, Joachim 2026-12-19); sedan 2026-12-22 sjuans avsnitt 5
                                 moment 1 Procentuell förändring (k1-formatet); namnet och begreppet "Procentuell förändring" (Joachim 2026-12-22)
        proc-nyttvarde:rakna     Nytt värde                                   (sjuans avsnitt 5 moment 2, F i åk 7, kärna i åk 8;
                                 order Joachim 2026-12-22, Förändring i k1-formatet)
        proc-overhundra:rakna    Mer än 100 %                                 (sjuans avsnitt 5 moment 3, samma order)
      och fyra lövnoder för åk 8 (Joachim 2026-12-14, Terminsprov åk 8 Procent, analysens beslut 5), efter planens
      moment 5–8 (doc/innehall/plugg-slutprov-ak8-procent-analys.md), åk 8 och kärna:
        proc-procentenheter:rakna    Procentenheter                           (moment 5, Terminsprovets bok 6; hette
                                     "Procentenheter och jämförelser" till 2026-12-21, Joachim, svar 4 efter d8e995d)
                                     också sjuans avsnitt 6 Procentenheter, F i åk 7 (ak7: fordjupning; Joachim 2026-12-18)
        proc-jamfor:rakna            Jämför med procent                       (sjuans avsnitt 6 moment 1, F i åk 7, kärna i åk 8;
                                     order Joachim 2026-12-21, Procentenheter i k1-formatet)
        proc-jamforandelar:rakna     Jämföra andelar                          (sjuans avsnitt 6 moment 3, samma order)
        proc-forandringsfaktor:rakna Förändringsfaktor                        (moment 6, bok 8)
        proc-ranta:rakna             Ränta                                    (moment 7, bok 7)
        proc-ekvationer:rakna        Procent och ekvationer                   (moment 8, bok 9)
      Löven utan innehåll än bär visning.kommer (plats utan innehåll — kartan visar dem som "kommer", inte som luckor,
      och självskattningen visar dem inte). Andelen fick sitt innehåll 2026-11-26 (moment 2), Delen och Det hela 2026-11-27 (moment 3 och 4).

   ── BYTA FORM bor HÄR, inte i k2 (Joachim 2026-11-26): procentformen utökar bråkens byta form (k2 brak-byta), men
      noderna och evidensen hör till kapitel 4. De två byta form-löven bär en delatMed-HÄNVISNING till k2:s brak-byta —
      bara en hänvisning: de loggas i kapitel 4:s store (js/mastery-k4.js, bladkärnans route 'k4'), och ingen nod
      finns i k2. Självskattningen läser delatMed bara på områden, så hänvisningen ritar inga k2-rader här.
      Ingen parallell struktur: k2-taxonomi.js pekar hit.

   Ingen generator: moment 1 är författade blad (js/motor/blad/blad-k4-d1-procent.js), som loggar per grupp. */
window.K4_TAXONOMI = {
  "noder": [

    /* ═══════════════ Del 1 · Procent ═══════════════ */
    {
      "id": "proc", "namn": "Procent", "parent": null, "niva": "omrade",
      "arskursRelevans": { "ak7": "mal" }, "roll": "karna", "formaga": null, "generator": null,
      "begrepp": "Procent som andel, byta form mellan bråk, decimalform och procentform, och andel, del och det hela.",
      "grupp": "procent", "implemented": true
    },
    {
      "id": "proc-tillprocent:rakna", "namn": "Från bråk och decimalform till procentform", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Skriv en andel i bråkform, decimalform och procentform — standardbråk, enklaste form och hundradelar.",
      "delatMed": { "kalla": "k2-taxonomi", "beskrivning": "Procentformen utökar bråkens byta form (hänvisning, loggas i k4).", "noder": ["brak-byta"] },
      "visning": null
    },
    {
      "id": "proc-standardbrak:rakna", "namn": "Standardbråk", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Standardbråken (halvor, fjärdedelar, femtedelar, tiondelar och tredjedelar) i decimalform och procentform.",
      "visning": null
    },
    {
      "id": "proc-formenklast:rakna", "namn": "Enklaste form", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Förenkla bråket till enklaste form, och skriv det sedan i decimalform och procentform.",
      "visning": null
    },
    {
      "id": "proc-hundradelar:rakna", "namn": "Hundradelar", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Förläng eller förkorta bråket till hundradelar, och skriv det sedan i decimalform och procentform.",
      "visning": null
    },
    {
      "id": "proc-franprocent:rakna", "namn": "Från procentform till bråk och decimalform", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Skriv procenten i hundradelar, i enklaste form och i decimalform; det hela är 100 %.",
      "delatMed": { "kalla": "k2-taxonomi", "beskrivning": "Procentformen utökar bråkens byta form (hänvisning, loggas i k4).", "noder": ["brak-byta"] },
      "visning": null
    },
    {
      "id": "proc-hundraprocent:rakna", "namn": "Det hela är 100 %", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Det hela är 100 %: den del som är kvar är 100 % minus den kända delen.",
      "visning": null
    },
    {
      "id": "proc-andelforlanga:rakna", "namn": "Förlänga", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Andelen som procent genom att förlänga delen/det hela till hundradelar.",
      "visning": null
    },
    {
      "id": "proc-andelforkorta:rakna", "namn": "Förkorta", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Andelen som procent genom att förkorta delen/det hela till hundradelar.",
      "visning": null
    },
    {
      "id": "proc-andelenklast:rakna", "namn": "Enklaste form", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Andelen som procent genom att förenkla delen/det hela till enklaste form först.",
      "visning": null
    },
    {
      "id": "proc-andelen:rakna", "namn": "Andelen", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Hur stor andel är delen av det hela?",
      "visning": null
    },
    {
      "id": "proc-andeljamfor:rakna", "namn": "Jämföra och hitta felet", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Jämföra andelar av olika helheter i procent, och hitta felet i en uträkning av andelen.",
      "visning": null
    },
    {
      "id": "proc-andelmr:rakna", "namn": "Andelen med miniräknare", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Andelen i procent med miniräknaren, avrundad till hela procent eller en decimal.",
      "visning": null
    },
    {
      "id": "proc-delenenprocent:rakna", "namn": "1 %-steget", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Delen genom att räkna ut 1 % av det hela och multiplicera.",
      "visning": null
    },
    {
      "id": "proc-delentioprocent:rakna", "namn": "10 %-steget", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Delen genom att räkna ut 10 % av det hela och multiplicera.",
      "visning": null
    },
    {
      "id": "proc-delenbrak:rakna", "namn": "Procent som bråk", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Delen genom att skriva procenttalet som ett bråk, eller räkna med ett steg som är ett enkelt bråk (2, 4, 5, 20, 25 eller 50 %).",
      "visning": null
    },
    {
      "id": "proc-delen:rakna", "namn": "Delen", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Hur stor är delen när andelen och det hela är kända?",
      "visning": null
    },
    {
      "id": "proc-delenjamfor:rakna", "namn": "Jämföra och hitta felet", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Jämföra delar av olika helheter, och hitta felet i en uträkning av delen.",
      "visning": null
    },
    {
      "id": "proc-delenmr:rakna", "namn": "Delen med miniräknare", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Delen med miniräknaren: procenttalet i decimalform gånger det hela, avrundat.",
      "visning": null
    },
    {
      "id": "proc-helaenprocent:rakna", "namn": "1 %-steget", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Det hela genom att räkna ut 1 % ur delen och multiplicera med 100.",
      "visning": null
    },
    {
      "id": "proc-helatioprocent:rakna", "namn": "10 %-steget", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Det hela genom att räkna ut 10 % ur delen och multiplicera med 10.",
      "visning": null
    },
    {
      "id": "proc-helabrak:rakna", "namn": "Procent som bråk", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Det hela genom ett steg som är ett enkelt bråk (20, 25 eller 50 %): steget ur delen, sedan gånger nämnaren.",
      "visning": null
    },
    {
      "id": "proc-hela:rakna", "namn": "Det hela", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Hur stort är det hela när delen och andelen är kända?",
      "visning": null
    },
    {
      "id": "proc-helajamfor:rakna", "namn": "Jämföra och hitta felet", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Jämföra helheter, och hitta felet i en uträkning av det hela.",
      "visning": null
    },
    {
      "id": "proc-helamr:rakna", "namn": "Det hela med miniräknare", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Det hela med miniräknaren: delen delad med procenttalet i decimalform, avrundat.",
      "visning": null
    },
    {
      "id": "proc-valja:metod", "namn": "Välja metod", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "METOD", "generator": null,
      "begrepp": "Avgöra om uppgiften söker andelen, delen eller det hela.",
      "visning": null
    },
    {
      "id": "proc-forandring:rakna", "namn": "Procentuell förändring", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Förändringen i procent av det ursprungliga värdet: hur många procent ett värde har ökat eller minskat.",
      "visning": null
    },
    /* ── Sjuans avsnitt 5 i k1-formatet (order Joachim 2026-12-22): ett löv per moment. Moment 1 Procentuell förändring
       behåller proc-forandring:rakna; moment 2 och 3 får nya löv, F i åk 7 och kärna i åk 8 som Förändring. ── */
    {
      "id": "proc-nyttvarde:rakna", "namn": "Nytt värde", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Det nya värdet efter en ökning eller minskning i procent, i två steg, och flera förändringar efter varandra steg för steg.",
      "visning": null
    },
    {
      "id": "proc-overhundra:rakna", "namn": "Mer än 100 %", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Andelar och förändringar över 100 %: fördubbling, tre gånger så mycket och hur många procent mer.",
      "visning": null
    },

    /* ── Åk 8 (Joachim 2026-12-14, Terminsprov åk 8 Procent, beslut 5): planens moment 5–8 ── */
    {
      "id": "proc-procentenheter:rakna", "namn": "Procentenheter", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Skillnaden mellan två procentsatser i procentenheter och i procent, och hur många procent mer eller mindre ett värde är än ett annat.",
      "visning": null
    },
    /* ── Sjuans avsnitt 6 i k1-formatet (order Joachim 2026-12-21): ett löv per moment. Moment 2 Procentenheter behåller
       proc-procentenheter:rakna; moment 1 och 3 får nya löv, F i åk 7 och kärna i åk 8 som Procentenheter. ── */
    {
      "id": "proc-jamfor:rakna", "namn": "Jämför med procent", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Hur många procent mer eller mindre ett värde är än ett annat; andelen räknas på det man jämför med.",
      "visning": null
    },
    {
      "id": "proc-jamforandelar:rakna", "namn": "Jämföra andelar", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak7": "fordjupning", "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Jämföra andelar av olika helheter med antalet, och vem som ökade mest i procentenheter och i procent.",
      "visning": null
    },
    {
      "id": "proc-forandringsfaktor:rakna", "namn": "Förändringsfaktor", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Förändringsfaktorn ur en ökning eller minskning i procent och tillbaka, upprepade förändringar och nytt eller gammalt värde med förändringsfaktorn.",
      "visning": null
    },
    {
      "id": "proc-ranta:rakna", "namn": "Ränta", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Ränta för ett år och för kortare tid, kapital med ränta, räntesatsen eller kapitalet baklänges, och ränta på ränta.",
      "visning": null
    },
    {
      "id": "proc-ekvationer:rakna", "namn": "Procent och ekvationer", "parent": "proc", "niva": "lovnod",
      "arskursRelevans": { "ak8": "mal" }, "nivamodell": "nytt", "roll": "karna", "formaga": "RAKNA", "generator": null,
      "begrepp": "Teckna och lösa en ekvation med procent: det hela, det gamla värdet före en förändring, och procent med ett fast belopp.",
      "visning": null
    }
  ]
};
