(function () {
  'use strict';

  const entries = [
    { id: 'ES-001', name: 'No S Diet', type: 'Standalone System', firstMention: '2006-08-30 · No S Diet Overview', summary: 'A simple eating system built around three everyday constraints: no snacks, no sweets, no seconds, except on days that start with S.', tags: ['food', 'core system', 'moderation', 's-days'] },
    { id: 'ES-002', name: 'Shovelglove', type: 'Standalone System', firstMention: '2006-09-13 · Shovelglove Sledgehammer Workout Overview', summary: 'A deliberately ordinary strength-and-conditioning practice using a sledgehammer and brief, habit-friendly sessions.', tags: ['exercise', 'core system', '14 minutes', 'physical'] },
    { id: 'ES-003', name: 'Urban Ranger', type: 'Standalone System', firstMention: '2006-09-27 · Urban Ranger', summary: 'A walking-focused fitness system that treats mileage as built-in transportation and daily life rather than special athletic performance.', tags: ['walking', 'exercise', 'transport', 'body'] },
    { id: 'ES-004', name: 'Weekend Luddite', type: 'Standalone System', firstMention: '2006-10-05 · Weekend Luddite', summary: 'A bounded tech-sabbath system that reserves weekends for lower-screen, higher-presence living.', tags: ['digital life', 'weekend', 'attention', 'sabbath'] },
    { id: 'ES-005', name: 'Glass Ceiling', type: 'Pattern/Principle/Component', firstMention: '2006-10-11 · Glass Ceiling', summary: 'A self-imposed upper limit that prevents excess while staying transparent enough to preserve autonomy and judgment.', tags: ['limits', 'moderation', 'guardrail', 'behavior design'] },
    { id: 'ES-006', name: 'Habit Traffic Light', type: 'Pattern/Principle/Component', firstMention: '2006-11-02 · Habit Tracking with the Habit Traffic Light', summary: 'A red-yellow-green framing for tracking habits without pretending all progress is binary.', tags: ['tracking', 'feedback', 'habitcal', 'compliance'] },
    { id: 'ES-007', name: 'Negative Tracking', type: 'Pattern/Principle/Component', firstMention: '2006-11-09 · 21 days and Negative Tracking', summary: 'Tracking failures or exceptions instead of every success, so records stay lightweight and psychologically tolerable.', tags: ['tracking', 'exceptions', 'compliance', 'lightweight'] },
    { id: 'ES-008', name: 'Chain of Self-Command', type: 'Pattern/Principle/Component', firstMention: '2007-01-03 · Chain of Self-Command', summary: 'A hierarchy of commitments that links everyday actions back to chosen values, roles, and vows.', tags: ['self-command', 'identity', 'commitment', 'values'] },
    { id: 'ES-009', name: 'Personal Punch Cards', type: 'Standalone System', firstMention: '2007-01-10 · Personal Punch Cards', summary: 'A finite-card approach to limited exceptions or indulgences that keeps flexibility visible and scarce.', tags: ['allowances', 'exceptions', 'finite tokens', 'meta system'] },
    { id: 'ES-010', name: 'Intelligent Dietary Defaults', type: 'Pattern/Principle/Component', firstMention: '2007-02-07 · Intelligent Dietary Defaults', summary: 'Choosing a sane default meal pattern so discipline is spent on unusual situations instead of every forkful.', tags: ['food', 'defaults', 'decision reduction', 'environment'] },
    { id: 'ES-011', name: 'HabitCal', type: 'Pattern/Principle/Component', firstMention: '2007-07-05 · Introducing the HabitCal', summary: 'The calendar-based visual record used across Everyday Systems to make consistency and drift legible at a glance.', tags: ['calendar', 'tracking', 'visualization', 'habit'] },
    { id: 'ES-012', name: '14 Minutes of Anything', type: 'Pattern/Principle/Component', firstMention: '2010-03-05 · 14 minutes of ANYTHING', summary: 'A minimum viable work interval long enough to matter but short enough to start, especially when resistance is high.', tags: ['timebox', 'activation', 'minimum dose', 'work'] },
    { id: 'ES-013', name: 'Lawful Good Biker', type: 'Pattern/Principle/Component', firstMention: '2010-08-13 · Lawful Good Biker', summary: 'A persona-based motivational frame for acting with disciplined freedom rather than grim self-denial.', tags: ['persona', 'motivation', 'identity', 'spirit'] },
    { id: 'ES-014', name: 'Scribal Filter', type: 'Pattern/Principle/Component', firstMention: '2014-01-02 · Scribal Filter and medium-term task management', summary: 'A writing-mediated filter for deciding which tasks deserve to survive beyond momentary impulse.', tags: ['tasks', 'writing', 'filtering', 'planning'] },
    { id: 'ES-015', name: 'Mantrafication', type: 'Standalone System', firstMention: '2020-04-02 · Mantrafication', summary: 'Turning intentionally chosen phrases into behavioral tools for redirecting attention, emotion, and action.', tags: ['mantras', 'self-talk', 'cognitive', 'meta system'] },
    { id: 'ES-016', name: 'Timebox Lord', type: 'Standalone System', firstMention: '2020-12-08 · Timebox Lord', summary: 'A humorous but practical timeboxing persona and method for constraining work into explicit, honorable containers.', tags: ['timeboxing', 'persona', 'focus', 'work'] },
    { id: 'ES-017', name: 'Lifelog', type: 'Standalone System', firstMention: '2021-04-30 · The Lifelog', summary: 'A durable personal log for recording life at a useful level of granularity without collapsing into total surveillance.', tags: ['logging', 'journal', 'memory', 'meta system'] },
    { id: 'ES-018', name: 'Study Habit', type: 'Standalone System', firstMention: '2021-10-03 · The Study Habit', summary: 'A system for regular learning that emphasizes ordinary continuity over intense but unsustainable cram sessions.', tags: ['study', 'learning', 'consistency', 'soul system'] },
    { id: 'ES-019', name: 'Good Redundancy', type: 'Pattern/Principle/Component', firstMention: '2021-05-31 · Good Redundancy', summary: 'A principle for accepting overlapping supports when they reduce fragility instead of adding pointless bureaucracy.', tags: ['resilience', 'backup', 'meta', 'safety'] },
    { id: 'ES-020', name: 'Mindful Bagful', type: 'Pattern/Principle/Component', firstMention: '2022-04-30 · Mindful Bagful', summary: 'A portability principle: carry enough to be effective, but not so much that every outing turns into logistical drag.', tags: ['preparedness', 'friction', 'travel', 'minimalism'] },
    { id: 'ES-021', name: 'Spider Hunter', type: 'Standalone System', firstMention: '2023-09-27 · Spider Hunter, a CBT for Anxiety Game', summary: 'A game-like exposure framework that recasts anxiety management as voluntary pursuit rather than passive avoidance.', tags: ['anxiety', 'cbt', 'game', 'exposure'] },
    { id: 'ES-022', name: 'Variable-Height Glass Ceiling', type: 'Pattern/Principle/Component', firstMention: '2024-08-09 · Variable-Height Glass Ceiling', summary: 'An adaptive version of the glass ceiling pattern that changes limits by context without losing the spirit of restraint.', tags: ['limits', 'adaptive rules', 'moderation', 'context'] },
    { id: 'ES-023', name: 'Proactive Procrastination', type: 'Pattern/Principle/Component', firstMention: '2024-11-20 · Proactive Procrastination (ProPro)', summary: 'A method of postponing strategically toward useful adjacent action rather than default avoidance and guilt.', tags: ['procrastination', 'work', 'redirection', 'strategy'] },
    { id: 'ES-024', name: 'Rule Burden / Decision Burden', type: 'Pattern/Principle/Component', firstMention: '2026-03-13 · Rule Burden, Decision Burden', summary: 'A framing for balancing explicit rules against the cognitive load of repeated judgment calls.', tags: ['rules', 'decision fatigue', 'meta', 'tradeoffs'] },
    { id: 'ES-025', name: 'Superfood Cinematic Universe', type: 'Pattern/Principle/Component', firstMention: '2026-01-29 · The Superfood Cinematic Universe', summary: 'A skeptical shorthand for nutrition fads that package isolated foods as if they were franchise heroes.', tags: ['food', 'skepticism', 'nutrition', 'culture'] },
    { id: 'ES-026', name: 'Posifactive', type: 'Pattern/Principle/Component', firstMention: '2021-07-15 · Posifactive', summary: 'A bias toward positive action and constructive movement instead of getting trapped in purely negative restraint.', tags: ['action', 'motivation', 'positive framing', 'behavior'] },
    { id: 'ES-027', name: 'Loose Lips Sink Ships', type: 'Pattern/Principle/Component', firstMention: '2021-09-14 · Loose Lips Sink Ships', summary: 'A reminder that premature socializing of plans can dissipate energy that should have gone into execution.', tags: ['planning', 'social pressure', 'motivation', 'execution'] },
    { id: 'ES-028', name: 'Last Wordism', type: 'Pattern/Principle/Component', firstMention: '2022-11-16 · Last Wordism', summary: 'A warning against the urge to keep litigating, clarifying, or winning after the useful point has passed.', tags: ['communication', 'conflict', 'restraint', 'attention'] }
  ];

  const tableBody = document.getElementById('tableBody');
  const searchInput = document.getElementById('searchInput');
  const typeFilters = document.getElementById('typeFilters');
  const statusLine = document.getElementById('statusLine');
  const resetButton = document.getElementById('resetFilters');
  const csvButton = document.getElementById('downloadCsv');
  const jsonButton = document.getElementById('downloadJson');
  const table = document.getElementById('systemsTable');
  const sortableHeaders = Array.from(table.querySelectorAll('th[data-key]'));
  const buildIndicator = document.getElementById('buildIndicator');

  const state = {
    query: '',
    type: 'All',
    sort: 'name',
    dir: 'asc',
    selectedId: ''
  };

  const types = ['All'].concat([...new Set(entries.map((entry) => entry.type))]);

  function renderTypeFilters() {
    typeFilters.innerHTML = '';
    types.forEach((type) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'type-filter' + (state.type === type ? ' active' : '');
      button.textContent = type;
      button.addEventListener('click', function () {
        state.type = type;
        syncUrl();
        render();
      });
      typeFilters.appendChild(button);
    });
  }

  function matchesQuery(entry) {
    if (!state.query) return true;
    const haystack = [
      entry.id,
      entry.name,
      entry.type,
      entry.firstMention,
      entry.summary,
      entry.tags.join(' ')
    ].join(' ').toLowerCase();
    return haystack.includes(state.query.toLowerCase());
  }

  function filteredEntries() {
    return entries.filter((entry) => {
      const matchesType = state.type === 'All' || entry.type === state.type;
      return matchesType && matchesQuery(entry);
    });
  }

  function sortedEntries(list) {
    const clone = list.slice();
    clone.sort((a, b) => {
      let left = a[state.sort];
      let right = b[state.sort];
      if (Array.isArray(left)) left = left.join(', ');
      if (Array.isArray(right)) right = right.join(', ');
      const result = String(left).localeCompare(String(right), undefined, { sensitivity: 'base' });
      return state.dir === 'asc' ? result : -result;
    });
    return clone;
  }

  function encodeQuery(params) {
    const query = new URLSearchParams();
    if (params.q) query.set('q', params.q);
    if (params.type && params.type !== 'All') query.set('type', params.type);
    if (params.sort && params.sort !== 'name') query.set('sort', params.sort);
    if (params.dir && params.dir !== 'asc') query.set('dir', params.dir);
    const queryString = query.toString();
    return queryString ? '?' + queryString : window.location.pathname.replace(/^[^?]+/, '');
  }

  function syncUrl() {
    const query = new URLSearchParams();
    if (state.query) query.set('q', state.query);
    if (state.type !== 'All') query.set('type', state.type);
    if (state.sort !== 'name') query.set('sort', state.sort);
    if (state.dir !== 'asc') query.set('dir', state.dir);
    const queryString = query.toString();
    const hash = state.selectedId ? '#' + state.selectedId : '';
    const url = window.location.pathname + (queryString ? '?' + queryString : '') + hash;
    history.replaceState(null, '', url);
  }

  function updateHeaderIndicators() {
    sortableHeaders.forEach((header) => {
      const key = header.dataset.key;
      const base = header.textContent.replace(/ [▲▼]$/, '');
      if (key === state.sort) {
        header.textContent = base + (state.dir === 'asc' ? ' ▲' : ' ▼');
      } else {
        header.textContent = base;
      }
    });
  }

  function renderRows(list) {
    tableBody.innerHTML = '';

    list.forEach((entry) => {
      const row = document.createElement('tr');
      row.id = entry.id;
      if (entry.id === state.selectedId) {
        row.classList.add('is-selected');
      }

      row.innerHTML = [
        '<td><a class="id-link" href="#' + entry.id + '">' + entry.id + '</a></td>',
        '<td><a class="name-link" href="#' + entry.id + '">' + entry.name + '</a></td>',
        '<td><span class="type-pill">' + entry.type + '</span></td>',
        '<td><span class="first-mention">' + entry.firstMention + '</span></td>',
        '<td><div class="summary-copy">' + entry.summary + '</div></td>',
        '<td><div class="tag-list">' + entry.tags.map((tag) => '<span class="tag">' + tag + '</span>').join('') + '</div></td>'
      ].join('');

      row.addEventListener('click', function (event) {
        if (event.target.tagName !== 'A') {
          state.selectedId = entry.id;
          syncUrl();
          render();
        }
      });

      tableBody.appendChild(row);
    });
  }

  function updateStatus(list) {
    const selection = state.selectedId ? ' Selected: ' + state.selectedId + '.' : '';
    statusLine.textContent = list.length + ' entries shown.' + selection;
  }

  function render() {
    renderTypeFilters();
    const filtered = filteredEntries();
    const sorted = sortedEntries(filtered);
    renderRows(sorted);
    updateStatus(sorted);
    updateHeaderIndicators();
    if (state.selectedId) {
      const target = document.getElementById(state.selectedId);
      if (target) target.scrollIntoView({ block: 'nearest' });
    }
  }

  function toggleSort(key) {
    if (state.sort === key) {
      state.dir = state.dir === 'asc' ? 'desc' : 'asc';
    } else {
      state.sort = key;
      state.dir = 'asc';
    }
    syncUrl();
    render();
  }

  function visibleRows() {
    return sortedEntries(filteredEntries());
  }

  function download(filename, text, type) {
    const blob = new Blob([text], { type: type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function toCsv(rows) {
    const columns = ['ID', 'Name', 'Type', 'First Mention', 'Summary', 'Tags'];
    const lines = [columns.join(',')];
    rows.forEach((entry) => {
      const values = [
        entry.id,
        entry.name,
        entry.type,
        entry.firstMention,
        entry.summary,
        entry.tags.join('; ')
      ].map((value) => '"' + String(value).replace(/"/g, '""') + '"');
      lines.push(values.join(','));
    });
    return lines.join('\n');
  }

  function hydrateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    state.query = params.get('q') || '';
    state.type = types.includes(params.get('type')) ? params.get('type') : 'All';
    state.sort = sortableHeaders.some((header) => header.dataset.key === params.get('sort')) ? params.get('sort') : 'name';
    state.dir = params.get('dir') === 'desc' ? 'desc' : 'asc';
    state.selectedId = window.location.hash ? window.location.hash.slice(1) : '';
    searchInput.value = state.query;
  }

  sortableHeaders.forEach((header) => {
    header.addEventListener('click', function () {
      toggleSort(header.dataset.key);
    });
  });

  searchInput.addEventListener('input', function () {
    state.query = searchInput.value.trim();
    syncUrl();
    render();
  });

  resetButton.addEventListener('click', function () {
    state.query = '';
    state.type = 'All';
    state.sort = 'name';
    state.dir = 'asc';
    state.selectedId = '';
    searchInput.value = '';
    syncUrl();
    render();
  });

  csvButton.addEventListener('click', function () {
    download('everyday-systems-table.csv', toCsv(visibleRows()), 'text/csv;charset=utf-8');
  });

  jsonButton.addEventListener('click', function () {
    download('everyday-systems-table.json', JSON.stringify(visibleRows(), null, 2), 'application/json;charset=utf-8');
  });

  window.addEventListener('hashchange', function () {
    state.selectedId = window.location.hash ? window.location.hash.slice(1) : '';
    render();
  });

  buildIndicator.textContent = 'Build 2026-04-09 · static first pass';
  hydrateFromUrl();
  render();
})();
