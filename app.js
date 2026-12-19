const ADRES = "ilanlar.json";

const liste = document.querySelector("#ilanlar");
const durumP = document.querySelector("#durum");

let ilanlar = [];

// #durum öğesinin hem yazısını hem data-durum değerini ayarlar
function durum(tur, metin) {
    durumP.dataset.durum = tur;          // yukleniyor | bos | hata | veri
    durumP.textContent = metin;
}

function ciz(dizi) {
    liste.innerHTML = "";
    if (dizi.length === 0) {
        durum("bos", "Gösterilecek ilan yok.");
        return;
    }
    durum("veri", dizi.length + " ilan gösteriliyor.");

    for (const ilan of dizi) {
        const li = document.createElement("li");

        const baslik = document.createElement("h3");
        baslik.textContent = ilan.pozisyon;

        const firma = document.createElement("p");
        firma.textContent = ilan.firma + " · " + ilan.sehir;

        const ayrinti = document.createElement("p");
        ayrinti.textContent = "Alan: " + ilan.alan + " · Tür: " + ilan.tur;

        li.append(baslik, firma, ayrinti);
        liste.append(li);
    }
}

async function baslat() {
    durum("yukleniyor", "İlanlar yükleniyor…");
    try {
        const yanit = await fetch(ADRES);
        // TAMAMLAYIN 1: yanıt başarılı değilse durum koduyla hata fırlat
        if (!yanit.ok) {
            throw new Error("Sunucu yanıtı: " + yanit.status);
        }
        // TAMAMLAYIN 2: gövdeyi JSON olarak oku
        ilanlar = await yanit.json();
        ciz(ilanlar);
    } catch (hata) {
        durum("hata", "İlanlar yüklenemedi: " + hata.message);
    }
}

baslat();
