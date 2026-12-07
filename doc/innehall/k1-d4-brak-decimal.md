<!-- KÄLLA: k1-d4-brak-decimal.md (2026-12-07). Kontroll av ramverkschatten 2026-12-07. Facit (bråk ↔ decimal, enklaste form, hundradelar, blandad form) kontrollerat med skript, inga fel. Avsnitt 4 enligt Joachims beslut i Code-ordern 2026-12-07. PLACERING: doc/innehall/k1-d4-brak-decimal.md -->

---

<!-- KÄLLA: innehållschatten (Joachim 2026-12-07), ordern "Kapitel 1 åk 7 till nytt format, innehållet", delkapitel d4. Facit och A mot B kontrollerade med skript (se avsnitt 7). PLACERING: doc/innehall/k1-d4-brak-decimal.md -->

# Kapitel 1 åk 7 – d4 Bråkform och decimalform, nytt format

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d4), dagens grundblad i `js/motor/blad/blad-k1d4.js` (Bråk ↔ decimal och Tiondelar & hundradelar, nivå 1 och 2) och analyserna av de fotade sjuanböckerna. Typerna finns främst i MM Scala 1.4, HH Matematik X 1.3, II och OO Matte Direkt, PP Vektor 3.1 och QQ Matte Direkt (Bonniers). NN, RR och JJ bidrar med enstaka lästal.

Bokkoder som i d1–d3. Beteckningar: [k1 Bråk↔decimal grund N1] = dagens grundblad, nivå 1; ‹bd-vaxla:rakna› = lövet. "____" är en ruta, "__" en lucka i meningen, "▢" en lucka i bråket. Hakparentesen och lövet visas inte för eleven.

---

## 0 Bladkärnan

d4 ritas med den äldre bråkkärnan (`blad-karna.js`). Bladen använder bara dess format:

- bråk → decimal (`brakTillDec`)
- decimal → bråk i enklaste form, också blandad form och med fråga (`brakSvar`)
- bråk → decimal och blandad form (`brakTillBanda`)
- förläng eller förkorta till hundradelar (`brakForlang`)
- lucka i bråket (`brakSaknad`)
- uttryck = decimal (`rakna`)
- lästal med uträkning, svar och enhet (`problem`)
- ruta (`enkel`) och lucka i meningen (`lucka`)

**Kräver blad-karna-b.** Följande bokstyper behöver format som bara finns i `blad-karna-b.js`. De är inte med på bladen:

- **Flerval** (hitta felet som flerval, "vilket bråk är lika med 0,4"). Hitta felet görs i stället som "skriv det rätta talet" (M1 B4:1, M2 B4:1).
- **Teckenrutan** <, =, > (MM 79, 95, 99; HH 64, 74).
- **Ordna** bråk och decimaltal (MM 84; OO G73; PP 3130).
- **Tallinje** med bråk och decimaltal (MM 78, 89; OO G72; PP 3114).
- **Valruta**: sant/falskt och ja/nej (II och QQ SF; MM 91).
- **Välj ur ruta** (II G63, QQ 18). Görs i stället som lucka i bråket (M1 B4:2).

Ska de med, behöver d4 byta till blad-karna-b eller ladda båda kärnorna. Det senare är Codes otestade risk.

## 1 Analys av böckerna

