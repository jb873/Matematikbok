<!-- KÄLLA: mönsterchatten, 2026-11-29, version 3 (variant A). Kontrollräknad av ramverkschatten: alla svar stämmer; v3 har exakt samma tal som v2, bara nytt skrivsätt. ÄNDRING (ramverkschatten): antagandena överst ersatta med besluten (placering, figurfamiljerna). PLACERING: doc/innehall/k3-d2-monster-steg1.md -->

---

# Mönster åk 7 – steg 1 Fortsätta talföljder, version 3 (variant A)

Version 3 är v2 med ett nytt skrivsätt för talföljder (beslut 2026-11-29). v1 och v2 finns kvar oförändrade. Analysen kommer nu från de inscannade sjuorna (monster-analys-v2.md) och har antal per bok. Facit är kontrollerat med skript 2026-11-29.

**Bokkoder:** GG Modul 7, HH Matematik X, II Matte Direkt 7, JJ Prio 7, KK Mondo 7, LL Formula 7. "Mönster N1" och "Mönster N2" är Nivå 1 och Nivå 2 i ditt Mönster-dokument.

**Beslut**
- Bladen byggs som tidigare: varje steg är ett moment med Blad 1, 2 och 3 i variant A och B (Joachim 2026-11-29). Mönster-dokumentet används bara som förlaga.
- Figurerna kommer bara från de tio figurfamiljer i js/motor/figur/svg-monster.js (bekräftat). Inga nya familjer behövs.

**Upplägg**

| Blad | Del | Innehåll |
| --- | --- | --- |
| 1 | Metoden | sorterad start (ökar, minskar, gånger och delat, ökningen växer), sedan blandat |
| 2 | Blandat | talföljder, tal som saknas, figurserier som läses av till en talföljd, para ihop med regel, välja talföljd till figur |
| 3 | Ökad svårighet | tal som saknas i början, talföljd ur en regel, första tal över en gräns, hitta felet |

- Bladen har ingen titel. På stegets sida heter de bara "Blad 1", "Blad 2" och "Blad 3".
- Bara blad 1 har rubriker som namnger sorten av talföljd. Blad 2 och 3 har inga sådana rubriker.
- Ordet differens används inte än. Det kommer i steg 2.
- Svaren är tal i rutor, para ihop eller val av A, B och C. Ingen fritext.
- Talföljder skrivs utan kommatecken och semikolon, med mellanrum mellan talen: 3   7   11   15   ____ och 0,9   0,7   0,5. På sidan visas mellanrummet som en tabb (fast, längre mellanrum), det sköter Code. Det gäller alla talföljder: uppgifter, svarsrader, alternativ och facit.

"____" är en svarsruta. "(Figur: …)" beskriver det som ska ritas. Hakparentesen anger förlagan och visas inte för eleven.

---

## Analys av läroböckerna (steg 1)

Antal räknas per deluppgift. "Antal i figur k" räknas till steg 1 när k ≤ 10.

| Uppgiftstyp | Förlagor (bok och nummer) | Antal | Format i boken |
| --- | --- | --- | --- |
| Talföljd som ökar | GG 2151a, 2155a, 2156a; JJ 75a, 75b, 80a; KK 77a; LL C1–C3, 1003, 1012, 1013, 1016, 1017, T3 | 27 | skriv tal |
| Talföljd som minskar, med negativa tal | GG 2151b, 2155b, 2156b, 2161c; JJ 75c; KK 77b | 6 | skriv tal |
| Talföljd med decimaltal | GG 2171a, 2171c; KK 89a | 3 | skriv tal |
| Gånger och delat | GG 2161b; KK 83b, 90b | 3 | skriv tal |
| Ökningen växer | KK 90a; LL 1018a–c | 4 | skriv tal |
| Talföljd med bråk | JJ 85a, 85b | 2 | skriv tal |
| Tal som saknas | GG 2161a, 2171b; JJ 76a–c; KK 83a, 88a, 88b, 89b; LL P5a–c | 12 | fyll i luckor |
| Hitta ett tidigare tal (baklänges) | GG 2168a; HH 38 | 2 | skriv tal |
| Talföljd ur en regel i ord eller en vardagssituation | GG 2158, 2159; LL 1021a, 1022a, 1024a | 7 | skriv tal |
| Para ihop talföljd med regel | GG 2160, 2162 | 2 | para ihop |
| Välja talföljd som passar en figurserie | LL 1004a, 1005a | 2 | flerval |
| Hitta felet | GG 2163; KK 85 | 2 | flerval + motivera |
| Figurserie: rita nästa figur | GG 2152a, 2153a m.fl.; II 13, 18; JJ 73a, 74a; KK 79a m.fl. | 15 | rita |
| Figurserie: antal i figur k (k ≤ 10) | alla sex böcker, t.ex. GG 2152b, HH 36, JJ 73b, KK 79b, LL 1004b | 44 | skriv tal |
| Figurserie: skriv talföljden eller fyll i tabell för figur 1–n | GG 2178a; JJ 74d, 79b; KK 93a; LL A1, B1, 1001a, 1002a, 1010a, 1011a, 1015a, D1a, D2a | 13 | fyll i tabell, skriv tal |
| Summan av de två föregående, flera möjliga fortsättningar, summor i sifferruta, summan av talföljd | LL 1019, 1020, 1023, 1022b–c, 1024b–c, 1025 | 16 | skriv tal, fritext |
| Kvadrattal | GG 2177; HH 48, 57; KK 91; LL P1d–f, P3 | 17 | skriv tal |

