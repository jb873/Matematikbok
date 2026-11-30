<!-- KÄLLA: mönsterchatten, 2026-11-30, version 1. Kontrollräknad av ramverkschatten 2026-11-30: alla tio regler stämmer mot figurbeskrivningarna för figur 1–3 och den allmänna figuren (bland annat T-formen (2n − 1) + (n − 1) = 3n − 2, triangelremsan 2(2n − 1) + 1 = 4n − 1, diagonalerna (3n + 1) + 2(n − 1) + 1 = 5n, ramen (4)(n + 2) − 2n = 2n + 8, vinkeln (n + 1) + (n − 1) = 2n). Godkännande av de nya familjerna: Joachim. ÄNDRINGAR: inga. RITNING: schematiskt som de befintliga familjerna (mynt, rosor och lavendel som cirklar i två färger, bord som rektanglar med platser som prickar); inga dekorativa bilder. Familj 3 och 8 ritas efter beskrivningen, inte efter boken. PLACERING: doc/innehall/k3-d2-monster-figurfamiljer.md -->

---

# Mönster åk 7 – nya figurfamiljer, version 1

Det här är ett förslag till tio nya figurfamiljer, som komplement till de tio i svg-monster.js. Alla kommer från uppgifter i de sex inscannade sjuorna. Reglerna är kontrollerade med skript för figur 1–6 (2026-11-30). Steg 1-filerna är inte ändrade.

**Bokkoder:** GG Modul 7, HH Matematik X, II Matte Direkt 7, JJ Prio 7, KK Mondo 7, LL Formula 7.

## De tio befintliga familjerna (för jämförelse)

| Familj | Regel | Differens |
| --- | --- | --- |
| Kulor i rad | 2n − 1 | 2 |
| Prickar i triangel | 2n + 1 | 2 |
| Trianglar av stickor | 2n + 1 | 2 |
| Kvadrater av stickor | 3n + 1 | 3 |
| Bollar i två rader | 3n + 2 | 3 |
| Kulor i block om 2 · 2 | 4n | 4 |
| Knappar som formar en fyra | 4n + 1 | 4 |
| Sexhörningar | 5n + 1 | 5 |
| Långa sexhörningar | 5n + 1 | 5 |
| Blå och röda kulor | blå 4n, totalt 6n − 1 | 4 och 6 |

Sju av de tio familjerna har differensen 2–3 eller ett startvärde på +1. Ingen har ett negativt startvärde utom kulor i rad, och ingen har differensen 6 i en enkel familj.

---

## Förslag: tio nya familjer

### 1 Fristående trianglar av stickor — 3n

- **Figur 1:** 1 triangel av 3 stickor.
- **Figur 2:** 2 trianglar i rad som inte rör varandra (6 stickor).
- **Figur 3:** 3 sådana trianglar (9 stickor).
- **Talföljd:** 3   6   9   12   15   18
- **Förlaga:** LL Aktivitet 1:1 A, GG 2154, GG Exempel 20.
- **Varför den behövs:** den ser ut som trianglar av stickor (2n + 1), men stickorna delas inte. Paret visar varför delade stickor ger en annan regel. Den är alltså ingen dekorativ variant: regeln är en annan, och skillnaden är själva poängen.

### 2 Femkronor i T-form — 3n − 2

- **Figur 1:** 1 mynt.
- **Figur 2:** 3 mynt i en rad och 1 mynt ovanpå det mittersta (4 mynt).
- **Figur 3:** 5 mynt i en rad och 2 mynt staplade ovanpå det mittersta (7 mynt).
- **Talföljd:** 1   4   7   10   13   16
- **Förlaga:** HH Tillsammans s. 138 (femkronor).
- **Varför den behövs:** figur 1 följer inte det man först tror. Differensen är 3, men figur 1 har bara 1 mynt. Startvärdet är negativt (−2).

### 3 Triangelremsa av stickor — 4n − 1