### Bråkform och decimalform

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| B1 | Standardbråk → decimalform (halvor, fjärdedelar, femtedelar, tiondelar) | MM M4:10, KT7; PP 3123; QQ 17, D7; II B26 | 6 | skriv tal |
| B2 | Decimalform → bråk i enklaste form | MM 77, 81, 94, M4:11; QQ D8 | 5 | skriv bråk |
| B3 | Åttondelar ↔ decimalform, så liten nämnare som möjligt | OO R28, R29; II G62 | 3 | skriv tal / bråk |
| B4 | Bråk större än 1 → decimalform och blandad form | PP 3112; HH 63; OO G66, G71; PP 3222 | 5 | skriv tal + blandad form |
| B5 | Lästal: bråk av meter, kg, recept → decimalform | II B26, B27, B28; QQ B34, B35, B36; OO B56, B57, B59, B62, G77 | 11 | skriv tal |
| B6 | Lästal: minuter → timmar i decimalform | NN 53, 54, 144; RR B10:4 | 4 | skriv tal |
| B7 | Räcker det, bråk mot decimaltal (⅗ dl mot 0,7 dl) | MM 91 | 1 | ja/nej |
| B8 | Bråk ± decimaltal utan räknare, i decimalform | MM 82, 93, R2:17, R2:22; HH 67, 68, 76, 85; OO G75, G76; QQ 51, R4 | 12 | skriv tal |
| B9 | Till varje decimaltal hör två bråk (0,4 = □/5 = □/10) | II G63; QQ 18 | 2 | välj ur ruta |
| B10 | Talet mitt emellan, en fjärdedel av en tiondel | HH 80, 86, 92, 159 | 4 | skriv tal + bråk |
| B11 | Visa att påståendet är fel, varför fel | MM 85; QQ 45 | 2 | fritext |
| B12 | Jämför bråk och decimaltal med <, =, > | MM 79, 95, 99; HH 64, 74 | 5 | välj tecken |
| B13 | Ordna tal i olika former | MM 84; OO G73; PP 3130; QQ 58, 66, D12 | 6 | skriv |
| B14 | Avläs eller placera bråk och decimaltal på tallinjen | MM 78, 89, 98, M4:16; OO G72; PP 3114, 3115, 3124 | 8 | figur → skriv / välj |
| B15 | Sant eller falskt (0,25 = 2/5, 0,2 > 10/100) | II SF1–SF12; QQ SF1–SF12 | 24 | välj sant/falskt |
| B16 | Blandad form ↔ bråkform utan decimaltal | GG 4007–4010; HH 59, 60, 71, 72; II G8, G9; OO G9, G10; PP 3109, 3110; RR B1:8, B1:9 | 16 | skriv bråk |
| B17 | Räknare: bråk → decimalform, avrunda till två decimaler | II G64, B30–B32; OO G78, B61; PP 3128; QQ 19, 20, B38–B40 | 12 | skriv tal – räknare |
| B18 | Elftedelar, sjundedelar, periodiska decimaltal | II G65; OO G79, G80; HH 93; MM M4:23 | 5 | skriv tal / fritext |
| B19 | Bråk med olika nämnare via decimalform | QQ B44, B45, B46, R3 | 4 | skriv tal |
| B20 | Siffror i rutor (bråk = decimaltal), decimaltal mellan två bråk | MM 96, 97, 100 | 3 | öppen |

### Tiondelar och hundradelar

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| T1 | Tiondelar och hundradelar → decimalform, decimalform → bråk | MM 75, 76, 80, M4:4; II G61; OO G66, G67; QQ 16, D7a | 9 | skriv tal / bråk |
| T2 | Förläng till hundradelar och skriv i decimalform | MM 87, 88, 92; II G62, D14; OO G68 | 6 | skriv tal |
| T3 | Förkorta till hundradelar och skriv i decimalform (8/200, 300/200) | MM 90; OO G69, G70, D12, B60 | 5 | skriv tal |
| T4 | Förkorta eller förläng med lämpligt tal (9/60, 24/60, 420/560) | OO R26, R27; QQ R28, R29 | 4 | skriv tal |
| T5 | Hur många hundradelar är …, tiondelar som hundradelar | JJ 158; LL 1107, 1108 | 3 | skriv tal |
| T6 | Lästal med tiondelar och hundradelar (längdhopp, meter) | HH 65, 66; II B26; QQ B35 | 4 | skriv tal |
| T7 | Lästal: bråk av liter, km och kronor → hundradelar | II B27; QQ B36; OO G77; MM R2:22 | 4 | skriv tal |
| T8 | Vilket tal i rutan är lika mycket som 7 hundradelar | II G26, B29, B30; QQ 30 | 4 | välj ur ruta |
| T9 | Tabell: bråkform, blandad form, decimalform | PP 3113 | 1 | fyll i tabell |
| T10 | Begreppskarta (10/4, 2,25, 4/10, 12/30) | OO U-Karta | 1 | lucka |

## 2 Täckning

### 2.1 Böckernas typer

