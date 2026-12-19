# Staj ve İş İlanı Panosu

**Ad soyad:** Maryam Almusawi
**Site:** https://maryamalmusawi-web.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** GitHub'da `webtek-ilan-panosu` deposunu açtım, bilgisayarıma klonladım ve GitHub Pages'i `main` dalı ve kök dizinle yayına aldım.
- **Adım 1:** Sayfanın iskeletini `header`, `nav`, `main`, iki `section` ve `footer` ile kurdum. Bağlantılar `#` ile ilgili bölümlere gidiyor.
- **Adım 2:** Başvuru formunu yazdım. `required`, `type="email"`, `type="url"` ve `pattern="05[0-9]{9}"` ile doğrulamayı tarayıcıya bıraktım. `form.js` içinde `preventDefault()` ile sayfanın yenilenmesini engelleyip formu temizledim.
- **Adım 3:** Renkleri `stil.css` dosyasında CSS değişkenleriyle tanımladım. Ana rengim öğrenci numaramdan gelen `--ton` değerinden üretiliyor.
- **Adım 4:** İlan listesini `repeat(auto-fit, minmax(280px, 1fr))` ile Grid ızgarası yaptım; dar ekranda tek, geniş ekranda birden çok sütun oluyor.
- **Adım 5:** `fetch` ile `ilanlar.json` dosyasını okuyup kartları JavaScript ile ürettim. Yanıt başarısızsa durum koduyla hata fırlatılıyor. JSON'a 9 ve 10 numaralı iki ilan ekledim.
- **Adım 6:** Alan süzgeci ve arama kutusunu ekledim. İkisi `filter` içinde birlikte çalışıyor; sonuç yoksa durum `bos` oluyor.
- **Adım 7:** Her karta "Listeme ekle / Listemden çıkar" düğmesi koydum. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor. Tek dinleyiciyle olay delegasyonu kullandım.
- **Adım 8:** Veri getiren kodu `veri.js` modülüne taşıdım, `app.js` içinde `import` ile kullandım ve betiği `type="module"` yaptım.

## Yapay zekâ kullanımı

Claude'u (Anthropic) kodun ilk taslağını hazırlamak ve her satırın ne yaptığını açıklatmak için kullandım. Kodu satır satır okuyup anladıktan sonra depoya koydum; Deneyin kutularını kendim yaptım.
