var akvRibe = [];
var akvDekoracije = [];
var akvHrana = [];
var akvMjehurici = [];
var akvTimer = null;
var akvSljedeciId = 1;

var akvBojaVode = "#124e78";
var akvNocniRezim = false;
var akvRezimBrisanja = false;
var akvOdabraniTip = null;
var akvOdabraniId = null;

var akvVuceniObjekt = null;
var akvVuceniTip = null;
var akvPomakX = 0;
var akvPomakY = 0;

var akvVrsteRiba = [
  { naziv: "Gupi", zona: "povrsina", boja: "#fb923c", velicina: 0.9, brzina: 2.1 },
  { naziv: "Zebra ribica", zona: "povrsina", boja: "#38bdf8", velicina: 0.95, brzina: 2.4 },
  { naziv: "Neonka", zona: "sredina", boja: "#22d3ee", velicina: 1.0, brzina: 1.9 },
  { naziv: "Skalarka", zona: "sredina", boja: "#facc15", velicina: 1.2, brzina: 1.5 },
  { naziv: "Zlatna ribica", zona: "sredina", boja: "#e86a17", velicina: 1.15, brzina: 1.7 },
  { naziv: "Somčić", zona: "dno", boja: "#94a3b8", velicina: 1.05, brzina: 1.3 }
];

var akvVrsteDekoracija = [
  { naziv: "Morska trava", tip: "trava", boja: "#22c55e" },
  { naziv: "Kamenčići", tip: "kamen", boja: "#64748b" },
  { naziv: "Školjka", tip: "skoljka", boja: "#fbcfe8" },
  { naziv: "Koral", tip: "koral", boja: "#f43f5e" }
];

function napraviAkvarijumHtml() {
  var opcijeRiba = "";
  for (var i = 0; i < akvVrsteRiba.length; i++) {
    var r = akvVrsteRiba[i];
    opcijeRiba +=
      '<option value="' + i + '">' +
      r.naziv + " (" + nazivZone(r.zona) + ")" +
      "</option>";
  }

  var opcijeDekor = "";
  for (var j = 0; j < akvVrsteDekoracija.length; j++) {
    opcijeDekor +=
      '<option value="' + j + '">' + akvVrsteDekoracija[j].naziv + "</option>";
  }

  return (
    "<h1>Student Fun Zone — Akvarijum</h1>" +
    "<p>Dodajte ribe i dekoracije, prevlačite ih mišem po zonama staništa, ubacite hranu i sačuvajte akvarijum.</p>" +

    '<div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; background:#f3f6fb; border:1px solid #d5dde9; border-left:4px solid #e86a17; border-radius:8px; padding:12px; margin-bottom:10px;">' +
      '<select id="akvIzborRibe" style="padding:7px 10px; border:1px solid #cbd5e1; border-radius:6px;">' + opcijeRiba + "</select>" +
      '<button type="button" class="dugme" onclick="dodajOdabranuRibu()">+ Dodaj ribu</button>' +

      '<select id="akvIzborDekor" style="padding:7px 10px; border:1px solid #cbd5e1; border-radius:6px;">' + opcijeDekor + "</select>" +
      '<button type="button" class="dugme" onclick="dodajOdabranuDekoraciju()">+ Dodaj dekoraciju</button>' +

      '<button type="button" class="dugme dugme-narandzasto" onclick="nahraniRibe()">Nahrani ribe</button>' +
      '<button type="button" class="dugme" onclick="dodajMjehurice()">Mjehurići</button>' +
    "</div>" +

    '<div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:10px 12px; margin-bottom:12px;">' +
      '<label style="font-weight:600; color:#182a4a;">Boja vode: ' +
        '<select id="akvBojaVodeSelect" onchange="promijeniBojuVode()" style="padding:6px 8px; border:1px solid #cbd5e1; border-radius:6px;">' +
          '<option value="#124e78">Tirkizno plava</option>' +
          '<option value="#0f294a">Duboko more</option>' +
          '<option value="#115e59">Tropska zelena</option>' +
          '<option value="#312e81">Kraljevsko plava</option>' +
        "</select>" +
      "</label>" +

      '<button type="button" class="dugme" onclick="prebaciNocniRezim()">Noćno svjetlo</button>' +
      '<button type="button" class="dugme" id="akvDugmeBrisanje" onclick="prebaciRezimBrisanja()">Brisanje: ISKLJ.</button>' +
      '<button type="button" class="dugme" onclick="obrisiOdabraniElement()">Obriši odabrano</button>' +
      '<button type="button" class="dugme" onclick="sacuvajAkvarijum()">Sačuvaj</button>' +
      '<button type="button" class="dugme" onclick="ucitajAkvarijum(true)">Učitaj</button>' +
      '<button type="button" class="dugme" onclick="snimiAkvarijumPng()">Snimi kao PNG</button>' +
      '<button type="button" class="dugme dugme-narandzasto" onclick="snimiAkvarijumPdf()">Snimi kao PDF</button>' +
    "</div>" +

    '<div style="border:2px solid #182a4a; border-radius:8px; overflow:hidden; background:#0b2545;">' +
      '<canvas id="akvPlatno" width="960" height="450" style="display:block; width:100%; height:auto; cursor:grab;"></canvas>' +
    "</div>" +

    '<div id="akvStatus" style="margin-top:8px; font-weight:600; color:#182a4a; min-height:22px;"></div>' +

    '<div style="margin-top:14px; background:#f3f6fb; border:1px solid #d5dde9; border-radius:8px; padding:12px;">' +
      '<h3 style="margin:0 0 8px 0; color:#182a4a;">Ribe sortirane po zonama staništa</h3>' +
      '<div id="akvListaZona" style="display:grid; grid-template-columns:repeat(3, minmax(180px, 1fr)); gap:12px;"></div>' +
    "</div>"
  );
}