**Bråkform och decimalform**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| B1 | Standardbråk → decimalform (halvor, fjärdedelar, femtedelar, tiondelar) | M1 B1:1, B1:3 |
| B2 | Decimalform → bråk i enklaste form | M1 B1:2, B1:3, B2:2 |
| B3 | Åttondelar ↔ decimalform, så liten nämnare som möjligt | M1 B2:1, B2:2, B4:5 |
| B4 | Bråk större än 1 → decimalform och blandad form | M1 B2:3, B2:4 |
| B5 | Lästal: bråk av meter, kg, recept → decimalform | M1 B3:1, B3:2, B3:5 |
| B6 | Lästal: minuter → timmar i decimalform | M1 B3:3 |
| B7 | Räcker det, bråk mot decimaltal (⅗ dl mot 0,7 dl) | ja/nej (valruta) finns inte i den äldre kärnan. Blir lästal "hur mycket blir över": M1 B3:6. |
| B8 | Bråk ± decimaltal utan räknare, i decimalform | M1 B4:3, B4:7 |
| B9 | Till varje decimaltal hör två bråk (0,4 = □/5 = □/10) | Välj ur ruta finns inte i den äldre kärnan. Blir lucka i bråket (brakSaknad): M1 B4:2. |
| B10 | Talet mitt emellan, en fjärdedel av en tiondel | M1 B4:6 (svar i decimalform) |
| B11 | Visa att påståendet är fel, varför fel | Fritexten stryks. Flerval finns inte i den äldre kärnan, så "hitta felet" blir "skriv det rätta talet": M1 B4:1, M2 B4:1. |
| B12 | Jämför bråk och decimaltal med <, =, > | stryks i d4: formatet finns bara i blad-karna-b (teckenrutan). |
| B13 | Ordna tal i olika former | stryks i d4: formatet finns bara i blad-karna-b (ordna). |
| B14 | Avläs eller placera bråk och decimaltal på tallinjen | stryks i d4: formatet finns bara i blad-karna-b (tallinje). |
| B15 | Sant eller falskt (0,25 = 2/5, 0,2 > 10/100) | stryks i d4: formatet finns bara i blad-karna-b (valruta). Påståendena 0,25 = 2/5 och 0,2 = 2/10 tränas som hitta felet: M1 B4:1. |
| B16 | Blandad form ↔ bråkform utan decimaltal | stryks i d4: hör till bråkkapitlet (k2). Blandad form finns här bara tillsammans med decimalform: M1 B2:3. |
| B17 | Räknare: bråk → decimalform, avrunda till två decimaler | stryks i d4: avrundning hör till d8. |
| B18 | Elftedelar, sjundedelar, periodiska decimaltal | stryks: över åk 7. |
| B19 | Bråk med olika nämnare via decimalform | stryks: addition av bråk hör till k2, och bokens metod är inte din. |
| B20 | Siffror i rutor (bråk = decimaltal), decimaltal mellan två bråk | stryks: flera rätta svar. |

**Tiondelar och hundradelar**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| T1 | Tiondelar och hundradelar → decimalform, decimalform → bråk | M2 B1:1, B2:1 |
| T2 | Förläng till hundradelar och skriv i decimalform | M2 B1:2, B2:2 |
| T3 | Förkorta till hundradelar och skriv i decimalform (8/200, 300/200) | M2 B2:3 |
| T4 | Förkorta eller förläng med lämpligt tal (9/60, 24/60, 420/560) | M1 B4:4, M2 B4:3 |
| T5 | Hur många hundradelar är …, tiondelar som hundradelar | M2 B1:3, B4:2 |
| T6 | Lästal med tiondelar och hundradelar (längdhopp, meter) | M2 B3:1, B3:2 |
| T7 | Lästal: bråk av liter, km och kronor → hundradelar | M2 B3:3–5 |
| T8 | Vilket tal i rutan är lika mycket som 7 hundradelar | stryks i d4: formatet finns bara i blad-karna-b (välj ur ruta). Typen tränas som lucka: M2 B1:3. |
| T9 | Tabell: bråkform, blandad form, decimalform | stryks i d4: formatet finns bara i blad-karna-b (tabell). |
| T10 | Begreppskarta (10/4, 2,25, 4/10, 12/30) | stryks: figuren finns inte bland formaten. |

### 2.2 Dagens k1-uppgifter

Dagens grundblad blandar nivå 1 och nivå 2 i samma grupp. Nivå 1-delen står ordagrant som Blad 1A och nivå 2-delen som Blad 2A, i dagens ordning. d4 har inga B-varianter i dag, så alla B är nya tal i samma typer, ordning och antal.

**Grundblad "Bråk ↔ decimal" (blad-k1d4.js)**

| Grupp | Hamnar i |
|---|---|
| Skriv bråket som decimaltal: 1/2, 3/4, 2/5, 7/10 | M1 B1:1 A |
| Skriv bråket som decimaltal: 1/8, 5/8, 9/10 (nivå 2) | M1 B2:1 A |
| Skriv som bråk i enklaste form: 0,5 0,25 0,8 0,6 0,2 0,3 | M1 B1:2 A |
| Skriv som bråk i enklaste form: 0,875 0,375 (nivå 2) | M1 B2:2 A |

**Grundblad "Tiondelar & hundradelar"**

| Grupp | Hamnar i |
|---|---|
| Skriv decimaltalet i bråkform: 0,5 0,3 0,4 0,7 | M2 B1:1 A |
| Skriv decimaltalet i bråkform: 0,05 0,12 0,45 (nivå 2) | M2 B2:1 A |
| Förläng till hundradelar: 3/4 1/2 1/5 3/10 | M2 B1:2 A |
| Förläng till hundradelar: 1/20 3/25 7/10 (nivå 2) | M2 B2:2 A |

**Test grundblad nivå 1 och 2**

