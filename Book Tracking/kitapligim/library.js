// library.html - kitapları kart veya liste olarak gösterir.
// books.js içindeki "books" dizisini kullanır (cover, summary dahil).
const allBooks = alfabetikSirala(); // ortak.js: ada göre A'dan Z'ye

const container = document.querySelector("#book-container");
const searchInput = document.querySelector("#search");
const statusButtons = document.querySelectorAll("[data-durum]");
const countLabel = document.querySelector("#count");
const viewButtons = document.querySelectorAll("[data-view]");

let view = "cards";
let status = "all"; // Tümü / Okundu / Okuyorum / Okunacak düğmelerinden biri

// Okuma durumuna göre rozetin CSS sınıfı (renkleri library.css'te)
function statusClass(status) {
  if (status == "Read") {
    return "durum-read";
  } else if (status == "Reading") {
    return "durum-reading";
  } else {
    return "durum-to-read";
  }
}

// Kitap aramaya ve seçili duruma uyuyor mu?
function kitapUyuyor(b, arama) {
  if (status != "all" && b.status != status) {
    return false;
  }
  let ad = b.title.toLowerCase();
  let yazar = b.author.toLowerCase();
  return ad.includes(arama) || yazar.includes(arama);
}

function render() {
  const arama = searchInput.value.trim().toLowerCase();

  // Uyan kitapları yeni bir listeye topla
  const shown = [];
  for (const b of allBooks) {
    if (kitapUyuyor(b, arama)) {
      shown.push(b);
    }
  }

  countLabel.textContent = "Showing: " + shown.length + " / " + allBooks.length + " books";
  if (view == "cards") {
    container.className = "kart-izgara";
  } else {
    container.className = "liste";
  }
  container.innerHTML = "";

  if (shown.length == 0) {
    container.innerHTML = '<p class="bos">There are no books to show here. Clear the search or pick another status.</p>';
    return;
  }

  for (const b of shown) {
    const a = document.createElement("a");
    a.className = "kitap-link";
    a.href = detayAdresi(b.id); // detay sayfasına id ile gider

    // Kapak resmi varsa resmi, yoksa adının yazdığı kahverengi kapağı göster
    let kapak;
    if (b.cover) {
      kapak = '<img src="' + b.cover + '" alt="' + b.title + '">';
    } else {
      kapak = '<div class="bos-kapak">' + b.title + '</div>';
    }

    a.innerHTML =
      '<div class="kapak">' + kapak + '</div>' +
      '<div class="metin">' +
        '<p class="ad">' + b.title + '</p>' +
        '<p class="yazar">' + b.author + '</p>' +
        '<p class="bilgi">' + b.genre + ', ' + b.pages + ' pages</p>' +
        '<p class="puan">' + yildizGoster(b.rating) + '</p>' +
        '<span class="rozet ' + statusClass(b.status) + '">' + b.status + '</span>' +
        '<p class="ozet">' + b.summary + '</p>' +
      '</div>';
    container.appendChild(a);
  }
}

// Bir grup düğmeden tıklananı seçili yapar, diğerlerini seçili olmaktan çıkarır
function secileniIsaretle(dugmeler, secilen) {
  for (const d of dugmeler) {
    if (d == secilen) {
      d.setAttribute("aria-pressed", "true");
    } else {
      d.setAttribute("aria-pressed", "false");
    }
  }
}

function gorunumTiklandi(event) {
  const btn = event.currentTarget;
  view = btn.dataset.view;
  secileniIsaretle(viewButtons, btn);
  render();
}

function durumTiklandi(event) {
  const btn = event.currentTarget;
  status = btn.dataset.durum;
  secileniIsaretle(statusButtons, btn);
  render();
}

for (const btn of viewButtons) {
  btn.addEventListener("click", gorunumTiklandi);
}
for (const btn of statusButtons) {
  btn.addEventListener("click", durumTiklandi);
}
searchInput.addEventListener("input", render);

render();
