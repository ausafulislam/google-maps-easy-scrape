'use strict';

(function () {
  const REPO_API_URL = 'https://api.github.com/repos/ausafulislam/google-maps-easy-scrape';
  const QUERY_SLUG = 'dentists-in-lahore';

  // Clearly illustrative sample rows (not real scraped business records)
  const SAMPLE_ROWS = [
    {
      title: 'Crescent Dental Care',
      rating: 4.8,
      reviews: 312,
      phone: '+92 42 5550 102',
      industry: 'Dental clinic',
      address: 'Gulberg III, Lahore',
      websiteType: 'Website'
    },
    {
      title: 'Canal Smile Studio',
      rating: 4.6,
      reviews: 128,
      phone: '+92 300 5550 218',
      industry: 'Dentist',
      address: 'Model Town, Lahore',
      websiteType: 'Social'
    },
    {
      title: 'Liberty Family Dental',
      rating: 4.9,
      reviews: 540,
      phone: '+92 42 5550 344',
      industry: 'Dental clinic',
      address: 'Liberty Market, Lahore',
      websiteType: 'Website'
    },
    {
      title: 'Johar Tooth Lounge',
      rating: 4.1,
      reviews: 37,
      phone: '',
      industry: 'Cosmetic dentist',
      address: 'Johar Town, Lahore',
      websiteType: 'Social'
    },
    {
      title: 'Margalla Ortho',
      rating: 4.7,
      reviews: 204,
      phone: '+92 321 5550 489',
      industry: 'Orthodontist',
      address: 'DHA Phase 5, Lahore',
      websiteType: 'Website'
    },
    {
      title: 'Garden Dental Point',
      rating: 3.9,
      reviews: 19,
      phone: '+92 42 5550 612',
      industry: 'Dentist',
      address: 'Garden Town, Lahore',
      websiteType: ''
    }
  ];

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function makeFilename(count) {
    const d = new Date();
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const parts = [QUERY_SLUG];
    if (count > 0) parts.push(`${count}-results`);
    parts.push(day);
    return `${parts.join('_')}.csv`;
  }

  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      drawer.setAttribute('aria-hidden', String(!open));
    }

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  function initReveals() {
    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    items.forEach((el) => observer.observe(el));
  }

  function initActiveNav() {
    const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    const sections = links.map((l) => document.getElementById(l.getAttribute('href').slice(1))).filter(Boolean);
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const hash = `#${entry.target.id}`;
        links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === hash));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach((s) => observer.observe(s));
  }

  function initFilters() {
    const tbody = document.getElementById('sampleTableBody');
    const countEl = document.getElementById('tableCount');
    const fileEl = document.getElementById('csvFilename');
    const phoneEl = document.getElementById('filterPhone');
    const siteEl = document.getElementById('filterSite');
    const ratingEl = document.getElementById('filterRating');
    const reviewsEl = document.getElementById('filterReviews');
    const resetBtn = document.getElementById('resetFilters');
    if (!tbody) return;

    const star = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

    function render() {
      const hasPhone = phoneEl ? phoneEl.checked : false;
      const realSite = siteEl ? siteEl.checked : false;
      const minRating = ratingEl ? parseFloat(ratingEl.value) : NaN;
      const minReviews = reviewsEl ? parseInt(reviewsEl.value, 10) : NaN;

      const rows = SAMPLE_ROWS.filter((r) => {
        if (hasPhone && !r.phone) return false;
        if (realSite && r.websiteType !== 'Website') return false;
        if (!Number.isNaN(minRating) && minRating > 0 && r.rating < minRating) return false;
        if (!Number.isNaN(minReviews) && minReviews > 0 && r.reviews < minReviews) return false;
        return true;
      });

      if (countEl) countEl.textContent = `Showing ${rows.length} of ${SAMPLE_ROWS.length} sample rows`;
      if (fileEl) fileEl.textContent = makeFilename(rows.length);

      if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="table-empty">No sample rows match those filters. Try relaxing a filter or click Reset.</td></tr>';
        return;
      }

      tbody.innerHTML = rows.map((r) => {
        const phone = r.phone ? escapeHtml(r.phone) : '<span class="empty-val">Empty</span>';
        let badge = '<span class="empty-val">&mdash;</span>';
        if (r.websiteType === 'Website') badge = '<span class="type-badge type-badge--website">Website</span>';
        else if (r.websiteType === 'Social') badge = '<span class="type-badge type-badge--social">Social</span>';

        return (
          '<tr>' +
            `<td class="col-name">${escapeHtml(r.title)}</td>` +
            `<td class="col-num"><span class="rating-val">${star}${r.rating.toFixed(1)}</span></td>` +
            `<td class="col-num">${r.reviews.toLocaleString()}</td>` +
            `<td class="col-num">${phone}</td>` +
            `<td>${escapeHtml(r.industry)}</td>` +
            `<td>${escapeHtml(r.address)}</td>` +
            `<td>${badge}</td>` +
          '</tr>'
        );
      }).join('');
    }

    [phoneEl, siteEl, ratingEl, reviewsEl].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', render);
      el.addEventListener('change', render);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (phoneEl) phoneEl.checked = false;
        if (siteEl) siteEl.checked = false;
        if (ratingEl) ratingEl.value = '';
        if (reviewsEl) reviewsEl.value = '';
        render();
      });
    }

    render();
  }

  function initCopy() {
    document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
      const original = btn.textContent;
      let timer = 0;
      btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-copy');
        if (!text || !navigator.clipboard) return;
        navigator.clipboard.writeText(text).then(() => {
          btn.classList.add('copied');
          btn.textContent = 'Copied';
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            btn.classList.remove('copied');
            btn.textContent = original;
          }, 1800);
        }).catch(() => {});
      });
    });
  }

  function initStarCount() {
    const badges = document.querySelectorAll('[data-star-count]');
    if (!badges.length || typeof fetch !== 'function') return;

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), 4000) : 0;

    fetch(REPO_API_URL, controller ? { signal: controller.signal } : undefined)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const count = data && typeof data.stargazers_count === 'number' ? data.stargazers_count : 0;
        if (count > 0) {
          const label = count >= 1000 ? `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(count);
          badges.forEach((b) => {
            b.textContent = label;
            b.hidden = false;
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (timer) window.clearTimeout(timer);
      });
  }

  function init() {
    initMobileMenu();
    initReveals();
    initActiveNav();
    initFilters();
    initCopy();
    initStarCount();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
