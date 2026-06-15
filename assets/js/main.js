// DSA Hub — Main JS

/* ============================================
   Theme Toggle
   ============================================ */
(function () {
  // Apply saved theme immediately (before paint) to avoid flash
  const saved = localStorage.getItem('dsa-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dsa-theme', theme);
  }

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');

    // Spin animation on click
    btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    btn.style.transform = 'rotate(360deg) scale(1.15)';
    setTimeout(() => {
      btn.style.transform = '';
    }, 500);
  });
}

/* ============================================
   Stat counter animation
   ============================================ */
function animateCount(el, end, duration = 1200) {
  const step = end / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= end) { current = end; clearInterval(timer); }
    el.textContent = Math.floor(current);
  }, 16);
}

/* ============================================
   Card entrance animation
   ============================================ */
function initCardAnimations() {
  const cards = document.querySelectorAll('.topic-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.25s, background 0.25s, box-shadow 0.25s';
    observer.observe(card);
  });
}

/* ============================================
   Stat counter on scroll
   ============================================ */
function initStatCounter() {
  const topicCount = document.getElementById('topic-count');
  if (!topicCount) return;
  const statObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCount(topicCount, 1);
      statObserver.disconnect();
    }
  });
  statObserver.observe(topicCount);
}

/* ============================================
   Boot
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initCardAnimations();
  initStatCounter();
});
