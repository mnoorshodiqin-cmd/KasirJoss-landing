// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
  } else {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
  }
});

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-num');
let counterStarted = false;

function animateCounters() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const step = target / 60;
    const update = () => {
      count += step;
      if (count < target) {
        counter.textContent = Math.ceil(count).toLocaleString('id-ID');
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString('id-ID');
      }
    };
    update();
  });
}

// ===== SCREENSHOT SLIDER (scroll-snap based, lebih stabil di semua device) =====
const slider = document.getElementById('slider');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let isClickScrolling = false;

slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function setActiveDot(index) {
  dots.forEach(d => d.classList.remove('active'));
  dots[index].classList.add('active');
}

function goToSlide(index) {
  currentSlide = ((index % slides.length) + slides.length) % slides.length;
  isClickScrolling = true;
  const targetLeft = slider.offsetWidth * currentSlide;
  slider.scrollTo({ left: targetLeft, behavior: 'smooth' });
  setActiveDot(currentSlide);
  setTimeout(() => { isClickScrolling = false; }, 600);
}

nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));

// update dot aktif saat user swipe manual di HP/trackpad
let scrollTimeout;
slider.addEventListener('scroll', () => {
  if (isClickScrolling) return;
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const index = Math.round(slider.scrollLeft / slider.offsetWidth);
    if (index !== currentSlide && index >= 0 && index < slides.length) {
      currentSlide = index;
      setActiveDot(currentSlide);
    }
  }, 100);
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// ===== TRIGGER COUNTER SAAT HERO TERLIHAT =====
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterStarted) {
        counterStarted = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });
  statsObserver.observe(heroStats);
}

// ===== FOOTER YEAR =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
