function pumpControlNotice() {
  const notice = state.controlNotice;
  if (notice?.kind === 'pumping-start' || notice?.kind === 'letdown') return state.running && !state.modal ? notice : null;
  if (notice?.kind === 'start-warning') return !state.modal ? notice : null;
  return notice?.kind === 'guide-skip' || notice?.kind === 'start-blocked' ? notice : null;
}

const pumpRabbitEnterMs = 760;
const pumpRabbitReturnMs = 600;

function animatePumpStartPopupReturn(previous, header) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const popup = previous.querySelector('.pump-start-popup');
  const rabbit = previous.querySelector('.pump-control-active-rabbit > img');
  const popupBounds = popup.getBoundingClientRect();
  const opacity = Number(getComputedStyle(popup).opacity);
  const from = rabbit.getBoundingClientRect();
  const ghost = popup.cloneNode(true);
  ghost.inert = true;
  ghost.setAttribute('aria-hidden', 'true');
  ghost.querySelector('[id]').removeAttribute('id');
  header.classList.add('pump-start-popup-returning');
  previous.replaceWith(header);

  const bounds = header.getBoundingClientRect();
  const scale = bounds.width / header.offsetWidth;
  const image = header.querySelector('.cozie-control-entry > img');
  const to = image.getBoundingClientRect();
  if (!scale || !to.width) return true;
  Object.assign(ghost.style, {
    position:'absolute', left:`${(popupBounds.left - bounds.left) / scale}px`,
    top:`${(popupBounds.top - bounds.top) / scale}px`, width:`${popupBounds.width / scale}px`,
    height:`${popupBounds.height / scale}px`, pointerEvents:'none',
  });
  header.append(ghost);
  const fade = ghost.animate([{opacity}, {opacity:0, transform:'translateY(-4px)'}],
    {duration:240, easing:'ease-out'});
  fade.onfinish = () => ghost.remove();
  header.querySelector('h1').animate([{opacity:0}, {opacity:1}], {delay:170, duration:230, fill:'backwards'});
  const x = (from.left + from.width / 2 - to.left - to.width / 2) / scale;
  const y = (from.top + from.height / 2 - to.top - to.height / 2) / scale;
  const move = image.animate([{transform:`translate(${x}px,${y}px) scale(${from.width / to.width})`}, {transform:'none'}],
    {duration:pumpRabbitReturnMs, easing:'cubic-bezier(.22,.72,.28,1)'});
  move.onfinish = () => {
    header.classList.remove('pump-start-popup-returning', 'pump-alert-returning');
    header.removeAttribute('data-pump-rabbit-return-at');
  };
  return true;
}