## Täckning

| Uppgiftstyp | Var den finns i steg 1 |
| --- | --- |
| Talföljd som ökar | Blad 1 nr 1, 5; Blad 2 nr 1 |
| Talföljd som minskar, med negativa tal | Blad 1 nr 2, 5; Blad 2 nr 1; Blad 3 nr 3b |
| Talföljd med decimaltal | Blad 1 nr 3, 5; Blad 2 nr 1c, 2d; Blad 3 nr 2d, 7 |
| Gånger och delat | Blad 1 nr 3, 5c, 5f; Blad 2 nr 2c, 7; Blad 3 nr 1d |
| Ökningen växer | Blad 1 nr 4, 5e; Blad 2 nr 1d; Blad 3 nr 5 |
| Talföljd med bråk | Blad 2 nr 1e. Nämnaren är ett primtal, så att svaren inte kan förkortas. |
| Tal som saknas | Blad 2 nr 2; Blad 3 nr 1 |
| Hitta ett tidigare tal (baklänges) | Blad 3 nr 1 (tal som saknas i början) |
| Talföljd ur en regel i ord eller en vardagssituation | Blad 3 nr 2 |
| Första tal över eller under en gräns | Blad 3 nr 3 |
| Para ihop talföljd med regel | Blad 2 nr 7 |
| Välja talföljd som passar en figurserie | Blad 2 nr 8 |
| Hitta felet | Blad 3 nr 4, 5, 7, 8 (flerval) och nr 6 (välj talföljd) |
| Figurserie: antal i figur k och talföljden för figur 1–n | Blad 2 nr 3–6; Blad 3 nr 8 |
| Figurserie: rita nästa figur | Stryks: eleven svarar inte med ritning. Figuren läses av till tal i stället (Blad 2 nr 3–6). |
| Summan av de två föregående, flera möjliga fortsättningar, summor i sifferruta, summan av talföljd | Stryks: problemlösning och fördjupning, bara i LL. Flera möjliga fortsättningar går inte att rätta med ett svar. |
| Antal i figur n med stora n, omvänd fråga | Flyttad till steg 5 Räkna med uttryck. |
| Differensen som begrepp | Flyttad till steg 2. |
| Kvadrattal | Stryks: potenser hör inte till åk 7. Talföljder med · 2 (Blad 1 nr 3a, 5c) är med som fortsättning, utan potenser. |

Ingen uppgift är [författad] längre, eftersom hitta felet nu har förlagor i GG 2163 och KK 85.

## Ändringar från v1

- Analysen kommer från de inscannade sjuorna och har antal.
- Hakparenteserna har förlagor ur de nya böckerna.
- **Blad 2:** nr 1d har bytts till 3   5   9   15, eftersom 2   4   8 är början på LL 1020. Nya uppgifter är nr 1e (bråk), nr 7 (para ihop) och nr 8 (välj talföljd till figur).
- **Blad 3:** nr 2a har bytts till start 4 och ökning 6, eftersom v1 gav samma talföljd som LL 1016b. Nr 4 har bytts till 6, 11, 16, 21, eftersom v1 började som ditt dokument (4   9   14). Nya uppgifter är nr 2e (vardagssituation) och nr 7 (decimaltal, hitta felet). Leo blir nr 8.

## Var uppgifterna kommer ifrån

Ingen talföljd är identisk med en talföljd i böckerna eller i ditt Mönster-dokument. Det är kontrollerat med skript mot de första tre talen. Två undantag finns. Figurserierna har samma regel som familjerna, till exempel trianglar av stickor 3   5   7, eftersom figurerna ska ritas ur samma familjer. Det gäller också svarsalternativ A i blad 2 nr 8 (5   9   13   17), som är den rätta talföljden för en figurfamilj.

---

# Blad 1

Skriv de tre nästa talen i talföljden.

