# Charlotte Carstens’ portfolio

Åbn `index.html` i PhpStorms browser-preview. Forsiden og casesiderne `mokkabar.html`, `naturklar.html` og `horrorhouse.html` består af statisk HTML med fælles designværdier i `css/style.css` og fælles interaktioner i `js/script.js`. Casesider indlæser desuden `css/case.css`, som indeholder casekomponenterne og hver cases billedkompositioner. Portrætter, illustrationer, projektbilleder og ikoner ligger i `images/`. Skrifttyperne og deres licenser ligger i `assets/fonts/`.

## Komponenter

| Klasse | Anvendelse |
| --- | --- |
| `.container`, `.section`, `.section-heading` | Fælles indholdsbredde, sideafstand og centreret sektionsoverskrift. |
| `.site-header`, `.site-nav`, `.theme-toggle`, `.menu-toggle` | Navigation med ankerlinks, manuelt temavalg og mobilmenu. Menulinks og logo får en tyk streg, der glider ind fra venstre ved hover/fokus. Linket til den sektion, der er i fokus, får `aria-current` (sat af `js/script.js`), og stregen bliver stående. |
| `.button` | Fælles knap eller handlingslink. Brug `--primary` til den fyldte variant, `--secondary` til kontur, `--large` til projektsektionens kontaktlink og `--submit` til formularens fulde bredde. |
| `.text-link` | Teksthandling med pil på projektkortet. Understreger (også mail-links og “Alle projekter”) bliver tykkere ved hover. |
| `.info-box`, `.icon-card` | Kompetence med ikon, overskrift og tekst, eller kompakt værktøjskort med ikon og navn. |
| `.project-showcase`, `.project-panel`, `.project-card` | Projektsekvens, præsentation i vinduets højde og kort med billede, titel, metadata og handlinger. |
| `.project-marker` | Ankermål i dokumentets normale flow (fx `#mokkabar`). Et link til markøren placerer kortet midt i vinduet. |
| `.project-card__preview` | Projektets dekorative bagbillede, der kommer frem ved hover eller synligt tastaturfokus på desktop. |
| `.intro-text`, `.profile-facts` | Fremhævet introduktion og personlige oplysninger i en definitionsliste. |
| `.contact-form`, `.form-field` | Kontaktformular med tilknyttede fejlbeskeder. `--name` placerer navnefelterne side om side. |
| `.social-links`, `.site-footer`, `.logo` | Profillinks, sidefod og CC-link til toppen. Kontaktsektionen og footeren har samme markup på alle sider: ændres de, skal ændringen laves i `index.html`, `mokkabar.html`, `naturklar.html` og `horrorhouse.html`. |
| `.scroll-top` | Rund “til toppen”-knap i primærfarven med mørk pil, fast nederst til højre på alle sider. Vises først, når siden er scrollet mere end én skærmhøjde ned (`data-visible` sat af `js/script.js`). |
| `.visually-hidden`, `.skip-link` | Tilgængelige feltetiketter og tastaturgenvej til hovedindholdet. |

### Casekomponenter (`css/case.css`)

Navnene er generelle, så NaturKlar og HorrorHouse kan genbruge dem.

| Klasse | Anvendelse |
| --- | --- |
| `.text-link--back` | “Alle projekter” med venstrepil. Linker eksplicit til `index.html#projekter`. |
| `.case-hero` | Casens intro: tilbagelink, H1, intro, handlinger (genbruger `.hero__actions`) og billede. På mobil står billedet før teksten. `.case-hero__role` er et valgfrit afsnit efter introen om egen rolle (HorrorHouse). |
| `.screenshot-stack` | To skærmbilleder oven på hinanden. Det bagerste vipper frem ved hover som Figmas hover-variant. `--back-bottom` beskærer det bagerste billede fra bunden (HorrorHouse). |
| `.case-meta` | Projektfakta i en definitionsliste: vandret på desktop, to kolonner på mobil. |
| `.card-track` | Infobokse (`.info-box--compact`) side om side på desktop og som vandret, native scrollbar række med snap og fremdriftsbjælke på mobil. |
| `.process`, `.process__step` | Nummereret proces i en ordnet liste med stiplede forbindelser: vandret på desktop, lodret på tablet og mobil (til og med 1080 px). Linjerne fyldes med orange (`--progress-line`) ved scroll (`--fill`), og cirklerne markeres i samme farve (`data-active`), begge sat af `js/script.js`. `.process--five` giver plads til fem trin (HorrorHouse). |
| `.project-showcase--results` | Projektsekvensen brugt til casens resultater med bredere sidemargen. Genbruger `.project-panel` og `.project-marker`. |
| `.result-card` | Resultat med billedkomposition og forklarende tekst. Kompositionen styres af modifikatorer: MokkaBar bruger `--design`, `--access` og `--performance`, NaturKlar bruger `--journey`, `--code` og `--packing`, HorrorHouse bruger `--identity`, `--animation`, `--focus` og `--quality`. Billedlagene er `__shot--desktop`, `--phone`, `--before`, `--after`, `--code`, `--diagram` (grafik med kant) og `--detail` (nærbillede over hovedbilledet, også som `<picture>`). |
| `.screenshot-stack--centered` | Beskærer heroens forreste skærmbillede fra midten på mobil (NaturKlar) i stedet for fra toppen. |
| `.case-actions`, `.case-reflection` | Gentagne projekthandlinger og refleksionssektionen. |

