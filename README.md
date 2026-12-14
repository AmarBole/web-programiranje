# IPI Akademija — Web portal i Student Fun Zone (Projekat 1)

Web aplikacija izrađena u okviru predmeta **Web programiranje** na Visokoj školi Internacionalna poslovno-informaciona akademija (IPI Akademija) Tuzla. Aplikacija objedinjuje informativni portal fakulteta i interaktivni **Student Fun Zone** okvir sa šest modula unutar jedne `index.html` stranice.

---

## 1. Tehnologije i struktura projekta

Aplikacija je razvijena korištenjem čistih web tehnologija (**HTML5**, **CSS3**, **vanilla JavaScript**) bez upotrebe front-end frameworka, uz korištenje `localStorage` mehanizma za trajno čuvanje stanja u pregledniku.


projekat-1/
├── index.html             # Glavni HTML okvir (SPA navigacija i Student Fun Zone meni)
├── css/
│   └── stil.css           # Centralni stilovi usklađeni sa vizuelnim identitetom IPI Akademije
├── js/
│   ├── glavna.js          # Rutiranje između stranica, dinamičko iscrtavanje i kalendar nastave
│   ├── dijeljenje.js      # Zajednički modul za izvoz u PDF i slanje putem mailto: modala
│   ├── akvarijum.js       # Interaktivni akvarijum (ribe, dekoracije, drag & drop, PNG/PDF izvoz)
│   ├── whiteboard.js      # Interaktivna tabla za crtanje
│   ├── visual-board.js    # Vizuelna tabla (pinboard) sa bilješkama i elementima
│   ├── kanban.js          # Kanban tabla za organizaciju zadataka po kolonama
│   ├── kviz.js            # Interaktivni kviz iz web programiranja
│   └── bingo.js           # Edukativni 5×5 Bingo sa nasumičmnih 60 pojmova
├── images/                # Logo, hero fotografija, slike novosti i partnera
└── README.md              # Dokumentacija projekta

## 2. Setup i pokretanje
Projekat ne zahtijeva instalaciju dodatnih paketa niti poseban build alat.

Klonirajte repozitorij na lokalni računar:

Bash
git clone <URL_VASEG_GITHUB_REPOZITORIJA>
cd <NAZIV_FOLDERA_PROJEKTA>

Otvorite fajl index.html direktno u web pregledniku (Chrome, Edge, Firefox) ili ga pokrenite putem lokalnog servera.

## 3. Opis funkcija
   
Glavni portal IPI Akademije
Početna (#pocetna): Hero sekcija, brzi korisni linkovi ka relevantnim visokoškolskim institucijama i pregled aktuelnih novosti.

Nastava (#nastava): Pregled nastavne dokumentacije i interaktivni akademski kalendar za 2026/27. godinu sa označenim periodima nastave, završnih i popravnih ispita te ispitnih rokova.

Kontakt (#kontakt): Kontakt podaci službi IPI Akademije, validirana kontakt forma i ugrađena Google Maps lokacija.

Student Fun Zone (6 integrisanih modula)
Svi moduli se otvaraju dinamički unutar glavnog <main id="sadrzaj"> kontejnera putem padajućeg menija Student Fun Zone:

Akvarijum (js/akvarijum.js):

Dodavanje najmanje 5 vrsta riba i najmanje 3 vrste biljaka/dekoracija uz dno od pijeska.

Povlačenje, premještanje i brisanje elemenata (drag and drop), promjena boje vode/pozadine te čuvanje stanja u localStorage.

Izvoz prikaza u PNG i PDF formatu, kao i slanje putem e-maila.

Whiteboard (js/whiteboard.js):

Slobodno crtanje na HTML5 <canvas> elementu uz izbor boja, debljine linije, brisanje i izvoz u PDF / slanje mailom.

Visual Board (js/visual-board.js):

Kreiranje, uređivanje i slobodno raspoređivanje kartica i vizuelnih elemenata na tabli uz čuvanje u localStorage i izvoz u PDF / mail.

Kanban (js/kanban.js):

Upravljanje zadacima kroz faze rada (To Do, In Progress, Done) uz dodavanje, premještanje i brisanje kartica, localStorage čuvanje i PDF / mail dijeljenje.

Kviz (js/kviz.js):

Provjera znanja iz web programiranja kroz 5 pitanja sa trenutnom povratnom informacijom, praćenjem najboljeg rezultata u localStorage i PDF / mail izvozom.

Bingo (js/bingo.js):

Nasumično generisana 5×5 kartica iz fonda od 60 pojmova sa slobodnim srednjim poljem (FREE), izvlačenjem pojmova random, automatskom provjerom pobjedničkih linija (red, kolona, dijagonala), localStorage čuvanjem i PDF / mail izvozom.

Zajedničko dijeljenje i izvoz (js/dijeljenje.js)
Svaki od 6 modula posjeduje standardizovana dugmad Snimi kao PDF i Pošalji mailom.

Klik na Pošalji mailom otvara prozor sa poljem za unos e-mail adrese, dugmadima Pošalji (koje generiše mailto:) i Poništi, te opcijom kopiranja teksta u clipboard.

## 4. Način korištenja
Na vrhu stranice koristite glavnu navigaciju (Početna, Nastava, Kontakt) za pregled informacija o Akademiji.

Kliknite na padajući meni Student Fun Zone ▾ i odaberite željeni modul (Bingo, Kviz, Whiteboard, Visual Board, Kanban ili Akvarijum).

Unutar svakog modula promjene se automatski čuvaju u lokalnoj memoriji preglednika (localStorage).

Za preuzimanje prikaza u PDF obliku kliknite Snimi kao PDF, a za slanje e-mailom kliknite Pošalji mailom, unesite e-mail adresu i potvrdite klikom na Pošalji.

## 5. Izvori resursa
Fontovi: Google Fonts — Raleway (https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap).

Grafika u Akvarijumu i modulima: Vlastiti inline SVG elementi, CSS oblici i standardni Unicode emoji simboli za prikaz riba, vodenih biljaka i dekoracija (bez vanjskih zaštićenih ilustracija).

Slike portala (images/): Službeni vizualni materijali i fotografije IPI Akademije Tuzla (https://ipi-akademija.ba) korišteni u edukativne svrhe za izradu studentskog projekta.

Mape i vanjski linkovi: Google Maps Embed API za prikaz lokacije IPI Akademije u Tuzli.