function pumpControlHeader() {
  const activeNotice = pumpControlNotice();
  const notice = activeNotice?.kind === 'letdown' ? null : activeNotice;
  const startWarning = notice?.kind === 'start-warning';
  const guideNotice = notice?.kind === 'guide-skip';
  const pumpingStart = notice?.kind === 'pumping-start';
  const deviceGuide = guideNotice && notice.entry === 'device';
  const now = Date.now();
  const age = notice ? Math.max(0, now - (notice.startedAt ?? notice.id)) : 0;
  const previousHeader = air2Document.querySelector('#demo .pump-control-header');
  const wasExpanded = previousHeader?.hasAttribute('data-pump-rabbit-notice');
  const animate = notice && age < pumpRabbitEnterMs && (!wasExpanded || (
    previousHeader.dataset.pumpRabbitNotice === String(notice.id) &&
    previousHeader.classList.contains('pump-alert-entering')
  ));
  const returnStartedAt = wasExpanded
    ? now : Number(previousHeader?.dataset.pumpRabbitReturnAt || 0);
  const returnAge = now - returnStartedAt;
  const returning = !notice && returnAge < pumpRabbitReturnMs;
  const chatEntry = `data-cozie-sheet aria-haspopup="dialog" aria-controls="cozie-sheet"`;
  const settingsIcon = '<img class="pump-header-settings-icon" src="./device-air2/assets/pump-header-settings.svg" alt="">';
  const actions = notice ? `<button type="button" class="cozie-control-entry pump-control-active-rabbit pump-alert-rabbit"
      ${chatEntry}${pumpingStart || startWarning ? ' data-pump-start-notice' : ''}${guideNotice ? ` data-cozie-guide-notice="${deviceGuide ? 'device' : 'pump'}"` : ' aria-describedby="pump-reminder-copy"'} aria-label="${guideNotice ? 'Open Cozie AI and find the Getting Started Guide' : 'Open Cozie AI'}">
      <img src="${deviceGuide || startWarning || pumpingStart ? './device-air2/assets/device-assistant/reminder-rabbit.png' : './device-air2/assets/cozie-ip-neutral.png'}" alt="">
    </button>` : `<div class="pump-control-header-actions">
      ${v4CozieEntry({glass:true})}
      <button type="button" data-open-pump-settings aria-label="Settings">${settingsIcon}</button>
    </div>`;
  const layout = startWarning ? ' pump-control-header-start-warning' : guideNotice ? ' pump-control-header-guide-notice' : notice ? ' pump-control-header-start-notice' : state.running && !state.paused ? ' pump-control-header-running' : '';
  const title = startWarning ? `<div class="pump-start-warning" data-variant="${notice.variant}">
    <img src="data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiB2aWV3Qm94PSIwIDAgMTQgMTQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJGcmFtZSIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzBfMTA1KSI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik03IDBDMy4xMzQgMCAwIDMuMTM0IDAgN0MwIDEwLjg2NiAzLjEzNCAxNCA3IDE0QzEwLjg2NiAxNCAxNCAxMC44NjYgMTQgN0MxNCAzLjEzNCAxMC44NjYgMCA3IDBaTTcuNjAxNTYgMy41VjguMTQxNDlDNy42MDE1NiA4LjQ3MzczIDcuMzMyMjMgOC43NDMwNSA3IDguNzQzMDVDNi42Njc3NyA4Ljc0MzA1IDYuMzk4NDQgOC40NzM3MyA2LjM5ODQ0IDguMTQxNDlWMy41QzYuMzk4NDQgMy4xNjc3NyA2LjY2Nzc3IDIuODk4NDQgNyAyLjg5ODQ0QzcuMzMyMjMgMi44OTg0NCA3LjYwMTU2IDMuMTY3NzcgNy42MDE1NiAzLjVaTTcgOS4zNTE1NkM3LjQ4MzI1IDkuMzUxNTYgNy44NzUgOS43NDMzMiA3Ljg3NSAxMC4yMjY2QzcuODc1IDEwLjcwOTggNy40ODMyNSAxMS4xMDE2IDcgMTEuMTAxNkM2LjUxNjc1IDExLjEwMTYgNi4xMjUgMTAuNzA5OCA2LjEyNSAxMC4yMjY2QzYuMTI1IDkuNzQzMzIgNi41MTY3NSA5LjM1MTU2IDcgOS4zNTE1NloiIGZpbGw9IiNGMzgyNDUiLz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8wXzEwNSI+CjxyZWN0IHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K" alt="" width="14" height="14">
    <p id="pump-reminder-copy" role="status">${notice.text}</p>
    <button type="button" data-dismiss-pump-start-warning aria-label="Dismiss pumping warning">
      <img src="data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiB2aWV3Qm94PSIwIDAgMTggMTgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJGcmFtZSI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0xMy41IDQuNUw0LjUwMDYxIDEzLjQ5OTRNMTMuNDk5NCAxMy41TDQuNSA0LjUwMDY0IiBzdHJva2Utd2lkdGg9IjEuMTI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzI0MEYxQiIgc3Ryb2tlLW9wYWNpdHk9IjAuNDQiLz4KPC9nPgo8L3N2Zz4K" alt="" width="18" height="18">
    </button>
  </div>` : pumpingStart ? `<div class="pump-start-popup">
    <button type="button" class="pump-start-popup-chat" ${chatEntry} data-pump-start-notice>
      <span id="pump-reminder-copy" role="status">${notice.text}</span>
    </button>
    <button type="button" data-dismiss-pump-start-popup aria-label="Dismiss pumping reminder">
      <img src="data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiB2aWV3Qm94PSIwIDAgMTggMTgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJGcmFtZSI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0xMy41IDQuNUw0LjUwMDYxIDEzLjQ5OTRNMTMuNDk5NCAxMy41TDQuNSA0LjUwMDY0IiBzdHJva2Utd2lkdGg9IjEuMTI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzI0MEYxQiIgc3Ryb2tlLW9wYWNpdHk9IjAuNDQiLz4KPC9nPgo8L3N2Zz4K" alt="" width="18" height="18">
    </button>
  </div>` : '<h1>Pump Control</h1>';
  const motion = notice
    ? ` data-pump-rabbit-notice="${notice.id}" style="--pump-alert-age:${age}ms;--pump-rabbit-enter-duration:${pumpRabbitEnterMs}ms"`
    : returning ? ` data-pump-rabbit-return-at="${returnStartedAt}" style="--pump-rabbit-return-age:${returnAge}ms;--pump-rabbit-return-duration:${pumpRabbitReturnMs}ms"` : '';
  return `<header class="v4-top pump-control-header${layout}${animate ? ' pump-alert-entering' : ''}${returning ? ' pump-alert-returning' : ''}"${motion}>
    ${v4Back('home')}${title}${actions}
    ${animate ? `<span class="pump-settings-exit" aria-hidden="true">${settingsIcon}</span>` : ''}
  </header>`;
}

air2Document.querySelector('#demo').addEventListener('click', event => {
  const button = event.target.closest('[data-dismiss-pump-start-warning], [data-dismiss-pump-start-popup]');
  if (!button) return;
  const kind = button.hasAttribute('data-dismiss-pump-start-popup') ? 'pumping-start' : 'start-warning';
  if (state.controlNotice?.kind !== kind) return;
  state.controlNotice = null;
  v4View();
  air2Document.querySelector('#demo .pump-control-header [data-cozie-sheet]')?.focus({preventScroll:true});
});

