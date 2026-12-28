const TIERS = ['Common', 'Uncommon', 'Rare', 'Ultra Rare', 'Epic', 'Legendary'];
const CUTOFFS = [0.7, 3.18, 9.64, 26.54, 44.58];
const TIER_CLASS = ['common', 'uncommon', 'rare', 'ultra-rare', 'epic', 'legendary'];

// The Z-Day census scales only matter during the Z-Day event, so they are not scored.
const ZDAY_SCALES = new Set([81, 82, 83, 84]);

// Season 5 cards by score: [lowest score in the band, how many cards were actually
// Common, Uncommon, Rare, Ultra-Rare, Epic, Legendary]. Bands never cross a cutoff.
// From work/s5_score_bands.py (Z-Day scales and Testlandia excluded).
const SCORE_BANDS = [
  [0, [98729, 53, 2, 0, 0, 0]],
  [0.2, [33907, 85, 4, 0, 0, 0]],
  [0.45, [5752, 28, 0, 0, 0, 0]],
  [0.6, [1087, 28, 1, 0, 0, 0]],
  [0.65, [1071, 67, 0, 0, 0, 0]],
  [0.7, [172, 707, 0, 0, 0, 0]],
  [0.75, [92, 843, 0, 0, 0, 0]],
  [0.8, [34, 2016, 0, 0, 0, 0]],
  [0.95, [58, 7973, 2, 0, 0, 0]],
  [1.2, [75, 14592, 0, 0, 0, 0]],
  [1.7, [33, 11254, 3, 0, 0, 0]],
  [2.18, [5, 4896, 9, 0, 0, 0]],
  [2.68, [1, 2459, 4, 0, 0, 0]],
  [2.93, [1, 929, 122, 0, 0, 0]],
  [3.08, [0, 217, 74, 0, 0, 0]],
  [3.13, [0, 188, 80, 0, 0, 0]],
  [3.18, [0, 43, 516, 0, 0, 0]],
  [3.23, [0, 23, 257, 0, 0, 0]],
  [3.28, [0, 22, 706, 0, 0, 0]],
  [3.43, [0, 22, 1030, 0, 0, 0]],
  [3.68, [0, 41, 2642, 0, 0, 0]],
  [4.18, [1, 11, 3083, 0, 0, 0]],
  [5.18, [0, 6, 4289, 3, 0, 0]],
  [7.64, [0, 0, 1214, 2, 0, 0]],
  [8.64, [0, 1, 435, 1, 0, 0]],
  [9.14, [0, 0, 225, 6, 0, 0]],
  [9.39, [0, 0, 116, 9, 0, 0]],
  [9.54, [0, 0, 40, 15, 0, 0]],
  [9.59, [0, 0, 30, 5, 0, 0]],
  [9.64, [0, 0, 19, 54, 0, 0]],
  [9.69, [0, 0, 4, 34, 0, 0]],
  [9.74, [0, 0, 10, 107, 0, 0]],
  [9.89, [0, 0, 17, 179, 0, 0]],
  [10.14, [0, 0, 26, 337, 0, 0]],
  [10.64, [0, 0, 10, 636, 0, 0]],
  [11.64, [0, 0, 2, 1122, 0, 0]],
  [13.64, [0, 0, 0, 1709, 0, 0]],
  [17.64, [0, 0, 0, 283, 0, 0]],
  [18.54, [0, 0, 0, 1021, 0, 0]],
  [22.54, [0, 0, 0, 441, 0, 0]],
  [24.54, [0, 0, 0, 203, 0, 0]],
  [25.54, [0, 0, 0, 112, 1, 0]],
  [26.04, [0, 0, 0, 63, 0, 0]],
  [26.29, [0, 0, 0, 56, 4, 0]],
  [26.54, [0, 0, 0, 6, 45, 0]],
  [26.79, [0, 0, 0, 3, 65, 0]],
  [27.04, [0, 0, 0, 3, 92, 0]],
  [27.54, [0, 0, 0, 3, 215, 0]],
  [28.54, [0, 0, 0, 1, 387, 0]],
  [30.54, [0, 0, 0, 0, 652, 0]],
  [34.54, [0, 0, 0, 0, 205, 0]],
  [36.58, [0, 0, 0, 0, 316, 0]],
  [40.58, [0, 0, 0, 0, 83, 1]],
  [42.58, [0, 0, 0, 0, 61, 2]],
  [44.58, [0, 0, 0, 0, 3, 30]],
  [46.58, [0, 0, 0, 0, 0, 63]],
  [52.58, [0, 0, 0, 0, 0, 120]]
];
// Middle 95% of calculated scores for each actual rarity, from work/s5_score_bands.py.
const SCORE_INTERVALS = [[0, 0.56], [0.76, 2.96], [3.19, 9.28], [9.77, 25.9], [26.8, 42.9], [44.88, 145.33]];
// The graph squeezes high scores together so the low thresholds stay readable.
const GRAPH_MAX = 80;
const graphX = score => 100 * Math.log1p(Math.min(Math.max(score, 0), GRAPH_MAX)) / Math.log1p(GRAPH_MAX);
const HISTORY_LIMIT = 10;
const STAT_FIELDS = ['gold', 'silver', 'bronze', 'worldFirst', 'worldTop10', 'endorsements', 'deckRank', 'deckValue'];
const ROLE_FIELDS = ['governor', 'founder', 'delegate', 'honor'];

