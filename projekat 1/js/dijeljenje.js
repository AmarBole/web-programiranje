var mailTrenutniModul = "";
var mailTrenutniOpis = "";
var mailZadnjiPrimaoc = "";
var mailZadnjiTekst = "";

function napraviDugmadDijeljenjaHtml(elementId, nazivFajla, nazivModula, opisTekst) {
  return (
    '<div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:12px;">' +
      '<button type="button" class="dugme" onclick="snimiKaoPdf(\'' + elementId + "', '" + nazivFajla + "')\">Snimi kao PDF</button>" +
      '<button type="button" class="dugme dugme-narandzasto" onclick="otvoriMailPopUp(\'' + nazivModula + "', '" + opisTekst + "')\">Pošalji mailom</button>" +
    "</div>" +
    '<div id="mailPotvrda_' + nazivModula + '" style="display:none; margin-top:10px; background:#f3f6fb; border:1px solid #cbd5e1; border-left:4px solid #182a4a; border-radius:8px; padding:12px;">' +
      '<div id="mailPotvrdaTekst_' + nazivModula + '" style="font-size:0.92rem; color:#182a4a; margin-bottom:8px;"></div>' +
      '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
        '<button type="button" class="dugme" onclick="kopirajPrimaoca()">Kopiraj primaoca</button>' +
        '<button type="button" class="dugme" onclick="kopirajMailTekst()">Kopiraj tekst maila</button>' +
      "</div>" +
    "</div>"
  );
}

function osigurajMailPopUpElement() {
  if (document.getElementById("mailPopUpPozadina")) return;

  var omotac = document.createElement("div");
  omotac.innerHTML =
    '<div id="mailPopUpPozadina" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(15,28,51,0.55); z-index:9999; justify-content:center; align-items:center;">' +
      '<div style="background:#ffffff; border:2px solid #182a4a; border-top:4px solid #e86a17; border-radius:8px; padding:18px; width:90%; max-width:420px; box-shadow:0 10px 25px rgba(0,0,0,0.25);">' +
        '<h3 id="mailPopUpNaslov" style="margin:0 0 8px 0; color:#182a4a;">Pošalji mailom</h3>' +
        '<p id="mailPopUpOpis" style="margin:0 0 12px 0; font-size:0.9rem; color:#475569;"></p>' +
        '<label style="display:block; font-weight:600; color:#182a4a; margin-bottom:6px;">Email adresa primaoca:</label>' +
        '<input type="email" id="mailModalAdresa" placeholder="npr. student@ipi-akademija.ba" style="width:100%; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; margin-bottom:14px; font-family:inherit; box-sizing:border-box;" />' +
        '<div style="display:flex; justify-content:flex-end; gap:8px;">' +
          '<button type="button" class="dugme" onclick="zatvoriMailPopUp()">Poništi</button>' +
          '<button type="button" class="dugme dugme-narandzasto" onclick="posaljiMailto()">Pošalji</button>' +
        "</div>" +
      "</div>" +
    "</div>";

  document.body.appendChild(omotac.firstChild);
}

function otvoriMailPopUp(nazivModula, opisSadrzaja) {
  osigurajMailPopUpElement();
  mailTrenutniModul = nazivModula;
  mailTrenutniOpis = opisSadrzaja || "";

  var pozadina = document.getElementById("mailPopUpPozadina");
  var naslov = document.getElementById("mailPopUpNaslov");
  var opis = document.getElementById("mailPopUpOpis");
  var unos = document.getElementById("mailModalAdresa");

  if (naslov) naslov.textContent = "Pošalji mailom — " + nazivModula;
  if (opis) opis.textContent = mailTrenutniOpis;
  if (unos) {
    unos.value = "";
    setTimeout(function () {
      unos.focus();
    }, 50);
  }
  if (pozadina) pozadina.style.display = "flex";
}

