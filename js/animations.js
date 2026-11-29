/* ============================================
   NAV DRAWER
   ============================================ */

function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  // Scroll — add shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  // Smooth scroll handled by effects.js SmoothPageTransitions

  // ── Drawer menu (completely separate from desktop nav-center) ──
  const burger = document.getElementById('navBurger');
  const drawer = document.getElementById('drawerPanel');
  const backdrop = document.getElementById('drawerBackdrop');
  if (!burger || !drawer || !backdrop) return;

  let drawerOpen = false;

  function openDrawer() {
    if (drawerOpen) return;
    drawerOpen = true;
    burger.classList.add('active');
    drawer.classList.add('open');
    backdrop.classList.add('visible');
    document.body.style.overflow = 'hidden';

    // Sync active theme dot
    syncDrawerDots();
  }

  function closeDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false;
    burger.classList.remove('active');
    drawer.classList.remove('open');
    backdrop.classList.remove('visible');
    document.body.style.overflow = '';
  }

  function syncDrawerDots() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    drawer.querySelectorAll('.drawer-dot').forEach(dot => {
      dot.classList.toggle('active', dot.dataset.theme === current);
    });
  }

  // Burger toggle
  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    drawerOpen ? closeDrawer() : openDrawer();
  });

  // Backdrop click → close
  backdrop.addEventListener('click', closeDrawer);

  // Drawer links → close
  drawer.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Theme dots in drawer — switch theme AND close drawer
  drawer.querySelectorAll('.drawer-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const theme = dot.dataset.theme;
      if (!theme) return;

      // Apply theme
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('portfolio-theme', theme);

      // Sync all dots — drawer + nav desktop
      syncDrawerDots();
      document.querySelectorAll('.theme-dot').forEach(d => {
        d.classList.toggle('active', d.dataset.theme === theme);
      });

      closeDrawer();
    });
  });

  // Resize to desktop → close instantly
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && drawerOpen) {
      drawerOpen = false;
      burger.classList.remove('active');
      drawer.classList.remove('open');
      backdrop.classList.remove('visible');
      document.body.style.overflow = '';
    }
  }, { passive: true });

  // Escape → close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

document.addEventListener('DOMContentLoaded', initNav);
