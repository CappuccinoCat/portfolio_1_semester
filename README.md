# Charlotte Carstens’ portfolio

Åbn `index.html` i PhpStorms browser-preview. Forsiden og casesiderne `mokkabar.html`, `naturklar.html` og `horrorhouse.html` består af statisk HTML med fælles designværdier i `css/style.css` og fælles interaktioner i `js/script.js`. Casesider indlæser desuden `css/case.css`, som indeholder casekomponenterne og hver cases billedkompositioner. Portrætter, illustrationer, projektbilleder og ikoner ligger i `images/`. Skrifttyperne og deres licenser ligger i `assets/fonts/`.

## Komponenter

| Klasse | Anvendelse |
| --- | --- |
| `.container`, `.section`, `.section-heading` | Fælles indholdsbredde, sideafstand og centreret sektionsoverskrift. |
| `.site-header`, `.site-nav`, `.theme-toggle`, `.menu-toggle` | Navigation med ankerlinks, manuelt temavalg og mobilmenu. Menulinks og logo får en tyk streg, der glider ind fra venstre ved hover/fokus. Linket til den sektion, der er i fokus, får `aria-current` (sat af `js/script.js`), og stregen bliver stående. |
| `.button` | Fælles knap eller handlingslink. Brug `--primary` til den fyldte variant, `--secondary` til kontur, `--large` til projektsektionens kontaktlink og `--submit` til formularens fulde bredde. |
| `.text-link` | Teksthandling med pil på projektkortet. Understreger (også mail-links og “Alle projekter”) bliver tykkere ved hover. |
| `.info-box`, `.icon-card` | Kompetence med ikon, overskrift og tekst, eller kompakt værktøjskort med ikon og navn. `.info-box__proof` er kompetencens “Se det i:”-links til de resultatafsnit på casesiderne, der dokumenterer den (fx `mokkabar.html#resultat-optimering`). |
| `.project-grid`, `.project-card` | Forsidens projekter: to kort side om side og ét bredt kort (`.project-card--wide`) nederst, som stakkes på mobil. Kortet har billede (`__media`/`__image`), titel (`__caption`), en kort linje med rolle og dokumenteret resultat (`__summary`) samt ét link “Se casen” (`__link`), hvis klikflade dækker hele kortet. Billedet skifter til mobilversion under 700 px. |
| `.projects__cta`, `.projects__idea` | Kontaktknappen under projekterne med idéskitsen placeret lodret midt for knappen. |
| `.reveal` | Elementet toner ind nedefra, når det kommer til syne (se Interaktioner). `--i` forskyder elementer på samme række. |
| `.intro-text`, `.profile-facts` | Fremhævet introduktion og personlige oplysninger i en definitionsliste. |
| `.contact-form`, `.form-field` | Kontaktformular med tilknyttede fejlbeskeder. `--name` placerer navnefelterne side om side. |
| `.social-links`, `.site-footer`, `.logo` | Profillinks, sidefod og CC-link til toppen. Kontaktsektionen og footeren har samme markup på alle sider: ændres de, skal ændringen laves i `index.html`, `mokkabar.html`, `naturklar.html` og `horrorhouse.html`. |
| `.scroll-top` | Rund “til toppen”-knap i primærfarven med mørk pil, fast nederst til højre på alle sider. Vises først, når siden er scrollet mere end én skærmhøjde ned (`data-visible` sat af `js/script.js`). |
| `.visually-hidden`, `.skip-link` | Tilgængelige feltetiketter og tastaturgenvej til hovedindholdet. |

### Casekomponenter (`css/case.css`)

Navnene er generelle, så NaturKlar og HorrorHouse kan genbruge dem.

