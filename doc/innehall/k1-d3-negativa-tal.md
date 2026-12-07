<!-- VERSION 2 (Joachim 2026-12-07). Ersätter k1-d3-negativa-tal.md (v1), som finns kvar. Facit oförändrat och kontrollerat av ramverkschatten (128 räkneuppgifter, inga fel).
ÄNDRINGAR MOT v1, enligt beslutet om avsnitt 4:
1. Titlar och intron tas bort, men introts regler står kvar som metodrubriker i den sorterade starten, formulerade som påståenden. M1 Blad 3A/3B uppgift 2: "Att subtrahera ett negativt tal är samma sak som att addera". M2 Blad 1A/1B och 2A/2B uppgift 1: "Multiplikation. Lika tecken ger plus. Olika tecken ger minus.", uppgift 2: "Division. Lika tecken ger plus. Olika tecken ger minus." Bara på metodbladen, inte på lästalsbladen (M1 Blad 4, M2 Blad 3) eller bladen med ökad svårighet (M1 Blad 5, M2 Blad 4).
2–3. Ja, som i v1.
4. Nej: decimalgruppen i Fördjupning 2 (M2 Blad 2A/2B uppgift 4) får lövet neg-rakna:multdiv och loggar dit.
PLACERING: doc/innehall/k1-d3-negativa-tal.md -->

<!-- KÄLLA: innehållschatten (Joachim 2026-12-07), ordern "Kapitel 1 åk 7 till nytt format, innehållet", delkapitel d3. Facit, flervalen och A mot B kontrollerade med skript (se avsnitt 7). PLACERING: doc/innehall/k1-d3-negativa-tal.md -->

# Kapitel 1 åk 7 – d3 Negativa tal, nytt format

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d3), dagens blad i `js/motor/blad/blad-k1-d3.js` (Begrepp, Räkna, Räkna vidare, Fördjupning 1 och 2, BLAD_TEST) och analyserna av de fotade sjuanböckerna. Bara två böcker har negativa tal i sjuans taluppfattningskapitel: HH Matematik X (1.2 Hela tal) och RR Favorit (avsnitt 6–12). JJ Prio har två tal i förbigående (11c, 15b). KK, MM, NN, GG, II, OO, PP, LL och QQ har inga.

Bokkoder som i d1 och d2. Beteckningar: [k1 Vidare g2] = dagens blad Räkna vidare, grupp 2; ‹neg-rakna:addsub› = lövet. "____" är en ruta, "__" en lucka i meningen. Hakparentesen och lövet visas inte för eleven.

---

## 1 Analys av böckerna

### Negativa tal

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| N1 | Motsatta tal, förenkla förtecken (−(−4)) | RR 7:1, 7:2, 7:3, 7:5, 7:6, 7:7, 7:8, 7:13, 7:14, 7:15 | 10 | skriv tal |
| N2 | Ordna heltal och temperaturer, vilket tal är störst | HH 32; RR 6:6, 6:7, 6:18 | 4 | skriv tal |
| N3 | Välj tecken < eller > (även med uttryck) | HH 31, 40, 50; JJ 11c | 4 | välj tecken |
| N4 | Avläs tal på tallinjen med negativa tal | RR 6:2, 6:4, 6:5, 6:15; HH 33, 42 | 6 | figur → skriv tal |
| N5 | Talföljd med negativa tal | HH 36, 45; RR 6:9 | 3 | lucka |
| N6 | Minsta positiva och största negativa heltalet, positiva och negativa tal | RR 6:3, 6:16, 6:17 | 3 | skriv tal / välj |
| N7 | Talet mitt emellan, punkt på tallinjen | HH T1.2A, 48 | 2 | skriv tal |
| N8 | Addera och subtrahera med negativt svar | HH 35, 43, 49; RR 8:4, 8:5, 8:6, 8:7, 9:2, 9:3, 9:4, 10:1, 10:13, 10:14 | 13 | skriv tal |
| N9 | Addera och subtrahera ett negativt tal (3 + (−4), −7 − (−9)), kedjor | RR 9:5, 9:6, 9:7, 9:10–9:13, 10:2, 10:3, 10:4, 10:5, 10:15, 10:16 | 10 | skriv tal |
| N10 | Talet som är x större eller mindre än ett negativt tal | RR 8:9, 8:18 | 2 | skriv tal |
| N11 | Saknat tal (2 − ? = −1, ? + 3 − 9 = −5) | HH 37, 52; RR 8:11, 9:9, 10:9, 10:10, 10:17, 10:22 | 8 | lucka |
| N12 | Lästal: temperatur, hiss, höjdskillnad | HH 34, 41, 46, 47, 51, 53, 54; RR 6:8, 10:6, 10:7, 10:8, 10:18 | 12 | skriv tal |
| N13 | Temperaturtabell att fylla i | HH 39, 47, 51 | 3 | fyll i tabell |
| N14 | Vem har rätt, förklara hur någon räknar (alla heltal är naturliga tal, Elise via 0) | HH 38, 44; RR 6:14 | 3 | välj + fritext |
| N15 | Två tal med given summa och differens | RR 8:12 | 1 | öppen |
| N16 | Beräkningar i cirkelmodell (röda och blå), vilken beräkning visar tallinjen | RR 6:1, 8:1, 8:2, 8:3, 9:1; HH 33, 42 | 7 | figur → skriv uttryck |
| N17 | Alla heltal x som uppfyller villkoret (2 < x ≤ 7), olikheter med bokstäver | RR 6:10, 6:11, 6:12, 6:13, 6:14, 6:19, 6:20, 6:21; RR 10:11, 10:19, 10:20 | 11 | skriv tal / öppen |
| N18 | Additionspyramid, magisk kvadrat, rutnät med summan noll | RR 8:22, 8:R, 10:R; HH 55, 57 | 5 | fyll i figur |
| N19 | Summor som 1 − 2 + 3 − … − 100, SEND + MORE, kryptaritmer | RR 8:19, 8:20, 9:R, 10:12, 12:R | 5 | skriv tal |
| N20 | Aritmetisk talföljd (5:e är 8, 10:e är 33) | HH 56 | 1 | skriv tal |

