(function () {
  // 1. Scroll Reveal Observer
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    // Fallback safety so elements already in viewport always show
    setTimeout(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) el.classList.add('visible');
      });
    }, 250);
  }

  // 2. Animated Metric Counters
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      const decimals = (el.getAttribute('data-count').split('.')[1] || '').length;
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = (target * eased).toFixed(decimals);
        el.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => obs.observe(c));
  }

  // 3. Interactive Neural-Mesh Canvas (Hero Background)
  function initNeuralCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let mouse = { x: width * 0.5, y: height * 0.4, active: false };

    const count = Math.min(64, Math.max(28, Math.floor((width * height) / 22000)));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.2,
      hue: Math.random() > 0.35 ? '#22d3ee' : '#a78bfa',
    }));

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);

    canvas.parentElement?.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });
    canvas.parentElement?.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    function frame() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            n.x += (dx / dist) * 0.25;
            n.y += (dy / dist) * 0.25;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 135) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - d / 135) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.hue;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    frame();
  }

  // 4. Home Page: Interactive Division Switcher + Grid + Featured Projects
  function initHomePage() {
    const data = window.SILVA_DATA;
    if (!data) return;

    const divisionsGrid = document.getElementById('home-divisions-grid');
    if (divisionsGrid) {
      divisionsGrid.innerHTML = data.divisions
        .map(
          (d) => `
          <a href="services.html#${d.id}" class="glass-card card-lift rounded-2xl p-6 flex flex-col justify-between group reveal">
            <div>
              <div class="flex items-center justify-between mb-5">
                <span class="w-12 h-12 rounded-xl border ${d.badgeColor} flex items-center justify-center group-hover:scale-105 transition">
                  ${d.iconSvg}
                </span>
                <span class="font-mono text-xs text-slate-500">${d.code}</span>
              </div>
              <h3 class="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition">${d.name}</h3>
              <p class="text-sm text-slate-400 mt-2.5 leading-relaxed">${d.tagline}</p>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <div class="flex flex-wrap gap-1.5">
                ${d.stack
                  .slice(0, 3)
                  .map((s) => `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900/90 text-slate-300 border border-slate-800">${s}</span>`)
                  .join('')}
              </div>
              <span class="text-cyan-400 text-xs font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition">
                Explore &rarr;
              </span>
            </div>
          </a>
        `
        )
        .join('');
    }

    // Interactive Division Console Tabs on Home
    const tabBtns = document.getElementById('home-console-tabs');
    const tabBody = document.getElementById('home-console-body');
    if (tabBtns && tabBody) {
      let activeId = data.divisions[0].id;

      function renderConsole() {
        tabBtns.innerHTML = data.divisions
          .map((d) => {
            const on = d.id === activeId;
            return `<button type="button" data-div="${d.id}" class="px-3.5 py-2 rounded-xl text-xs font-mono transition border ${
              on
                ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200 shadow-lg shadow-cyan-500/10'
                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }">${d.shortName}</button>`;
          })
          .join('');

        const div = data.divisions.find((d) => d.id === activeId);
        tabBody.innerHTML = `
          <div class="grid lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-7 space-y-4">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono ${div.badgeColor}">
                <span>${div.code}</span> • <span>${div.name}</span>
              </div>
              <h3 class="font-display text-2xl sm:text-3xl font-bold text-white">${div.tagline}</h3>
              <p class="text-sm text-slate-300 leading-relaxed">${div.description}</p>
              <ul class="grid sm:grid-cols-2 gap-2.5 pt-2">
                ${div.capabilities
                  .map(
                    (c) => `<li class="flex items-start gap-2 text-xs text-slate-300">
                      <span class="text-cyan-400 mt-0.5">&#10003;</span>
                      <span>${c}</span>
                    </li>`
                  )
                  .join('')}
              </ul>
            </div>
            <div class="lg:col-span-5 space-y-3">
              <div class="rounded-2xl bg-[#050914] border border-slate-800 p-5 space-y-4">
                <div class="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>TELEMETRY BENCHMARKS</span>
                  <span class="text-emerald-400">VERIFIED</span>
                </div>
                <div class="grid grid-cols-3 gap-2.5">
                  ${div.metrics
                    .map(
                      (m) => `<div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                        <div class="font-display text-sm sm:text-base font-bold text-white">${m.value}</div>
                        <div class="text-[10px] text-slate-400 mt-0.5">${m.label}</div>
                      </div>`
                    )
                    .join('')}
                </div>
                <div class="pt-2 border-t border-slate-800/80">
                  <div class="text-[11px] font-mono text-slate-500 mb-2">PRIMARY STACK</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${div.stack
                      .map((s) => `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/90 text-cyan-200 border border-slate-700/70">${s}</span>`)
                      .join('')}
                  </div>
                </div>
                <a href="services.html#${div.id}" class="block text-center w-full py-2.5 rounded-xl text-xs font-semibold text-white btn-primary-glow">
                  Inspect ${div.shortName} Architecture
                </a>
              </div>
            </div>
          </div>
        `;

        tabBtns.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeId = btn.getAttribute('data-div');
            renderConsole();
          });
        });
      }
      renderConsole();
    }

    // Featured Projects on Home
    const homeProjects = document.getElementById('home-projects-grid');
    if (homeProjects) {
      homeProjects.innerHTML = data.projects
        .slice(0, 3)
        .map(
          (p) => `
          <div class="glass-card card-lift rounded-2xl p-6 flex flex-col justify-between reveal">
            <div>
              <div class="flex items-center justify-between gap-2 mb-4">
                <span class="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">${p.divisionLabel}</span>
                <span class="text-xs font-mono text-emerald-400">${p.impact}</span>
              </div>
              <h3 class="font-display text-xl font-bold text-white">${p.title}</h3>
              <p class="text-sm text-slate-400 mt-2 leading-relaxed">${p.summary}</p>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span class="text-xs text-slate-500">${p.client}</span>
              <a href="projects.html#${p.id}" class="text-xs font-semibold text-cyan-300 hover:text-cyan-200">Case Study &rarr;</a>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  // 5. Services Page: Full 6-Division Blueprint + Stack Estimator
  function initServicesPage() {
    const container = document.getElementById('services-divisions-list');
    const quickJump = document.getElementById('services-quick-nav');
    const data = window.SILVA_DATA;
    if (!container || !data) return;

    if (quickJump) {
      quickJump.innerHTML = data.divisions
        .map(
          (d) => `<a href="#${d.id}" class="px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-400/50 text-xs font-mono text-slate-300 hover:text-cyan-300 transition">${d.code}: ${d.shortName}</a>`
        )
        .join('');
    }

    container.innerHTML = data.divisions
      .map(
        (d, idx) => `
        <section id="${d.id}" class="scroll-mt-28 glass-card rounded-3xl p-6 sm:p-10 reveal">
          <div class="grid lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-7 space-y-5">
              <div class="flex flex-wrap items-center gap-3">
                <span class="w-12 h-12 rounded-2xl border ${d.badgeColor} flex items-center justify-center">${d.iconSvg}</span>
                <div>
                  <div class="font-mono text-xs text-slate-400">${d.code} • DIVISION 0${idx + 1}</div>
                  <h2 class="font-display text-2xl sm:text-3xl font-bold text-white">${d.name}</h2>
                </div>
              </div>
              <p class="text-base text-cyan-200/90 font-medium">${d.tagline}</p>
              <p class="text-sm text-slate-300 leading-relaxed">${d.description}</p>
              <div>
                <h3 class="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">Core Engineering Capabilities</h3>
                <div class="grid sm:grid-cols-2 gap-3">
                  ${d.capabilities
                    .map(
                      (cap) => `<div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/90 text-xs text-slate-200 flex items-start gap-2.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
                        <span>${cap}</span>
                      </div>`
                    )
                    .join('')}
                </div>
              </div>
            </div>

            <div class="lg:col-span-5 space-y-4">
              <div class="rounded-2xl bg-[#050914] border border-slate-800 p-6 space-y-5">
                <div class="font-mono text-xs text-slate-400 uppercase tracking-wider">Performance Benchmarks</div>
                <div class="space-y-2.5">
                  ${d.metrics
                    .map(
                      (m) => `<div class="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
                        <span class="text-xs text-slate-400">${m.label}</span>
                        <span class="font-mono text-sm font-bold text-cyan-300">${m.value}</span>
                      </div>`
                    )
                    .join('')}
                </div>
                <div>
                  <div class="font-mono text-xs text-slate-400 uppercase tracking-wider mb-2">Technology Stack</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${d.stack
                      .map((s) => `<span class="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 text-slate-200 border border-slate-700/70">${s}</span>`)
                      .join('')}
                  </div>
                </div>
                <div class="p-3.5 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-xs text-slate-300">
                  <span class="font-mono text-cyan-300 block mb-1">DELIVERABLE PACKAGE</span>
                  ${d.deliverable}
                </div>
                <a href="contact.html?division=${d.id}" class="block text-center w-full py-3 rounded-xl text-sm font-semibold text-white btn-primary-glow">
                  Request ${d.shortName} Scoping
                </a>
              </div>
            </div>
          </div>
        </section>
      `
      )
      .join('');
  }

  // 6. Projects Page: Filter + Modal Case Study Viewer
  function initProjectsPage() {
    const grid = document.getElementById('projects-grid');
    const filters = document.getElementById('projects-filters');
    const modal = document.getElementById('project-modal');
    const data = window.SILVA_DATA;
    if (!grid || !filters || !data) return;

    let currentFilter = 'all';
    const filterTabs = [{ id: 'all', label: 'All Divisions' }, ...data.divisions.map((d) => ({ id: d.id, label: d.shortName }))];

    function openProjectModal(projectId) {
      const p = data.projects.find((item) => item.id === projectId);
      if (!p || !modal) return;
      document.getElementById('pm-badge').textContent = `${p.divisionLabel} • ${p.year}`;
      document.getElementById('pm-title').textContent = p.title;
      document.getElementById('pm-client').textContent = `Client: ${p.client}`;
      document.getElementById('pm-summary').textContent = p.summary;
      document.getElementById('pm-challenge').textContent = p.challenge;
      document.getElementById('pm-solution').textContent = p.solution;
      document.getElementById('pm-metrics').innerHTML = p.metrics
        .map((m) => `<li class="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-300">${m}</li>`)
        .join('');
      document.getElementById('pm-stack').innerHTML = p.stack
        .map((s) => `<span class="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-mono text-cyan-200 border border-slate-700">${s}</span>`)
        .join('');
      document.getElementById('pm-cta').setAttribute('href', `contact.html?division=${p.division}`);

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeProjectModal() {
      modal?.classList.add('hidden');
      modal?.classList.remove('flex');
    }

    document.getElementById('pm-close')?.addEventListener('click', closeProjectModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });

    function render() {
      filters.innerHTML = filterTabs
        .map((tab) => {
          const active = tab.id === currentFilter;
          return `<button type="button" data-filter="${tab.id}" class="px-4 py-2 rounded-xl text-xs font-mono transition border ${
            active
              ? 'bg-cyan-500/15 border-cyan-400 text-cyan-200'
              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
          }">${tab.label}</button>`;
        })
        .join('');

      const list = currentFilter === 'all' ? data.projects : data.projects.filter((p) => p.division === currentFilter);
      grid.innerHTML = list
        .map(
          (p) => `
          <article id="${p.id}" class="glass-card card-lift rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-4">
                <span class="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">${p.divisionLabel}</span>
                <span class="text-xs font-mono text-emerald-400">${p.impact}</span>
              </div>
              <h3 class="font-display text-xl font-bold text-white">${p.title}</h3>
              <p class="text-xs font-mono text-slate-500 mt-1">${p.client} • ${p.year}</p>
              <p class="text-sm text-slate-300 mt-3 leading-relaxed">${p.summary}</p>
              <div class="flex flex-wrap gap-1.5 mt-4">
                ${p.stack.map((s) => `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">${s}</span>`).join('')}
              </div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span class="text-xs text-slate-400">${p.metrics[0]}</span>
              <button type="button" data-open-project="${p.id}" class="text-xs font-semibold text-cyan-300 hover:text-cyan-200">
                Inspect Architecture &rarr;
              </button>
            </div>
          </article>
        `
        )
        .join('');

      filters.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentFilter = btn.getAttribute('data-filter');
          render();
        });
      });

      grid.querySelectorAll('[data-open-project]').forEach((btn) => {
        btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-open-project')));
      });
    }

    render();

    if (window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      if (data.projects.some((p) => p.id === targetId)) {
        setTimeout(() => openProjectModal(targetId), 200);
      }
    }
  }

  // 7. Careers Page: Filter + Quick Application Modal
  function initCareersPage() {
    const listEl = document.getElementById('careers-list');
    const filterEl = document.getElementById('careers-filters');
    const modal = document.getElementById('apply-modal');
    const form = document.getElementById('apply-form');
    const data = window.SILVA_DATA;
    if (!listEl || !filterEl || !data) return;

    let current = 'all';
    const tabs = [{ id: 'all', label: 'All Roles' }, ...data.divisions.map((d) => ({ id: d.id, label: d.shortName }))];

    function render() {
      filterEl.innerHTML = tabs
        .map((t) => {
          const active = t.id === current;
          return `<button type="button" data-role-filter="${t.id}" class="px-3.5 py-2 rounded-xl text-xs font-mono border transition ${
            active ? 'bg-cyan-500/15 border-cyan-400 text-cyan-200' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
          }">${t.label}</button>`;
        })
        .join('');

      const roles = current === 'all' ? data.careers : data.careers.filter((r) => r.division === current);
      listEl.innerHTML = roles
        .map(
          (r) => `
          <div class="glass-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">${r.divisionLabel}</span>
                <span class="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">${r.level}</span>
                <span class="text-xs text-slate-400 font-mono">${r.location}</span>
              </div>
              <h3 class="font-display text-xl font-bold text-white">${r.title}</h3>
              <p class="text-sm text-slate-400 max-w-2xl">${r.summary}</p>
            </div>
            <button type="button" data-apply-role="${r.title}" class="px-5 py-2.5 rounded-xl text-xs font-semibold text-white btn-primary-glow shrink-0">
              Apply Now
            </button>
          </div>
        `
        )
        .join('');

      filterEl.querySelectorAll('button').forEach((b) =>
        b.addEventListener('click', () => {
          current = b.getAttribute('data-role-filter');
          render();
        })
      );

      listEl.querySelectorAll('[data-apply-role]').forEach((b) =>
        b.addEventListener('click', () => {
          document.getElementById('apply-role-title').textContent = b.getAttribute('data-apply-role');
          modal?.classList.remove('hidden');
          modal?.classList.add('flex');
        })
      );
    }

    render();

    document.getElementById('apply-close')?.addEventListener('click', () => {
      modal?.classList.add('hidden');
      modal?.classList.remove('flex');
    });
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const role = document.getElementById('apply-role-title').textContent;
      modal?.classList.add('hidden');
      modal?.classList.remove('flex');
      form.reset();
      window.showToast('APPLICATION TRANSMITTED', `Your dossier for ${role} has been routed to Silva Indusstry Talent Ops.`, 'emerald');
    });
  }

  // 8. Contact Page: Interactive Division Selector + FAQ Accordion + Form
  function initContactPage() {
    const data = window.SILVA_DATA;
    const selector = document.getElementById('contact-division-chips');
    const faqList = document.getElementById('contact-faq-list');
    const form = document.getElementById('contact-project-form');
    if (!data) return;

    if (selector) {
      const params = new URLSearchParams(window.location.search);
      const preselected = params.get('division');
      const selected = new Set(preselected ? [preselected] : ['software']);

      function renderChips() {
        selector.innerHTML = data.divisions
          .map((d) => {
            const on = selected.has(d.id);
            return `<button type="button" data-chip="${d.id}" class="px-3.5 py-2 rounded-xl text-xs font-mono border transition ${
              on
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-white'
            }">${on ? '&#10003; ' : '+ '}${d.shortName}</button>`;
          })
          .join('');
        selector.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-chip');
            if (selected.has(id) && selected.size > 1) selected.delete(id);
            else selected.add(id);
            renderChips();
          });
        });
      }
      renderChips();

      form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const names = Array.from(selected)
          .map((id) => data.divisions.find((d) => d.id === id)?.shortName)
          .filter(Boolean)
          .join(', ');
        form.reset();
        window.showToast('PROJECT BRIEF RECEIVED', `Scoping brief routed to [${names}] engineering leads. Response within 24h.`, 'emerald');
      });
    }

    if (faqList) {
      faqList.innerHTML = data.faqs
        .map(
          (f, idx) => `
          <div class="glass-card rounded-2xl overflow-hidden">
            <button type="button" class="faq-toggle w-full px-6 py-4 text-left flex items-center justify-between gap-4" aria-expanded="${idx === 0}">
              <span class="font-display font-semibold text-sm sm:text-base text-white">${f.q}</span>
              <span class="faq-icon text-cyan-400 font-mono text-lg shrink-0">${idx === 0 ? '−' : '+'}</span>
            </button>
            <div class="faq-panel px-6 pb-5 text-sm text-slate-400 leading-relaxed ${idx === 0 ? '' : 'hidden'}">${f.a}</div>
          </div>
        `
        )
        .join('');

      faqList.querySelectorAll('.faq-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          const panel = btn.nextElementSibling;
          const icon = btn.querySelector('.faq-icon');
          const willOpen = panel.classList.contains('hidden');
          panel.classList.toggle('hidden');
          btn.setAttribute('aria-expanded', String(willOpen));
          icon.textContent = willOpen ? '−' : '+';
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNeuralCanvas();
    initHomePage();
    initServicesPage();
    initProjectsPage();
    initCareersPage();
    initContactPage();
    initReveals();
    initCounters();
  });
})();
