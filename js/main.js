/* ============================================
   胡巧祎 Portfolio — 交互脚本
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Navigation scroll effect --- */
  const nav = document.querySelector('.nav');
  const handleNavScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* --- Multi-modal system --- */
  const cards = document.querySelectorAll('.project-card[data-modal]');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const modalId = card.getAttribute('data-modal');
      const overlay = document.getElementById(modalId);
      if (!overlay) return;

      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      overlay.scrollTop = 0;

      // Trigger counter animation for this modal
      const counters = overlay.querySelectorAll('[data-count]');
      counters.forEach(el => animateCounter(el));
    });
  });

  // Close buttons
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      closeAllModals();
    });
  });

  // Click overlay to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeAllModals();
    });
  });

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllModals();
  });

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay.active').forEach(o => {
      o.classList.remove('active');
    });
    document.body.style.overflow = '';
  }

  /* --- Scroll reveal (Intersection Observer) --- */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
  }

  /* --- Number counter animation --- */
  function animateCounter(el) {
    // Reset if already animated
    el.textContent = '0';

    const target = el.getAttribute('data-count');
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const isText = isNaN(parseFloat(target));

    if (isText) {
      el.textContent = target;
      return;
    }

    const targetNum = parseFloat(target);
    const duration = 1600;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * targetNum);

      el.textContent = prefix + current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = prefix + targetNum.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(update);
  }

});
