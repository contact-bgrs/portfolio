/* ===========================================
   PORTFOLIO EDGARD BOUNGOUERES - V3
   JavaScript avec animations
=========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ========== THEME TOGGLE ==========
  const themeToggle = document.querySelector('.theme-toggle');
  const html = document.documentElement;
  
  const savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  updateThemeButton(savedTheme);

  themeToggle?.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
  });

  function updateThemeButton(theme) {
    if (themeToggle) {
      themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    }
  }

  // ========== NAV SCROLL ==========
  const nav = document.querySelector('nav');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
  });

  // ========== BURGER MENU ==========
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  burger?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      if (burger) burger.textContent = '☰';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (navLinks?.classList.contains('active') && 
        !navLinks.contains(e.target) && 
        !burger?.contains(e.target)) {
      navLinks.classList.remove('active');
      if (burger) burger.textContent = '☰';
    }
  });

  // ========== SMOOTH SCROLL ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========== SCROLL ANIMATIONS ==========
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
      }
    });
  }, observerOptions);

  // Observer les éléments animés
  const animatedElements = document.querySelectorAll(
    '.card, .competence-card, .service-block, .timeline-item'
  );
  animatedElements.forEach(el => observer.observe(el));

  // ========== ACTIVE NAV LINK ==========
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || 
        (currentPage === '' && href === 'index.html') ||
        (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ========== FORM HANDLING ==========
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function(e) {
      const btn = this.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 5000);
    });
  }

  // ========== LIGHTBOX ==========
  document.querySelectorAll('.lightbox-trigger, .hosting-image img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      const lightbox = document.createElement('div');
      lightbox.className = 'lightbox-overlay';
      lightbox.innerHTML = `
        <div class="lightbox-content">
          <img src="${img.src}" alt="${img.alt || ''}">
          <button class="lightbox-close">&times;</button>
        </div>
      `;
      
      Object.assign(lightbox.style, {
        position: 'fixed',
        inset: '0',
        background: 'rgba(0, 0, 0, 0.95)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '2000',
        animation: 'fadeIn 0.3s ease'
      });
      
      const content = lightbox.querySelector('.lightbox-content');
      Object.assign(content.style, {
        position: 'relative',
        maxWidth: '90%',
        maxHeight: '90%'
      });
      
      const imgEl = lightbox.querySelector('img');
      Object.assign(imgEl.style, {
        maxWidth: '100%',
        maxHeight: '90vh',
        borderRadius: '12px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
      });
      
      const closeBtn = lightbox.querySelector('.lightbox-close');
      Object.assign(closeBtn.style, {
        position: 'absolute',
        top: '-50px',
        right: '0',
        background: 'none',
        border: 'none',
        color: 'white',
        fontSize: '2.5rem',
        cursor: 'pointer',
        transition: 'transform 0.2s'
      });

      closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.2)';
      });
      closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1)';
      });

      document.body.appendChild(lightbox);
      document.body.style.overflow = 'hidden';

      const closeLightbox = () => {
        lightbox.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
          lightbox.remove();
          document.body.style.overflow = '';
        }, 300);
      };

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      closeBtn.addEventListener('click', closeLightbox);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
      }, { once: true });
    });
  });

  // ========== PARALLAX EFFECT ==========
  const heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled < 600) {
        heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
      }
    });
  }

  // ========== ADD ANIMATION STYLES ==========
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  `;
  document.head.appendChild(style);

});
