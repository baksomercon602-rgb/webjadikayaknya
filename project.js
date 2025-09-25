// about.js — simple helpers: reveal on scroll, counters, skill fills
document.addEventListener('DOMContentLoaded', () => {
  // set year in footer
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // INTERSECTION OBSERVER FOR REVEAL
  const revealEls = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(ent => {
      if(ent.isIntersecting){
        ent.target.classList.add('visible');
        obs.unobserve(ent.target);

        // if there are number counters inside, start them
        const nums = ent.target.querySelectorAll('.stat-number');
        nums.forEach(n => animateNumber(n));
        // fill skill bars
        const fills = ent.target.querySelectorAll('.skill-fill');
        fills.forEach(f => { f.style.width = f.style.getPropertyValue('--pct')||f.style.width; });
      }
    });
  }, {threshold: 0.12});

  revealEls.forEach(el => obs.observe(el));

  // animate number from 0 -> target
  function animateNumber(el){
    if(el.dataset.animated) return;
    const target = parseInt(el.dataset.target || 0, 10);
    if(!target) return;
    el.dataset.animated = '1';
    let start = 0;
    const duration = 900 + (target*10);
    const startTime = performance.now();
    function step(t){
      const p = Math.min((t - startTime) / duration, 1);
      const eased = easeOutCubic(p);
      el.textContent = Math.floor(eased * target);
      if(p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  function easeOutCubic(t){ return (--t)*t*t + 1; }

  // Ensure any stat-number in page top can animate if visible already
  document.querySelectorAll('.stat-number').forEach(el=>{
    const r = el.getBoundingClientRect();
    if(r.top < window.innerHeight) animateNumber(el);
  });

  // small: when social icons clicked, add tiny click ripple (visual)
  document.querySelectorAll('.social').forEach(a=>{
    a.addEventListener('click', (e)=>{
      // simple pulse effect
      a.animate([{transform:'scale(1)'},{transform:'scale(0.86)'},{transform:'scale(1)'}],{duration:260,easing:'ease-out'});
    });
  });

}); // DOMContentLoaded