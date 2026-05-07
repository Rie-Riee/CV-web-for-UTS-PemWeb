/* =========================================
   1. LOGIKA MUSIK 
   ========================================= */
const music = document.getElementById("bg-music");
const statusText = document.getElementById("music-status");

window.addEventListener("load", () => {
    // Ambil catatan dari browser
    const isPlaying = localStorage.getItem("musicPlaying") === "true";
    const musicTime = localStorage.getItem("musicTime") || 0;
    
    if (music) {
        music.currentTime = musicTime; // Setel ke detik terakhir
        if (isPlaying) {
            // Coba putar otomatis
            music.play().catch(() => {
                console.log("Browser minta kamu klik dulu sekali biar lagu jalan!");
            });
            if(statusText) statusText.innerText = "ON";
        }
    }
});

if (music) {
    music.ontimeupdate = () => {
        localStorage.setItem("musicTime", music.currentTime);
    };
}

function toggleMusic() {
    if (music.paused) {
        music.play();
        statusText.innerText = "ON";
        localStorage.setItem("musicPlaying", "true");
    } else {
        music.pause();
        statusText.innerText = "OFF";
        localStorage.setItem("musicPlaying", "false");
    }
}

/* =========================================
   2. ANIMASI SCROLL (REVEAL)
   ========================================= */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
});