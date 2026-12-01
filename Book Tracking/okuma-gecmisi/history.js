// history.html - okunan ve şu an okunan kitapları gösterir

// Kapak resmi varsa resmi, yoksa adının yazdığı kahverengi kapağı verir
function kapakHtml(k) {
  if (k.cover != "") {
    return '<img src="' + k.cover + '" alt="' + k.title + ' kapağı">';
  }
  return '<div class="bos-kapak">' + k.title + '</div>';
}

let kitaplar = alfabetikSirala();   // ortak.js
let okunanlar = [];
let okunuyor = [];

for (let i = 0; i < kitaplar.length; i++) {
  if (kitaplar[i].status == "Okundu") {
    okunanlar.push(kitaplar[i]);
  } else if (kitaplar[i].status == "Okuyorum") {
    okunuyor.push(kitaplar[i]);
  }
}

// Okunan kitapların toplam sayfa sayısı
let toplamSayfa = 0;
for (let i = 0; i < okunanlar.length; i++) {
  toplamSayfa = toplamSayfa + Number(okunanlar[i].pages);
}

let html = '<h1>Okuma Geçmişi</h1>' +
  '<div class="ozet-kutular">' +
    '<div class="ozet-kutu"><b>' + okunanlar.length + '</b> kitap okundu</div>' +
    '<div class="ozet-kutu"><b>' + toplamSayfa + '</b> sayfa okundu</div>' +
    '<div class="ozet-kutu"><b>' + okunuyor.length + '</b> kitap okunuyor</div>' +
  '</div>';

// ŞU AN OKUDUKLARIM
html = html + '<h2>Şu An Okuduklarım</h2>';
if (okunuyor.length == 0) {
  html = html + '<p class="bos">Şu an okuduğun bir kitap yok. Kitabın detay sayfasından durumunu "Okuyorum" yapabilirsin.</p>';
}
for (let i = 0; i < okunuyor.length; i++) {
  let k = okunuyor[i];
  html = html +
    '<div class="gecmis-kart">' +
      '<a class="gecmis-kapak" href="' + detayAdresi(k.id) + '">' + kapakHtml(k) + '</a>' +
      '<div class="gecmis-metin">' +
        '<p class="gecmis-ad"><a href="' + detayAdresi(k.id) + '">' + k.title + '</a></p>' +
        '<p class="gecmis-yazar">' + k.author + ' · ' + k.pages + ' sayfa</p>' +
        '<span class="rozet-okuyorum">Okuyorum</span>' +
        '<p class="gecmis-ozet">' + k.summary + '</p>' +
      '</div>' +
    '</div>';
}

// OKUDUKLARIM VE İNCELEMELERİM
html = html + '<h2>Okuduklarım</h2>';
if (okunanlar.length == 0) {
  html = html + '<p class="bos">Henüz okuduğun bir kitap yok. Kitabın detay sayfasından durumunu "Okundu" yapabilirsin.</p>';
}
for (let i = 0; i < okunanlar.length; i++) {
  let k = okunanlar[i];
  let inceleme = incelemeOku(k.id);   // ortak.js

  let incelemeHtml;
  if (inceleme == null) {
    incelemeHtml =
      '<p class="incelemem-yok">Bu kitap için henüz inceleme yazmadın.</p>' +
      '<a class="dugme" href="' + detayAdresi(k.id) + '#incelemeler">İnceleme yaz</a>';
  } else {
    // Kullanıcının yazdığı isim ve yorum temizle() ile düz yazıya çevrilir
    incelemeHtml =
      '<div class="incelemem">' +
        '<p class="incelemem-ust"><b>' + temizle(inceleme.name) + '</b> ' + yildizGoster(Number(inceleme.rating)) + '</p>' +
        '<p class="incelemem-yorum">' + temizle(inceleme.text) + '</p>' +
      '</div>' +
      '<a class="dugme" href="' + detayAdresi(k.id) + '#incelemeler">İncelemeyi düzenle</a>';
  }

  html = html +
    '<div class="gecmis-kart">' +
      '<a class="gecmis-kapak" href="' + detayAdresi(k.id) + '">' + kapakHtml(k) + '</a>' +
      '<div class="gecmis-metin">' +
        '<p class="gecmis-ad"><a href="' + detayAdresi(k.id) + '">' + k.title + '</a></p>' +
        '<p class="gecmis-yazar">' + k.author + ' · ' + k.pages + ' sayfa</p>' +
        incelemeHtml +
      '</div>' +
    '</div>';
}

document.getElementById("gecmis").innerHTML = html;