| Grupp | Hamnar i |
|---|---|
| rader i testet | flyttas inte till bladen. Underlag för "<momentet>, Test 1" när testen skrivs. |

### 2.3 Märkning

- **[k1 …]** = dagens uppgift. Bok-förlagor efter visar att typen också finns i böckerna.
- **[bokkod nr]** = ny uppgift efter bokens typ.
- **[författad]** används inte. Alla typer har förlaga.

## 3 Vad som kompletteras, breddas och fördjupas

**Kompletteras:**
- B-varianter till alla blad (Codes punkt 1).
- Lästal (punkt 2): M1 Blad 3 och M2 Blad 3. Dagens d4 har inga.
- Banker för de fyra löven (punkt 4): i metodträningen.

**Breddas:** bråk större än 1 i decimalform och blandad form, förkorta till hundradelar (8/200), tjugondelar och tjugofemtedelar, hur många hundradelar.

**Fördjupas (Blad 4):** hitta felet, flera bråk till samma decimaltal, bråk och decimaltal i samma uttryck, förkorta och förläng med lämpligt tal (9/60), minsta nämnaren (2,625), mitt emellan, lästal i två steg.

**Inte med i d4 (skäl i 2.1):** formaten som kräver blad-karna-b (avsnitt 0), räknare och avrundning (d8), periodiska decimaltal, bråkräkning med olika nämnare (k2), blandad form utan decimaltal (k2).

**Löven:** alla 4 d4-löv har uppgifter på bladen och en bank i metodträningen.

## 4 Ändringar och beslut (behöver ditt ja)

1. **Grundbladet delas** i nivå 1 (Blad 1A) och nivå 2 (Blad 2A). Uppgifterna står ordagrant men inte längre på samma blad.
2. **Bladens titlar och intron** följer inte med (B6). Introts mening "Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form" blir uppgiftsrubriker.
3. **Hitta felet** görs som "skriv det rätta talet" i stället för flerval, eftersom den äldre kärnan saknar flerval.
4. **Teorikortet** (Codes fråga): mitt förslag är ett stöddokument med tabellen över standardbråk (1/2, 1/4, 3/4, 1/5, 1/8, 1/10, 1/20, 1/25, 1/50) i bråkform, hundradelar och decimalform, inte en föreläsning.

## 5 Moment och blad

Två moment, som i Codes förslag. Varje moment har fyra blad: metod (nivå 1), metod (nivå 2), lästal och ökad svårighet. Varje blad slutar med en blandad uppgift eller blandar typer, så inget blad har en enda typ.

| Moment | Blad |
|---|---|
| Bråkform och decimalform | 4 × A/B |
| Tiondelar och hundradelar | 4 × A/B |

---

# Moment 1 Bråkform och decimalform

**Stegring:** Blad 1 halvor, fjärdedelar, femtedelar och tiondelar åt båda hållen (dagens grundblad, nivå 1-delen) → Blad 2 åttondelar och bråk större än 1, också i blandad form (dagens grundblad, nivå 2-delen) → Blad 3 lästal (meter, kg, timmar, recept) → Blad 4 ökad svårighet (hitta felet, flera bråk till samma decimaltal, bråk och decimaltal i samma uttryck, förkorta och förläng med lämpligt tal, minsta nämnaren, mitt emellan, två steg).

## Blad 1A

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N1 · MM 75, PP 3123, QQ 17] ‹bd-vaxla:rakna›

a) 1/2 = ____

b) 3/4 = ____

c) 2/5 = ____

d) 7/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N1 · MM 77, MM 94, QQ D8] ‹bd-tillbrak:rakna›

a) 0,5 = ____

b) 0,25 = ____

c) 0,8 = ____

d) 0,6 = ____

e) 0,2 = ____

f) 0,3 = ____

**3** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [MM M4:10, OO G66 (blandat)]

a) 9/10 = ____ ‹bd-vaxla:rakna›

b) 0,4 = ____ ‹bd-tillbrak:rakna›

c) 1/5 = ____ ‹bd-vaxla:rakna›

## Blad 1B

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N1 · MM 75, PP 3123, QQ 17] ‹bd-vaxla:rakna›

a) 1/4 = ____

b) 3/5 = ____

c) 4/5 = ____

d) 3/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N1 · MM 77, MM 94, QQ D8] ‹bd-tillbrak:rakna›

a) 0,75 = ____

b) 0,4 = ____

c) 0,1 = ____

d) 0,9 = ____

e) 0,7 = ____

f) 2,5 = ____

**3** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [MM M4:10, OO G66 (blandat)]

a) 1/10 = ____ ‹bd-vaxla:rakna›

b) 0,6 = ____ ‹bd-tillbrak:rakna›

