var wbPlatno = null;
var wbCtx = null;
var wbCrtam = false;
var wbZadnjiX = 0;
var wbZadnjiY = 0;
var wbGumica = false;
var wbBoja = "#182a4a";
var wbDebljina = 4;

function napraviWhiteboardHtml() {
  return (
    "<h1>Student Fun Zone — Whiteboard</h1>" +
    "<p>Crtajte slobodno po ploči, mijenjajte boju i debljinu linije, koristite gumicu ili snimite crtež.</p>" +
    '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; background:#f3f6fb; border:1px solid #d5dde9; border-left:4px solid #e86a17; border-radius:8px; padding:12px 16px; margin-bottom:14px;">' +
      '<label style="font-weight:600; color:#182a4a;">Boja: ' +
        '<input type="color" id="wbBojaInput" value="#182a4a" onchange="promijeniWbBoju()" style="margin-left:4px; cursor:pointer;" />' +
      "</label>" +
      '<label style="font-weight:600; color:#182a4a;">Debljina: ' +
        '<input type="range" id="wbDebljinaInput" min="1" max="24" value="4" onchange="promijeniWbDebljinu()" style="margin-left:4px; vertical-align:middle;" />' +
      "</label>" +
      '<button type="button" class="dugme" id="wbGumicaDugme" onclick="prebaciWbGumicu()">Gumica: ISKLJ.</button>' +
      '<button type="button" class="dugme dugme-narandzasto" onclick="ocistiWbPlatno()">Obriši sve</button>' +
      '<button type="button" class="dugme" onclick="snimiWbPng()">Snimi kao PNG</button>' +
    "</div>" +
    '<div style="border:2px solid #182a4a; border-radius:8px; overflow:hidden; background:#ffffff;">' +
      '<canvas id="wbPlatno" width="960" height="450" style="display:block; width:100%; height:auto; cursor:crosshair;"></canvas>' +
    "</div>" +
    napraviDugmadDijeljenjaHtml("wbPlatno", "whiteboard", "Whiteboard", "Crtez sa Whiteboard modula.")
  );
}

function pokreniWhiteboard() {
  wbPlatno = document.getElementById("wbPlatno");
  if (!wbPlatno) return;

  wbCtx = wbPlatno.getContext("2d");
  wbGumica = false;
  wbBoja = "#182a4a";
  wbDebljina = 4;

  // Bijela pozadina da i PNG i PDF imaju čistu podlogu
  wbCtx.fillStyle = "#ffffff";
  wbCtx.fillRect(0, 0, wbPlatno.width, wbPlatno.height);

  wbPlatno.onmousedown = function (e) {
    var pos = wbKoordinate(e);
    wbCrtam = true;
    wbZadnjiX = pos.x;
    wbZadnjiY = pos.y;
  };

  wbPlatno.onmousemove = function (e) {
    if (!wbCrtam || !wbCtx) return;
    var pos = wbKoordinate(e);

    wbCtx.strokeStyle = wbGumica ? "#ffffff" : wbBoja;
    wbCtx.lineWidth = wbGumica ? wbDebljina * 2.5 : wbDebljina;
    wbCtx.lineCap = "round";
    wbCtx.lineJoin = "round";

    wbCtx.beginPath();
    wbCtx.moveTo(wbZadnjiX, wbZadnjiY);
    wbCtx.lineTo(pos.x, pos.y);
    wbCtx.stroke();

    wbZadnjiX = pos.x;
    wbZadnjiY = pos.y;
  };

  wbPlatno.onmouseup = function () {
    wbCrtam = false;
  };

  wbPlatno.onmouseleave = function () {
    wbCrtam = false;
  };
}

function wbKoordinate(e) {
  var rect = wbPlatno.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (wbPlatno.width / rect.width),
    y: (e.clientY - rect.top) * (wbPlatno.height / rect.height)
  };
}

function promijeniWbBoju() {
  var inp = document.getElementById("wbBojaInput");
  if (inp) {
    wbBoja = inp.value;
    wbGumica = false;
    osvjeziWbGumicaDugme();
  }
}

function promijeniWbDebljinu() {
  var inp = document.getElementById("wbDebljinaInput");
  if (inp) {
    wbDebljina = Number(inp.value) || 4;
  }
}

function prebaciWbGumicu() {
  wbGumica = !wbGumica;
  osvjeziWbGumicaDugme();
}

function osvjeziWbGumicaDugme() {
  var dugme = document.getElementById("wbGumicaDugme");
  if (dugme) {
    dugme.textContent = wbGumica ? "Gumica: UKLJUČ." : "Gumica: ISKLJ.";
  }
}

function ocistiWbPlatno() {
  if (!wbPlatno || !wbCtx) return;
  wbCtx.fillStyle = "#ffffff";
  wbCtx.fillRect(0, 0, wbPlatno.width, wbPlatno.height);
}

function snimiWbPng() {
  if (!wbPlatno) return;
  var link = document.createElement("a");
  link.download = "whiteboard.png";
  link.href = wbPlatno.toDataURL("image/png");
  link.click();
}