const MESSAGES = {
  Common: 'is courageously common.',
  Uncommon: 'is upwardly uncommon.',
  Rare: 'is remarkably rare.',
  'Ultra Rare': 'is upwardly and remarkably ultra rare.',
  Epic: 'is epicly epic!',
  Legendary: 'is legendarily legendary!'
};

const $ = id => document.getElementById(id);
const state = { hasData: false, busy: false, log: [], fetched: null, filled: '', history: [], score: null, hoverScore: null };
const el = {
  contact: $('contact'), nation: $('nation'), fetchForm: $('fetchForm'), statsForm: $('statsForm'), button: $('fetchButton'),
  reset: $('resetButton'), terminal: $('terminal')
};

function norm(name) {
  return name.trim().toLowerCase().replace(/\s+/g, '_');
}
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function number(id) {
  const n = Number($(id).value);
  return Number.isFinite(n) ? n : 0;
}
function addCommas(n) { return Number(n).toLocaleString('en-US'); }

function setTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  localStorage.setItem('theme', theme);
}
function initTheme() {
  const saved = localStorage.getItem('theme');
  setTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
}

function bandAt(score) {
  const i = Math.max(0, SCORE_BANDS.findLastIndex(([low]) => score >= low));
  const [low, counts] = SCORE_BANDS[i];
  const cards = counts.reduce((a, b) => a + b, 0);
  return { low, high: SCORE_BANDS[i + 1]?.[0], cards, shares: counts.map(n => 100 * n / cards) };
}

