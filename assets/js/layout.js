(function () {
  const navItems = [
    { label: 'Home', href: 'index.html', key: 'home' },
    { label: 'About', href: 'about.html', key: 'about' },
    { label: 'Divisions', href: 'services.html', key: 'services' },
    { label: 'Projects', href: 'projects.html', key: 'projects' },
    { label: 'Careers', href: 'careers.html', key: 'careers' },
    { label: 'Contact', href: 'contact.html', key: 'contact' },
  ];

  function getActivePage() {
    const bodyPage = document.body.getAttribute('data-page');
    if (bodyPage) return bodyPage;
    const path = window.location.pathname.split('/').pop() || 'index.html';
    if (path === '' || path === 'index.html') return 'home';
    return path.replace('.html', '');
  }

  function renderHeader() {
    const container = document.getElementById('site-header');
    if (!container) return;
    const active = getActivePage();

    const linksHtml = navItems
      .map((item) => {
        const isActive = item.key === active;
        return `<a href="${item.href}" class="px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
          isActive
            ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/30'
            : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
        }">${item.label}</a>`;
      })
      .join('');

    const mobileLinksHtml = navItems
      .map((item) => {
        const isActive = item.key === active;
        return `<a href="${item.href}" class="block px-4 py-3 rounded-xl text-sm font-medium transition ${
          isActive
            ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/30'
            : 'text-slate-300 hover:text-white hover:bg-white/5'
        }">${item.label}</a>`;
      })
      .join('');

    container.innerHTML = `
      <header class="fixed top-0 inset-x-0 z-50 glass-nav">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="h-18 py-3 flex items-center justify-between gap-4">
            <!-- Brand Logo -->
            <a href="index.html" class="flex items-center gap-3 group shrink-0">
              <div class="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 via-slate-900 to-violet-600/30 border border-cyan-400/30 flex items-center justify-center shadow-lg shadow-cyan-500/10 group-hover:border-cyan-400/60 transition">
                <svg class="w-6 h-6 text-cyan-300" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L20 6.5V17.5L12 22L4 17.5V6.5L12 2Z" stroke="currentColor" stroke-width="1.6"/>
                  <path d="M12 7L16.5 9.5V14.5L12 17L7.5 14.5V9.5L12 7Z" fill="currentColor" fill-opacity="0.25" stroke="#a78bfa" stroke-width="1.4"/>
                  <circle cx="12" cy="12" r="1.6" fill="#22d3ee"/>
                </svg>
              </div>
              <div>
                <div class="font-display font-bold tracking-wider text-base sm:text-lg text-white leading-none">
                  SILVA <span class="text-cyan-400">INDUSSTRY</span>
                </div>
                <div class="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase mt-1">
                  Deep-Tech Conglomerate
                </div>
              </div>
            </a>

            <!-- Desktop Navigation -->
            <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-1">
              ${linksHtml}
            </nav>

            <!-- Actions -->
            <div class="flex items-center gap-2.5">
              <button type="button" id="cmd-open-btn" aria-label="Open quick command search"
                class="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-700/70 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-white transition">
                <svg class="w-3.5 h-3.5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"/>
                </svg>
                <span>Quick Jump</span>
                <kbd class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">Ctrl K</kbd>
              </button>

              <a href="contact.html"
                class="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white btn-primary-glow">
                <span>Launch Project</span>
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
                </svg>
              </a>

              <button type="button" id="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false"
                class="lg:hidden p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-200 hover:border-cyan-400/50">
                <svg id="mobile-menu-icon-open" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
                <svg id="mobile-menu-icon-close" class="w-5 h-5 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Mobile Drawer -->
          <div id="mobile-menu" class="hidden lg:hidden pb-5 pt-2 border-t border-slate-800/80 space-y-1.5">
            ${mobileLinksHtml}
            <div class="pt-3 flex items-center gap-2">
              <button type="button" id="cmd-open-btn-mobile"
                class="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-700 text-xs font-medium text-slate-300">
                Search Divisions & Pages
              </button>
              <a href="contact.html" class="flex-1 text-center py-2.5 px-4 rounded-xl text-xs font-semibold text-white btn-primary-glow">
                Launch Project
              </a>
            </div>
          </div>
        </div>
      </header>
      <div class="h-[68px]"></div>
    `;
  }

  function renderFooter() {
    const container = document.getElementById('site-footer');
    if (!container) return;

    const divisions = (window.SILVA_DATA && window.SILVA_DATA.divisions) || [];
    const divLinks = divisions
      .map(
        (d) =>
          `<li><a href="services.html#${d.id}" class="text-sm text-slate-400 hover:text-cyan-300 transition flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-cyan-400/60"></span>${d.name}</a></li>`
      )
      .join('');

    const pageLinks = navItems
      .map((item) => `<li><a href="${item.href}" class="text-sm text-slate-400 hover:text-cyan-300 transition">${item.label}</a></li>`)
      .join('');

    container.innerHTML = `
      <footer class="relative border-t border-slate-800/80 bg-[#04060c] mt-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <!-- Brand -->
            <div class="lg:col-span-4 space-y-5">
              <a href="index.html" class="inline-flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/30 border border-cyan-400/30 flex items-center justify-center">
                  <svg class="w-6 h-6 text-cyan-300" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L20 6.5V17.5L12 22L4 17.5V6.5L12 2Z" stroke="currentColor" stroke-width="1.6"/>
                    <circle cx="12" cy="12" r="2" fill="#22d3ee"/>
                  </svg>
                </div>
                <div>
                  <div class="font-display font-bold tracking-wider text-lg text-white">SILVA <span class="text-cyan-400">INDUSSTRY</span></div>
                  <div class="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">Silicon • Cloud • Intelligence • Worlds</div>
                </div>
              </a>
              <p class="text-sm text-slate-400 leading-relaxed max-w-sm">
                Full-spectrum engineering conglomerate uniting Software, Custom Hardware, Artificial Intelligence, Cybersecurity, Network Cores, and Game Development under one roof.
              </p>
              <div class="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-300">
                <span class="relative w-2 h-2 rounded-full bg-emerald-400 pulse-dot"></span>
                ALL 6 ENGINEERING DIVISIONS ONLINE
              </div>
            </div>

            <!-- Pages -->
            <div class="lg:col-span-2">
              <h3 class="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">Navigation</h3>
              <ul class="space-y-2.5">${pageLinks}</ul>
            </div>

            <!-- Divisions -->
            <div class="lg:col-span-3">
              <h3 class="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">Core Divisions</h3>
              <ul class="space-y-2.5">${divLinks}</ul>
            </div>

            <!-- Dispatch / Contact -->
            <div class="lg:col-span-3 space-y-4">
              <h3 class="font-display text-sm font-semibold text-white uppercase tracking-wider">Engineering Dispatch</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Receive R&D whitepapers, security advisories & studio milestones from Silva Indusstry Labs.
              </p>
              <form id="footer-newsletter-form" class="flex gap-2">
                <input type="email" required placeholder="engineer@company.com" aria-label="Email address"
                  class="flex-1 min-w-0 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"/>
                <button type="submit" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-white btn-primary-glow shrink-0">Join</button>
              </form>
              <div class="pt-2 space-y-1 text-xs text-slate-400 font-mono">
                <div>HQ: Colombo • Singapore • Zurich</div>
                <div>Mail: hello@silvaindustry.io</div>
              </div>
            </div>
          </div>

          <div class="mt-14 pt-8 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>&copy; ${new Date().getFullYear()} <span class="text-slate-300 font-semibold">SILVA INDUSSTRY</span>. All rights reserved.</div>
            <div class="flex items-center gap-5 font-mono">
              <span>ISO 27001 ALIGNED</span>
              <span>•</span>
              <span>99.995% SLA FABRIC</span>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  function renderCommandPalette() {
    const modal = document.createElement('div');
    modal.id = 'cmd-palette';
    modal.className = 'fixed inset-0 z-[100] hidden items-start justify-center pt-20 px-4 modal-backdrop';
    modal.innerHTML = `
      <div class="w-full max-w-xl rounded-2xl bg-[#0a1020] border border-slate-700/80 shadow-2xl overflow-hidden">
        <div class="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
          <svg class="w-5 h-5 text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"/>
          </svg>
          <input id="cmd-input" type="text" placeholder="Jump to division, page, or case study (e.g. AI, Hardware, Game)..."
            class="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"/>
          <button id="cmd-close-btn" type="button" class="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-400 hover:text-white">ESC</button>
        </div>
        <div id="cmd-results" class="max-h-80 overflow-y-auto p-2 space-y-1"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const items = [
      ...navItems.map((n) => ({ type: 'Page', title: n.label, sub: `Navigate to ${n.href}`, href: n.href })),
      ...((window.SILVA_DATA && window.SILVA_DATA.divisions) || []).map((d) => ({
        type: d.code,
        title: d.name,
        sub: d.tagline,
        href: `services.html#${d.id}`,
      })),
      ...((window.SILVA_DATA && window.SILVA_DATA.projects) || []).map((p) => ({
        type: 'Case Study',
        title: p.title,
        sub: `${p.divisionLabel} • ${p.impact}`,
        href: `projects.html#${p.id}`,
      })),
    ];

    const input = document.getElementById('cmd-input');
    const resultsEl = document.getElementById('cmd-results');

    function drawResults(query) {
      const q = (query || '').trim().toLowerCase();
      const filtered = items
        .filter((it) => !q || it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q) || it.type.toLowerCase().includes(q))
        .slice(0, 10);

      if (!filtered.length) {
        resultsEl.innerHTML = `<div class="p-6 text-center text-xs text-slate-500">No matching systems or pages found.</div>`;
        return;
      }
      resultsEl.innerHTML = filtered
        .map(
          (it) => `
          <a href="${it.href}" class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30 transition group">
            <div class="min-w-0">
              <div class="text-sm font-medium text-slate-100 group-hover:text-cyan-300 truncate">${it.title}</div>
              <div class="text-xs text-slate-500 truncate">${it.sub}</div>
            </div>
            <span class="font-mono text-[10px] px-2 py-0.5 rounded-md bg-slate-800/90 text-cyan-300 border border-slate-700 shrink-0">${it.type}</span>
          </a>
        `
        )
        .join('');
    }

    function openCmd() {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      input.value = '';
      drawResults('');
      setTimeout(() => input.focus(), 40);
    }

    function closeCmd() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.getElementById('cmd-open-btn')?.addEventListener('click', openCmd);
    document.getElementById('cmd-open-btn-mobile')?.addEventListener('click', openCmd);
    document.getElementById('cmd-close-btn')?.addEventListener('click', closeCmd);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCmd();
    });
    input.addEventListener('input', (e) => drawResults(e.target.value));
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        modal.classList.contains('hidden') ? openCmd() : closeCmd();
      } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeCmd();
      }
    });
  }

  function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      const isHidden = menu.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(!isHidden));
      iconOpen?.classList.toggle('hidden', !isHidden);
      iconClose?.classList.toggle('hidden', isHidden);
    });
  }

  function setupToastAndNewsletter() {
    const toastWrap = document.createElement('div');
    toastWrap.id = 'toast-container';
    toastWrap.className = 'fixed bottom-5 right-5 z-[110] flex flex-col gap-2 max-w-sm pointer-events-none';
    document.body.appendChild(toastWrap);

    window.showToast = function (title, message, tone = 'cyan') {
      const colors = {
        cyan: 'border-cyan-500/40 text-cyan-300',
        emerald: 'border-emerald-500/40 text-emerald-300',
        amber: 'border-amber-500/40 text-amber-300',
      };
      const el = document.createElement('div');
      el.className = `pointer-events-auto rounded-2xl bg-[#0b1224]/95 backdrop-blur-xl border ${colors[tone] || colors.cyan} px-4 py-3.5 shadow-2xl transition-all duration-300 translate-y-2 opacity-0`;
      el.innerHTML = `
        <div class="text-xs font-mono uppercase tracking-wider">${title}</div>
        <div class="text-sm text-slate-200 mt-0.5">${message}</div>
      `;
      toastWrap.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.remove('translate-y-2', 'opacity-0');
      });
      setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => el.remove(), 300);
      }, 4000);
    };

    const newsletterForm = document.getElementById('footer-newsletter-form');
    newsletterForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value) {
        window.showToast('DISPATCH SUBSCRIBED', `Confirmed for ${input.value}. Welcome to Silva Indusstry Labs.`, 'emerald');
        input.value = '';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    renderCommandPalette();
    setupMobileMenu();
    setupToastAndNewsletter();
  });
})();
