var korisniLinkovi = [
  { naziv: "Agencija za razvoj visokog obrazovanja i osiguranje kvaliteta", url: "http://hea.gov.ba" },
  { naziv: "European Higher Education Area and Bologna Process", url: "http://www.ehea.info/" },
  { naziv: "Centar za informiranje i priznavanje dokumenata", url: "http://www.cip.gov.ba/" }
];

var novosti = [
  {
    naslov: "Obavijest o odbrani završnog rada",
    tekst: "Kapetanović Dženita, 02.12.2026. u 09:00 sati.",
    datum: "24.11.2026",
    slika: "images/novost-1.png"
  },
  {
    naslov: "Obavijest o odbrani završnog rada",
    tekst: "Đedović Medina, 23.11.2026. u 15:30 sati.",
    datum: "16.11.2026",
    slika: "images/novost-2.png"
  },
  {
    naslov: "Obavijest o odbrani završnog rada",
    tekst: "Klopić Ena, 19.11.2026. u 15:30 sati.",
    datum: "12.11.2026",
    slika: "images/novost-3.png"
  },
  {
    naslov: "Obavijest o odbrani završnog rada",
    tekst: "Jurišić Mia, 18.11.2026. u 16:15 sati.",
    datum: "11.11.2026",
    slika: "images/novost-4.png"
  }
];

var dokumenti = [
  { naziv: "Apsolventsko-imatrikulanski rok - oktobar 2026", url: "https://ipi-akademija.ba/file/apsolventsko-imatrikulanski-rok-okt-26/411" },
  { naziv: "Plan realizacije nastave, ak. 2026/27. godina", url: "https://ipi-akademija.ba/file/plan-realizacije-nastave-ak-2026-27/406" },
  { naziv: "Raspored 2026 2027 zimski semestar", url: "https://ipi-akademija.ba/file/raspored-2026-2027-zimski-semestar-zadnji/405" },
  { naziv: "Kalendar organizacije nastave i ispita ak. 2026./2027.", url: "https://ipi-akademija.ba/file/kalendar-nastave-2026-2027/401" },
  { naziv: "Odluka o izbornim predmetima u ak. 2026/27.", url: "https://ipi-akademija.ba/file/odluka-222-2026-o-izbornim-predmetima-u-ak-2026-27/242" }
];

var periodiKalendara = [
  { boja: "#bcd0f7", pocetak: 20261001, kraj: 20270113 },
  { boja: "#fcd5a5", pocetak: 20270118, kraj: 20270130 },
  { boja: "#f5b7b1", pocetak: 20270201, kraj: 20270213 },
  { boja: "#b7e4c7", pocetak: 20270412, kraj: 20270424 },
  { boja: "#bcd0f7", pocetak: 20270215, kraj: 20270529 },
  { boja: "#fcd5a5", pocetak: 20270607, kraj: 20270619 },
  { boja: "#f5b7b1", pocetak: 20270621, kraj: 20270703 },
  { boja: "#b7e4c7", pocetak: 20270823, kraj: 20270918 }
];

var naziviMjeseci = [
  "Januar", "Februar", "Mart", "April", "Maj", "Juni",
  "Juli", "August", "Septembar", "Oktobar", "Novembar", "Decembar"
];

var trenutnaGodina = 2026;
var trenutniMjesec = 10;

function otvoriZatvoriMeni() {
  var lista = document.getElementById("funZoneLista");
  lista.classList.toggle("otvoreno");
}

document.addEventListener("click", function (dogadjaj) {
  var meniOkvir = document.querySelector(".padajuci-meni");
  var lista = document.getElementById("funZoneLista");
  if (meniOkvir && lista && !meniOkvir.contains(dogadjaj.target)) {
    lista.classList.remove("otvoreno");
  }
});

function oznaciAktivanLink(nazivStranice) {
  var linkovi = ["pocetna", "nastava", "kontakt"];
  for (var i = 0; i < linkovi.length; i++) {
    var el = document.getElementById("link-" + linkovi[i]);
    if (el) {
      if (linkovi[i] === nazivStranice) {
        el.classList.add("aktivan");
      } else {
        el.classList.remove("aktivan");
      }
    }
  }

  var funDugme = document.getElementById("funZoneDugme");
  var funStranice = ["bingo", "kviz", "whiteboard", "visual-board", "kanban", "akvarijum"];
  if (funDugme) {
    if (funStranice.indexOf(nazivStranice) !== -1) {
      funDugme.classList.add("aktivan");
    } else {
      funDugme.classList.remove("aktivan");
    }
  }

  var lista = document.getElementById("funZoneLista");
  if (lista) {
    lista.classList.remove("otvoreno");
  }
}

