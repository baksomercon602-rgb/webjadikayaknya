document.addEventListener('click', function (e) {
  // abaikan klik pada elemen interaktif (opsional)
  const ignore = 'a, button, input, textarea, select, nav, header, .card, .icons, .show-more';
  if (e.target.closest(ignore)) return;

  const heart = document.createElement('span');
  heart.className = 'click-heart';
  heart.innerHTML = '❤';

  // posisi -> pakai concatenation supaya aman
  heart.style.left = e.clientX + 'px';
  heart.style.top  = e.clientY + 'px';

  document.body.appendChild(heart);

  setTimeout(() => {
    if (heart && heart.parentNode) heart.parentNode.removeChild(heart);
  }, 1000);
});
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");
  const photo = document.getElementById("photo-display");

 buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    // sembunyiin semua konten
    contents.forEach(c => c.classList.remove("active"));

    // ganti foto dengan transisi fade
    const newSrc = btn.dataset.img;
    if (!photo.src.includes(newSrc)) {
      photo.classList.add("fade-out");
      setTimeout(() => {
        photo.src = newSrc;
        photo.onload = () => {
          photo.classList.remove("fade-out");
        };
      }, 600); // sama dengan CSS 0.6s
    }

    // tampilkan konten sesuai tombol (delay biar bareng foto)
    const target = document.getElementById(btn.dataset.tab);
    setTimeout(() => {
      target.classList.add("active");
    }, 600); // sama dengan durasi foto
  });
});

  // tombol Hide buat nutup kotak
  document.querySelectorAll(".hide-btn").forEach(hide => {
    hide.addEventListener("click", () => {
      hide.parentElement.classList.remove("active");
    });
  });
});
// bikin bintang kecil random
function createStars(count = 100) {
  const starsContainer = document.querySelector(".stars");
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.top = Math.random() * window.innerHeight + "px";
    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.animationDuration = (Math.random() * 2 + 1) + "s";
    starsContainer.appendChild(star);
  }
}

// bikin bintang jatuh random
function createShootingStar() {
  const star = document.createElement("div");
  star.classList.add("shooting-star");

  star.style.left = Math.random() * window.innerWidth + "px";
  star.style.top = Math.random() * (window.innerHeight / 2) + "px";

  document.querySelector(".shooting-stars").appendChild(star);

  setTimeout(() => star.remove(), 2000);
}

// panggil saat load
createStars(120);

// bikin bintang jatuh tiap 1–3 detik
setInterval(createShootingStar, Math.random() * 2000 + 1000);