- **Figur 1:** 1 triangel (3 stickor).
- **Figur 2:** en remsa av 3 trianglar, 2 med spetsen uppåt och 1 med spetsen nedåt mellan dem (7 stickor).
- **Figur 3:** en remsa av 5 trianglar (11 stickor).
- **Talföljd:** 3   7   11   15   19   23
- **Förlaga:** JJ 77.
- **Varför den behövs:** figur 1 följer inte det man först tror. Den har 3 stickor men differensen är 4, eftersom det kommer två trianglar per figur.
- **Osäkerhet:** bilden i JJ 77 gick inte att läsa säkert. Regeln är rekonstruerad, så familjen bör ritas efter beskrivningen här.

### 4 Kvadrater av stickor med diagonaler — 5n

- **Figur 1:** 1 kvadrat med en diagonal (5 stickor).
- **Figur 2:** 2 kvadrater i rad som delar en sida. Den första har ett kryss (två diagonaler), den sista har en diagonal (10 stickor).
- **Figur 3:** 3 kvadrater i rad. De två första har kryss, den sista har en diagonal (15 stickor).
- **Talföljd:** 5   10   15   20   25   30
- **Förlaga:** GG 2176.
- **Varför den behövs:** differensen 5 utan startvärde. Den skiljer sig från sexhörningarna (5n + 1), som också har differensen 5.

### 5 Fristående sexhörningar av stickor — 6n

- **Figur 1:** 1 sexhörning av 6 stickor.
- **Figur 2:** 2 sexhörningar i rad som inte delar någon sticka (12 stickor).
- **Figur 3:** 3 sådana sexhörningar (18 stickor).
- **Talföljd:** 6   12   18   24   30   36
- **Förlaga:** LL 1004.
- **Varför den behövs:** differensen 6. Den bildar par med sexhörningar (5n + 1), på samma sätt som familj 1 med trianglar av stickor. LL 1004a är just den jämförelsen.

### 6 Långbord — 6n + 2

- **Figur 1:** 1 rektangulärt bord med 3 platser på varje långsida och 1 plats på varje kortände (8 platser).
- **Figur 2:** 2 bord ihopsatta på längden (14 platser).
- **Figur 3:** 3 bord ihopsatta (20 platser).
- **Talföljd:** 8   14   20   26   32   38
- **Förlaga:** GG 2178, KK 93.
- **Varför den behövs:** den största differensen bland familjerna och ett startvärde som inte är 0 eller 1. Den passar bra till omvända frågor i steg 5, eftersom båda böckerna frågar hur många bord som behövs för 50 personer.

### 7 Bord i rad — 2n + 2

- **Figur 1:** 1 fyrkantigt bord med 1 plats på varje sida (4 platser).
- **Figur 2:** 2 bord ihopsatta (6 platser).
- **Figur 3:** 3 bord ihopsatta (8 platser).
- **Talföljd:** 4   6   8   10   12   14
- **Förlaga:** HH 43, II 23.
- **Varför den behövs:** differensen 2 med startvärdet +2. De befintliga familjerna med differensen 2 har −1 och +1.

### 8 Rosor med lavendel — 4n + 2

- **Figur 1:** 1 ros med 6 lavendelplantor runt om.
- **Figur 2:** 2 rosor i rad. De delar på 2 lavendelplantor mellan sig (10 plantor).
- **Figur 3:** 3 rosor i rad (14 plantor).
- **Talföljd:** 6   10   14   18   22   26
- **Förlaga:** JJ 78.
- **Varför den behövs:** differensen 4 med startvärdet +2.
- **Osäkerhet:** i boken går det inte att se säkert om plantor delas mellan rosorna. Regeln är vår tolkning.

### 9 Ram av blå rutor runt vita — vita 2n, blå 2n + 8, totalt 4n + 8

