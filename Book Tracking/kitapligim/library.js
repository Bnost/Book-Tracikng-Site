// library.html - kitapları kart veya liste olarak gösterir.
// books.js içindeki "books" dizisini kullanır (cover, summary dahil).
const allBooks = alfabetikSirala(); // ortak.js: ada göre A'dan Z'ye

const container = document.getElementById("book-container");
const searchInput = document.getElementById("search");
const statusButtons = document.querySelectorAll("[data-durum]");
const countLabel = document.getElementById("count");
const viewButtons = document.querySelectorAll("[data-view]");

let view = "cards";
let status = "all"; // Tümü / Okundu / Okuyorum / Okunacak düğmelerinden biri

function statusClass(status) {
  return "durum-" + status.toLowerCase().replace(/\s+/g, "-").replace(/ı/g, "i");
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const st = status;

  const shown = allBooks.filter(b =>
    (st === "all" || b.status === st) &&
    (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
  );

  countLabel.textContent = "Gösterilen: " + shown.length + " / " + allBooks.length + " kitap";
  container.className = view === "cards" ? "kart-izgara" : "liste";
  container.innerHTML = "";

  if (shown.length === 0) {
    container.innerHTML = '<p class="bos">Burada gösterilecek kitap yok. Aramayı temizle veya başka bir durum seç.</p>';
    return;
  }

  shown.forEach(b => {
    const a = document.createElement("a");
    a.className = "kitap-link";
    a.href = detayAdresi(b.id); // detay sayfasına id ile gider

    // Kapak resmi varsa resmi, yoksa adının yazdığı kahverengi kapağı göster
    const kapak = b.cover
      ? '<img src="' + b.cover + '" alt="' + b.title + '">'
      : '<div class="bos-kapak">' + b.title + '</div>';

    a.innerHTML =
      '<div class="kapak">' + kapak + '</div>' +
      '<div class="metin">' +
        '<p class="ad">' + b.title + '</p>' +
        '<p class="yazar">' + b.author + '</p>' +
        '<p class="bilgi">' + b.genre + ', ' + b.pages + ' sayfa</p>' +
        '<p class="puan">' + yildizGoster(b.rating) + '</p>' +
        '<span class="rozet ' + statusClass(b.status) + '">' + b.status + '</span>' +
        '<p class="ozet">' + b.summary + '</p>' +
      '</div>';
    container.appendChild(a);
  });
}

viewButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    view = btn.dataset.view;
    viewButtons.forEach(b => b.setAttribute("aria-pressed", b === btn));
    render();
  });
});
searchInput.addEventListener("input", render);
statusButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    status = btn.dataset.durum;
    statusButtons.forEach(b => b.setAttribute("aria-pressed", b === btn));
    render();
  });
});

render();