function pokreniAkvarijum() {
  if (akvTimer) {
    clearInterval(akvTimer);
  }

  var ucitano = ucitajAkvarijum(false);
  if (!ucitano && akvRibe.length === 0 && akvDekoracije.length === 0) {
    postaviPocetniAkvarijum();
  }

  if (akvMjehurici.length === 0) {
    dodajMjehurice();
  }

  var platno = document.getElementById("akvPlatno");
  if (platno) {
    platno.onmousedown = akvMisDole;
    platno.onmousemove = akvMisPomjeri;
    platno.onmouseup = akvMisGore;
    platno.onmouseleave = akvMisGore;
  }

  osvjeziListuZona();
  akvTimer = setInterval(akvKorakAnimacije, 30);
}

function postaviPocetniAkvarijum() {
  akvRibe = [
    { id: akvSljedeciId++, naziv: "Gupi", zona: "povrsina", boja: "#fb923c", velicina: 0.9, brzina: 2.1, x: 180, y: 75, smjer: 1 },
    { id: akvSljedeciId++, naziv: "Neonka", zona: "sredina", boja: "#22d3ee", velicina: 1.0, brzina: 1.9, x: 430, y: 195, smjer: -1 },
    { id: akvSljedeciId++, naziv: "Skalarka", zona: "sredina", boja: "#facc15", velicina: 1.2, brzina: 1.5, x: 640, y: 215, smjer: 1 },
    { id: akvSljedeciId++, naziv: "Somčić", zona: "dno", boja: "#94a3b8", velicina: 1.05, brzina: 1.3, x: 310, y: 345, smjer: 1 }
  ];

  akvDekoracije = [
    { id: akvSljedeciId++, naziv: "Morska trava", tip: "trava", boja: "#22c55e", x: 120, y: 365 },
    { id: akvSljedeciId++, naziv: "Kamenčići", tip: "kamen", boja: "#64748b", x: 520, y: 375 },
    { id: akvSljedeciId++, naziv: "Školjka", tip: "skoljka", boja: "#fbcfe8", x: 760, y: 375 }
  ];
}