c) 1/2 = ____ ‹bd-vaxla:rakna›

### Facit Blad 1

**Blad 1A**

**1** a) 0,5   b) 0,75   c) 0,4   d) 0,7

**2** a) 1/2   b) 1/4   c) 4/5   d) 3/5   e) 1/5   f) 3/10

**3** a) 0,9   b) 2/5   c) 0,2

**Blad 1B**

**1** a) 0,25   b) 0,6   c) 0,8   d) 0,3

**2** a) 3/4   b) 2/5   c) 1/10   d) 9/10   e) 7/10   f) 2 1/2

**3** a) 0,1   b) 3/5   c) 0,5

## Blad 2A

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N2 · II G62, OO G68] ‹bd-vaxla:rakna›

a) 1/8 = ____

b) 5/8 = ____

c) 9/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N2 · OO R28] ‹bd-tillbrak:rakna›

a) 0,875 = ____

b) 0,375 = ____

**3** Skriv bråket som decimaltal och i blandad form [PP 3112, HH 63, OO G66] ‹bd-vaxla:rakna›

a) 7/4 = ____ (decimal) = ____ (blandad form)

b) 6/5 = ____ (decimal) = ____ (blandad form)

**4** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [HH 63 · MM 94 (blandat)]

a) 11/10 = ____ ‹bd-vaxla:rakna›

b) 1,75 = ____ ‹bd-tillbrak:rakna›

c) 3/2 = ____ ‹bd-vaxla:rakna›

## Blad 2B

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N2 · II G62, OO G68] ‹bd-vaxla:rakna›

a) 3/8 = ____

b) 7/8 = ____

c) 7/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N2 · OO R28] ‹bd-tillbrak:rakna›

a) 0,125 = ____

b) 0,625 = ____

**3** Skriv bråket som decimaltal och i blandad form [PP 3112, HH 63, OO G66] ‹bd-vaxla:rakna›

a) 9/4 = ____ (decimal) = ____ (blandad form)

b) 8/5 = ____ (decimal) = ____ (blandad form)

**4** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [HH 63 · MM 94 (blandat)]

a) 13/10 = ____ ‹bd-vaxla:rakna›

b) 2,25 = ____ ‹bd-tillbrak:rakna›

c) 5/2 = ____ ‹bd-vaxla:rakna›

### Facit Blad 2

**Blad 2A**

**1** a) 0,125   b) 0,625   c) 0,9

**2** a) 7/8   b) 3/8

**3** a) 1,75 = 1 3/4   b) 1,2 = 1 1/5

**4** a) 1,1   b) 1 3/4   c) 1,5

**Blad 2B**

**1** a) 0,375   b) 0,875   c) 0,7

**2** a) 1/8   b) 5/8

**3** a) 2,25 = 2 1/4   b) 1,6 = 1 3/5

**4** a) 1,3   b) 2 1/4   c) 2,5

## Blad 3A

**1** [II B26, QQ B34] ‹bd-vaxla:rakna›

En planka är 3/4 m lång. Hur lång är den i meter, skrivet som decimaltal?

**2** [OO G77] ‹bd-vaxla:rakna›

Sara köper 2/5 kg ost. Hur många kg är det, skrivet som decimaltal?

**3** [NN 53, RR B10:4] ‹bd-vaxla:rakna›

En film är 45 minuter lång. Hur många timmar är det, skrivet som decimaltal?

**4** [MM 77, MM 81] ‹bd-tillbrak:rakna›

Ali springer 0,6 km. Hur långt är det i bråkform, i enklaste form? ____

**5** [OO B62] ‹bd-vaxla:rakna›

I ett recept står 1 1/2 dl mjölk. Hur många dl är det, skrivet som decimaltal?

**6** [MM 91] ‹bd-vaxla:rakna›

Det finns 0,7 dl grädde. Receptet behöver 3/5 dl. Hur mycket grädde blir över?

## Blad 3B

**1** [II B26, QQ B34] ‹bd-vaxla:rakna›

Ett rep är 4/5 m långt. Hur långt är det i meter, skrivet som decimaltal?

**2** [OO G77] ‹bd-vaxla:rakna›

Ali köper 3/4 kg ost. Hur många kg är det, skrivet som decimaltal?

**3** [NN 53, RR B10:4] ‹bd-vaxla:rakna›

En rast är 15 minuter lång. Hur många timmar är det, skrivet som decimaltal?

**4** [MM 77, MM 81] ‹bd-tillbrak:rakna›

Bea simmar 0,8 km. Hur långt är det i bråkform, i enklaste form? ____

**5** [OO B62] ‹bd-vaxla:rakna›

I ett recept står 2 1/4 dl mjöl. Hur många dl är det, skrivet som decimaltal?