function initGraph() {
  // Stack the rarities from Common at the bottom; each score band is one step.
  const bands = SCORE_BANDS.map(([low]) => bandAt(low));
  TIERS.forEach((tier, t) => {
    const top = [], bottom = [];
    for (const band of bands) {
      const below = band.shares.slice(0, t).reduce((a, b) => a + b, 0);
      const x1 = graphX(band.low), x2 = graphX(band.high ?? GRAPH_MAX);
      const y1 = 100 - below, y2 = y1 - band.shares[t];
      top.push(`${x1},${y2}`, `${x2},${y2}`);
      bottom.unshift(`${x2},${y1}`, `${x1},${y1}`);
    }
    const area = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    area.setAttribute('points', [...top, ...bottom].join(' '));
    area.setAttribute('class', TIER_CLASS[t]);
    $('graphAreas').appendChild(area);

    const start = t ? CUTOFFS[t - 1] : 0;
    const tick = document.createElement('span');
    tick.textContent = t ? start.toFixed(2) : '0';
    tick.style.left = `${graphX(start)}%`;
    $('graphX').appendChild(tick);

    const letter = document.createElement('span');
    letter.className = 'graph-letter';
    letter.textContent = tier.split(' ').map(word => word[0]).join('');
    letter.style.left = `${(graphX(start) + graphX(CUTOFFS[t] ?? GRAPH_MAX)) / 2}%`;
    $('graphPlot').insertBefore(letter, $('graphCursor'));

    const row = $('shareRows').insertRow();
    const name = row.insertCell();
    const swatch = document.createElement('span');
    swatch.className = `swatch ${TIER_CLASS[t]}`;
    name.append(swatch, `${tier} (${letter.textContent})`);
    row.insertCell().textContent = SCORE_INTERVALS[t].map(n => n.toFixed(2)).join('–');
    row.insertCell();
  });

  const plot = $('graphPlot');
  const hover = event => {
    const box = plot.getBoundingClientRect();
    const across = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
    state.hoverScore = Math.expm1(across * Math.log1p(GRAPH_MAX));
    updateGraph();
  };
  const leave = () => { state.hoverScore = null; updateGraph(); };
  plot.addEventListener('pointerdown', hover);
  plot.addEventListener('pointermove', hover);
  plot.addEventListener('pointerleave', leave);
  plot.addEventListener('pointercancel', leave);
  updateGraph();
}

function placeLine(id, score, showLabel) {
  const line = $(id);
  line.hidden = score === null;
  if (score === null) return;
  const x = graphX(score);
  line.style.left = `${x}%`;
  const label = line.firstElementChild;
  label.hidden = !showLabel;
  label.textContent = score.toFixed(2);
  label.style.transform = `translateX(${-x}%)`;
}

function updateGraph() {
  const { score, hoverScore } = state;
  const hovering = hoverScore !== null;
  placeLine('graphResult', score, !hovering);
  placeLine('graphCursor', hoverScore, true);
  const shown = hovering ? hoverScore : score;
  const shares = shown === null ? null : bandAt(shown).shares;
  $('shareHead').textContent = shown === null ? 'Share' : `Share at ${shown.toFixed(2)}`;
  [...$('shareRows').rows].forEach((row, t) => {
    const share = shares?.[t];
    row.cells[2].textContent = !shares ? '–' : share > 0 && share < 1 ? '<1%'
      : share > 99 && share < 100 ? '>99%' : `${Math.round(share)}%`;
  });
}

function addLine(text, cls = '') {
  const line = document.createElement('div');
  line.className = `tline ${cls}`.trim();
  line.textContent = text;
  el.terminal.appendChild(line);
  el.terminal.scrollTop = el.terminal.scrollHeight;
}

function clearTerminal() {
  el.terminal.innerHTML = '';
  state.score = null;
  updateGraph();
}

function appendLog(text, cls = '') {
  state.log.push({ text, cls });
  addLine(text, cls);
}

function parseXML(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.getElementsByTagName('parsererror').length) throw new Error('NationStates returned invalid XML.');
  return doc;
}

function textOf(parent, tag) {
  const nodes = parent.getElementsByTagName(tag);
  return nodes.length ? nodes[0].textContent.trim() : '';
}

async function fetchXML(url) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, { headers: { Accept: 'application/xml' } });
      if (response.status === 429) {
        const wait = Number(response.headers.get('Retry-After') || response.headers.get('RateLimit-Reset') || 10);
        appendLog(`NationStates asked us to slow down. Trying again in ${wait} seconds...`, 'error');
        await sleep(Math.min(Math.max(wait, 1), 60) * 1000);
        continue;
      }
      if (!response.ok) {
        const body = await response.text();
        const title = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        throw new Error(title ? title[1].replace(/<[^>]+>/g, '').trim() : `NationStates returned HTTP ${response.status}.`);
      }
      return parseXML(await response.text());
    } catch (error) {
      lastError = error;
      if (attempt < 2) await sleep(1000 * (attempt + 1));
    }
  }
  throw lastError;
}

