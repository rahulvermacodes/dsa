// Chapter page JS

// Copy button
function copyCode(btn) {
  const pre = btn.closest('.code-block--large').querySelector('pre');
  const text = pre.innerText;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy', 2000);
  });
}

// Highlight active TOC link on scroll
const chapters = document.querySelectorAll('.chapter');
const tocLinks = document.querySelectorAll('.toc-link');
const chNavLinks = document.querySelectorAll('.chapter-nav-links a');

function getActiveChapter() {
  let active = null;
  chapters.forEach(ch => {
    const rect = ch.getBoundingClientRect();
    if (rect.top <= 160) active = ch.id;
  });
  return active;
}

function updateNav() {
  const activeId = getActiveChapter();
  tocLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + activeId);
  });
  chNavLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + activeId);
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Fade in chapters
const chapterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      chapterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

chapters.forEach(ch => {
  ch.style.opacity = '0';
  ch.style.transform = 'translateY(20px)';
  ch.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  chapterObserver.observe(ch);
});
