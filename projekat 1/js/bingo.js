var bingoPolja = [];
var bingoIzvuceno = [];
var bingoPoruka = "";
var bingoStatusIzvlacenja = "";
var bingoZavrsen = false;

var bingoPojmovi = [
  "HTML5", "CSS3", "JavaScript", "Canvas", "Grid",
  "Flexbox", "DOM", "Event", "Array", "Funkcija",
  "Objekat", "Petlja", "localStorage", "JSON", "Fetch",
  "Git", "Commit", "Push", "Branch", "Modal",
  "PDF", "Mailto", "Drag&Drop", "Animacija", "Test",
  "Variable", "Boolean", "String", "Number", "Null",
  "Undefined", "Class", "ID", "Selector", "Margin",
  "Padding", "Border", "Responsive", "Viewport", "Header",
  "Footer", "Navbar", "Button", "Input", "Form",
  "Table", "Cookie", "Session", "API", "HTTP",
  "HTTPS", "URL", "Server", "Client", "Browser",
  "Console", "Debug", "Syntax", "Algorithm", "Database"
];

function napraviBingoHtml() {
  return (
    "<h1>Student Fun Zone — Bingo</h1>" +
    "<p>Izvucite pojmove iz bubnja (60 pojmova) i pokušajte spojiti 5 označenih polja u redu, koloni ili dijagonali na svojoj 5×5 kartici.</p>" +
    '<div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; background:#f3f6fb; border:1px solid #d5dde9; border-left:4px solid #e86a17; border-radius:8px; padding:12px 16px; margin-bottom:12px;">' +
      '<button type="button" class="dugme" id="bingoIzvuciDugme" onclick="izvuciBingoPojam()">Izvuci pojam</button>' +
      '<button type="button" class="dugme dugme-narandzasto" onclick="novaBingoKartica()">Nova kartica</button>' +
      '<span id="bingoZadnjiIzvuceni" style="font-weight:700; color:#182a4a;"></span>' +
      '<span id="bingoStatusTekst" style="font-weight:600;"></span>' +
    "</div>" +
    '<div id="bingoPoruka" style="font-weight:700; font-size:1.05rem; color:#15803d; min-height:24px; margin-bottom:10px;"></div>' +
    '<div id="bingoMreza" style="display:grid; grid-template-columns:repeat(5, minmax(90px, 1fr)); gap:8px; max-width:650px; margin-bottom:12px;"></div>' +
    '<div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:10px 14px; max-width:650px; margin-bottom:10px;">' +
      '<strong style="color:#182a4a; font-size:0.9rem;">Izvučeni pojmovi:</strong>' +
      '<div id="bingoListaIzvucenih" style="font-size:0.88rem; color:#475569; margin-top:4px; line-height:1.5;"></div>' +
    "</div>" +
    napraviDugmadDijeljenjaHtml("bingoMreza", "bingo", "Bingo", "Stanje Bingo kartice i označenih polja.")
  );
}

function pokreniBingo() {
  var sacuvano = localStorage.getItem("ipi_funzone_bingo_v2");
  if (sacuvano) {
    try {
      var podaci = JSON.parse(sacuvano);
      if (podaci && Array.isArray(podaci.polja) && podaci.polja.length === 25) {
        bingoPolja = podaci.polja;
        bingoIzvuceno = Array.isArray(podaci.izvuceno) ? podaci.izvuceno : [];
        bingoStatusIzvlacenja = podaci.status || "";
        provjeriBingoPobjedu();
        nacrtajBingoMrezu();
        return;
      }
    } catch (e) {
      localStorage.removeItem("ipi_funzone_bingo_v2");
    }
  }
  novaBingoKartica();
}

function sacuvajBingoStanje() {
  var paket = {
    polja: bingoPolja,
    izvuceno: bingoIzvuceno,
    status: bingoStatusIzvlacenja
  };
  localStorage.setItem("ipi_funzone_bingo_v2", JSON.stringify(paket));
}

function novaBingoKartica() {
  var kopija = bingoPojmovi.slice();
  for (var i = kopija.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = kopija[i];
    kopija[i] = kopija[j];
    kopija[j] = temp;
  }

  bingoPolja = [];
  for (var k = 0; k < 25; k++) {
    var jeSlobodno = k === 12;
    bingoPolja.push({
      tekst: jeSlobodno ? "FREE" : kopija[k],
      oznaceno: jeSlobodno
    });
  }

  bingoIzvuceno = [];
  bingoPoruka = "";
  bingoStatusIzvlacenja = "";
  bingoZavrsen = false;
  sacuvajBingoStanje();
  nacrtajBingoMrezu();
}

