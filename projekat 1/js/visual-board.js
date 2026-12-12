var vbKartice = [];
var vbSljedeciId = 1;
var vbAktivnaKartica = null;
var vbAktivniElement = null;
var vbRazmakX = 0;
var vbRazmakY = 0;

var vbDostupneSlike = [
  { naziv: "Hero slika", putanja: "images/hero.png" },
  { naziv: "Novost 1", putanja: "images/novost-1.png" },
  { naziv: "Novost 2", putanja: "images/novost-2.png" },
  { naziv: "Novost 3", putanja: "images/novost-3.png" },
  { naziv: "Novost 4", putanja: "images/novost-4.png" },
  { naziv: "Partner 1", putanja: "images/partner-1.jpg" },
  { naziv: "Partner 2", putanja: "images/partner-2.jpg" },
  { naziv: "Partner 3", putanja: "images/partner-3.jpg" },
  { naziv: "Partner 4", putanja: "images/partner-4.jpg" },
  { naziv: "Partner 5", putanja: "images/partner-5.jpg" },
  { naziv: "Partner 6", putanja: "images/partner-6.jpg" },
  { naziv: "Partner 7", putanja: "images/partner-7.jpg" }
];

function napraviVisualBoardHtml() {
  var opcijeSlika = "";
  for (var i = 0; i < vbDostupneSlike.length; i++) {
    opcijeSlika +=
      '<option value="' + vbDostupneSlike[i].putanja + '">' +
      vbDostupneSlike[i].naziv +
      "</option>";
  }

  return (
    "<h1>Student Fun Zone — Visual Board</h1>" +
    "<p>Kliknite i držite lijevi klik na karticu da biste je prevukli po ploči.</p>" +
    '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; background:#f3f6fb; border:1px solid #d5dde9; border-left:4px solid #e86a17; border-radius:8px; padding:12px 16px; margin-bottom:14px;">' +
      '<input type="text" id="vbNaslov" placeholder="Naslov kartice" style="padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px;" />' +
      '<select id="vbSlika" style="padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px;">' + opcijeSlika + "</select>" +
      '<button type="button" class="dugme" onclick="dodajVbKarticu()">Dodaj karticu</button>' +
      '<button type="button" class="dugme dugme-narandzasto" onclick="ocistiVisualBoard()">Obriši sve</button>' +
    "</div>" +
    '<div id="vbPloca" style="position:relative; width:100%; height:480px; background:#f8fafc; border:2px dashed #182a4a; border-radius:8px; overflow:hidden;"></div>' +
    napraviDugmadDijeljenjaHtml("vbPloca", "visual-board", "Visual Board", "Kartice sa Visual Board ploče.")
  );
}

function pokreniVisualBoard() {
  if (vbKartice.length === 0) {
    vbKartice.push({
      id: vbSljedeciId++,
      naslov: "Inspiracija za portal",
      slika: "images/hero.png",
      x: 20,
      y: 20
    });
    vbKartice.push({
      id: vbSljedeciId++,
      naslov: "Studentske novosti",
      slika: "images/novost-1.png",
      x: 260,
      y: 40
    });
  }

  nacrtajVbKartice();

  document.onmousemove = function (e) {
    if (!vbAktivnaKartica || !vbAktivniElement) return;
    var ploca = document.getElementById("vbPloca");
    if (!ploca) return;

    var rect = ploca.getBoundingClientRect();
    var noviX = e.clientX - rect.left - vbRazmakX;
    var noviY = e.clientY - rect.top - vbRazmakY;

    if (noviX < 0) noviX = 0;
    if (noviY < 0) noviY = 0;

    var maxX = ploca.clientWidth - vbAktivniElement.offsetWidth;
    var maxY = ploca.clientHeight - vbAktivniElement.offsetHeight;
    if (maxX > 0 && noviX > maxX) noviX = maxX;
    if (maxY > 0 && noviY > maxY) noviY = maxY;

    vbAktivnaKartica.x = noviX;
    vbAktivnaKartica.y = noviY;

    vbAktivniElement.style.left = noviX + "px";
    vbAktivniElement.style.top = noviY + "px";
  };

  document.onmouseup = function () {
    vbAktivnaKartica = null;
    vbAktivniElement = null;
  };
}

function dodajVbKarticu() {
  var naslovUnos = document.getElementById("vbNaslov");
  var slikaIzbor = document.getElementById("vbSlika");
  if (!naslovUnos || !slikaIzbor) return;

  var tekstNaslova = naslovUnos.value.trim();
  if (tekstNaslova === "") {
    tekstNaslova = "Nova kartica";
  }

  vbKartice.push({
    id: vbSljedeciId++,
    naslov: tekstNaslova,
    slika: slikaIzbor.value,
    x: 25 + ((vbKartice.length * 25) % 250),
    y: 25 + ((vbKartice.length * 20) % 160)
  });

  naslovUnos.value = "";
  nacrtajVbKartice();
}

function obrisiVbKarticu(idKartice) {
  var noviNiz = [];
  for (var i = 0; i < vbKartice.length; i++) {
    if (vbKartice[i].id !== idKartice) {
      noviNiz.push(vbKartice[i]);
    }
  }
  vbKartice = noviNiz;
  nacrtajVbKartice();
}

function ocistiVisualBoard() {
  vbKartice = [];
  nacrtajVbKartice();
}

function pocniVucenjeVb(e, idKartice) {
  if (e.target.tagName === "BUTTON") return;

  for (var i = 0; i < vbKartice.length; i++) {
    if (vbKartice[i].id === idKartice) {
      vbAktivnaKartica = vbKartice[i];
      vbAktivniElement = document.getElementById("vb-kartica-" + idKartice);
      var ploca = document.getElementById("vbPloca");
      if (ploca) {
        var rect = ploca.getBoundingClientRect();
        vbRazmakX = e.clientX - rect.left - vbAktivnaKartica.x;
        vbRazmakY = e.clientY - rect.top - vbAktivnaKartica.y;
      }
      break;
    }
  }
}

function nacrtajVbKartice() {
  var ploca = document.getElementById("vbPloca");
  if (!ploca) return;

  var html = "";
  for (var i = 0; i < vbKartice.length; i++) {
    var k = vbKartice[i];
    html +=
      '<div id="vb-kartica-' + k.id + '" ' +
      'onmousedown="pocniVucenjeVb(event, ' + k.id + ')" ' +
      'style="position:absolute; left:' + k.x + "px; top:" + k.y + 'px; width:210px; background:#ffffff; border:1px solid #cbd5e1; border-top:3px solid #e86a17; border-radius:8px; padding:8px; box-shadow:0 6px 14px rgba(15,28,51,0.12); cursor:grab; user-select:none;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-weight:600; font-size:0.9rem; color:#182a4a; margin-bottom:6px;">' +
          "<span>" + k.naslov + "</span>" +
          '<button type="button" onclick="obrisiVbKarticu(' + k.id + ')" style="background:transparent; border:none; color:#c62828; font-size:1.1rem; font-weight:700; cursor:pointer; padding:0 4px;">×</button>' +
        "</div>" +
        '<img src="' + k.slika + '" alt="' + k.naslov + '" draggable="false" style="display:block; width:100%; height:120px; object-fit:cover; border-radius:4px;" />' +
      "</div>";
  }

  ploca.innerHTML = html;
}