**6** [MM 91] ‹bd-vaxla:rakna›

Det finns 0,9 dl grädde. Receptet behöver 3/4 dl. Hur mycket grädde blir över?

### Facit Blad 3

**Blad 3A**

**1** 0,75 m

**2** 0,4 kg

**3** 0,75 h

**4** 3/5

**5** 1,5 dl

**6** 0,1 dl

**Blad 3B**

**1** 0,8 m

**2** 0,75 kg

**3** 0,25 h

**4** 4/5

**5** 2,25 dl

**6** 0,15 dl

## Blad 4A

**1** [MM 85, QQ 45 (hitta felet; flerval kräver blad-karna-b, se avsnitt 4)] ‹bd-vaxla:rakna›

Ali skrev 1/4 = 0,4. Vilket är det rätta decimaltalet? ____

**2** Vilket tal ska stå i rutan? [II G63, QQ 18] ‹bd-tillbrak:rakna›

a) 0,4 = ▢/5

b) 0,4 = ▢/10

c) 0,75 = ▢/4

**3** Skriv bråket i decimalform och beräkna [MM 82, HH 67, QQ 51] ‹bd-vaxla:rakna›

a) 1/4 + 0,3 = ____

b) 0,9 − 1/2 = ____

**4** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, OO R27, QQ R28] ‹bd-forlang:rakna›

a) 9/60 = ____/100 = ____

b) 24/60 = ____/100 = ____

**5** Skriv som bråk med så liten nämnare som möjligt [OO R28, OO R29] ‹bd-tillbrak:rakna›

a) 0,125 = ____

b) 2,625 = ____

**6** [HH 80, HH 86] ‹bd-vaxla:rakna›

a) Vilket tal ligger mitt emellan 3/4 och 1? Svara i decimalform. ____

b) Hur mycket är en fjärdedel av en tiondel? Svara i decimalform. ____

**7** [MM R2:22, OO G77] ‹bd-vaxla:rakna›

Ella köper 3/4 kg äpplen och 0,6 kg päron. Hur många kg frukt köper hon?

## Blad 4B

**1** [MM 85, QQ 45 (hitta felet; flerval kräver blad-karna-b, se avsnitt 4)] ‹bd-vaxla:rakna›

Bea skrev 1/5 = 0,5. Vilket är det rätta decimaltalet? ____

**2** Vilket tal ska stå i rutan? [II G63, QQ 18] ‹bd-tillbrak:rakna›

a) 0,6 = ▢/5

b) 0,6 = ▢/10

c) 0,25 = ▢/4

**3** Skriv bråket i decimalform och beräkna [MM 82, HH 67, QQ 51] ‹bd-vaxla:rakna›

a) 3/4 + 0,1 = ____

b) 0,8 − 1/5 = ____

**4** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, OO R27, QQ R28] ‹bd-forlang:rakna›

a) 21/60 = ____/100 = ____

b) 12/40 = ____/100 = ____

**5** Skriv som bråk med så liten nämnare som möjligt [OO R28, OO R29] ‹bd-tillbrak:rakna›

a) 0,375 = ____

b) 1,875 = ____

**6** [HH 80, HH 86] ‹bd-vaxla:rakna›

a) Vilket tal ligger mitt emellan 1/2 och 1? Svara i decimalform. ____

b) Hur mycket är en halv tiondel? Svara i decimalform. ____

**7** [MM R2:22, OO G77] ‹bd-vaxla:rakna›

Omar köper 2/5 kg druvor och 0,75 kg bananer. Hur många kg frukt köper han?

### Facit Blad 4

**Blad 4A**

**1** 0,25

**2** a) 2   b) 4   c) 3

**3** a) 0,55   b) 0,4

**4** a) 15/100 = 0,15   b) 40/100 = 0,4

**5** a) 1/8   b) 2 5/8

**6** a) 0,875   b) 0,025

**7** 1,35 kg

**Blad 4B**

**1** 0,2

**2** a) 3   b) 6   c) 1

**3** a) 0,85   b) 0,6

**4** a) 35/100 = 0,35   b) 30/100 = 0,3

**5** a) 3/8   b) 1 7/8

**6** a) 0,75   b) 0,05

**7** 1,15 kg

---

# Moment 2 Tiondelar och hundradelar

**Stegring:** Blad 1 decimaltal till bråk via tiondelar och förläng till hundradelar (dagens grundblad, nivå 1-delen) → Blad 2 hundradelar som förkortas, förläng från tjugondelar och tjugofemtedelar, förkorta till hundradelar (nivå 2-delen) → Blad 3 lästal (meter och centimeter, liter och centiliter, kronor) → Blad 4 ökad svårighet (hitta felet, hur många hundradelar, förkorta och förläng, enklaste form i två steg).