function validateContact(contact) {
  if (!contact) return 'Enter your main nation.';
  if (contact.length > 40) return 'Nation name must be 40 characters or less';
  if (!/^[a-zA-Z0-9\s\-_]+$/.test(contact)) return 'Sorry! Nation names can only contain Latin letters, numbers, spaces, and hyphens.';
  if (contact.split(/[\s-]+/).some(word => word.length > 26)) return 'Each word within the nation name must be no longer than 26 characters';
  return '';
}

function parseNation(doc) {
  const nation = doc.getElementsByTagName('NATION')[0];
  if (!nation) throw new Error('No nation element found in the API response.');
  const status = textOf(nation, 'UNSTATUS');
  const region = textOf(nation, 'REGION');
  const population = Number(textOf(nation, 'POPULATION')) || 0;
  const endorsementText = textOf(nation, 'ENDORSEMENTS');
  const endorsements = endorsementText ? endorsementText.split(',').map(x => x.trim()).filter(Boolean).length : 0;
  const census = nation.getElementsByTagName('CENSUS')[0];
  const scales = census ? Array.from(census.getElementsByTagName('SCALE')) : [];
  let gold = 0, silver = 0, bronze = 0, worldFirst = 0, worldTopTen = 0;
  let deckRank = 0, deckValue = 0;
  for (const scale of scales) {
    const id = Number(scale.getAttribute('id'));
    if (ZDAY_SCALES.has(id)) continue;
    const rank = Number(textOf(scale, 'RANK'));
    const prank = Number(textOf(scale, 'PRANK'));
    const score = Number(textOf(scale, 'SCORE'));
    if (!Number.isFinite(rank) || rank <= 0) continue;
    if (Number.isFinite(prank)) {
      if (prank <= 1) gold++;
      else if (prank <= 5) silver++;
      else if (prank <= 10) bronze++;
    }
    if (rank === 1) worldFirst++;
    if (rank <= 10) worldTopTen++;
    if (id === 86) { deckRank = rank; deckValue = Number.isFinite(score) ? score : 0; }
  }
  const honor = Array.from(nation.getElementsByTagName('WABADGE')).some(badge => {
    const type = (badge.getAttribute('type') || '').toLowerCase();
    const value = badge.textContent.toLowerCase();
    return type === 'commend' || type === 'condemn' || value.includes('commend') || value.includes('condemn');
  });
  return {
    status, region, population, endorsements,
    gold, silver, bronze,
    worldFirst, worldTop10: Math.max(0, worldTopTen - worldFirst),
    deckRank, deckValue,
    delegate: status.toLowerCase().includes('delegate'),
    honor
  };
}

function populateForm(data, regionFlags) {
  $('gold').value = data.gold;
  $('silver').value = data.silver;
  $('bronze').value = data.bronze;
  $('worldFirst').value = data.worldFirst;
  $('worldTop10').value = data.worldTop10;
  $('endorsements').value = data.endorsements;
  $('deckRank').value = data.deckRank;
  $('deckValue').value = Number(data.deckValue.toFixed(2));
  $('governor').checked = regionFlags.governor;
  $('founder').checked = regionFlags.founder;
  $('delegate').checked = data.delegate;
  $('honor').checked = data.honor;
}

// The stats panel's values, used to tell whether they were edited after a fetch.
function statSnapshot() {
  return JSON.stringify([...STAT_FIELDS.map(number), ...ROLE_FIELDS.map(id => $(id).checked)]);
}

// Everything here describes one nation, so clear it when a different one is entered.
function clearNation() {
  for (const id of [...STAT_FIELDS, 'issues', 'proposed', 'coauthored', 'historical']) $(id).value = 0;
  for (const id of [...ROLE_FIELDS, 'staff', 'secretary']) $(id).checked = false;
  state.hasData = false;
  state.fetched = null;
  state.log = [];
  clearTerminal();
}

