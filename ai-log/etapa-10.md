# Stage 10: AI log
## Tools
- Claude

## Conversations
[https://claude.ai/code/session_01JL4tfp9Xqgzu5AfYYTggST] (MariaDB în Docker, interogări parametrizate și CRUD complet)

## Key requests
### 1. Schema bazei de date pentru JobTracker
Asked: Să implementez etapa 10 pe proiectul meu, pornind de la ghidul cu exemplul TaskFlow.
- Got: `docker-compose.yml` cu MariaDB 11.4, `.env.example` în rădăcină și `database/schema.sql` cu tabelele `users`, `domenii` și `aplicatii`, chei străine, `ENUM` pentru modul de lucru și `BOOLEAN` pentru `intervievat`.
Changed or rejected: A doua tabelă se numește `domenii` (IT, Marketing, Inginerie), cum era deja în modelul de date din README, nu `categorii`. Coloana ENUM se numește tot `modLucru`, ca formularul și atributul `form-modLucru` să rămână neschimbate. Datele inițiale sunt cele cinci aplicații de până acum, plus două din domeniile Marketing și Inginerie, ca să se vadă toate domeniile.

### 2. Rutele pe baza de date
Asked: Cum rescriu `routes/aplicatii.js` cu `mysql2`.
- Got: `db.js` cu pool-ul de conexiuni, `server.js` cu `dotenv` și verificarea legăturii la pornire, rutele cu `SELECT_APLICATIE` (LEFT JOIN cu `domenii`), `mapAplicatie` pentru `intervievat`, `routes/domenii.js` și tratarea erorii `ER_NO_REFERENCED_ROW_2` ca 400 („Domeniul nu există”).
Changed or rejected: Am verificat că `${...}` apare în interogări doar pentru textul fix al SELECT-ului și pentru numele coloanelor validate; toate valorile sunt trimise prin `?`.

### 3. Formularul refolosibil și editarea
Asked: Cum adaug editarea în pagina de detaliu.
- Got: `AplicatieForm` cu `initial`, `onSubmit`, `submitLabel`, `resetDupaSalvare` și `arataStatus`, select-ul de domenii, eticheta domeniului pe card și pagina de detaliu cu modurile afișare și editare, plus ștergere cu confirmare.
Changed or rejected: Am păstrat validarea mea din formular (titlu între 3 și 100 de caractere). Bifa din editare se numește „Intervievat”, iar data se afișează ca „Adăugată la”.

## What I learned / what did not work
Ce am învățat: Baza de date rulează într-un container, deci nu trebuie instalată; volumul păstrează datele, iar `schema.sql` rulează doar când volumul e gol, așa că `docker compose down -v` resetează totul la datele de test. Cu `?` valoarea trimisă de utilizator rămâne text și nu poate deveni comandă SQL, deci un titlu care conține o comandă SQL se salvează pur și simplu ca titlu. `LEFT JOIN` aduce numele domeniului și păstrează și aplicațiile fără domeniu. MariaDB întoarce `BOOLEAN` ca 0 sau 1, de aceea e nevoie de `Boolean(...)`. Valorile din `<select>` sunt mereu text, deci `domeniu_id` trebuie transformat înapoi în număr sau `null`. Există două fișiere `.env` (rădăcină pentru Docker, `backend/` pentru server), iar valorile `DB_*` trebuie să fie identice.
