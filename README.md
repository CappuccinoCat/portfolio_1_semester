# Charlotte Carstens’ portfolio

Åbn `index.html` i PhpStorms browser-preview. Forsiden består af statisk HTML med fælles designværdier i `css/style.css` og interaktioner i `js/script.js`. Portrætter, illustrationer, projektbilleder og ikoner ligger i `images/`. Skrifttyperne og deres licenser ligger i `assets/fonts/`.

## Komponenter

| Klasse | Anvendelse |
| --- | --- |
| `.container`, `.section`, `.section-heading` | Fælles indholdsbredde, sideafstand og centreret sektionsoverskrift. |
| `.site-header`, `.site-nav`, `.theme-toggle`, `.menu-toggle` | Navigation med ankerlinks, manuelt temavalg og mobilmenu. |
| `.button` | Fælles knap eller handlingslink. Brug `--primary` til den fyldte variant, `--secondary` til kontur, `--large` til projektsektionens kontaktlink og `--submit` til formularens fulde bredde. |
| `.text-link` | Teksthandling med pil på projektkortet. |
| `.info-box`, `.icon-card` | Kompetence med ikon, overskrift og tekst, eller kompakt værktøjskort med ikon og navn. |
| `.project-showcase`, `.project-panel`, `.project-card` | Projektsekvens, præsentation i vinduets højde og kort med billede, titel, metadata og handlinger. |
| `.project-marker`, `.project-pagination` | Ankermål i dokumentets normale flow og desktopindikatorer. |
| `.intro-text`, `.profile-facts` | Fremhævet introduktion og personlige oplysninger i en definitionsliste. |
| `.contact-form`, `.form-field` | Kontaktformular med tilknyttede fejlbeskeder. `--name` placerer navnefelterne side om side. |
| `.social-links`, `.site-footer`, `.logo` | Profillinks, sidefod og CC-link til toppen. |
| `.visually-hidden`, `.skip-link` | Tilgængelige feltetiketter og tastaturgenvej til hovedindholdet. |

H1–H3 følger de tilsvarende designstile. H4 er afledt af H3 med PT Sans Bold i 18/24 px. Mobilens sektionsoverskrifter bruger JetBrains Mono ExtraBold, mens korttitlerne bevarer PT Sans.

## Interaktioner

- Første besøg starter i lyst tema. Sol-/måneknappen skifter tema på den åbne side. Det valgte tema gendannes fra `localStorage`, når lageret er tilgængeligt.
- Projektmarkørerne ligger før hvert sticky-kort. Indikatoren skifter, når næste markør passerer midten af vinduet. Korte vinduer og kort, der vokser ud over vinduets højde, bruger almindelig sidescroll. Der er ingen animeret eller automatisk rulning.
- Kontaktformularen simulerer prototypens kvittering lokalt. JavaScript kontrollerer felterne, stopper indsendelsen og viser “Tak for din besked!”. Beskeder hverken sendes eller gemmes. Redigering gør knappen tilgængelig igen.
- Afventende destinationer er markeret med `aria-disabled` og TODO-kommentarer i `index.html`. Søg efter `TODO(mokkabar)`, `TODO(naturklar)`, `TODO(horrorhouse)` eller `TODO(social)`. Erstat de utilgængelige handlinger med almindelige links, når destinationerne er verificeret.
