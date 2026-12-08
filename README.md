# JobTracker
O aplicație pentru gestionarea și urmărirea aplicațiilor la joburi.
Destinată candidaților aflați în căutarea unui loc de muncă.

## Data model

| Field | Type | Notes |
| --- | --- | --- |
| Rol (`titlu`) | text | required, 3 to 100 chars |
| Companie | text | optional, max 100 chars (added with the redesign) |
| Oraș | text | optional, max 60 chars (added with the redesign) |
| Salariu | integer | optional, net monthly salary in lei (added with the redesign) |
| Intervievat | boolean | toggled from the list, default false |
| Mod de lucru | fixed values | Remote, Hibrid, La birou |
| Domeniu | relation | IT, Marketing, Inginerie |
| Candidat | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Frontend Developer la UiPath, aplicat, Hibrid
2. Backend Developer la Bitdefender, intervievat (stare finalizată), Remote
3. Fullstack Developer la Adobe, aplicat, La birou

## AI usage

| Tool | Used for |
| --- | --- |
| Gemini | Generare schelet HTML, CSS, adaptare layout, funcții JS imutabile și fișiere Markdown pentru tema JobTracker |
| Claude | Stage 7: adaptarea formularului, a cererilor POST/PATCH/DELETE și a atributelor data-testid la tema JobTracker; Stage 8: rutare cu React Router, pagina de detaliu și mutarea stilurilor în CSS Modules; Stage 9: serverul Express (rute REST, validare, CORS) adaptat la resursa aplicatii; Stage 10: schema MariaDB (aplicatii, domenii, users), rutele pe baza de date și editarea din pagina de detaliu; Stage 11: autentificare cu bcrypt și JWT, regula de proprietate și paginile de login/înregistrare; redesign: interfața în stil job board și câmpurile companie, oraș, salariu |

Details per stage:
Stage 1: Generare structură README, cod HTML semantic și CSS layout (Grid/Flexbox). Vezi folderul `ai-log/`.
Stage 2: Generare funcții de manipulare a datelor (map, filter, reduce) și logica de validare imutabilă în JavaScript.

## How to run
Open index.html in a browser. No build step, no server.

## Stage 2: data logic
Plain JavaScript, no DOM. aplicatii.js holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Status
[x] Stage 1: static mockup
[x] Stage 2: data logic in JavaScript
[ ] Stage 3: Vite and React project

