/* ============================================
   NAV — anchor links + active section
   ============================================ */
class SectionNav {
  constructor() {
    this.navLinks = document.querySelectorAll('.nav-link');
    this.bindLinks();
    this.trackActiveSection();
  }

  bindLinks() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  trackActiveSection() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        this.navLinks.forEach(link => {
          link.classList.toggle('active-section', link.getAttribute('href') === '#' + id);
        });
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.section').forEach(s => observer.observe(s));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new SectionNav();
});
