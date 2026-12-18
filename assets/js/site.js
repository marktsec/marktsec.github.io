document.addEventListener('DOMContentLoaded', () => {
  /* Keep build-time year placeholders current across calendar years */
  const browserYear = new Date().getFullYear();
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    const buildYear = Number.parseInt(el.textContent || '', 10) || 0;
    el.textContent = String(Math.max(buildYear, browserYear));
  });

  /* Research category & source filters */
  const catButtons = document.querySelectorAll('.cat-btn');
  const sourceButtons = document.querySelectorAll('.source-btn');
  const cards = document.querySelectorAll('.article-card');
  const sections = document.querySelectorAll('[data-filter-section]');
  const globalEmpty = document.getElementById('no-filter-results');
  const filterStatus = document.getElementById('filter-status');

  let activeCat = 'all';
  let activeSource = 'all';

  function applyFilters(announce = false) {
    let totalVisible = 0;

    cards.forEach((card) => {
      const cats = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
      const source = card.dataset.source || 'original';
      const matchesCat = activeCat === 'all' || cats.includes(activeCat);
      const matchesSource = activeSource === 'all' || source === activeSource;
      const isVisible = matchesCat && matchesSource;

      card.style.display = isVisible ? '' : 'none';
      if (isVisible) totalVisible += 1;
    });

    sections.forEach((section) => {
      const sectionCards = section.querySelectorAll('.article-card');
      const hasVisible = Array.from(sectionCards).some((c) => c.style.display !== 'none');
      section.style.display = hasVisible ? '' : 'none';
    });

    if (globalEmpty) {
      globalEmpty.classList.toggle('hidden', totalVisible > 0);
    }

    if (announce && filterStatus) {
      filterStatus.textContent =
        totalVisible === 1
          ? 'Showing 1 research publication.'
          : `Showing ${totalVisible} research publications.`;
    }
  }

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.filter || 'all';
      catButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      applyFilters(true);
    });
  });

  sourceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSource = btn.dataset.source || 'all';
      sourceButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      applyFilters(true);
    });
  });

  /* Make scrollable code blocks keyboard accessible */
  document.querySelectorAll('.article-body pre').forEach((pre) => {
    if (!pre.hasAttribute('tabindex')) pre.setAttribute('tabindex', '0');
    if (!pre.hasAttribute('role')) pre.setAttribute('role', 'region');
    if (!pre.hasAttribute('aria-label')) pre.setAttribute('aria-label', 'Code snippet');
  });

  /* Mobile navigation (native popover + conditional polyfill) */
  const toggle = document.getElementById('mobile-menu-toggle');
  const nav = document.getElementById('primary-navigation');
  if (!toggle || !nav) return;

  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    const polyfillScript = document.createElement('script');
    polyfillScript.src = '/assets/js/popover.min.js';
    document.head.appendChild(polyfillScript);
  }

  const menuIcon = toggle.querySelector('.menu-icon');
  const menuLabel = toggle.querySelector('.menu-label');
  const desktopQuery = window.matchMedia('(min-width: 768px)');

  function setExpandedState(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    if (menuIcon) menuIcon.textContent = isOpen ? '✕' : '☰';
    if (menuLabel) menuLabel.textContent = isOpen ? 'CLOSE' : 'MENU';
  }

  function syncNavPopover(matchesDesktop) {
    if (matchesDesktop) {
      if (nav.matches(':popover-open') && typeof nav.hidePopover === 'function') {
        nav.hidePopover();
      }
      nav.removeAttribute('popover');
      setExpandedState(false);
    } else if (!nav.hasAttribute('popover')) {
      nav.setAttribute('popover', 'auto');
    }
  }

  syncNavPopover(desktopQuery.matches);
  desktopQuery.addEventListener('change', (event) => syncNavPopover(event.matches));

  nav.addEventListener('toggle', (event) => {
    setExpandedState(event.newState === 'open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (!desktopQuery.matches && nav.matches(':popover-open') && typeof nav.hidePopover === 'function') {
        nav.hidePopover();
      }
    });
  });
});