### Multiplikation och division med negativa tal (F i åk 7)

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| F1 | Multiplicera med negativa tal, upprepad addition | RR 11:1, 11:2, 11:3, 11:13, 11:14, 11:15 | 6 | skriv tal |
| F2 | Dividera med negativa tal (bråkstreck och /) | RR 12:1, 12:2, 12:3–12:7, 12:9, 12:16–12:19 | 5 | skriv tal |
| F3 | Flera faktorer, tecknet av antalet negativa, (−1) · (−1) · … | RR 11:5, 11:6, 11:12, 11:16, 11:17, 11:19, 11:20 | 7 | skriv tal / välj |
| F4 | Prioriteringsregeln med negativa tal | RR 14:6; HH VM (prioritering med negativt) | 2 | skriv tal |
| F5 | Saknad faktor, täljare eller nämnare (4 · x = −24, x/2 = 12) | RR 11:10, 11:11, 11:18, 12:14, 12:21 | 5 | lucka |
| F6 | Lästal (dykare dubbelt så djupt, temperatur som sjunker) | RR 11:7, 11:8, 12:10 | 3 | skriv tal |
| F7 | Teckenregeln i ord, skriv uttrycket ur ord | RR 12:8, 12:12, 12:13, 12:20 | 4 | fritext / skriv uttryck |
| F8 | Multiplikationstabell och produktpyramid med negativa tal, fyra produkter med givet värde | RR 11:4, 11:9, 11:21, 11:R, 12:11, 12:15 | 6 | fyll i tabell / öppen |
| F9 | Negativ bas och potenser ((−9)² eller −9²) | RR 13:10, 13:14, 13:15, 13:19 | 4 | skriv tal / välj |
| F10 | Division med 0 (35/0) | RR 12:5 | 1 | skriv tal |

## 2 Täckning

### 2.1 Böckernas typer

**Negativa tal**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| N1 | Motsatta tal, förenkla förtecken (−(−4)) | M1 B1:1, B3:5 |
| N2 | Ordna heltal och temperaturer, vilket tal är störst | M1 B1:2, B1:4, B1:8c |
| N3 | Välj tecken < eller > (även med uttryck) | M1 B1:6, B5:1 |
| N4 | Avläs tal på tallinjen med negativa tal | M1 B1:7 |
| N5 | Talföljd med negativa tal | M1 B1:3, B1:5 |
| N6 | Minsta positiva och största negativa heltalet, positiva och negativa tal | M1 B1:8a |
| N7 | Talet mitt emellan, punkt på tallinjen | M1 B1:8b, B5:4 |
| N8 | Addera och subtrahera med negativt svar | M1 B2:1–3 |
| N9 | Addera och subtrahera ett negativt tal (3 + (−4), −7 − (−9)), kedjor | M1 B3:1–3, B3:5 |
| N10 | Talet som är x större eller mindre än ett negativt tal | M1 B2:5 |
| N11 | Saknat tal (2 − ? = −1, ? + 3 − 9 = −5) | M1 B2:4, B3:4, B5:2 (x skrivs som ruta, inte bokstav) |
| N12 | Lästal: temperatur, hiss, höjdskillnad | M1 B4:1–6, B5:7 |
| N13 | Temperaturtabell att fylla i | Tabellen stryks som format (finns inte bland dina format). Frågorna blir lästal: M1 B4:1–3. |
| N14 | Vem har rätt, förklara hur någon räknar (alla heltal är naturliga tal, Elise via 0) | Fritexten stryks. Blir sant/falskt och "Vilket är det rätta svaret?": M1 B5:3, B5:5. |
| N15 | Två tal med given summa och differens | M1 B5:6 (entydigt svar) |
| N16 | Beräkningar i cirkelmodell (röda och blå), vilken beräkning visar tallinjen | stryks: cirkelmodellen finns inte som figur, och att skriva uttrycket ur en tallinje är inget av dina format. Tallinjen tränas i M1 B1:7. |
| N17 | Alla heltal x som uppfyller villkoret (2 < x ≤ 7), olikheter med bokstäver | stryks: olikheter med variabler hör till algebra (k3), 10:19–20 är över åk 7. |
| N18 | Additionspyramid, magisk kvadrat, rutnät med summan noll | stryks: figurerna finns inte bland dina format. Kan bli d9 Fördjupning. |
| N19 | Summor som 1 − 2 + 3 − … − 100, SEND + MORE, kryptaritmer | stryks: problemlösning med mönster, inte negativa tal. |
| N20 | Aritmetisk talföljd (5:e är 8, 10:e är 33) | stryks: mönster (k3 Mönster). |

**Multiplikation och division med negativa tal (F i åk 7)**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| F1 | Multiplicera med negativa tal, upprepad addition | M2 B1:1, B1:3, B2:1, B2:3 |
| F2 | Dividera med negativa tal (bråkstreck och /) | M2 B1:2, B1:3, B2:2, B2:3 |
| F3 | Flera faktorer, tecknet av antalet negativa, (−1) · (−1) · … | M2 B1:5, B4:2, B4:6 |
| F4 | Prioriteringsregeln med negativa tal | M2 B1:4, B4:5 |
| F5 | Saknad faktor, täljare eller nämnare (4 · x = −24, x/2 = 12) | M2 B4:1, B4:4 |
| F6 | Lästal (dykare dubbelt så djupt, temperatur som sjunker) | M2 B3:1–4 |
| F7 | Teckenregeln i ord, skriv uttrycket ur ord | Fritexten stryks. Regeln tränas genom uppgifterna, felet i M2 B4:3. |
| F8 | Multiplikationstabell och produktpyramid med negativa tal, fyra produkter med givet värde | stryks: tabell och pyramid finns inte bland dina format, de öppna har inget entydigt svar. |
| F9 | Negativ bas och potenser ((−9)² eller −9²) | stryks: potenser hör till åk 8 hos dig. |
| F10 | Division med 0 (35/0) | stryks i sjuan: kan bli en sant/falskt-fråga i d9 om du vill. |

