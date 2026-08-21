// Back to top button logic
const scrollTopBtn = document.getElementById('scroll-top-btn');
if (scrollTopBtn) {
  scrollTopBtn.style.opacity = '0';
  scrollTopBtn.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.style.opacity = '1';
      scrollTopBtn.style.pointerEvents = 'auto';
    } else {
      scrollTopBtn.style.opacity = '0';
      scrollTopBtn.style.pointerEvents = 'none';
    }
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('flex');
    if (isOpen) {
      mobileMenu.classList.remove('flex');
      mobileMenu.classList.add('hidden');
    } else {
      mobileMenu.classList.remove('hidden');
      mobileMenu.classList.add('flex');
    }
  });
}

// View My Work button (home page only)
const viewWorkBtn = document.getElementById('view-work-btn');
if (viewWorkBtn) {
  viewWorkBtn.addEventListener('click', () => {
    const target = document.getElementById('project-gallery');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Contact form (UI only — no real submission yet)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('form-feedback');
    if (feedback) {
      feedback.textContent = 'Form ini belum terhubung ke layanan pengiriman email. Hubungi saya langsung lewat email atau media sosial di samping.';
      feedback.classList.remove('hidden');
    }
  });
}
