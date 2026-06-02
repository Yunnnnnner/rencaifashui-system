/* ============================================================
   App Shell · Sidebar + Topbar injection + initialization
   ============================================================ */

// Icon library (inline SVG, stroke-based, 16px default)
const ICON = {
  dashboard: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg>',
  inbox: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 9h3l1 2h4l1-2h3"/><path d="M2 9l1.5-5.5A1 1 0 014.5 3h7a1 1 0 011 .5L14 9v4a1 1 0 01-1 1H3a1 1 0 01-1-1V9z"/></svg>',
  hr: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="5.5" r="2.5"/><path d="M3 14c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5"/></svg>',
  finance: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 5l5-2.5L13 5v6L8 13.5 3 11V5z"/><path d="M8 8v5.5M3 5l5 3 5-3"/></svg>',
  tax: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="2" width="10" height="12" rx="1"/><path d="M6 5h4M6 8h4M6 11h2.5"/></svg>',
  legal: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2v12M3 5h10M4 5l-1 4a2 2 0 004 0L6 5M12 5l-1 4a2 2 0 004 0l-1-4"/></svg>',
  sales: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 12V4M2 12h12M5 9l3-3 2 2 4-4"/></svg>',
  cs: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 8a6 6 0 10-12 0v3a1 1 0 001 1h2v-4H3M14 8v3a1 1 0 01-1 1h-2v-4h2"/></svg>',
  settings: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="2"/><path d="M8 1v2M8 13v2M3.5 3.5l1.4 1.4M11.1 11.1l1.4 1.4M1 8h2M13 8h2M3.5 12.5l1.4-1.4M11.1 4.9l1.4-1.4"/></svg>',
  search: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>',
  bell: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 7a4 4 0 018 0v3l1.5 2h-11L4 10V7zM6.5 13a1.5 1.5 0 003 0"/></svg>',
  help: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M6 6.5a2 2 0 014 0c0 1.5-2 1.5-2 3M8 11.5h0"/></svg>',
  chevron: '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 4l3 4-3 4"/></svg>',
  chevronDown: '<svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 6l4 3 4-3"/></svg>',
  plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 3v10M3 8h10"/></svg>',
  filter: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 4h12M4 8h8M6 12h4"/></svg>',
  download: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2v9M5 8l3 3 3-3M3 13h10"/></svg>',
  external: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9"/></svg>',
  check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8l3.5 3.5L13 5"/></svg>',
  clock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 2"/></svg>',
  arrowUp: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 3v10M4 7l4-4 4 4"/></svg>',
  arrowDown: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 3v10M4 9l4 4 4-4"/></svg>',
  more: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor"><circle cx="3.5" cy="8" r="1.2"/><circle cx="8" cy="8" r="1.2"/><circle cx="12.5" cy="8" r="1.2"/></svg>',
};

window.ICON = ICON;

// Sidebar nav structure
const NAV = [
  {
    group: 'nav.overview',
    items: [
      { key: 'nav.dashboard', icon: 'dashboard', href: 'dashboard.html', id: 'dashboard' },
      { key: 'nav.inbox', icon: 'inbox', href: '#', id: 'inbox', badge: '4', badgeStyle: 'accent' },
    ]
  },
  {
    group: 'nav.people',
    items: [
      { key: 'nav.hr.employees', icon: 'hr', href: 'hr-employees.html', id: 'hr-employees' },
      { key: 'nav.hr.onboarding', icon: 'hr', href: 'hr-onboarding.html', id: 'hr-onboarding', subnav: true },
    ]
  },
  {
    group: 'nav.money',
    items: [
      { key: 'nav.finance.invoices', icon: 'finance', href: 'finance-invoices.html', id: 'finance-invoices' },
      { key: 'nav.finance.cashflow', icon: 'finance', href: 'finance-cashflow.html', id: 'finance-cashflow', subnav: true },
      { key: 'nav.tax.overview', icon: 'tax', href: 'tax-overview.html', id: 'tax-overview' },
      { key: 'nav.tax.filings', icon: 'tax', href: 'tax-filings.html', id: 'tax-filings', subnav: true },
    ]
  },
  {
    group: 'nav.operations',
    items: [
      { key: 'nav.legal.contracts', icon: 'legal', href: 'legal-contracts.html', id: 'legal-contracts' },
      { key: 'nav.sales.pipeline', icon: 'sales', href: 'sales-pipeline.html', id: 'sales-pipeline' },
      { key: 'nav.sales.customers', icon: 'sales', href: 'sales-customer.html', id: 'sales-customer', subnav: true },
      { key: 'nav.cs.tickets', icon: 'cs', href: 'cs-tickets.html', id: 'cs-tickets', badge: '12' },
    ]
  },
];