function nazivZone(zona) {
  if (zona === "povrsina") return "Površina";
  if (zona === "dno") return "Dno";
  return "Sredina";
}

function podrazumijevaniYZaZonu(zona) {
  if (zona === "povrsina") return 75;
  if (zona === "dno") return 345;
  return 205;
}

function dodajOdabranuRibu() {
  var sel = document.getElementById("akvIzborRibe");
  if (!sel) return;
  var vrsta = akvVrsteRiba[Number(sel.value)];
  if (!vrsta) return;

  var yPoz = podrazumijevaniYZaZonu(vrsta.zona) + ((akvRibe.length * 14) % 30) - 10;
  akvRibe.push({
    id: akvSljedeciId++,
    naziv: vrsta.naziv,
    zona: vrsta.zona,
    boja: vrsta.boja,
    velicina: vrsta.velicina,
    brzina: vrsta.brzina,
    x: 100 + ((akvRibe.length * 85) % 720),
    y: yPoz,
    smjer: akvRibe.length % 2 === 0 ? 1 : -1
  });

  osvjeziListuZona();
  postaviStatus("Dodana riba: " + vrsta.naziv + " (" + nazivZone(vrsta.zona) + ").");
}

function dodajOdabranuDekoraciju() {
  var sel = document.getElementById("akvIzborDekor");
  if (!sel) return;
  var dek = akvVrsteDekoracija[Number(sel.value)];
  if (!dek) return;

  akvDekoracije.push({
    id: akvSljedeciId++,
    naziv: dek.naziv,
    tip: dek.tip,
    boja: dek.boja,
    x: 110 + ((akvDekoracije.length * 110) % 740),
    y: 365
  });

  postaviStatus("Dodana dekoracija: " + dek.naziv + ".");
}

function nahraniRibe() {
  for (var i = 0; i < 12; i++) {
    akvHrana.push({
      x: 100 + i * 65 + (i % 2) * 18,
      y: 25 + (i % 3) * 10,
      brzinaY: 1.4 + (i % 3) * 0.4
    });
  }
  postaviStatus("Ubačena je hrana za ribe!");
}

function dodajMjehurice() {
  for (var i = 0; i < 10; i++) {
    akvMjehurici.push({
      x: 120 + i * 80 + (i % 2) * 15,
      y: 380 + (i % 3) * 12,
      brzinaY: 1.5 + (i % 3) * 0.5,
      r: 3 + (i % 3) * 2
    });
  }
}

function promijeniBojuVode() {
  var sel = document.getElementById("akvBojaVodeSelect");
  if (sel) {
    akvBojaVode = sel.value;
    postaviStatus("Promijenjena boja vode.");
  }
}

function prebaciNocniRezim() {
  akvNocniRezim = !akvNocniRezim;
  if (akvNocniRezim) {
    dodajMjehurice();
    postaviStatus("Uključeno noćno svjetlo akvarijuma.");
  } else {
    postaviStatus("Uključeno dnevno svjetlo akvarijuma.");
  }
}

function prebaciRezimBrisanja() {
  akvRezimBrisanja = !akvRezimBrisanja;
  var dugme = document.getElementById("akvDugmeBrisanje");
  if (dugme) {
    dugme.textContent = akvRezimBrisanja ? "Brisanje: UKLJUČ." : "Brisanje: ISKLJ.";
  }
  postaviStatus(
    akvRezimBrisanja
      ? "Kliknite na ribu ili dekoraciju na platnu da je obrišete."
      : "Režim brisanja je isključen."
  );
}

