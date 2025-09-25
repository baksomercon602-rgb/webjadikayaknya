// contact.js (deferred) - simple client-side validation + mock submit
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  const resetBtn = document.getElementById('resetBtn');

  function showMsg(text, ok = true) {
    msg.textContent = text;
    msg.style.color = ok ? '#bfe7ff' : '#ffb3b3';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showMsg('Isi semua field dulu ya :)', false);
      return;
    }

    // very simple email check
    const emailRe = /\S+@\S+\.\S+/;
    if (!emailRe.test(email)) {
      showMsg('Format email gak valid', false);
      return;
    }

    // mock submit (replace with real AJAX/send API)
    showMsg('Mengirim pesan...', true);
    setTimeout(() => {
      showMsg('Pesan terkirim! Aku akan balas ASAP ❤');
      form.reset();
    }, 900);
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    msg.textContent = '';
  });
});