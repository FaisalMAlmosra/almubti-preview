// Navbar sticky on scroll
const navbar = document.getElementById('navbar');
const onScroll = () => {
  if (window.scrollY > 10) navbar.classList.add('is-scrolled');
  else navbar.classList.remove('is-scrolled');
};
document.addEventListener('scroll', onScroll, {passive:true});

// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', ()=> mobileMenu.classList.toggle('show'));
mobileMenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mobileMenu.classList.remove('show')));

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, {threshold:.15});
revealEls.forEach(el => io.observe(el));

// Counters
const counterEls = document.querySelectorAll('[data-count]');
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    const el = e.target; const target = +el.dataset.count; let cur = 0;
    const step = Math.max(1, Math.round(target / 80));
    const tick = () => { cur += step; if (cur >= target){ el.textContent = target; return; } el.textContent = cur; requestAnimationFrame(tick); };
    requestAnimationFrame(tick); counterIO.unobserve(el);
  });
}, {threshold:.4});
counterEls.forEach(el => counterIO.observe(el));

// Testimonials slider (REMOVED per request)
// If you later want to re-enable a slider, re-implement here.

// GSAP Parallax + Text reveal
gsap.registerPlugin(ScrollTrigger);
document.querySelectorAll('.parallax .layer').forEach(layer => {
  const speed = parseFloat(layer.dataset.speed || 0.2);
  gsap.to(layer, { yPercent: speed * -40, ease: 'none', scrollTrigger:{ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
});
gsap.utils.toArray('.section .reveal, .hero .reveal').forEach((el, i) => {
  gsap.fromTo(el, {autoAlpha:0, y:20}, {autoAlpha:1, y:0, duration:.8, delay: i*0.02, scrollTrigger: {trigger: el, start: 'top 90%'} });
});

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href');
    if (id.length > 1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Form demo handler
const form = document.getElementById('contact-form');
if (form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    document.getElementById('form-msg').textContent = 'تم استلام الرسالة بنجاح. سنعاود الاتصال بك قريبًا.';
    form.reset();
  });
}

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Clients strip pause on hover (if you re-add it later we kept this safe)
const clientsStrip = document.querySelector('.clients-strip .clients-track');
if (clientsStrip){
  const wrap = clientsStrip.parentElement;
  wrap.addEventListener('mouseenter', ()=> clientsStrip.style.animationPlayState = 'paused');
  wrap.addEventListener('mouseleave', ()=> clientsStrip.style.animationPlayState = 'running');
}
// --- Testimonials slider (re-enabled) ---
(function(){
  const slider = document.getElementById('tSlider');
  if(!slider) return;
  const track = slider.querySelector('.slides');
  const items = Array.from(slider.querySelectorAll('.testimonial'));
  const dots  = Array.from(slider.querySelectorAll('.dot'));
  let i = 0, timer;

  function go(n){
    i = (n + items.length) % items.length;
    track.style.transform = `translateX(-${i*100}%)`;
    dots.forEach((d,idx)=> d.classList.toggle('active', idx===i));
  }
  function auto(){ clearInterval(timer); timer = setInterval(()=> go(i+1), 6000); }
  dots.forEach(d => d.addEventListener('click', ()=>{ go(+d.dataset.i); auto(); }));
  // سحب باللمس للموبايل
  let sx=0, dx=0;
  track.addEventListener('touchstart', e=>{ sx = e.touches[0].clientX; dx=0; }, {passive:true});
  track.addEventListener('touchmove', e=>{ dx = e.touches[0].clientX - sx; }, {passive:true});
  track.addEventListener('touchend', ()=>{ if (dx<-40) go(i+1); else if (dx>40) go(i-1); auto(); });

  go(0); auto();
})();
