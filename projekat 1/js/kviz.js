var kvizPitanja = [
  {
    pitanje: "Koji HTML element se koristi za crtanje 2D grafike u JavaScriptu?",
    opcije: ["&lt;canvas&gt;", "&lt;section&gt;", "&lt;svg-box&gt;", "&lt;frame&gt;"],
    tacno: 0
  },
  {
    pitanje: "Koje CSS svojstvo se koristi za pravljenje rasporeda u više kolona?",
    opcije: ["display: grid", "text-align: center", "font-weight: bold", "border-radius: 8px"],
    tacno: 0
  },
  {
    pitanje: "Gdje se podaci u pregledniku čuvaju i nakon ponovnog učitavanja stranice?",
    opcije: ["localStorage", "console.log", "alert()", "window.print()"],
    tacno: 0
  },
  {
    pitanje: "Koji protokol otvara zadani e-mail klijent za slanje poruke?",
    opcije: ["mailto:", "ftp://", "ssh://", "file://"],
    tacno: 0
  },
  {
    pitanje: "Koja metoda pretvara JavaScript niz ili objekt u tekst za spremanje?",
    opcije: ["JSON.stringify()", "Math.floor()", "parseInt()", "encodeURIComponent()"],
    tacno: 0
  }
];

var kvizIndeks = 0;
var kvizBodovi = 0;
var kvizOdgovoreno = false;
var kvizNajboljiRezultat = 0;

function napraviKvizHtml() {
  return (
    "<h1>Student Fun Zone — Kviz</h1>" +
    "<p>Odgovorite na pitanja iz web programiranja i provjerite svoj rezultat.</p>" +
    '<div id="kvizKartica" style="background:#f3f6fb; border:1px solid #d5dde9; border-left:4px solid #e86a17; border-radius:8px; padding:18px; max-width:720px;">' +
      '<div id="kvizZaglavlje" style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; font-weight:600; color:#182a4a; margin-bottom:12px;"></div>' +
      '<h3 id="kvizPitanjeTekst" style="margin:0 0 14px 0; color:#182a4a;"></h3>' +
      '<div id="kvizOpcije" style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;"></div>' +
      '<div id="kvizPovratna" style="font-weight:600; min-height:22px; margin-bottom:12px;"></div>' +
      '<div style="display:flex; flex-wrap:wrap; gap:10px;">' +
        '<button type="button" class="dugme" id="kvizSljedeceDugme" onclick="kvizSljedecePitanje()">Sljedeće pitanje</button>' +
        '<button type="button" class="dugme dugme-narandzasto" onclick="pokreniKviz()">Pokreni ispočetka</button>' +
      "</div>" +
    "</div>" +
    napraviDugmadDijeljenjaHtml("kvizKartica", "kviz", "Kviz", "Rezultat i tok Kviz modula.")
  );
}

function pokreniKviz() {
  kvizIndeks = 0;
  kvizBodovi = 0;
  kvizOdgovoreno = false;

  var sacuvano = localStorage.getItem("ipi_funzone_kviz_najbolji");
  kvizNajboljiRezultat = sacuvano ? Number(sacuvano) || 0 : 0;

  nacrtajKvizPitanje();
}

