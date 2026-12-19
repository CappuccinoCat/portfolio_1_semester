# 1. Projektbeskrivelse

- Projektet er et professionelt, responsivt onlineportfolio og et eksamensprojekt på første semester af multimediedesigneruddannelsen.
- Portfolioet skal præsentere brugerens profil inden for UI-design og frontendudvikling samt brugerens udvalgte projektcases.
- Hjemmesiden er planlagt som en one-page-forside med tre separate projektcases på hver sin underside.
- Brugerens færdige Figma-design og prototype er grundlaget for implementeringen.
- Hjemmesiden skal understøtte light mode og dark mode og kunne offentliggøres som en statisk hjemmeside.

# 2. Teknologier

- Brug HTML5, CSS og Vanilla JavaScript.
- Brug ingen frameworks, herunder CSS-frameworks, og ingen backend, databaser, serverlogik eller API-endpoints.
- Introducér kun tredjepartsbiblioteker eller andre afhængigheder med brugerens godkendelse og inden for projektets teknologiske rammer.
- Brug kun en buildproces eller package manager, hvis brugeren udtrykkeligt godkender det.

# 3. Projektstruktur

Brug denne mappestruktur som udgangspunkt, når brugeren beder om implementering. `portfolio/` betegner projektets rodmappe.

```text
portfolio/
├── AGENTS.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
```

- Placér hver projektcase i sin egen HTML-fil. [SKAL AFKLARES] Bekræft det endelige antal caseundersider og deres filnavne med brugeren, inden filerne oprettes.
- Hold HTML, CSS, JavaScript og billeder adskilt. Anvend fælles CSS og JavaScript på tværs af relevante sider.
- Begræns mappestrukturen til de mapper og filer, opgaven kræver. Brug eksisterende billeder og andre assets, som brugeren har leveret.
- Redigér aldrig `.idea/` eller andre IDE-specifikke filer.
- Opret kun ekstra sider, demoer eller testfiler med brugerens godkendelse.

# 4. Arbejdsform

## Før ændringer

- Undersøg relevante filer og kode, så du forstår den eksisterende implementering.
- Identificér og følg projektets mønstre, navngivning og mappestruktur.
- Spørg brugeren, når oplysninger mangler eller er tvetydige. Markér uafklarede krav med `[SKAL AFKLARES]`.
- Afklar væsentlige beslutninger med brugeren, før du handler på en antagelse.

## Under arbejdet

- Følg projektets struktur og konventioner. Genbrug eksisterende kode, CSS-klasser, komponenter og mønstre, hvor de passer til opgaven.
- Begræns ændringerne til det, der er nødvendigt for den aktuelle opgave. Undgå unødvendig refaktorering og overengineering.
- Bevar eksisterende funktionalitet, medmindre opgaven specifikt kræver en ændring.
- Gennemgå relaterede filer og berørte sider for konsekvenser af ændringerne.
- Implementér portfolioet trinvist efter brugerens instruktioner. Påbegynd først implementeringen, når brugeren beder om det.

# 5. Andre vigtige ting ift. projekt

- Følg Figma-designet for farver, typografi, afstande, layout, komponenter og visuelt hierarki. Afklar eventuelle designændringer med brugeren.
- Brug semantisk HTML og beskrivende navne. Brug CSS custom properties til fælles designværdier som farver, typografi og afstande.
- Prioritér responsivt design, webtilgængelighed, teknisk SEO og ydeevne. Sørg for visuel og funktionel konsistens på tværs af siderne.
- Skriv enkel, læsbar og vedligeholdelsesvenlig kode, der passer til første semester af multimediedesigneruddannelsen.
- Brug kun tekster, billeder, projektbeskrivelser og kontaktoplysninger, som brugeren har leveret eller godkendt. Opfind aldrig indhold, kompetencer, erfaringer eller projektresultater.

# 6. Begrænsninger

- Implementér udelukkende med HTML, CSS og Vanilla JavaScript. Hold implementeringen fri for frameworks, biblioteker, backend og databaser.
- Indhent brugerens godkendelse, før du tilføjer funktionalitet, indhold eller projektkrav eller ændrer portfolioets visuelle identitet.
- Hold uvedkommende filer og IDE-metadata uden for ændringerne. Ændr kun eksisterende funktionalitet, når den aktuelle opgave kræver det.
- Afslut altid en større, færdiggjort ændring med en lokal Git-commit, når relevante kontroller er gennemført. Det gælder fx en ny funktion, en hel sektion eller en sammenhængende omarbejdning på tværs af filer.
- Små rettelser som stavefejl, enkeltstående tekstændringer eller mindre justeringer kræver kun en commit, hvis brugeren beder om det.
- Push eller deployment kræver fortsat brugerens instruktion.

# 7. Test og kvalitet

- Brug kun test-, build- og valideringskommandoer, der findes og kan dokumenteres i projektet. Opfind aldrig scripts eller kommandoer.
- Kontrollér berørte sider og funktioner efter ændringer. Gennemgå navigation, responsivitet, indholdsoverløb, læsbarhed og layout.
- Afprøv relevante interaktioner, herunder light mode og dark mode.
- Kontrollér tastaturnavigation, kontrast, billeders alt-tekster og semantisk HTML.
- Rapportér fejl, risici, manglende validering og mulige sideeffekter. Angiv, hvilke problemer der allerede fandtes, og hvilke der skyldes ændringen.
- Forklar kort, hvilke relevante kontroller der eventuelt måtte udelades, og hvorfor.

# 8. Svar fra CODEX

Hold afsluttende svar korte, konkrete og fokuserede på resultatet. Brug formatet nedenfor, og udelad kun punkter, der er irrelevante for opgaven.

```text
- Ændret: Kort beskrivelse af resultatet.
- Filer/områder: Centrale berørte filer eller sider.
- Kontrol: Udførte tests og manuelle kontroller.
- Bemærkninger: Relevante fejl, risici, begrænsninger og uafklarede forhold.
```
