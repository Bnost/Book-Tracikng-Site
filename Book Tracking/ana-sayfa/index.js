// index.html - ana sayfadaki raflara puanı en yüksek 10 kitabı yerleştirir

// Kitapları puana göre büyükten küçüğe sırala.
// slice() kopya alır, böylece books dizisinin kendi sırası bozulmaz.
// Puanı eşit olan kitaplar books.js'teki sırayla kalır.
let sirali = books.slice().sort(function (a, b) {
    return b.rating - a.rating;
});

let raf1 = "", raf2 = "";
let etiket1 = "", etiket2 = "";

// Rafta 10 yer var: ilk 5'i üst rafa, sonraki 5'i alt rafa
for (let i = 0; i < 10; i++) {
    let kitapHtml;
    let etiketHtml;

    if (i < sirali.length) {
        let kitap = sirali[i];

        // Kapak resmi varsa resmi, yoksa adının yazdığı kahverengi kapağı göster
        let kapak;
        if (kitap.cover != "") {
            kapak = '<img class="kitap-kapak" src="' + kitap.cover + '" alt="' + kitap.title + '">';
        } else {
            kapak = '<div class="bos-kapak">' + kitap.title + '</div>';
        }

        kitapHtml =
            '<a class="kitap" href="' + detayAdresi(kitap.id) + '">' +
                kapak +
                '<div class="kitap-ozet">' + kitap.summary + '</div>' +
            '</a>';

        etiketHtml =
            '<div class="etiket">' +
                '<p class="kitap-ad">' + kitap.title + '</p>' +
                '<p class="kitap-yazar">' + kitap.author + '</p>' +
            '</div>';
    } else {
        // bu sırada kitap yoksa boş yer göster
        kitapHtml = '<div class="bos-yer">Empty shelf spot</div>';
        etiketHtml = '<div class="etiket"></div>';
    }

    if (i < 5) {
        raf1 = raf1 + kitapHtml;
        etiket1 = etiket1 + etiketHtml;
    } else {
        raf2 = raf2 + kitapHtml;
        etiket2 = etiket2 + etiketHtml;
    }
}

document.querySelector("#raf1").innerHTML = raf1;
document.querySelector("#etiket1").innerHTML = etiket1;
document.querySelector("#raf2").innerHTML = raf2;
document.querySelector("#etiket2").innerHTML = etiket2;
