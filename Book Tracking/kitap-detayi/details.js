// details.html - adresteki id'ye göre kitabı bulur ve gösterir (details.html?id=3 gibi)

let id = new URLSearchParams(location.search).get("id");
let alan = document.querySelector("#detay");
let durumlar = ["Read", "To Read", "Reading"];
let kitap = null;

for (let i = 0; i < books.length; i++) {
  if (books[i].id == id) {
    kitap = books[i];
  }
}

// Sağdaki sütundaki düğmeleri çizer, seçili durum renkli olur
function durumlariGoster() {
  let html = "";
  for (let i = 0; i < durumlar.length; i++) {
    let secili = durumlar[i] == kitap.status;
    html = html + '<button type="button" class="durum' + (secili ? ' secili' : '') + '"' +
      ' aria-pressed="' + secili + '" onclick="durumSec(' + i + ')">' + durumlar[i] + '</button>';
  }
  document.querySelector("#durumlar").innerHTML = html;
}

function durumSec(sira) {
  kitap.status = durumlar[sira];
  durumKaydet(kitap.id, kitap.status);
  durumlariGoster();
}

// Bu tarayıcıda yazılan inceleme: her kitap için bir tane saklanır
let benimIncelemem = null;

// Skoru yeniden hesaplar ve başlığın altında gösterir
function skoruGuncelle() {
  kitap.rating = skorHesapla(kitap);
  document.querySelector("#kitap-skoru").innerHTML = yildizGoster(kitap.rating);
}

function incelemeleriGoster() {
  let liste = reviews[kitap.id] || [];
  let toplam = liste.length;
  if (benimIncelemem != null) {
    toplam = toplam + 1;
  }

  let html = "<h2>Reviews (" + toplam + ")</h2>" +
    '<div id="benim-alanim"></div>';

  if (liste.length > 0) {
    html = html + '<p class="not">The reviews below are sample reviews.</p>';
  }

  for (let i = 0; i < liste.length; i++) {
    html = html +
      '<div class="inceleme">' +
        '<p class="inceleme-ust"><b>' + liste[i].name + '</b><span>' + yildizGoster(liste[i].rating) + '</span></p>' +
        '<p>' + liste[i].text + '</p>' +
      '</div>';
  }
  document.querySelector("#incelemeler").innerHTML = html;

  // Daha önce inceleme yazıldıysa onu, yazılmadıysa boş formu göster
  if (benimIncelemem != null) {
    incelememiGoster();
  } else {
    formuGoster();
  }
}

// Kaydedilmiş incelemeyi düzenle düğmesiyle gösterir
function incelememiGoster() {
  document.querySelector("#benim-alanim").innerHTML =
    '<div class="inceleme benim">' +
      '<p class="inceleme-ust"><span><b id="benim-ad"></b> (your review)</span><span>' + yildizGoster(Number(benimIncelemem.rating)) + '</span></p>' +
      '<p class="benim-yorum" id="benim-yorum"></p>' +
      '<div class="form-dugmeler">' +
        '<button type="button" class="durum" onclick="formuGoster()">Edit</button>' +
        '<button type="button" class="durum sil" onclick="incelemeSil()">Delete</button>' +
      '</div>' +
    '</div>';

  // Kullanıcının yazdığı metin textContent ile konur: içinde HTML olsa bile yazı olarak görünür
  document.querySelector("#benim-ad").textContent = benimIncelemem.name;
  document.querySelector("#benim-yorum").textContent = benimIncelemem.text;
}

// İnceleme formu: yeni yazarken boş, düzenlerken dolu gelir
function formuGoster() {
  let duzenleniyor = benimIncelemem != null;

  // Yıldızların üstünde yan yana 10 görünmez alan var: her biri yarım yıldız (0.5, 1, 1.5 ... 5)
  let yarimlar = "";
  for (let puan = 0.5; puan <= 5; puan = puan + 0.5) {
    yarimlar = yarimlar +
      '<label onmouseenter="yildizDoldur(' + puan + ')">' +
        '<input type="radio" name="puan" value="' + puan + '" aria-label="' + puan + ' stars" onchange="yildizDoldur(' + puan + ')">' +
      '</label>';
  }

  document.querySelector("#benim-alanim").innerHTML =
    '<form class="inceleme inceleme-form" onsubmit="incelemeKaydet(event)">' +
      '<h3>' + (duzenleniyor ? 'Edit your review' : 'Write a review') + '</h3>' +
      '<label for="form-ad">Display name</label>' +
      '<input type="text" id="form-ad" maxlength="40" required>' +
      '<span>Rating</span>' +
      '<div class="yildiz-sec" role="radiogroup" aria-label="Rating" onmouseleave="yildizDoldur(seciliPuan())">' +
        '<span class="yildizlar">★★★★★<span class="yildiz-dolu" id="form-yildiz">★★★★★</span></span>' +
        '<div class="yarimlar">' + yarimlar + '</div>' +
      '</div>' +
      '<label for="form-yorum">Comment</label>' +
      '<textarea id="form-yorum" rows="4" maxlength="1000" required></textarea>' +
      '<p class="form-hata" id="form-hata" role="alert"></p>' +
      '<div class="form-dugmeler">' +
        '<button type="submit" class="durum secili">Save</button>' +
        (duzenleniyor ? '<button type="button" class="durum" onclick="incelememiGoster()">Cancel</button>' : '') +
      '</div>' +
    '</form>';

  if (duzenleniyor) {
    document.querySelector("#form-ad").value = benimIncelemem.name;
    document.querySelector('input[name="puan"][value="' + benimIncelemem.rating + '"]').checked = true;
    document.querySelector("#form-yorum").value = benimIncelemem.text;
  }
  yildizDoldur(seciliPuan());
}