| Klasse | Anvendelse |
| --- | --- |
| `.text-link--back` | Pil-link til “Forrige projekt” (venstrepil) eller “Næste projekt” (højrepil). Pilen og understregningen følger temaet. |
| `.case-hero`, `.case-hero__nav` | Casens intro: forrige/næste-projekt øverst (`__nav`, ligger foran heroens baggrundscirkel), H1, intro, handlinger (genbruger `.hero__actions`; NaturKlar og HorrorHouse har også en Figma-knap) og billede. På mobil står billedet før teksten. `.case-hero__role` er afsnittet efter introen om egen rolle og findes på alle tre cases. |
| `.screenshot-stack` | To skærmbilleder oven på hinanden. Det bagerste vipper frem ved hover som Figmas hover-variant, ved tryk på touchskærme (`is-open`) og én gang automatisk, efter heroen er tonet ind. `--back-bottom` beskærer det bagerste billede fra bunden (HorrorHouse). |
| `.case-meta` | Projektfakta i en definitionsliste (Rolle, Type, Teknologier, Værktøjer og Resultat): én række på desktop, hvor lange værdier ombrydes i deres kolonne, ombrudt række på tablet og to kolonner på mobil, hvor et ulige sidste faktum fylder hele rækken. Resultat skal være dokumenteret på siden (fx PageSpeed-skærmbillederne). |
| `.card-track` | Infobokse (`.info-box--compact`) side om side på desktop og som vandret, native scrollbar række med snap og fremdriftsbjælke på mobil. |
| `.process`, `.process__step` | Nummereret proces i en ordnet liste med stiplede forbindelser: vandret på desktop, lodret på tablet og mobil (til og med 1080 px). Linjerne fyldes med orange (`--progress-line`) ved scroll (`--fill`), og cirklerne markeres i samme farve (`data-active`), begge sat af `js/script.js`. `.process--five` giver plads til fem trin (HorrorHouse). |
| `.project-showcase--results` | Casens resultater som en lodret række af kort med bredere sidemargen. Bruger `.project-panel` og `.project-marker` (markøren tegner den grå skillelinje mellem kortene). Hvert `.result-card` toner ind med `.reveal`. |
| `.result-card` | Resultat med billedkomposition og forklarende tekst. Kompositionen styres af modifikatorer: MokkaBar bruger `--design`, `--access` og `--performance`, NaturKlar bruger `--journey`, `--code` og `--packing`, HorrorHouse bruger `--identity`, `--animation`, `--focus` og `--quality`. Billedlagene er `__shot--desktop`, `--phone`, `--before`, `--after`, `--code`, `--diagram` (grafik med kant) og `--detail` (nærbillede over hovedbilledet, også som `<picture>`). |
| `.screenshot-stack--centered` | Beskærer heroens forreste skærmbillede fra midten på mobil (NaturKlar) i stedet for fra toppen. |
| `.case-actions`, `.case-reflection`, `.case-pager` | Gentagne projekthandlinger, refleksionssektionen og forrige/næste-projekt nederst (`.case-pager`, samme links som øverst i heroen). |

H1–H3 følger de tilsvarende designstile. H4 er afledt af H3 med PT Sans Bold i 18/24 px. Mobilens sektionsoverskrifter bruger JetBrains Mono ExtraBold, mens korttitlerne bevarer PT Sans.

## Interaktioner

- Første besøg starter i lyst tema. Sol-/måneknappen skifter tema på den åbne side. Det valgte tema gendannes fra `localStorage`, når lageret er tilgængeligt.
- Scroll-animationer: elementer med `.reveal` toner ind nedefra, mens de kommer ind på skærmen, og teksten i “Om mig” (`data-words`) lyser op ord for ord. Skitserne (`.about__tree`, `.projects__idea`, `.card-track__idea`) glider lidt langsommere end siden. Alt er rent CSS med `animation-timeline: view()`, og heroen toner ind ved indlæsning. Ord-opdelingen laves af `js/script.js`. I browsere uden understøttelse (fx Firefox) får `<html>` klassen `fx`, og `IntersectionObserver` i `js/script.js` toner `.reveal`-elementerne ind én gang. Ved reduceret bevægelse står alt stille og er synligt.
- Casenes hero: det bagerste skærmbillede vipper ud og ind én gang kort efter indlæsning, så det er tydeligt, at der er et billede bagved. Derefter vipper det ved hover (desktop) eller tryk (touch).
- Opgavekortene scroller vandret på mobil med native scroll. Fremdriftsbjælken følger scrollpositionen, og rækken kan nås med tabulatortasten og scrolles med piletasterne.
- Hover giver kompetencebokse og værktøjskort den kraftigere kant fra Figma. Projektkortene på forsiden er klikbare på hele fladen, og “Se casen” får synligt fokus, når kortet nås med tastaturet.
- Kontaktformularen simulerer prototypens kvittering lokalt. JavaScript kontrollerer felterne, stopper indsendelsen og viser “Tak for din besked!”. Beskeder hverken sendes eller gemmes. Redigering gør knappen tilgængelig igen. Felterne har skriftstørrelse 16 px på touchskærme, så iOS ikke zoomer ind.
- Temavalget gemmes under nøglen `portfolio-theme` og følger med mellem forsiden og casesiderne.
- MokkaBars destinationer er verificeret: live website `https://cappuccinocat.github.io/coffee-shop/` og GitHub `https://github.com/cappuccinocat/coffee-shop`.
- NaturKlars destinationer er leveret af brugeren: live website `https://naturklar.cappuccinocat.dk` og GitHub `https://github.com/CappuccinoCat/NaturKlar`.
- Profillinks: GitHub `https://github.com/CappuccinoCat`. LinkedIn bruger midlertidigt `#` og er markeret med `TODO(social)`.
- HorrorHouses destinationer er leveret af brugeren: live website `https://horrorhouse.cappuccinocat.dk/` og GitHub `https://github.com/CappuccinoCat/Tema-3`.
- HorrorHouses edderkopanimation vises som animeret WebP (`images/horrorhouse-spider.webp`, 757 KB mod 5,8 MB som GIF). Ved reduceret bevægelse vises i stedet et stillbillede (`images/horrorhouse-spider-still.webp`).