function shownName() {
  return state.fetched ? state.fetched.name : el.nation.value.trim() || 'This nation';
}

function tierIndexFor(points) {
  return CUTOFFS.filter(cutoff => points >= cutoff).length;
}

function calcScore() {
  const g = number('gold'), s = number('silver'), b = number('bronze');
  const first = number('worldFirst'), top210 = number('worldTop10');
  const gov = $('governor').checked ? 1 : 0;
  const founder = $('founder').checked ? 1 : 0;
  const delegate = $('delegate').checked ? 1 : 0;
  const honor = $('honor').checked ? 1 : 0;
  const staff = $('staff').checked ? 1 : 0;
  const issues = Math.max(0, Math.floor(number('issues')));
  const proposed = Math.max(0, Math.floor(number('proposed')));
  const coauthored = Math.max(0, Math.floor(number('coauthored')));
  const hist = Math.max(0, Math.floor(number('historical')));
  const end = Math.max(0, number('endorsements'));
  const deckRank = Math.max(0, number('deckRank'));
  const deckValue = Math.max(0, number('deckValue'));
  const secretary = $('secretary').checked ? 1 : 0;

  const components = [];
  const add = (name, val, detail) => components.push({ name, val, detail });
  add('World #1 stats', 2 * first, `${first} * 2 = ${(2 * first).toFixed(2)}`);
  add('Gold stats', g, `${g} * 1 = ${g.toFixed(2)}`);
  add('Orange stats', 0.1 * s, `${s} * 0.10 = ${(0.1 * s).toFixed(2)}`);
  add('Green stats', 0.01 * b, `${b} * 0.01 = ${(0.01 * b).toFixed(2)}`);
  add('World #2–10 stats', 0.1 * top210, `${top210} * 0.10 = ${(0.1 * top210).toFixed(2)}`);
  add('Governor', 1.4 * gov);
  add('Founder', 0.2 * founder);
  add('WA Delegate', 4 * delegate * (end > 0 ? 1 : 0));
  add('WA Endorsements', 0.015 * end, `${end} * 0.015 = ${(0.015 * end).toFixed(2)}`);
  add('Issues Authored', issues > 0 ? 10 + 2 * Math.max(0, issues - 1) : 0, issues > 0 ? `10 + 2 * ${issues - 1} = ${(10 + 2 * Math.max(0, issues - 1)).toFixed(2)}` : '0');
  add('GA/SC Resolutions Proposed', proposed > 0 ? 6 + 2 * (proposed - 1) : 0, proposed > 0 ? `6 + 2 * ${proposed - 1} = ${(6 + 2 * (proposed - 1)).toFixed(2)}` : '0');
  add('GA/SC Resolutions Coauthored', 0.5 * coauthored, `${coauthored} * 0.50 = ${(0.5 * coauthored).toFixed(2)}`);
  add('UN Resolutions Authored', 3 * hist, `${hist} * 3.00 = ${(3 * hist).toFixed(2)}`);
  add('Commended or Condemned', 25 * honor);
  add('Site Staff or Issues Editor', 30 * staff);
  add('WA Secretariat', 10 * secretary);
  let deckBonus;
  let deckDetail;
  if (deckRank > 0 && deckRank <= 1000) {
    if (deckRank <= 50) deckBonus = 4;
    else if (deckRank <= 100) deckBonus = 2;
    else if (deckRank <= 250) deckBonus = 1;
    else deckBonus = 0.5;
    deckDetail = `Rank ${deckRank}`;
  } else {
    deckBonus = Math.log10(1 + deckValue / 10000);
    deckDetail = `log10(1 + ${deckValue.toFixed(2)} / 10000) = ${deckBonus.toFixed(2)}`;
  }
  add('Deck', deckBonus, deckDetail);

  // Rounded so floating-point error can't push a score off an exact cutoff.
  const total = Number(components.reduce((sum, c) => sum + c.val, 0).toFixed(8));
  const tierIndex = tierIndexFor(total);
  const next = tierIndex < 5 ? CUTOFFS[tierIndex] - total : null;
  return { components, total, tier: TIERS[tierIndex], tierIndex, next };
}