### 2.2 Dagens k1-uppgifter

Alla grupper i de fem bladen flyttas, ingen stryks. Variant A är dagens uppgifter ordagrant. d3 har inga B-varianter i dag, så alla B är nya tal i samma typer, ordning och antal.

**Begrepp och förståelse (BLAD_BEGREPP)**

| Grupp | Hamnar i |
|---|---|
| g1 motsatta tal | M1 B1:1 |
| g2 storleksordna | M1 B1:2 |
| g3 talföljd | M1 B1:3 |
| g4 storleksordna | M1 B1:4 |
| g5 talföljd | M1 B1:5 |

**Räkna med negativa tal (BLAD_RAKNA1)**

| Grupp | Hamnar i |
|---|---|
| g1 addition | M1 B2:1 |
| g2 subtraktion | M1 B2:2 |
| g3 blandat | M1 B2:3 |
| g4 vilket tal saknas | M1 B2:4 |

**Räkna vidare (BLAD_RAKNA2)**

| Grupp | Hamnar i |
|---|---|
| g1 addition med negativa tal | M1 B3:1 |
| g2 subtraktion med negativa tal | M1 B3:2 |
| g3 blandat med större tal | M1 B3:3 |
| g4 vilket tal saknas | M1 B3:4 |

**Fördjupning 1 (BLAD_FORDJUPNING)**

| Grupp | Hamnar i |
|---|---|
| g1 multiplikation | M2 B1:1 |
| g2 division | M2 B1:2 |
| g3 blandat | M2 B1:3 |
| g4 prioriteringsregeln | M2 B1:4 |
| g5 flera faktorer | M2 B1:5 |

**Fördjupning 2 (BLAD_NEG_MULTDIV)**

| Grupp | Hamnar i |
|---|---|
| g1 multiplikation | M2 B2:1 |
| g2 division (stående bråk) | M2 B2:2 |
| g3 blandat | M2 B2:3 |
| g4 med decimaltal | M2 B2:4, loggar till ‹neg-rakna:multdiv› (beslut 2026-12-07) |

**BLAD_TEST (ritas men syns aldrig)**

| Grupp | Hamnar i |
|---|---|
| 10 rader: begrepp, räkna, räkna vidare | flyttas inte till bladen. Underlag för "Negativa tal, Test 1" när testen skrivs. |

### 2.3 Märkning

- **[k1 …]** = dagens uppgift. Bok-förlagor efter visar att typen också finns i böckerna.
- **[bokkod nr]** = ny uppgift efter bokens typ.
- **[författad]** används inte. Saldot på ett konto (M1 B4:5) har förlaga i Scalas kontolästal (MM 39) och i Codes beställning punkt 2.

## 3 Vad som kompletteras, breddas och fördjupas

**Kompletteras:**
- B-varianter till alla blad (Codes punkt 1).
- Lästal med temperatur, hiss, saldo och höjdskillnad (punkt 2): M1 Blad 4 och, i F-momentet, M2 Blad 3. Dagens d3 har inga lästal.
- En bank för `neg-begrepp:begrepp` (punkt 5): i metodträningen.
- Jämföra med < och >, tallinjen med negativa tal, mitt emellan och största negativa heltalet. HH och RR har dem, dagens Begrepp har dem inte.

**Breddas:** talet som är x större eller mindre än ett negativt tal, förenkla förtecken (−(−7)), kedjor med tre termer.

**Fördjupas (Blad 5 i M1, Blad 4 i M2):** jämföra uttryck, saknat tal i flera led, hitta felet, sant/falskt om heltal, summa och differens givna, lästal i två steg, saknad faktor, vilken produkt som är positiv.

**Inte med i d3 (skäl i 2.1):** cirkelmodellen, olikheter med x, pyramider och magiska kvadrater, potenser med negativ bas, division med 0.

**Löven:** alla 3 d3-löv har uppgifter på bladen och en gren i metodträningen. Två av grenarna länkar k3 d3:s banker (beslut B4).

**Att tänka på:** negativa tal står som mål i åk 7 i taxonomin (begrepp, addition och subtraktion), och multiplikation och division är mål i både åk 7 och åk 8. Codes förslag märker multiplikation och division F i sjuan, och det har jag följt i momentets namn.

## 4 Ändringar i dagens elevtext (beslutade 2026-12-07)

1. **Bladens titlar och intron** följer inte med (B6). Rubriken på uppgiftssidan är momentets namn. Introts regler står kvar som metodrubriker i den sorterade starten, formulerade som påståenden: "Lika tecken ger plus", "Olika tecken ger minus" (M2 Blad 1 och 2, uppgift 1–2) och "Att subtrahera ett negativt tal är samma sak som att addera" (M1 Blad 3, uppgift 2). Bara på metodbladen, inte på lästalsbladen eller bladen med ökad svårighet. **Ja med ändring (2026-12-07).**
2. **Talföljderna** står med fast mellanrum utan kommatecken (KO-beslutet 2026-11-30). **Ja (2026-12-07).**
3. **Fördjupning 1 och 2** blir moment 2, "Multiplikation och division med negativa tal", märkt F i åk 7, med Fördjupning 1 som Blad 1 och Fördjupning 2 som Blad 2. **Ja (2026-12-07).**
4. **Fördjupning 2:s grupp 4 (decimaltal)** får lövet ‹neg-rakna:multdiv› och loggar dit. **Nej till förslaget att den inte loggar (2026-12-07).**

## 5 Moment och blad

Två moment, som i Codes förslag. Negativa tal har fem blad: Begrepp, Räkna och Räkna vidare (dagens tre blad, i dagens stegring) och sedan lästal och ökad svårighet. Multiplikation och division (F) har dagens två fördjupningsblad och sedan lästal och ökad svårighet. Begrepp-bladet fick en blandad uppgift sist och två nya typer, så att inget blad har en enda typ.

Svarsformaten är bladkärnans befintliga: ruta, lucka i meningen, flerval, sant/falskt (valruta), teckenrutan (<, >, =), ordna, talföljd, tallinje, staplat bråk, två tal, och lästal med uträkning, svar och enhet. Ingen fritext. Inget format saknas. Temperaturtabellen i HH (fyll i tabell) används inte, eftersom tabell inte finns bland dina format.

