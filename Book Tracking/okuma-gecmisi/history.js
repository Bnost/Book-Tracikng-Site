// history.html - okunan ve şu an okunan kitapları gösterir

// Kapak resmi varsa resmi, yoksa adının yazdığı kahverengi kapağı verir
function kapakHtml(k) {
  if (k.cover != "") {
    return '<img src="' + k.cover + '" alt="' + k.title + ' cover">';
  }
  return '<div class="bos-kapak">' + k.title + '</div>';
}

let kitaplar = alfabetikSirala();   // ortak.js
let okunanlar = [];
let okunuyor = [];

for (let i = 0; i < kitaplar.length; i++) {
  if (kitaplar[i].status == "Read") {
    okunanlar.push(kitaplar[i]);
  } else if (kitaplar[i].status == "Reading") {
    okunuyor.push(kitaplar[i]);
  }
}

// Okunan kitapların toplam sayfa sayısı
let toplamSayfa = 0;
for (let i = 0; i < okunanlar.length; i++) {
  toplamSayfa = toplamSayfa + Number(okunanlar[i].pages);
}

let html = '<h1>Reading History</h1>' +
  '<div class="ozet-kutular">' +
    '<div class="ozet-kutu"><b>' + okunanlar.length + '</b> books read</div>' +
    '<div class="ozet-kutu"><b>' + toplamSayfa + '</b> pages read</div>' +
    '<div class="ozet-kutu"><b>' + okunuyor.length + '</b> currently reading</div>' +
  '</div>';

// ŞU AN OKUDUKLARIM
html = html + '<h2>Currently Reading</h2>';
if (okunuyor.length == 0) {
  html = html + '<p class="bos">You are not reading any book right now. You can set a book\'s status to "Reading" from its details page.</p>';
}
for (let i = 0; i < okunuyor.length; i++) {
  let k = okunuyor[i];
  html = html +
    '<div class="gecmis-kart">' +
      '<a class="gecmis-kapak" href="' + detayAdresi(k.id) + '">' + kapakHtml(k) + '</a>' +
      '<div class="gecmis-metin">' +
        '<p class="gecmis-ad"><a href="' + detayAdresi(k.id) + '">' + k.title + '</a></p>' +
        '<p class="gecmis-yazar">' + k.author + ' · ' + k.pages + ' pages</p>' +
        '<span class="rozet-okuyorum">Reading</span>' +
        '<p class="gecmis-ozet">' + k.summary + '</p>' +
      '</div>' +
    '</div>';
}

// OKUDUKLARIM VE İNCELEMELERİM
html = html + '<h2>Books I\'ve Read</h2>';
if (okunanlar.length == 0) {
  html = html + '<p class="bos">You have not read any books yet. You can set a book\'s status to "Read" from its details page.</p>';
}
for (let i = 0; i < okunanlar.length; i++) {
  let k = okunanlar[i];
  let inceleme = incelemeOku(k.id);   // ortak.js

  let incelemeHtml;
  if (inceleme == null) {
    incelemeHtml =
      '<p class="incelemem-yok">You haven\'t written a review for this book yet.</p>' +
      '<a class="dugme" href="' + detayAdresi(k.id) + '#incelemeler">Write a review</a>';
  } else {
    // Kullanıcının yazdığı isim ve yorum temizle() ile düz yazıya çevrilir
    incelemeHtml =
      '<div class="incelemem">' +
        '<p class="incelemem-ust"><b>' + temizle(inceleme.name) + '</b> ' + yildizGoster(Number(inceleme.rating)) + '</p>' +
        '<p class="incelemem-yorum">' + temizle(inceleme.text) + '</p>' +
      '</div>' +
      '<a class="dugme" href="' + detayAdresi(k.id) + '#incelemeler">Edit review</a>';
  }

  html = html +
    '<div class="gecmis-kart">' +
      '<a class="gecmis-kapak" href="' + detayAdresi(k.id) + '">' + kapakHtml(k) + '</a>' +
      '<div class="gecmis-metin">' +
        '<p class="gecmis-ad"><a href="' + detayAdresi(k.id) + '">' + k.title + '</a></p>' +
        '<p class="gecmis-yazar">' + k.author + ' · ' + k.pages + ' pages</p>' +
        incelemeHtml +
      '</div>' +
    '</div>';
}

document.getElementById("gecmis").innerHTML = html;