function prikaziStranicu(stranica) {
  var glavniDio = document.getElementById("sadrzaj");
  oznaciAktivanLink(stranica);

  if (stranica === "nastava") {
    glavniDio.innerHTML = napraviNastavaHtml();
    nacrtajKalendar();
  } else if (stranica === "kontakt") {
    glavniDio.innerHTML = napraviKontaktHtml();
  } else if (stranica === "bingo") {
    glavniDio.innerHTML = napraviBingoHtml();
    pokreniBingo();
  } else if (stranica === "kviz") {
    glavniDio.innerHTML = napraviKvizHtml();
    pokreniKviz();
  } else if (stranica === "whiteboard") {
    glavniDio.innerHTML = napraviWhiteboardHtml();
    pokreniWhiteboard();
  } else if (stranica === "visual-board") {
    glavniDio.innerHTML = napraviVisualBoardHtml();
    pokreniVisualBoard();
  } else if (stranica === "kanban") {
    glavniDio.innerHTML = napraviKanbanHtml();
    pokreniKanban();
  } else if (stranica === "akvarijum") {
    glavniDio.innerHTML = napraviAkvarijumHtml();
    pokreniAkvarijum();
  } else {
    glavniDio.innerHTML = napraviPocetnaHtml();
  }
}

function napraviPocetnaHtml() {
  var html = "";

  html += '<div class="hero-sekcija">';
  html += '<img src="images/hero.png" alt="Studenti IPI Akademije" class="hero-slika" />';
  html += '<div class="korisni-linkovi">';
  html += "<h3>Korisni linkovi</h3>";
  for (var i = 0; i < korisniLinkovi.length; i++) {
    html += '<p><a href="' + korisniLinkovi[i].url + '" target="_blank">' + korisniLinkovi[i].naziv + "</a></p>";
  }
  html += "</div>";
  html += "</div>";

  html += '<h2 class="naslov-sekcije">Novosti</h2>';
  html += '<div class="mreza-novosti">';
  for (var j = 0; j < novosti.length; j++) {
    html += '<div class="kartica-novosti">';
    html += '<img src="' + novosti[j].slika + '" alt="' + novosti[j].naslov + '" />';
    html += "<h3>" + novosti[j].naslov + "</h3>";
    html += "<p>" + novosti[j].tekst + "</p>";
    html += "<small>" + novosti[j].datum + "</small>";
    html += "</div>";
  }
  html += "</div>";

  return html;
}

function napraviNastavaHtml() {
  var html = "";
  html += "<h1>Nastava</h1>";
  html += "<p>Ovdje možete pronaći korisne informacije i obavještenja vezana za nastavu.</p>";

  html += '<h2 class="naslov-sekcije">Dokumenti</h2>';
  html += '<ul class="lista-dokumenata">';
  for (var i = 0; i < dokumenti.length; i++) {
    html += '<li><a href="' + dokumenti[i].url + '" target="_blank">' + dokumenti[i].naziv + "</a></li>";
  }
  html += "</ul>";

  html += '<h2 class="naslov-sekcije">Kalendar nastave 2026/27</h2>';
  html += '<div id="kalendarMjesto"></div>';

  return html;
}

function bojaZaDan(dan) {
  var datumBroj = trenutnaGodina * 10000 + (trenutniMjesec + 1) * 100 + dan;
  for (var i = 0; i < periodiKalendara.length; i++) {
    var p = periodiKalendara[i];
    if (datumBroj >= p.pocetak && datumBroj <= p.kraj) {
      return p.boja;
    }
  }
  return "#f1f1f1";
}

