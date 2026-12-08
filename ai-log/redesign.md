# Redesign: AI log
## Tools
- Claude

## Conversations
[https://claude.ai/code/session_01JL4tfp9Xqgzu5AfYYTggST] (Interfața în stil job board, după feedbackul profesorului)

## Key requests
### 1. Un site care să nu mai arate simplu
Asked: Profesorul a spus că site-ul arată prea simplu, deși are toate funcționalitățile. Am cerut o interfață în stilul eJobs, dar cu identitate proprie, fără să pierd nimic din ce am făcut în etape.
- Got: O identitate vizuală nouă (bleumarin, verde-petrol și galben-gălbenele; fonturile Bricolage Grotesque și Source Sans 3), pagina principală cu salut personalizat, bară de căutare și filtre, carduri în stil anunț de job, formular lateral, pagina de detaliu ca pagină de anunț, pagini de autentificare cu panou de brand, plus paginile Despre și 404 refăcute. Tema întunecată folosește aceleași roluri de culori.
Changed or rejected: Am păstrat rutele, API-ul, atributele `data-testid`, `tw.json` și butonul de temă din etapa 5. Imaginea de fundal de până acum a rămas în panoul de la autentificare. Nu am adăugat pachete noi: iconițele sunt SVG desenate în cod.

### 2. Date care să se potrivească unui job board
Asked: Ce trebuie schimbat în baza de date ca un card să arate ca un anunț.
- Got: Trei coloane opționale în `aplicatii` (`companie`, `oras`, `salariu`), validate în `validation.js` și incluse în SELECT și INSERT, plus date demo cu companii, orașe și salarii.
Changed or rejected: Câmpurile noi sunt opționale, ca cererile vechi (doar titlu, mod de lucru și domeniu) să funcționeze în continuare. Aplicația cu id 4 a rămas a lui Bogdan, ca testele de proprietate din etapa 11 să fie valabile.

## What I learned / what did not work
Ce am învățat: Designul pornește de la câteva decizii: o paletă mică cu roluri clare (o culoare pentru acțiuni, una pentru semnalul important), două fonturi și o scară de mărimi, apoi totul se construiește din variabile CSS, iar tema întunecată schimbă doar valorile, nu regulile. Un filtru care ascunde toate rezultatele trebuie tratat diferit de o listă cu adevărat goală. Un checkbox poate fi stilizat ca un comutator fără să înceteze să fie checkbox, deci accesibilitatea și testele automate nu se strică. Ordinea în care se încarcă fișierele CSS contează: o clasă globală încărcată mai târziu poate anula spațierea dintr-un modul.
