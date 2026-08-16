
// Mencari paragraf teks di dalam kotak About Me
const aboutText = document.querySelector('.about-box p');

// Mengambil data jam saat ini dari sistem komputer pengunjung
const jamSekarang = new Date().getHours();
let ucapan = "Halo";

// Logika penentuan waktu (Algoritma sederhana)
if (jamSekarang >= 5 && jamSekarang < 12) {
    ucapan = "Selamat Pagi";
} else if (jamSekarang >= 12 && jamSekarang < 15) {
    ucapan = "Selamat Siang";
} else if (jamSekarang >= 15 && jamSekarang < 18) {
    ucapan = "Selamat Sore";
} else {
    ucapan = "Selamat Malam"; // Aktif jika di atas jam 6 sore
}

// Mengganti kata "Halo!" di HTML dengan ucapan cerdas dari JS
aboutText.innerHTML = aboutText.innerHTML.replace("Halo!", ucapan + "!");