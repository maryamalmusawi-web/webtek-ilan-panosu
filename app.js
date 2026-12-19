
const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";

const liste = document.querySelector("#ilanlar");
const durumP = document.querySelector("#durum");
const alanSecim = document.querySelector("#alan");
const aramaKutusu = document.querySelector("#arama");
const sayac = document.querySelector("#liste-sayisi");

let ilanlar = [];
let basvuracaklarim = listeyiOku();

// #durum öğesinin hem yazısını hem data-durum değerini ayarlar
function durum(tur, metin) {
    durumP.dataset.durum = tur;          // yukleniyor | bos | hata | veri
    durumP.textContent = metin;
}

// ---- localStorage ----
function listeyiOku() {
    try {
        const ham = localStorage.getItem(ANAHTAR);
        const dizi = JSON.parse(ham);
        return Array.isArray(dizi) ? dizi : [];
    } catch {
        return [];
    }
}
function listeyiYaz() {
    localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
}
function sayaciGuncelle() {
    sayac.textContent = "Başvuracaklarım: " + basvuracaklarim.length;
}

// ---- Çizim ----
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

        const dugme = document.createElement("button");
        dugme.className = "basvur";
        dugme.dataset.id = ilan.id;
        dugme.textContent = basvuracaklarim.includes(ilan.id)
            ? "Listemden çıkar"
            : "Listeme ekle";

        li.append(baslik, firma, ayrinti, dugme);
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

// ---- Olay delegasyonu: tek dinleyici tüm düğmeler için ----
liste.addEventListener("click", (olay) => {
    const dugme = olay.target.closest(".basvur");
    if (!dugme) return;

    const id = Number(dugme.dataset.id);     // dataset hep metindir: "2" → 2
    if (basvuracaklarim.includes(id)) {
        basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
    } else {
        basvuracaklarim.push(id);
    }
    listeyiYaz();
    sayaciGuncelle();
    suz();                                    // düğme yazıları yenilensin
});

// ---- Açılış ----
async function baslat() {
    durum("yukleniyor", "İlanlar yükleniyor…");
    sayaciGuncelle();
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