// What Season 5 cards with a similar score actually were.
function describeSimilarCards(total, tierIndex) {
  const { low, high, cards, shares: all } = bandAt(total);
  const shares = all.map((share, t) => ({ tier: t, share }))
    .filter(s => s.share >= 1).sort((a, b) => b.share - a.share);
  const percent = share => share === 100 ? 'all' : share > 99 ? 'over 99%' : `${Math.round(share)}%`;
  const parts = shares.map((s, n) => `${percent(s.share)} ${TIERS[s.tier]}`);
  const range = high ? `${low.toFixed(2)}–${high.toFixed(2)}` : `${low.toFixed(2)} or more`;
  const warning = shares[0].tier !== tierIndex ? `. More likely ${TIERS[shares[0].tier]}.` : '';
  return `Season 5 cards at ${range} points: ${parts.join(', ')} (${addCommas(cards)} cards)${warning}`;
}

function renderResult() {
  if (!state.hasData) return;
  const result = calcScore();
  const { total, tier, tierIndex, next } = result;
  clearTerminal();
  for (const line of state.log) addLine(line.text, line.cls);
  addLine(`${shownName()} ${MESSAGES[tier]} (${total.toFixed(2)})` +
    (next !== null ? ` ${next.toFixed(2)} points to ${TIERS[tierIndex + 1]}.` : ''), TIER_CLASS[tierIndex]);
  addLine('Contributing factors:');
  const scored = result.components.filter(c => c.val > 0);
  for (const c of scored) addLine(`${c.name}: ${c.val.toFixed(2)}${c.detail ? ` (${c.detail})` : ''}`);
  if (!scored.length) addLine('None');

  addLine(describeSimilarCards(total, tierIndex), 'spaced');
  state.score = total;
  updateGraph();
  if (state.fetched) recordNation(total);
}

function showFormError(message) {
  $('modelError').textContent = message;
  $('modelError').hidden = !message;
}

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem('rarityHistory'));
    return Array.isArray(saved) ? saved.filter(n => n && typeof n.name === 'string' && Number.isFinite(n.points)) : [];
  } catch { return []; }
}

function saveHistory() {
  localStorage.setItem('rarityHistory', JSON.stringify(state.history));
  renderHistory();
}

// Keeps the current nation's row in step with its result, adding it if it's new.
function recordNation(points) {
  const { name } = state.fetched;
  const entry = { name, points, edited: statSnapshot() !== state.filled };
  const i = state.history.findIndex(n => norm(n.name) === norm(name));
  if (i >= 0) state.history[i] = entry;
  else state.history = [entry, ...state.history].slice(0, HISTORY_LIMIT);
  saveHistory();
}

function renderHistory() {
  $('historyPanel').hidden = !state.history.length;
  $('historyRows').replaceChildren(...state.history.map(({ name, points, edited }) => {
    const tier = tierIndexFor(points);
    const tr = document.createElement('tr');
    const cells = [name + (edited ? ' (edited)' : ''), points.toFixed(2), TIERS[tier]];
    tr.append(...cells.map(value => {
      const td = document.createElement('td');
      td.textContent = value;
      return td;
    }));
    tr.lastChild.className = `history-tier ${TIER_CLASS[tier]}`;
    return tr;
  }));
}

