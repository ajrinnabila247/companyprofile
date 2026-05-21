// Mengarahkan tombol ke WhatsApp Toko Marguwrita
document.getElementById('btnOrder').addEventListener('click', function() {
    // Ganti nomor di bawah dengan nomor WhatsApp tokomu (gunakan kode negara, misal 62)
    const nomorWA = "6281234567890"; 
    const teksPesan = encodeURIComponent("Halo Kak Admin Marguwrita! ✨ Aku mau tanya-tanya / order gelang manik yang aesthetic dong.. 💖");
    
    const urlWhatsApp = `https://wa.me/${nomorWA}?text=${teksPesan}`;
    
    // Membuka tab baru ke WhatsApp
    window.open(urlWhatsApp, '_blank');
});

// Efek Interaktif Sederhana: Memunculkan alert selamat datang sekali saja saat pertama buka web
window.onload = function() {
    console.log("Welcome to Marguwrita! 🌸 Temukan gelang manik impianmu di sini.");
};