| Moment | Föreläsningar | Blad |
|---|---|---|
| Negativa tal | inga i dag (Codes punkt 3) | 5 × A/B |
| Multiplikation och division med negativa tal (F i åk 7) | inga i dag | 4 × A/B |

---

# Moment 1 Negativa tal

**Stegring:** Blad 1 begreppen (motsatta tal, storleksordna, talföljder, jämföra, tallinjen; blandat sist) → Blad 2 addition och subtraktion där svaret kan bli negativt (addition, subtraktion, blandat, saknat tal) → Blad 3 addera och subtrahera ett negativt tal, större tal, förenkla tecknen → Blad 4 lästal (temperatur, hiss, saldo, höjd) → Blad 5 ökad svårighet (jämföra uttryck, saknat tal i flera led, hitta felet, mitt emellan, sant/falskt, summa och differens givna, två steg).

## Blad 1A

**1** Skriv det motsatta talet [k1 Begrepp g1 · RR 7:1, RR 7:13] ‹neg-begrepp:begrepp›

a) Motsatta talet till −5 är __

b) Motsatta talet till 8 är __

c) Motsatta talet till −12 är __

**2** Storleksordna talen från minst till störst [k1 Begrepp g2 · HH 32, RR 6:18] ‹neg-begrepp:begrepp›

−3   5   −8   1   −1

**3** Skriv de två tal som saknas i talföljden [k1 Begrepp g3 · HH 36, RR 6:9] ‹neg-begrepp:begrepp›

a) −8   −6   −4   ____   ____

b) 5   2   −1   ____   ____

**4** Storleksordna talen från minst till störst [k1 Begrepp g4] ‹neg-begrepp:begrepp›

2   −4   0   −7   3

**5** Skriv de två tal som saknas i talföljden [k1 Begrepp g5] ‹neg-begrepp:begrepp›

a) −10   −7   −4   ____   ____

b) 9   5   1   ____   ____

**6** Sätt in < eller > [HH 31, RR 6:6] ‹neg-begrepp:begrepp›

a) −3  ___  −8

b) −1  ___  0

c) −12  ___  −2

**7** Vilka tal pekar pilarna på? [RR 6:2, RR 6:4, HH 33] ‹neg-begrepp:begrepp›

(Figur: en tallinje från −10 till 10 med streck vid varje heltal. Under strecken vid −10, −5, 0, 5 och 10 står talen.)  A = ____   B = ____   C = ____

**8** [RR 6:17 · HH T1.2A · RR 6:6 (blandat)] ‹neg-begrepp:begrepp›

a) Vilket är det största negativa heltalet? ____

b) Vilket tal ligger mitt emellan −6 och 2? ____

c) Vilket tal är störst?

A) −15   B) −51   C) −1,5   D) −5,1

## Blad 1B

**1** Skriv det motsatta talet [k1 Begrepp g1 · RR 7:1, RR 7:13] ‹neg-begrepp:begrepp›

a) Motsatta talet till −7 är __

b) Motsatta talet till 3 är __

c) Motsatta talet till −15 är __

**2** Storleksordna talen från minst till störst [k1 Begrepp g2 · HH 32, RR 6:18] ‹neg-begrepp:begrepp›

4   −6   −1   7   −9

**3** Skriv de två tal som saknas i talföljden [k1 Begrepp g3 · HH 36, RR 6:9] ‹neg-begrepp:begrepp›

a) −9   −7   −5   ____   ____

b) 6   3   0   ____   ____

**4** Storleksordna talen från minst till störst [k1 Begrepp g4] ‹neg-begrepp:begrepp›

1   −3   0   −8   5

**5** Skriv de två tal som saknas i talföljden [k1 Begrepp g5] ‹neg-begrepp:begrepp›

a) −11   −8   −5   ____   ____

b) 8   4   0   ____   ____

**6** Sätt in < eller > [HH 31, RR 6:6] ‹neg-begrepp:begrepp›

a) −4  ___  −9

b) 0  ___  −2

c) −15  ___  −5

**7** Vilka tal pekar pilarna på? [RR 6:2, RR 6:4, HH 33] ‹neg-begrepp:begrepp›

(Figur: en tallinje från −20 till 20 med streck vid varje 2-tal. Under strecken vid −20, −10, 0, 10 och 20 står talen.)  A = ____   B = ____   C = ____

**8** [RR 6:17 · HH T1.2A · RR 6:6 (blandat)] ‹neg-begrepp:begrepp›

a) Vilket är det minsta positiva heltalet? ____

b) Vilket tal ligger mitt emellan −9 och 3? ____

c) Vilket tal är minst?

A) −2,7   B) −27   C) −7,2   D) −72

### Facit Blad 1

**Blad 1A**

**1** a) 5   b) −8   c) 12

**2** −8   −3   −1   1   5

**3** a) −2   0   b) −4   −7

**4** −7   −4   0   2   3

**5** a) −1   2   b) −3   −7

**6** a) >   b) <   c) <

**7** A = −7   B = −2   C = 4

**8** a) −1   b) −2   c) C

**Blad 1B**

**1** a) 7   b) −3   c) 15

**2** −9   −6   −1   4   7

**3** a) −3   −1   b) −3   −6

**4** −8   −3   0   1   5

**5** a) −2   1   b) −4   −8

**6** a) >   b) >   c) <

**7** A = −14   B = −6   C = 8

**8** a) 1   b) −3   c) D

## Blad 2A

**1** Addition [k1 Räkna g1 · HH 35, RR 8:4] ‹neg-rakna:addsub›

a) −3 + 5 = ____

b) −7 + 4 = ____

c) −2 + 9 = ____

d) −5 + 5 = ____

**2** Subtraktion [k1 Räkna g2 · RR 9:2] ‹neg-rakna:addsub›

a) 3 − 8 = ____

b) −4 − 2 = ____

c) 6 − 9 = ____

d) −1 − 7 = ____