// Formda işaretli puanı verir, hiçbiri işaretli değilse 0
function seciliPuan() {
  let secili = document.querySelector('input[name="puan"]:checked');
  if (secili == null) {
    return 0;
  }
  return Number(secili.value);
}

// Formdaki yıldızları verilen puana kadar doldurur
function yildizDoldur(puan) {
  document.querySelector("#form-yildiz").style.width = (puan / 5 * 100) + "%";
}

function incelemeKaydet(olay) {
  olay.preventDefault();   // form gönderilince sayfa yenilenmesin

  let yeni = {
    name: document.querySelector("#form-ad").value.trim(),
    rating: seciliPuan(),
    text: document.querySelector("#form-yorum").value.trim()
  };

  // Sadece boşluk yazıldıysa kaydetme
  if (yeni.name == "" || yeni.text == "" || yeni.rating == 0) {
    document.querySelector("#form-hata").textContent = "Name, rating, and comment cannot be left empty.";
    return;
  }

  try {
    localStorage.setItem("inceleme-" + kitap.id, JSON.stringify(yeni));
  } catch (hata) {
    document.querySelector("#form-hata").textContent = "The review could not be saved: the browser does not allow storage.";
    return;
  }

  benimIncelemem = yeni;
  skoruGuncelle();
  incelemeleriGoster();
}

// Sadece Kitap Ekle sayfasından eklenen kitaplar silinebilir
function kitapSil() {
  if (!confirm("Delete this book and the review you wrote for it? This cannot be undone.")) {
    return;
  }

  // Silinecek kitap dışındakileri yeni listeye al
  let liste = eklenenleriOku();
  let kalanlar = [];
  for (let i = 0; i < liste.length; i++) {
    if (liste[i].id != kitap.id) {
      kalanlar.push(liste[i]);
    }
  }

  try {
    localStorage.setItem("eklenenKitaplar", JSON.stringify(kalanlar));
    localStorage.removeItem("durum-" + kitap.id);
    localStorage.removeItem("inceleme-" + kitap.id);
  } catch (hata) {
    alert("The book could not be deleted.");
    return;
  }

  location.replace("../kitapligim/library.html");   // silinen kitabın sayfasına geri dönülmesin
}

function incelemeSil() {
  // confirm: Tamam'a basılırsa true, İptal'e basılırsa false döner
  if (!confirm("Delete your review? This cannot be undone.")) {
    return;
  }

  try {
    // "null" kaydedilir: reviews.js'te hazır inceleme olsa bile silinmiş sayılır
    localStorage.setItem("inceleme-" + kitap.id, "null");
  } catch (hata) {
    alert("The review could not be deleted.");
    return;
  }

  benimIncelemem = null;
  skoruGuncelle();
  incelemeleriGoster();
}

// Kapak resmi varsa resmi, yoksa adının yazdığı kahverengi kapağı verir
function kapakHtml(k) {
  if (k.cover != "") {
    return '<img src="' + k.cover + '" alt="' + k.title + ' cover">';
  }
  return '<div class="bos-kapak">' + k.title + '</div>';
}

if (kitap == null) {
  // Menüden gelindiyse id yoktur: bütün kitapları seçenek olarak göster
  let html = '<h1>Book Details</h1><p>Select the book you want to see the details of:</p><div class="secim">';
  let sirali = alfabetikSirala();
  for (let i = 0; i < sirali.length; i++) {
    html = html +
      '<a href="' + detayAdresi(sirali[i].id) + '">' +
        '<div class="secim-kapak">' + kapakHtml(sirali[i]) + '</div>' +
        '<p class="secim-ad">' + sirali[i].title + '</p>' +
        '<p class="secim-yazar">' + sirali[i].author + '</p>' +
      '</a>';
  }
  alan.innerHTML = html + '</div>';
} else {
  alan.innerHTML =
    '<div class="detay-kapsayici">' +
      '<div class="buyuk-kapak">' + kapakHtml(kitap) + '</div>' +
      '<div class="bilgiler">' +
        '<h1>' + kitap.title + '</h1>' +
        '<p class="detay-puan" id="kitap-skoru">' + yildizGoster(kitap.rating) + '</p>' +
        '<p><b>Author:</b> ' + kitap.author + '</p>' +
        '<p><b>Genre:</b> ' + kitap.genre + '</p>' +
        '<p><b>Pages:</b> ' + kitap.pages + '</p>' +
        '<h2>Summary</h2>' +
        '<p class="uzun-ozet">' + (kitap.description || kitap.summary) + '</p>' +
      '</div>' +
      '<div class="durum-sutunu">' +
        '<h2>Status</h2>' +
        '<div class="durumlar" id="durumlar"></div>' +
        (kitap.eklendi ? '<button type="button" class="durum sil kitap-sil" onclick="kitapSil()">Delete Book</button>' : '') +
      '</div>' +
    '</div>' +
    '<div class="incelemeler" id="incelemeler"></div>';

  document.title = "Book Tracking | " + document.querySelector("#detay h1").textContent;
  durumlariGoster();
  benimIncelemem = incelemeOku(kitap.id);
  incelemeleriGoster();

  // Okuma Geçmişi'nden "details.html?id=3#incelemeler" ile gelindiyse incelemelere in
  if (location.hash == "#incelemeler") {
    document.querySelector("#incelemeler").scrollIntoView();
  }
}
