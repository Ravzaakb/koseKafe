// tema değiştirme butonu
document.getElementById("temaBtn").onclick = function () {
    document.body.classList.toggle("koyu");
};

// hakkımızda sayfasındaki buton
let detayBtn = document.getElementById("detayBtn");
if (detayBtn) {
    detayBtn.onclick = function () {
        document.getElementById("detay").classList.toggle("gizli");
    };
}

// iletişim formu (mesaj gerçekten gönderilmiyor)
let form = document.getElementById("iletisimForm");
if (form) {
    form.onsubmit = function (e) {
        e.preventDefault();
        let ad = document.getElementById("ad").value;
        document.getElementById("sonuc").textContent = "Teşekkürler " + ad + ", mesajınız alındı!";
        form.reset();
    };
}