function nacrtajKalendar() {
  var mjesto = document.getElementById("kalendarMjesto");
  if (!mjesto) return;

  var brojDana = new Date(trenutnaGodina, trenutniMjesec + 1, 0).getDate();
  var prviDan = new Date(trenutnaGodina, trenutniMjesec, 1).getDay();
  if (prviDan === 0) {
    prviDan = 7;
  }

  var polja = "";
  for (var p = 1; p < prviDan; p++) {
    polja += "<span></span>";
  }
  for (var d = 1; d <= brojDana; d++) {
    polja += '<span style="background:' + bojaZaDan(d) + '">' + d + "</span>";
  }

  mjesto.innerHTML =
    '<div class="kalendar-okvir">' +
      '<div class="kalendar-vrh">' +
        '<button type="button" class="dugme" onclick="prethodniMjesec()">‹</button>' +
        "<strong>" + naziviMjeseci[trenutniMjesec] + " " + trenutnaGodina + "</strong>" +
        '<button type="button" class="dugme" onclick="sljedeciMjesec()">›</button>' +
      "</div>" +
      '<div class="kalendar-mreza">' +
        "<b>Pon</b><b>Uto</b><b>Sri</b><b>Čet</b><b>Pet</b><b>Sub</b><b>Ned</b>" +
        polja +
      "</div>" +
      '<p class="legenda">' +
        '<span style="background:#bcd0f7">Nastava</span>' +
        '<span style="background:#fcd5a5">Završni ispiti</span>' +
        '<span style="background:#f5b7b1">Popravni ispiti</span>' +
        '<span style="background:#b7e4c7">Ispitni rok</span>' +
      "</p>" +
    "</div>";
}

function prethodniMjesec() {
  if (trenutniMjesec === 0) {
    trenutniMjesec = 11;
    trenutnaGodina--;
  } else {
    trenutniMjesec--;
  }
  nacrtajKalendar();
}

function sljedeciMjesec() {
  if (trenutniMjesec === 11) {
    trenutniMjesec = 0;
    trenutnaGodina++;
  } else {
    trenutniMjesec++;
  }
  nacrtajKalendar();
}

function napraviKontaktHtml() {
  return (
    "<h1>Kontakt</h1>" +
    '<div class="dvije-kolone">' +
      "<div>" +
        "<p>Kulina bana br. 2 (Skver), 75000 Tuzla</p>" +
        "<p>+387 35 258 454</p>" +
        "<p>info@ipi-akademija.ba</p>" +
        "<p>Radno vrijeme: 08:00 - 21:00 h</p>" +
        '<div class="osoba-kartica"><strong>Direktor</strong><p>Dr. sc. Anida Zahirović Suhonjić</p><p>direktor@ipi-akademija.ba</p></div>' +
        '<div class="osoba-kartica"><strong>Studentska služba</strong><p>Emina Šarić, dipl.oec.</p><p>studentska@ipi-akademija.ba</p></div>' +
        '<div class="osoba-kartica"><strong>Biblioteka</strong><p>Indira Hadžić</p><p>info@ipi-akademija.ba</p></div>' +
      "</div>" +
      '<div id="kontaktFormaMjesto">' +
        '<form class="forma" onsubmit="posaljiKontaktFormu(event)">' +
          "<h3>Kontakt forma</h3>" +
          '<input type="email" id="kontaktEmail" placeholder="Vaš e-mail" />' +
          '<textarea id="kontaktPoruka" rows="5" placeholder="Poruka"></textarea>' +
          '<p id="kontaktGreska" class="greska"></p>' +
          '<button type="submit" class="dugme">Pošalji</button>' +
        "</form>" +
      "</div>" +
    "</div>" +
    '<h2 class="naslov-sekcije">Naša lokacija</h2>' +
    '<iframe class="mapa" title="Mapa" src="https://maps.google.com/maps?q=Kulina%20bana%202%2C%20Tuzla&z=16&output=embed"></iframe>'
  );
}

function posaljiKontaktFormu(e) {
  e.preventDefault();
  var email = document.getElementById("kontaktEmail").value.trim();
  var poruka = document.getElementById("kontaktPoruka").value.trim();
  var greska = document.getElementById("kontaktGreska");

  if (email === "" || poruka === "") {
    greska.textContent = "Unesite e-mail i poruku.";
    return;
  }

  var naslov = encodeURIComponent("Upit sa IPI Akademija portala od: " + email);
  var tijelo = encodeURIComponent("Pošiljalac: " + email + "\n\nPoruka:\n" + poruka);
  window.location.href = "mailto:bosnjakamar2@gmail.com?subject=" + naslov + "&body=" + tijelo;

  document.getElementById("kontaktFormaMjesto").innerHTML =
    '<p class="uspjeh">Hvala na poruci! Vaš e-mail klijent je otvoren za slanje na bosnjakamar2@gmail.com.</p>';
}

prikaziStranicu("pocetna");