## Stage 1 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/Bote20/JobTracker/blob/f6d07f6da15b3d01396dc11dd95b99a6824e09d0/README.md?plain=1#L1-L30) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/Bote20/JobTracker/blob/f6d07f6da15b3d01396dc11dd95b99a6824e09d0/README.md?plain=1#L20-L27) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/Bote20/JobTracker/blob/f6d07f6da15b3d01396dc11dd95b99a6824e09d0/ai-log/etapa01.md?plain=1#L1-L15) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html](https://github.com/Bote20/JobTracker/blob/aeb40072a618f654106921571830940ed8c10461/index.html#L1-L65) | open the page |
| S1-R5 | finished card looks different | [style.css - .done](https://github.com/Bote20/JobTracker/blob/f6d07f6da15b3d01396dc11dd95b99a6824e09d0/style.css#L125-L127) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css - @media](https://github.com/Bote20/JobTracker/blob/f6d07f6da15b3d01396dc11dd95b99a6824e09d0/style.css#L148-L152) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css - focus/dark](https://github.com/Bote20/JobTracker/blob/f6d07f6da15b3d01396dc11dd95b99a6824e09d0/style.css#L136-L164) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Commit "Stage 1"](https://github.com/Bote20/JobTracker/commit/e77bed37bc6344adb64890cade48cbcca339d593) | commit history |

## Stage 2 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [index.html](https://github.com/Bote20/JobTracker/blob/a4a68a4adb53e4c07756c85c6fe2c4cc20f0f226/index.html#L65) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [aplicatii.js](https://github.com/Bote20/JobTracker/blob/a4a68a4adb53e4c07756c85c6fe2c4cc20f0f226/aplicatii.js#L2-L6) | read |
| S2-R3 | list, count, search, add, toggle, delete | [aplicatii.js](https://github.com/Bote20/JobTracker/blob/a4a68a4adb53e4c07756c85c6fe2c4cc20f0f226/aplicatii.js#L11-L62) | console output |
| S2-R4 | add rejects empty name and invalid tag | [aplicatii.js](https://github.com/Bote20/JobTracker/blob/a4a68a4adb53e4c07756c85c6fe2c4cc20f0f226/aplicatii.js#L83-L84) | last 2 console lines |
| S2-R5 | original array unchanged after add | [aplicatii.js](https://github.com/Bote20/JobTracker/blob/a4a68a4adb53e4c07756c85c6fe2c4cc20f0f226/aplicatii.js#L73) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md / ai-log](https://github.com/Bote20/JobTracker/blob/a4a68a4adb53e4c07756c85c6fe2c4cc20f0f226/README.md?plain=1#L33-L34) | read |
| S2-R7 | commit "Stage 2" pushed | [Commit "Stage 2"](https://github.com/Bote20/JobTracker/commit/a4a68a4adb53e4c07756c85c6fe2c4cc20f0f226) | commit history |


## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).


## Stage 4: components
The list is rendered from the data, through two components:
- `AplicatieList` receives the whole array and renders one card per item.
- `AplicatieCard` receives a single item through props and displays it.

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [ ] Stage 5: local state and events

## Stage 4 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/Bote20/JobTracker/tree/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [AplicatieCard.jsx#L..-L..](https://github.com/Bote20/JobTracker/blob/9907c3f364a710e881db383698ebf14359658a5e/frontend/src/components/AplicatieCard.jsx#L4) | read |
| S4-R3 | map + key={id}, no console warnings | [AplicatieList.jsx#L..-L..](https://github.com/Bote20/JobTracker/blob/9907c3f364a710e881db383698ebf14359658a5e/frontend/src/components/AplicatieList.jsx#L12-L14) | F12, Console |
| S4-R4 | message for empty list | [AplicatieList.jsx#L..-L..](https://github.com/Bote20/JobTracker/blob/9907c3f364a710e881db383698ebf14359658a5e/frontend/src/components/AplicatieList.jsx#L6) | set array to [] |
| S4-R5 | state changes the card look | [AplicatieCard.jsx#L..](https://github.com/Bote20/JobTracker/blob/9907c3f364a710e881db383698ebf14359658a5e/frontend/src/components/AplicatieCard.jsx#L6) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/Bote20/JobTracker/blob/main/README.md), [ai-log/etapa-04.md](https://github.com/Bote20/JobTracker/blob/main/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/9907c3f364a710e881db383698ebf14359658a5e) | commit history |


## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [ ] Stage 6: loading data from a mock API

## Stage 5 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [App.jsx#L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/App.jsx#L16) | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L..-L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/App.jsx#L20-L24), [AplicatieCard.jsx#L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/components/AplicatieCard.jsx#L5) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L..-L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/App.jsx#L27-L29), [AplicatieCard.jsx#L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/components/AplicatieCard.jsx#L21) | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx#L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/App.jsx#L39) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L..-L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/App.jsx#L20-L29) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx#L..-L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/App.jsx#L32-L36), [App.css#L..-L..](https://github.com/Bote20/JobTracker/blob/23b64de0ddca912e2208559298154fcf0045005d/frontend/src/App.css#L161-L162) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/Bote20/JobTracker/blob/main/README.md), [ai-log/etapa-05.md](https://github.com/Bote20/JobTracker/blob/main/ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/23b64de0ddca912e2208559298154fcf0045005d) | commit history |


## Stage 6: data from a mock API
The list is served by json-server from db.json. The app fetches it on load and shows a loading state and an error state.
npm run api # terminal 1, http://localhost:3001
npm run dev # terminal 2, http://localhost:5173

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [ ] Stage 7: form and validation

## Stage 6 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | [package.json#L..](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/package.json#L11), [db.json](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/db.json) | open localhost:3001/aplicatii |
| S6-R2 | data no longer in React code | [App.jsx#L..](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/src/App.jsx#L10) | read |
| S6-R3 | loading message while waiting | [App.jsx#L..](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/src/App.jsx#L11), [App.jsx#L..](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/src/App.jsx#L67) | --delay 4000 |
| S6-R4 | error message when API is down | [App.jsx#L..](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/src/App.jsx#L69-L73) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js#L..](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/src/api.js#L4), [.env.example](https://github.com/Bote20/JobTracker/blob/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392/frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/Bote20/JobTracker/blob/main/README.md), [ai-log/etapa-06.md](https://github.com/Bote20/JobTracker/tree/main/frontend/src) | read |
| S6-R7 | commit "Stage 6" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/51d5cea91b7fd5a1fc032f43a34b16fbc9efb392) | commit history |


## Stage 7: form and validation
Job applications can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.
- `AplicatieForm` has two controlled fields: *Rol & Companie* (`titlu`) and *Mod de lucru* (`modLucru`).
- Validation: the title is required and must have between 3 and 100 characters. Errors appear next to the form, not in an `alert`.
- `api.js` has one shared `request` function and `fetchAplicatii`, `createAplicatie`, `updateAplicatie`, `deleteAplicatie` (GET, POST, PATCH, DELETE on `/aplicatii`).
- The list is updated with the object returned by the server (the id comes from json-server).
- The submit button is disabled while saving; the form is cleared only if the save succeeded.
- `tw.json` (repository root) and the `data-testid` attributes are used for automated checking.

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [ ] Stage 8: routing and detail page

## Stage 7 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [AplicatieForm.jsx#L14-L17](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/components/AplicatieForm.jsx#L14-L17), [AplicatieForm.jsx#L54-L66](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/components/AplicatieForm.jsx#L54-L66) | read |
| S7-R2 | empty title shows an error, nothing is sent | [AplicatieForm.jsx#L19-L34 (valideaza)](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/components/AplicatieForm.jsx#L19-L34) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx#L44-L47 (handleAdd)](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/App.jsx#L44-L47), [api.js#L21-L23](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/api.js#L21-L23) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx#L49-L66](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/App.jsx#L49-L66), [api.js#L25-L34](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/api.js#L25-L34) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [AplicatieForm.jsx#L35-L45](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/components/AplicatieForm.jsx#L35-L45), [AplicatieForm.jsx#L81](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/components/AplicatieForm.jsx#L81) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/tw.json), [AplicatieCard.jsx#L7-L28](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/components/AplicatieCard.jsx#L7-L28), [AplicatieForm.jsx#L49-L81](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/frontend/src/components/AplicatieForm.jsx#L49-L81) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md#L152-L171](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/README.md?plain=1#L152-L171), [ai-log/etapa-07.md](https://github.com/Bote20/JobTracker/blob/16fcccafc4d94b093b52838800d054c29603a9bd/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/16fcccafc4d94b093b52838800d054c29603a9bd) | commit history |


## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/aplicatii/:id`,
and an about page, plus a 404 page. Component styles moved to CSS Modules.
- `Layout` holds the header (navigation with `NavLink`, theme toggle), the `<Outlet />` and the footer, written once for all pages.
- `/` shows the form and the list (`AplicatiiPage`); the title of each card is a `Link` to `/aplicatii/:id`.
- `AplicatieDetaliuPage` reads the id with `useParams` and asks the server for that item (`fetchAplicatie`); a missing id shows an error message and a way back.
- `/despre` describes the app; any other address shows the app's 404 page.
- Each component and page has its own `.module.css`; `index.css` keeps only the color variables (light/dark) and the shared classes (`panel`, `btn`, `error`, `badge`).
- Fixed values and their labels live in `src/constants.js`.

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [ ] Stage 9: own backend with Express

## Stage 8 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [App.jsx#L12-L19](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/App.jsx#L12-L19), [Layout.jsx#L29-L43](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/components/Layout.jsx#L29-L43) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [AplicatieCard.jsx#L21-L27](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/components/AplicatieCard.jsx#L21-L27), [AplicatieDetaliuPage.jsx](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/pages/AplicatieDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [AplicatieDetaliuPage.jsx#L8-L53](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/pages/AplicatieDetaliuPage.jsx#L8-L53) | refresh /aplicatii/1, open /aplicatii/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx#L17 (path="*")](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/App.jsx#L17), [NotFoundPage.jsx](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [src/components](https://github.com/Bote20/JobTracker/tree/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/components), [src/pages](https://github.com/Bote20/JobTracker/tree/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/pages), [index.css](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /&lt;resource&gt;/:id | [Layout.jsx#L29](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/components/Layout.jsx#L29), [AplicatieCard.jsx#L9-L37](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/components/AplicatieCard.jsx#L9-L37), [AplicatieDetaliuPage.jsx#L38-L62](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/pages/AplicatieDetaliuPage.jsx#L38-L62), [NotFoundPage.jsx#L5](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/pages/NotFoundPage.jsx#L5), [App.jsx#L15](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/frontend/src/App.jsx#L15) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md#L186-L205](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/README.md?plain=1#L186-L205), [ai-log/etapa-08.md](https://github.com/Bote20/JobTracker/blob/343889bff8782828570e5e9d0c0574565ce57316/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/343889bff8782828570e5e9d0c0574565ce57316) | commit history |


## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart.
- `backend/src/routes/aplicatii.js`: GET, POST, PATCH, DELETE on `/aplicatii` and `/aplicatii/:id`, with 200, 201, 204, 400 and 404 codes.
- `backend/src/validation.js`: `titlu` is required (3 to 100 characters), `modLucru` must be one of `hibrid`, `remote`, `birou` (the same values as `frontend/src/constants.js`), `intervievat` must be a boolean. Only these fields are kept; anything else sent by the client is ignored.
- `backend/src/app.js`: `cors()`, `express.json()`, the `/health` route, a 404 for unknown routes and a central error handler. Errors always have the form `{ "error": "..." }`.
- `backend/src/server.js` only starts the app on `PORT` (3001 by default); `.env.example` documents `PORT` and `CORS_ORIGIN`.
- In `frontend/`, `api.js` now shows the error message sent by the server; `db.json` and json-server were removed.

## How to run
    cd backend && npm install && npm run dev    # terminal 1, port 3001
    cd frontend && npm install && npm run dev   # terminal 2, port 5173

Quick test of the API:

    curl -s -w '  -> %{http_code}\n' http://localhost:3001/aplicatii
    curl -s -w '  -> %{http_code}\n' -X POST http://localhost:3001/aplicatii -H "Content-Type: application/json" -d '{"titlu":"Din curl","modLucru":"remote"}'
    curl -s -w '  -> %{http_code}\n' -X POST http://localhost:3001/aplicatii -H "Content-Type: application/json" -d '{"titlu":""}'
    curl -s -w '  -> %{http_code}\n' http://localhost:3001/aplicatii/999
    curl -s -w '  -> %{http_code}\n' -X DELETE http://localhost:3001/aplicatii/6

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [ ] Stage 10: MariaDB and full CRUD

## Stage 9 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json#L5-L10](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/backend/package.json#L5-L10), [server.js#L3-L7](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/backend/src/server.js#L3-L7) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [routes/aplicatii.js#L16-L71](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/backend/src/routes/aplicatii.js#L16-L71) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js#L1-L50](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/backend/src/validation.js#L1-L50), [routes/aplicatii.js#L43-L51](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/backend/src/routes/aplicatii.js#L43-L51) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/frontend/package.json), [api.js#L10-L14](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/frontend/src/api.js#L10-L14) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js#L7-L9 (cors)](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/backend/src/app.js#L7-L9) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md#L220-L252](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/README.md?plain=1#L220-L252), [ai-log/etapa-09.md](https://github.com/Bote20/JobTracker/blob/b5444602c6b603062621acc05c401e9e4c879a29/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/b5444602c6b603062621acc05c401e9e4c879a29) | commit history |


## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (`users`, `domenii`,
`aplicatii`), with foreign keys, parameterized queries and a JOIN that brings
the domain name with every application. Editing is done on the detail page.

    cp .env.example .env
    docker compose up -d

- `database/schema.sql`: the three tables, with primary keys, foreign keys (`ON DELETE CASCADE` for the user, `ON DELETE SET NULL` for the domain), `ENUM('hibrid', 'remote', 'birou')` and `BOOLEAN`, plus the test data. It runs automatically the first time the container starts.
- `docker-compose.yml`: MariaDB 11.4, a dedicated user (not root) with the passwords in `.env`, a volume that keeps the data between restarts and a healthcheck.
- `backend/src/db.js`: the connection pool (`mysql2`); `server.js` loads `.env` with `dotenv` and checks the database before accepting requests.
- `backend/src/routes/aplicatii.js`: every query uses `?` placeholders; `SELECT_APLICATIE` is the `LEFT JOIN` with `domenii`. `GET /domenii` returns the domain list. A non-existent `domeniu_id` returns 400.
- Frontend: the form is reused for adding and editing (domain select, "Intervievat" checkbox when editing); the card shows the domain; the detail page has Editează and Șterge.

## How to run (Stage 10)
    cp .env.example .env                                         # root, read by Docker
    docker compose up -d                                         # MariaDB on 3306
    cd backend && cp .env.example .env && npm install && npm run dev   # API on 3001
    cd frontend && npm install && npm run dev                    # app on 5173

The `DB_*` values in the two `.env` files must match. `docker compose down -v`
deletes the data, so the next `docker compose up -d` runs `schema.sql` again.

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [ ] Stage 11: authentication with JWT

## Stage 10 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L17-L45](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/database/schema.sql#L17-L45) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L17-L21 (volume)](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/docker-compose.yml#L17-L21) | restart, refresh |
| S10-R3 | list shows the domain name via JOIN | [routes/aplicatii.js#L11-L16 (SELECT_APLICATIE)](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/backend/src/routes/aplicatii.js#L11-L16), [routes/domenii.js](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/backend/src/routes/domenii.js) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [AplicatieDetaliuPage.jsx#L41-L56](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/frontend/src/pages/AplicatieDetaliuPage.jsx#L41-L56), [AplicatieDetaliuPage.jsx#L80-L133](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/frontend/src/pages/AplicatieDetaliuPage.jsx#L80-L133), [AplicatieForm.jsx](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/frontend/src/components/AplicatieForm.jsx) | try each |
| S10-R5 | no SQL built from client values | [routes/aplicatii.js](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/backend/src/routes/aplicatii.js) (all queries use ?) | search for \${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/.gitignore), [backend/.env.example#L7](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/backend/.env.example#L7), [docker-compose.yml#L13](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/docker-compose.yml#L13) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md#L266-L300](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/README.md?plain=1#L266-L300), [ai-log/etapa-10.md](https://github.com/Bote20/JobTracker/blob/bca9ff8c416a8e2410cc54747a75f094c73a9f1a/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/bca9ff8c416a8e2410cc54747a75f094c73a9f1a) | commit history |


## Stage 11: authentication
Register and login with hashed passwords and JWT. Every job application
belongs to a user, and the user id always comes from the token, never from
the request body. Demo accounts: ana@jobtracker.local and
bogdan@jobtracker.local, password parola123.

- `backend/src/routes/auth.js`: `POST /auth/register`, `POST /auth/login` and `GET /auth/me`. Passwords are saved with bcrypt (cost 10) and the hash is never sent to the client. A wrong password and an unknown email get the same 401 message; an email already used gets 409.
- `backend/src/middleware/auth.js`: `requireAuth` checks the `Authorization: Bearer <token>` header and sets `req.user`; `/aplicatii` is behind it, `/domenii` stays public.
- `backend/src/routes/aplicatii.js`: every query filters by `req.user.id`, so another user's application gives 404 on read, update and delete.
- `server.js` refuses to start without a `JWT_SECRET` of at least 32 characters (`backend/.env`, see `backend/.env.example`).
- Frontend: `AuthContext` keeps the current user, `ProtectedRoute` sends visitors to `/login` and back to the page they asked for, `api.js` sends the token automatically and logs out on 401. The header shows the user's name and an Ieșire button.

After pulling this stage, reset the database so the demo accounts exist:

    docker compose down -v
    docker compose up -d

## Status
- [x] Stage 1: Static HTML and CSS
- [x] Stage 2: JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

## Stage 11 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js#L21-L54](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/backend/src/routes/auth.js#L21-L54) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L56-L73](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/backend/src/routes/auth.js#L56-L73) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L24](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/backend/src/app.js#L24), [middleware/auth.js](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/backend/src/middleware/auth.js) | curl without header |
| S11-R4 | two users see different lists | [routes/aplicatii.js](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/backend/src/routes/aplicatii.js) (req.user.id) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/aplicatii.js#L31-L44 (loadAplicatie)](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/backend/src/routes/aplicatii.js#L31-L44) | curl with Ana's token on /aplicatii/4 (Bogdan's) |
| S11-R6 | user_id comes only from req.user.id | [routes/aplicatii.js](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/backend/src/routes/aplicatii.js) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L7-L44](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/frontend/src/auth/AuthContext.jsx#L7-L44), [Layout.jsx](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/frontend/src/components/Layout.jsx) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md#L316-L345](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/README.md?plain=1#L316-L345), [ai-log/etapa-11.md](https://github.com/Bote20/JobTracker/blob/ae33017ae7a74e453a417fe60dcd810908cf9c0a/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [link to the commit](https://github.com/Bote20/JobTracker/commit/ae33017ae7a74e453a417fe60dcd810908cf9c0a) | commit history |

## Redesign: job board interface
After Stage 11 the interface was redesigned to look like a job board (in the
spirit of eJobs, with its own visual identity). All features from Stages 1–11
are unchanged: the same routes, API, `data-testid` attributes and `tw.json`.

- Visual identity: navy header and hero (`#13204A`), petrol green for actions (`#0B7A75`), marigold (`#F4B33F`) as the signal for applications still waiting for an answer; *Bricolage Grotesque* for headings and *Source Sans 3* for text. Light and dark themes use the same color roles (variables in `index.css`).
- Main page: a greeting with the number of pending applications, a search bar (role, company or city) and a city select, filters by status, work mode and domain, cards built like job ads (company logo, role, company, city, salary, work mode, domain, status switch) and the add form in a side panel.
- Detail page built like a job ad page, with Editează and Șterge; login and register pages with a brand panel; new Despre and 404 pages.
- Database: three optional columns in `aplicatii` (`companie`, `oras`, `salariu`), validated on the server and accepted by POST and PATCH; richer demo data (Ana 6 applications, Bogdan 3; application 4 still belongs to Bogdan).
- No new npm packages: the icons are inline SVG (`components/Icon.jsx`), the company logos are generated from the name (`components/CompanyLogo.jsx`).

After pulling the redesign, reset the database so the new columns exist:

    docker compose down -v
    docker compose up -d
