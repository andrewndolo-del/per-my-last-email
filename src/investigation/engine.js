(() => {
  'use strict';
  const CASE = OFFICE_CASE;
  const KEY = 'pmle_productivity_paradox_v1';
  const VERSION = 1;
  const app = document.getElementById('office-app');
  const nav = document.getElementById('office-nav');
  const hud = document.getElementById('office-status');
  const dialogRoot = document.getElementById('office-dialog-root');
  const live = document.getElementById('office-live');
  const items = value => Array.isArray(value) ? value : Object.entries(value || {}).map(([id, item]) => ({ id, ...item }));
  const rooms = items(CASE.rooms), cast = items(CASE.cast), evidence = items(CASE.evidence), claims = items(CASE.claims);
  const roomBy = Object.fromEntries(rooms.map(item => [item.id, item]));
  const personBy = Object.fromEntries(cast.map(item => [item.id, item]));
  const evidenceBy = Object.fromEntries(evidence.map(item => [item.id, item]));
  const claimBy = Object.fromEntries(claims.map(item => [item.id, item]));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const list = value => Array.isArray(value) ? value : value ? [value] : [];
  const text = value => typeof value === 'string' || typeof value === 'number' ? String(value) : value?.text || value?.label || value?.name || '';
  const paras = value => list(value).map(item => `<p>${esc(text(item))}</p>`).join('');
  const clamp = value => Math.max(0, Math.min(100, Number(value) || 0));
  const clone = value => JSON.parse(JSON.stringify(value));
  const icon = (name, size = 24) => typeof retroIcon === 'function' ? retroIcon(name, size) : '';
  const portrait = (id, size = 72) => typeof officePortrait === 'function' ? officePortrait(id, size) : icon('personnel', size);
  const scene = id => typeof officeScene === 'function' ? officeScene(id) : '';
  const labelRole = role => String(role).replace(/[_-]/g, ' ');
  let storageOK = true;
  let state = load();
  let modal = state.modal?.type === 'evidence' && evidenceBy[state.modal.id] ? clone(state.modal) : null;
  let returnFocus = null;

  function newDraft() { return { conclusionId: '', evidenceIds: [], confidence: 'medium', alternativeId: '', assessment: null, lastAssessment: null, revision: 0, reviewHistory: [] }; }
  function fresh() {
    return { version: VERSION, caseId: CASE.id || 'productivity-paradox', started: false, phase: 'briefing', view: 'home', activeClaim: claims[0]?.id || null, roomId: rooms[0]?.id || 'reception', personId: null, turn: 0, visited: [], evidence: [], evidenceDetails: {}, questioned: [], dialogue: {}, dialogueMoves: [], challengeDrafts: {}, flags: [], board: Object.fromEntries(claims.map(claim => [claim.id, newDraft()])), social: { trust: 50, power: 35, relationships: Object.fromEntries(cast.map(person => [person.id, 50])) }, feed: [], events: [], mischief: [], assessedFingerprints: [], ending: null, hearingHistory: [], modal: null };
  }
  function load() {
    const base = fresh();
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      if (!saved || saved.version !== VERSION || saved.caseId !== base.caseId) return base;
      for (const key of ['started', 'turn', 'phase', 'view', 'activeClaim', 'roomId', 'personId', 'ending', 'modal']) if (saved[key] !== undefined) base[key] = saved[key];
      base.turn = Math.max(0, Math.floor(Number(base.turn) || 0));
      base.started = base.started === true;
      if (!['briefing', 'investigation', 'hearing', 'complete'].includes(base.phase)) base.phase = base.started ? 'investigation' : 'briefing';
      if (!['home', 'room', 'person', 'board', 'hearing', 'ending', 'notebook'].includes(base.view)) base.view = 'home';
      if (!claimBy[base.activeClaim]) base.activeClaim = claims[0].id;
      if (!roomBy[base.roomId]) base.roomId = rooms[0].id;
      if (base.personId && !personBy[base.personId]) { base.personId = null; base.view = 'home'; }
      for (const key of ['visited', 'evidence', 'questioned', 'dialogueMoves', 'flags', 'feed', 'events', 'mischief', 'assessedFingerprints', 'hearingHistory']) if (Array.isArray(saved[key])) base[key] = saved[key];
      base.visited = [...new Set(base.visited.filter(id => roomBy[id]))];
      base.evidence = [...new Set(base.evidence.filter(id => evidenceBy[id]))];
      for (const key of ['evidenceDetails', 'dialogue', 'challengeDrafts']) if (saved[key] && typeof saved[key] === 'object' && !Array.isArray(saved[key])) base[key] = saved[key];
      if (saved.social) {
        base.social.trust = clamp(saved.social.trust); base.social.power = clamp(saved.social.power);
        for (const person of cast) base.social.relationships[person.id] = clamp(saved.social.relationships?.[person.id] ?? 50);
      }
      for (const claim of claims) {
        const draft = saved.board?.[claim.id];
        if (!draft || typeof draft !== 'object') continue;
        const conclusions = items(claim.conclusions), alternatives = items(claim.alternatives);
        base.board[claim.id] = { ...newDraft(), ...draft, conclusionId: conclusions.some(item => item.id === draft.conclusionId) ? draft.conclusionId : '', evidenceIds: [...new Set(list(draft.evidenceIds).filter(id => base.evidence.includes(id)))].slice(0, 3), confidence: ['low', 'medium', 'high'].includes(draft.confidence) ? draft.confidence : 'medium', alternativeId: alternatives.some(item => item.id === draft.alternativeId) ? draft.alternativeId : '', reviewHistory: Array.isArray(draft.reviewHistory) ? draft.reviewHistory : [] };
      }
      return base;
    } catch (_) { storageOK = false; return base; }
  }
  function save() {
    state.modal = modal?.type === 'evidence' ? { type: 'evidence', id: modal.id } : null;
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageOK = true; } catch (_) { storageOK = false; }
  }
  function announce(message) { live.textContent = message; }
  function button(action, label, attrs = '', style = 'primary') { return `<button type="button" class="office-btn ${style}" data-office-action="${action}" ${attrs}>${label}</button>`; }
  function feed(message, type = 'office', personId = null) {
    if (!message) return;
    state.feed.push({ id: 'event-' + state.feed.length + '-' + state.turn, turn: state.turn, text: String(message), type, personId });
    if (state.feed.length > 80) state.feed = state.feed.slice(-80);
  }
  function social(effects = {}, personId = null) {
    state.social.trust = clamp(state.social.trust + (Number(effects.trust) || 0));
    state.social.power = clamp(state.social.power + (Number(effects.power) || 0));
    if (personId) state.social.relationships[personId] = clamp(state.social.relationships[personId] + (Number(effects.relationship ?? effects.trust) || 0));
  }
  function flags(item) {
    for (const flag of list(item.setsFlags)) if (!state.flags.includes(flag)) state.flags.push(flag);
    for (const flag of list(item.clearsFlags)) state.flags = state.flags.filter(value => value !== flag);
  }
  function advance(reason) {
    state.turn += 1;
    for (const event of items(CASE.events)) {
      if (state.events.includes(event.id)) continue;
      if (event.afterTurn && state.turn < event.afterTurn) continue;
      if (!requirements(event).ready) continue;
      if (event.trigger && event.trigger !== reason) continue;
      state.events.push(event.id);
      feed(event.text || event.message || event.body, event.type || 'office', event.personId || null);
      // Private notebook work never changes the social standing of its author.
      if (reason !== 'private-review' && event.effects) social(event.effects, event.personId);
    }
  }
  function hasQuestion(id, personId = null) { return state.questioned.includes(id) || (personId && state.questioned.includes(personId + ':' + id)) || state.questioned.some(key => key.endsWith(':' + id)); }
  function requirements(item = {}, personId = null) {
    const missingEvidence = list(item.requiresEvidence).filter(id => !state.evidence.includes(id));
    const anyEvidence = list(item.requiresAnyEvidence);
    const missingAny = anyEvidence.length && !anyEvidence.some(id => state.evidence.includes(id)) ? anyEvidence : [];
    const missingQuestions = list(item.requiresQuestions).filter(id => !hasQuestion(id, personId));
    const missingFlags = list(item.requiresFlags).filter(flag => !state.flags.includes(flag));
    return { ready: !missingEvidence.length && !missingAny.length && !missingQuestions.length && !missingFlags.length, missingEvidence, missingAny, missingQuestions, missingFlags };
  }
  function requirementCopy(item, personId) {
    const rule = requirements(item, personId), parts = [];
    if (rule.missingEvidence.length) parts.push('Read ' + rule.missingEvidence.map(id => evidenceBy[id]?.title || id).join(' and '));
    if (rule.missingAny.length) parts.push('Read either ' + rule.missingAny.map(id => evidenceBy[id]?.title || id).join(' or '));
    if (rule.missingQuestions.length) parts.push('Ask the earlier context question first');
    if (rule.missingFlags.length) parts.push('Follow the related conversation lead');
    return parts.join('. ') + (parts.length ? '.' : '');
  }
  function evidenceLead(id) {
    for (const person of cast) for (const question of items(person.questions)) if (list(question.evidenceIds).includes(id)) return { person, question };
    return null;
  }
  function canDiscover(item) { return state.evidence.includes(item.id) || (requirements(item).ready && item.discovery !== 'dialogue'); }
  function discover(id, via) {
    if (!evidenceBy[id] || state.evidence.includes(id)) return false;
    state.evidence.push(id); state.evidenceDetails[id] = { turn: state.turn, via };
    feed('Added to your notebook: ' + evidenceBy[id].title + '.', 'evidence');
    return true;
  }
  function draftFingerprint(id) {
    const draft = state.board[id];
    return JSON.stringify([draft.conclusionId, [...draft.evidenceIds].sort(), draft.confidence, draft.alternativeId]);
  }
  function roleCoverage(claim, ids) {
    const rules = claim.rules || {};
    const roles = new Set();
    for (const id of ids) for (const role of list(rules.evidenceRoles?.[id])) roles.add(role);
    const required = list(rules.requiredRoles);
    const missing = required.filter(role => !roles.has(role));
    const pairs = list(rules.validEvidencePairs);
    const pairOK = pairs.some(pair => list(pair).every(id => ids.includes(id)));
    const essential = list(rules.essentialEvidence);
    const missingEssential = essential.filter(id => !ids.includes(id));
    const coverage = required.length ? (required.length - missing.length) / required.length : pairOK ? 1 : ids.length >= 2 && !pairs.length ? 1 : 0;
    return { roles: [...roles], required, missing, missingEssential, coverage, sufficient: ids.length >= 2 && !missingEssential.length && (required.length ? !missing.length : pairs.length ? pairOK : ids.length >= 2) };
  }
  function assess(id) {
    const claim = claimBy[id], draft = state.board[id], rules = claim.rules || {};
    const conclusion = items(claim.conclusions).find(item => item.id === draft.conclusionId);
    const selected = draft.evidenceIds.filter(evidenceId => state.evidence.includes(evidenceId));
    const coverage = roleCoverage(claim, selected);
    const bounded = conclusion && (conclusion.kind === 'bounded' || conclusion.id === rules.correctConclusionId);
    const contradicted = conclusion?.kind === 'contradicted';
    const overclaim = conclusion?.kind === 'overclaim';
    const relevant = list(rules.relevantEvidence).length ? list(rules.relevantEvidence) : Object.keys(rules.evidenceRoles || {});
    const irrelevant = relevant.length ? selected.filter(evidenceId => !relevant.includes(evidenceId)) : [];
    const conflicts = selected.filter(evidenceId => list(conclusion?.contradictedBy).includes(evidenceId) || list(evidenceBy[evidenceId]?.contradicts).includes(conclusion?.id));
    const alternatives = items(claim.alternatives);
    const alternative = alternatives.find(item => item.id === draft.alternativeId);
    const alternativeOK = !alternatives.length || !!alternative && alternative.isPlausible !== false && alternative.kind !== 'unsupported';
    const accepted = list(rules.acceptedConfidence || conclusion?.confidence || ['medium', 'high']);
    const evidenceAdequate = coverage.sufficient && irrelevant.length === 0;
    const confidentEnoughBasis = bounded && evidenceAdequate && !contradicted && !conflicts.length;
    let calibration = draft.confidence === 'high' && !confidentEnoughBasis ? 'overconfident' : draft.confidence === 'medium' && !confidentEnoughBasis ? 'provisional' : accepted.includes(draft.confidence) ? 'calibrated' : draft.confidence === 'low' ? 'cautious' : 'review';
    const ready = !!conclusion && !!bounded && evidenceAdequate && !conflicts.length && alternativeOK && calibration !== 'overconfident' && calibration !== 'review';
    const feedbackContext = list(rules.feedbackEvidence).length ? list(rules.feedbackEvidence) : relevant;
    const fullContextRead = feedbackContext.length && feedbackContext.every(evidenceId => state.evidence.includes(evidenceId));
    const messages = [];
    if (!conclusion) messages.push('Choose a provisional conclusion. It can be revised.');
    if (contradicted) messages.push(conclusion.feedback || rules.contradictedFeedback || 'This conclusion conflicts with the documents. Separate what the records show from the explanation you prefer.');
    else if (overclaim) messages.push(conclusion.feedback || (fullContextRead ? rules.overclaimFeedback : '') || 'The proposed conclusion goes further than these records establish. Keep a possibility distinct from a finding.');
    if (selected.length < 2) messages.push('Use at least two relevant records so the finding can be checked against more than one source.');
    if (coverage.missing.length) messages.push('Missing part of the argument: ' + coverage.missing.map(role => labelRole(role)).join(', ') + '.');
    if (coverage.missingEssential.length) messages.push('The source needed to establish this claim is not cited: ' + coverage.missingEssential.map(evidenceId => evidenceBy[evidenceId]?.title || evidenceId).join(', ') + '.');
    if (!coverage.sufficient && !coverage.missing.length && selected.length >= 2) messages.push(rules.insufficientFeedback || 'These sources do not yet establish the comparison or rule out the relevant alternative.');
    if (irrelevant.length) messages.push('A citation does not bear on this finding: ' + irrelevant.map(evidenceId => evidenceBy[evidenceId].title).join(', ') + '. Replace it or explain a narrower claim.');
    if (conflicts.length) messages.push('One of your citations cuts against your selected conclusion. Acknowledge that conflict instead of treating it as support.');
    if (!alternativeOK) messages.push(alternative ? 'That alternative adds an unsupported assumption. Choose a live explanation that these records have not ruled out.' : 'Identify a live alternative before closing the finding.');
    if (calibration === 'overconfident') messages.push('High confidence needs an adequate basis. Lowering confidence can record a hypothesis; it does not supply the missing evidence.');
    if (calibration === 'provisional') messages.push('A medium-confidence hypothesis remains provisional while its basis is incomplete or the conclusion exceeds the sources.');
    if (calibration === 'cautious') messages.push(ready ? 'Your wording is cautious. The limited finding can still be used, with that uncertainty stated.' : 'This remains an unestablished hypothesis. Low confidence does not supply missing evidence or resolve a conflict with the sources.');
    if (ready) messages.unshift(fullContextRead && (rules.supportedFeedback || rules.successFeedback) || 'The cited records support this limited conclusion. They establish the required comparison and its limits; the remaining alternative is still visible and your confidence is stated.');
    const basisScore = Math.round((bounded ? 35 : conclusion ? 8 : 0) + coverage.coverage * 40 + (selected.length >= 2 ? 10 : 0) + (alternativeOK ? 15 : 0) - irrelevant.length * 10 - (conflicts.length ? 25 : 0));
    return { ready, fingerprint: draftFingerprint(id), basis: ready ? 'supported' : contradicted || conflicts.length ? 'contradicted' : overclaim ? 'overstated' : 'incomplete', basisScore: clamp(basisScore), calibration, calibrationScore: calibration === 'calibrated' ? 100 : calibration === 'cautious' ? 85 : calibration === 'review' || calibration === 'provisional' ? 55 : 20, coverage, messages, conclusionId: draft.conclusionId, alternativeId: draft.alternativeId, evidenceIds: selected, confidence: draft.confidence, turn: state.turn };
  }
  function currentAssessment(id) {
    const result = state.board[id]?.assessment;
    return result && result.fingerprint === draftFingerprint(id) ? result : null;
  }
  function intellectual() {
    const evaluated = claims.map(claim => currentAssessment(claim.id));
    return { claimsReady: evaluated.filter(result => result?.ready).length, claimsTotal: claims.length, basisScore: Math.round(evaluated.reduce((sum, result) => sum + (result?.basisScore || 0), 0) / claims.length), calibrationScore: Math.round(evaluated.reduce((sum, result) => sum + (result?.calibrationScore || 0), 0) / claims.length), unresolved: claims.filter((claim, index) => !evaluated[index]?.ready).map(claim => claim.id), reviewed: evaluated.filter(Boolean).length };
  }

  function render(focus = 'heading') {
    const active = document.activeElement?.id, top = app.scrollTop, y = window.scrollY;
    renderNavigation(); renderHUD();
    if (!state.started) renderBriefing();
    else if (state.view === 'room') renderRoom();
    else if (state.view === 'person') renderPerson();
    else if (state.view === 'board') renderBoard();
    else if (state.view === 'hearing') renderHearing();
    else if (state.view === 'ending' && state.ending) renderEnding();
    else if (state.view === 'notebook') renderNotebook();
    else renderHome();
    save();
    if (focus === 'preserve') { app.scrollTop = top; window.scrollTo({ top: y, behavior: 'instant' }); if (active) document.getElementById(active)?.focus({ preventScroll: true }); }
    else if (focus === 'feedback') { const node = app.querySelector('.claim-feedback[data-latest="true"], .dialogue-response-latest'); node?.focus({ preventScroll: true }); node?.scrollIntoView({ block: 'nearest' }); }
    else if (focus === 'heading') { app.scrollTop = 0; app.querySelector('h1')?.focus({ preventScroll: true }); if (window.matchMedia('(max-width: 1000px)').matches) window.scrollTo({ top: 0, behavior: 'instant' }); }
  }
  function renderNavigation() {
    nav.innerHTML = `<button type="button" class="office-nav-item${state.view === 'home' ? ' active' : ''}" data-office-action="home">${icon('computer', 20)}<span>Office map</span></button>${rooms.map(room => `<button type="button" class="office-nav-item${state.view === 'room' && state.roomId === room.id || state.view === 'person' && personBy[state.personId]?.roomId === room.id ? ' active' : ''}" data-office-action="room" data-room="${room.id}" ${!state.started ? 'disabled' : ''}>${icon(state.visited.includes(room.id) ? 'folderOpen' : 'folder', 20)}<span>${esc(room.name)}</span><small>${state.visited.includes(room.id) ? 'VISITED' : 'OPEN'}</small></button>`).join('')}<div class="office-nav-separator"></div><button type="button" class="office-nav-item${state.view === 'notebook' ? ' active' : ''}" data-office-action="notebook">${icon('document', 20)}<span>Evidence notebook</span><small>${state.evidence.length}</small></button><button type="button" class="office-nav-item${state.view === 'board' ? ' active' : ''}" data-office-action="board">${icon('orgchart', 20)}<span>Private case board</span><small>${intellectual().claimsReady}/${claims.length}</small></button><button type="button" class="office-nav-item${state.view === 'hearing' ? ' active' : ''}" data-office-action="hearing" ${!state.started ? 'disabled' : ''}>${icon('briefcase', 20)}<span>Review hearing</span></button>`;
  }
  function renderHUD() {
    const record = intellectual();
    hud.innerHTML = `<span class="stat-pill"><small>INVESTIGATION</small><strong>${state.evidence.length}/${evidence.length} records</strong></span><span class="stat-pill"><small>PRIVATE FINDINGS</small><strong>${record.claimsReady}/${claims.length} supported</strong></span><span class="stat-pill"><small>COOPERATION</small><strong>${state.social.trust}/100</strong></span><span class="stat-pill"><small>INFLUENCE</small><strong>${state.social.power}/100</strong></span><span class="stat-pill"><small>MEANINGFUL ACTIONS</small><strong>${state.turn}</strong></span>`;
    const title = document.getElementById('office-title');
    if (title) title.textContent = state.view === 'room' ? roomBy[state.roomId]?.name : state.view === 'person' ? 'Conversation / ' + personBy[state.personId]?.name : state.view === 'board' ? 'Private case board — not shared with management' : state.view === 'hearing' ? 'Review hearing — findings and consequences' : state.view === 'notebook' ? 'Evidence notebook — source records' : state.view === 'ending' ? 'Case outcome' : 'CORP/OS — The Productivity Paradox';
  }
  function header(eyebrow, title, description) { return `<header class="case-header"><p class="case-eyebrow">${esc(eyebrow)}</p><h1 class="case-title" tabindex="-1">${esc(title)}</h1>${description ? `<p class="case-description">${esc(description)}</p>` : ''}</header>`; }
  function renderBriefing() {
    const intro = CASE.briefing || {};
    const introBody = Array.isArray(CASE.intro) ? CASE.intro : intro.body || intro.text;
    app.innerHTML = `${header('NEW ASSIGNMENT / CASE 001', CASE.title || 'The Productivity Paradox', intro.subtitle || CASE.subtitle || 'Management has announced a productivity success. You have been asked to establish what the numbers actually show.')}<div class="office-grid briefing-grid"><section class="briefing-panel"><div class="briefing-scene">${scene('reception')}</div><div class="briefing-copy">${paras(introBody || ['The headline is 47%. The office is full of people who have different reasons to like it.', 'You are the colleague asked to check the story before it becomes policy. Inspect records, hear people out and distinguish a finding from an accusation.'])}<div class="assignment-card"><strong>YOUR ASSIGNMENT</strong><p>${esc(intro.goal || CASE.objective || 'Investigate the productivity claim, its proposed explanation and the allegation of deliberate manipulation. Present what can be supported, including its limits.')}</p></div>${button('start', 'Clock in. Open the case. →')}<p class="case-note">No countdown. You can explore in any order, revisit records and repair a mistaken conclusion.</p><p class="case-note">${esc(CASE.fictionNotice || '')}</p></div></section><aside class="method-panel"><h2>The job is to think.</h2><ol><li>Explore six rooms and collect original records.</li><li>Ask questions. Challenge a claim with evidence, or concede a sound point.</li><li>Use the private board to test three findings.</li><li>Choose what to say at the hearing.</li></ol><p>Your reasoning and your standing in the office are recorded separately. A director can dislike a well-supported conclusion.</p>${button('help', 'How the investigation works', '', 'secondary')}</aside></div>`;
  }
  function renderHome() {
    app.innerHTML = `${header('OFFICE DIRECTORY / EXPLORE IN ANY ORDER', 'Everyone has a version.', 'The documents do not all measure the same thing. Neither do the people. Follow a source, compare an account, then decide what you can defend.')}<div class="room-map">${rooms.map(room => {
      const ids = list(room.evidenceIds).length ? room.evidenceIds : evidence.filter(item => item.roomId === room.id).map(item => item.id);
      const found = ids.filter(id => state.evidence.includes(id)).length;
      return `<button type="button" class="room-map-card" data-office-action="room" data-room="${room.id}"><span class="room-map-scene">${scene(room.id)}</span><span class="room-map-copy"><span class="room-visit">${state.visited.includes(room.id) ? 'VISITED' : 'EXPLORE'}</span><strong>${esc(room.name)}</strong><span>${esc(room.shortDescription || room.description)}</span><small>${found}/${ids.length} records · ${cast.filter(person => person.roomId === room.id).map(person => person.name.split(' ')[0]).join(', ')}</small></span></button>`;
    }).join('')}</div><div class="office-grid home-bottom"><section class="case-progress-panel"><h2>Your case, so far.</h2><div class="claim-progress">${claims.map(claim => { const checked = currentAssessment(claim.id); return `<div><span class="case-tag ${checked?.ready ? 'good' : 'warn'}">${checked?.ready ? 'SUPPORTED' : checked ? 'REVISE' : 'OPEN'}</span><strong>${esc(claim.title)}</strong></div>`; }).join('')}</div><div class="case-actions">${button('board', 'Open private case board →')}${button('notebook', 'Read collected records', '', 'secondary')}</div>${state.ending ? button('ending', 'Read the last hearing outcome', '', 'quiet') : ''}</section>${feedMarkup()}</div>${!storageOK ? '<p class="case-storage-warning" role="status">This browser cannot save your case. Keep this tab open while investigating.</p>' : ''}`;
  }
  function feedMarkup() {
    const events = [...state.feed].reverse().slice(0, 7);
    return `<aside class="reaction-feed"><h2>Office traffic.</h2><p class="case-note">Reactions are testimony about the office, not proof of a claim.</p>${events.length ? events.map(event => `<div class="reaction-item ${esc(event.type)}"><span>${event.personId ? esc(personBy[event.personId]?.name || 'Office') : event.type === 'evidence' ? 'YOUR NOTEBOOK' : 'OFFICE'} · ACTION ${event.turn}</span><p>${esc(event.text)}</p></div>`).join('') : '<p>No new messages. Enjoy this administrative anomaly.</p>'}</aside>`;
  }
  function roomEvidence(room) { return list(room.evidenceIds).length ? room.evidenceIds.map(id => evidenceBy[id]).filter(Boolean) : evidence.filter(item => item.roomId === room.id); }
  function renderRoom() {
    const room = roomBy[state.roomId];
    const people = list(room.castIds).length ? room.castIds.map(id => personBy[id]).filter(Boolean) : cast.filter(person => person.roomId === room.id);
    const acts = items(room.mischief);
    app.innerHTML = `${header(room.kicker || 'OFFICE / ' + room.name, room.name, room.description)}<div class="room-scene">${scene(room.id)}</div>${room.entryNote ? `<p class="room-description">${esc(room.entryNote)}</p>` : ''}<div class="office-grid room-grid"><section class="room-panel"><h2>What is on the desk?</h2><div class="evidence-list">${roomEvidence(room).map(item => evidenceCard(item)).join('')}</div>${acts.length ? `<details class="mischief-panel"><summary>A small administrative intervention</summary>${acts.map(act => `<div class="mischief-action"><h3>${esc(act.label)}</h3><p>${esc(act.detail)}</p>${button('mischief', state.mischief.includes(act.id) ? 'Already done' : 'Do it', `data-room="${room.id}" data-mischief="${act.id}"${state.mischief.includes(act.id) || !requirements(act).ready ? ' disabled' : ''}`, 'secondary')}${!requirements(act).ready ? `<p class="case-note">${esc(requirementCopy(act))}</p>` : ''}</div>`).join('')}<p class="case-note">Optional. It may change how colleagues respond; it will not improve the evidence.</p></details>` : ''}</section><section class="room-panel people-panel"><h2>Who is here?</h2>${people.map(person => `<button type="button" class="person-card" data-office-action="talk" data-person="${person.id}"><span class="person-avatar">${portrait(person.id, 72)}</span><span><strong>${esc(person.name)}</strong><span>${esc(person.role)}</span><small>${esc(person.tagline || person.description || 'Ask for their account.')}</small></span><span aria-hidden="true">→</span></button>`).join('')}${feedMarkup()}</section></div>`;
  }
  function evidenceCard(item) {
    const collected = state.evidence.includes(item.id), available = canDiscover(item), lead = evidenceLead(item.id);
    return `<article class="evidence-card${collected ? ' collected' : ''}"><div class="evidence-card-heading"><span class="evidence-id">${item.id.toUpperCase()}</span><span class="case-tag">${collected ? 'COLLECTED' : item.type || 'SOURCE RECORD'}</span></div><h3>${esc(item.title)}</h3><p>${esc(collected ? item.summary || '' : item.discovery === 'dialogue' ? 'A ' + String(item.type || 'source record').toLowerCase() + ' held by a colleague. Ask for the original and its context.' : 'A source record is available to inspect. Open it to read what it establishes and what it does not.')}</p><div class="case-actions">${available ? button('evidence', collected ? 'Read again' : 'Inspect record', `data-evidence="${item.id}"`, 'secondary') : lead ? button('talk', 'Ask ' + esc(lead.person.name), `data-person="${lead.person.id}"`, 'secondary') : button('home', 'Follow another source', '', 'secondary')}</div>${!available ? `<p class="evidence-lead">${esc(requirementCopy(item) || 'Available in conversation. Ask about the source and its context.')}</p>` : ''}</article>`;
  }
  function renderNotebook() {
    app.innerHTML = `${header('PRIVATE NOTES / ORIGINAL RECORDS', 'Keep the source attached.', 'Each record retains its provenance and limitations. Re-reading a collected item does not advance the investigation.')}<div class="evidence-notebook-grid">${state.evidence.length ? state.evidence.map(id => evidenceCard(evidenceBy[id])).join('') : '<div class="case-empty"><h2>No records collected yet.</h2><p>Visit a room and inspect a document, or ask a colleague for their source.</p>' + button('home', 'Explore the office') + '</div>'}</div><div class="case-actions">${button('board', 'Use records on the case board →')}</div>`;
  }
  function questionKey(personId, questionId) { return personId + ':' + questionId; }
  function availableAssertions(person) {
    const out = [];
    for (const question of items(person.questions)) {
      if (!hasQuestion(question.id, person.id)) continue;
      items(question.assertions).forEach((assertion, index) => out.push({ ...assertion, id: assertion.id || question.id + '-' + index, questionId: question.id }));
    }
    return out;
  }
  function renderPerson() {
    const person = personBy[state.personId];
    const history = state.dialogue[person.id] || [];
    const assertions = availableAssertions(person);
    app.innerHTML = `${header('CONVERSATION / ' + roomBy[person.roomId]?.name, person.name, person.role)}<div class="office-grid conversation-grid"><section class="dialogue-panel"><div class="person-intro">${portrait(person.id, 112)}<div><p>${esc(person.description || person.tagline || '')}</p><span class="case-tag">RELATIONSHIP ${state.social.relationships[person.id]}/100</span></div></div><blockquote class="quote-card">${esc(person.intro)}</blockquote><div class="dialogue-history">${history.map((row, index) => `<div class="dialogue-turn ${row.kind}${index === history.length - 1 ? ' dialogue-response-latest' : ''}" tabindex="-1"><span>${row.kind === 'question' || row.kind === 'challenge' || row.kind === 'concession' ? 'YOU' : esc(person.name)} · ACTION ${row.turn}</span>${paras(row.text)}</div>`).join('')}</div>${assertions.length ? `<section class="assertion-panel"><h2>Test a claim in the conversation.</h2>${assertions.map(assertion => assertionMarkup(person, assertion)).join('')}</section>` : ''}</section><aside class="question-panel"><h2>Ask a useful question.</h2>${items(person.questions).map(question => {
      const asked = hasQuestion(question.id, person.id), req = requirements(question, person.id);
      return `<div class="question-item">${button('question', `${asked ? '↻ ' : ''}${esc(question.label)}`, `data-person="${person.id}" data-question="${question.id}"${!asked && !req.ready ? ' disabled' : ''}`, 'dialogue-question')}<p>${asked ? 'Already asked. Read the answer again for free.' : req.ready ? esc(question.hint || '') : esc(requirementCopy(question, person.id))}</p>${!req.ready && !asked ? leadButtons(req) : ''}</div>`;
    }).join('')}<div class="case-actions">${button('room', 'Back to ' + esc(roomBy[person.roomId].name), `data-room="${person.roomId}"`, 'secondary')}${button('board', 'Check private case board', '', 'quiet')}</div><p class="case-note">A well-founded challenge may still cost you goodwill. A cooperative answer is not automatically reliable.</p></aside></div>`;
  }
  function leadButtons(req) {
    const ids = [...req.missingEvidence, ...req.missingAny];
    return [...new Set(ids.map(id => evidenceBy[id]?.roomId).filter(Boolean))].map(id => button('room', 'Look in ' + esc(roomBy[id]?.name || id), `data-room="${id}"`, 'quiet')).join('');
  }
  function assertionMarkup(person, assertion) {
    const key = person.id + ':' + assertion.id;
    const prior = state.dialogueMoves.filter(move => move.assertionId === key);
    const citation = state.challengeDrafts[key] || '';
    return `<article class="assertion-card"><blockquote>${esc(assertion.text)}</blockquote><label for="cite-${key}">Record to put on the table</label><select id="cite-${key}" data-office-action="challenge-citation" data-person="${person.id}" data-assertion="${assertion.id}"><option value="">Choose a collected source</option>${state.evidence.map(id => `<option value="${id}"${citation === id ? ' selected' : ''}>${id.toUpperCase()} · ${esc(evidenceBy[id].title)}</option>`).join('')}</select><div class="case-actions">${button('challenge', 'Challenge with this source', `data-person="${person.id}" data-assertion="${assertion.id}"${!citation ? ' disabled' : ''}`, 'secondary')}${button('concede', 'Concede the point', `data-person="${person.id}" data-assertion="${assertion.id}"`, 'quiet')}</div>${prior.length ? `<p class="case-note">Last move: ${esc(prior[prior.length - 1].kind)}. You can return with better evidence.</p>` : ''}</article>`;
  }

  function renderBoard() {
    if (!claimBy[state.activeClaim]) state.activeClaim = claims[0].id;
    app.innerHTML = `${header('PRIVATE CASE BOARD / NOT SHARED WITH COLLEAGUES', 'What can you actually defend?', 'Choose a conclusion, cite two or three relevant records, name a live alternative and state your confidence. The review checks the argument, not whether management agrees.')}<div class="claim-tabs" role="tablist" aria-label="Choose a finding">${claims.map((claim, index) => { const checked = currentAssessment(claim.id); return `<button type="button" id="tab-${claim.id}" role="tab" aria-selected="${state.activeClaim === claim.id}" aria-controls="claim-${claim.id}" tabindex="${state.activeClaim === claim.id ? '0' : '-1'}" class="claim-tab${state.activeClaim === claim.id ? ' active' : ''}" data-office-action="claim-tab" data-claim="${claim.id}"><span>0${index + 1} · ${esc(claim.shortTitle || ['Measurement', 'Cause', 'Intent'][index] || 'Finding')}</span><small class="case-tag ${checked?.ready ? 'good' : checked ? 'warn' : ''}">${checked?.ready ? 'SUPPORTED' : checked ? 'REVISE' : 'OPEN'}</small></button>`; }).join('')}</div><div class="case-board">${claims.filter(claim => claim.id === state.activeClaim).map(claim => {
      const index = claims.findIndex(item => item.id === claim.id);
      const draft = state.board[claim.id], checked = currentAssessment(claim.id), alternatives = items(claim.alternatives);
      return `<section class="claim-card" id="claim-${claim.id}" role="tabpanel" aria-labelledby="tab-${claim.id}"><div class="claim-heading"><span class="claim-number">0${index + 1}</span><div><h2>${esc(claim.title)}</h2><p>${esc(claim.prompt)}</p></div><span class="case-tag ${checked?.ready ? 'good' : checked ? 'warn' : ''}">${checked?.ready ? 'SUPPORTED' : checked ? 'REVISE' : 'WORKING DRAFT'}</span></div><fieldset class="conclusion-picker"><legend>1. Your provisional conclusion</legend>${items(claim.conclusions).map(conclusion => `<label class="conclusion-option${draft.conclusionId === conclusion.id ? ' selected' : ''}" for="conclusion-${claim.id}-${conclusion.id}"><input type="radio" id="conclusion-${claim.id}-${conclusion.id}" name="conclusion-${claim.id}" value="${conclusion.id}" data-office-action="conclusion" data-claim="${claim.id}" data-value="${conclusion.id}"${draft.conclusionId === conclusion.id ? ' checked' : ''}><span><strong>${esc(conclusion.label)}</strong>${checked && conclusion.detail ? `<small>${esc(conclusion.detail)}</small>` : ''}</span></label>`).join('')}</fieldset><fieldset class="support-picker"><legend>2. Cite the basis · ${draft.evidenceIds.length}/3 records</legend><p class="case-note">Choose records that establish the comparison and test the explanation. A suggestive detail is not the same as a complete argument.</p>${state.evidence.length ? state.evidence.map(id => `<div class="support-row"><label for="support-${claim.id}-${id}"><input type="checkbox" id="support-${claim.id}-${id}" data-office-action="support" data-claim="${claim.id}" data-evidence="${id}"${draft.evidenceIds.includes(id) ? ' checked' : ''}${draft.evidenceIds.length >= 3 && !draft.evidenceIds.includes(id) ? ' disabled' : ''}><span><strong>${id.toUpperCase()}</strong> ${esc(evidenceBy[id].title)}</span></label>${button('evidence', 'Read', `data-evidence="${id}" aria-label="Read ${esc(evidenceBy[id].title)}"`, 'quiet')}</div>`).join('') : '<p class="case-empty">Your notebook is empty. Visit a room to collect the source material.</p>'}</fieldset>${alternatives.length ? `<fieldset class="alternative-picker"><legend>3. What remains a live alternative?</legend>${alternatives.map(alternative => `<label class="alternative-option" for="alternative-${claim.id}-${alternative.id}"><input type="radio" id="alternative-${claim.id}-${alternative.id}" name="alternative-${claim.id}" data-office-action="alternative" data-claim="${claim.id}" data-value="${alternative.id}"${draft.alternativeId === alternative.id ? ' checked' : ''}><span><strong>${esc(alternative.label)}</strong>${checked && alternative.detail ? `<small>${esc(alternative.detail)}</small>` : ''}</span></label>`).join('')}</fieldset>` : ''}<fieldset class="confidence-control"><legend>${alternatives.length ? '4' : '3'}. Confidence in the precise conclusion above</legend>${['low', 'medium', 'high'].map(confidence => `<label for="confidence-${claim.id}-${confidence}"><input type="radio" id="confidence-${claim.id}-${confidence}" name="confidence-${claim.id}" data-office-action="confidence" data-claim="${claim.id}" data-value="${confidence}"${draft.confidence === confidence ? ' checked' : ''}><span>${confidence[0].toUpperCase() + confidence.slice(1)}</span></label>`).join('')}</fieldset><div class="case-actions">${button('review-claim', checked ? 'Review this argument again' : 'Review the argument', `data-claim="${claim.id}"`)}<span class="case-note">Private review. No change to cooperation or influence.</span></div>${checked ? assessmentMarkup(claim, checked) : draft.lastAssessment ? '<p class="claim-stale">You revised the draft. Review it again before using it at the hearing.</p>' : ''}</section>`;
    }).join('')}</div><section class="hearing-invitation"><h2>What you find and what you say are separate decisions.</h2><p>You can call the hearing now or keep investigating. Missing evidence stays missing; waiting or pleasing a director will not replace it.</p><div class="case-actions">${button('hearing', 'Prepare the review hearing →')}${button('home', 'Keep investigating', '', 'secondary')}</div></section>`;
  }
  function assessmentMarkup(claim, result) {
    return `<div class="claim-feedback ${result.ready ? 'good' : 'warn'}" data-latest="${state.lastReviewed === claim.id}" tabindex="-1"><div class="claim-method"><span><strong>Basis</strong> ${esc(result.basis)}</span><span><strong>Confidence</strong> ${esc(result.calibration)}</span><span><strong>Coverage</strong> ${result.coverage.required.length ? result.coverage.required.length - result.coverage.missing.length + '/' + result.coverage.required.length : result.coverage.sufficient ? 'adequate' : 'partial'}</span></div><ul>${result.messages.map(message => `<li>${esc(message)}</li>`).join('')}</ul>${claim.limit || claim.rules?.limit ? `<p><strong>Still not established:</strong> ${esc(claim.limit || claim.rules.limit)}</p>` : ''}</div>`;
  }
  function hearingOptions() {
    const authored = items(CASE.hearing?.choices).map(choice => ({ ...(CASE.endings?.[choice.id] || {}), ...choice }));
    const endingOnly = items(CASE.endings);
    return authored.length ? authored : endingOnly.length ? endingOnly : [
      { id: 'policyRepair', label: 'Ask for a correction and a controlled test', detail: 'Present the limited findings and a practical way to test what remains uncertain.', effects: { trust: 5, power: 3 } },
      { id: 'privateLeverage', label: 'Use the findings privately', detail: 'Seek a seat in the next decision while leaving the public metric unchanged.', effects: { trust: -5, power: 10 } },
      { id: 'publicAccusation', label: 'Call it deliberate fraud', detail: 'State intent as a fact in front of the room.', effects: { trust: -12, power: 5 } },
      { id: 'undercooked', label: 'Submit the current draft', detail: 'Put the unfinished argument on the record.', effects: { trust: -3, power: -3 } }
    ];
  }
  function renderHearing() {
    const record = intellectual();
    app.innerHTML = `${header('REVIEW HEARING / CHOOSE YOUR PUBLIC POSITION', 'The room is ready. Is the case?', 'The private record below does not change to suit the audience. Choose how to use it, including whether you are ready to present it.')}<div class="hearing-scene">${scene('boardroom')}</div><div class="office-grid hearing-grid"><section class="hearing-panel"><h2>Findings in your current case file.</h2><div class="hearing-findings">${claims.map(claim => { const result = currentAssessment(claim.id), draft = state.board[claim.id], conclusion = items(claim.conclusions).find(item => item.id === draft.conclusionId); return `<article><span class="case-tag ${result?.ready ? 'good' : 'warn'}">${result?.ready ? 'SUPPORTED' : result ? 'NEEDS REVISION' : 'UNREVIEWED'}</span><h3>${esc(claim.title)}</h3><p>${esc(conclusion?.label || 'No conclusion selected.')}</p><small>${draft.evidenceIds.map(id => id.toUpperCase()).join(' + ') || 'No citations'} · ${draft.confidence} confidence</small></article>`; }).join('')}</div><div class="two-axis-record"><div><h3>Intellectual record</h3><p>${record.claimsReady}/${claims.length} supported findings</p><p>Basis ${record.basisScore}/100 · Calibration ${record.calibrationScore}/100</p></div><div><h3>Standing in the office</h3><p>Cooperation ${state.social.trust}/100</p><p>Influence ${state.social.power}/100</p></div></div>${record.claimsReady < claims.length ? '<p class="hearing-warning">Some findings are incomplete or overstated. You can still speak, but the ending will retain those limitations.</p>' : '<p class="hearing-ready">Your limited findings are supported. They do not automatically establish intent, motive or the best policy.</p>'}<div class="case-actions">${button('board', 'Revise before speaking', '', 'secondary')}${button('home', 'Collect another source', '', 'quiet')}</div></section><section class="hearing-panel"><h2>How do you put it to the room?</h2>${hearingOptions().map(option => `<button type="button" class="hearing-choice" data-office-action="hearing-choice" data-ending="${option.id}"><strong>${esc(option.label || option.title)}</strong><span>${esc(option.detail || option.description)}</span><small>Put this position on the record →</small></button>`).join('')}<p class="case-note">A public accusation needs evidence of intent. A private advantage does not correct the underlying policy.</p></section></div>`;
  }
  function endingResult(option) {
    const record = intellectual(), ready = record.claimsReady === claims.length;
    const id = option.id;
    let title, body, institutional;
    if (id === 'policyRepair') {
      title = ready ? 'The number loses its authority.' : 'The review asks for the missing pages.';
      body = ready ? 'You establish the limits of the metric and ask for a consistent comparison and a genuine test. The case supports a correction; it does not settle every question about the policy.' : 'The proposal contains useful questions, but the room can point to gaps in your own case. Those gaps remain visible in the intellectual record.';
      institutional = ready ? 'A documented correction and a testable next step are proposed.' : 'The policy claim is not yet adequately checked by your submission.';
    } else if (id === 'privateLeverage') {
      title = ready ? 'You gain a seat. The headline stays.' : 'A weak case makes an expensive bargaining chip.';
      body = ready ? 'Your source work is sound. You use it to improve your position privately. The public statement has not been corrected by that negotiation.' : 'You ask for influence before your evidence is ready. A private deal cannot repair the reasoning.';
      institutional = 'The public metric remains on record; your personal position changes.';
    } else if (id === 'publicAccusation') {
      title = 'The accusation outruns the evidence.';
      body = 'The available records do not establish deliberate fraud. You turn a live question about intent into a public assertion. A strong private analysis, if you built one, remains on file; it does not support that additional allegation.';
      institutional = 'The hearing is diverted into an argument about intent and the allegation itself.';
    } else {
      title = ready ? 'The sources are ready. The position is not.' : 'The minutes acquire a working hypothesis.';
      body = ready ? 'You submit the file without securing a clear next step. The quality of the reasoning survives; its institutional effect remains uncertain.' : 'You put an unfinished or overstated case before the room. You can reopen it, correct the conclusion and return with an argument the sources can bear.';
      institutional = 'No reliable policy correction follows automatically from this submission.';
    }
    const authorApplies = ready || ['publicAccusation', 'undercooked'].includes(id);
    let details = [];
    if (authorApplies && option.body) { title = option.title || title; body = option.summary || body; institutional = option.closing || institutional; details = list(option.body); }
    const authored = ready ? option.supportedOutcome || option.readyOutcome : option.incompleteOutcome;
    if (authored) { if (typeof authored === 'string') body = authored; else { title = authored.title || title; body = authored.body || authored.text || body; institutional = authored.institutional || institutional; } }
    return { title, body, details, institutional, intellectual: { ...record, publicAccuracy: id === 'publicAccusation' ? 'unsupported allegation of intent' : id === 'undercooked' ? 'uncertainty stated; no final accusation' : ready ? 'bounded findings presented' : 'limitations unresolved' }, social: clone(state.social), id, label: option.label || option.title, turn: state.turn };
  }
  function renderEnding() {
    const result = state.ending;
    app.innerHTML = `${header('CASE OUTCOME / TWO DIFFERENT RECORDS', result.title, result.body)}<section class="ending-panel"><div class="ending-account">${paras(result.details)}</div><div class="ending-portrait-row">${portrait('morgan', 88)}${portrait('leila', 88)}${portrait('june', 88)}<p>${esc(result.institutional)}</p></div><div class="two-axis-record"><section><h2>What your reasoning established.</h2><strong>${result.intellectual.claimsReady}/${claims.length} findings supported</strong><p>Basis ${result.intellectual.basisScore}/100</p><p>Calibration ${result.intellectual.calibrationScore}/100</p><p><strong>Public position:</strong> ${esc(result.intellectual.publicAccuracy)}</p></section><section><h2>What happened socially.</h2><strong>Cooperation ${result.social.trust}/100</strong><p>Influence ${result.social.power}/100</p><p>These values describe access and relationships. They are not measures of truth.</p></section></div>${result.intellectual.unresolved.length ? `<div class="unfinished-findings"><h3>Still open in your file</h3><ul>${result.intellectual.unresolved.map(id => `<li>${esc(claimBy[id].title)}</li>`).join('')}</ul></div>` : '<p class="case-note">Three limited findings are supported. Intent, universal policy effects and future outcomes remain separate questions.</p>'}<div class="case-actions">${button('reopen', 'Reopen the case and revise →')}${button('board', 'Read your private findings', '', 'secondary')}${button('restart', 'Start a fresh investigation', '', 'quiet')}</div><p class="case-note">Reopening keeps your records and conversations. The previous hearing stays in the history; a revised case can produce a different result.</p></section>${feedMarkup()}`;
  }

  function start() {
    if (state.started) { state.view = 'home'; render(); return; }
    state.started = true; state.phase = 'investigation'; state.view = 'home';
    for (const id of list(CASE.startingEvidence)) discover(id, 'Included with your initial assignment');
    feed('You are authorised to inspect the sources. No one has agreed what counts as a source yet.', 'office');
    render(); announce('Case opened. Six rooms are available.');
  }
  function visitRoom(id) {
    if (!state.started || !roomBy[id]) return;
    state.view = 'room'; state.roomId = id; state.personId = null;
    if (!state.visited.includes(id)) { state.visited.push(id); advance('first-room-visit'); }
    render();
  }
  function talk(id) {
    const person = personBy[id];
    if (!state.started || !person) return;
    state.view = 'person'; state.personId = id; state.roomId = person.roomId;
    if (!state.visited.includes(person.roomId)) { state.visited.push(person.roomId); advance('first-room-visit'); }
    render();
  }
  function readEvidence(id) {
    const item = evidenceBy[id];
    if (!state.started || !item) return;
    if (!canDiscover(item)) { const lead = evidenceLead(id); if (lead) talk(lead.person.id); else announce(requirementCopy(item)); return; }
    if (!state.evidence.includes(id)) { advance('inspect-record'); discover(id, 'Inspected in ' + (roomBy[item.roomId]?.name || 'the office')); }
    openModal({ type: 'evidence', id }); renderNavigation(); renderHUD(); save();
  }
  function ask(personId, questionId) {
    const person = personBy[personId], question = items(person?.questions).find(item => item.id === questionId);
    if (!state.started || !question) return;
    if (!hasQuestion(question.id, personId) && !requirements(question, personId).ready) { announce(requirementCopy(question, personId)); return; }
    state.view = 'person'; state.personId = personId;
    if (hasQuestion(question.id, personId)) {
      const answer = (state.dialogue[personId] || []).find(item => item.kind === 'answer' && item.questionId === questionId);
      openModal({ type: 'answer', personId, questionId, title: question.label, body: answer?.text || question.response });
      return;
    }
    advance('ask-question'); state.questioned.push(questionKey(personId, questionId));
    let response = question.response;
    for (const variant of items(question.conditionalResponses)) if (requirements(variant, personId).ready) { response = variant.response || response; break; }
    if (!state.dialogue[personId]) state.dialogue[personId] = [];
    state.dialogue[personId].push({ kind: 'question', text: question.label, questionId, turn: state.turn }, { kind: 'answer', text: response, questionId, turn: state.turn });
    for (const id of list(question.evidenceIds)) discover(id, 'Supplied by ' + person.name + ' during “' + question.label + '”');
    social(question.effects, personId); flags(question);
    if (question.reaction) feed(question.reaction, 'reaction', personId);
    render('feedback'); announce(person.name + ': ' + list(response).map(text).join(' '));
  }
  function dialogueMove(kind, personId, assertionId) {
    const person = personBy[personId], assertion = availableAssertions(person || {}).find(item => item.id === assertionId);
    if (!state.started || !person || !assertion) return;
    const key = personId + ':' + assertionId, citation = state.challengeDrafts[key] || '';
    if (kind === 'challenge' && !state.evidence.includes(citation)) return;
    const signature = [key, kind, kind === 'challenge' ? citation : ''].join('|');
    const previous = state.dialogueMoves.find(move => move.signature === signature);
    if (previous) { openModal({ type: 'answer', title: 'Your previous ' + kind, personId, body: previous.response }); return; }
    const justified = kind === 'challenge' ? list(assertion.challengeEvidence).includes(citation) : assertion.sound === true;
    const response = kind === 'challenge' ? justified || assertion.sound === true ? assertion.challengeReply : assertion.unsupportedChallengeReply || 'That source does not establish the objection you are making. Bring the record that bears on this particular claim.' : assertion.concedeReply || 'Agreed. Keep that limit visible in the finding.';
    advance(kind);
    const effects = kind === 'challenge' ? justified ? assertion.challengeEffects || { trust: -2, power: 2, relationship: -3 } : assertion.unsupportedChallengeEffects || { trust: -4, power: -1, relationship: -5 } : assertion.concedeEffects || { trust: 2, power: 0, relationship: 3 };
    social(effects, personId);
    if (kind === 'concede') for (const flag of list(assertion.clearsFlags)) state.flags = state.flags.filter(value => value !== flag);
    const yourText = kind === 'challenge' ? 'I want to test that against ' + evidenceBy[citation].title + '.' : 'I concede that point: ' + assertion.text;
    state.dialogue[personId].push({ kind, text: yourText, turn: state.turn }, { kind: 'answer', text: response, turn: state.turn });
    state.dialogueMoves.push({ signature, assertionId: key, kind, citation, justified, response, turn: state.turn });
    feed(kind === 'challenge' ? person.name + (justified ? ' answers the source you put on the table. The conversation is less comfortable.' : ' challenges the relevance of your objection.') : 'You acknowledge ' + person.name + '’s point. Your private draft remains available for revision.', 'reaction', personId);
    render('feedback'); announce(list(response).map(text).join(' '));
  }
  function updateDraft(id, field, value, checked) {
    const draft = state.board[id], claim = claimBy[id];
    if (!draft || !state.started) return;
    if (field === 'evidenceIds') {
      if (!state.evidence.includes(value)) return;
      if (checked && !draft.evidenceIds.includes(value)) { if (draft.evidenceIds.length >= 3) { announce('Use at most three citations. Replace one to add another.'); return; } draft.evidenceIds.push(value); }
      if (!checked) draft.evidenceIds = draft.evidenceIds.filter(item => item !== value);
    } else {
      if (field === 'conclusionId' && !items(claim.conclusions).some(item => item.id === value)) return;
      if (field === 'alternativeId' && !items(claim.alternatives).some(item => item.id === value)) return;
      if (field === 'confidence' && !['low', 'medium', 'high'].includes(value)) return;
      if (draft[field] === value) return;
      draft[field] = value;
    }
    if (draft.assessment) draft.lastAssessment = draft.assessment;
    draft.assessment = null; draft.revision += 1;
    render('preserve');
  }
  function reviewClaim(id) {
    if (!state.started || !claimBy[id]) return;
    const draft = state.board[id], fingerprint = id + ':' + draftFingerprint(id);
    if (!state.assessedFingerprints.includes(fingerprint)) { state.assessedFingerprints.push(fingerprint); advance('private-review'); }
    const result = assess(id); draft.assessment = result; state.lastReviewed = id;
    if (!draft.reviewHistory.some(row => row.fingerprint === result.fingerprint)) draft.reviewHistory.push(clone(result));
    render('feedback'); announce(claimBy[id].title + ': ' + result.messages.join(' '));
  }
  function mischief(roomId, id) {
    const act = items(roomBy[roomId]?.mischief).find(item => item.id === id);
    if (!state.started || !act || state.mischief.includes(id) || !requirements(act).ready) return;
    state.mischief.push(id); advance('mischief'); social(act.effects, act.personId); flags(act);
    feed(act.event || act.response, 'reaction', act.personId); render('preserve'); announce(act.response || act.event);
  }
  function chooseHearing(id) {
    if (!state.started || state.view !== 'hearing') return;
    const option = hearingOptions().find(item => item.id === id); if (!option) return;
    const fingerprint = id + ':' + claims.map(claim => draftFingerprint(claim.id)).join('|');
    const previous = [...state.hearingHistory].reverse().find(item => item.fingerprint === fingerprint);
    const preview = endingResult(option);
    const unchanged = previous && JSON.stringify([preview.intellectual, preview.social]) === JSON.stringify([previous.result.intellectual, previous.result.social]);
    if (unchanged) { state.ending = { ...preview, fingerprint }; state.phase = 'complete'; state.view = 'ending'; render(); return; }
    advance('hearing');
    // Repeating a public position does not farm political gains. A newly reviewed
    // basis or changed relationship is nevertheless reflected in the new result.
    if (!state.hearingHistory.some(item => item.result?.id === id)) social(option.effects || option.socialEffects);
    const result = endingResult(option); result.fingerprint = fingerprint;
    state.ending = result; state.phase = 'complete'; state.view = 'ending';
    state.hearingHistory.push({ fingerprint, result: clone(result), turn: state.turn });
    feed(option.reaction || result.institutional, 'hearing', 'morgan'); render(); announce(result.title);
  }

  function openModal(value) {
    returnFocus = document.activeElement;
    modal = value; drawModal(); setInert(true); save();
    dialogRoot.querySelector('h2')?.focus({ preventScroll: true });
  }
  function setInert(on) {
    for (const element of [document.querySelector('.corp-menubar'), document.querySelector('.investigation-desktop')]) if (element) element.inert = on;
    document.body.classList.toggle('office-modal-open', on);
  }
  function drawModal() {
    let title, content, footer;
    if (modal.type === 'evidence') {
      const item = evidenceBy[modal.id], table = item.table;
      title = item.title;
      content = `<div class="evidence-document-meta"><span class="evidence-id">${item.id.toUpperCase()}</span><span class="case-tag">${esc(item.type || 'SOURCE RECORD')}</span></div><div class="evidence-body">${paras(item.body || item.summary)}${table ? `<div class="table-scroll"><table class="evidence-table"><caption>${esc(table.caption || item.title)}</caption><thead><tr>${list(table.columns).map(column => `<th scope="col">${esc(text(column))}</th>`).join('')}</tr></thead><tbody>${list(table.rows).map(row => `<tr>${list(row).map(cell => `<td>${esc(text(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${item.note ? paras(item.note) : ''}</div><section class="provenance"><h3>Where this comes from.</h3><p><strong>Date:</strong> ${esc(item.date || 'Not recorded')}</p><p><strong>Source:</strong> ${esc(text(item.source))}</p><p>${esc(text(item.provenance))}</p><p><strong>Limits:</strong> ${esc(text(item.limitations))}</p><p class="case-note">${esc(state.evidenceDetails[item.id]?.via || 'In your notebook')} · first collected at action ${state.evidenceDetails[item.id]?.turn ?? state.turn}.</p></section>`;
      footer = button('close-modal', 'Close record', '', 'secondary');
    } else if (modal.type === 'answer') {
      title = modal.title; content = `<div class="saved-answer">${modal.personId ? portrait(modal.personId, 72) : ''}${paras(modal.body)}</div><p class="case-note">Re-reading this conversation does not advance time or change its outcome.</p>`; footer = button('close-modal', 'Close', '', 'secondary');
    } else if (modal.type === 'restart') {
      title = 'Start a new case file?'; content = '<p>This replaces this investigation’s saved records, conversations and private drafts. The original arcade’s progress is separate.</p>'; footer = button('confirm-restart', 'Start a fresh investigation') + button('close-modal', 'Keep this case', '', 'secondary');
    } else {
      title = 'How the investigation works'; content = '<div class="help-copy"><p>Explore any room. A new visit, first source inspection, new question, new argument review or deliberate social move advances the action count. There is no real-time clock or hard action limit.</p><p>Re-reading evidence, revisiting a room and reviewing the same unchanged argument are free. Leaving the tab open or going away causes no penalty.</p><p>Dialogue can reveal documents and conditions. If a question needs context, its missing lead is visible. Nobody can withhold the essential evidence merely because they dislike you.</p><p>On the private board, pick a limited conclusion, cite two or three relevant sources, keep a plausible alternative alive and state confidence in that precise claim. Different sets of sources can establish the same reasoning.</p><p>The review checks evidential coverage, scope and calibration. It does not ask whether a powerful colleague approves. Cooperation and influence describe the social situation separately.</p><p>A hearing ending can be reopened. Improve the case, correct an accusation, concede a sound point and return with a revised position.</p></div>'; footer = button('close-modal', 'Back to the office', '', 'secondary');
    }
    dialogRoot.innerHTML = `<div class="office-modal-backdrop"><section class="office-modal ${modal.type === 'evidence' ? 'evidence-modal' : ''}" role="dialog" aria-modal="true" aria-labelledby="office-modal-title"><header class="office-modal-titlebar"><span>${modal.type === 'evidence' ? 'SOURCE VIEWER / READ ONLY' : 'CORP/OS / PERSONAL CASE FILE'}</span>${button('close-modal', '×', 'aria-label="Close dialog"', 'modal-close')}</header><div class="office-modal-content"><h2 id="office-modal-title" tabindex="-1">${esc(title)}</h2>${content}</div><footer class="office-modal-actions">${footer}</footer></section></div>`;
  }
  function closeModal() {
    modal = null; dialogRoot.innerHTML = ''; setInert(false); save();
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    else app.querySelector('h1')?.focus({ preventScroll: true });
    returnFocus = null;
  }
  function dispatch(action, node) {
    const data = node.dataset;
    if (modal && !['close-modal', 'confirm-restart'].includes(action)) return;
    if (action === 'close-modal') return closeModal();
    if (action === 'help') return openModal({ type: 'help' });
    if (action === 'restart') return openModal({ type: 'restart' });
    if (action === 'confirm-restart') { closeModal(); state = fresh(); start(); return; }
    if (action === 'start') return start();
    if (action === 'home') { state.view = 'home'; render(); return; }
    if (action === 'board') { if (!state.started) return start(); state.view = 'board'; render(); return; }
    if (action === 'notebook') { state.view = 'notebook'; render(); return; }
    if (action === 'room') return visitRoom(data.room);
    if (action === 'talk') return talk(data.person);
    if (action === 'evidence') return readEvidence(data.evidence);
    if (action === 'question') return ask(data.person, data.question);
    if (action === 'challenge' || action === 'concede') return dialogueMove(action, data.person, data.assertion);
    if (action === 'claim-tab') { if (claimBy[data.claim]) { state.activeClaim = data.claim; render('preserve'); document.getElementById('tab-' + data.claim)?.focus({ preventScroll: true }); } return; }
    if (action === 'review-claim') return reviewClaim(data.claim);
    if (action === 'mischief') return mischief(data.room, data.mischief);
    if (action === 'hearing') { if (!state.started) return; if (state.phase !== 'complete') state.phase = 'hearing'; state.view = 'hearing'; render(); return; }
    if (action === 'hearing-choice') return chooseHearing(data.ending);
    if (action === 'ending' && state.ending) { state.view = 'ending'; render(); return; }
    if (action === 'reopen') { state.phase = 'investigation'; state.view = 'board'; feed('You reopen the file. A corrected argument is permitted to be better than the first one.', 'office'); render(); return; }
  }
  document.addEventListener('click', event => {
    const node = event.target.closest('[data-office-action]');
    if (!node || node.disabled || node.closest('[inert]') || ['INPUT', 'SELECT'].includes(node.tagName)) return;
    dispatch(node.dataset.officeAction, node);
  });
  document.addEventListener('change', event => {
    const node = event.target.closest('[data-office-action]');
    if (!node || node.disabled || modal) return;
    const data = node.dataset;
    if (data.officeAction === 'conclusion') updateDraft(data.claim, 'conclusionId', data.value);
    if (data.officeAction === 'support') updateDraft(data.claim, 'evidenceIds', data.evidence, node.checked);
    if (data.officeAction === 'confidence') updateDraft(data.claim, 'confidence', data.value);
    if (data.officeAction === 'alternative') updateDraft(data.claim, 'alternativeId', data.value);
    if (data.officeAction === 'challenge-citation') { state.challengeDrafts[data.person + ':' + data.assertion] = node.value; render('preserve'); }
  });
  document.addEventListener('keydown', event => {
    const tab = event.target.closest('[data-office-action="claim-tab"]');
    if (!modal && tab && ['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const currentIndex = claims.findIndex(claim => claim.id === state.activeClaim);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? claims.length - 1 : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + claims.length) % claims.length;
      state.activeClaim = claims[next].id; render('preserve'); document.getElementById('tab-' + state.activeClaim)?.focus({ preventScroll: true }); return;
    }
    if (!modal) return;
    if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
    if (event.key !== 'Tab') return;
    const nodes = [...dialogRoot.querySelectorAll('button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(node => node.getClientRects().length);
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (event.shiftKey && (document.activeElement === first || !nodes.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !nodes.includes(document.activeElement))) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener('pagehide', save);
  window.OFFICE = Object.freeze({ snapshot: () => ({ ...clone(state), intellectual: intellectual() }) });
  render();
  if (modal) { drawModal(); setInert(true); dialogRoot.querySelector('h2')?.focus({ preventScroll: true }); }
})();