function buildSidebar(activeId) {
  const navHTML = NAV.map(group => `
    <div class="nav-group">
      <div class="nav-group-label" data-i18n="${group.group}"></div>
      ${group.items.map(item => `
        <a class="nav-item ${item.id === activeId ? 'active' : ''}" href="${item.href}" data-nav-id="${item.id}" style="${item.subnav ? 'padding-left: 28px;' : ''}">
          ${!item.subnav ? `<span class="nav-item-icon">${ICON[item.icon] || ''}</span>` : '<span style="width:16px;flex-shrink:0;"></span>'}
          <span class="nav-item-label" data-i18n="${item.key}"></span>
          ${item.badge ? `<span class="nav-item-badge ${item.badgeStyle || ''}">${item.badge}</span>` : ''}
        </a>
      `).join('')}
    </div>
  `).join('');

  return `
    <div class="workspace">
      <div class="workspace-logo">NS</div>
      <div class="workspace-meta">
        <div class="workspace-name" data-i18n="workspace.name"></div>
        <div class="workspace-plan" data-i18n="workspace.plan"></div>
      </div>
      <span class="workspace-chevron">${ICON.chevronDown}</span>
    </div>

    ${navHTML}

    <div class="sidebar-footer">
      <a class="nav-item ${activeId === 'settings' ? 'active' : ''}" href="settings.html">
        <span class="nav-item-icon">${ICON.settings}</span>
        <span class="nav-item-label" data-i18n="nav.settings"></span>
      </a>
      <div class="user-card" style="margin-top:6px;">
        <div class="avatar avatar-c1" style="width:28px;height:28px;font-size:11px;">AM</div>
        <div class="user-meta">
          <div class="user-name" data-i18n="user.name"></div>
          <div class="user-email" data-i18n="user.role"></div>
        </div>
      </div>
    </div>
  `;
}

function buildTopbar(breadcrumb) {
  const crumbHTML = (breadcrumb || []).map((c, i, arr) => {
    const isLast = i === arr.length - 1;
    return `
      ${i > 0 ? `<span class="breadcrumb-sep">${ICON.chevron}</span>` : ''}
      <span class="${isLast ? 'breadcrumb-current' : ''}" data-i18n="${c.key}">${c.text || ''}</span>
    `;
  }).join('');

  return `
    <div class="breadcrumb">
      ${crumbHTML}
    </div>
    <div class="topbar-spacer"></div>

    <div class="search-trigger">
      <span style="width:14px;height:14px;display:inline-flex;">${ICON.search}</span>
      <span data-i18n="search.placeholder"></span>
      <span class="kbd">⌘K</span>
    </div>

    <div class="pill-switcher" id="region-switcher">
      <button data-region="US">US</button>
      <button data-region="EU">EU</button>
      <button data-region="UK">UK</button>
    </div>

    <div class="pill-switcher" id="lang-switcher">
      <button data-lang="en">EN</button>
      <button data-lang="zh">中</button>
    </div>

    <button class="icon-btn" title="Notifications">
      ${ICON.bell}
      <span class="icon-btn-dot"></span>
    </button>
    <button class="icon-btn" title="Help">${ICON.help}</button>
  `;
}

window.mountShell = function(opts) {
  opts = opts || {};
  const activeId = opts.page || 'dashboard';
  const breadcrumb = opts.breadcrumb || [{ key: 'nav.dashboard' }];

  const sidebarEl = document.getElementById('sidebar');
  const topbarEl = document.getElementById('topbar');
  if (sidebarEl) sidebarEl.innerHTML = buildSidebar(activeId);
  if (topbarEl) topbarEl.innerHTML = buildTopbar(breadcrumb);

  // Wire up switchers
  document.querySelectorAll('#lang-switcher button').forEach(btn => {
    btn.addEventListener('click', () => {
      window.setLang(btn.getAttribute('data-lang'));
      updateSwitcherActive();
    });
  });
  document.querySelectorAll('#region-switcher button').forEach(btn => {
    btn.addEventListener('click', () => {
      window.setRegion(btn.getAttribute('data-region'));
      updateSwitcherActive();
    });
  });

  function updateSwitcherActive() {
    const lang = window.getLang();
    document.querySelectorAll('#lang-switcher button').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    const region = window.getRegion();
    document.querySelectorAll('#region-switcher button').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-region') === region);
    });
  }

  // Initial state
  document.documentElement.setAttribute('data-region', window.getRegion());
  updateSwitcherActive();
  window.applyI18n();
  window.applyRegion();
};
