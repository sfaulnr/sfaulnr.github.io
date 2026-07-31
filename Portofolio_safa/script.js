// Inisialisasi Smooth Scroll Lenis
const lenis = new Lenis();

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// --- Logika Form Contact & Modal Pop-up ---
const cForm = document.getElementById('contactForm');
const cModal = document.getElementById('contactModal');

if (cForm) {
    cForm.addEventListener('submit', function(e) {
        // 1. Mencegah form agar tidak refresh halaman
        e.preventDefault(); 
        
        console.log("Form diklik, mencoba memunculkan modal...");

        // 2. Tampilkan Modal Pop-up (Mengubah display menjadi flex)
        if (cModal) {
            cModal.style.display = 'flex';
             alert('Selamat pesan anda berhasil dikirim');
        } else {
            console.error("Maaf ada yang salah, modal tidak ditemukan");
        }

        // 3. Reset form setelah kirim
        cForm.reset();
    });
} else {
    console.error("Elemen contactForm tidak ditemukan!");
}

// Fungsi untuk menutup pop-up
function closePopup() {
    if (cModal) {
        cModal.style.display = 'none';
    }
}

// Tutup jika klik area di luar kotak putih (overlay)
window.onclick = function(event) {
    if (event.target == cModal) {
        cModal.style.display = 'none';
    }
};