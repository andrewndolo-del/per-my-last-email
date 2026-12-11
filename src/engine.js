(() => {
  'use strict';

  const STORAGE_KEY = 'pmle_anthology_progress_v3';
  const LEGACY_KEY = 'pmle_anthology_progress_v1';
  const VERSION = 3;
  const GAME_IDS = MINI_GAMES.map(game => game.id);
  const DAYS = ['Monday · 09:10', 'Tuesday · 11:30', 'Wednesday · 14:00', 'Thursday · 16:15', 'Friday · 09:00', 'Friday · 16:59'];
  const GAME_COPY = {
    decoder: { title: 'Read between the lines.', short: 'Subtext Decoder', intro: 'Read the email. Choose what the sender actually means.', done: 'The inbox has been translated.', note: 'Four emails. One plausible interpretation each.' },
    salad: { title: 'Say more. Mean less.', short: 'Buzzword Salad', intro: 'Build one sentence: a starter, an action, a buzzword and a closer. In that order.', done: 'Your contribution contains several words.', note: 'Four tiles exactly. Grammar still applies, even here.' },
    whosaid: { title: 'Who would say that?', short: 'Who Said It?', intro: 'Match each overheard remark to its most likely author.', done: 'The usual suspects have been identified.', note: 'Four quotations. An entire management culture.' },
    jeopardy: { title: 'Institutional knowledge.', short: 'Office Trivia', intro: 'Choose any five clues. Every correct answer is worth 100 points.', done: 'Your institutional knowledge is on record.', note: 'Difficulty changes the question. Each correct answer earns the same 100 points.' },
    odd: { title: 'One of these is sensible.', short: 'Odd One Out', intro: 'Read the brief above each set. Choose the item that does not belong.', done: 'You retained some independent judgement.', note: 'Four rounds. Sometimes the odd thing is a reasonable boundary.' },
    gauntlet: { title: 'Friday has entered the chat.', short: 'The Friday Inbox', intro: 'Read the evidence, weigh the cost and send one response. Every choice stays on the record.', done: 'Your week is now a matter of record.', note: 'Each case yields one evidence credit. Considered responses cost two. Keep all four resources above zero.' }
  };
  const APPLICATIONS = {
    decoder: { name: 'Inbox', file: 'INBOX.EXE', icon: 'inbox', subtitle: 'Subtext decoder' },
    salad: { name: 'Word Processor', file: 'WORDS.EXE', icon: 'word', subtitle: 'Buzzword salad' },
    whosaid: { name: 'Org Chart', file: 'PEOPLE.EXE', icon: 'org', subtitle: 'Who said it?' },
    jeopardy: { name: 'Helpdesk', file: 'HELP.EXE', icon: 'helpdesk', subtitle: 'Office trivia' },
    odd: { name: 'Induction', file: 'INDUCT.EXE', icon: 'induction', subtitle: 'Odd one out' },
    gauntlet: { name: 'Friday', file: 'FRIDAY.EXE', icon: 'friday', subtitle: 'The final inbox' }
  };
  const pixel = (name, size = 32) => typeof retroIcon === 'function' ? retroIcon(name, size) : '<span class="pixel-fallback" aria-hidden="true">□</span>';
  const app = document.getElementById('app');
  const dialogRoot = document.getElementById('dialog-root');
  const live = document.getElementById('live-region');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const finite = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  const clamp = (value, low = 0, high = 100) => Math.max(low, Math.min(high, finite(value)));
  const copy = object => JSON.parse(JSON.stringify(object));
  const has = (object, key) => Object.prototype.hasOwnProperty.call(object || {}, key);
  const uid = () => 'run_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  const maxPoints = game => finite(game.maxScore, game.possible * 100);
  const percent = game => maxPoints(game) ? Math.min(100, Math.round(game.score / maxPoints(game) * 100)) : 0;
  const order = count => {
    const items = Array.from({ length: count }, (_, index) => index);
    for (let index = items.length - 1; index > 0; index--) {
      const target = Math.floor(Math.random() * (index + 1));
      [items[index], items[target]] = [items[target], items[index]];
    }
    return items;
  };
  const paragraphs = value => (Array.isArray(value) ? value : [value]).filter(Boolean).map(text => `<p>${esc(text)}</p>`).join('');
  const scoreLabel = value => new Intl.NumberFormat('en-GB').format(finite(value));
  const dateLabel = value => {
    try { return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); } catch (_) { return ''; }
  };
  const recordKey = (industry, game) => industry + '_' + game;
  const isValidKey = key => Object.keys(INDUSTRIES).some(id => GAME_IDS.some(game => key === recordKey(id, game)));
  const blankStore = () => ({ version: VERSION, selectedIndustry: 'comms', activeMode: 'campaign', view: 'hub', settings: { sound: false, timed: false }, records: {}, sessions: { campaign: null, arcade: null }, history: [], legacy: null });
  let storageAvailable = true;
  let store = load();
  let timer = null;
  let lastTick = 0;
  let dialog = null;
  let returnFocus = null;
  let audioContext = null;
  let savedAtSecond = -1;
  let menu = null;
  let windowHidden = false;
  let windowMaximized = false;
  let noticeDismissed = false;
  const menusRoot = document.getElementById('desktop-menus') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'desktop-menus' }));

  function load() {
    const fresh = blankStore();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const loaded = JSON.parse(raw);
        if (loaded && loaded.version === VERSION) {
          fresh.selectedIndustry = INDUSTRIES[loaded.selectedIndustry] ? loaded.selectedIndustry : 'comms';
          fresh.activeMode = loaded.activeMode === 'arcade' ? 'arcade' : 'campaign';
          fresh.view = ['hub', 'session', 'records', 'sent'].includes(loaded.view) ? loaded.view : 'hub';
          fresh.settings = { sound: loaded.settings?.sound === true, timed: loaded.settings?.timed === true };
          if (loaded.records && typeof loaded.records === 'object') {
            for (const [key, record] of Object.entries(loaded.records)) {
              if (!isValidKey(key) || !record || typeof record !== 'object') continue;
              fresh.records[key] = { attempts: Math.max(0, Math.floor(finite(record.attempts))), cleared: record.cleared === true, bestScore: Math.max(0, finite(record.bestScore)), bestPercent: clamp(record.bestPercent), lastPercent: clamp(record.lastPercent), lastAt: typeof record.lastAt === 'string' ? record.lastAt : '', legacyScore: Math.max(0, finite(record.legacyScore)) };
            }
          }
          for (const mode of ['campaign', 'arcade']) {
            const session = loaded.sessions?.[mode];
            if (validSession(session, mode)) fresh.sessions[mode] = session;
          }
          fresh.history = Array.isArray(loaded.history) ? loaded.history.filter(item => item && INDUSTRIES[item.industry] && typeof item.verdict === 'string').slice(-20) : [];
          fresh.legacy = loaded.legacy && typeof loaded.legacy === 'object' ? loaded.legacy : null;
          if (!fresh.sessions[fresh.activeMode]) fresh.view = ['records', 'sent'].includes(fresh.view) ? fresh.view : 'hub';
          return fresh;
        }
      }
      const legacyRaw = localStorage.getItem(LEGACY_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        fresh.legacy = { imported: true, totalScore: Math.max(0, finite(legacy.totalScore)) };
        for (const [key, value] of Object.entries(legacy.completedMatrix || {})) {
          if (isValidKey(key)) fresh.records[key] = { attempts: 0, cleared: false, bestScore: 0, bestPercent: 0, lastPercent: 0, lastAt: '', legacyScore: Math.max(0, finite(value)) };
        }
      }
    } catch (_) { storageAvailable = false; }
    return fresh;
  }

  function validSession(session, mode) {
    if (!session || session.mode !== mode || !INDUSTRIES[session.industry] || typeof session.id !== 'string') return false;
    if (!['opening', 'openingFeedback', 'callback', 'callbackFeedback', 'game', 'stageSummary', 'final'].includes(session.phase)) return false;
    if (!Array.isArray(session.results) || !Array.isArray(session.branchLog)) return false;
    if (!session.gauges || ['g1', 'g2', 'g3', 'g4'].some(key => !Number.isFinite(session.gauges[key]) || session.gauges[key] < 0 || session.gauges[key] > 100)) return false;
    if (['game', 'stageSummary', 'final', 'callback', 'callbackFeedback'].includes(session.phase) && !session.game) return false;
    if (!Number.isFinite(session.leverage) || session.leverage < 0 || !Number.isInteger(session.step) || session.step < 0 || session.step > 5) return false;
    if (session.game && (!GAME_IDS.includes(session.game.id) || !Number.isInteger(session.game.index) || session.game.index < 0 || !Array.isArray(session.game.answers) || !Array.isArray(session.game.orders))) return false;
    if (session.game && (!Array.isArray(session.game.selected) || !Array.isArray(session.game.tiles) || !Array.isArray(session.game.usedClues) || !Array.isArray(session.game.inspected) || !Number.isFinite(session.game.score) || !Number.isInteger(session.game.possible) || session.game.possible < 1 || session.game.index >= session.game.possible)) return false;
    return true;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      storageAvailable = true;
    } catch (_) { storageAvailable = false; }
  }

  function announce(message) {
    live.textContent = message;
  }

  function sound(kind = 'click') {
    if (!store.settings.sound) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!audioContext) audioContext = new Audio();
      if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(kind === 'correct' ? 660 : kind === 'wrong' ? 180 : 440, now);
      oscillator.frequency.linearRampToValueAtTime(kind === 'correct' ? 880 : kind === 'wrong' ? 140 : 400, now + 0.12);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(now); oscillator.stop(now + 0.17);
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    } catch (_) {}
  }

  function current() { return store.sessions[store.activeMode]; }
  function industry(session = current()) { return INDUSTRIES[session?.industry || store.selectedIndustry]; }
  function story(session = current()) {
    const ind = industry(session);
    if (typeof STORY_DATA !== 'undefined' && STORY_DATA[ind.id]) return STORY_DATA[ind.id];
    return { subject: 'A small request before you settle in', from: 'The Executive Office', role: ind.role, kicker: 'MONDAY · 08:57', body: ['Welcome back. Your week has been allocated in your absence. Please confirm which version of reality you would like on the record.'], choices: [{ id: 'accept', label: 'Confirm the scope first', detail: 'I will confirm the deliverables, owner and deadline before promising them.', immediate: 'Your reply has created a paper trail. Management is processing this development.', outcome: 'You asked for a clear brief.', seedEffects: { g1: 0, g2: 0, g3: 5, g4: 5 }, leverage: 1, quality: 80, callback: { subject: 'Re: the brief you asked us to confirm', body: ['It is Friday. The small request has gained a board sponsor and several attachments.'], choices: [{ id: 'confirm', label: 'Refer to the agreed scope', detail: 'Send the original thread with a revised plan.', effects: { g1: 5, g2: 0, g3: 5, g4: 5 }, leverage: 1, quality: 80, outcome: 'The original email has proved surprisingly useful.' }], closing: 'The paper trail survived the week.' } }] };
  }
  function openingChoice(session = current()) { return story(session).choices.find(choice => choice.id === session?.openingId) || story(session).choices[0]; }
  function callbackData(session = current()) { return openingChoice(session).callback; }
  function countCleared() { return Object.values(store.records).filter(record => record.cleared).length; }
  function countAttempts() { return Object.values(store.records).reduce((sum, record) => sum + record.attempts, 0); }
  function bestPoints() { return Object.values(store.records).reduce((sum, record) => sum + record.bestScore, 0); }
  function activeRun(mode) { const session = store.sessions[mode]; return session && session.phase !== 'final' ? session : null; }

  function button(action, label, extra = '', className = 'btn btn-primary') {
    return `<button type="button" class="${className}" data-action="${action}" ${extra}>${label}</button>`;
  }

  function render(focus = 'heading') {
    pauseTimer(false);
    const selected = INDUSTRIES[store.selectedIndustry];
    const session = current();
    const visibleIndustry = store.view === 'session' && session ? industry(session) : selected;
    document.body.dataset.industry = visibleIndustry.id;
    document.documentElement.style.setProperty('--sector-accent', visibleIndustry.accent);
    document.getElementById('top-context').textContent = windowTitle();
    document.getElementById('top-progress').textContent = countCleared() + ' / 42 CLEARED';
    const soundButton = document.getElementById('btn-sound');
    soundButton.setAttribute('aria-pressed', String(store.settings.sound));
    soundButton.setAttribute('aria-label', store.settings.sound ? 'Turn sound off' : 'Turn sound on');
    soundButton.innerHTML = pixel(store.settings.sound ? 'soundOn' : 'soundOff', 20) + '<span>' + (store.settings.sound ? 'Sound on' : 'Sound off') + '</span>';
    renderNav();
    if (store.view === 'sent') renderSent();
    else if (store.view === 'records') renderRecords();
    else if (store.view === 'session' && session) renderSession(session);
    else renderHub();
    updateDesktop();
    save();
    if (focus === 'feedback') app.querySelector('.feedback')?.focus({ preventScroll: true });
    else if (focus === 'heading') {
      app.querySelector('h1, h2')?.focus({ preventScroll: true });
      app.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    syncTimer();
  }

  function windowTitle() {
    const session = current();
    if (store.view === 'sent') return 'Sent Items - ' + collectSent().length + ' messages';
    if (store.view === 'records') return 'Personnel Records';
    if (store.view === 'session' && session) {
      if (['opening', 'openingFeedback'].includes(session.phase)) return story(session).subject;
      if (['callback', 'callbackFeedback'].includes(session.phase)) return callbackData(session).subject;
      if (['stageSummary', 'final'].includes(session.phase)) return 'Performance Review - ' + industry(session).shortName;
      return APPLICATIONS[session.gameId].name + ' - ' + industry(session).shortName;
    }
    return 'Inbox - ' + INDUSTRIES[store.selectedIndustry].shortName;
  }

  function renderNav() {
    const nav = document.getElementById('app-nav');
    const selectedId = store.view === 'session' && current() ? current().industry : store.selectedIndustry;
    nav.innerHTML = `<div class="nav-label">Departments</div>${Object.values(INDUSTRIES).map(ind => {
      const done = GAME_IDS.filter(id => store.records[recordKey(ind.id, id)]?.cleared).length;
      const iconName = 'folder' + ind.id[0].toUpperCase() + ind.id.slice(1);
      return `<button type="button" class="nav-item desktop-folder${selectedId === ind.id ? ' active' : ''}" data-action="sector" data-sector="${ind.id}" aria-pressed="${selectedId === ind.id}" title="Open ${esc(ind.name)} · ${done} of 6 cleared"><span class="nav-icon">${pixel(iconName, 40)}</span><span class="nav-name">${esc(ind.shortName)}</span><span class="nav-count">${done}/6</span></button>`;
    }).join('')}<button type="button" class="nav-item desktop-folder${store.view === 'records' ? ' active' : ''}" data-action="records" title="Open personnel records"><span class="nav-icon">${pixel('records', 40)}</span><span class="nav-name">Personnel</span><span class="nav-count">${countCleared()}/42</span></button>`;
    if (window.matchMedia('(max-width: 760px)').matches) {
      const active = nav.querySelector('.nav-item.active[data-sector]');
      if (active) {
        const bounds = nav.getBoundingClientRect();
        const item = active.getBoundingClientRect();
        if (item.left < bounds.left + 8) nav.scrollLeft += item.left - bounds.left - 8;
        else if (item.right > bounds.right - 8) nav.scrollLeft += item.right - bounds.right + 8;
      }
    }
  }

  function renderHub() {
    const ind = industry(null);
    const data = typeof STORY_DATA !== 'undefined' && STORY_DATA[ind.id] ? STORY_DATA[ind.id] : story(null);
    const pendingCampaign = activeRun('campaign');
    const pendingArcade = activeRun('arcade');
    const clearedHere = GAME_IDS.filter(id => store.records[recordKey(ind.id, id)]?.cleared).length;
    const sentCount = collectSent().length;
    app.innerHTML = `<section class="mail-client"><div class="client-toolbar"><h1 class="application-heading" tabindex="-1">${pixel('inbox', 24)}Inbox (1)</h1><div class="folder-actions">${button('sent', pixel('sent', 20) + ' Sent (' + sentCount + ')', '', 'btn btn-toolbar')}${button('records', pixel('records', 20) + ' Personnel', '', 'btn btn-toolbar')}</div></div><div class="mail-folderbar"><span>Folder:</span><strong>C:\\OFFICE\\${esc(ind.shortName.toUpperCase().replace(/[^A-Z0-9]/g, '_'))}\\INBOX</strong></div><div class="mail-list" role="group" aria-label="Inbox messages"><div class="mail-list-head"><span>From</span><span>Subject</span><span>Received</span></div><button type="button" class="mail-row selected" data-action="start-campaign" aria-label="Open ${esc(data.subject)}"><span>${pixel('envelope', 16)}${esc(data.from)}</span><strong>${esc(data.subject)}</strong><time>Mon 08:57</time></button></div><article class="message-preview"><dl class="message-addresses"><div><dt>From:</dt><dd>${esc(data.from)}</dd></div><div><dt>To:</dt><dd>You · ${esc(data.role || ind.role)}</dd></div><div><dt>Subject:</dt><dd>${esc(data.subject)}</dd></div></dl><div class="message-content"><h2>${esc(data.subject)}</h2>${paragraphs(Array.isArray(data.body) ? data.body : [data.body])}<div class="action-row">${button('start-campaign', pixel('envelope', 20) + ' Reply & start workweek', '', 'btn btn-primary')}${pendingCampaign ? button('resume', 'Resume saved workweek', 'data-mode="campaign"', 'btn btn-secondary') : ''}</div><p class="quiet-note">Monday to Friday · 6 stages · about 12–18 minutes. The reply you send on Monday will come back.</p></div></article><div class="client-status"><span>1 unread message</span><span>${clearedHere} of 6 games cleared</span><span>${store.settings.timed ? 'Clock enabled' : 'No time limit'}</span></div></section>
      ${pendingArcade ? `<div class="resume-strip"><span>${pixel(APPLICATIONS[pendingArcade.gameId].icon, 20)} ${esc(APPLICATIONS[pendingArcade.gameId].name)} is still running in ${esc(INDUSTRIES[pendingArcade.industry].shortName)}.</span>${button('resume', 'Resume', 'data-mode="arcade"', 'btn btn-secondary')}</div>` : ''}
      <section class="program-manager"><div class="program-title"><h2>Applications</h2><span>Open a single game</span></div><div class="application-strip">${MINI_GAMES.map(meta => {
        const application = APPLICATIONS[meta.id];
        const record = store.records[recordKey(ind.id, meta.id)];
        return `<button type="button" class="application-launcher" data-action="start-game" data-game="${meta.id}" title="${esc(GAME_COPY[meta.id].intro)}"><span class="application-icon">${pixel(application.icon, 40)}</span><strong>${application.name}</strong><span>${application.subtitle}</span><small>${record?.cleared ? '✓ ' + record.bestPercent + '%' : record?.attempts ? 'Best: ' + record.bestPercent + '%' : application.file}</small></button>`;
      }).join('')}</div></section>${store.legacy?.imported ? '<p class="quiet-note migration-note">Previous-edition results are in Personnel / Archive. New clears require 60%.</p>' : ''}${!storageAvailable ? '<p class="storage-notice" role="status">Unable to save progress in this browser. Keep the application open.</p>' : ''}`;
  }

  function makeSession(mode, industryId) {
    return { id: uid(), mode, industry: industryId, phase: mode === 'campaign' ? 'opening' : 'game', step: 0, gameId: null, game: null, results: [], leverage: 0, gauges: { g1: 50, g2: 50, g3: 50, g4: 50 }, openingId: null, callbackId: null, openingQuality: 50, callbackQuality: 50, branchLog: [], recordedFinal: false, createdAt: new Date().toISOString() };
  }

  function start(mode, gameId, force = false) {
    if (!force && activeRun(mode)) {
      const saved = activeRun(mode);
      openDialog({ type: 'replace', mode, gameId, industry: store.selectedIndustry, title: mode === 'campaign' ? 'You have a week in progress.' : 'You left a game on your desk.', text: `Your saved ${mode === 'campaign' ? 'workweek' : GAME_COPY[saved.gameId].short} in ${INDUSTRIES[saved.industry].name} is ready to resume. Starting fresh replaces that saved run.` });
      return;
    }
    const session = makeSession(mode, store.selectedIndustry);
    store.sessions[mode] = session;
    store.activeMode = mode;
    store.view = 'session';
    if (mode === 'arcade') { session.leverage = gameId === 'gauntlet' ? 1 : 0; beginGame(session, gameId); }
    render();
    announce(mode === 'campaign' ? 'Monday. Your opening email is ready.' : GAME_COPY[gameId].short + ' started.');
  }

  function beginGame(session, gameId) {
    const ind = industry(session);
    session.gameId = gameId;
    session.phase = 'game';
    const possible = gameId === 'jeopardy' ? 5 : ind[gameId].length;
    const game = { id: gameId, index: 0, possible, maxScore: gameId === 'gauntlet' && session.mode === 'arcade' ? maximumFridayScore(ind, session.gauges, session.leverage) : possible * 100, score: 0, correct: 0, answered: 0, answers: [], feedback: null, orders: [], selected: [], tiles: [], clue: null, usedClues: [], inspected: [false, false], intelEarned: false, earnedLeverage: 0, spentLeverage: 0, remainingMs: null, timeLimit: null, recorded: false };
    if (gameId === 'decoder') game.orders = ind.decoder.map(round => order(round.options.length));
    if (gameId === 'whosaid') game.orders = ind.whosaid.map(round => order(round.roles.length));
    if (gameId === 'odd') game.orders = ind.odd.map(round => order(round.items.length));
    if (gameId === 'jeopardy') game.orders = ind.jeopardy.flatMap(category => category.clues.map(clue => order(clue.choices.length)));
    session.game = game;
    if (gameId === 'gauntlet' && session.mode === 'campaign') {
      session.phase = session.callbackId ? 'game' : 'callback';
    }
    prepareRound(session);
  }

  function prepareRound(session) {
    const game = session.game;
    game.feedback = null;
    game.selected = [];
    if (game.id === 'salad') {
      const round = industry(session).salad[game.index];
      game.tiles = [...round.starters.map(text => ({ cat: 'STARTER', text })), ...round.verbs.map(text => ({ cat: 'ACTION', text })), ...round.objects.map(text => ({ cat: 'BUZZWORD', text })), ...round.closers.map(text => ({ cat: 'CLOSER', text }))].map((tile, index) => ({ ...tile, index }));
      game.orders[game.index] = order(game.tiles.length);
    }
    if (game.id === 'gauntlet') { game.inspected = [false, false]; game.intelEarned = false; }
    game.timeLimit = game.id === 'salad' ? 60000 : game.id === 'jeopardy' ? 30000 : 35000;
    game.remainingMs = game.timeLimit;
  }

  function renderSession(session) {
    if (session.phase === 'opening' || session.phase === 'openingFeedback') return renderOpening(session);
    if (session.phase === 'callback' || session.phase === 'callbackFeedback') return renderCallback(session);
    if (session.phase === 'stageSummary' || session.phase === 'final') return renderSummary(session);
    renderGame(session);
  }

  function campaignRail(session) {
    if (session.mode !== 'campaign') return '';
    return `<nav class="progress-rail" aria-label="Your workweek">${MINI_GAMES.map((game, index) => `<span class="progress-step${index === session.step ? ' active' : ''}${session.results.some(result => result.gameId === game.id) ? ' done' : ''}"${index === session.step ? ' aria-current="step"' : ''}><span class="step-number">${index + 1}</span><span>${['MON', 'TUE', 'WED', 'THU', 'FRI', '16:59'][index]}</span></span>`).join('')}</nav>`;
  }

  function renderOpening(session) {
    const data = story(session);
    const chosen = session.openingId ? openingChoice(session) : null;
    app.innerHTML = `<section class="view-header application-view"><h1 class="application-heading" tabindex="-1">${pixel('envelope', 24)} New message</h1><p class="application-caption">Monday 08:57 · Reply required · This thread will return on Friday.</p></section><div class="workspace-grid"><section class="mail-card"><div class="mail-toolbar"><span class="status-chip">ACTION REQUIRED</span><span>INBOX / 01</span></div><div class="mail-meta"><span class="sender-avatar">RE</span><div><strong>${esc(data.from)}</strong><span>to you · ${esc(data.kicker || 'Monday, 08:57')}</span></div></div><div class="mail-body"><h2 class="mail-subject">${esc(data.subject)}</h2>${paragraphs(data.body)}<div class="mail-signoff">Sent with confidence.<br>Delivery assumptions may vary.</div></div>${chosen ? `<div class="feedback correct" tabindex="-1"><p class="eyebrow">SENT / ${esc(chosen.label)}</p><h3>Your reply is on the record.</h3><p>${esc(chosen.immediate || chosen.outcome)}</p><div class="action-row">${button('continue', 'Start Monday →')}</div></div>` : `<div class="reply-section"><p class="eyebrow">HOW DO YOU REPLY?</p><div class="choice-list">${data.choices.map((choice, index) => choiceCard('opening-choice', index, choice.label, choice.detail)).join('')}</div></div>`}</section><aside class="side-card"><p class="eyebrow">THE ASSIGNMENT</p><h2>${esc(industry(session).name)}</h2><p>${esc(data.role || industry(session).role)}</p><div class="rule-list"><p><strong>01</strong> Reply to this email.</p><p><strong>02</strong> Play six stages across the week.</p><p><strong>03</strong> Deal with what you promised.</p></div><p class="sync-note"><span>SYN-C / OFFICE ASSISTANT</span>“This email will be referred to later. Usually when it is least convenient.”</p><p class="quiet-note">Your run saves after every choice.</p></aside></div>`;
  }

  function choiceCard(action, index, label, detail, extra = '') {
    return `<button type="button" class="choice-card" data-action="${action}" data-index="${index}" ${extra}><span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span class="choice-copy"><span class="choice-label">${esc(label)}</span>${detail ? `<span class="choice-detail">${esc(detail)}</span>` : ''}</span><span class="choice-arrow" aria-hidden="true">↗</span></button>`;
  }

  function applyEffects(session, effects) {
    for (const key of ['g1', 'g2', 'g3', 'g4']) session.gauges[key] = clamp(session.gauges[key] + finite(effects?.[key]));
  }

  function chooseOpening(index) {
    const session = current();
    if (!session || session.phase !== 'opening') return;
    const choice = story(session).choices[index];
    if (!choice) return;
    session.openingId = choice.id;
    session.openingQuality = clamp(choice.quality, 0, 100);
    session.leverage = Math.max(0, session.leverage + finite(choice.leverage));
    applyEffects(session, choice.seedEffects);
    session.branchLog.push({ when: 'MONDAY', label: choice.label, outcome: choice.outcome || choice.immediate });
    session.phase = 'openingFeedback';
    sound('click'); render('feedback'); announce('Reply sent. ' + (choice.immediate || choice.outcome));
  }

  function renderCallback(session) {
    const data = callbackData(session);
    const opening = openingChoice(session);
    const chosen = data.choices.find(choice => choice.id === session.callbackId);
    app.innerHTML = `${campaignRail(session)}<section class="view-header application-view"><h1 class="application-heading" tabindex="-1">${pixel('sent', 24)} RE: Your Monday reply</h1><p class="application-caption">Friday 16:42 · The thread has acquired several people in CC.</p></section><div class="workspace-grid"><section class="mail-card"><div class="mail-toolbar"><span class="status-chip warn">FOLLOW-UP REQUIRED</span><span>RE: MONDAY</span></div><div class="mail-body"><h2 class="mail-subject">${esc(data.subject)}</h2><blockquote class="quoted-reply"><span>YOUR REPLY, MONDAY</span>${esc(opening.detail || opening.label)}</blockquote>${paragraphs(data.body)}</div>${chosen ? `<div class="feedback correct" tabindex="-1"><p class="eyebrow">FOLLOW-UP SENT</p><h3>${esc(chosen.label)}</h3><p>${esc(chosen.outcome)}</p><div class="action-row">${button('continue', 'Face the Friday inbox →')}</div></div>` : `<div class="reply-section"><p class="eyebrow">ONE MORE REPLY</p><div class="choice-list">${data.choices.map((choice, index) => choiceCard('callback-choice', index, choice.label, choice.detail)).join('')}</div></div>`}</section><aside class="side-card"><p class="eyebrow">THE PAPER TRAIL</p><h2>Monday had consequences.</h2><p>${esc(opening.outcome || opening.immediate)}</p>${renderGaugeGrid(session)}<div class="stat-row"><span>Evidence credits</span><strong>${session.leverage}</strong></div><p class="quiet-note">Your two replies change the resources you take into Friday.</p></aside></div>`;
  }

  function chooseCallback(index) {
    const session = current();
    if (!session || session.phase !== 'callback') return;
    const choice = callbackData(session).choices[index];
    if (!choice) return;
    session.callbackId = choice.id;
    session.callbackQuality = clamp(choice.quality ?? 50);
    session.leverage = Math.max(0, session.leverage + finite(choice.leverage));
    applyEffects(session, choice.effects);
    session.branchLog.push({ when: 'FRIDAY', label: choice.label, outcome: choice.outcome });
    session.phase = 'callbackFeedback';
    sound('click'); render('feedback'); announce('Follow-up sent. ' + choice.outcome);
  }

  function stageHeader(session) {
    const game = session.game;
    const isBoard = game.id === 'jeopardy' && !game.clue;
    const position = isBoard ? game.answered : game.index + 1;
    const credits = session.leverage;
    return `${campaignRail(session)}<div class="stage-topline"><span class="eyebrow">${session.mode === 'campaign' ? DAYS[session.step] : 'OPEN ARCADE'} / ${esc(industry(session).shortName)}</span><span class="question-count">${isBoard ? 'CLUES' : game.id === 'gauntlet' ? 'CASE' : 'ROUND'} ${position} / ${game.possible}</span></div><section class="view-header game-header application-view"><h1 id="stage-heading" class="application-heading" tabindex="-1">${pixel(APPLICATIONS[game.id].icon, 24)}${APPLICATIONS[game.id].name}<span class="application-file">${APPLICATIONS[game.id].file}</span></h1><p class="application-caption">${GAME_COPY[game.id].intro}</p></section><div class="game-status"><span><strong>${game.score}</strong> / ${maxPoints(game)} POINTS</span><span>${session.mode === 'campaign' || game.id === 'gauntlet' ? `<strong>${credits}</strong> EVIDENCE ${credits === 1 ? 'CREDIT' : 'CREDITS'}` : '<strong>60%</strong> TO CLEAR'}</span><span>${game.id === 'gauntlet' ? 'DELIBERATE AT YOUR OWN PACE' : store.settings.timed ? 'ON THE CLOCK' : 'NO RUSH'}</span></div>${timerMarkup(game)}${!storageAvailable ? '<p class="storage-notice" role="status">Progress cannot be saved in this browser. Keep this tab open.</p>' : ''}`;
  }

  function timerMarkup(game) {
    if (!store.settings.timed || game.id === 'gauntlet' || game.feedback || (game.id === 'jeopardy' && !game.clue)) return '';
    const remaining = Math.max(0, finite(game.remainingMs));
    return `<div class="timer-container"><div class="timer-strip" aria-hidden="true"><div id="timer-fill" class="timer-fill" style="width:${remaining / game.timeLimit * 100}%"></div></div><span id="timer-label" role="timer" aria-label="Time remaining">${Math.ceil(remaining / 1000)}s</span></div>`;
  }

  function renderGame(session) {
    const game = session.game;
    if (!game || game.index >= game.possible) return;
    let html = '';
    if (game.id === 'salad') html = saladMarkup(session);
    else if (game.id === 'jeopardy') html = jeopardyMarkup(session);
    else if (game.id === 'gauntlet') html = gauntletMarkup(session);
    else html = quizMarkup(session);
    app.innerHTML = stageHeader(session) + html;
  }

  function quizMarkup(session) {
    const game = session.game;
    const round = industry(session)[game.id][game.index];
    let options, answer, quote, sender, kicker;
    if (game.id === 'decoder') { options = round.options; answer = round.answer; quote = round.quote; sender = round.sender; kicker = 'INCOMING EMAIL'; }
    if (game.id === 'whosaid') { options = round.roles; answer = round.answer; quote = round.quote; sender = 'Overheard in a meeting that could have been a document'; kicker = 'OVERHEARD'; }
    if (game.id === 'odd') { options = round.items.map(item => item.text); answer = round.items.findIndex(item => item.isOdd); quote = round.prompt; sender = round.mode; kicker = 'SPOT THE DIFFERENCE'; }
    const feedback = game.feedback;
    return `<div class="workspace-grid game-workspace"><section class="mail-card"><div class="mail-toolbar"><span class="status-chip">${kicker}</span><span>0${game.index + 1}</span></div><div class="mail-body"><div class="mail-sender">${esc(sender)}</div><h2 class="question-text">${esc(quote)}</h2><div class="choice-list" role="group" aria-label="Choose your answer">${game.orders[game.index].map((optionIndex, displayIndex) => {
      const isCorrect = feedback && optionIndex === answer;
      const isPicked = feedback && optionIndex === feedback.picked;
      return `<button type="button" class="choice-card${isCorrect ? ' is-correct' : isPicked ? ' is-incorrect' : ''}" data-action="answer" data-index="${optionIndex}" ${feedback ? 'disabled' : ''}><span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + displayIndex)}</span><span class="choice-copy"><span class="choice-label">${esc(options[optionIndex])}</span>${feedback && game.id === 'odd' ? `<span class="choice-detail">${esc(round.items[optionIndex].reason)}</span>` : ''}</span>${isCorrect ? '<span class="answer-marker">✓ <span class="sr-only">Correct answer</span></span>' : isPicked ? '<span class="answer-marker">× <span class="sr-only">Your answer</span></span>' : ''}</button>`;
    }).join('')}</div></div>${feedback ? feedbackMarkup(session) : ''}</section><aside class="side-card game-aside"><p class="eyebrow">THE BRIEF</p><h3>${GAME_COPY[game.id].short}</h3><p>${GAME_COPY[game.id].note}</p><div class="rule-list"><p><strong>+100</strong> points for a correct answer.</p><p><strong>WORKWEEK</strong> Clear a stage for one Friday credit, or earn two with a perfect result.</p><p><strong>60%</strong> needed to clear this game.</p></div><p class="sync-note"><span>SYN-C / OFFICE ASSISTANT</span>${game.id === 'decoder' ? '“The words are doing very little of the communication.”' : game.id === 'whosaid' ? '“No names have been changed. There were too many people called Strategy.”' : '“A healthy boundary can look quite suspicious in this lighting.”'}</p></aside></div>`;
  }

  function answer(index, timedOut = false) {
    const session = current();
    if (!session || session.phase !== 'game') return;
    const game = session.game;
    if (!game || game.feedback || !['decoder', 'whosaid', 'odd', 'jeopardy'].includes(game.id)) return;
    const ind = industry(session);
    let correct, explanation, correctText;
    if (game.id === 'jeopardy') {
      if (!game.clue) return;
      const clue = ind.jeopardy[game.clue.col].clues[game.clue.row];
      correct = clue.answer; correctText = clue.choices[correct];
      explanation = (clue.note || clue.explanation || 'The answer is ' + correctText.replace(/^What (is|are) /, '').replace(/\?$/, '') + '.');
    } else {
      const round = ind[game.id][game.index];
      correct = game.id === 'odd' ? round.items.findIndex(item => item.isOdd) : round.answer;
      correctText = game.id === 'decoder' ? round.options[correct] : game.id === 'whosaid' ? round.roles[correct] : round.items[correct].text;
      explanation = game.id === 'decoder' ? round.note : game.id === 'whosaid' ? round.bio : round.items[correct].reason;
    }
    const won = !timedOut && index === correct;
    const gain = 0;
    game.score += won ? 100 : 0;
    game.correct += won ? 1 : 0;
    game.answered += 1;
    game.earnedLeverage += gain;
    session.leverage += gain;
    game.feedback = { correct: won, picked: index, title: timedOut ? 'The clock made the decision.' : won ? 'Read and understood.' : 'That is not what they meant.', text: explanation, correctText, points: won ? 100 : 0, credit: gain, timedOut };
    game.answers.push({ question: game.id === 'jeopardy' ? { ...game.clue } : game.index, picked: index, correct: won, score: won ? 100 : 0 });
    if (game.id === 'jeopardy') game.usedClues.push(game.clue.col + '_' + game.clue.row);
    sound(won ? 'correct' : 'wrong'); render('feedback'); announce(`${game.feedback.title} ${won ? '100 points. ' : 'Correct answer: ' + correctText + '. '}${explanation}`);
  }

  function feedbackMarkup(session) {
    const game = session.game;
    const feedback = game.feedback;
    if (!feedback) return '';
    const last = game.answered >= game.possible;
    const failGauge = game.id === 'gauntlet' ? industry(session).gauges.find(gauge => session.gauges[gauge.key] <= 0) : null;
    return `<div class="feedback${feedback.correct ? ' correct' : ' incorrect'}" tabindex="-1"><div class="feedback-top"><span class="status-chip${feedback.correct ? ' good' : ' warn'}">${feedback.correct ? 'ON THE RECORD' : game.id === 'gauntlet' ? 'TRADE-OFF LOGGED' : 'REVIEW REQUIRED'}</span><span class="feedback-points">${feedback.points ? '+' + feedback.points : '0'} PTS${feedback.credit > 0 ? ' · +' + feedback.credit + ' CREDIT' + (feedback.credit > 1 ? 'S' : '') : ''}</span></div><h3>${esc(feedback.title)}</h3><p>${esc(feedback.text)}</p>${feedback.correctText && !feedback.correct && game.id !== 'odd' ? `<p class="correct-answer"><strong>The answer:</strong> ${esc(feedback.correctText)}</p>` : ''}${feedback.effectText ? `<p class="effect-receipt">${esc(feedback.effectText)}</p>` : ''}${failGauge ? `<p class="failure-notice">${esc(failGauge.label)} has reached zero. This run ends here.</p>` : ''}<div class="action-row">${button('continue', failGauge || last ? 'Read your review →' : game.id === 'jeopardy' ? 'Back to the board →' : game.id === 'gauntlet' ? 'Next email →' : 'Continue →')}</div></div>`;
  }

  function saladMarkup(session) {
    const game = session.game;
    const round = industry(session).salad[game.index];
    const categories = ['STARTER', 'ACTION', 'BUZZWORD', 'CLOSER'];
    return `<section class="mail-card salad-card"><div class="mail-toolbar"><span class="status-chip">DRAFT / UNSENT</span><span>${game.selected.length} / 4 TILES</span></div><div class="mail-body"><h2 class="question-text">${esc(round.prompt)}</h2><div class="sentence-rail" role="group" aria-label="Your sentence">${categories.map((category, index) => {
      const tileIndex = game.selected[index];
      const tile = game.tiles[tileIndex];
      return tile ? `<button type="button" class="word-tile selected" data-action="remove-tile" data-index="${index}" ${game.feedback ? 'disabled' : ''} aria-label="Remove ${esc(tile.text)}"><span class="slot-label">${esc(category)}</span><span>${esc(tile.text)}</span><span aria-hidden="true">×</span></button>` : `<span class="sentence-slot"><span class="slot-label">${index + 1} / ${category}</span><span>${['The subject', 'An activity', 'Something important', 'A reassuring ending'][index]}</span></span>`;
    }).join('')}</div><p class="quiet-note">Tap a tile to add it. Tap it in the sentence to remove it.</p><div class="tile-bank" role="group" aria-label="Available sentence tiles">${game.orders[game.index].map(tileIndex => {
      const tile = game.tiles[tileIndex];
      const used = game.selected.includes(tileIndex);
      return `<button type="button" class="word-tile${used ? ' used' : ''}" data-action="tile" data-index="${tileIndex}" data-category="${tile.cat}" aria-pressed="${used}" ${used || game.feedback || game.selected.length >= 4 ? 'disabled' : ''}><span class="slot-label">${tile.cat}</span><span>${esc(tile.text)}</span></button>`;
    }).join('')}</div>${!game.feedback ? `<div class="action-row">${button('salad-submit', 'Send the sentence ↗', game.selected.length !== 4 ? 'disabled' : '')}${button('salad-clear', 'Clear draft', game.selected.length ? '' : 'disabled', 'btn btn-secondary')}</div>` : ''}</div>${game.feedback ? feedbackMarkup(session) : '<div class="card-footer">Exactly one tile from each category, in order. Every complete sentence earns 100 points.</div>'}</section>`;
  }

  function chooseTile(index, remove = false) {
    const session = current();
    if (!session || session.phase !== 'game' || session.game.id !== 'salad' || session.game.feedback) return;
    const game = session.game;
    if (remove) game.selected.splice(index, 1);
    else if (game.tiles[index] && !game.selected.includes(index) && game.selected.length < 4) game.selected.push(index);
    else return;
    sound(); render('none');
    if (game.selected.length === 4) app.querySelector('[data-action="salad-submit"]')?.focus({ preventScroll: true });
    else app.querySelector('[data-action="tile"]:not([disabled])')?.focus({ preventScroll: true });
  }

  function submitSalad(timedOut = false) {
    const session = current();
    if (!session || session.phase !== 'game' || session.game.id !== 'salad' || session.game.feedback) return;
    const game = session.game;
    if (!timedOut && game.selected.length !== 4) return;
    const categories = ['STARTER', 'ACTION', 'BUZZWORD', 'CLOSER'];
    const correct = game.selected.length === 4 && game.selected.every((tileIndex, index) => game.tiles[tileIndex].cat === categories[index]);
    const round = industry(session).salad[game.index];
    const sentence = game.selected.map(tileIndex => game.tiles[tileIndex].text).join(' ');
    game.score += correct ? 100 : 0; game.correct += correct ? 1 : 0; game.answered += 1;
    game.feedback = { correct, title: correct ? 'Approved. Meaning pending.' : timedOut ? 'The meeting started without your sentence.' : 'Even jargon needs a sentence.', text: correct ? round.translation : 'Use exactly one STARTER, ACTION, BUZZWORD and CLOSER, in that order. ' + round.translation, points: correct ? 100 : 0, credit: 0, correctText: null };
    game.answers.push({ question: game.index, picked: [...game.selected], sentence, correct, score: correct ? 100 : 0 });
    sound(correct ? 'correct' : 'wrong'); render('feedback'); announce(game.feedback.title + ' ' + game.feedback.text);
  }

  function jeopardyMarkup(session) {
    const game = session.game;
    const categories = industry(session).jeopardy;
    if (!game.clue) return `<section class="mail-card quiz-card"><div class="mail-toolbar"><span class="status-chip">PICK ANY FIVE</span><span>${game.answered} / 5 ANSWERED</span></div><div class="mail-body"><div class="quiz-board">${categories.map(category => `<div class="board-category">${esc(category.name)}</div>`).join('')}${[0, 1, 2].map(row => categories.map((category, col) => {
      const used = game.usedClues.includes(col + '_' + row);
      const clue = category.clues[row];
      return `<button type="button" class="board-cell${used ? ' used' : ''}" data-action="clue" data-col="${col}" data-row="${row}" ${used ? 'disabled' : ''} aria-label="${esc(category.name)}, difficulty ${row + 1}${used ? ', answered' : ''}"><strong>${used ? '✓' : ['I', 'II', 'III'][row]}</strong><span>${used ? 'FILED' : ['BASIC', 'INSIDER', 'EXPERT'][row]}</span></button>`;
    }).join('')).join('')}</div><p class="quiet-note">Difficulty changes the question. Each correct answer still earns 100 points. In a workweek, clear the board for one Friday credit, or get all five right for two.</p></div></section>`;
    const { col, row } = game.clue;
    const clue = categories[col].clues[row];
    const feedback = game.feedback;
    return `<section class="mail-card"><div class="mail-toolbar"><span class="status-chip${clue.dailyDouble ? ' warn' : ''}">${clue.dailyDouble ? 'REPLY-ALL CASE' : esc(categories[col].name)}</span><span>100 POINTS</span></div><div class="mail-body"><p class="eyebrow">${esc(categories[col].name)} / ${['BASIC', 'INSIDER', 'EXPERT'][row]}</p><h2 class="question-text">${esc(clue.clue)}</h2><div class="choice-list" role="group" aria-label="Choose your answer">${game.orders[col * 3 + row].map((optionIndex, displayIndex) => `<button type="button" class="choice-card${feedback && optionIndex === clue.answer ? ' is-correct' : feedback && optionIndex === feedback.picked ? ' is-incorrect' : ''}" data-action="answer" data-index="${optionIndex}" ${feedback ? 'disabled' : ''}><span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + displayIndex)}</span><span class="choice-copy"><span class="choice-label">${esc(clue.choices[optionIndex])}</span></span>${feedback && optionIndex === clue.answer ? '<span class="answer-marker">✓ <span class="sr-only">Correct answer</span></span>' : ''}</button>`).join('')}</div></div>${feedback ? feedbackMarkup(session) : ''}</section>`;
  }

  function selectClue(col, row) {
    const session = current();
    if (!session || session.phase !== 'game' || session.game.id !== 'jeopardy') return;
    const game = session.game;
    if (game.clue || game.feedback || game.usedClues.includes(col + '_' + row) || !industry(session).jeopardy[col]?.clues[row]) return;
    game.clue = { col, row };
    game.index = game.answered;
    game.remainingMs = game.timeLimit;
    sound(); render();
  }

  function renderGaugeGrid(session) {
    return `<div class="gauge-grid">${industry(session).gauges.map(gauge => `<div class="gauge"><div class="gauge-label"><span>${esc(gauge.label)}</span><strong>${Math.round(session.gauges[gauge.key])}<span class="sr-only"> out of 100</span></strong></div><div class="gauge-track" role="meter" aria-label="${esc(gauge.label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${session.gauges[gauge.key]}"><span class="gauge-fill${session.gauges[gauge.key] <= 20 ? ' low' : ''}" style="width:${session.gauges[gauge.key]}%;--gauge-color:${gauge.color}"></span></div></div>`).join('')}</div>`;
  }

  function effectText(session, effects) {
    return industry(session).gauges.filter(gauge => finite(effects?.[gauge.key]) !== 0).map(gauge => `${gauge.label} ${finite(effects[gauge.key]) > 0 ? '+' : ''}${finite(effects[gauge.key])}`).join(' · ');
  }

  function gauntletMarkup(session) {
    const game = session.game;
    const scenario = industry(session).gauntlet[game.index];
    const canPower = game.inspected.every(Boolean) && session.leverage >= 2;
    const notes = [scenario.hotspotA, scenario.hotspotB];
    const feedback = game.feedback;
    return `<div class="gauntlet-resources">${renderGaugeGrid(session)}<p class="quiet-note">Higher is healthier. Zero in any resource ends the run. Reaching 100 is a good thing.</p></div><div class="workspace-grid game-workspace"><section class="mail-card"><div class="mail-toolbar"><span class="status-chip${scenario.isReview ? ' warn' : ''}">${scenario.isReview ? 'PERFORMANCE REVIEW' : 'URGENT, APPARENTLY'}</span><span>FRI / ${game.index + 1}</span></div><div class="mail-body"><p class="mail-sender">${esc(scenario.speaker)} · to you</p><h2 class="mail-subject">${esc(scenario.title)}</h2><p class="question-text">“${esc(scenario.speech)}”</p><div class="evidence-list"><p class="eyebrow">BEFORE YOU REPLY / INSPECT THE EVIDENCE</p>${notes.map((note, index) => `<button type="button" class="evidence-card${game.inspected[index] ? ' inspected' : ''}" data-action="inspect" data-index="${index}" aria-expanded="${game.inspected[index]}" ${feedback ? 'disabled' : ''}><span class="evidence-heading"><span aria-hidden="true">${game.inspected[index] ? '✓' : '+'}</span><strong>${esc(note.label)}</strong><span>${game.inspected[index] ? 'READ' : 'OPEN'}</span></span>${game.inspected[index] ? `<span class="evidence-text">${esc(note.scanText.replace(/^(TRANSLATION|INTEL):\s*/, ''))}</span>` : ''}</button>`).join('')}</div></div>${feedback ? feedbackMarkup(session) : `<div class="reply-section"><p class="eyebrow">CHOOSE YOUR RESPONSE</p><div class="choice-list">${['left', 'right', 'power'].map((direction, index) => {
      const choice = scenario[direction];
      const locked = direction === 'power' && !canPower;
      return `<button type="button" class="choice-card${direction === 'power' ? ' considered-choice' : ''}" data-action="gauntlet-choice" data-choice="${direction}" ${locked ? 'disabled' : ''}><span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span class="choice-copy"><span class="choice-label">${esc(choice.label)}</span><span class="choice-detail">${esc(choice.preview)}</span>${game.inspected.every(Boolean) ? `<span class="choice-effects">${esc(effectText(session, choice.effects))}</span>` : ''}${direction === 'power' ? `<span class="choice-cost">${!game.inspected.every(Boolean) ? 'READ BOTH NOTES TO UNLOCK' : session.leverage < 2 ? `NEEDS 2 CREDITS · YOU HAVE ${session.leverage}` : 'CONSIDERED RESPONSE · COSTS 2 CREDITS'}</span>` : ''}</span><span class="choice-arrow" aria-hidden="true">${locked ? '◇' : '↗'}</span></button>`;
    }).join('')}</div></div>`}</section><aside class="side-card game-aside"><p class="eyebrow">EVIDENCE CREDITS</p><div class="credit-count">${session.leverage}</div><p>Read a case's evidence to earn one credit. A considered response costs two.</p><div class="stat-row"><span>This case's credit</span><strong>${game.intelEarned ? 'COLLECTED' : 'AVAILABLE'}</strong></div><p class="sync-note"><span>SYN-C / OFFICE ASSISTANT</span>“The urgency is real. The assumptions may not be.”</p><p class="quiet-note">The impact of each response appears after you read both notes. Every response can be sent only once.</p>${session.mode === 'arcade' ? '<p class="quiet-note">Your result is measured against the best score possible with this run’s credit budget.</p>' : ''}</aside></div>`;
  }

  function inspect(index) {
    const session = current();
    if (!session || session.phase !== 'game' || session.game.id !== 'gauntlet' || session.game.feedback || ![0, 1].includes(index)) return;
    const game = session.game;
    if (game.inspected[index]) return;
    game.inspected[index] = true;
    if (!game.intelEarned) { game.intelEarned = true; session.leverage += 1; game.earnedLeverage += 1; }
    sound(); render('none');
    app.querySelector(`[data-action="inspect"][data-index="${index}"]`)?.focus({ preventScroll: true });
    const note = [industry(session).gauntlet[game.index].hotspotA, industry(session).gauntlet[game.index].hotspotB][index];
    announce(note.label + '. ' + note.scanText + (game.inspected.every(Boolean) ? ' Response impacts are now visible.' : ''));
  }

  function responseScore(direction, effects) {
    if (direction === 'power') return 100;
    const impact = Object.values(effects).reduce((sum, value) => sum + finite(value), 0) / 4;
    return Math.round(clamp(50 + impact, 20, 80));
  }

  function maximumFridayScore(ind, initialGauges, initialCredits) {
    // Three decisions, three alternatives each: score against what this credit
    // budget can actually achieve, while respecting every resource failure.
    let maximum = 0;
    function visit(index, gauges, credits, points) {
      if (index === ind.gauntlet.length) { maximum = Math.max(maximum, points); return; }
      for (const direction of ['left', 'right', 'power']) {
        const available = credits + 1; // one evidence credit per case
        if (direction === 'power' && available < 2) continue;
        const choice = ind.gauntlet[index][direction];
        const next = {};
        for (const key of ['g1', 'g2', 'g3', 'g4']) next[key] = clamp(gauges[key] + finite(choice.effects[key]));
        if (Object.values(next).some(value => value <= 0)) continue;
        visit(index + 1, next, available - (direction === 'power' ? 2 : 0), points + responseScore(direction, choice.effects));
      }
    }
    visit(0, initialGauges, initialCredits, 0);
    return maximum || ind.gauntlet.length * 100;
  }

  function gauntletChoice(direction) {
    const session = current();
    if (!session || session.phase !== 'game' || session.game.id !== 'gauntlet' || session.game.feedback || !['left', 'right', 'power'].includes(direction)) return;
    const game = session.game;
    if (direction === 'power' && (!game.inspected.every(Boolean) || session.leverage < 2)) return;
    const scenario = industry(session).gauntlet[game.index];
    const choice = scenario[direction];
    const before = { ...session.gauges };
    if (direction === 'power') { session.leverage -= 2; game.spentLeverage += 2; }
    applyEffects(session, choice.effects);
    const points = responseScore(direction, choice.effects);
    game.score += points; game.correct += points >= 60 ? 1 : 0; game.answered += 1;
    game.feedback = { correct: points >= 60, title: choice.label, text: choice.outcome, points, credit: 0, effectText: effectText(session, choice.effects), bot: choice.bot };
    game.answers.push({ question: game.index, picked: direction, correct: points >= 60, score: points, before, after: { ...session.gauges }, inspected: [...game.inspected] });
    sound(points >= 60 ? 'correct' : 'click'); render('feedback'); announce(choice.outcome + '. ' + game.feedback.effectText);
  }

  function continueSession() {
    const session = current();
    if (!session || store.view !== 'session') return;
    if (session.phase === 'openingFeedback') { beginGame(session, GAME_IDS[0]); render(); return; }
    if (session.phase === 'callbackFeedback') { session.phase = 'game'; render(); return; }
    if (session.phase !== 'game' || !session.game.feedback) return;
    const game = session.game;
    const failed = game.id === 'gauntlet' && Object.values(session.gauges).some(value => value <= 0);
    if (failed || game.answered >= game.possible) { finishGame(session, failed); render(); return; }
    if (game.id === 'jeopardy') { game.clue = null; game.feedback = null; game.index = game.answered; }
    else { game.index += 1; prepareRound(session); }
    sound(); render();
  }

  function finishGame(session, failed) {
    const game = session.game;
    if (game.recorded) return;
    game.recorded = true;
    const resultPercent = percent(game);
    const passed = game.id === 'gauntlet' ? !failed && game.answered === game.possible && resultPercent >= 60 : resultPercent >= 60;
    if (game.id !== 'gauntlet' && session.mode === 'campaign') {
      const stageCredits = passed ? (resultPercent === 100 ? 2 : 1) : 0;
      game.earnedLeverage += stageCredits;
      session.leverage += stageCredits;
    }
    const result = { gameId: game.id, score: game.score, possible: maxPoints(game), percent: resultPercent, correct: game.correct, answered: game.answered, passed, failed: !!failed, leverageEarned: game.earnedLeverage, leverageSpent: game.spentLeverage, answers: copy(game.answers) };
    session.results.push(result);
    const key = recordKey(session.industry, game.id);
    const previous = store.records[key] || { attempts: 0, cleared: false, bestScore: 0, bestPercent: 0, legacyScore: 0 };
    store.records[key] = { ...previous, attempts: previous.attempts + 1, cleared: previous.cleared || passed, bestScore: Math.max(previous.bestScore, game.score), bestPercent: Math.max(previous.bestPercent, resultPercent), lastPercent: resultPercent, lastAt: new Date().toISOString() };
    session.failed = !!failed;
    session.phase = session.mode === 'campaign' && session.step < 5 ? 'stageSummary' : 'final';
    if (session.phase === 'final' && session.mode === 'campaign' && !session.recordedFinal) {
      session.recordedFinal = true;
      const verdict = campaignVerdict(session);
      store.history.push({ id: session.id, industry: session.industry, verdict: verdict.title, tier: verdict.tier, skill: verdict.skill, score: session.results.reduce((sum, row) => sum + row.score, 0), openingId: session.openingId, callbackId: session.callbackId, date: new Date().toISOString() });
      store.history = store.history.slice(-20);
    }
    sound(passed ? 'correct' : 'wrong');
    announce(passed ? 'Game cleared. ' + resultPercent + ' percent.' : 'Review recorded. ' + resultPercent + ' percent. A 60 percent result is needed to clear.');
  }

  function campaignVerdict(session) {
    const quizzes = session.results.filter(result => result.gameId !== 'gauntlet');
    const skill = quizzes.length ? Math.round(quizzes.reduce((sum, result) => sum + result.percent, 0) / quizzes.length) : 0;
    const health = Math.round(Object.values(session.gauges).reduce((sum, value) => sum + value, 0) / 4);
    const branch = Math.round((finite(session.openingQuality, 50) + finite(session.callbackQuality, 50)) / 2);
    const judgement = Math.round(skill * 0.65 + health * 0.2 + branch * 0.15);
    const last = session.results.find(result => result.gameId === 'gauntlet');
    const minResource = Math.min(...Object.values(session.gauges));
    if (session.failed) return { title: 'Your access has been revoked.', stamp: 'RUN ENDED', tier: 'bad', subtitle: 'A resource hit zero before you got through Friday. The work remains. Your keycard does not.', skill, health, branch, judgement, note: 'Good quiz scores cannot repair an exhausted team or a broken client relationship.' };
    if (skill < 60 || judgement < 60 || !last?.passed) return { title: 'You made it to the weekend.', stamp: 'SURVIVED / REVIEW REQUIRED', tier: 'warn', subtitle: 'The office is still standing. Your performance review contains the phrase “development opportunity”.', skill, health, branch, judgement, note: 'Survival counts. Promotion still requires a stronger grasp of the work.' };
    if (skill >= 80 && judgement >= 80 && minResource >= 35 && branch >= 60) return { title: 'A promotion. In writing.', stamp: 'EXCEEDS EXPECTATIONS', tier: 'good', subtitle: 'You read the room, protected the work and left a useful paper trail. HR has confirmed the result in an email with an attachment.', skill, health, branch, judgement, note: 'Strong knowledge, healthy resources and decisions that stood up to Friday.' };
    return { title: 'Good work. Same job title.', stamp: 'MEETS EXPECTATIONS', tier: 'good', subtitle: 'A credible week, with a few costs still to account for. Management would like you to keep doing this while it reviews the salary bands.', skill, health, branch, judgement, note: 'A solid result. A stronger balance of knowledge, resources and follow-through earns the top review.' };
  }

  function renderSummary(session) {
    const result = session.results[session.results.length - 1];
    const campaignFinal = session.mode === 'campaign' && session.phase === 'final';
    const verdict = campaignFinal ? campaignVerdict(session) : null;
    const title = verdict ? verdict.title : result.passed ? GAME_COPY[result.gameId].done : result.failed ? 'Friday got the better of you.' : 'We should revisit this.';
    const stamp = verdict ? verdict.stamp : result.failed ? 'RUN ENDED' : result.passed ? 'GAME CLEARED' : 'REVIEW REQUIRED';
    const tone = verdict ? verdict.tier : result.passed ? 'good' : result.failed ? 'bad' : 'warn';
    const skill = verdict ? verdict.skill : result.percent;
    const total = session.results.reduce((sum, item) => sum + item.score, 0);
    const failedGauge = result.failed ? industry(session).gauges.find(gauge => session.gauges[gauge.key] <= 0) : null;
    app.innerHTML = `${session.mode === 'campaign' ? campaignRail(session) : ''}<section class="view-header"><p class="eyebrow">${campaignFinal ? 'FINAL PERFORMANCE REVIEW' : session.mode === 'campaign' ? DAYS[session.step] + ' / STAGE REVIEW' : 'OPEN ARCADE / PERFORMANCE NOTE'}</p><h1 class="application-heading review-title" tabindex="-1">${pixel('document', 24)}${esc(title)}</h1><p class="view-description">${esc(verdict ? verdict.subtitle : result.passed ? 'Your clear is saved in the personnel file.' : failedGauge ? failedGauge.label + ' reached zero. Your score is recorded as an attempt; this game remains uncleared.' : 'You need at least 60% to clear this game. This attempt is recorded honestly.')}</p></section><div class="workspace-grid"><section class="review-card"><div class="review-heading"><span class="status-chip ${tone}">${esc(stamp)}</span><span class="eyebrow">${esc(industry(session).shortName)}</span></div><div class="review-grid"><div class="review-stat"><span>${campaignFinal ? 'KNOWLEDGE' : 'RESULT'}</span><strong>${skill}<small>%</small></strong><p>${campaignFinal ? 'Average of the first five stages' : result.gameId === 'gauntlet' ? 'Judgement across three decisions' : result.correct + ' correct / ' + session.game.possible + ' available'}</p></div><div class="review-stat"><span>${campaignFinal ? 'WEEK SCORE' : 'STAGE POINTS'}</span><strong>${scoreLabel(campaignFinal ? total : result.score)}</strong><p>${campaignFinal ? 'Earned through the full run' : 'of ' + result.possible + ' available points'}</p></div><div class="review-stat"><span>${session.mode === 'campaign' || result.gameId === 'gauntlet' ? 'EVIDENCE CREDITS' : 'BEST RESULT'}</span><strong>${session.mode === 'campaign' || result.gameId === 'gauntlet' ? session.leverage : store.records[recordKey(session.industry, result.gameId)].bestPercent + '%'}</strong><p>${session.mode === 'campaign' && session.phase !== 'final' ? 'Carried into Friday' : result.gameId === 'gauntlet' ? 'Remaining after decisions' : 'Verified across your attempts'}</p></div></div>${campaignFinal ? `<div class="review-details"><h2>The week on the record.</h2><div class="record-list">${session.results.map((row, index) => `<div class="record-row"><span class="record-number">0${index + 1}</span><span>${GAME_COPY[row.gameId].short}</span><strong>${row.percent}%</strong><span class="status-chip ${row.passed ? 'good' : 'warn'}">${row.passed ? 'CLEARED' : row.failed ? 'ENDED' : 'REVIEW'}</span></div>`).join('')}</div><p class="quiet-note">Each stage contributes equally to knowledge. Your final review also considers remaining resources and the decisions in your email thread.</p></div>` : `<p class="sync-note"><span>SYN-C / OFFICE ASSISTANT</span>${result.passed ? '“A measurable result. I will alert the people who prefer adjectives.”' : '“The system has recorded what happened. I appreciate this is a change of policy.”'}</p>`}<div class="action-row">${session.phase === 'stageSummary' ? button('next-stage', `Continue to ${['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'the Friday inbox'][session.step]} →`) : session.mode === 'campaign' ? button('new-week', 'Try a different reply ↗') : button('replay', 'Play this game again ↗')}${button('home', 'Back to inbox', '', 'btn btn-secondary')}</div>${session.phase === 'stageSummary' ? '<p class="quiet-note">You can continue the story even if a stage needs another attempt. Its clear remains locked until you earn 60%.</p>' : ''}</section><aside class="side-card">${campaignFinal ? `<p class="eyebrow">MONDAY → FRIDAY</p><h2>The thread remembers.</h2>${session.branchLog.map(row => `<div class="branch-receipt"><span>${row.when}</span><h3>${esc(row.label)}</h3><p>${esc(row.outcome)}</p></div>`).join('')}<p class="closing-note">${esc(callbackData(session).closing || '')}</p>` : `<p class="eyebrow">ON FILE</p><h2>${esc(GAME_COPY[result.gameId].short)}</h2><div class="stat-row"><span>Cleared this time</span><strong>${result.passed ? 'YES' : 'NO'}</strong></div><div class="stat-row"><span>Best verified result</span><strong>${store.records[recordKey(session.industry, result.gameId)].bestPercent}%</strong></div><div class="stat-row"><span>Attempts</span><strong>${store.records[recordKey(session.industry, result.gameId)].attempts}</strong></div>`}${(campaignFinal || result.gameId === 'gauntlet') ? `<div class="review-resource-heading">FINAL RESOURCES</div>${renderGaugeGrid(session)}` : ''}${verdict ? `<p class="quiet-note">${esc(verdict.note)}</p>` : ''}</aside></div>`;
  }

  function nextStage() {
    const session = current();
    if (!session || session.phase !== 'stageSummary' || session.mode !== 'campaign' || session.step >= 5) return;
    session.step += 1;
    beginGame(session, GAME_IDS[session.step]);
    sound(); render();
  }

  function renderRecords() {
    const attempts = countAttempts();
    app.innerHTML = `<section class="view-header"><p class="eyebrow">PERSONNEL FILE / FOR YOUR RECORDS</p><h1 class="application-heading" tabindex="-1">${pixel('records', 24)}Personnel Records</h1><p class="view-description">Attempts, best results and genuine clears. A participation trophy has not been requested.</p></section><div class="metric-grid"><div class="metric-card"><span>GAMES CLEARED</span><strong>${countCleared()}<small> / 42</small></strong></div><div class="metric-card"><span>COMPLETED ATTEMPTS</span><strong>${attempts}</strong></div><div class="metric-card"><span>BEST SCORES COMBINED</span><strong>${scoreLabel(bestPoints())}</strong></div></div><section class="mail-card records-table-card"><div class="mail-toolbar"><span class="status-chip">COMPETENCY MATRIX</span><span>60% TO CLEAR</span></div><div class="table-scroll"><table class="records-table"><caption class="sr-only">Best verified result by industry and game. A tick denotes a cleared game.</caption><thead><tr><th scope="col">Department</th>${MINI_GAMES.map(game => `<th scope="col">${esc(GAME_COPY[game.id].short)}</th>`).join('')}</tr></thead><tbody>${Object.values(INDUSTRIES).map(ind => `<tr><th scope="row">${esc(ind.shortName)}</th>${GAME_IDS.map(gameId => {
      const record = store.records[recordKey(ind.id, gameId)];
      return `<td><button type="button" class="matrix-result${record?.cleared ? ' cleared' : ''}" data-action="matrix-game" data-sector="${ind.id}" data-game="${gameId}" aria-label="Play ${GAME_COPY[gameId].short} in ${esc(ind.name)}. ${record?.attempts ? 'Best ' + record.bestPercent + ' percent' + (record.cleared ? ', cleared' : ', not cleared') : 'Not attempted'}">${record?.attempts ? `${record.cleared ? '✓ ' : ''}${record.bestPercent}%` : '—'}</button></td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div><div class="card-footer">A failed Friday is recorded as an attempt. Zero stays zero. Best scores can improve; replaying cannot inflate them.</div></section>${store.history.length ? `<section class="history-section"><div class="section-heading"><h2>Workweek reviews.</h2></div><div class="record-list">${[...store.history].reverse().map(row => `<div class="record-row history-row"><span>${dateLabel(row.date)}</span><strong>${esc(INDUSTRIES[row.industry].shortName)}</strong><span>${esc(row.verdict)}</span><span class="status-chip ${row.tier}">${row.skill}% KNOWLEDGE</span></div>`).join('')}</div></section>` : '<p class="empty-state">Your first complete workweek will appear here. HR is waiting patiently.</p>'}${store.legacy?.imported ? `<details class="legacy-details"><summary>Previous-edition archive</summary><p>These historical scores used a different scale and could include unearned completion marks. They are retained for reference and do not unlock current clears.</p><div class="record-list">${Object.entries(store.records).filter(([, record]) => record.legacyScore).map(([key, record]) => `<div class="record-row"><span>${esc(key.replace('_', ' / '))}</span><strong>${scoreLabel(record.legacyScore)} legacy points</strong></div>`).join('') || '<p>No individual legacy scores were available.</p>'}</div></details>` : ''}<div class="action-row">${button('home', 'Back to inbox →')}</div>`;
  }

  function collectSent() {
    const receipts = [];
    for (const session of Object.values(store.sessions)) {
      if (!session) continue;
      const ind = industry(session);
      for (const [index, entry] of session.branchLog.entries()) {
        const opening = session.openingId ? openingChoice(session) : null;
        const callback = opening?.callback;
        const response = entry.when === 'MONDAY' ? opening : callback?.choices.find(choice => choice.id === session.callbackId);
        receipts.push({ id: session.id + ':branch:' + index, department: ind.shortName, from: 'You', to: story(session).from, when: entry.when === 'MONDAY' ? 'Mon 08:58' : 'Fri 16:43', subject: entry.when === 'MONDAY' ? 'RE: ' + story(session).subject : callback?.subject || 'Follow-up', reply: response?.detail || entry.label, outcome: entry.outcome, label: entry.label, source: 'Workweek email', points: null });
      }
      const games = session.results.map(result => ({ id: result.gameId, answers: result.answers || [] }));
      if (session.game && !session.game.recorded) games.push({ id: session.game.id, answers: session.game.answers });
      for (const game of games) {
        for (const [answerIndex, answer] of game.answers.entries()) {
          let subject = '', reply = '', outcome = '', to = 'Internal archive';
          const question = answer.question;
          if (game.id === 'decoder') { const round = ind.decoder[question]; subject = round.quote; reply = round.options[answer.picked] || 'No reply before the timer expired.'; outcome = round.note; to = round.sender; }
          if (game.id === 'whosaid') { const round = ind.whosaid[question]; subject = round.quote; reply = round.roles[answer.picked] || 'No answer before the timer expired.'; outcome = round.bio; }
          if (game.id === 'salad') { const round = ind.salad[question]; subject = round.prompt; reply = answer.sentence || 'The draft was left blank.'; outcome = round.translation; }
          if (game.id === 'odd') { const round = ind.odd[question]; subject = round.prompt; reply = round.items[answer.picked]?.text || 'No answer before the timer expired.'; outcome = round.items.find(item => item.isOdd).reason; }
          if (game.id === 'jeopardy') { const round = ind.jeopardy[question.col].clues[question.row]; subject = round.clue; reply = round.choices[answer.picked] || 'No answer before the timer expired.'; outcome = 'Correct answer: ' + round.choices[round.answer]; }
          if (game.id === 'gauntlet') { const round = ind.gauntlet[question]; const selected = round[answer.picked]; subject = round.title; reply = selected.preview; outcome = selected.outcome; to = round.speaker; }
          receipts.push({ id: session.id + ':' + game.id + ':' + answerIndex, department: ind.shortName, from: 'You', to, when: (session.mode === 'campaign' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Fri'][GAME_IDS.indexOf(game.id)] : 'Arcade') + ' / ' + (answerIndex + 1), subject, reply, outcome, label: APPLICATIONS[game.id].name, source: APPLICATIONS[game.id].file, points: answer.score });
        }
      }
    }
    return receipts;
  }

  function renderSent() {
    const receipts = collectSent();
    app.innerHTML = `<section class="mail-client"><div class="client-toolbar"><h1 class="application-heading" tabindex="-1">${pixel('sent', 24)}Sent Items (${receipts.length})</h1>${button('home', pixel('inbox', 20) + ' Inbox', '', 'btn btn-toolbar')}</div><div class="mail-folderbar"><span>Folder:</span><strong>C:\\OFFICE\\SENT</strong></div>${receipts.length ? `<div class="sent-table" role="group" aria-label="Sent messages"><div class="sent-table-head"><span>To / Application</span><span>Subject</span><span>Sent</span></div>${receipts.map((receipt, index) => `<button type="button" class="sent-row" data-action="receipt" data-receipt="${index}"><span>${pixel('envelope', 16)}${esc(receipt.department)} / ${esc(receipt.label)}</span><strong>${esc(receipt.subject)}</strong><time>${esc(receipt.when)}</time></button>`).join('')}</div>` : `<div class="sent-empty">${pixel('sent', 48)}<h2>No sent items.</h2><p>Replies and game decisions will appear here as you make them. The absence of a paper trail is currently innocent.</p>${button('home', 'Open Inbox', '', 'btn btn-secondary')}</div>`}<div class="client-status"><span>${receipts.length} items</span><span>Read-only archive</span><span>Current saved workweek and arcade run</span></div></section><p class="quiet-note">Opening a receipt does not resend it, change its result or spend credits.</p>`;
  }

  function updateDesktop() {
    const win = document.getElementById('app-window');
    if (win) { win.hidden = windowHidden; win.classList.toggle('window-minimized', windowHidden); win.classList.toggle('window-maximized', windowMaximized); }
    document.body.classList.toggle('desktop-window-hidden', windowHidden);
    const idle = document.getElementById('desktop-idle');
    if (idle) idle.hidden = !windowHidden;
    const notice = document.getElementById('desktop-notice');
    if (notice) notice.hidden = noticeDismissed;
    const status = document.getElementById('window-status');
    if (status) status.textContent = !storageAvailable ? 'Unable to save. Keep this window open.' : store.view === 'sent' ? 'Sent Items — read-only archive.' : store.view === 'session' ? 'Progress saved. Your latest decision is on file.' : 'Ready. Subject to approval.';
    const maxButton = document.getElementById('btn-window-maximize');
    if (maxButton) { maxButton.setAttribute('aria-label', windowMaximized ? 'Restore window size' : 'Maximize window'); maxButton.setAttribute('aria-pressed', String(windowMaximized)); }
    const session = current();
    let clock = '08:57', day = 'MON';
    if (store.view === 'session' && session?.mode === 'campaign') {
      if (['callback', 'callbackFeedback'].includes(session.phase)) { day = 'FRI'; clock = '16:42'; }
      else if (session.game) { const parts = DAYS[session.step].split(' · '); day = parts[0].slice(0, 3).toUpperCase(); clock = parts[1]; }
    }
    for (const [id, value] of [['task-clock', clock], ['calendar-time', clock], ['calendar-day', day], ['desktop-time', clock], ['desktop-day', day]]) { const node = document.getElementById(id); if (node) node.textContent = value; }
    const clockButton = document.getElementById('task-clock');
    if (clockButton) clockButton.setAttribute('aria-label', day + ' ' + clock + '. Open workweek clock');
    for (const [id, active] of [['task-inbox', !windowHidden && store.view !== 'records'], ['task-records', !windowHidden && store.view === 'records']]) { const node = document.getElementById(id); if (node) { node.classList.toggle('active', active); node.setAttribute('aria-pressed', String(active)); } }
    const desktopInbox = document.getElementById('desktop-inbox-count');
    if (desktopInbox) desktopInbox.textContent = 'Inbox (1)';
    const desktopSent = document.getElementById('desktop-sent-count');
    if (desktopSent) desktopSent.textContent = 'Sent (' + collectSent().length + ')';
  }

  function hideWindow(closed = false) {
    closeMenu(false); pauseTimer(); save(); windowHidden = true; updateDesktop();
    document.getElementById('task-inbox')?.focus({ preventScroll: true });
    announce(closed ? 'Application closed. Your progress is saved. Open Inbox to resume.' : 'Application minimized. Your progress is saved and the timer is paused.');
  }

  function restoreWindow() {
    windowHidden = false; updateDesktop(); syncTimer();
    app.querySelector('h1, h2')?.focus({ preventScroll: true });
  }

  function maximizeWindow() {
    windowMaximized = !windowMaximized; windowHidden = false; updateDesktop(); syncTimer();
    announce(windowMaximized ? 'Window maximized.' : 'Window size restored.');
  }

  function menuItems(kind) {
    const saved = activeRun('campaign');
    const item = (action, label, iconName, extra = '') => ({ action, label, iconName, extra });
    if (kind === 'start') return [item('desktop-inbox', 'Inbox', 'inbox'), item('sent', 'Sent Items', 'sent'), item('desktop-records', 'Personnel', 'records'), null, ...GAME_IDS.map(id => item('start-game', APPLICATIONS[id].name, APPLICATIONS[id].icon, `data-game="${id}"`)), null, item('settings', 'Settings', 'settings'), item('desktop-help', 'Help', 'help')];
    if (kind === 'file') return [item('start-campaign', 'New workweek', 'envelope'), item('resume', 'Resume saved workweek', 'calendar', `data-mode="campaign"${saved ? '' : ' disabled'}`), item('sent', 'Sent Items', 'sent'), null, item('save-progress', 'Save progress', 'document'), null, item('desktop-minimize', 'Minimize', 'computer'), item('desktop-close', 'Close window', 'computer')];
    if (kind === 'view') return [item('home', 'Inbox', 'inbox'), item('sent', 'Sent Items', 'sent'), item('records', 'Personnel', 'records'), null, item('desktop-maximize', windowMaximized ? 'Restore window' : 'Maximize window', 'computer'), item('settings', 'Working conditions', 'settings'), item('toggle-sound', store.settings.sound ? 'Sound: on' : 'Sound: off', store.settings.sound ? 'soundOn' : 'soundOff')];
    return [item('desktop-help', 'How to play', 'book'), item('desktop-sync', 'SYN-C assistant', 'assistant'), null, item('desktop-about', 'About Reply All, 1998', 'computer')];
  }

  function openMenu(kind, anchor) {
    if (dialog) return;
    if (menu?.kind === kind) { closeMenu(); return; }
    closeMenu(false); pauseTimer(); menu = { kind, anchor };
    anchor.setAttribute('aria-expanded', 'true');
    menusRoot.innerHTML = `<div class="desktop-menu${kind === 'start' ? ' start-menu' : ''}" role="menu" aria-label="${kind === 'start' ? 'Start' : kind[0].toUpperCase() + kind.slice(1)} menu">${kind === 'start' ? '<div class="start-menu-brand">REPLY ALL <strong>1998</strong></div>' : ''}<div class="menu-items">${menuItems(kind).map(item => item ? `<button type="button" role="menuitem" class="menu-item" data-action="${item.action}" ${item.extra}>${pixel(item.iconName, 20)}<span>${item.label}</span></button>` : '<div class="menu-separator" role="separator"></div>').join('')}</div></div>`;
    const panel = menusRoot.querySelector('.desktop-menu');
    const anchorBounds = anchor.getBoundingClientRect();
    const bounds = panel.getBoundingClientRect();
    panel.style.position = 'fixed';
    panel.style.left = Math.max(4, Math.min(anchorBounds.left, window.innerWidth - bounds.width - 8)) + 'px';
    panel.style.top = Math.max(4, kind === 'start' ? anchorBounds.top - bounds.height - 4 : Math.min(anchorBounds.bottom + 2, window.innerHeight - bounds.height - 8)) + 'px';
    panel.querySelector('[role="menuitem"]:not([disabled])')?.focus({ preventScroll: true });
  }

  function closeMenu(restore = true) {
    if (!menu) return;
    const anchor = menu.anchor; menu = null; menusRoot.innerHTML = '';
    anchor?.setAttribute('aria-expanded', 'false');
    if (restore && anchor?.isConnected) anchor.focus({ preventScroll: true });
    syncTimer();
  }

  function desktopInfo(kind) {
    if (kind === 'help') return openDialog({ type: 'info', title: 'How to survive the working week', icon: 'book', paragraphs: ['Open the unread email to start a six-stage workweek. Your first reply changes the message that returns on Friday.', 'The six application icons launch standalone games. Earn at least 60% to clear a game. Friday also requires all four resources to stay above zero.', 'In a workweek, clear a stage for one evidence credit; a perfect result earns two. Inspect Friday evidence for one credit per case. A considered response costs two.', 'Progress saves after every action. Inbox returns to the main screen; minimizing or closing the window preserves the run. Open Sent Items to inspect the replies you actually sent.'] });
    if (kind === 'about') return openDialog({ type: 'info', title: 'Reply All, 1998', icon: 'computer', paragraphs: ['Per My Last Email — Corporate Survival Software', 'Seven departments. Six applications. Forty-two opportunities to demonstrate transferable disappointment.', 'A fictional late-1990s desktop. The technology is nostalgic; the emails have survived several reorganisations.', 'Version 1998.3 · Your progress stays in this browser. No accounts, external assets or network requests are required.'] });
    if (kind === 'clock') return openDialog({ type: 'info', title: 'Workweek clock', icon: 'clock', paragraphs: ['This clock follows your place in the story, from Monday at 08:57 to Friday at 16:59.', 'It does not count down your afternoon. Optional question timers can be enabled in Settings and pause when you minimize the application, open a menu or switch away.'] });
    const session = current();
    const tip = session?.phase === 'game' ? GAME_COPY[session.gameId].intro + ' ' + GAME_COPY[session.gameId].note : session?.phase === 'opening' ? 'Read the email and choose one reply. It will be quoted back to you on Friday.' : 'Open the unread email for the full workweek, or launch an application for a shorter game.';
    return openDialog({ type: 'info', title: 'SYN-C is available', icon: 'assistant', paragraphs: [tip, 'Your progress is saved after every decision. Sent Items contains your paper trail.', 'I have indexed the relevant procedures. None of them explain why this meeting exists.'] });
  }

  function timerEligible() {
    const session = current();
    const game = session?.game;
    return !!(store.settings.timed && store.view === 'session' && session?.phase === 'game' && game && !game.feedback && game.id !== 'gauntlet' && (game.id !== 'jeopardy' || game.clue) && !dialog && !menu && !windowHidden && !document.hidden);
  }

  function pauseTimer(persist = true) {
    if (timer) {
      const game = current()?.game;
      if (game && lastTick) game.remainingMs = Math.max(0, game.remainingMs - Math.max(0, Date.now() - lastTick));
      clearInterval(timer); timer = null; lastTick = 0;
      if (persist) save();
    }
  }

  function syncTimer() {
    if (!timerEligible()) { pauseTimer(false); return; }
    if (timer) return;
    lastTick = Date.now();
    timer = setInterval(() => {
      if (!timerEligible()) { pauseTimer(); return; }
      const game = current().game;
      const now = Date.now();
      game.remainingMs = Math.max(0, game.remainingMs - (now - lastTick));
      lastTick = now;
      const bar = document.getElementById('timer-fill');
      const label = document.getElementById('timer-label');
      if (bar) { bar.style.width = game.remainingMs / game.timeLimit * 100 + '%'; bar.classList.toggle('urgent', game.remainingMs < 10000); }
      if (label) label.textContent = Math.ceil(game.remainingMs / 1000) + 's';
      const second = Math.ceil(game.remainingMs / 1000);
      if (second !== savedAtSecond) { save(); savedAtSecond = second; }
      if (game.remainingMs <= 0) {
        pauseTimer(false);
        if (game.id === 'salad') submitSalad(true); else answer(-1, true);
      }
    }, 200);
  }

  function openDialog(data) {
    closeMenu(false);
    pauseTimer();
    returnFocus = document.activeElement;
    dialog = data;
    drawDialog();
    setAppInert(true);
    document.body.classList.add('dialog-open');
    dialogRoot.querySelector('h2')?.focus({ preventScroll: true });
  }

  function setAppInert(value) {
    const shell = app.closest('.app-shell') || app.closest('.app-layout');
    if (shell) shell.inert = value;
    else {
      app.inert = value;
      for (const id of ['app-nav', 'btn-home', 'btn-sound', 'btn-settings']) document.getElementById(id).inert = value;
    }
  }

  function drawDialog() {
    if (!dialog) return;
    if (dialog.type === 'receipt') {
      const receipt = dialog.receipt;
      dialogRoot.innerHTML = `<div class="dialog-backdrop"><section class="dialog-panel receipt-window" role="dialog" aria-modal="true" aria-labelledby="dialog-heading"><div class="dialog-top"><p class="eyebrow">Sent Items — Read Only</p>${button('close-dialog', '×', 'aria-label="Close receipt"', 'dialog-close')}</div><h2 id="dialog-heading" tabindex="-1">${pixel('envelope', 24)}${esc(receipt.subject)}</h2><dl class="message-addresses"><div><dt>From:</dt><dd>You</dd></div><div><dt>To:</dt><dd>${esc(receipt.to)}</dd></div><div><dt>Sent:</dt><dd>${esc(receipt.when)} · ${esc(receipt.department)}</dd></div></dl><div class="receipt-body"><p class="receipt-label">YOUR RESPONSE</p><p>${esc(receipt.reply)}</p><hr><p class="receipt-label">RECORDED OUTCOME${receipt.points === null ? '' : ' / ' + receipt.points + ' POINTS'}</p><p>${esc(receipt.outcome)}</p></div><div class="dialog-actions">${button('close-dialog', 'Close', '', 'btn btn-secondary')}</div></section></div>`;
    } else if (dialog.type === 'info') {
      dialogRoot.innerHTML = `<div class="dialog-backdrop"><section class="dialog-panel info-window" role="dialog" aria-modal="true" aria-labelledby="dialog-heading"><div class="dialog-top"><p class="eyebrow">Per My Last Email — ${esc(dialog.title)}</p>${button('close-dialog', '×', 'aria-label="Close window"', 'dialog-close')}</div><h2 id="dialog-heading" tabindex="-1">${pixel(dialog.icon, 32)}${esc(dialog.title)}</h2><div class="info-copy">${paragraphs(dialog.paragraphs)}</div><div class="dialog-actions">${button('close-dialog', 'OK', '', 'btn btn-primary')}</div></section></div>`;
    } else if (dialog.type === 'settings') {
      dialogRoot.innerHTML = `<div class="dialog-backdrop"><section class="dialog-panel" role="dialog" aria-modal="true" aria-labelledby="dialog-heading"><div class="dialog-top"><p class="eyebrow">WORKING CONDITIONS</p>${button('close-dialog', '×', 'aria-label="Close settings"', 'dialog-close')}</div><h2 id="dialog-heading" tabindex="-1">Set your own pace.</h2><p>The clock is optional. The office politics are included.</p><div class="setting-row"><div><h3>Timed questions</h3><p>35 seconds per question; 60 for sentence building; 30 for a trivia clue. Friday decisions stay untimed.</p></div><button type="button" class="toggle-button" data-action="toggle-timed" aria-pressed="${store.settings.timed}">${store.settings.timed ? 'On' : 'Off'}</button></div><div class="setting-row"><div><h3>Sound effects</h3><p>Quiet clicks and answer cues. No ambient open-plan office.</p></div><button type="button" class="toggle-button" data-action="toggle-sound" aria-pressed="${store.settings.sound}">${store.settings.sound ? 'On' : 'Off'}</button></div><p class="quiet-note">Timers pause while this panel is open and when you switch away from the tab. Progress saves after each action.</p><div class="dialog-actions">${button('close-dialog', 'Back to work →')}</div></section></div>`;
    } else {
      dialogRoot.innerHTML = `<div class="dialog-backdrop"><section class="dialog-panel" role="dialog" aria-modal="true" aria-labelledby="dialog-heading"><div class="dialog-top"><p class="eyebrow">SAVED AT YOUR DESK</p>${button('close-dialog', '×', 'aria-label="Cancel"', 'dialog-close')}</div><h2 id="dialog-heading" tabindex="-1">${esc(dialog.title)}</h2><p>${esc(dialog.text)}</p><div class="dialog-actions">${button('dialog-resume', 'Resume saved run →')}${button('confirm-start', 'Start fresh', '', 'btn btn-secondary')}${button('close-dialog', 'Cancel', '', 'btn btn-quiet')}</div></section></div>`;
    }
  }

  function closeDialog(restore = true) {
    if (!dialog) return;
    dialog = null; dialogRoot.innerHTML = '';
    document.body.classList.remove('dialog-open');
    setAppInert(false);
    if (restore && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
    syncTimer();
  }

  function goHome() {
    pauseTimer();
    if (store.view === 'session' && current()) store.selectedIndustry = current().industry;
    store.view = 'hub';
    sound(); render();
  }

  function resume(mode) {
    if (!store.sessions[mode]) return;
    store.activeMode = mode; store.selectedIndustry = store.sessions[mode].industry; store.view = 'session';
    render(); announce('Saved run resumed.');
  }

  function dispatch(action, element) {
    const data = element.dataset;
    if (!dialog && action.startsWith('menu-')) return openMenu(action.slice(5), element);
    if (menu) closeMenu(false);
    if (dialog && !['close-dialog', 'toggle-timed', 'toggle-sound', 'dialog-resume', 'confirm-start'].includes(action)) return;
    if (action === 'desktop-minimize') return hideWindow(false);
    if (action === 'desktop-close') return hideWindow(true);
    if (action === 'desktop-maximize') return maximizeWindow();
    if (action === 'desktop-inbox' || action === 'restore-window') { restoreWindow(); render('none'); return; }
    if (action === 'desktop-records') { restoreWindow(); store.view = 'records'; render(); return; }
    if (action === 'desktop-sync' || action === 'assistant') return desktopInfo('sync');
    if (action === 'desktop-clock') return desktopInfo('clock');
    if (action === 'desktop-help') return desktopInfo('help');
    if (action === 'desktop-about') return desktopInfo('about');
    if (action === 'dismiss-notice') { noticeDismissed = true; updateDesktop(); announce('System notice dismissed.'); return; }
    if (action === 'save-progress') { pauseTimer(); save(); announce(storageAvailable ? 'Progress saved.' : 'Progress could not be saved in this browser.'); syncTimer(); return; }
    if (action === 'sent') { pauseTimer(); restoreWindow(); store.view = 'sent'; render(); return; }
    if (action === 'receipt') { const receipt = collectSent()[Number(data.receipt)]; if (receipt) openDialog({ type: 'receipt', receipt }); return; }
    if (['home', 'sector', 'records', 'start-campaign', 'start-game', 'matrix-game', 'resume'].includes(action)) restoreWindow();
    if (action === 'home') return goHome();
    if (action === 'sector') { pauseTimer(); if (!INDUSTRIES[data.sector]) return; store.selectedIndustry = data.sector; store.view = 'hub'; sound(); render('none'); return; }
    if (action === 'records') { pauseTimer(); store.view = 'records'; sound(); render(); return; }
    if (action === 'start-campaign') return start('campaign', null);
    if (action === 'start-game' && GAME_IDS.includes(data.game)) return start('arcade', data.game);
    if (action === 'matrix-game' && INDUSTRIES[data.sector] && GAME_IDS.includes(data.game)) { store.selectedIndustry = data.sector; return start('arcade', data.game); }
    if (action === 'resume') return resume(data.mode);
    if (action === 'opening-choice') return chooseOpening(Number(data.index));
    if (action === 'callback-choice') return chooseCallback(Number(data.index));
    if (action === 'answer') return answer(Number(data.index));
    if (action === 'tile') return chooseTile(Number(data.index));
    if (action === 'remove-tile') return chooseTile(Number(data.index), true);
    if (action === 'salad-clear') { const game = current()?.game; if (game?.id === 'salad' && !game.feedback) { game.selected = []; render('none'); app.querySelector('[data-action="tile"]')?.focus({ preventScroll: true }); } return; }
    if (action === 'salad-submit') return submitSalad();
    if (action === 'clue') return selectClue(Number(data.col), Number(data.row));
    if (action === 'inspect') return inspect(Number(data.index));
    if (action === 'gauntlet-choice') return gauntletChoice(data.choice);
    if (action === 'continue') return continueSession();
    if (action === 'next-stage') return nextStage();
    if (action === 'new-week') return start('campaign', null, true);
    if (action === 'replay') return start('arcade', current()?.gameId, true);
    if (action === 'settings') return openDialog({ type: 'settings' });
    if (action === 'toggle-sound') {
      store.settings.sound = !store.settings.sound; save(); sound('correct');
      if (dialog) { drawDialog(); dialogRoot.querySelector('[data-action="toggle-sound"]')?.focus(); }
      else render('none');
      return;
    }
    if (action === 'toggle-timed') {
      store.settings.timed = !store.settings.timed;
      const game = current()?.game;
      if (store.settings.timed && game && !game.feedback) game.remainingMs = game.timeLimit;
      save(); drawDialog(); dialogRoot.querySelector('[data-action="toggle-timed"]')?.focus();
      return;
    }
    if (action === 'close-dialog') { const needsRender = dialog?.type === 'settings'; closeDialog(true); if (needsRender) { render('none'); document.getElementById('btn-settings').focus({ preventScroll: true }); } return; }
    if (action === 'dialog-resume') { const mode = dialog.mode; closeDialog(false); return resume(mode); }
    if (action === 'confirm-start') { const { mode, gameId, industry: selectedIndustry } = dialog; closeDialog(false); store.selectedIndustry = selectedIndustry; return start(mode, gameId, true); }
  }

  document.addEventListener('click', event => {
    const element = event.target.closest('[data-action]');
    if (!element) { if (menu && !event.target.closest('#desktop-menus')) closeMenu(false); return; }
    if (element.disabled || element.closest('[inert]')) return;
    dispatch(element.dataset.action, element);
  });
  document.getElementById('btn-home').dataset.action = 'home';
  document.getElementById('btn-sound').dataset.action = 'toggle-sound';
  document.getElementById('btn-settings').dataset.action = 'settings';
  const desktopControls = {
    'btn-window-minimize': 'desktop-minimize', 'btn-window-maximize': 'desktop-maximize', 'btn-window-close': 'desktop-close',
    'btn-start': 'menu-start', 'btn-menu-file': 'menu-file', 'btn-menu-view': 'menu-view', 'btn-menu-help': 'menu-help',
    'task-inbox': 'desktop-inbox', 'task-records': 'desktop-records', 'task-sync': 'desktop-sync', 'task-clock': 'desktop-clock',
    'desktop-inbox': 'desktop-inbox', 'desktop-sent': 'sent', 'desktop-calendar': 'desktop-clock'
  };
  for (const [id, action] of Object.entries(desktopControls)) {
    const control = document.getElementById(id);
    if (!control) continue;
    control.dataset.action = action;
    if (action.startsWith('menu-')) { control.setAttribute('aria-haspopup', 'menu'); control.setAttribute('aria-expanded', 'false'); }
  }
  document.addEventListener('keydown', event => {
    if (menu && !dialog) {
      const nodes = [...menusRoot.querySelectorAll('[role="menuitem"]:not([disabled])')];
      const index = nodes.indexOf(document.activeElement);
      if (event.key === 'Escape') { event.preventDefault(); closeMenu(); return; }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? nodes.length - 1 : event.key === 'ArrowDown' ? (index + 1) % nodes.length : (index - 1 + nodes.length) % nodes.length;
        nodes[next]?.focus(); return;
      }
      if (event.key === 'Tab') { closeMenu(); return; }
    }
    if (!dialog) return;
    if (event.key === 'Escape') { event.preventDefault(); const settingsOpen = dialog.type === 'settings'; closeDialog(); if (settingsOpen) { render('none'); document.getElementById('btn-settings').focus({ preventScroll: true }); } return; }
    if (event.key !== 'Tab') return;
    const nodes = [...dialogRoot.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(node => node.getClientRects().length);
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (event.shiftKey && (document.activeElement === first || !nodes.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !nodes.includes(document.activeElement))) { event.preventDefault(); first.focus(); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseTimer(); else syncTimer(); });
  window.addEventListener('pagehide', () => { pauseTimer(); save(); });
  window.addEventListener('beforeunload', () => { pauseTimer(); save(); });

  document.querySelectorAll('[data-icon]').forEach(node => {
    node.innerHTML = pixel(node.dataset.icon, Number(node.dataset.iconSize) || 24);
  });
  const clockControl = document.getElementById('task-clock');
  if (clockControl && clockControl.tagName !== 'BUTTON') {
    clockControl.setAttribute('role', 'button'); clockControl.tabIndex = 0;
    clockControl.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && !dialog && !menu) { event.preventDefault(); desktopInfo('clock'); }
    });
  }
  window.PMLE = Object.freeze({ getState: () => copy(store) });
  window.pmle = Object.freeze({ snapshot: () => copy(store) });
  render();
})();
