
"use strict";

// LOADING 6 DETIK
let progress = 0;

const loadingInterval = setInterval(() => {
  progress++;

  document.getElementById("progress").style.width =
    progress + "%";

  document.getElementById("loadingText").textContent =
    progress + "%";

  if (progress >= 100) {
    clearInterval(loadingInterval);

    setTimeout(() => {
      document.getElementById("loading").classList.add("done");
    }, 200);
  }
}, 60);


// NAVIGASI HALAMAN
let currentPage = 0;

function changePage(pageNumber) {
  const oldPage = document.getElementById("page" + currentPage);
  const newPage = document.getElementById("page" + pageNumber);

  if (!oldPage || !newPage || currentPage === pageNumber) return;

  oldPage.classList.remove("active");
  currentPage = pageNumber;
  newPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (pageNumber === 5) {
    startLetter();
  }
}


// MULAI KEJUTAN
function startExperience() {
  changePage(1);

  const music = document.getElementById("music");

  music.play().catch(() => {
    console.log("Tekan tombol musik untuk memulai lagu.");
  });
}


// MUSIK
function toggleMusic() {
  const music = document.getElementById("music");

  if (music.paused) {
    music.play().catch(() => {
      alert("Musik belum bisa diputar. Coba lagi.");
    });
  } else {
    music.pause();
  }
}


// COUNTDOWN 17 NOVEMBER 2026
function updateCountdown() {
  const now = new Date();

  let year = now.getFullYear();

  let birthday = new Date(
    year, 10, 17, 0, 0, 0
  );

  if (now >= birthday) {
    birthday = new Date(
      year + 1, 10, 17, 0, 0, 0
    );
  }

  const distance = birthday - now;

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (distance / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (distance / 1000) % 60
  );

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// SURAT ULANG TAHUN
const letterContent =
`Happy Sweet Seventeen, Sayang! 🎀

Selamat ulang tahun yang ke-17 untuk seseorang yang istimewa.

Tidak terasa sekarang kamu sudah memasuki usia yang baru. Semoga di usia 17 tahun ini, kamu semakin kuat, semakin bahagia, dan semakin dekat dengan semua impianmu.

Terima kasih sudah menjadi bagian dari cerita yang indah. Semoga setiap langkahmu selalu dipenuhi hal-hal baik.

Maaf kalau selama ini masih ada perkataan atau sikapku yang kurang baik. Aku juga masih belajar untuk menjadi lebih baik.

Jangan pernah merasa bahwa kamu harus menjadi sempurna. Tetaplah menjadi dirimu sendiri, karena kamu punya keistimewaan dengan caramu sendiri.

Satu hal lagi...

Kalau bunga punya keindahan,
bintang punya cahaya,
dan pelangi punya warna,
maka senyummu punya cara sendiri
untuk membuat hari terasa lebih indah. 🤍

Selamat menikmati usia 17 tahunmu!

With love,
Someone who wishes you happiness. 💗`;

let letterStarted = false;
let typingTimer = null;

function startLetter() {
  if (letterStarted) return;

  letterStarted = true;

  const target = document.getElementById("letterText");
  let index = 0;

  target.textContent = "";

  typingTimer = setInterval(() => {
    target.textContent += letterContent.charAt(index);
    index++;

    if (index >= letterContent.length) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 35);
}


// TIUP LILIN
function blowCandle() {
  const button = document.getElementById("candleButton");
  const result = document.getElementById("wishResult");
  const finalButton = document.getElementById("finalButton");

  button.disabled = true;
  button.textContent = "Wish Granted! ✨";

  result.textContent =
    "Semoga semua doa baikmu menjadi kenyataan. 🤍";

  finalButton.classList.remove("hidden");

  createHearts(25);
}


// BINTANG BERKILAU
function createSparkles() {
  const container = document.getElementById("sparkles");

  for (let i = 0; i < 35; i++) {
    const star = document.createElement("span");

    star.className = "sparkle";
    star.textContent = "✦";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (8 + Math.random() * 13) + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    container.appendChild(star);
  }
}

createSparkles();


// LOVE PUTIH DAN PINK MELAYANG
function createHearts(amount) {
  const container = document.getElementById("floatingHearts");

  const symbols = [
    "🤍", "♡", "💗", "💕", "🎀", "🦋", "✨"
  ];

  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");

    heart.className = "heart";

    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize =
      (14 + Math.random() * 20) + "px";

    heart.style.animationDuration =
      (4 + Math.random() * 3) + "s";

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7500);
  }
}

setInterval(() => {
  createHearts(4);
}, 2200);


// ULANGI WEBSITE
function restartWebsite() {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }

  letterStarted = false;

  document.getElementById("letterText").textContent = "";
  document.getElementById("wishResult").textContent = "";

  const candleButton = document.getElementById("candleButton");

  candleButton.disabled = false;
  candleButton.textContent = "Tiup Lilinnya 🕯️";

  document.getElementById("finalButton").classList.add("hidden");

  changePage(0);
}