H1–H3 følger de tilsvarende designstile. H4 er afledt af H3 med PT Sans Bold i 18/24 px. Mobilens sektionsoverskrifter bruger JetBrains Mono ExtraBold, mens korttitlerne bevarer PT Sans.

## Interaktioner

- Første besøg starter i lyst tema. Sol-/måneknappen skifter tema på den åbne side. Det valgte tema gendannes fra `localStorage`, når lageret er tilgængeligt.
- Projektsekvensen (`setupShowcase`) bruges både til forsidens projekter og casens resultater. Kortene scroller med siden og står så tæt, at det næste kort titter frem i bunden af vinduet. Afstanden styres af `--project-gap`, og pladsen til det næste kort af `--project-peek`. Begge sidder på `.project-showcase` med mindre værdier på lave skærme og mobil. Billederne skaleres ned efter den plads, der er tilbage. Scrollpositionen styrer løbende, hvor tydeligt kortet er: kortet i midten af vinduet står helt klart, og over og under midten toner kortet ned og bliver op til 20 % mindre. Et kort med tastaturfokus står altid klart. Ved reduceret bevægelse står alle kort helt klart, og kort, der er højere end vinduet, fx ved stor zoom, toner ikke ned.
- Opgavekortene scroller vandret på mobil med native scroll. Fremdriftsbjælken følger scrollpositionen, og rækken kan nås med tabulatortasten og scrolles med piletasterne.
- Hover giver kompetencebokse og værktøjskort den kraftigere kant fra Figma. Projektkortenes bagbillede bruger Figmas bevægelse på 300 ms. Ved reduceret bevægelse vises billedet med det samme.
- Kontaktformularen simulerer prototypens kvittering lokalt. JavaScript kontrollerer felterne, stopper indsendelsen og viser “Tak for din besked!”. Beskeder hverken sendes eller gemmes. Redigering gør knappen tilgængelig igen.
- Temavalget gemmes under nøglen `portfolio-theme` og følger med mellem forsiden og casesiderne.
- MokkaBars destinationer er verificeret: live website `https://cappuccinocat.github.io/coffee-shop/` og GitHub `https://github.com/cappuccinocat/coffee-shop`.
- NaturKlars destinationer er leveret af brugeren: live website `https://naturklar.cappuccinocat.dk` og GitHub `https://github.com/CappuccinoCat/NaturKlar`.
- Profillinks: GitHub `https://github.com/CappuccinoCat`. LinkedIn bruger midlertidigt `#` og er markeret med `TODO(social)`.
- HorrorHouses destinationer er leveret af brugeren: live website `https://horrorhouse.cappuccinocat.dk/` og GitHub `https://github.com/CappuccinoCat/Tema-3`.
- HorrorHouses edderkopanimation vises som GIF (`images/horrorhouse-spider.gif`). Ved reduceret bevægelse vises i stedet et stillbillede (`images/horrorhouse-spider-still.webp`).

## Bevidste afvigelser fra Figma (NaturKlar)

- Mobilframens “Fra Figma til kode” indeholder et skærmbillede af MokkaBars mobilmenu (node 2339:3519). Siden bruger i stedet NaturKlars CSS-kodeudsnit fra desktopframen (node 2303:2981) i mobilkompositionens placering.
- Mobilens temaknap peger i prototypen på MokkaBars mørke frame. Siden skifter tema på stedet med den fælles temaknap.
- Billedlag med navne som “mokkabar desktop” og “performance before” er identificeret ud fra indholdet og gemt med beskrivende navne (`naturklar-*.webp`).
- “Live website” og “GitHub” peger i mobilprototypen på urelaterede sektioner. Siden linker i stedet til projektets live website og GitHub-repository.
- Kortstakkens klik-interaktion i prototypen er ufuldstændig og er ikke implementeret. Hover-varianten genbruger `.screenshot-stack`.
- Der findes ingen mørk mobilframe for NaturKlar. Mørkt tema på mobil er afledt af de fælles mørke tokens.
- Resultatkortene følger de fælles casekomponenter: skiftevis billede til venstre og højre, grå skillelinjer i stedet for kortkanter og ingen prikindikatorer, som på MokkaBar.
- Forbindelsespilene i “Fra brugerrejse til navigation” er Figmas originale stier, gemt uden eksportens baggrundsflader (`images/naturklar-journey-arrows.svg`).

## Bevidste afvigelser fra Figma (HorrorHouse)

- Figma-linket i opgaven peger på NaturKlars desktopframe (node 2303:2917). Siden er bygget efter HorrorHouse-framesene: desktop (node 2315:4424) og mobil (node 2339:3737).
- Siden følger MokkaBars og NaturKlars opbygning: resultaterne skifter mellem billede til venstre og højre, grå skillelinjer i stedet for kortkanter og ingen prikindikatorer.
- Nærbilledet i “UI-design og animation” er i Figma et udsnit af forsidens skærmbillede. Siden viser i stedet den leverede GIF af edderkopanimationen i samme placering.
- Mobilframens resultatintro er NaturKlars tekst. Siden bruger HorrorHouse-teksten fra desktopframen.
- Mobilframens procesoverskrift er “Processen”. Siden bruger desktopframens “Processen: Design Thinking” på alle skærmstørrelser.
- Billedlag med navne som “mokkabar desktop” og “performance before” er identificeret ud fra indholdet og gemt med beskrivende navne (`horrorhouse-*.webp`).
- Pilen i “Teknisk kvalitetssikring” er den samme skitsepil som hos MokkaBar (`images/sketch-arrow-curved.svg`), drejet 19,81° som i Figma.
