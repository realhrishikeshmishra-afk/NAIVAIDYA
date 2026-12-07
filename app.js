/**
 * NAIVAIDYA × BELVO — 13-Module 3D Spatial Enterprise Frontend
 */
(function () {
  const SUITES = [
    {
      id: 'operations',
      anchor: 'suite-operations',
      title: 'Operations & People',
      accent: '#e845f5',
      glow: 'rgba(232, 69, 245, 0.24)',
    },
    {
      id: 'revenue',
      anchor: 'suite-revenue',
      title: 'Revenue, Clients & Support',
      accent: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.24)',
    },
    {
      id: 'governance',
      anchor: 'suite-governance',
      title: 'Governance, Legal & Finance',
      accent: '#f472b6',
      glow: 'rgba(244, 114, 182, 0.22)',
    },
    {
      id: 'belvo',
      anchor: 'suite-belvo',
      title: 'Belvo Intelligence Suite',
      accent: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.24)',
    },
  ];

  const MODULES = [
    {
      id: 'hrms',
      name: 'HRMS',
      suite: 'operations',
      status: 'SYNCED',
      icon: '👥',
      externalUrl: 'https://eznxt.com',
      desc: 'End-to-end human resource lifecycle, payroll automation, org topology, and talent analytics.',
      m1Label: 'Headcount',
      m1Val: '1,482',
      m2Label: 'Payroll Run',
      m2Val: '99.8%',
      m3Label: 'Open Roles',
      m3Val: '24',
      features: [
        'Automated multi-state payroll & tax compliance',
        'Interactive org hierarchy & role permissions',
        'Onboarding checklists & performance appraisals',
      ],
      feed: [
        '[12:54:02] Payroll batch #409 verified for 1,482 employees',
        '[12:52:19] Onboarding packet signed: Senior ML Engineer',
        '[12:49:44] Leave policy synced with Attendance Tracker',
      ],
    },
    {
      id: 'offer-letter',
      name: 'OFFER LETTER',
      suite: 'operations',
      status: 'E-SIGN',
      icon: '✉️',
      externalUrl: 'https://visionary-tiramisu-b0ba35.netlify.app',
      externalLabel: 'Open Offer Letter Portal',
      desc: 'Automated candidate offer generation, CTC compensation breakdowns, approval chains, and e-signature tracking.',
      m1Label: 'Issued MTD',
      m1Val: '42',
      m2Label: 'Acceptance',
      m2Val: '91.5%',
      m3Label: 'Pending Sign',
      m3Val: '6',
      features: [
        'Dynamic CTC & equity compensation templates',
        'Multi-level HR & hiring manager approval routing',
        'One-click e-sign handoff into HRMS onboarding',
      ],
      feed: [
        '[13:12:08] Offer #OL-2026-42 accepted: Product Designer',
        '[13:08:45] Compensation slab approved by Finance Lead',
        '[12:59:19] Joining kit auto-queued in HRMS',
      ],
    },
    {
      id: 'attendance-tracker',
      name: 'ATTENDANCE TRACKER',
      suite: 'operations',
      status: 'LIVE GEO',
      icon: '🕒',
      externalUrl: 'https://attendencetracker-hkao7gm8yy8wwpso2mlzzq.streamlit.app/',
      externalLabel: 'Open Attendance Tracker',
      desc: 'Real-time biometric & geo-fenced check-ins, shift rosters, overtime rules, and presence heatmaps.',
      m1Label: 'Present Today',
      m1Val: '96.4%',
      m2Label: 'Active Shifts',
      m2Val: '14',
      m3Label: 'Avg Check-In',
      m3Val: '09:04',
      features: [
        'Geo-fenced mobile & biometric terminal sync',
        'Dynamic shift scheduling & overtime alerts',
        'Instant leave-balance deduction with HRMS',
      ],
      feed: [
        '[12:55:11] Shift-B check-in wave completed (412/418)',
        '[12:51:08] Geo-fence verified: HQ Tower & Remote Hub',
        '[12:47:30] Overtime threshold alert cleared for Ops',
      ],
    },
    {
      id: 'project-management',
      name: 'PROJECT MANAGEMENT',
      suite: 'operations',
      status: 'ACTIVE',
      icon: '📐',
      externalUrl: 'https://eznxt.com',
      desc: '3D sprint boards, critical-path Gantt timelines, workload balancing, and milestone burnups.',
      m1Label: 'Active Sprints',
      m1Val: '38',
      m2Label: 'On-Time Rate',
      m2Val: '94.2%',
      m3Label: 'Deliverables',
      m3Val: '612',
      features: [
        'Critical-path Gantt & dependency auto-rescheduling',
        'Cross-team capacity & sprint velocity forecasting',
        'Automated milestone sign-off linked to Invoicing',
      ],
      feed: [
        '[12:54:50] Sprint 24 burnup reached 88% completion',
        '[12:50:12] Dependency unlocked: Core API v3 Gateway',
        '[12:46:05] Resource load balanced across 6 pods',
      ],
    },
    {
      id: 'task-automater',
      name: 'TASK AUTOMATER',
      suite: 'operations',
      status: '348/MIN',
      icon: '⚡',
      externalUrl: 'https://email-automator-seven.vercel.app',
      externalLabel: 'Open Task Automater',
      desc: 'Event-driven workflow engine connecting triggers, approvals, webhooks, and scheduled bots.',
      m1Label: 'Active Flows',
      m1Val: '194',
      m2Label: 'Runs / Min',
      m2Val: '348',
      m3Label: 'Error Rate',
      m3Val: '0.02%',
      features: [
        'Visual trigger-action pipelines across all 13 modules',
        'Cron schedules, retry policies & dead-letter queues',
        'Zero-code webhook & approval routing',
      ],
      feed: [
        '[12:55:29] Flow #82: Auto-generated Invoice from MOU',
        '[12:54:15] Flow #19: Escalated P1 Help Desk ticket',
        '[12:53:01] Flow #44: Synced Belvo Minutes action items',
      ],
    },
    {
      id: 'crm',
      name: 'CRM',
      suite: 'revenue',
      status: '360° GRAPH',
      icon: '🌐',
      externalUrl: 'https://eznxt.com',
      desc: 'Unified 360° customer intelligence graph, account health scoring, and omnichannel touchpoints.',
      m1Label: 'Accounts',
      m1Val: '4,910',
      m2Label: 'NPS Score',
      m2Val: '74',
      m3Label: 'Retention',
      m3Val: '97.1%',
      features: [
        'Unified timeline of emails, calls, tickets & MOUs',
        'AI churn-risk & expansion propensity scoring',
        'Instant bi-directional sync with Sales & Help Desk',
      ],
      feed: [
        '[12:55:04] Account health upgraded: Apex Logistics (98/100)',
        '[12:51:42] Contact graph enriched for 14 enterprise leads',
        '[12:48:19] Renewal reminder queued 45 days out',
      ],
    },
    {
      id: 'sales',
      name: 'SALES',
      suite: 'revenue',
      status: 'PIPELINE',
      icon: '📈',
      externalUrl: 'https://eznxt.com',
      desc: 'Deal velocity tracking, dynamic quota attainment, CPQ quoting, and AI revenue forecasting.',
      m1Label: 'Pipeline',
      m1Val: '$2.84M',
      m2Label: 'Win Rate',
      m2Val: '31.6%',
      m3Label: 'Avg Cycle',
      m3Val: '18d',
      features: [
        'Stage-weighted revenue forecasting & deal rooms',
        'One-click quote-to-MOU & invoice handoff',
        'Live rep leaderboard & commission calculator',
      ],
      feed: [
        '[12:54:38] Deal closed-won: Horizon FinTech ($145,000)',
        '[12:52:05] Proposal viewed 4x by Northstar VP Ops',
        '[12:49:12] Q4 quota attainment crossed 104%',
      ],
    },
    {
      id: 'help-desk',
      name: 'HELP DESK',
      suite: 'revenue',
      status: 'SLA 99.4%',
      icon: '🎧',
      externalUrl: 'https://eznxt.com',
      desc: 'Omnichannel ticketing, automated SLA countdowns, AI smart triage, and knowledge-base deflection.',
      m1Label: 'Open Tickets',
      m1Val: '47',
      m2Label: 'First Reply',
      m2Val: '1m 42s',
      m3Label: 'CSAT',
      m3Val: '4.92/5',
      features: [
        'AI intent classification & priority SLA routing',
        'Linked asset & CRM customer context sidebar',
        'Self-healing runbooks via Task Automater',
      ],
      feed: [
        '[12:55:18] Ticket #9042 resolved in 3m 10s (SLA met)',
        '[12:53:40] AI triage routed SSO inquiry to Tier-2',
        '[12:50:55] CSAT 5/5 received from Meridian Corp',
      ],
    },
    {
      id: 'asset-tracker',
      name: 'ASSET TRACKER',
      suite: 'revenue',
      status: 'RFID / QR',
      icon: '📦',
      externalUrl: 'https://eznxt.com',
      desc: 'Hardware, license, and facility lifecycle tracking with QR/RFID telemetry and depreciation schedules.',
      m1Label: 'Tracked Assets',
      m1Val: '6,320',
      m2Label: 'Assigned',
      m2Val: '91.5%',
      m3Label: 'Audited',
      m3Val: '100%',
      features: [
        'Instant QR/RFID check-in & employee custody logs',
        'Automated warranty expiry & license renewal alerts',
        'Straight-line & accelerated depreciation ledger',
      ],
      feed: [
        '[12:54:22] MacBook Pro M4 #A-882 assigned to Emp #419',
        '[12:51:30] 18 SaaS seats reclaimed from offboarding',
        '[12:45:11] Warehouse Bay-3 RFID sweep completed',
      ],
    },
    {
      id: 'mou',
      name: 'MOU',
      suite: 'governance',
      status: '3 DRAFTS',
      icon: '📜',
      externalUrl: 'https://belvo-frontend.onrender.com/',
      externalLabel: 'Open MOU Portal',
      desc: 'Smart Memorandum of Understanding drafting, clause redlining, compliance checks, and e-sign audit trails.',
      m1Label: 'Total MOUs',
      m1Val: '3',
      m2Label: 'Portfolio',
      m2Val: '₹1.38L',
      m3Label: 'Awaiting Sign',
      m3Val: '0',
      features: [
        'Clause library with automated legal risk scoring',
        'Cryptographic e-signature & immutable audit log',
        'Auto-triggers billing milestones in Invoice',
      ],
      feed: [
        '[26 Nov] MOU-2026-0003 (Khushi Jain) — ₹20,000.00 • Draft',
        '[11 Nov] MOU-2026-0002 (JKA associates) — ₹1,18,000.00 • Draft',
        '[11 Nov] MOU-2026-0001 (v001) — ₹75.52 • Draft',
      ],
    },
    {
      id: 'invoice',
      name: 'INVOICE',
      suite: 'governance',
      status: '1 OPEN',
      icon: '💳',
      externalUrl: 'https://belvo-invoice.onrender.com',
      externalLabel: 'Open Invoice Portal',
      desc: 'Automated multi-currency billing, GST/VAT compliance, recurring retainers, and instant reconciliation.',
      m1Label: 'Total Billed',
      m1Val: '₹20,000',
      m2Label: 'Outstanding',
      m2Val: '₹10,000',
      m3Label: 'Total Invoices',
      m3Val: '1',
      features: [
        'Milestone & subscription auto-invoicing from MOU/Sales',
        'Multi-currency tax calculation & e-invoice QR',
        'Automated dunning & payment gateway webhooks',
      ],
      feed: [
        '[25 Nov] INV-3855 (Jitender Khushi Associates) — ₹20,000.00 • Pending',
        '[25 Nov] Balance due on INV-3855: ₹10,000.00',
        '[Live] Draft invoices ready for review: 00',
      ],
    },
    {
      id: 'belvo-orbit',
      name: 'BELVO ORBIT',
      suite: 'belvo',
      status: 'CORE BUS',
      icon: '🪐',
      desc: 'The central neural command plane unifying search, cross-module signals, and spatial workspace orchestration.',
      m1Label: 'Connected Apps',
      m1Val: '13 / 13',
      m2Label: 'Sync Latency',
      m2Val: '11 ms',
      m3Label: 'Events / Sec',
      m3Val: '4,210',
      features: [
        'Unified command palette across all 13 enterprise modules',
        'Real-time event bus & cross-domain telemetry graph',
        'Role-aware executive cockpit & anomaly radar',
      ],
      feed: [
        '[12:55:31] All 13 module nodes healthy (11ms mesh latency)',
        '[12:54:00] Cross-suite index refreshed in 42ms',
        '[12:51:18] Executive anomaly scan: 0 critical alerts',
      ],
    },
    {
      id: 'belvo-minutes',
      name: 'BELVO MINUTES',
      suite: 'belvo',
      status: 'AI TRANSCRIBE',
      icon: '🎙️',
      desc: 'Real-time meeting intelligence: speaker diarization, decision logs, and auto-assigned project tasks.',
      m1Label: 'Meetings Today',
      m1Val: '64',
      m2Label: 'Action Items',
      m2Val: '218',
      m3Label: 'Accuracy',
      m3Val: '98.7%',
      features: [
        'Live multi-speaker transcription & summary briefs',
        'One-click task export to Project Management & Task Automater',
        'Searchable decision archive linked to CRM accounts',
      ],
      feed: [
        '[12:54:45] Q4 GTM Sync summarized -> 7 tasks pushed to PM',
        '[12:52:10] Client Discovery call transcript attached to CRM',
        '[12:47:55] Key decision logged: Launch Phase-2 Friday',
      ],
    },
    {
      id: 'belvo-authenticator',
      name: 'BELVO AUTHENTICATOR',
      suite: 'belvo',
      status: 'ZERO TRUST',
      icon: '🛡️',
      desc: 'Hardware-backed MFA, passkey/biometric SSO, adaptive risk policies, and ephemeral session tokens.',
      m1Label: 'Auth Uptime',
      m1Val: '99.99%',
      m2Label: 'Active Tokens',
      m2Val: '3,190',
      m3Label: 'Blocked Threats',
      m3Val: '19',
      features: [
        'FIDO2 passkeys, biometric push & TOTP verification',
        'Device-posture & geo-velocity adaptive access policies',
        'Single sign-on across all 13 Naivaidya & Belvo modules',
      ],
      feed: [
        '[12:55:27] Passkey SSO verified for Finance Admin',
        '[12:53:52] Blocked anomalous login attempt (Geo-mismatch)',
        '[12:50:19] Session keys rotated across 13 microservices',
      ],
    },
  ];

  const suitesContainer = document.getElementById('suites-container');
  const searchInput = document.getElementById('module-search');
  const filterTabs = document.querySelectorAll('.filter-tab');

  const modal = document.getElementById('module-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalFeatures = document.getElementById('modal-features');
  const modalFeed = document.getElementById('modal-feed');
  const modalActionBtn = document.getElementById('modal-action-btn');

  let activeFilter = 'all';
  let searchQuery = '';
  let activeModule = null;

  function renderSuites() {
    suitesContainer.innerHTML = '';
    const q = searchQuery.trim().toLowerCase();

    SUITES.forEach((suite) => {
      if (activeFilter !== 'all' && activeFilter !== suite.id) return;

      const items = MODULES.filter((m) => {
        if (m.suite !== suite.id) return false;
        if (!q) return true;
        return m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
      });

      if (items.length === 0) return;

      const section = document.createElement('section');
      section.className = 'suite-block';
      section.id = suite.anchor;

      section.innerHTML = `
        <div class="suite-header">
          <div class="suite-title-wrap">
            <span class="suite-accent-bar" style="background:${suite.accent};box-shadow:0 0 14px ${suite.accent}"></span>
            <h3 class="suite-title">${suite.title}</h3>
          </div>
          <span class="suite-count">${items.length} MODULE${items.length > 1 ? 'S' : ''}</span>
        </div>
        <div class="modules-grid"></div>
      `;

      const grid = section.querySelector('.modules-grid');
      items.forEach((mod) => {
        const card = document.createElement('article');
        card.className = 'module-card';
        card.id = `mod-${mod.id}`;
        card.tabIndex = 0;
        card.style.setProperty('--card-accent', suite.accent);
        card.style.setProperty('--card-glow', suite.glow);

        card.innerHTML = `
          <div>
            <div class="card-top">
              <div class="card-icon" aria-hidden="true">${mod.icon}</div>
              <span class="card-status">${mod.status}</span>
            </div>
            <h4 class="card-title" style="margin-top:16px">${mod.name}</h4>
            <p class="card-desc">${mod.desc}</p>
          </div>
          <div>
            <div class="card-metrics-row" style="margin-bottom:14px">
              <div>
                <span class="mini-metric-label">${mod.m1Label}</span>
                <span class="mini-metric-val">${mod.m1Val}</span>
              </div>
              <div>
                <span class="mini-metric-label">${mod.m2Label}</span>
                <span class="mini-metric-val">${mod.m2Val}</span>
              </div>
            </div>
            <div class="card-footer">
              <span>${mod.externalUrl ? (mod.externalLabel || 'Open EZNXT.COM') : 'Inspect 3D Workspace'}</span>
              <span aria-hidden="true">${mod.externalUrl ? '↗' : '→'}</span>
            </div>
          </div>
        `;

        attach3DTilt(card);
        const activateCard = () => {
          if (mod.externalUrl) {
            window.open(mod.externalUrl, '_blank', 'noopener,noreferrer');
          } else {
            openModal(mod, suite);
          }
        };
        card.addEventListener('click', activateCard);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activateCard();
          }
        });

        grid.appendChild(card);
      });

      suitesContainer.appendChild(section);
    });
  }

  // Realistic 3D Cursor Tilt & Specular Glare
  function attach3DTilt(card) {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const rotY = (px - 0.5) * 12;
      const rotX = (0.5 - py) * 12;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  }

  function openModal(mod, suite) {
    activeModule = mod;
    modalBadge.textContent = `${suite.title.toUpperCase()} • ${mod.status}`;
    modalBadge.style.borderColor = suite.accent;
    modalTitle.textContent = `${mod.icon} ${mod.name}`;
    modalDesc.textContent = mod.desc;

    modalMetrics.innerHTML = `
      <div class="modal-metric-box">
        <span class="mini-metric-label">${mod.m1Label}</span>
        <span class="mini-metric-val">${mod.m1Val}</span>
      </div>
      <div class="modal-metric-box">
        <span class="mini-metric-label">${mod.m2Label}</span>
        <span class="mini-metric-val">${mod.m2Val}</span>
      </div>
      <div class="modal-metric-box">
        <span class="mini-metric-label">${mod.m3Label}</span>
        <span class="mini-metric-val">${mod.m3Val}</span>
      </div>
    `;

    modalFeatures.innerHTML = mod.features.map((f) => `<li>${f}</li>`).join('');
    modalFeed.innerHTML = mod.feed.map((item) => `<li>${item}</li>`).join('');
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
    activeModule = null;
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  modalActionBtn.addEventListener('click', () => {
    if (!activeModule) return;
    const now = new Date().toTimeString().slice(0, 8);
    const li = document.createElement('li');
    li.textContent = `[${now}] Live Orbit sync completed for ${activeModule.name}`;
    modalFeed.prepend(li);
    if (modalFeed.children.length > 5) modalFeed.lastElementChild.remove();
  });

  function setFilter(filterId) {
    activeFilter = filterId;
    filterTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.filter === filterId);
    });
    renderSuites();
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => setFilter(tab.dataset.filter));
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderSuites();
  });

  document.getElementById('launch-orbit-btn').addEventListener('click', () => {
    const orbit = MODULES.find((m) => m.id === 'belvo-orbit');
    const suite = SUITES.find((s) => s.id === 'belvo');
    openModal(orbit, suite);
  });

  renderSuites();
})();
