/* Figma rhythm scrub: preview first, commit on release; preserve session totals. */
(function () {
  'use strict';
  const host = document.getElementById('demo'), nativeBars = new WeakMap();
  const keys = ['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','PageDown','PageUp','Home','End'];
  const bound = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const blocked = () => !!(state.modal || state.severeLeak || state.leakAdjusting || state.air2CriticalBatteryActive || state.air2Offline);
  const active = () => state.page === 'control' && state.running && !!state.selectedProgram;
  const total = () => Math.round(air2RhythmPlan(state).durations.reduce((a,b) => a+b, 0));
  let gesture = null, finishingTimer = null, messageUntil = 0;

  function paint(slider) {
    const held = gesture?.kind === 'scrub', duration = total();
    const value = held ? gesture.preview : air2ProgramPosition(state);
    const origin = held ? gesture.origin : value, delta = value - origin;
    const width = slider.clientWidth || 370, point = t => 38 + (width - 76) * t / duration;
    const x = point(value), size = delta ? 116 : 62, tip = bound(x - size / 2, 8, width - 8 - size);
    slider.classList.toggle('is-held', held);
    slider.classList.toggle('has-change', held && delta !== 0);
    slider.classList.toggle('is-high', !!(held && gesture.high));
    slider.setAttribute('aria-disabled', String(!active() || blocked()));
    slider.setAttribute('tabindex', active() && !blocked() ? '0' : '-1');
    slider.setAttribute('aria-valuemax', duration);
    slider.setAttribute('aria-valuenow', value);
    slider.setAttribute('aria-valuetext', time(value) + ' / ' + time(duration));
    const styles = {x, origin:point(origin), fill:value === 0 ? 0 : value === duration ? width - 40 : x - 20, size, tip, arrow:x - tip};
    for (const [name, number] of Object.entries(styles)) slider.style.setProperty('--ri-' + name, number + 'px');
    slider.querySelector('.ri-elapsed b').textContent = time(origin);
    slider.querySelector('.ri-elapsed span').textContent = '/ ' + time(duration);
    slider.querySelector('.ri-readout b').textContent = time(value);
    slider.querySelector('.ri-readout span').textContent = delta ? (delta > 0 ? '+' : '−') + time(Math.abs(delta)) : '';
  }
  function sync() {
    if (gesture && (!active() || blocked() || gesture.program !== state.selectedProgram)) { cancel(); return; }
    host.querySelectorAll('.ri-scrub').forEach(slider => {
      slider.closest('section')?.classList.add('ri-program-card'); paint(slider);
    });
    const bar = host.querySelector('.v4-control :is(.v4-actions, .m5-control-actions)');
    if (!active() || !bar) {
      if (bar?.classList.contains('ri-actions')) { bar.innerHTML = nativeBars.get(bar) || ''; bar.classList.remove('ri-actions'); }
      return;
    }
    if (!bar.classList.contains('ri-actions')) {
      nativeBars.set(bar, bar.innerHTML); bar.classList.add('ri-actions');
      bar.innerHTML = '<button type="button" class="ri-stop" data-ri="stop" aria-label="Hold for two seconds to finish pumping"><span></span><b>Hold to Finish</b></button><button type="button" class="ri-pause" data-ri="pause" aria-label="Pause pumping"><span aria-hidden="true">Ⅱ</span></button><div class="ri-tip" role="status" hidden>Hold for 2 seconds to finish</div>';
    }
    const pauseButton = bar.querySelector('.ri-pause');
    pauseButton.disabled = blocked();
    pauseButton.setAttribute('aria-label', state.paused ? 'Continue pumping' : 'Pause pumping');
    pauseButton.querySelector('span').textContent = state.paused ? '▶' : 'Ⅱ';
    const stop = bar.querySelector('.ri-stop');
    stop.disabled = !!state.air2CriticalBatteryActive;
    stop.style.setProperty('--hold', gesture?.kind === 'stop' ? Math.min(1, (Date.now() - gesture.at) / 2000) : 0);
    bar.querySelector('.ri-tip').hidden = Date.now() >= messageUntil;
  }
  function release() {
    const id = gesture?.id; gesture = null; state.rhythmScrubbing = false;
    clearTimeout(finishingTimer); finishingTimer = null;
    if (id != null && host.hasPointerCapture(id)) host.releasePointerCapture(id);
  }
  function cancel() { release(); sync(); }
  function seek(position) {
    if (!active() || blocked()) return;
    position = bound(Math.round(position), 0, total());
    const {sequence, durations} = air2RhythmPlan(state);
    let next = 0, start = 0;
    while (next < durations.length - 1 && position >= start + durations[next]) start += durations[next++];
    window.Air2Report?.endLetdown(state, 'phase');
    state.rhythmSequence = sequence; state.rhythmIndex = next; state.mode = sequence[next];
    // Seek the program only. Actual session time and milk totals stay untouched.
    state.rhythmStageStartedAt = state.timer - (position - start);
    window.Air2Report?.applyRhythmStage(state);
    state.letdownPhase = 'baseline';
    state.letdownEventAt = state.letdownStableSince = state.noMilkSince = null;
    state.letdownSuggestionShown = state.manualEndSuggestionShown = false;
    state.controlNotice = null; state.air2LastPhysicsAt = Date.now();
    state.riInterventionCount = (Number(state.riInterventionCount) || 0) + 1;
    state.riLastInterventionDirection = position < gesture.origin ? 'previous' : 'next';
    // Keep the completed timeline available for review and backward seeking.
    if (position === total()) state.paused = true;
  }
  function settle(commit) {
    if (gesture?.kind !== 'scrub') return;
    const value = gesture.preview, changed = value !== gesture.origin, keyboard = gesture.id == null;
    if (commit && changed) seek(value);
    release();
    if (commit && changed) {
      v4View();
      if (keyboard) host.querySelector('.ri-scrub')?.focus({preventScroll:true});
    }
    sync();
  }
  function at(e, slider) {
    const r = slider.getBoundingClientRect(); return (e.clientX - r.left) * slider.clientWidth / r.width;
  }
  function move(e) {
    const slider = host.querySelector('.ri-scrub');
    if (!slider || gesture?.kind !== 'scrub') return;
    const x = at(e, slider), width = slider.clientWidth, r = slider.getBoundingClientRect();
    gesture.high = e.pointerType !== 'mouse' && (e.clientY - r.top) * slider.clientHeight / r.height < 96;
    const position = x <= 0 ? 38 : x >= width ? width - 38 : x - gesture.offset;
    gesture.preview = bound(Math.round((position - 38) / (width - 76) * total()), 0, total()); paint(slider);
  }
  function pause() {
    if (!active() || blocked()) return;
    if (state.paused && air2ProgramPosition(state) >= total()) return;
    state.paused = !state.paused; state.air2LastPhysicsAt = Date.now(); v4View(); sync();
  }
  function finish() {
    if (gesture?.kind !== 'stop' || !active() || state.air2CriticalBatteryActive) return;
    release();
    state.air2SessionSummaryKind = state.microLeakDuringSession ? 'minor-leak' : 'stable';
    state.air2ShowSessionSummary = true;
    state.riConclusionLevel = (Number(state.riInterventionCount) || 0) > 0 ? 'L1' : 'L0';
    state.riConclusionSource = 'rhythm-record'; state.rrConclusionProgram = state.selectedProgram;
    state.rrConclusionPhases = null; state.rrConclusionDuration = time(state.timer);
    state.running = false; state.paused = false; state.modal = 'log'; v4View(); sync();
  }
  window.addEventListener('pointerdown', e => {
    const slider = e.target.closest?.('#demo .ri-scrub'), button = e.target.closest?.('#demo [data-ri]');
    if ((!slider && !button) || !active() || blocked() || gesture || e.button !== 0 || !e.isPrimary) return;
    if (slider) {
      const rect = slider.getBoundingClientRect(), y = (e.clientY - rect.top) * slider.clientHeight / rect.height;
      if (y < 50 || y > 170) return;
    }
    e.preventDefault(); e.stopImmediatePropagation();
    const kind = slider ? 'scrub' : button.dataset.ri, origin = air2ProgramPosition(state);
    gesture = {kind, program:state.selectedProgram, id:e.pointerId, x:e.clientX, y:e.clientY, at:Date.now(), origin, preview:origin};
    if (slider) {
      const p = at(e, slider), x = 38 + (slider.clientWidth - 76) * origin / total();
      gesture.offset = Math.abs(p - x) <= 31 ? p - x : 0;
      state.rhythmScrubbing = true; slider.focus({preventScroll:true}); move(e);
    }
    try { host.setPointerCapture(e.pointerId); } catch (_) {}
    if (kind === 'stop') finishingTimer = setTimeout(finish, 2000);
    sync();
  }, true);
  window.addEventListener('pointermove', e => {
    if (!gesture || e.pointerId !== gesture.id) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (gesture.kind === 'scrub') move(e);
    else if (Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 35) cancel();
  }, true);
  window.addEventListener('pointerup', e => {
    if (!gesture || e.pointerId !== gesture.id) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const kind = gesture.kind;
    if (kind === 'scrub') { move(e); settle(true); }
    else { release(); if (kind === 'pause') pause(); else messageUntil = Date.now() + 1800; sync(); }
  }, true);
  window.addEventListener('pointercancel', cancel, true);
  host.addEventListener('lostpointercapture', e => { if (gesture?.id === e.pointerId) cancel(); });
  window.addEventListener('blur', cancel);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancel(); });
  window.addEventListener('click', e => {
    const el = e.target.closest?.('#demo [data-ri], #demo .ri-scrub'); if (!el) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.detail === 0 && el.dataset.ri === 'pause') pause();
  }, true);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && gesture) { e.preventDefault(); e.stopImmediatePropagation(); cancel(); return; }
    const slider = e.target.closest?.('#demo .ri-scrub'), stop = e.target.closest?.('#demo [data-ri="stop"]');
    if (!active() || blocked()) return;
    if (slider && keys.includes(e.key) && gesture?.id == null) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (!gesture) { const origin = air2ProgramPosition(state); gesture = {kind:'scrub', program:state.selectedProgram, origin, preview:origin}; state.rhythmScrubbing = true; }
      const step = e.shiftKey ? 15 : 1, by = {ArrowLeft:-step,ArrowRight:step,ArrowDown:-step,ArrowUp:step,PageDown:-60,PageUp:60};
      gesture.preview = e.key === 'Home' ? 0 : e.key === 'End' ? total() : bound(gesture.preview + by[e.key], 0, total()); sync();
    } else if (stop && [' ','Enter'].includes(e.key) && !e.repeat && !gesture) {
      e.preventDefault(); e.stopImmediatePropagation(); gesture = {kind:'stop', program:state.selectedProgram, at:Date.now()};
      finishingTimer = setTimeout(finish, 2000); sync();
    }
  }, true);
  window.addEventListener('keyup', e => {
    if (gesture?.id != null) return;
    if (gesture?.kind === 'scrub' && keys.includes(e.key)) { e.preventDefault(); settle(true); }
    else if (gesture?.kind === 'stop' && [' ','Enter'].includes(e.key)) { e.preventDefault(); cancel(); }
  }, true);
  host.addEventListener('focusout', e => { if (e.target.matches('.ri-scrub') && gesture?.kind === 'scrub' && gesture.id == null) settle(true); });
  new MutationObserver(sync).observe(host, {childList:true}); setInterval(sync, 80); sync();
})();