function obrisiElementPoIdu(tip, id) {
  if (tip === "riba") {
    var noveRibe = [];
    for (var i = 0; i < akvRibe.length; i++) {
      if (akvRibe[i].id !== id) noveRibe.push(akvRibe[i]);
    }
    akvRibe = noveRibe;
    osvjeziListuZona();
  } else if (tip === "dekor") {
    var noviDek = [];
    for (var j = 0; j < akvDekoracije.length; j++) {
      if (akvDekoracije[j].id !== id) noviDek.push(akvDekoracije[j]);
    }
    akvDekoracije = noviDek;
  }
  if (akvOdabraniId === id) {
    akvOdabraniId = null;
    akvOdabraniTip = null;
  }
}

function obrisiOdabraniElement() {
  if (!akvOdabraniId || !akvOdabraniTip) {
    postaviStatus("Prvo kliknite na ribu ili dekoraciju da je označite.");
    return;
  }
  obrisiElementPoIdu(akvOdabraniTip, akvOdabraniId);
  postaviStatus("Odabrani element je obrisan.");
}

function koordinateNaPlatnu(platno, e) {
  var rect = platno.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (platno.width / rect.width),
    y: (e.clientY - rect.top) * (platno.height / rect.height)
  };
}

function pronadjiElementNaPoziciji(x, y) {
  for (var i = akvRibe.length - 1; i >= 0; i--) {
    var r = akvRibe[i];
    if (Math.abs(x - r.x) < 42 * r.velicina && Math.abs(y - r.y) < 26 * r.velicina) {
      return { tip: "riba", obj: r };
    }
  }
  for (var j = akvDekoracije.length - 1; j >= 0; j--) {
    var d = akvDekoracije[j];
    if (Math.abs(x - d.x) < 38 && Math.abs(y - d.y) < 38) {
      return { tip: "dekor", obj: d };
    }
  }
  return null;
}

function akvMisDole(e) {
  var platno = document.getElementById("akvPlatno");
  if (!platno) return;
  var pos = koordinateNaPlatnu(platno, e);
  var pogodak = pronadjiElementNaPoziciji(pos.x, pos.y);

  if (!pogodak) {
    akvOdabraniId = null;
    akvOdabraniTip = null;
    return;
  }

  if (akvRezimBrisanja) {
    obrisiElementPoIdu(pogodak.tip, pogodak.obj.id);
    postaviStatus("Element je obrisan.");
    return;
  }

  akvOdabraniTip = pogodak.tip;
  akvOdabraniId = pogodak.obj.id;
  akvVuceniTip = pogodak.tip;
  akvVuceniObjekt = pogodak.obj;
  akvPomakX = pos.x - pogodak.obj.x;
  akvPomakY = pos.y - pogodak.obj.y;
}

function akvMisPomjeri(e) {
  if (!akvVuceniObjekt) return;
  var platno = document.getElementById("akvPlatno");
  if (!platno) return;
  var pos = koordinateNaPlatnu(platno, e);

  var noviX = pos.x - akvPomakX;
  var noviY = pos.y - akvPomakY;

  if (noviX < 45) noviX = 45;
  if (noviX > platno.width - 45) noviX = platno.width - 45;

  if (akvVuceniTip === "riba") {
    var granice = graniceZoneY(akvVuceniObjekt.zona);
    if (noviY < granice.minY) noviY = granice.minY;
    if (noviY > granice.maxY) noviY = granice.maxY;
  } else {
    if (noviY < 260) noviY = 260;
    if (noviY > platno.height - 40) noviY = platno.height - 40;
  }

  akvVuceniObjekt.x = noviX;
  akvVuceniObjekt.y = noviY;
}

function akvMisGore() {
  akvVuceniObjekt = null;
  akvVuceniTip = null;
}

function graniceZoneY(zona) {
  if (zona === "povrsina") return { minY: 35, maxY: 135 };
  if (zona === "dno") return { minY: 300, maxY: 375 };
  return { minY: 145, maxY: 290 };
}

