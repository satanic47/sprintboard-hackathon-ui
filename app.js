// Core pure logic exported for browser + automated Node tests

export const DEFAULT_PROJECTS = [
  {
    id: 'second-earth',
    title: 'Second Earth Exoplanet Shortlist',
    event: 'Power BI DataViz World Champs 2027',
    deadline: '2026-12-11',
    status: 'ready',
    repoUrl: 'https://github.com/satanic47/second-earth-dataviz',
    demoUrl: 'https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/find-us-a-second-earth-exoplanet-census-ranked-shortlist--uncertainty-audit/5465981',
    summary: 'Ranks 18 non-controversial rocky habitable-zone exoplanets from 6,470 worlds with explicit uncertainty bounds.',
  },
  {
    id: 'sprintboard-ui',
    title: 'SprintBoard Hackathon Readiness',
    event: 'HackIndia UI/UX Skill',
    deadline: '2026-12-20',
    status: 'needs-fix',
    repoUrl: 'https://github.com/satanic47/sprintboard-hackathon-ui',
    demoUrl: '',
    summary: 'Three-screen hackathon tracker demonstrating hierarchy, spacing, accessible contrast, and actionable error states.',
  },
  {
    id: 'finguard-lakehouse',
    title: 'FinGuard Agentic Lakehouse',
    event: 'Microsoft Fabric Data Days',
    deadline: '2026-12-18',
    status: 'draft',
    repoUrl: '',
    demoUrl: '',
    summary: 'Real-time financial anomaly pipeline with Delta Lake tables and automated triage alerts.',
  },
];

export const UI_CHECKLIST_ITEMS = [
  'Visual hierarchy: Each screen has one clear primary action and passes the 5-second read test.',
  'Spacing & alignment: Consistent 8px/16px/24px spacing scale with aligned cards and inputs.',
  'Readable typography: 28px page titles, 20px headings, 16px body text, and 1.5 line height.',
  'Accessible contrast: Text and primary buttons meet >= 4.5:1 WCAG AA contrast.',
  'Empty states: Blank lists explain why nothing is shown and offer a clear next action.',
  'Error states: Inline validation explains what went wrong and how to fix it.',
  'Clear UI copy: Short, action-oriented labels on every button, input, and helper hint.',
];

export function isValidHex(hex) {
  return /^#[0-9A-Fa-f]{6}$/.test(String(hex).trim());
}

