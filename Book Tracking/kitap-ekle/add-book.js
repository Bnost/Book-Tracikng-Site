// add-book.html - kullanıcıdan kitap bilgilerini alır ve kaydeder

let durumlar = ["Read", "To Read", "Reading"];
let seciliDurum = "To Read";
let kapakResmi = "";   // seçilen resim yazıya çevrilip burada tutulur

// Sağdaki sütundaki düğmeleri çizer, seçili durum renkli olur
function durumlariGoster() {
  let html = "";
  for (let i = 0; i < durumlar.length; i++) {
    let secili = durumlar[i] == seciliDurum;
    html = html + '<button type="button" class="durum' + (secili ? ' secili' : '') + '"' +
      ' aria-pressed="' + secili + '" onclick="durumSec(' + i + ')">' + durumlar[i] + '</button>';
  }
  document.querySelector("#durumlar").innerHTML = html;
}

function durumSec(sira) {
  seciliDurum = durumlar[sira];
  durumlariGoster();
}

function hataGoster(mesaj) {
  document.querySelector("#hata").textContent = mesaj;
}

// Dosyadan resim seçilince çalışır
function kapakSec() {
  let dosya = document.querySelector("#kapak-dosya").files[0];
  if (dosya == undefined) {
    return;   // dosya seçmeden kapatıldı
  }
  hataGoster("");

  let kaydet = document.querySelector("#kaydet");
  kaydet.disabled = true;   // resim hazır olana kadar kaydetme

  let resim = new Image();
  let adres = URL.createObjectURL(dosya);

  resim.onload = function () {
    // Tarayıcıda az yer kaplasın diye resmi en fazla 400px genişliğe küçült
    let oran = Math.min(1, 400 / resim.naturalWidth);
    let tuval = document.createElement("canvas");
    tuval.width = Math.max(1, Math.round(resim.naturalWidth * oran));
    tuval.height = Math.max(1, Math.round(resim.naturalHeight * oran));

    let cizim = tuval.getContext("2d");
    cizim.fillStyle = "white";   // saydam resimlerin arkası beyaz olsun
    cizim.fillRect(0, 0, tuval.width, tuval.height);
    cizim.drawImage(resim, 0, 0, tuval.width, tuval.height);

    kapakResmi = tuval.toDataURL("image/jpeg", 0.8);
    URL.revokeObjectURL(adres);

    document.querySelector("#kapak-onizleme").src = kapakResmi;
    document.querySelector("#kapak-onizleme").hidden = false;
    document.querySelector("#kapak-arti").hidden = true;
    kaydet.disabled = false;
  };

  resim.onerror = function () {
    URL.revokeObjectURL(adres);
    document.querySelector("#kapak-dosya").value = "";
    hataGoster("This file could not be opened as an image. Choose another image.");
    kaydet.disabled = false;
  };

  resim.src = adres;
}

function kitapKaydet(olay) {
  olay.preventDefault();   // form gönderilince sayfa yenilenmesin

  let ozet = document.querySelector("#ozet").value.trim();
  let yeni = {
    id: Date.now(),   // o anki zaman: her kitapta farklı bir sayı olur
    title: document.querySelector("#ad").value.trim(),
    author: document.querySelector("#yazar").value.trim(),
    pages: Number(document.querySelector("#sayfa").value),
    genre: "Other",
    status: seciliDurum,
    rating: 0,
    cover: kapakResmi,
    summary: ozet,
    description: ozet
  };

  // Kısa özet uzunsa kes, tamamı detay sayfasında görünür
  if (ozet.length > 150) {
    yeni.summary = ozet.slice(0, 150) + "...";
  }

  if (yeni.title == "" || yeni.author == "" || ozet == "") {
    hataGoster("Book title, author, and summary cannot be left empty.");
    return;
  }

  let liste = eklenenleriOku();
  liste.push(yeni);

  try {
    localStorage.setItem("eklenenKitaplar", JSON.stringify(liste));
  } catch (hata) {
    hataGoster("The book could not be saved: the browser's storage is full or disabled.");
    return;
  }

  location.href = detayAdresi(yeni.id);   // eklenen kitabın sayfasına git
}

durumlariGoster();

// Kapak resmi seçilince ve form gönderilince çalışacak fonksiyonlar
document.querySelector("#kapak-dosya").addEventListener("change", kapakSec);
document.querySelector(".kitap-form").addEventListener("submit", kitapKaydet);
