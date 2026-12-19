const ADRES = "ilanlar.json";

const liste = document.querySelector("#ilanlar");
const durumP = document.querySelector("#durum");
const alanSecim = document.querySelector("#alan");
const aramaKutusu = document.querySelector("#arama");

let ilanlar = [];

// #durum öğesinin hem yazısını hem data-durum değerini ayarlar
function durum(tur, metin) {
    durumP.dataset.durum = tur;          // yukleniyor | bos | hata | veri
    durumP.textContent = metin;
}

function ciz(dizi) {
    liste.innerHTML = "";
    if (dizi.length === 0) {
        durum("bos", "Aramanıza uyan ilan yok.");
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

// ---- Süzgeç + arama (filter → map zinciri) ----
function suz() {
    const secilenAlan = alanSecim.value;
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

    const sonuc = ilanlar.filter((ilan) => {
        const alanUyar = secilenAlan === "" || ilan.alan === secilenAlan;
        const metin = (ilan.pozisyon + " " + ilan.firma).toLocaleLowerCase("tr");
        const aramaUyar = metin.includes(aranan);
        return alanUyar && aramaUyar;
    });
    ciz(sonuc);
}

alanSecim.addEventListener("change", suz);
aramaKutusu.addEventListener("input", suz);

async function baslat() {
    durum("yukleniyor", "İlanlar yükleniyor…");
    try {
        const yanit = await fetch(ADRES);
        if (!yanit.ok) {
            throw new Error("Sunucu yanıtı: " + yanit.status);
        }
        ilanlar = await yanit.json();
        suz();
    } catch (hata) {
        durum("hata", "İlanlar yüklenemedi: " + hata.message);
    }
}

baslat();
