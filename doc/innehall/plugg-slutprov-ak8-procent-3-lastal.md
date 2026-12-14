<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-3-lastal-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-3-lastal.md
-->

# Plugg till slutprov åk 8 · Procent · 3 Lästal

Bok 3 av nio i Plugg till slutprov åk 8, del 3 Procent. Den testar lästal med huvudräkningsmetoderna, oftast i två led, och procentuell förändring utan miniräknare (planens moment 4, typ 1–2). Analysen står i `plugg-slutprov-ak8-procent-analys.md`.

- **Miniräknare:** av (provets flagga `miniraknare: false`).
- **Knappsatsen:** keypadOps `%`, tillagd för boken (beslut 2026-12-14).
- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som del 1 Taluppfattning och del 2 Algebra. En ruta per deluppgift (i lästal med två led en ruta per led, med etikett), inga givna svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen och svarsformen** står per deluppgift i facit: `form` (tal, procent, decimalform, enklaste form, ord), `enhet`, `metodled: true` där uppgiften säger "Skriv mellanleden." och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Formen `procent` (ett tal med procenttecken; kärnan läser "p %" som p/100 i kedjan) och ≈ i kedjan med avrundningsregeln är beslutade (Joachim 2026-12-14, analysens avsnitt 4).
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift, sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Talen** är nya: inga uttryck finns i sjuans procentplugg (k4-d3), i sjuans och åttans blad, banker eller test, eller två gånger i de nio böckerna. Undantagen står i analysen. Nämnaren är högst 96 (regeln från v2b, beslut 2026-12-14).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Andelen i lästal | `proc-andelen:rakna` | 1a det hela ges | 1b det hela räknas först · 1c delen som skillnad, sedan andelen | – |
| Procentuell förändring | `proc-andelen:rakna` | 2a sänkning | 2b höjning · 2c ökning | 2d sänkning, förenkla först |
| Nytt värde i två steg | `proc-delen:rakna` | 3a höjning | 3b rabatt · 3c lön | 3d procent som bråk |
| Det som är kvar | `proc-delen:rakna` | 4a elever | 4b liter | 4c gram |
| Det hela, sedan delen eller resten | `proc-hela:rakna` | 5a rabatten i kronor ges | 5b priset efter rabatten ges | 5c det hela och sedan delen |
| – | Jämföra två andelar (G 4269) | – | – | stryks: i bok 4 med miniräknare |
| – | Överlappande grupper (G B8) | – | – | stryks: problemlösning utan fast metod; inget tal att märka per led |
| – | Fyra för tre (G 4270) | – | – | stryks: enstaka uppgift; samma metod som procentuell förändring |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Andelen | `proc-andelen:rakna` |
| Delen | `proc-delen:rakna` |
| Det hela | `proc-hela:rakna` |

---

## Uppgifterna

### Andelen i lästal

**1** Lös uppgiften. Skriv mellanleden. [k4-d3 andelen nr 3–4; F 1001, 1012; G 4282; H K4, 5098] ‹proc-andelen:rakna›

a) I en kör sjunger 75 personer. 33 av dem sjunger tenor. Hur många procent sjunger tenor?   ____

b) I en påse finns 19 röda och 57 gröna kulor. Hur många procent av kulorna är röda?

Det hela:   ____

Andelen:   ____

c) På en skola går 150 elever. 96 av dem cyklar till skolan och 42 åker buss. Resten går. Hur många procent av eleverna går till skolan?

Går:   ____ elever

Andelen:   ____

### Procentuell förändring

**2** Lös uppgiften. Skriv mellanleden. [procent-ak8-plan moment 4 Blad 1: L s. 109, blå 17–23; J 838–848; G B5, 4252; H K5] ‹proc-andelen:rakna›

a) En tröja kostade 125 kr. Nu kostar den 90 kr. Hur många procent har priset sänkts?

Förändringen:   ____ kr

Procent:   ____

b) En biljett kostade 250 kr. Nu kostar den 315 kr. Hur många procent har priset höjts?

Förändringen:   ____ kr

Procent:   ____

c) Antalet elever på en skola ökade från 300 till 366. Hur många procent ökade antalet?

Förändringen:   ____

Procent:   ____

d) Ett pris sänktes från 84 kr till 63 kr. Hur många procent sänktes priset?

Förändringen:   ____ kr

Procent:   ____

### Nytt värde i två steg

