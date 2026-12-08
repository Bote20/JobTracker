# Stage 11: AI log
## Tools
- Claude

## Conversations
[https://claude.ai/code/session_01JL4tfp9Xqgzu5AfYYTggST] (Autentificare cu bcrypt și JWT, rute protejate)

## Key requests
### 1. Autentificarea pe server
Asked: Să implementez etapa 11 pe proiectul meu, pornind de la ghidul cu exemplul TaskFlow.
- Got: `routes/auth.js` (înregistrare, autentificare, `/auth/me`), middleware-ul `requireAuth`, verificarea `JWT_SECRET` la pornire în `server.js` și variabilele noi în `backend/.env.example`.
Changed or rejected: Middleware-ul protejează ruta mea, `/aplicatii`; `/domenii` rămâne publică, ca în ghid. Rutele `/auth/register` și `/auth/login`, cu câmpurile `nume`, `email`, `parola`, au rămas exact ca în ghid, pentru verificarea automată.

### 2. Regula de proprietate și utilizatorii demo
Asked: Cum separ datele între utilizatori.
- Got: Înlocuirea lui `DEMO_USER_ID` cu `req.user.id` în toate interogările din `routes/aplicatii.js` și doi utilizatori demo în `schema.sql`, cu parola `parola123` salvată ca hash bcrypt.
Changed or rejected: Conturile demo sunt `ana@jobtracker.local` și `bogdan@jobtracker.local`. Am împărțit cele șapte aplicații între ei (Ana patru, Bogdan trei), iar aplicația cu id 4 este a lui Bogdan, ca testul cu token-ul Anei pe `/aplicatii/4` să dea 404. Am verificat că hash-ul folosit corespunde parolei `parola123`.

### 3. Autentificarea în React
Asked: Ce se schimbă în frontend.
- Got: Token-ul salvat și trimis automat în `api.js`, `AuthContext`, `ProtectedRoute`, paginile `LoginPage` și `RegisterPage`, plus antetul cu numele utilizatorului și butonul Ieșire.
Changed or rejected: Am păstrat în antet butonul de temă din etapa 5. Linkul „Aplicații” apare doar pentru utilizatorii autentificați.

## What I learned / what did not work
Ce am învățat: Parola nu se salvează și nu se decriptează: bcrypt face un hash cu salt, iar la autentificare doar compară. Un JWT poate fi citit de oricine, dar nu poate fi modificat fără secret, de aceea în el nu se pun date secrete, iar serverul nu pornește fără un `JWT_SECRET` lung. Securitatea stă pe server: id-ul utilizatorului se ia numai din token, iar fiecare interogare are `AND user_id = ?`, deci elementul altui utilizator dă 404, nu 403, și nici nu i se confirmă existența. Același mesaj pentru parolă greșită și email inexistent nu lasă pe nimeni să afle ce conturi există. Token-ul stă în `localStorage` pentru simplitate; orice script din pagină l-ar putea citi, de aceea aplicațiile reale preferă cookie-uri `httpOnly`.