**3** Blandat [k1 Räkna g3 · HH 43] ‹neg-rakna:addsub›

a) −5 + 8 = ____

b) 2 − 6 = ____

c) −9 + 3 = ____

d) 7 − 10 = ____

**4** Vilket tal saknas? [k1 Räkna g4 · HH 37] ‹neg-rakna:addsub›

a) −3 + __ = 2

b) __ − 4 = −6

c) 5 + __ = −1

**5** [RR 8:9, RR 8:18 (blandat)] ‹neg-rakna:addsub›

a) Vilket tal är 6 mindre än −3? ____

b) Vilket tal är 8 större än −5? ____

## Blad 2B

**1** Addition [k1 Räkna g1 · HH 35, RR 8:4] ‹neg-rakna:addsub›

a) −6 + 9 = ____

b) −8 + 3 = ____

c) −1 + 7 = ____

d) −9 + 9 = ____

**2** Subtraktion [k1 Räkna g2 · RR 9:2] ‹neg-rakna:addsub›

a) 2 − 7 = ____

b) −3 − 5 = ____

c) 4 − 10 = ____

d) −2 − 6 = ____

**3** Blandat [k1 Räkna g3 · HH 43] ‹neg-rakna:addsub›

a) −6 + 10 = ____

b) 3 − 8 = ____

c) −8 + 2 = ____

d) 5 − 9 = ____

**4** Vilket tal saknas? [k1 Räkna g4 · HH 37] ‹neg-rakna:addsub›

a) −4 + __ = 3

b) __ − 5 = −8

c) 6 + __ = −2

**5** [RR 8:9, RR 8:18 (blandat)] ‹neg-rakna:addsub›

a) Vilket tal är 9 mindre än −1? ____

b) Vilket tal är 6 större än −8? ____

### Facit Blad 2

**Blad 2A**

**1** a) 2   b) −3   c) 7   d) 0

**2** a) −5   b) −6   c) −3   d) −8

**3** a) 3   b) −4   c) −6   d) −3

**4** a) 5   b) −2   c) −6

**5** a) −9   b) 3

**Blad 2B**

**1** a) 3   b) −5   c) 6   d) 0

**2** a) −5   b) −8   c) −6   d) −8

**3** a) 4   b) −5   c) −6   d) −4

**4** a) 7   b) −3   c) −8

**5** a) −10   b) −2

## Blad 3A

**1** Addition med negativa tal [k1 Vidare g1 · RR 10:2] ‹neg-rakna:addsub›

a) −12 + (−8) = ____

b) 15 + (−9) = ____

c) −20 + (−5) = ____

d) −14 + 30 = ____

**2** Att subtrahera ett negativt tal är samma sak som att addera [k1 Vidare g2 · RR 9:5, RR 10:3] ‹neg-rakna:addsub›

a) 8 − (−6) = ____

b) −10 − (−4) = ____

c) 12 − (−15) = ____

d) −20 − (−25) = ____

**3** Blandat med större tal [k1 Vidare g3] ‹neg-rakna:addsub›

a) −18 + (−14) = ____

b) 25 − (−13) = ____

c) −30 − (−12) = ____

d) −16 + 40 = ____

**4** Vilket tal saknas? [k1 Vidare g4 · RR 10:9] ‹neg-rakna:addsub›

a) 13 + __ = 5

b) __ − (−6) = 10

c) −15 − __ = −20

**5** Förenkla tecknen och beräkna [RR 7:6, RR 7:8, RR 10:4, RR 10:16] ‹neg-rakna:addsub›

a) −(−7) = ____

b) −4 + 7 − 9 = ____

c) 5 − (−3) + (−10) = ____

## Blad 3B

**1** Addition med negativa tal [k1 Vidare g1 · RR 10:2] ‹neg-rakna:addsub›

a) −11 + (−9) = ____

b) 17 + (−8) = ____

c) −25 + (−5) = ____

d) −13 + 40 = ____

**2** Att subtrahera ett negativt tal är samma sak som att addera [k1 Vidare g2 · RR 9:5, RR 10:3] ‹neg-rakna:addsub›

a) 7 − (−5) = ____

b) −9 − (−3) = ____

c) 11 − (−14) = ____

d) −18 − (−22) = ____

**3** Blandat med större tal [k1 Vidare g3] ‹neg-rakna:addsub›

a) −17 + (−19) = ____

b) 24 − (−17) = ____

c) −35 − (−15) = ____

d) −19 + 50 = ____

**4** Vilket tal saknas? [k1 Vidare g4 · RR 10:9] ‹neg-rakna:addsub›

a) 11 + __ = 4

b) __ − (−7) = 12

c) −14 − __ = −21

**5** Förenkla tecknen och beräkna [RR 7:6, RR 7:8, RR 10:4, RR 10:16] ‹neg-rakna:addsub›

a) −(−9) = ____

b) −6 + 10 − 8 = ____

c) 7 − (−2) + (−12) = ____

### Facit Blad 3

**Blad 3A**

**1** a) −20   b) 6   c) −25   d) 16

**2** a) 14   b) −6   c) 27   d) 5

**3** a) −32   b) 38   c) −18   d) 24

**4** a) −8   b) 4   c) 5

**5** a) 7   b) −6   c) −2

**Blad 3B**

**1** a) −20   b) 9   c) −30   d) 27

**2** a) 12   b) −6   c) 25   d) 4

**3** a) −36   b) 41   c) −20   d) 31

**4** a) −7   b) 5   c) 7

**5** a) 9   b) −4   c) −3

## Blad 4A

**1** [HH 34, RR 6:8] ‹neg-rakna:addsub›

På morgonen var det −6 grader. Till lunch steg temperaturen 9 grader. Hur varmt var det vid lunch?

**2** [HH 41] ‹neg-rakna:addsub›

På kvällen var det 4 grader. Under natten sjönk temperaturen 11 grader. Vilken temperatur var det på natten?

**3** [RR 10:18, HH 47] ‹neg-rakna:addsub›

I Kiruna var det −18 grader och i Malmö 3 grader. Hur många grader varmare var det i Malmö?

**4** [HH 46, RR 10:8] ‹neg-rakna:addsub›

