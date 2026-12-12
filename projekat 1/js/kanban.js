var kbKartice = [];
var kbSljedeciId = 1;

function napraviKanbanHtml() {
  return (
    "<h1>Student Fun Zone — Kanban ploča</h1>" +
    "<p>Dodajte zadatak, premještajte ga između kolona strelicama ili obrišite kartice koje vam više ne trebaju.</p>" +
    '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; background:#f3f6fb; border:1px solid #d5dde9; border-left:4px solid #e86a17; border-radius:8px; padding:12px 16px; margin-bottom:16px;">' +
      '<input type="text" id="kbNaslov" placeholder="Naziv zadatka (npr. Pripremiti prezentaciju)" style="padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; min-width:240px;" />' +
      '<select id="kbKolona" style="padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px;">' +
        '<option value="todo">Za uraditi</option>' +
        '<option value="doing">U toku</option>' +
        '<option value="done">Završeno</option>' +
      "</select>" +
      '<button type="button" class="dugme" onclick="dodajKbKarticu()">Dodaj zadatak</button>' +
      '<button type="button" class="dugme dugme-narandzasto" onclick="ocistiKanban()">Obriši sve</button>' +
    "</div>" +
    '<div id="kbPloca" style="display:grid; grid-template-columns:repeat(3, minmax(220px, 1fr)); gap:16px; align-items:start;"></div>' +
    napraviDugmadDijeljenjaHtml("kbPloca", "kanban", "Kanban", "Zadaci sa Kanban ploče.")
  );
}

function pokreniKanban() {
  if (kbKartice.length === 0) {
    kbKartice.push({ id: kbSljedeciId++, naslov: "Pregledati materijale za ispit", kolona: "todo" });
    kbKartice.push({ id: kbSljedeciId++, naslov: "Testirati module portala", kolona: "doing" });
    kbKartice.push({ id: kbSljedeciId++, naslov: "Postaviti osnovni izgled stranice", kolona: "done" });
  }
  nacrtajKanban();
}

function dodajKbKarticu() {
  var unos = document.getElementById("kbNaslov");
  var izborKolone = document.getElementById("kbKolona");
  if (!unos || !izborKolone) return;

  var tekst = unos.value.trim();
  if (tekst === "") {
    tekst = "Novi zadatak";
  }

  kbKartice.push({
    id: kbSljedeciId++,
    naslov: tekst,
    kolona: izborKolone.value
  });

  unos.value = "";
  nacrtajKanban();
}

function pomjeriKbKarticu(idKartice, smjer) {
  var redoslijed = ["todo", "doing", "done"];

  for (var i = 0; i < kbKartice.length; i++) {
    if (kbKartice[i].id === idKartice) {
      var trenutniIndeks = redoslijed.indexOf(kbKartice[i].kolona);
      var noviIndeks = trenutniIndeks + smjer;
      if (noviIndeks >= 0 && noviIndeks < redoslijed.length) {
        kbKartice[i].kolona = redoslijed[noviIndeks];
      }
      break;
    }
  }

  nacrtajKanban();
}

function obrisiKbKarticu(idKartice) {
  var noviNiz = [];
  for (var i = 0; i < kbKartice.length; i++) {
    if (kbKartice[i].id !== idKartice) {
      noviNiz.push(kbKartice[i]);
    }
  }
  kbKartice = noviNiz;
  nacrtajKanban();
}

function ocistiKanban() {
  kbKartice = [];
  nacrtajKanban();
}

function napraviKolonuHtml(nazivKolone, kljucKolone, bojaVrha) {
  var karticeHtml = "";
  var imaKartica = false;

  for (var i = 0; i < kbKartice.length; i++) {
    var k = kbKartice[i];
    if (k.kolona === kljucKolone) {
      imaKartica = true;
      var dugmeNazad =
        kljucKolone !== "todo"
          ? '<button type="button" onclick="pomjeriKbKarticu(' + k.id + ', -1)" style="padding:3px 8px; border:1px solid #cbd5e1; background:#f1f5f9; border-radius:4px; cursor:pointer;">←</button>'
          : "";
      var dugmeNaprijed =
        kljucKolone !== "done"
          ? '<button type="button" onclick="pomjeriKbKarticu(' + k.id + ', 1)" style="padding:3px 8px; border:1px solid #cbd5e1; background:#f1f5f9; border-radius:4px; cursor:pointer;">→</button>'
          : "";

      karticeHtml +=
        '<div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; padding:10px; margin-bottom:10px; box-shadow:0 2px 6px rgba(15,28,51,0.06);">' +
          '<div style="font-weight:600; color:#182a4a; margin-bottom:8px;">' + k.naslov + "</div>" +
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">' +
            '<div style="display:flex; gap:4px;">' + dugmeNazad + dugmeNaprijed + "</div>" +
            '<button type="button" onclick="obrisiKbKarticu(' + k.id + ')" style="padding:3px 8px; border:none; background:#fee2e2; color:#b91c1c; border-radius:4px; font-weight:600; cursor:pointer;">Obriši</button>' +
          "</div>" +
        "</div>";
    }
  }

  if (!imaKartica) {
    karticeHtml = '<p style="color:#64748b; font-size:0.9rem; margin:6px 0;">Nema zadataka u ovoj koloni.</p>';
  }

  return (
    '<div style="background:#f8fafc; border:1px solid #cbd5e1; border-top:4px solid ' + bojaVrha + '; border-radius:8px; padding:12px;">' +
      '<h3 style="margin:0 0 12px 0; color:#182a4a; font-size:1.05rem;">' + nazivKolone + "</h3>" +
      karticeHtml +
    "</div>"
  );
}

function nacrtajKanban() {
  var ploca = document.getElementById("kbPloca");
  if (!ploca) return;

  ploca.innerHTML =
    napraviKolonuHtml("Za uraditi", "todo", "#182a4a") +
    napraviKolonuHtml("U toku", "doing", "#e86a17") +
    napraviKolonuHtml("Završeno", "done", "#15803d");
}