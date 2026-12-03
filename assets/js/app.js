/**
 * Main Application Logic for DJJ20263 Electrical and Electronic Technology
 * Politeknik Merlimau Melaka (PMM)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Collapsible Left Sidebar (Topic Contents Hide / Expand)
  const pageWrap = document.querySelector('.page-wrapper');
  const sidebar = pageWrap ? pageWrap.querySelector('.sidebar') : null;
  const contentArea = pageWrap ? pageWrap.querySelector('.content-area') : null;
  if (pageWrap && sidebar && contentArea) {
    const SIDEBAR_KEY = 'djj20263_sidebar_collapsed';
    const titleEl = sidebar.querySelector('.sidebar-title');
    const hideBtn = document.createElement('button');
    hideBtn.type = 'button';
    hideBtn.className = 'sidebar-hide-btn';
    hideBtn.setAttribute('aria-expanded', 'true');
    hideBtn.title = 'Hide Topic Contents to expand reading area';
    hideBtn.innerHTML = '&#x276E; Hide';
    if (titleEl) titleEl.appendChild(hideBtn);

    const expandBar = document.createElement('div');
    expandBar.className = 'sidebar-expand-bar';
    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'sidebar-expand-btn';
    expandBtn.setAttribute('aria-expanded', 'false');
    expandBtn.title = 'Expand Topic Contents sidebar';
    expandBtn.innerHTML = '&#9776; Show Topic Contents &#x276F;';
    expandBar.appendChild(expandBtn);
    contentArea.insertBefore(expandBar, contentArea.firstChild);

    function setSidebarCollapsed(collapsed) {
      pageWrap.classList.toggle('sidebar-collapsed', collapsed);
      hideBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      expandBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      try { localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0'); } catch (e) {}
    }

    hideBtn.addEventListener('click', () => setSidebarCollapsed(true));
    expandBtn.addEventListener('click', () => setSidebarCollapsed(false));

    try {
      if (localStorage.getItem(SIDEBAR_KEY) === '1') setSidebarCollapsed(true);
    } catch (e) {}
  }

  // 1. Collapsible Sections
  const sectionHeaders = document.querySelectorAll('.section-header');
  sectionHeaders.forEach(header => {
    header.addEventListener('click', (e) => {
      if (e.target.closest('.section-done-control')) return;
      const section = header.closest('.topic-section');
      if (section) section.classList.toggle('open');
    });
  });

  // 2. Worked Example Solution Toggle
  const weBtns = document.querySelectorAll('.we-steps-toggle');
  weBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.worked-example');
      if (!card) return;
      const sol = card.querySelector('.we-solution');
      if (!sol) return;
      const isShown = sol.classList.toggle('show');
      btn.textContent = isShown ? 'Hide Step-by-Step Solution' : 'Show Step-by-Step Solution';
    });
  });

  // 3. Self-Check / Predict Widgets
  const predictBtns = document.querySelectorAll('.predict-btn-reveal');
  predictBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const widget = btn.closest('.predict-widget');
      if (!widget) return;
      const revealBox = widget.querySelector('.predict-reveal-box');
      if (!revealBox) return;
      const isHidden = window.getComputedStyle(revealBox).display === 'none';
      if (isHidden) {
        revealBox.classList.add('show');
        revealBox.style.display = 'block';
        btn.textContent = 'Hide Answer';
      } else {
        revealBox.classList.remove('show');
        revealBox.style.display = 'none';
        btn.textContent = 'Reveal Answer & Working';
      }
    });
  });

  // 4. Hint Toggle
  const hintBtns = document.querySelectorAll('.btn-toggle-hint');
  hintBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card-task');
      if (!card) return;
      const hintContent = card.querySelector('.task-hint-content');
      if (!hintContent) return;
      const isHidden = window.getComputedStyle(hintContent).display === 'none';
      if (isHidden) {
        hintContent.classList.add('show');
        hintContent.style.display = 'block';
        btn.textContent = 'Hide Hint';
      } else {
        hintContent.classList.remove('show');
        hintContent.style.display = 'none';
        btn.textContent = '💡 Show Hint';
      }
    });
  });

  // 5. Global Search Modal
  const searchInput = document.getElementById('global-search-input');
  const searchModal = document.getElementById('search-modal');
  const modalInput = document.getElementById('modal-search-input');
  const modalClose = document.getElementById('modal-search-close');
  const resultsContainer = document.getElementById('modal-search-results');

  function openSearchModal(initialQuery = '') {
    if (!searchModal) return;
    searchModal.classList.add('active');
    if (modalInput) {
      modalInput.value = initialQuery;
      modalInput.focus();
      renderSearchResults(initialQuery);
    }
  }

  function closeSearchModal() {
    if (!searchModal) return;
    searchModal.classList.remove('active');
  }

  if (searchInput) {
    searchInput.addEventListener('focus', () => openSearchModal(searchInput.value));
  }
  if (modalClose) modalClose.addEventListener('click', closeSearchModal);
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearchModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape' && searchModal && searchModal.classList.contains('active')) {
      closeSearchModal();
    }
  });

  if (modalInput) {
    modalInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  function renderSearchResults(query) {
    if (!resultsContainer) return;
    const cleanQuery = (query || '').trim().toLowerCase();
    if (!cleanQuery) {
      resultsContainer.innerHTML = '<li class="search-result-item" style="color:#718096;">Type keyword to search topics, formulas, components, and glossary...</li>';
      return;
    }
    if (typeof EET_SEARCH_INDEX === 'undefined') {
      resultsContainer.innerHTML = '<li class="search-result-item">Search index loading...</li>';
      return;
    }
    const matches = EET_SEARCH_INDEX.filter(item =>
      item.title.toLowerCase().includes(cleanQuery) ||
      item.snippet.toLowerCase().includes(cleanQuery) ||
      (item.keywords && item.keywords.toLowerCase().includes(cleanQuery))
    ).slice(0, 12);

    if (matches.length === 0) {
      resultsContainer.innerHTML = `<li class="search-result-item" style="color:#718096;">No matching content found for "<strong>${cleanQuery}</strong>".</li>`;
      return;
    }

    let html = '';
    matches.forEach(m => {
      html += `
        <li class="search-result-item">
          <a href="${m.url}">
            <div class="search-result-title">${m.topic ? `<span class="badge" style="background:#EFF6FB;color:#1F5FA8;font-size:0.75rem;padding:2px 6px;border-radius:4px;margin-right:6px;">${m.topic}</span>` : ''}${m.title}</div>
            <div class="search-result-snippet">${m.snippet}</div>
          </a>
        </li>`;
    });
    resultsContainer.innerHTML = html;
  }
});