En hiss står på våning 5. Den åker 7 våningar ner. På vilken våning står hissen nu?

**5** [MM 39 (konto), Codes beställning punkt 2] ‹neg-rakna:addsub›

Saldot på Emils konto är 150 kr. Han köper ett spel för 230 kr. Vad blir saldot?

**6** [RR 10:6, RR 10:7] ‹neg-rakna:addsub›

Döda havets yta ligger 430 m under havsytan. Ett berg i närheten är 520 m högt. Hur stor är höjdskillnaden?

## Blad 4B

**1** [HH 34, RR 6:8] ‹neg-rakna:addsub›

På morgonen var det −8 grader. Till lunch steg temperaturen 13 grader. Hur varmt var det vid lunch?

**2** [HH 41] ‹neg-rakna:addsub›

På kvällen var det 2 grader. Under natten sjönk temperaturen 10 grader. Vilken temperatur var det på natten?

**3** [RR 10:18, HH 47] ‹neg-rakna:addsub›

I Haparanda var det −22 grader och i Göteborg 4 grader. Hur många grader varmare var det i Göteborg?

**4** [HH 46, RR 10:8] ‹neg-rakna:addsub›

En hiss står på våning 3. Den åker 6 våningar ner. På vilken våning står hissen nu?

**5** [MM 39 (konto), Codes beställning punkt 2] ‹neg-rakna:addsub›

Saldot på Saras konto är 200 kr. Hon köper skor för 275 kr. Vad blir saldot?

**6** [RR 10:6, RR 10:7] ‹neg-rakna:addsub›

En ubåt är 120 m under havsytan. En helikopter flyger 350 m över havsytan. Hur stor är höjdskillnaden?

### Facit Blad 4

**Blad 4A**

**1** 3 grader

**2** −7 grader

**3** 21 grader

**4** −2 

**5** −80 kr

**6** 950 m

**Blad 4B**

**1** 5 grader

**2** −8 grader

**3** 26 grader

**4** −3 

**5** −75 kr

**6** 470 m

## Blad 5A

**1** Sätt in <, > eller = [HH 40, HH 50] ‹neg-rakna:addsub›

a) −3 + 5  ___  −3 − 5

b) −2 − (−2)  ___  0

c) −7 + 4  ___  −4 + 7

**2** Vilket tal saknas? [HH 52, RR 10:10] ‹neg-rakna:addsub›

a) __ + 3 − 9 = −5

b) −4 − __ = 6

**3** [HH 44, RR 9:2 (hitta felet)] ‹neg-rakna:addsub›

Ali räknade −7 − (−3) = −10. Vilket är det rätta svaret?

A) −10   B) 4   C) −4   D) 10

**4** [HH T1.2A, HH 48] ‹neg-begrepp:begrepp›

Vilket tal ligger mitt emellan −54 och 36? ____

**5** Stämmer det? Markera Sant eller Falskt. [HH 38, RR 6:14]

a) Alla heltal är naturliga tal.   Sant / Falskt ‹neg-begrepp:begrepp›

b) Summan av två negativa tal är alltid negativ.   Sant / Falskt ‹neg-rakna:addsub›

c) −0,5 är ett heltal.   Sant / Falskt ‹neg-begrepp:begrepp›

**6** [RR 8:12] ‹neg-rakna:addsub›

Två tal har summan −10 och differensen 4. Vilka är talen?

**7** [RR 10:6, RR 10:8, RR 11:8] ‹neg-rakna:addsub›

En dykare är 12 m under ytan (−12 m). Hon dyker 7 m djupare och stiger sedan 10 m. På vilket djup är hon nu?

## Blad 5B

**1** Sätt in <, > eller = [HH 40, HH 50] ‹neg-rakna:addsub›

a) −4 + 6  ___  −4 − 6

b) −5 − (−5)  ___  0

c) −9 + 2  ___  −2 + 9

**2** Vilket tal saknas? [HH 52, RR 10:10] ‹neg-rakna:addsub›

a) __ + 4 − 10 = −3

b) −5 − __ = 8

**3** [HH 44, RR 9:2 (hitta felet)] ‹neg-rakna:addsub›

Bea räknade −8 − (−5) = −13. Vilket är det rätta svaret?

A) −3   B) 13   C) −13   D) 3

**4** [HH T1.2A, HH 48] ‹neg-begrepp:begrepp›

Vilket tal ligger mitt emellan −42 och 30? ____

**5** Stämmer det? Markera Sant eller Falskt. [HH 38, RR 6:14]

a) Alla naturliga tal är heltal.   Sant / Falskt ‹neg-begrepp:begrepp›

b) Differensen mellan två negativa tal är alltid negativ.   Sant / Falskt ‹neg-rakna:addsub›

c) 0 är ett negativt tal.   Sant / Falskt ‹neg-begrepp:begrepp›

**6** [RR 8:12] ‹neg-rakna:addsub›

Två tal har summan −12 och differensen 6. Vilka är talen?

**7** [RR 10:6, RR 10:8, RR 11:8] ‹neg-rakna:addsub›

En dykare är 15 m under ytan (−15 m). Hon dyker 6 m djupare och stiger sedan 14 m. På vilket djup är hon nu?

### Facit Blad 5

**Blad 5A**

**1** a) >   b) =   c) <

**2** a) 1   b) −10

**3** C

**4** −9

**5** a) Falskt   b) Sant   c) Falskt

**6** −3 och −7

**7** −9 m

**Blad 5B**

**1** a) >   b) =   c) <

**2** a) 3   b) −13

**3** A

**4** −6

**5** a) Sant   b) Falskt   c) Falskt

**6** −3 och −9

**7** −7 m

---

# Moment 2 Multiplikation och division med negativa tal (F i åk 7)

**Stegring:** Blad 1 multiplikation, division, blandat, prioriteringsregeln, flera faktorer (dagens Fördjupning 1) → Blad 2 samma räknesätt med division som stående bråk och en sista grupp med decimaltal (dagens Fördjupning 2) → Blad 3 lästal → Blad 4 ökad svårighet (saknad faktor, vilken produkt är positiv, hitta felet, prioriteringsregeln, många faktorer).