## Blad 1A

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N1 · MM 77, II G61] ‹bd-hundra:rakna›

a) 0,5 = ____

b) 0,3 = ____

c) 0,4 = ____

d) 0,7 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N1 · MM 87, II G62] ‹bd-forlang:rakna›

a) 3/4 = ____/100 = ____

b) 1/2 = ____/100 = ____

c) 1/5 = ____/100 = ____

d) 3/10 = ____/100 = ____

**3** Skriv talet i hundradelar [JJ 158, LL 1107, LL 1108 (blandat)] ‹bd-hundra:rakna›

a) 0,35 = __ hundradelar

b) 0,6 = __ hundradelar

c) 7 tiondelar = __ hundradelar

## Blad 1B

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N1 · MM 77, II G61] ‹bd-hundra:rakna›

a) 0,9 = ____

b) 0,1 = ____

c) 0,6 = ____

d) 0,8 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N1 · MM 87, II G62] ‹bd-forlang:rakna›

a) 1/4 = ____/100 = ____

b) 2/5 = ____/100 = ____

c) 4/5 = ____/100 = ____

d) 9/10 = ____/100 = ____

**3** Skriv talet i hundradelar [JJ 158, LL 1107, LL 1108 (blandat)] ‹bd-hundra:rakna›

a) 0,48 = __ hundradelar

b) 0,9 = __ hundradelar

c) 3 tiondelar = __ hundradelar

### Facit Blad 1

**Blad 1A**

**1** a) 1/2   b) 3/10   c) 2/5   d) 7/10

**2** a) 75/100 = 0,75   b) 50/100 = 0,5   c) 20/100 = 0,2   d) 30/100 = 0,3

**3** a) 35   b) 60   c) 70

**Blad 1B**

**1** a) 9/10   b) 1/10   c) 3/5   d) 4/5

**2** a) 25/100 = 0,25   b) 40/100 = 0,4   c) 80/100 = 0,8   d) 90/100 = 0,9

**3** a) 48   b) 90   c) 30

## Blad 2A

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N2 · MM 94] ‹bd-hundra:rakna›

a) 0,05 = ____

b) 0,12 = ____

c) 0,45 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N2 · MM 88, MM 92] ‹bd-forlang:rakna›

a) 1/20 = ____/100 = ____

b) 3/25 = ____/100 = ____

c) 7/10 = ____/100 = ____

**3** Förkorta till hundradelar och skriv som decimaltal [OO G69, OO G70, MM 90] ‹bd-forlang:rakna›

a) 8/200 = ____/100 = ____

b) 30/200 = ____/100 = ____

c) 42/600 = ____/100 = ____

**4** Skriv decimaltalet i bråkform och förläng bråket till hundradelar [MM 94 · OO G68 (blandat)]

a) 0,24 = ____ ‹bd-hundra:rakna›

b) 7/20 = ____/100 = ____ ‹bd-forlang:rakna›

## Blad 2B

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N2 · MM 94] ‹bd-hundra:rakna›

a) 0,15 = ____

b) 0,08 = ____

c) 0,35 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N2 · MM 88, MM 92] ‹bd-forlang:rakna›

a) 9/20 = ____/100 = ____

b) 4/25 = ____/100 = ____

c) 3/50 = ____/100 = ____

**3** Förkorta till hundradelar och skriv som decimaltal [OO G69, OO G70, MM 90] ‹bd-forlang:rakna›

a) 6/200 = ____/100 = ____

b) 18/300 = ____/100 = ____

c) 90/500 = ____/100 = ____

**4** Skriv decimaltalet i bråkform och förläng bråket till hundradelar [MM 94 · OO G68 (blandat)]

a) 0,16 = ____ ‹bd-hundra:rakna›

b) 11/20 = ____/100 = ____ ‹bd-forlang:rakna›

### Facit Blad 2

**Blad 2A**

**1** a) 1/20   b) 3/25   c) 9/20

**2** a) 5/100 = 0,05   b) 12/100 = 0,12   c) 70/100 = 0,7

**3** a) 4/100 = 0,04   b) 15/100 = 0,15   c) 7/100 = 0,07

**4** a) 6/25   b) 35/100 = 0,35

**Blad 2B**

**1** a) 3/20   b) 2/25   c) 7/20

**2** a) 45/100 = 0,45   b) 16/100 = 0,16   c) 6/100 = 0,06

**3** a) 3/100 = 0,03   b) 6/100 = 0,06   c) 18/100 = 0,18

**4** a) 4/25   b) 55/100 = 0,55

## Blad 3A

**1** [HH 65, HH 66] ‹bd-hundra:rakna›