## Deling (Open Graph)

- Hver side har `og:`-metadata i `<head>` med absolutte URL'er på `https://portfolio.cappuccinocat.dk`. Titel og beskrivelse er de samme som sidens `<title>` og `meta name="description"`. Ændres de, skal `og:title` og `og:description` rettes tilsvarende.
- Delingsbillederne er JPG i 1200 × 630 px: `images/og-forside.jpg`, `og-mokkabar.jpg`, `og-naturklar.jpg` og `og-horrorhouse.jpg`. De er lavet af portrættet og casenes forsidebilleder med portfolioens farver og skrifttyper. `og:image:alt` beskriver billedet.
- Ved nyt delingsbillede eller ændret tekst cacher LinkedIn den gamle forhåndsvisning. Opdatér den i LinkedIns Post Inspector.

## SEO

- Hver side har egen `<title>` og `meta description`, `robots`-meta, `rel="canonical"` (samme adresse som `og:url`) og JSON-LD i `<head>`. Beskrivelserne er skrevet answer-first: hvem, rolle og resultat først.
- Forsidens JSON-LD (`@graph`): `WebSite`, `ProfilePage` med personen som `mainEntity`, `Person` (kun oplysninger, der står på siden, inkl. praktikønsket som `seeks`) og en `ItemList` med de tre cases.
- Casesidernes JSON-LD (`@graph`): `WebPage` med `author` og `about`, en kort `Person`-node med samme `@id` som forsiden (`https://portfolio.cappuccinocat.dk/#person`) og projektet som `CreativeWork` med live website som `url`, `creator` (soloprojekter) eller `contributor` (HorrorHouse, gruppeprojekt) og GitHub/Figma som `hasPart`. Ændres et projektlink, skal det også rettes her.
- `robots.txt` tillader alle og peger på `sitemap.xml`, som lister de fire offentlige sider. Kommer der en ny side, skal den tilføjes i `sitemap.xml`, med egen `canonical` og `og:`-metadata.
- Favicon: `images/favicon.png` (192 × 192) og `images/apple-touch-icon.png` (180 × 180) viser “CC” i JetBrains Mono ExtraBold på primærfarven.
- Forsidens portræt og casenes forreste skærmbillede har `fetchpriority="high"`. Billeder under skærmbrættet har `loading="lazy"` og `width`/`height`.
- Knapperne “Live website”, “GitHub” og “Figma” har `aria-label` med projektnavnet, så de er entydige uden for deres sammenhæng.
- Eksterne links (`https://…`) åbner i ny fane med `target="_blank"` og `rel="noopener noreferrer"`, og deres `aria-label` slutter med “(åbner i ny fane)”. Gælder også LinkedIn-linket, når `#` erstattes med den rigtige adresse.
- E-mail og telefonnummer må ikke tilføjes i JSON-LD, før de er rettet fra pladsholderne.

## Performance

- Skrifttyperne findes som WOFF2 og TTF i `assets/fonts/`. `@font-face` nævner WOFF2 først og TTF som reserve. WOFF2-filerne er tabsfrit konverteret (samme glyffer, tegnsæt og vægte). Upload begge formater.
- JetBrains Mono 800 (logo, mobiloverskrifter) og 200 (introtekst) preloades i `<head>` på alle sider, fordi de bruges øverst på siden. `crossorigin` er påkrævet, ellers hentes fonten to gange. Preload ikke flere fonte, da de ellers konkurrerer med heroens billede.
- Billeder er højst ca. dobbelt så brede som deres største visning. Forsidens portræt har `srcset` med en 600 px-version (`charlotte-portrait-600.webp`) til mobil. `horrorhouse.webp` er beskåret til den øverste del (1304 × 1600 px), fordi kun den vises. Skal billedet vises længere ned, skal det eksporteres igen fra den fulde skærmdump.
- Ved nye eller ændrede billeder skal `width`/`height` i HTML svare til filens faktiske mål.

## Bevidste afvigelser fra Figma (NaturKlar)

- Mobilframens “Fra Figma til kode” indeholder et skærmbillede af MokkaBars mobilmenu (node 2339:3519). Siden bruger i stedet NaturKlars CSS-kodeudsnit fra desktopframen (node 2303:2981) i mobilkompositionens placering.
- Mobilens temaknap peger i prototypen på MokkaBars mørke frame. Siden skifter tema på stedet med den fælles temaknap.
- Billedlag med navne som “mokkabar desktop” og “performance before” er identificeret ud fra indholdet og gemt med beskrivende navne (`naturklar-*.webp`).
- “Live website” og “GitHub” peger i mobilprototypen på urelaterede sektioner. Siden linker i stedet til projektets live website og GitHub-repository.
- Kortstakkens klik-interaktion i prototypen er ufuldstændig. Siden bruger hover-varianten fra `.screenshot-stack` og lader den på touchskærme åbne og lukke ved tryk.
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