async function fetchNationInfo() {
  const contact = el.contact.value.trim();
  const nationName = el.nation.value.trim();
  const contactError = validateContact(contact);
  if (contactError || !nationName) {
    showFormError(contactError || 'Enter a nation to check.');
    return;
  }
  showFormError('');
  state.hasData = false;
  state.busy = true;
  clearTerminal();
  state.log = [];
  el.button.disabled = true;
  el.button.textContent = 'Fetching...';
  const suffix = `&userAgent=${encodeURIComponent(contact + ' using Hare-style Rarity')}`;
  const slug = encodeURIComponent(nationName.toLowerCase().replace(/\s+/g, '_'));
  try {
    addLine(`Fetching ${nationName}...`);
    const doc = await fetchXML(`https://www.nationstates.net/cgi-bin/api.cgi?nation=${slug}&q=population+wabadges+wa+endorsements+region+census;scale=all;mode=score+rank+prank${suffix}`);
    const data = parseNation(doc);
    let regionFlags = { founder: false, governor: false };
    if (data.region) {
      try {
        const regionSlug = encodeURIComponent(data.region.trim().toLowerCase().replace(/\s+/g, '_'));
        const regionDoc = await fetchXML(`https://www.nationstates.net/cgi-bin/api.cgi?region=${regionSlug}&q=founder+governor${suffix}`);
        const regionEl = regionDoc.getElementsByTagName('REGION')[0];
        if (regionEl) {
          const f = norm(textOf(regionEl, 'FOUNDER') || '');
          const g = norm(textOf(regionEl, 'GOVERNOR') || '');
          regionFlags = { founder: f === norm(nationName), governor: g === norm(nationName) };
        }
      } catch (error) {
        appendLog(`Couldn't check the region: ${error.message.replace(/\.?$/, '.')} If ${nationName} is its governor or founder, tick that under Nation Stats.`, 'error');
      }
    }
    populateForm(data, regionFlags);
    state.hasData = true;
    state.fetched = { ...data, name: nationName };
    state.filled = statSnapshot();
    localStorage.setItem('main', contact);
    localStorage.setItem('rarityNation', nationName);
    renderResult();
    el.terminal.scrollIntoView({ block: 'nearest' });
  } catch (error) {
    state.hasData = false;
    clearTerminal();
    appendLog(`Couldn't get ${nationName}'s stats: ${error.message}`, 'error');
  } finally {
    state.busy = false;
    el.button.disabled = false;
    el.button.textContent = 'Fetch Stats';
  }
}

function resetForm() {
  el.fetchForm.reset();
  el.statsForm.reset();
  el.contact.value = localStorage.getItem('main') || '';
  el.nation.value = '';
  state.hasData = false;
  state.log = [];
  state.fetched = null;
  clearTerminal();
  showFormError('');
}

function init() {
  initTheme();
  initGraph();
  el.contact.value = localStorage.getItem('main') || '';
  el.nation.value = localStorage.getItem('rarityNation') || '';
  el.fetchForm.addEventListener('submit', event => { event.preventDefault(); fetchNationInfo(); });
  el.statsForm.addEventListener('submit', event => {
    event.preventDefault();
    if (state.busy) return;
    state.hasData = true;
    renderResult();
    el.terminal.scrollIntoView({ block: 'nearest' });
  });
  el.reset.addEventListener('click', resetForm);
  $('themeToggle').addEventListener('click', () => {
    setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  });
  el.fetchForm.addEventListener('input', () => showFormError(''));
  el.statsForm.addEventListener('input', () => {
    if (state.busy) return;
    state.hasData = true;
    renderResult();
  });
  // Select the number on focus so typing replaces the 0.
  el.statsForm.addEventListener('focusin', event => {
    if (event.target.type === 'number') event.target.select();
  });
  el.nation.addEventListener('change', () => {
    if (state.busy) return;
    if (state.fetched && norm(el.nation.value) !== norm(state.fetched.name)) clearNation();
    else if (state.hasData) renderResult();
  });
  $('clearHistory').addEventListener('click', () => { state.history = []; saveHistory(); });
  state.history = loadHistory();
  renderHistory();
}

init();