Ett längdhopp mäts till 4 m och 35 hundradels meter. Skriv längden som decimaltal.

**2** [II B26, QQ B35] ‹bd-hundra:rakna›

En penna är 0,14 m lång. Hur många hundradels meter är det? ____

**3** [II B27, QQ B36] ‹bd-forlang:rakna›

En flaska rymmer 3/4 liter. Hur många hundradels liter (centiliter) är det? ____ cl

**4** [OO G77] ‹bd-forlang:rakna›

Leo har sprungit 7/20 km. Skriv sträckan i kilometer som decimaltal.

**5** [MM R2:22] ‹bd-forlang:rakna›

Sara har 1/4 av en hundralapp kvar. Hur många kronor är det? ____ kr

## Blad 3B

**1** [HH 65, HH 66] ‹bd-hundra:rakna›

Ett längdhopp mäts till 3 m och 8 hundradels meter. Skriv längden som decimaltal.

**2** [II B26, QQ B35] ‹bd-hundra:rakna›

En sax är 0,27 m lång. Hur många hundradels meter är det? ____

**3** [II B27, QQ B36] ‹bd-forlang:rakna›

En flaska rymmer 2/5 liter. Hur många hundradels liter (centiliter) är det? ____ cl

**4** [OO G77] ‹bd-forlang:rakna›

Mia har sprungit 9/25 km. Skriv sträckan i kilometer som decimaltal.

**5** [MM R2:22] ‹bd-forlang:rakna›

Nils har 3/5 av en hundralapp kvar. Hur många kronor är det? ____ kr

### Facit Blad 3

**Blad 3A**

**1** 4,35 m

**2** 14

**3** 75

**4** 0,35 km

**5** 25

**Blad 3B**

**1** 3,08 m

**2** 27

**3** 40

**4** 0,36 km

**5** 60

## Blad 4A

**1** [MM 85 (hitta felet; flerval kräver blad-karna-b, se avsnitt 4)] ‹bd-hundra:rakna›

Moa skrev 0,05 = 5/10. Vilket är det rätta bråket i enklaste form? ____

**2** Vilket tal ska stå i rutan? [JJ 158, MM 87]

a) 1,2 = __ hundradelar ‹bd-hundra:rakna›

b) 3/5 = ▢/100 ‹bd-forlang:rakna›

**3** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, QQ R28] ‹bd-forlang:rakna›

a) 13/20 = ____/100 = ____

b) 27/300 = ____/100 = ____

**4** Skriv decimaltalet som bråk i enklaste form [MM 94, OO R28] ‹bd-hundra:rakna›

a) 0,36 = ____

b) 0,85 = ____

## Blad 4B

**1** [MM 85 (hitta felet; flerval kräver blad-karna-b, se avsnitt 4)] ‹bd-hundra:rakna›

Nils skrev 0,08 = 8/10. Vilket är det rätta bråket i enklaste form? ____

**2** Vilket tal ska stå i rutan? [JJ 158, MM 87]

a) 2,4 = __ hundradelar ‹bd-hundra:rakna›

b) 4/5 = ▢/100 ‹bd-forlang:rakna›

**3** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, QQ R28] ‹bd-forlang:rakna›

a) 17/25 = ____/100 = ____

b) 42/200 = ____/100 = ____

**4** Skriv decimaltalet som bråk i enklaste form [MM 94, OO R28] ‹bd-hundra:rakna›

a) 0,64 = ____

b) 0,55 = ____

### Facit Blad 4

**Blad 4A**

**1** 1/20

**2** a) 120   b) 60

**3** a) 65/100 = 0,65   b) 9/100 = 0,09

**4** a) 9/25   b) 17/20

**Blad 4B**

**1** 2/25

**2** a) 240   b) 80

**3** a) 68/100 = 0,68   b) 21/100 = 0,21

**4** a) 16/25   b) 11/20

---

## 6 Det som inte ingår i den här filen

- Test: ett "<momentet>, Test 1" per moment skrivs när bladen är godkända. Dagens test grundblad nivå 1 och 2 är underlaget.
- Metodträningen står i `k1-d4-metodtraning.md`.

## 7 Kontroll med skript

- Facit: alla 152 deluppgifter är räknade om med exakta bråk (bråk = decimaltal = blandad form, förlängningen har nämnaren 100, svaret är i enklaste form, luckorna och lästalen räknade). Fel: inga.
- Flerval: finns inte i d4 (den äldre kärnan saknar formatet).
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Inga tal gemensamma mellan A och B i samma uppgift utöver 0–10, 20, 25, 50 och 100. Rest: inga.
- Bladen mot metodträningen: 0 krockar.
- Löven: alla som används finns i K1_TAXONOMI (4 st).