**3** Lös uppgiften. Skriv mellanleden. [procent-ak8-plan moment 4 Blad 2: L blå 7–11; J 801–808; G A8, 4254; H K8] ‹proc-delen:rakna›

a) En jacka kostar 400 kr. Priset höjs med 15 %. Vad blir det nya priset?

Höjningen:   ____ kr

Nya priset:   ____ kr

b) En cykel kostar 2 400 kr. Den säljs med 30 % rabatt. Vad blir det nya priset?

Rabatten:   ____ kr

Nya priset:   ____ kr

c) Elias får 1 800 kr i månaden för ett jobb. Han får 4 % mer från nästa månad. Hur mycket får han då?

Höjningen:   ____ kr

Ny lön:   ____ kr

d) En lampa kostar 320 kr. Priset sänks med 25 %. Vad blir det nya priset?

Sänkningen:   ____ kr

Nya priset:   ____ kr

### Det som är kvar

**4** Lös uppgiften. Skriv mellanleden. [k4-d3 delen nr 5; G 4277, 4280, 4298] ‹proc-delen:rakna›

a) På en skola går 400 elever. 35 % av eleverna åker buss. Hur många elever åker inte buss?

Procent som inte gör det:   ____

Antal:   ____ elever

b) En tank rymmer 60 liter. 40 % av bensinen har gått åt. Hur många liter finns kvar?

Procent som är kvar:   ____

Kvar:   ____ liter

c) En påse mjöl väger 750 g. 24 % av mjölet har använts. Hur många gram finns kvar?

Procent som är kvar:   ____

Kvar:   ____ g

### Det hela, sedan delen eller resten

**5** Lös uppgiften. Skriv mellanleden. [k4-d3 hela nr 3–5; G 4258, 4274, 4294, 4297; H 5096] ‹proc-hela:rakna›

a) Rabatten på en tröja är 20 %. Det är 31 kr. Vad är ordinarie pris, och vad blir det nya priset?

Ordinarie pris:   ____ kr

Nya priset:   ____ kr

b) Efter 25 % rabatt kostar ett par skor 360 kr. Vad var ordinarie pris, och hur många kronor var rabatten?

Ordinarie pris:   ____ kr

Rabatten:   ____ kr

c) 80 % av en summa är 104 kr. Hur mycket är 40 % av summan?

100 %:   ____ kr

40 %:   ____ kr

---

## Facit

**1** a) 33/75 = 11/25 = 44/100 = 44 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Det hela: 19 + 57 = 76  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Andelen: 19/76 = 1/4 = 0,25 = 25 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Går: 150 − 96 − 42 = 12  (form: tal; enhet: elever; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Andelen: 12/150 = 2/25 = 8/100 = 8 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**2** a) Förändringen: 125 − 90 = 35  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 35/125 = 7/25 = 28/100 = 28 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Förändringen: 315 − 250 = 65  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 65/250 = 13/50 = 26/100 = 26 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Förändringen: 366 − 300 = 66  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 66/300 = 22/100 = 22 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

d) Förändringen: 84 − 63 = 21  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 21/84 = 1/4 = 0,25 = 25 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) Höjningen: 400/100 · 15 = 4 · 15 = 60  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 400 + 60 = 460  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Rabatten: 2 400/10 · 3 = 240 · 3 = 720  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 2 400 − 720 = 1 680  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Höjningen: 1 800/100 · 4 = 18 · 4 = 72  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Ny lön: 1 800 + 72 = 1 872  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

d) Sänkningen: 320/4 = 80  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 320 − 80 = 240  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) Procent som inte gör det: 100 % − 35 % = 65 %  (form: procent)  
   Antal: 400/100 · 65 = 4 · 65 = 260  (form: tal; enhet: elever; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Procent som är kvar: 100 % − 40 % = 60 %  (form: procent)  
   Kvar: 60/10 · 6 = 6 · 6 = 36  (form: tal; enhet: liter; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Procent som är kvar: 100 % − 24 % = 76 %  (form: procent)  
   Kvar: 750/100 · 76 = 7,5 · 76 = 570  (form: tal; enhet: g; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) Ordinarie pris: 31 · 5 = 155  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 155 − 31 = 124  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Ordinarie pris: 360/3 · 4 = 120 · 4 = 480  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Rabatten: 480 − 360 = 120  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) 100 %: 104/8 · 10 = 13 · 10 = 130  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   40 %: 130/10 · 4 = 13 · 4 = 52  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)