function nacrtajKvizPitanje() {
  var zaglavlje = document.getElementById("kvizZaglavlje");
  var pitanjeEl = document.getElementById("kvizPitanjeTekst");
  var opcijeEl = document.getElementById("kvizOpcije");
  var povratnaEl = document.getElementById("kvizPovratna");
  var sljDugme = document.getElementById("kvizSljedeceDugme");

  if (!zaglavlje || !pitanjeEl || !opcijeEl || !povratnaEl) return;

  kvizOdgovoreno = false;
  povratnaEl.textContent = "";
  povratnaEl.style.color = "#182a4a";

  if (kvizIndeks >= kvizPitanja.length) {
    if (kvizBodovi > kvizNajboljiRezultat) {
      kvizNajboljiRezultat = kvizBodovi;
      localStorage.setItem("ipi_funzone_kviz_najbolji", String(kvizNajboljiRezultat));
    }

    zaglavlje.innerHTML =
      "<span>Kviz završen</span>" +
      "<span>Najbolji rezultat: " + kvizNajboljiRezultat + " / " + kvizPitanja.length + "</span>";
    pitanjeEl.textContent = "Osvojili ste " + kvizBodovi + " od " + kvizPitanja.length + " bodova!";
    opcijeEl.innerHTML =
      "<p style='margin:0; color:#475569;'>Kliknite na \"Pokreni ispočetka\" ako želite ponovo riješiti kviz.</p>";
    if (sljDugme) sljDugme.style.display = "none";
    return;
  }

  if (sljDugme) {
    sljDugme.style.display = "inline-block";
    sljDugme.textContent = kvizIndeks === kvizPitanja.length - 1 ? "Završi kviz" : "Sljedeće pitanje";
  }

  var tekuce = kvizPitanja[kvizIndeks];
  zaglavlje.innerHTML =
    "<span>Pitanje " + (kvizIndeks + 1) + " / " + kvizPitanja.length + "</span>" +
    "<span>Bodovi: " + kvizBodovi + " | Najbolji: " + kvizNajboljiRezultat + "</span>";

  pitanjeEl.textContent = tekuce.pitanje;

  var htmlOpcija = "";
  for (var i = 0; i < tekuce.opcije.length; i++) {
    htmlOpcija +=
      '<button type="button" id="kviz-opcija-' + i + '" ' +
      'onclick="provjeriKvizOdgovor(' + i + ')" ' +
      'style="display:block; width:100%; min-height:42px; height:auto; text-align:left; padding:10px 14px; border:1px solid #cbd5e1; background:#ffffff; color:#182a4a; border-radius:6px; font-weight:600; font-size:0.95rem; cursor:pointer; box-sizing:border-box;">' +
      tekuce.opcije[i] +
      "</button>";
  }
  opcijeEl.innerHTML = htmlOpcija;
}

function provjeriKvizOdgovor(odabraniIndeks) {
  if (kvizOdgovoreno) return;
  kvizOdgovoreno = true;

  var tekuce = kvizPitanja[kvizIndeks];
  var povratnaEl = document.getElementById("kvizPovratna");
  var odabranoDugme = document.getElementById("kviz-opcija-" + odabraniIndeks);
  var tacnoDugme = document.getElementById("kviz-opcija-" + tekuce.tacno);

  if (odabraniIndeks === tekuce.tacno) {
    kvizBodovi++;
    if (odabranoDugme) {
      odabranoDugme.style.background = "#dcfce7";
      odabranoDugme.style.borderColor = "#15803d";
    }
    if (povratnaEl) {
      povratnaEl.textContent = "Tačan odgovor!";
      povratnaEl.style.color = "#15803d";
    }
  } else {
    if (odabranoDugme) {
      odabranoDugme.style.background = "#fee2e2";
      odabranoDugme.style.borderColor = "#b91c1c";
    }
    if (tacnoDugme) {
      tacnoDugme.style.background = "#dcfce7";
      tacnoDugme.style.borderColor = "#15803d";
    }
    if (povratnaEl) {
      povratnaEl.innerHTML = "Netačno. Tačan odgovor je: " + tekuce.opcije[tekuce.tacno];
      povratnaEl.style.color = "#b91c1c";
    }
  }

  var zaglavlje = document.getElementById("kvizZaglavlje");
  if (zaglavlje) {
    zaglavlje.innerHTML =
      "<span>Pitanje " + (kvizIndeks + 1) + " / " + kvizPitanja.length + "</span>" +
      "<span>Bodovi: " + kvizBodovi + " | Najbolji: " + Math.max(kvizNajboljiRezultat, kvizBodovi) + "</span>";
  }
}

function kvizSljedecePitanje() {
  if (!kvizOdgovoreno && kvizIndeks < kvizPitanja.length) {
    alert("Prvo odaberite jedan odgovor.");
    return;
  }
  kvizIndeks++;
  nacrtajKvizPitanje();
}