- **Figur 1:** 2 vita rutor (1 bred och 2 höga) med en ram av blå rutor runt om. Ramen har 10 blå rutor.
- **Figur 2:** 2 · 2 vita rutor med en ram av 12 blå rutor.
- **Figur 3:** 2 · 3 vita rutor med en ram av 14 blå rutor.
- **Talföljd (blå):** 10   12   14   16   18   20
- **Förlaga:** GG 2167.
- **Varför den behövs:** figur 1 följer inte det man först tror. Differensen är bara 2, men startvärdet är 8. Familjen har också två delmönster (vita och blå) som kan användas i steg 5, på samma sätt som blå och röda kulor.

### 10 Knappar i vinkel — 2n

- **Figur 1:** 2 knappar i en rad.
- **Figur 2:** 3 knappar i en rad och 1 knapp ovanpå den sista (4 knappar).
- **Figur 3:** 4 knappar i en rad och 2 knappar staplade ovanpå den sista (6 knappar).
- **Talföljd:** 2   4   6   8   10   12
- **Förlaga:** HH 35.
- **Varför den behövs:** differensen 2 utan startvärde. HH 35 har 3n − 1 som felsvar, vilket kan användas som förlaga i steg 3.

---

## Spridning

| Differens | Befintliga | Nya |
| --- | --- | --- |
| 2 | 2n − 1, 2n + 1, 2n + 1 | 2n, 2n + 2, 2n + 8 |
| 3 | 3n + 1, 3n + 2 | 3n, 3n − 2 |
| 4 | 4n, 4n + 1 | 4n − 1, 4n + 2 |
| 5 | 5n + 1, 5n + 1 | 5n |
| 6 | (totalt 6n − 1) | 6n, 6n + 2 |
| 7 | – | – |

- Tre nya familjer har ett startvärde som inte följer det man först tror: 3n − 2, 4n − 1 och 2n + 8.
- Med de nya familjerna finns startvärdena −2, −1, 0, +1, +2 och +8.
- **Differensen 7 saknas.** Ingen av de sex böckerna har en figur med differensen 7. Vill du ha en sådan behöver den vara [författad].

## Avgränsning

- Fler figurer fanns i böckerna men togs inte med, eftersom de har samma regel som en befintlig familj:
  - kulor i rosett (LL 1014, 3n + 1)
  - rutor i kors (HH 50, 4n + 1)
  - prickar i ring (JJ 79, 4n + 1)
  - apelsiner (LL T2, 2n + 1)
  - plattor i två färger (II, 2n + 1)
  - husrad av stickor (JJ 81, 5n + 1)
- Kors av kvadrater av stickor (GG 2174, 12n − 8) togs inte med. Differensen är för stor för steg 1–3.
- Gula och blå kulor (LL P1) och tiokronor i pyramid (LL P3) togs inte med. De bygger på kvadrattal.
- Påsar med kolor (GG 2168) och klossar i trappa (HH 47, JJ 74) togs inte med. Regeln gick inte att läsa säkert på bilden.

---

## Ersättning av knappfyran i variant B, Blad 2 nr 6

**Förslag:** familj 4, kvadrater av stickor med diagonaler (5n).

Skälet är differensen. B Blad 2 har redan nr 3 (2n − 1, differensen 2), nr 4 (3n + 1, differensen 3) och nr 5 (6n − 1, differensen 6). Med 5n får bladet också en differens som inte finns där. Knappfyran (4n + 1) står samtidigt kvar bara i A Blad 2 nr 8.

Uppgiften blir så här:

**6** (Figur: kvadrater av stickor med diagonaler, figur 1, 2 och 3.) [GG 2176]

Skriv antalet stickor i figur 1–3 och fortsätt talföljden till figur 6.

Figur 1–6:   ____   ____   ____   ____   ____   ____

**Facit:** 5   10   15   20   25   30 (+5)

Talföljden 5   10   15   20 finns också som ren talföljd i böckerna (LL Aktivitet 1:1 C1, JJ 75a). Den hör ändå hit, eftersom figurserierna följer familjens regel, på samma sätt som i steg 1. Om du hellre vill undvika det kan femkronor i T-form (3n − 2, facit 1   4   7   10   13   16) ersätta knappfyran i stället. Då får bladet dock två figurer med differensen 3.
