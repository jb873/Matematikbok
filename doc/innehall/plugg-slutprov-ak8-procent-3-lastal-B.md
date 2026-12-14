<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-3-lastal-B-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-3-lastal-B.md
-->

# Plugg till slutprov åk 8 · Procent · 3 Lästal · variant B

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

a) I en kör sjunger 150 personer. 78 av dem sjunger sopran. Hur många procent sjunger sopran?   ____

b) I ett bibliotek finns 62 deckare och 138 andra böcker på en hylla. Hur många procent av böckerna är deckare?

Det hela:   ____

Andelen:   ____

c) På en skola går 150 elever. 87 av dem cyklar till skolan och 42 åker buss. Resten går. Hur många procent av eleverna går till skolan?

Går:   ____ elever

Andelen:   ____

### Procentuell förändring

**2** Lös uppgiften. Skriv mellanleden. [procent-ak8-plan moment 4 Blad 1: L s. 109, blå 17–23; J 838–848; G B5, 4252; H K5] ‹proc-andelen:rakna›

a) En mössa kostade 125 kr. Nu kostar den 110 kr. Hur många procent har priset sänkts?

Förändringen:   ____ kr

Procent:   ____

b) En konsertbiljett kostade 450 kr. Nu kostar den 522 kr. Hur många procent har priset höjts?

Förändringen:   ____ kr

Procent:   ____

c) Antalet medlemmar i en klubb ökade från 200 till 238. Hur många procent ökade antalet?

Förändringen:   ____

Procent:   ____

d) Ett pris sänktes från 115 kr till 92 kr. Hur många procent sänktes priset?

Förändringen:   ____ kr

Procent:   ____

### Nytt värde i två steg

**3** Lös uppgiften. Skriv mellanleden. [procent-ak8-plan moment 4 Blad 2: L blå 7–11; J 801–808; G A8, 4254; H K8] ‹proc-delen:rakna›

a) En väska kostar 300 kr. Priset höjs med 16 %. Vad blir det nya priset?

Höjningen:   ____ kr

Nya priset:   ____ kr

b) En dator kostar 6 300 kr. Den säljs med 30 % rabatt. Vad blir det nya priset?

Rabatten:   ____ kr

Nya priset:   ____ kr

c) Maja får 2 400 kr i månaden för ett jobb. Hon får 3 % mer från nästa månad. Hur mycket får hon då?

Höjningen:   ____ kr

Ny lön:   ____ kr

d) En matta kostar 520 kr. Priset sänks med 25 %. Vad blir det nya priset?

Sänkningen:   ____ kr

Nya priset:   ____ kr

### Det som är kvar

**4** Lös uppgiften. Skriv mellanleden. [k4-d3 delen nr 5; G 4277, 4280, 4298] ‹proc-delen:rakna›

a) På en skola går 600 elever. 45 % av eleverna cyklar. Hur många elever cyklar inte?

Procent som inte gör det:   ____

Antal:   ____ elever

b) En dunk rymmer 80 liter. 35 % av vattnet har gått åt. Hur många liter finns kvar?

Procent som är kvar:   ____

Kvar:   ____ liter

c) En påse socker väger 850 g. 22 % av sockret har använts. Hur många gram finns kvar?

Procent som är kvar:   ____

Kvar:   ____ g

### Det hela, sedan delen eller resten

**5** Lös uppgiften. Skriv mellanleden. [k4-d3 hela nr 3–5; G 4258, 4274, 4294, 4297; H 5096] ‹proc-hela:rakna›

a) Rabatten på en jacka är 20 %. Det är 65 kr. Vad är ordinarie pris, och vad blir det nya priset?

Ordinarie pris:   ____ kr

Nya priset:   ____ kr

b) Efter 25 % rabatt kostar ett par byxor 420 kr. Vad var ordinarie pris, och hur många kronor var rabatten?

Ordinarie pris:   ____ kr

Rabatten:   ____ kr

c) 80 % av en summa är 112 kr. Hur mycket är 60 % av summan?

100 %:   ____ kr

60 %:   ____ kr

---

## Facit

**1** a) 78/150 = 13/25 = 52/100 = 52 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Det hela: 62 + 138 = 200  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Andelen: 62/200 = 31/100 = 31 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Går: 150 − 87 − 42 = 21  (form: tal; enhet: elever; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Andelen: 21/150 = 7/50 = 14/100 = 14 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**2** a) Förändringen: 125 − 110 = 15  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 15/125 = 3/25 = 12/100 = 12 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Förändringen: 522 − 450 = 72  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 72/450 = 4/25 = 16/100 = 16 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Förändringen: 238 − 200 = 38  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 38/200 = 19/100 = 19 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

d) Förändringen: 115 − 92 = 23  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 23/115 = 1/5 = 0,2 = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) Höjningen: 300/100 · 16 = 3 · 16 = 48  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 300 + 48 = 348  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Rabatten: 6 300/10 · 3 = 630 · 3 = 1 890  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 6 300 − 1 890 = 4 410  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Höjningen: 2 400/100 · 3 = 24 · 3 = 72  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Ny lön: 2 400 + 72 = 2 472  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

d) Sänkningen: 520/4 = 130  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 520 − 130 = 390  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) Procent som inte gör det: 100 % − 45 % = 55 %  (form: procent)  
   Antal: 600/100 · 55 = 6 · 55 = 330  (form: tal; enhet: elever; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Procent som är kvar: 100 % − 35 % = 65 %  (form: procent)  
   Kvar: 80/100 · 65 = 0,8 · 65 = 52  (form: tal; enhet: liter; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Procent som är kvar: 100 % − 22 % = 78 %  (form: procent)  
   Kvar: 850/100 · 78 = 8,5 · 78 = 663  (form: tal; enhet: g; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) Ordinarie pris: 65 · 5 = 325  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Nya priset: 325 − 65 = 260  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Ordinarie pris: 420/3 · 4 = 140 · 4 = 560  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Rabatten: 560 − 420 = 140  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) 100 %: 112/8 · 10 = 14 · 10 = 140  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   60 %: 140/10 · 6 = 14 · 6 = 84  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)
