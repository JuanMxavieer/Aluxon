/* =============================================
   ALUXON – script.js
   ============================================= */

// ---- Sticky header ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- Hamburger / Mobile nav ----
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Close nav on link click (mobile)
nav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---- Cart counter ----
let cartCount = 0;
const cartBadge = document.querySelector('.cart-badge');

function updateBadge() {
  cartBadge.textContent = cartCount;
  cartBadge.style.transform = 'scale(1.4)';
  setTimeout(() => cartBadge.style.transform = '', 250);
}

// ---- Add to cart ----
function addToCart(btn) {
  const card = btn.closest('.product-card');
  const name = card.querySelector('.product-name').textContent;

  cartCount++;
  updateBadge();
  showToast(`"${name}" adicionado ao carrinho!`);

  // Button feedback
  const originalHTML = btn.innerHTML;
  btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Adicionado`;
  btn.style.background = 'linear-gradient(135deg, #3ecf8e, #2fb878)';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.style.background = '';
    btn.disabled = false;
  }, 2000);
}

// ---- Wishlist toggle ----
document.querySelectorAll('.btn-wishlist').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('liked');
    // pulse effect
    btn.style.transform = 'scale(1.3)';
    setTimeout(() => btn.style.transform = '', 200);
  });
});

// ---- Toast notification ----
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');
let toastTimer;

function showToast(msg = 'Item adicionado!') {
  toastMsg.textContent = msg;
  clearTimeout(toastTimer);
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ---- Product filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    productCards.forEach(card => {
      const cat = card.dataset.category;
      if (filter === 'all' || cat === filter) {
        card.style.display = '';
        // Animate in
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            card.style.transition = 'opacity .3s ease, transform .3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        setTimeout(() => card.style.display = 'none', 250);
      }
    });
  });
});

// ---- Newsletter form ----
const newsletterForm = document.getElementById('newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = newsletterForm.querySelector('input[type="email"]');
  const btn = newsletterForm.querySelector('button');
  const email = input.value.trim();

  if (!email) return;

  btn.textContent = 'Cadastrado!';
  btn.style.background = 'linear-gradient(135deg, #3ecf8e, #2fb878)';
  input.disabled = true;
  btn.disabled = true;

  showToast('E-mail cadastrado com sucesso!');

  setTimeout(() => {
    input.value = '';
    input.disabled = false;
    btn.disabled = false;
    btn.textContent = 'Cadastrar';
    btn.style.background = '';
  }, 4000);
});

// ---- Intersection Observer (scroll reveal) ----
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe cards and feature cards
document.querySelectorAll('.product-card, .feature-card, .stat-item').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .5s ${i * 0.07}s ease, transform .5s ${i * 0.07}s ease`;
  observer.observe(el);
});

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