## Blad 1A

**1** Multiplikation. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 1 g1 · RR 11:3] ‹neg-rakna:multdiv›

a) −4 · 3 = ____

b) 6 · (−5) = ____

c) −7 · (−2) = ____

d) −8 · 4 = ____

**2** Division. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 1 g2 · RR 12:3] ‹neg-rakna:multdiv›

a) −12 / 3 = ____

b) 20 / (−4) = ____

c) −18 / (−6) = ____

d) −24 / 8 = ____

**3** Multiplikation och division blandat [k1 Fördj 1 g3] ‹neg-rakna:multdiv›

a) −5 · 4 = ____

b) −30 / (−6) = ____

c) 9 · (−3) = ____

d) −28 / 7 = ____

**4** Använd prioriteringsregeln [k1 Fördj 1 g4 · RR 14:6] ‹neg-rakna:multdiv›

a) −3 + 4 · (−2) = ____

b) (−5) · 2 − 6 = ____

c) 10 + (−12) / 3 = ____

d) −20 / (−4) − 3 = ____

**5** Flera faktorer [k1 Fördj 1 g5 · RR 11:5, RR 11:6] ‹neg-rakna:multdiv›

a) −2 · 3 · (−4) = ____

b) −1 · (−2) · (−5) = ____

c) 2 · (−3) · (−1) · 4 = ____

d) (−1) · (−1) · (−1) · (−1) = ____

## Blad 1B

**1** Multiplikation. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 1 g1 · RR 11:3] ‹neg-rakna:multdiv›

a) −3 · 5 = ____

b) 7 · (−4) = ____

c) −6 · (−3) = ____

d) −9 · 2 = ____

**2** Division. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 1 g2 · RR 12:3] ‹neg-rakna:multdiv›

a) −15 / 5 = ____

b) 21 / (−7) = ____

c) −16 / (−4) = ____

d) −32 / 8 = ____

**3** Multiplikation och division blandat [k1 Fördj 1 g3] ‹neg-rakna:multdiv›

a) −6 · 3 = ____

b) −35 / (−7) = ____

c) 8 · (−4) = ____

d) −27 / 9 = ____

**4** Använd prioriteringsregeln [k1 Fördj 1 g4 · RR 14:6] ‹neg-rakna:multdiv›

a) −4 + 3 · (−2) = ____

b) (−6) · 2 − 5 = ____

c) 12 + (−15) / 3 = ____

d) −24 / (−6) − 5 = ____

**5** Flera faktorer [k1 Fördj 1 g5 · RR 11:5, RR 11:6] ‹neg-rakna:multdiv›

a) −3 · 2 · (−5) = ____

b) −1 · (−3) · (−4) = ____

c) 3 · (−2) · (−1) · 5 = ____

d) (−1) · (−1) · (−1) = ____

### Facit Blad 1

**Blad 1A**

**1** a) −12   b) −30   c) 14   d) −32

**2** a) −4   b) −5   c) 3   d) −3

**3** a) −20   b) 5   c) −27   d) −4

**4** a) −11   b) −16   c) 6   d) 2

**5** a) 24   b) −10   c) 24   d) 1

**Blad 1B**

**1** a) −15   b) −28   c) 18   d) −18

**2** a) −3   b) −3   c) 4   d) −4

**3** a) −18   b) 5   c) −32   d) −3

**4** a) −10   b) −17   c) 7   d) −1

**5** a) 30   b) −12   c) 30   d) −1

## Blad 2A

**1** Multiplikation. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 2 g1 · RR 11:14] ‹neg-rakna:multdiv›

a) 5 · (−8) = ____

b) 4 · (−6) = ____

c) (−9) · (−3) = ____

d) (−2) · 12 = ____

e) (−7) · (−11) = ____

**2** Division. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 2 g2 · RR 12:16] ‹neg-rakna:multdiv›

a) 36 / −4 = ____  (staplat bråk)

b) −18 / 3 = ____  (staplat bråk)

c) −24 / −4 = ____  (staplat bråk)

d) 48 / −8 = ____  (staplat bråk)

e) −81 / −9 = ____  (staplat bråk)

**3** Multiplikation och division blandat [k1 Fördj 2 g3] ‹neg-rakna:multdiv›

a) 6 · (−3) = ____

b) 72 / −9 = ____  (staplat bråk)

c) (−11) · (−5) = ____

d) −45 / −5 = ____  (staplat bråk)

**4** Med decimaltal [k1 Fördj 2 g4] ‹neg-rakna:multdiv›

a) (−0,2) · (−9) = ____

b) 7 / −2 = ____  (staplat bråk)

c) 0,3 · (−8) = ____

d) −12 / −0,5 = ____  (staplat bråk)

## Blad 2B

**1** Multiplikation. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 2 g1 · RR 11:14] ‹neg-rakna:multdiv›

a) 4 · (−7) = ____

b) 3 · (−8) = ____

c) (−6) · (−4) = ____

d) (−3) · 11 = ____

e) (−8) · (−9) = ____

**2** Division. Lika tecken ger plus. Olika tecken ger minus. [k1 Fördj 2 g2 · RR 12:16] ‹neg-rakna:multdiv›

a) 42 / −6 = ____  (staplat bråk)

b) −21 / 3 = ____  (staplat bråk)

c) −32 / −4 = ____  (staplat bråk)

d) 56 / −8 = ____  (staplat bråk)

e) −64 / −8 = ____  (staplat bråk)

**3** Multiplikation och division blandat [k1 Fördj 2 g3] ‹neg-rakna:multdiv›

a) 7 · (−4) = ____

b) 63 / −9 = ____  (staplat bråk)

c) (−12) · (−3) = ____

d) −40 / −5 = ____  (staplat bråk)

**4** Med decimaltal [k1 Fördj 2 g4] ‹neg-rakna:multdiv›

a) (−0,4) · (−7) = ____

b) 9 / −2 = ____  (staplat bråk)

c) 0,6 · (−5) = ____

d) −18 / −0,25 = ____  (staplat bråk)