**1** Talföljder som ökar [GG 2151, LL 1012, 1016, Mönster N2]

a) 3   7   11   15   ____   ____   ____

b) 12   18   24   30   ____   ____   ____

c) 7   16   25   34   ____   ____   ____

d) 45   57   69   81   ____   ____   ____

**2** Talföljder som minskar [GG 2151b, 2155b, JJ 75c]

a) 50   44   38   32   ____   ____   ____

b) 81   74   67   60   ____   ____   ____

c) 22   16   10   4   ____   ____   ____

d) 9   5   1   −3   ____   ____   ____

**3** Gånger och delat [GG 2161b, KK 83b, 90b]

a) 3   6   12   24   ____   ____   ____

b) 0,004   0,04   0,4   4   ____   ____   ____

c) 64 000   6 400   640   64   ____   ____   ____

d) 800   400   200   100   ____   ____   ____

**4** Ökningen växer [LL 1018, KK 90a]

a) 2   3   5   8   ____   ____   ____

b) 1   3   6   10   ____   ____   ____

c) 5   7   11   17   ____   ____   ____

d) 50   49   47   44   ____   ____   ____

**5** Blandat [GG 2155, 2171, KK 77, 89, LL 1012, 1018]

a) 1,2   1,8   2,4   3   ____   ____   ____

b) 40   33   26   19   ____   ____   ____

c) 7   14   28   56   ____   ____   ____

d) 0,9   0,7   0,5   0,3   ____   ____   ____

e) 4   5   7   10   ____   ____   ____

f) 3   30   300   3 000   ____   ____   ____

---

# Blad 2

**1** Skriv de tre nästa talen i talföljden. [JJ 75, KK 77, LL 1003, 1018, JJ 85]

a) 14   22   30   38   ____   ____   ____

b) 33   28   23   18   ____   ____   ____

c) 2,5   4   5,5   7   ____   ____   ____

d) 3   5   9   15   ____   ____   ____

e) 1/17   3/17   5/17   7/17   ____   ____   ____

**2** Vilka tal saknas i talföljderna? [JJ 76, KK 83, 88, LL P5]

a) 6   ____   20   27   ____   41

b) 90   81   ____   63   54   ____

c) 5   ____   500   ____   50 000

d) ____   2,1   2,8   ____   4,2

**3** (Figur: trianglar av stickor i rad, figur 1, 2 och 3.) [LL A1, B1, JJ 73, GG 2154]

Skriv antalet stickor i figur 1–3 och fortsätt talföljden till figur 6.

Figur 1–6: ____   ____   ____   ____   ____   ____

**4** (Figur: kulor i block om 2 · 2, ett block till per figur, figur 1, 2 och 3.) [LL 1011a]

Skriv antalet kulor i figur 1–3 och fortsätt talföljden till figur 6.

Figur 1–6: ____   ____   ____   ____   ____   ____

**5** (Figur: bollar i två rader. Figur 1 har 2 bollar i övre raden och 3 i undre, figur 2 har 3 och 5, figur 3 har 4 och 7.) [LL 1015a]

Skriv antalet bollar i figur 1–3 och fortsätt talföljden till figur 6.

Figur 1–6: ____   ____   ____   ____   ____   ____

**6** (Figur: sexhörningar av stickor i rad, figur 1, 2 och 3.) [LL 1005, KK 87]

Skriv antalet stickor i figur 1–3 och fortsätt talföljden till figur 6.

Figur 1–6: ____   ____   ____   ____   ____   ____

**7** Para ihop talföljden med rätt regel. [GG 2160, 2162]

A   6   13   20   27

B   2 000   200   20   2

C   45   38   31   24

D   0,6   6   60   600

1) Addera 7.

2) Subtrahera 7.

3) Multiplicera med 10.

4) Dividera med 10.

A ____   B ____   C ____   D ____

**8** (Figur: knappar som formar en fyra, figur 1, 2 och 3.) Vilken talföljd passar ihop med mönstret? [LL 1004a, 1005a]

A.   5   9   13   17

B.   4   8   12   16

C.   5   10   15   20

---

# Blad 3

**1** Vilka tal saknas i talföljderna? [JJ 76b, GG 2168a, HH 38]

a) ____   ____   15   19   23   27

b) ____   ____   54   46   38

c) ____   ____   −1   3   7   ____

d) ____   ____   0,1   1   10

**2** Skriv de fem första talen i talföljden. [GG 2158, 2159, LL 1024a]

a) Börja på 4. Öka med 6 varje gång.   ____   ____   ____   ____   ____

b) Börja på 40. Minska med 6 varje gång.   ____   ____   ____   ____   ____

c) Börja på 3. Nästa tal är dubbelt så stort som talet före, plus 1.   ____   ____   ____   ____   ____