function zatvoriMailPopUp() {
  var pozadina = document.getElementById("mailPopUpPozadina");
  if (pozadina) {
    pozadina.style.display = "none";
  }
}

function posaljiMailto() {
  var unos = document.getElementById("mailModalAdresa");
  var adresa = unos ? unos.value.trim() : "";

  if (adresa === "") {
    alert("Unesite email adresu primaoca.");
    if (unos) unos.focus();
    return;
  }

  mailZadnjiPrimaoc = adresa;
  var predmetTekst = "Student Fun Zone — " + mailTrenutniModul;
  var tijeloTekst =
    "Za: " + adresa + "\n" +
    "Modul: " + mailTrenutniModul + "\n" +
    mailTrenutniOpis + "\n" +
    "Napomena: PNG ili PDF fajl snimite dugmetom za snimanje i priložite u mail.";

  mailZadnjiTekst = "Za: " + adresa + "\nPredmet: " + predmetTekst + "\n" + tijeloTekst;

  var mailtoLink =
    "mailto:" +
    adresa +
    "?subject=" +
    encodeURIComponent(predmetTekst) +
    "&body=" +
    encodeURIComponent(tijeloTekst);

  zatvoriMailPopUp();

  var potvrdaKutija = document.getElementById("mailPotvrda_" + mailTrenutniModul);
  var potvrdaTekst = document.getElementById("mailPotvrdaTekst_" + mailTrenutniModul);
  if (potvrdaKutija && potvrdaTekst) {
    potvrdaTekst.innerHTML =
      "<strong>Primaoc:</strong> " + adresa +
      "<br><strong>Predmet:</strong> " + predmetTekst +
      "<br><strong>Poruka:</strong> Modul: " + mailTrenutniModul + " — " + mailTrenutniOpis +
      "<br><span style='font-size:0.85rem; color:#475569;'>Ako webmail nije sam upisao primaoca, kliknite Kopiraj primaoca pa zalijepite u polje Za. Privitak (PNG/PDF) dodajete ručno nakon snimanja.</span>";
    potvrdaKutija.style.display = "block";
  }

  window.location.href = mailtoLink;
}

function kopirajPrimaoca() {
  if (!mailZadnjiPrimaoc) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(mailZadnjiPrimaoc);
  }
  alert("Email primaoca je kopiran.");
}

function kopirajMailTekst() {
  if (!mailZadnjiTekst) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(mailZadnjiTekst);
  }
  alert("Tekst maila je kopiran.");
}

function snimiKaoPdf(elementId, nazivFajla) {
  var el = document.getElementById(elementId);
  if (!el) return;

  if (el.tagName === "CANVAS") {
    var jpegUrl = el.toDataURL("image/jpeg", 0.92);
    var baza64 = jpegUrl.split(",")[1];
    var binarni = atob(baza64);
    var jpgBajti = new Uint8Array(binarni.length);
    for (var i = 0; i < binarni.length; i++) {
      jpgBajti[i] = binarni.charCodeAt(i);
    }

    var blob = napraviPdfIzJpega(jpgBajti, el.width, el.height);
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = (nazivFajla || "modul") + ".pdf";
    link.click();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    return;
  }

  var prozor = window.open("", "_blank", "width=900,height=650");
  if (!prozor) {
    alert("Dozvolite pop-up prozore u pregledaču za snimanje u PDF.");
    return;
  }

  prozor.document.write(
    "<!DOCTYPE html><html><head><title>" + (nazivFajla || "PDF") + "</title>" +
    '<style>body{font-family:"Raleway",Arial,sans-serif;padding:20px;color:#182a4a;}</style></head><body>' +
    "<h2>" + (nazivFajla || "Izvoz") + "</h2>" +
    el.outerHTML +
    "</body></html>"
  );
  prozor.document.close();
  prozor.focus();
  prozor.print();
}

function napraviPdfIzJpega(jpgBajti, sirina, visina) {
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