### Facit Blad 2

**Blad 2A**

**1** a) −40   b) −24   c) 27   d) −24   e) 77

**2** a) −9   b) −6   c) 6   d) −6   e) 9

**3** a) −18   b) −8   c) 55   d) 9

**4** a) 1,8   b) −3,5   c) −2,4   d) 24

**Blad 2B**

**1** a) −28   b) −24   c) 24   d) −33   e) 72

**2** a) −7   b) −7   c) 8   d) −7   e) 8

**3** a) −28   b) −7   c) 36   d) 8

**4** a) 2,8   b) −4,5   c) −3   d) 72

## Blad 3A

**1** [RR 11:7] ‹neg-rakna:multdiv›

Temperaturen sjunker 3 grader varje timme i 5 timmar. Hur mycket har temperaturen ändrats?

**2** [RR 11:8] ‹neg-rakna:multdiv›

En dykare är på −6 m. Hennes vän dyker dubbelt så djupt. På vilket djup är vännen?

**3** [RR 11:8] ‹neg-rakna:multdiv›

En dykare är på −18 m. Hon stiger till hälften så djupt. På vilket djup är hon nu?

**4** [RR 12:10] ‹neg-rakna:multdiv›

Temperaturen sjönk från 0 grader till −12 grader på 4 timmar, lika mycket varje timme. Hur mycket ändrades temperaturen varje timme?

## Blad 3B

**1** [RR 11:7] ‹neg-rakna:multdiv›

Temperaturen sjunker 2 grader varje timme i 7 timmar. Hur mycket har temperaturen ändrats?

**2** [RR 11:8] ‹neg-rakna:multdiv›

En dykare är på −8 m. Hennes vän dyker tre gånger så djupt. På vilket djup är vännen?

**3** [RR 11:8] ‹neg-rakna:multdiv›

En dykare är på −30 m. Hon stiger till en tredjedel så djupt. På vilket djup är hon nu?

**4** [RR 12:10] ‹neg-rakna:multdiv›

Temperaturen sjönk från 0 grader till −15 grader på 5 timmar, lika mycket varje timme. Hur mycket ändrades temperaturen varje timme?

### Facit Blad 3

**Blad 3A**

**1** −15 grader

**2** −12 m

**3** −9 m

**4** −3 grader

**Blad 3B**

**1** −14 grader

**2** −24 m

**3** −10 m

**4** −3 grader

## Blad 4A

**1** Vilket tal saknas? [RR 11:10, RR 12:14] ‹neg-rakna:multdiv›

a) 4 · __ = −24

b) __ / (−3) = 5

**2** [RR 11:5, RR 13:14] ‹neg-rakna:multdiv›

Vilken produkt är positiv?

A) (−1) · (−1) · (−1)   B) (−2) · 3 · (−4)   C) 2 · (−3) · 4   D) (−1) · 2 · 3

**3** [RR 12:3, JJ PRK-V1 (hitta felet)] ‹neg-rakna:multdiv›

Ola räknade −24 / (−6) = −4. Vilket är det rätta svaret?

A) −4   B) 4   C) −18   D) 18

**4** [RR 11:11, RR 12:21] ‹neg-rakna:multdiv›

Produkten av två tal är −36. Det ena talet är 4. Vilket är det andra? ____

**5** Beräkna [RR 14:6] ‹neg-rakna:multdiv›

(−4) · 6 / 3 · (−2) = ____

**6** [RR 11:12] ‹neg-rakna:multdiv›

(−1) · (−1) · (−1) · (−1) · (−1) = ____

## Blad 4B

**1** Vilket tal saknas? [RR 11:10, RR 12:14] ‹neg-rakna:multdiv›

a) 6 · __ = −42

b) __ / (−4) = 6

**2** [RR 11:5, RR 13:14] ‹neg-rakna:multdiv›

Vilken produkt är negativ?

A) (−2) · (−5)   B) (−1) · (−1) · (−1) · (−1)   C) 3 · (−2) · (−1)   D) (−4) · 2 · 5

**3** [RR 12:3, JJ PRK-V1 (hitta felet)] ‹neg-rakna:multdiv›

Pia räknade −35 / (−5) = −7. Vilket är det rätta svaret?

A) −30   B) −7   C) 30   D) 7

**4** [RR 11:11, RR 12:21] ‹neg-rakna:multdiv›

Produkten av två tal är −45. Det ena talet är 9. Vilket är det andra? ____

**5** Beräkna [RR 14:6] ‹neg-rakna:multdiv›

(−3) · 8 / 4 · (−5) = ____

**6** [RR 11:12] ‹neg-rakna:multdiv›

(−1) · (−1) · (−1) · (−1) · (−1) · (−1) = ____

### Facit Blad 4

**Blad 4A**

**1** a) −6   b) −15

**2** B

**3** B

**4** −9

**5** 16

**6** −1

**Blad 4B**

**1** a) −7   b) −24

**2** D

**3** D

**4** −5

**5** 30

**6** 1

---

## 6 Det som inte ingår i den här filen

- Test: ett författat "<momentet>, Test 1" per moment skrivs när bladen är godkända.
- Metodträningen står i `k1-d3-metodtraning.md`.

## 7 Kontroll med skript

- Facit: alla svar är framräknade i skriptet med exakt decimalräkning (mellanled: varje led har samma värde som uttrycket; luckor: insättning; lästal: uttrycket räknat). Fel: inga.
- Flerval: varje flervalsfråga har exakt ett rätt alternativ. Rätt bokstav i A: {'B': 2, 'C': 2}, i B: {'A': 1, 'D': 3}.
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Inga tal är gemensamma mellan A och B i samma uppgift utöver ensiffriga strukturtal. Skriptets rest: inga.
- Bladen mot metodträningen: ingen uppgift i metodträningen har samma uttryck som en uppgift på bladen (0 krockar).
- Löven: alla löv som används finns i K1_TAXONOMI (3 st; decimalgruppen loggar till ‹neg-rakna:multdiv› från v2), och alla 3 d3-löv har uppgifter på bladen och en gren i metodträningen.
