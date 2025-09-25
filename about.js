let numButtonClicks = 0;
function buttonClicked() {
    numButtonClicks = numButtonClicks + 1;
    document.getElementById("mainDiv").textContent =
        "Button Clicked times: " + numButtonClicks;
}  
document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.card'));
  const btn = document.getElementById('showAllBtn');

  // fungsi untuk tentuin berapa kartu tampil default
  function getVisibleCount() {
    const w = window.innerWidth;
    if (w >= 1200) return 8;   // layar besar
    if (w >= 768) return 5;    // layar sedang
    return 2;                  // layar kecil (HP)
  }

  let VISIBLE = getVisibleCount();

  function init() {
    VISIBLE = getVisibleCount(); // update sesuai lebar saat ini
    cards.forEach((c, i) => {
      c.classList.remove('hidden');
      if (i > VISIBLE - 1) {
        c.classList.add('hidden');
      }
    });
    if (btn) btn.textContent = 'Show All';
    if (btn) {
      if (cards.length <= VISIBLE) btn.style.display = 'none';
      else btn.style.display = '';
    }
  }

  function showAll() {
    cards.forEach(c => c.classList.remove('hidden'));
    if (btn) btn.textContent = 'Show Less';
    const grid = document.querySelector('.grid');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showLess() {
    VISIBLE = getVisibleCount(); // update lagi
    cards.forEach((c, i) => {
      if (i > VISIBLE - 1) c.classList.add('hidden');
    });
    if (btn) btn.textContent = 'Show All';
    const grid = document.querySelector('.grid');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (btn) {
    btn.addEventListener('click', () => {
      const anyHidden = cards.some((c, i) => i > VISIBLE - 1 && c.classList.contains('hidden'));
      if (anyHidden) showAll();
      else showLess();
    });
  }

  // jalankan saat pertama load
  init();

  // kalau user resize window, reset lagi
  window.addEventListener('resize', () => {
    init();
  });
});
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