function akvKorakAnimacije() {
  var platno = document.getElementById("akvPlatno");
  if (!platno) {
    clearInterval(akvTimer);
    akvTimer = null;
    return;
  }

  var ctx = platno.getContext("2d");
  ctx.clearRect(0, 0, platno.width, platno.height);

  // Voda i pijesak
  ctx.fillStyle = akvNocniRezim ? "#07192f" : akvBojaVode;
  ctx.fillRect(0, 0, platno.width, platno.height);

  ctx.fillStyle = akvNocniRezim ? "#7c6a46" : "#e6cfa3";
  ctx.fillRect(0, platno.height - 50, platno.width, 50);

  // Diskretne linije zona staništa
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(0, 140);
  ctx.lineTo(platno.width, 140);
  ctx.moveTo(0, 295);
  ctx.lineTo(platno.width, 295);
  ctx.stroke();
  ctx.restore();

  // Dekoracije
  for (var d = 0; d < akvDekoracije.length; d++) {
    var dek = akvDekoracije[d];
    var oznacenDek = akvOdabraniTip === "dekor" && akvOdabraniId === dek.id;
    nacrtajDekoraciju(ctx, dek, oznacenDek);
  }

  // Hrana i jedenje
  var novaHrana = [];
  for (var h = 0; h < akvHrana.length; h++) {
    var zrno = akvHrana[h];
    zrno.y += zrno.brzinaY;
    var pojedeno = false;

    for (var k = 0; k < akvRibe.length; k++) {
      var riba = akvRibe[k];
      var dx = riba.x - zrno.x;
      var dy = riba.y - zrno.y;
      if (Math.sqrt(dx * dx + dy * dy) < 26 * riba.velicina) {
        pojedeno = true;
        break;
      }
    }

    if (!pojedeno && zrno.y < platno.height - 52) {
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(zrno.x, zrno.y, 4, 0, Math.PI * 2);
      ctx.fill();
      novaHrana.push(zrno);
    }
  }
  akvHrana = novaHrana;

  // Mjehurići
  var noviMjehurici = [];
  for (var m = 0; m < akvMjehurici.length; m++) {
    var mj = akvMjehurici[m];
    mj.y -= mj.brzinaY;
    mj.x += Math.sin(mj.y * 0.05) * 0.6;
    if (mj.y > 15) {
      ctx.strokeStyle = akvNocniRezim ? "rgba(125, 211, 252, 0.85)" : "rgba(255, 255, 255, 0.75)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(mj.x, mj.y, mj.r, 0, Math.PI * 2);
      ctx.stroke();
      noviMjehurici.push(mj);
    }
  }
  akvMjehurici = noviMjehurici;
  if (akvMjehurici.length < 4) {
    dodajMjehurice();
  }

  // Plivanje i crtanje riba
  for (var i = 0; i < akvRibe.length; i++) {
    var r = akvRibe[i];
    if (akvVuceniObjekt !== r) {
      r.x += r.brzina * r.smjer;
      if (r.x > platno.width - 45) {
        r.x = platno.width - 45;
        r.smjer = -1;
      } else if (r.x < 45) {
        r.x = 45;
        r.smjer = 1;
      }

      // Ako ima hrane u blizini, riba blago prilagodi Y unutar svoje zone
      if (akvHrana.length > 0) {
        var cilj = akvHrana[0];
        var granice = graniceZoneY(r.zona);
        var zeljeniY = Math.max(granice.minY, Math.min(granice.maxY, cilj.y));
        r.y += (zeljeniY - r.y) * 0.03;
      }
    }

    var oznacenaRiba = akvOdabraniTip === "riba" && akvOdabraniId === r.id;
    nacrtajRibuNaPlatnu(ctx, r, oznacenaRiba);
  }
}

