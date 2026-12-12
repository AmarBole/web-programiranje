var crtanjeAktivno = false;
var trenutnaBoja = "#182a4a";
var debljinaLinije = 4;

function napraviWhiteboardHtml() {
  return (
    "<h1>Student Fun Zone — Whiteboard</h1>" +
    "<p>Kliknite i povucite mišem po tabli da biste crtali. Možete mijenjati boju, debljinu olovke ili obrisati tablu.</p>" +
    '<div class="wb-alatna-traka">' +
      '<label>Boja: <input type="color" id="wbBoja" value="#182a4a" onchange="promijeniBojuWb()" /></label>' +
      '<label>Debljina: ' +
        '<select id="wbDebljina" onchange="promijeniDebljinuWb()">' +
          '<option value="2">Tanka (2px)</option>' +
          '<option value="4" selected>Srednja (4px)</option>' +
          '<option value="8">Debela (8px)</option>' +
          '<option value="14">Marker (14px)</option>' +
        "</select>" +
      "</label>" +
      '<button type="button" class="dugme" onclick="ukljuciGumicuWb()">Gumica</button>' +
      '<button type="button" class="dugme dugme-narandzasto" onclick="ocistiTabluWb()">Očisti tablu</button>' +
      '<button type="button" class="dugme" onclick="snimiSlikuWb()">Snimi kao PNG</button>' +
    "</div>" +
    '<div class="wb-okvir">' +
      '<canvas id="wbPlatno" width="960" height="450"></canvas>' +
    "</div>"
  );
}

function pokreniWhiteboard() {
  var platno = document.getElementById("wbPlatno");
  if (!platno) return;

  var kontekst = platno.getContext("2d");
  kontekst.fillStyle = "#ffffff";
  kontekst.fillRect(0, 0, platno.width, platno.height);
  kontekst.lineCap = "round";

  platno.onmousedown = function (e) {
    crtanjeAktivno = true;
    var poz = uzmiPozicijuMisa(platno, e);
    kontekst.beginPath();
    kontekst.moveTo(poz.x, poz.y);
  };

  platno.onmousemove = function (e) {
    if (!crtanjeAktivno) return;
    var poz = uzmiPozicijuMisa(platno, e);
    kontekst.strokeStyle = trenutnaBoja;
    kontekst.lineWidth = debljinaLinije;
    kontekst.lineTo(poz.x, poz.y);
    kontekst.stroke();
  };

  platno.onmouseup = function () {
    crtanjeAktivno = false;
  };

  platno.onmouseleave = function () {
    crtanjeAktivno = false;
  };
}

function uzmiPozicijuMisa(platno, e) {
  var pravougaonik = platno.getBoundingClientRect();
  var odnosX = platno.width / pravougaonik.width;
  var odnosY = platno.height / pravougaonik.height;
  return {
    x: (e.clientX - pravougaonik.left) * odnosX,
    y: (e.clientY - pravougaonik.top) * odnosY
  };
}

function promijeniBojuWb() {
  var unos = document.getElementById("wbBoja");
  trenutnaBoja = unos.value;
}

function promijeniDebljinuWb() {
  var izbor = document.getElementById("wbDebljina");
  debljinaLinije = Number(izbor.value);
}

function ukljuciGumicuWb() {
  trenutnaBoja = "#ffffff";
  debljinaLinije = 16;
}

function ocistiTabluWb() {
  var platno = document.getElementById("wbPlatno");
  if (!platno) return;
  var kontekst = platno.getContext("2d");
  kontekst.fillStyle = "#ffffff";
  kontekst.fillRect(0, 0, platno.width, platno.height);
}

function snimiSlikuWb() {
  var platno = document.getElementById("wbPlatno");
  if (!platno) return;
  var link = document.createElement("a");
  link.download = "whiteboard-crtez.png";
  link.href = platno.toDataURL("image/png");
  link.click();
}