d) Börja på 0,5. Öka med 0,25 varje gång.   ____   ____   ____   ____   ____

e) Sara springer 6 km första veckan. Varje vecka springer hon 2 km mer än veckan före. Hur långt springer hon varje vecka de fem första veckorna?   ____   ____   ____   ____   ____

**3** [LL C, GG 2155b]

a) Talföljden 3   8   13   18   … fortsätter på samma sätt. Vilket är det första talet som är större än 30?   ____

b) Talföljden 100   93   86   79   … fortsätter på samma sätt. Vilket är det första negativa talet?   ____

**4** Ida fortsatte talföljden 6   11   16   21 så här: 25   30   35. Vad har hon gjort fel? [GG 2163, KK 85]

A. Hon har ökat med 4 i det första steget i stället för med 5.   B. Hon har ökat med 5 hela tiden.   C. Inget är fel.

**5** Omar fortsatte talföljden 10   11   13   16 så här: 19   22   25. Vad har han gjort fel? [GG 2163, LL 1018]

A. Inget är fel.   B. Han har ökat med 3 hela tiden, men ökningen växer med 1 för varje steg.   C. Han har gångrat med 2.

**6** Vilken talföljd minskar med 3 varje gång? [GG 2160, KK 85]

A.   20   17   13   10

B.   5   2   −1   −4

C.   3   6   9   12

**7** Vilken av talföljderna är fel? [GG 2163, KK 85]

A.   2,7   2,8   2,9   3,0

B.   2,7   2,8   2,9   2,10

C.   2,7   2,9   3,1   3,3

**8** (Figur: kvadrater av stickor i rad, figur 1, 2 och 3.) Leo säger att figur 5 har 20 stickor, eftersom varje kvadrat har 4 stickor. Stämmer det? [LL 1002, GG 2163]

A. Ja, 5 · 4 = 20.   B. Nej, figur 5 har 16 stickor, eftersom kvadraterna delar stickor.   C. Nej, figur 5 har 15 stickor.

---

# Facit

Regeln står inom parentes och visas inte för eleven.

## Blad 1

**1** a) 19   23   27 (+4)  b) 36   42   48 (+6)  c) 43   52   61 (+9)  d) 93   105   117 (+12)

**2** a) 26   20   14 (−6)  b) 53   46   39 (−7)  c) −2   −8   −14 (−6)  d) −7   −11   −15 (−4)

**3** a) 48   96   192 (· 2)  b) 40   400   4 000 (· 10)  c) 6,4   0,64   0,064 (÷ 10)  d) 50   25   12,5 (÷ 2)

**4** a) 12   17   23 (+1, +2, +3 …)  b) 15   21   28 (+2, +3, +4 …)  c) 25   35   47 (+2, +4, +6 …)  d) 40   35   29 (−1, −2, −3 …)

**5** a) 3,6   4,2   4,8 (+0,6)  b) 12   5   −2 (−7)  c) 112   224   448 (· 2)  d) 0,1   −0,1   −0,3 (−0,2)  e) 14   19   25 (+1, +2, +3 …)  f) 30 000   300 000   3 000 000 (· 10)

## Blad 2

**1** a) 46   54   62 (+8)  b) 13   8   3 (−5)  c) 8,5   10   11,5 (+1,5)  d) 23   33   45 (+2, +4, +6 …)  e) 9/17   11/17   13/17 (+2/17)

**2** a) 13   34 (+7)  b) 72   45 (−9)  c) 50   5 000 (· 10)  d) 1,4   3,5 (+0,7)

**3** 3   5   7   9   11   13 (+2)

**4** 4   8   12   16   20   24 (+4)

**5** 5   8   11   14   17   20 (+3)

**6** 6   11   16   21   26   31 (+5)

**7** A 1, B 4, C 2, D 3

**8** A (5   9   13   17: +4 från 5)

## Blad 3

**1** a) 7   11 (+4)  b) 70   62 (−8)  c) −9   −5   11 (+4)  d) 0,001   0,01 (· 10)

**2** a) 4   10   16   22   28  b) 40   34   28   22   16  c) 3   7   15   31   63  d) 0,5   0,75   1   1,25   1,5  e) 6   8   10   12   14

**3** a) 33 (3   8   13   18   23   28   33)  b) −5 (… 9   2   −5)

**4** A (rätt: 26   31   36)

**5** B (rätt: 20   25   31)

**6** B (5 − 3 = 2, 2 − 3 = −1, −1 − 3 = −4. A minskar med 3, 4 och 3.)

**7** B (efter 2,9 kommer 3,0. C ökar med 0,2 hela tiden och är rätt.)

**8** B (4   7   10   13   16)