function nacrtajRibuNaPlatnu(ctx, r, oznacena) {
  var w = 26 * r.velicina;
  var h = 14 * r.velicina;

  ctx.save();
  ctx.translate(r.x, r.y);
  if (r.smjer < 0) {
    ctx.scale(-1, 1);
  }

  ctx.fillStyle = r.boja;
  ctx.beginPath();
  ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-w, 0);
  ctx.lineTo(-w - 13 * r.velicina, -10 * r.velicina);
  ctx.lineTo(-w - 13 * r.velicina, 10 * r.velicina);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(w * 0.5, -h * 0.2, 3.2 * r.velicina, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(w * 0.55, -h * 0.2, 1.6 * r.velicina, 0, Math.PI * 2);
  ctx.fill();

  if (oznacena) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(-w - 16 * r.velicina, -h - 6 * r.velicina, w * 2 + 20 * r.velicina, h * 2 + 12 * r.velicina);
  }

  ctx.restore();
}

function nacrtajDekoraciju(ctx, dek, oznacena) {
  ctx.save();
  ctx.translate(dek.x, dek.y);

  if (dek.tip === "trava") {
    ctx.strokeStyle = dek.boja;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (var s = -1; s <= 1; s++) {
      ctx.beginPath();
      ctx.moveTo(s * 10, 15);
      ctx.quadraticCurveTo(s * 18, -10, s * 8, -32);
      ctx.stroke();
    }
  } else if (dek.tip === "kamen") {
    ctx.fillStyle = dek.boja;
    ctx.beginPath();
    ctx.ellipse(-10, 8, 14, 9, 0, 0, Math.PI * 2);
    ctx.ellipse(11, 10, 11, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (dek.tip === "skoljka") {
    ctx.fillStyle = dek.boja;
    ctx.beginPath();
    ctx.arc(0, 8, 16, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.strokeStyle = dek.boja;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.lineTo(0, -18);
    ctx.moveTo(0, -4);
    ctx.lineTo(-12, -14);
    ctx.moveTo(0, 2);
    ctx.lineTo(12, -10);
    ctx.stroke();
  }

  if (oznacena) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(-24, -36, 48, 56);
  }

  ctx.restore();
}

function osvjeziListuZona() {
  var kontejner = document.getElementById("akvListaZona");
  if (!kontejner) return;

  var zone = [
    { kljuc: "povrsina", naziv: "Površina" },
    { kljuc: "sredina", naziv: "Sredina" },
    { kljuc: "dno", naziv: "Dno" }
  ];

  var html = "";
  for (var z = 0; z < zone.length; z++) {
    var stavke = "";
    for (var i = 0; i < akvRibe.length; i++) {
      if (akvRibe[i].zona === zone[z].kljuc) {
        stavke += "<li>" + akvRibe[i].naziv + "</li>";
      }
    }
    if (stavke === "") {
      stavke = "<li><em>Nema riba u ovoj zoni</em></li>";
    }
    html +=
      '<div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:6px; padding:10px;">' +
        '<strong style="color:#182a4a;">' + zone[z].naziv + "</strong>" +
        '<ul style="margin:6px 0 0 18px; padding:0;">' + stavke + "</ul>" +
      "</div>";
  }

  kontejner.innerHTML = html;
}

function sacuvajAkvarijum() {
  var podaci = {
    ribe: akvRibe,
    dekoracije: akvDekoracije,
    bojaVode: akvBojaVode,
    nocniRezim: akvNocniRezim,
    sljedeciId: akvSljedeciId
  };
  localStorage.setItem("ipi_funzone_akvarijum", JSON.stringify(podaci));
  postaviStatus("Akvarijum je sačuvan u localStorage.");
}

function ucitajAkvarijum(prikaziPoruku) {
  var raw = localStorage.getItem("ipi_funzone_akvarijum");
  if (!raw) {
    if (prikaziPoruku) postaviStatus("Nema sačuvanog akvarijuma u localStorage.");
    return false;
  }

  var podaci = JSON.parse(raw);
  akvRibe = podaci.ribe || [];
  akvDekoracije = podaci.dekoracije || [];
  akvBojaVode = podaci.bojaVode || "#124e78";
  akvNocniRezim = Boolean(podaci.nocniRezim);
  akvSljedeciId = podaci.sljedeciId || 100;

  var sel = document.getElementById("akvBojaVodeSelect");
  if (sel) sel.value = akvBojaVode;

  osvjeziListuZona();
  if (prikaziPoruku) postaviStatus("Akvarijum je učitan iz localStorage.");
  return true;
}

function snimiAkvarijumPng() {
  var platno = document.getElementById("akvPlatno");
  if (!platno) return;
  var link = document.createElement("a");
  link.download = "akvarijum.png";
  link.href = platno.toDataURL("image/png");
  link.click();
  postaviStatus("Snimljen PNG fajl akvarijum.png.");
}

function snimiAkvarijumPdf() {
  var platno = document.getElementById("akvPlatno");
  if (!platno) return;

  var jpegUrl = platno.toDataURL("image/jpeg", 0.92);
  var baza64 = jpegUrl.split(",")[1];
  var binarni = atob(baza64);
  var jpgBajti = new Uint8Array(binarni.length);
  for (var i = 0; i < binarni.length; i++) {
    jpgBajti[i] = binarni.charCodeAt(i);
  }

  var pdfBlob = napraviPdfSaJpegSlikom(jpgBajti, platno.width, platno.height);
  var url = URL.createObjectURL(pdfBlob);
  var link = document.createElement("a");
  link.href = url;
  link.download = "akvarijum.pdf";
  link.click();
  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 1000);
  postaviStatus("Snimljen PDF fajl akvarijum.pdf.");
}

function napraviPdfSaJpegSlikom(jpgBajti, sirina, visina) {
  var wPt = 520;
  var hPt = Math.round((visina / sirina) * wPt);
  var xPt = 46;
  var yPt = 480;

  var zaglavlje = "%PDF-1.4\n";
  var obj1 = "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n";
  var obj2 = "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n";
  var obj3 =
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] " +
    "/Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n";

  var imHeader =
    "4 0 obj\n<< /Type /XObject /Subtype /Image /Width " + sirina +
    " /Height " + visina + " /ColorSpace /DeviceRGB /BitsPerComponent 8 " +
    "/Filter /DCTDecode /Length " + jpgBajti.length + " >>\nstream\n";
  var imFooter = "\nendstream\nendobj\n";

  var sadrzajStranice = "q " + wPt + " 0 0 " + hPt + " " + xPt + " " + yPt + " cm /Im1 Do Q\n";
  var obj5 =
    "5 0 obj\n<< /Length " + sadrzajStranice.length + " >>\nstream\n" +
    sadrzajStranice + "endstream\nendobj\n";

  var enc = new TextEncoder();
  var dijelovi = [];
  var pomaci = [0];
  var poz = 0;

  function dodajTekst(str) {
    var b = enc.encode(str);
    dijelovi.push(b);
    poz += b.length;
  }

  dodajTekst(zaglavlje);
  pomaci.push(poz);
  dodajTekst(obj1);
  pomaci.push(poz);
  dodajTekst(obj2);
  pomaci.push(poz);
  dodajTekst(obj3);
  pomaci.push(poz);
  dodajTekst(imHeader);
  dijelovi.push(jpgBajti);
  poz += jpgBajti.length;
  dodajTekst(imFooter);
  pomaci.push(poz);
  dodajTekst(obj5);

  var xrefPoz = poz;
  var xref = "xref\n0 6\n0000000000 65535 f \n";
  for (var o = 1; o <= 5; o++) {
    xref += String(pomaci[o]).padStart(10, "0") + " 00000 n \n";
  }
  var trailer =
    "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xrefPoz + "\n%%EOF";

  dodajTekst(xref + trailer);
  return new Blob(dijelovi, { type: "application/pdf" });
}

function postaviStatus(tekst) {
  var el = document.getElementById("akvStatus");
  if (el) el.textContent = tekst;
}