export function hexToRgb(hex) {
  const clean = hex.trim().slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function relativeLuminance({ r, g, b }) {
  const toLinear = (channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function calculateContrastRatio(fgHex, bgHex) {
  if (!isValidHex(fgHex) || !isValidHex(bgHex)) {
    throw new Error('Enter two 6-digit hex colors such as #0F172A and #FFFFFF.');
  }
  const l1 = relativeLuminance(hexToRgb(fgHex));
  const l2 = relativeLuminance(hexToRgb(bgHex));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function validateSubmission(fields) {
  const errors = {};
  const title = (fields.title || '').trim();
  const event = (fields.event || '').trim();
  const repoUrl = (fields.repoUrl || '').trim();
  const demoUrl = (fields.demoUrl || '').trim();
  const summary = (fields.summary || '').trim();

  if (title.length < 4 || title.length > 60) {
    errors.title = 'Enter a project title between 4 and 60 characters so judges can scan it quickly.';
  }

  if (event.length < 3) {
    errors.event = 'Enter the hackathon or skill name (at least 3 characters).';
  }

  if (!/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(repoUrl)) {
    errors.repoUrl = 'Enter a valid public GitHub URL like https://github.com/username/project-name.';
  }

  if (demoUrl && !/^https:\/\/.+/.test(demoUrl)) {
    errors.demoUrl = 'Demo URL must start with https:// (or leave it blank for a draft).';
  }

  if (summary.length < 20) {
    errors.summary = 'Write at least 20 characters explaining who uses the app and what problem it solves.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// Browser initialization
if (typeof document !== 'undefined') {
  const STORAGE_KEY = 'sprintboard_projects_v1';
  const CHECKLIST_KEY = 'sprintboard_checklist_v1';

  let projects = loadProjects();
  let checklistState = loadChecklist();
  let forceEmptyDemo = false;

  const screens = {
    overview: document.getElementById('screen-overview'),
    submit: document.getElementById('screen-submit'),
    audit: document.getElementById('screen-audit'),
  };
  const navButtons = Array.from(document.querySelectorAll('.nav-btn'));

  function loadProjects() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [...DEFAULT_PROJECTS];
    } catch {
      return [...DEFAULT_PROJECTS];
    }
  }

  function saveProjects() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function loadChecklist() {
    try {
      const saved = localStorage.getItem(CHECKLIST_KEY);
      return saved ? JSON.parse(saved) : UI_CHECKLIST_ITEMS.map(() => true);
    } catch {
      return UI_CHECKLIST_ITEMS.map(() => true);
    }
  }

  function switchScreen(target) {
    Object.entries(screens).forEach(([key, el]) => {
      el.hidden = key !== target;
    });
    navButtons.forEach((btn) => {
      const active = btn.dataset.screen === target;
      btn.classList.toggle('is-active', active);
      if (active) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchScreen(btn.dataset.screen));
  });

  document.getElementById('btn-new-submission').addEventListener('click', () => switchScreen('submit'));
  document.getElementById('btn-empty-cta').addEventListener('click', () => switchScreen('submit'));
  document.getElementById('btn-go-overview').addEventListener('click', () => switchScreen('overview'));

  // Overview rendering
  const searchInput = document.getElementById('search-input');
  const statusFilter = document.getElementById('status-filter');
  const listEl = document.getElementById('hackathon-list');
  const emptyEl = document.getElementById('overview-empty');
  const emptyTitleEl = document.getElementById('empty-title');
  const emptyBodyEl = document.getElementById('empty-body');
  const errorEl = document.getElementById('overview-error');

  function statusBadgeLabel(status) {
    if (status === 'ready') return 'Ready to submit';
    if (status === 'needs-fix') return 'Needs attention';
    return 'Draft';
  }

  function renderOverview() {
    document.getElementById('kpi-total').textContent = String(projects.length);
    document.getElementById('kpi-ready').textContent = String(projects.filter((p) => p.status === 'ready').length);
    document.getElementById('kpi-attention').textContent = String(projects.filter((p) => p.status !== 'ready').length);

    const query = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;

    const visible = forceEmptyDemo
      ? []
      : projects.filter((p) => {
          const matchesQuery =
            !query ||
            p.title.toLowerCase().includes(query) ||
            p.event.toLowerCase().includes(query) ||
            p.summary.toLowerCase().includes(query);
          const matchesStatus = status === 'all' || p.status === status;
          return matchesQuery && matchesStatus;
        });

    listEl.innerHTML = '';

    if (visible.length === 0) {
      emptyEl.hidden = false;
      if (forceEmptyDemo || projects.length === 0) {
        emptyTitleEl.textContent = 'No hackathons tracked yet';
        emptyBodyEl.textContent =
          'Start a new submission to track your GitHub repository, live demo link, and UI/UX readiness.';
      } else {
        emptyTitleEl.textContent = 'No hackathons match your search or filter';
        emptyBodyEl.textContent =
          'Clear your search text or switch Status back to "All statuses" to see your saved projects.';
      }
      return;
    }

    emptyEl.hidden = true;
    visible.forEach((proj) => {
      const card = document.createElement('article');
      card.className = 'card project-card';
      card.setAttribute('role', 'listitem');

      const main = document.createElement('div');
      main.className = 'project-main';

      const header = document.createElement('div');
      header.className = 'project-header';

      const title = document.createElement('h2');
      title.className = 'project-title';
      title.textContent = proj.title;

      const badge = document.createElement('span');
      badge.className = `badge badge-${proj.status}`;
      badge.textContent = statusBadgeLabel(proj.status);

      header.append(title, badge);

      const meta = document.createElement('p');
      meta.className = 'project-meta';
      meta.textContent = `${proj.event} · Target date: ${proj.deadline || 'Flexible'}`;

      const summary = document.createElement('p');
      summary.className = 'project-summary';
      summary.textContent = proj.summary;

      const links = document.createElement('div');
      links.className = 'project-links';
      if (proj.repoUrl) {
        const a = document.createElement('a');
        a.href = proj.repoUrl;
        a.target = '_blank';
        a.rel = 'noreferrer';
        a.textContent = 'Open GitHub Repository';
        links.appendChild(a);
      } else {
        const missing = document.createElement('span');
        missing.className = 'field-error';
        missing.textContent = 'Missing public GitHub repo URL';
        links.appendChild(missing);
      }
      if (proj.demoUrl) {
        const d = document.createElement('a');
        d.href = proj.demoUrl;
        d.target = '_blank';
        d.rel = 'noreferrer';
        d.textContent = 'Open Live Demo';
        links.appendChild(d);
      }

      main.append(header, meta, summary, links);

      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'btn btn-secondary';
      actionBtn.textContent = proj.status === 'ready' ? 'Review Details' : 'Fix Missing Fields';
      actionBtn.addEventListener('click', () => {
        document.getElementById('proj-title').value = proj.title;
        document.getElementById('proj-event').value = proj.event;
        document.getElementById('proj-repo').value = proj.repoUrl;
        document.getElementById('proj-demo').value = proj.demoUrl;
        document.getElementById('proj-summary').value = proj.summary;
        switchScreen('submit');
      });

      card.append(main, actionBtn);
      listEl.appendChild(card);
    });
  }

  searchInput.addEventListener('input', renderOverview);
  statusFilter.addEventListener('change', renderOverview);

  document.getElementById('btn-toggle-empty').addEventListener('click', (e) => {
    forceEmptyDemo = !forceEmptyDemo;
    e.currentTarget.textContent = forceEmptyDemo ? 'Exit Empty State' : 'Preview Empty State';
    renderOverview();
  });

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    forceEmptyDemo = false;
    searchInput.value = '';
    statusFilter.value = 'all';
    document.getElementById('btn-toggle-empty').textContent = 'Preview Empty State';
    projects = [...DEFAULT_PROJECTS];
    saveProjects();
    renderOverview();
  });

  document.getElementById('btn-toggle-error').addEventListener('click', () => {
    errorEl.hidden = !errorEl.hidden;
  });

  document.getElementById('btn-retry-sync').addEventListener('click', () => {
    errorEl.hidden = true;
  });

  // Screen 2: Form validation & submission
  const form = document.getElementById('submission-form');
  const submitSuccess = document.getElementById('submit-success');

  function showFieldErrors(errors) {
    const map = {
      title: ['proj-title', 'proj-title-error'],
      event: ['proj-event', 'proj-event-error'],
      repoUrl: ['proj-repo', 'proj-repo-error'],
      demoUrl: ['proj-demo', 'proj-demo-error'],
      summary: ['proj-summary', 'proj-summary-error'],
    };
    Object.entries(map).forEach(([key, [inputId, errId]]) => {
      const inputEl = document.getElementById(inputId);
      const errEl = document.getElementById(errId);
      if (errors[key]) {
        inputEl.classList.add('is-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
        errEl.textContent = errors[key];
        errEl.hidden = false;
      } else {
        inputEl.classList.remove('is-invalid');
        inputEl.removeAttribute('aria-invalid');
        errEl.textContent = '';
        errEl.hidden = true;
      }
    });
  }

  function readFormFields() {
    return {
      title: document.getElementById('proj-title').value,
      event: document.getElementById('proj-event').value,
      repoUrl: document.getElementById('proj-repo').value,
      demoUrl: document.getElementById('proj-demo').value,
      summary: document.getElementById('proj-summary').value,
    };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = readFormFields();
    const result = validateSubmission(fields);
    showFieldErrors(result.errors);
    if (!result.valid) {
      submitSuccess.hidden = true;
      return;
    }

    projects.unshift({
      id: `proj-${Date.now()}`,
      title: fields.title.trim(),
      event: fields.event.trim(),
      deadline: '2026-12-20',
      status: 'ready',
      repoUrl: fields.repoUrl.trim(),
      demoUrl: fields.demoUrl.trim(),
      summary: fields.summary.trim(),
    });
    forceEmptyDemo = false;
    saveProjects();
    renderOverview();
    submitSuccess.hidden = false;
  });

  document.getElementById('btn-save-draft').addEventListener('click', () => {
    const fields = readFormFields();
    const title = fields.title.trim() || 'Untitled Hackathon Draft';
    projects.unshift({
      id: `draft-${Date.now()}`,
      title,
      event: fields.event.trim() || 'Upcoming Hackathon',
      deadline: 'TBD',
      status: 'draft',
      repoUrl: fields.repoUrl.trim(),
      demoUrl: fields.demoUrl.trim(),
      summary: fields.summary.trim() || 'Draft saved — add a clear 20+ character summary before submitting.',
    });
    forceEmptyDemo = false;
    saveProjects();
    renderOverview();
    switchScreen('overview');
  });

  document.getElementById('btn-fill-sample').addEventListener('click', () => {
    document.getElementById('proj-title').value = 'Accessible Campus Bus Tracker';
    document.getElementById('proj-event').value = 'HackIndia UI/UX Skill';
    document.getElementById('proj-repo').value = 'https://github.com/satanic47/sprintboard-hackathon-ui';
    document.getElementById('proj-demo').value = 'https://satanic47.github.io/sprintboard-hackathon-ui';
    document.getElementById('proj-summary').value =
      'Helps students check live shuttle arrival times with high-contrast cards and clear delay alerts.';
    showFieldErrors({});
  });

  // Screen 3: Contrast checker & checklist
  const fgHex = document.getElementById('fg-hex');
  const bgHex = document.getElementById('bg-hex');
  const fgPicker = document.getElementById('fg-picker');
  const bgPicker = document.getElementById('bg-picker');
  const preview = document.getElementById('contrast-preview');
  const ratioEl = document.getElementById('contrast-ratio');
  const badgeAA = document.getElementById('badge-aa');
  const badgeAAA = document.getElementById('badge-aaa');
  const contrastError = document.getElementById('contrast-error');

  function updateContrast() {
    const fg = fgHex.value.trim();
    const bg = bgHex.value.trim();
    try {
      const ratio = calculateContrastRatio(fg, bg);
      contrastError.hidden = true;
      fgPicker.value = fg;
      bgPicker.value = bg;
      preview.style.color = fg;
      preview.style.backgroundColor = bg;
      ratioEl.textContent = `${ratio.toFixed(2)} : 1`;

      const passAA = ratio >= 4.5;
      const passAAA = ratio >= 7.0;
      badgeAA.className = `badge ${passAA ? 'badge-pass' : 'badge-fail'}`;
      badgeAA.textContent = passAA ? 'WCAG AA Pass (4.5:1)' : 'WCAG AA Fail (< 4.5:1)';
      badgeAAA.className = `badge ${passAAA ? 'badge-pass' : 'badge-fail'}`;
      badgeAAA.textContent = passAAA ? 'WCAG AAA Pass (7.0:1)' : 'WCAG AAA Fail (< 7.0:1)';
    } catch (err) {
      contrastError.textContent = err.message;
      contrastError.hidden = false;
    }
  }

  fgPicker.addEventListener('input', () => {
    fgHex.value = fgPicker.value.toUpperCase();
    updateContrast();
  });
  bgPicker.addEventListener('input', () => {
    bgHex.value = bgPicker.value.toUpperCase();
    updateContrast();
  });
  fgHex.addEventListener('input', updateContrast);
  bgHex.addEventListener('input', updateContrast);

  function renderChecklist() {
    const list = document.getElementById('checklist-items');
    list.innerHTML = '';
    UI_CHECKLIST_ITEMS.forEach((text, idx) => {
      const li = document.createElement('li');
      li.className = 'checklist-item';
      const label = document.createElement('label');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = Boolean(checklistState[idx]);
      cb.addEventListener('change', () => {
        checklistState[idx] = cb.checked;
        try {
          localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklistState));
        } catch {
          // ignore
        }
        updateChecklistProgress();
      });
      const span = document.createElement('span');
      span.textContent = text;
      label.append(cb, span);
      li.appendChild(label);
      list.appendChild(li);
    });
    updateChecklistProgress();
  }

  function updateChecklistProgress() {
    const done = checklistState.filter(Boolean).length;
    document.getElementById('checklist-progress').textContent =
      `${done} of ${UI_CHECKLIST_ITEMS.length} UI/UX checks verified`;
  }

  renderOverview();
  updateContrast();
  renderChecklist();
}
