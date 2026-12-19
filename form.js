// form.js: başvuru formunun gönderilmesini yönetir.
const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
    olay.preventDefault();          // sayfa yenilenmesin
    ileti.textContent = "Başvurunuz alındı.";
    form.reset();                   // form temizlensin
});