function izvuciBingoPojam() {
  if (bingoZavrsen) return;

  var dostupni = [];
  for (var i = 0; i < bingoPojmovi.length; i++) {
    if (bingoIzvuceno.indexOf(bingoPojmovi[i]) === -1) {
      dostupni.push(bingoPojmovi[i]);
    }
  }

  if (dostupni.length === 0) {
    bingoPoruka = "Izvučeni su svi pojmovi iz bubnja!";
    bingoZavrsen = true;
    nacrtajBingoMrezu();
    return;
  }

  var izabrani = dostupni[Math.floor(Math.random() * dostupni.length)];
  bingoIzvuceno.push(izabrani);

  var pogodakNaKartici = false;
  for (var k = 0; k < bingoPolja.length; k++) {
    if (bingoPolja[k].tekst === izabrani) {
      bingoPolja[k].oznaceno = true;
      pogodakNaKartici = true;
    }
  }

  bingoStatusIzvlacenja = pogodakNaKartici ? "Pogodak na kartici!" : "Nema na kartici.";

  provjeriBingoPobjedu();
  sacuvajBingoStanje();
  nacrtajBingoMrezu();
}

function prebaciBingoPolje(indeks) {
  if (!bingoPolja[indeks] || indeks === 12) return;
  bingoPolja[indeks].oznaceno = !bingoPolja[indeks].oznaceno;
  provjeriBingoPobjedu();
  sacuvajBingoStanje();
  nacrtajBingoMrezu();
}

function provjeriBingoPobjedu() {
  var linije = [
    [0, 1, 2, 3, 4],
    [5, 6, 7, 8, 9],
    [10, 11, 12, 13, 14],
    [15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24],
    [0, 5, 10, 15, 20],
    [1, 6, 11, 16, 21],
    [2, 7, 12, 17, 22],
    [3, 8, 13, 18, 23],
    [4, 9, 14, 19, 24],
    [0, 6, 12, 18, 24],
    [4, 8, 12, 16, 20]
  ];

  for (var l = 0; l < linije.length; l++) {
    var linija = linije[l];
    var pogodak = true;
    for (var p = 0; p < linija.length; p++) {
      if (!bingoPolja[linija[p]].oznaceno) {
        pogodak = false;
        break;
      }
    }
    if (pogodak) {
      bingoPoruka = "BINGO! Spojili ste punu liniju nakon " + bingoIzvuceno.length + " izvlačenja!";
      bingoZavrsen = true;
      return;
    }
  }

  bingoPoruka = "";
  bingoZavrsen = false;
}

function nacrtajBingoMrezu() {
  var mreza = document.getElementById("bingoMreza");
  var porukaEl = document.getElementById("bingoPoruka");
  var zadnjiEl = document.getElementById("bingoZadnjiIzvuceni");
  var statusEl = document.getElementById("bingoStatusTekst");
  var listaEl = document.getElementById("bingoListaIzvucenih");
  var izvuciDugme = document.getElementById("bingoIzvuciDugme");

  if (!mreza) return;

  if (porukaEl) {
    porukaEl.textContent = bingoPoruka;
  }

  if (izvuciDugme) {
    izvuciDugme.disabled = bingoZavrsen;
    izvuciDugme.style.opacity = bingoZavrsen ? "0.55" : "1";
  }

  if (zadnjiEl) {
    zadnjiEl.textContent =
      bingoIzvuceno.length > 0
        ? "Izvučeno (" + bingoIzvuceno.length + "/" + bingoPojmovi.length + "): " + bingoIzvuceno[bingoIzvuceno.length - 1]
        : "Kliknite na Izvuci pojam za početak.";
  }

  if (statusEl) {
    statusEl.textContent = bingoStatusIzvlacenja;
    statusEl.style.color = bingoStatusIzvlacenja === "Pogodak na kartici!" ? "#15803d" : "#b91c1c";
  }

  if (listaEl) {
    listaEl.textContent = bingoIzvuceno.length > 0 ? bingoIzvuceno.join(", ") : "Još nema izvučenih pojmova.";
  }

  var html = "";
  for (var i = 0; i < bingoPolja.length; i++) {
    var polje = bingoPolja[i];
    var bg = polje.oznaceno ? "#e86a17" : "#ffffff";
    var color = polje.oznaceno ? "#ffffff" : "#182a4a";
    var border = polje.oznaceno ? "#e86a17" : "#182a4a";

    html +=
      '<button type="button" onclick="prebaciBingoPolje(' + i + ')" ' +
      'style="min-height:76px; height:auto; padding:8px; border:2px solid ' + border + '; background:' + bg + '; color:' + color + '; border-radius:8px; font-weight:700; font-size:0.9rem; cursor:pointer; box-shadow:0 2px 6px rgba(15,28,51,0.08);">' +
      polje.tekst +
      "</button>";
  }

  mreza.innerHTML = html;
}