/* ═══════════════════════════════════════════════════════════
   MAHIR MAKAR — EDITORIAL PORTFOLIO INTERACTIONS
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── 1. THEME TOGGLE (DARK / PAPER LIGHT) ───────────────────
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('mm-theme', next);
      } catch (e) {}
    });
  }

  // ─── 2. QUICK SEARCH / COMMAND PALETTE (/ or Cmd+K) ─────────
  const ROOT_PREFIX = window.location.pathname.includes('/projects/') ? '../' : '';
  const SEARCH_INDEX = [
    { title: 'Afterglow — Case Study', sub: 'Case Study · TypeScript, Electron, React', url: 'projects/afterglow.html', keywords: 'spotify lyrics kinetic music desktop vercel' },
    { title: 'EdgeSafety-AI — Case Study', sub: 'Case Study · YOLOv8, PyTorch, FastAPI', url: 'projects/edgesafety-ai.html', keywords: 'helmet glove computer vision cuda opencv' },
    { title: 'AML Mule Detection — Case Study', sub: 'Case Study · LightGBM, XGBoost, Parquet', url: 'projects/aml-mule-detection.html', keywords: 'fraud banking nfpc 0.983 auc' },
    { title: 'Small GPT & PPO Lunar Lander — Case Study', sub: 'Case Study · PyTorch, Gymnasium, SB3', url: 'projects/small-gpt-ppo.html', keywords: 'llm gpt2 bpe rl rocket reward' },
    { title: 'Projects Overview', sub: 'Page · Selected Engineering & Research', url: 'projects.html', keywords: 'medicqo samwaad' },
    { title: 'Technical Skills & Stack', sub: 'Page · ML, CV, Backend, Apps', url: 'skills.html', keywords: 'python pytorch typescript flutter dart c++ docker redis postgres' },
    { title: 'Experience & Education', sub: 'Page · SSAIL, CEG, MNIT Jaipur, GEC', url: 'experience.html', keywords: 'intern gec jaipur cgpa 8.90' },
    { title: 'About, Honors & Certifications', sub: 'Page · Bio, Awards, Contact', url: 'about.html', keywords: 'stanford nvidia google anthropic' },
    { title: 'Full Project Archive', sub: 'Page · 15+ Repositories', url: 'archive.html', keywords: 'all repos github' },
    { title: 'Resume (PDF)', sub: 'Document · Mahir Makar', url: 'Certificates/Mahir_Makar_Resume.pdf', ext: true, keywords: 'cv download pdf' },
    { title: 'GitHub — @Mahir-bot-2003', sub: 'Profile · External', url: 'https://github.com/Mahir-bot-2003', ext: true, keywords: 'code repositories' },
    { title: 'LinkedIn — Mahir Makar', sub: 'Profile · External', url: 'https://www.linkedin.com/in/mahir-makar/', ext: true, keywords: 'social connect' }
  ];

  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdResults = document.getElementById('cmdResults');
  const searchTrigger = document.getElementById('searchTrigger');
  let activeIdx = 0;
  let currentMatches = [];

  function openSearch() {
    if (!cmdBackdrop || !cmdInput) return;
    cmdBackdrop.classList.add('open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    cmdInput.value = '';
    renderResults('');
    setTimeout(() => cmdInput.focus(), 10);
  }

  function closeSearch() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
  }

  function navigateToItem(item) {
    if (!item) return;
    closeSearch();
    const targetUrl = item.url.startsWith('http') ? item.url : ROOT_PREFIX + item.url;
    if (item.ext) {
      window.open(targetUrl, '_blank', 'noopener');
      return;
    }
    window.location.href = targetUrl;
  }

  function renderResults(query) {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    currentMatches = q
      ? SEARCH_INDEX.filter(item =>
          (item.title + ' ' + item.sub + ' ' + (item.keywords || '')).toLowerCase().includes(q)
        )
      : SEARCH_INDEX.slice(0, 9);

    activeIdx = 0;
    cmdResults.innerHTML = '';

    if (currentMatches.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'cmd-empty';
      empty.textContent = 'No matching projects or sections.';
      cmdResults.appendChild(empty);
      return;
    }

    currentMatches.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'cmd-item' + (index === activeIdx ? ' selected' : '');
      li.innerHTML =
        '<span class="cmd-item-title"></span><span class="cmd-item-sub"></span>';
      li.querySelector('.cmd-item-title').textContent = item.title;
      li.querySelector('.cmd-item-sub').textContent = item.sub;
      li.addEventListener('mouseenter', () => {
        activeIdx = index;
        updateSelectedHighlight();
      });
      li.addEventListener('click', () => navigateToItem(item));
      cmdResults.appendChild(li);
    });
  }

  function updateSelectedHighlight() {
    if (!cmdResults) return;
    const items = cmdResults.querySelectorAll('.cmd-item');
    items.forEach((el, idx) => {
      el.classList.toggle('selected', idx === activeIdx);
      if (idx === activeIdx) {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  if (searchTrigger) {
    searchTrigger.addEventListener('click', openSearch);
  }

  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeSearch();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => renderResults(e.target.value));
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentMatches.length > 0) {
          activeIdx = (activeIdx + 1) % currentMatches.length;
          updateSelectedHighlight();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentMatches.length > 0) {
          activeIdx = (activeIdx - 1 + currentMatches.length) % currentMatches.length;
          updateSelectedHighlight();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentMatches[activeIdx]) {
          navigateToItem(currentMatches[activeIdx]);
        }
      }
    });
  }

  // Global keyboard shortcuts: '/' or Ctrl/Cmd+K, and Escape
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const isEditable = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);

    if (e.key === 'Escape') {
      closeSearch();
      closeCertModal();
      return;
    }

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
      return;
    }

    if (e.key === '/' && !isEditable && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      openSearch();
    }
  });

  // ─── 3. CERTIFICATE PREVIEW MODAL ───────────────────────────
  const certModal = document.getElementById('certModal');
  const certModalImg = document.getElementById('certModalImg');
  const certModalTitle = document.getElementById('certModalTitle');
  const certCloseBtn = document.getElementById('certCloseBtn');

  function openCertModal(src, title) {
    if (!certModal || !certModalImg) return;
    certModalImg.src = src;
    if (certModalTitle) certModalTitle.textContent = title || '';
    certModal.classList.add('open');
    certModal.setAttribute('aria-hidden', 'false');
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove('open');
    certModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.cert-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCertModal(btn.getAttribute('data-cert'), btn.getAttribute('data-title'));
    });
  });

  if (certCloseBtn) certCloseBtn.addEventListener('click', closeCertModal);
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }

  // ─── 4. INLINE CONTACT DRAWER + FORMSUBMIT ──────────────────
  const toggleNoteBtn = document.getElementById('toggleNoteBtn');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  if (toggleNoteBtn && contactForm) {
    toggleNoteBtn.addEventListener('click', () => {
      contactForm.classList.toggle('open');
      if (contactForm.classList.contains('open')) {
        const nameInput = document.getElementById('fullName');
        if (nameInput) nameInput.focus();
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (submitBtn) submitBtn.disabled = true;
      if (formStatus) formStatus.textContent = 'Sending...';

      fetch('https://formsubmit.co/ajax/mahirmakar25@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: fullName,
          email: email,
          message: message,
          _subject: 'Portfolio note from ' + fullName,
          _template: 'box'
        })
      })
        .then((res) => res.json())
        .then((data) => {
          if (data && data.success) {
            if (formStatus) formStatus.textContent = 'Thank you — your note has been sent.';
            contactForm.reset();
          } else {
            throw new Error('Submission failed');
          }
        })
        .catch(() => {
          if (formStatus) formStatus.textContent = 'Could not send right now — please email mahirmakar25@gmail.com directly.';
        })
        .finally(() => {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  // ─── 5. ARCHIVE FILTER TABS ─────────────────────────────────
  const filterTabs = document.querySelectorAll('.filter-tab');
  const archiveRows = document.querySelectorAll('.archive-row');

  if (filterTabs.length > 0 && archiveRows.length > 0) {
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');
        filterTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        archiveRows.forEach((row) => {
          const cats = (row.getAttribute('data-cat') || '').split(/\s+/);
          if (filter === 'all' || cats.includes(filter)) {
            row.style.display = '';
          } else {
            row.style.display = 'none';
          }
        });
      });
    });
  }
  // ─── 6. COPY EMAIL BUTTON ───────────────────────────────────
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('mahirmakar25@gmail.com').then(() => {
          copyEmailBtn.textContent = '(copied!)';
          setTimeout(() => {
            copyEmailBtn.textContent = '(copy)';
          }, 1800);
        });
      }
    });
  }
  // ─── 7. SMOOTH SCROLL REVEALS ─────────────────────────────
  const revealTargets = document.querySelectorAll(
    '.hero, .editorial-split, .ed-section, .archive-intro, .archive-row'
  );
  if (revealTargets.length > 0 && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // ─── 8. VISITOR COUNTER ─────────────────────────────────────
  const visitEl = document.getElementById('visitCount');
  if (visitEl) {
    const formatVisits = (n) => `${Number(n).toLocaleString()} ${Number(n) === 1 ? 'visit' : 'visits'}`;
    fetch('https://api.counterapi.dev/v1/mahirmakar-portfolio/visits/up')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data && typeof data.count === 'number') {
          visitEl.textContent = formatVisits(data.count);
        }
      })
      .catch(() => {
        try {
          const key = 'mm-local-visits';
          const count = (parseInt(localStorage.getItem(key) || '0', 10) || 0) + 1;
          localStorage.setItem(key, String(count));
          visitEl.textContent = formatVisits(count);
        } catch (e) {
          visitEl.textContent = '1 visit';
        }
      });
  }
})();
