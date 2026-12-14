/* Running-vessel renderer.  The base, liquid and droplets are separate layers. */
function c32FlowKind(side, source = state) {
  if (source.stoppedSides?.[side]) return 'full';
  if (source.paused) return 'paused';
  const rate = source.demoBowlFlow?.[side];
  if (rate == null) return source.flowKind || 'none';
  if (rate <= .02) return 'none';
  if (rate < .35) return 'low';
  return rate < .75 ? 'medium' : 'high';
}
function c32FullSettleDelay(side, source = state) {
  const stoppedAt = source.stoppedSides?.[side] ? source.bowlStoppedAt?.[side] : null;
  return stoppedAt == null ? '-420ms' : `-${Math.min(420, performance.now() - stoppedAt)}ms`;
}
function c32Vessel(side,amount,source = state,model = window.Air2PumpModels.current()){
  var right=side==='r',raw=Math.max(0,Number(amount)||0);
  var level=Math.max(0,Math.min(94,Math.round(raw/AIR2_BOWL_CAPACITY_OZ*94)));
  var flow=c32FlowKind(side,source);
  var label=raw<=.02?'0 oz':raw.toFixed(1)+' oz';
  const photoOutline = model.vesselOutline;
  const front = photoOutline || (!model.singleBattery && model.controlImage ? 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MS4yODk1IiBoZWlnaHQ9IjkzLjQ4NDIiIHZpZXdCb3g9IjAgMCA5MS4yODk1IDkzLjQ4NDIiPgogIDxkZWZzPgogICAgPHJhZGlhbEdyYWRpZW50IGlkPSJzaGVsbCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGN4PSI2OCIgY3k9IjQ1IiByPSI2OCI+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNGRkRERTEiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRUU5Q0E3Ii8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGZpbHRlciBpZD0iZ2xvc3MiIHg9Ii0yNSUiIHk9Ii01MCUiIHdpZHRoPSIxNTAlIiBoZWlnaHQ9IjIwMCUiPgogICAgICA8ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIxLjEiLz4KICAgIDwvZmlsdGVyPgogIDwvZGVmcz4KICA8cGF0aCBmaWxsPSJ1cmwoI3NoZWxsKSIgZD0iTTQ1LjY0NSAwQzIyIDAgNC41IDE1IDEgMzguNUMtMi44IDU4LjUgNC44IDczLjggMTUuNSA4NUMyMC40IDkwLjIgMjQuNiA5My40ODQyIDI5IDkzLjQ4NDJINjIuMjlDNjYuNjkgOTMuNDg0MiA3MC44OSA5MC4yIDc1Ljc5IDg1Qzg2LjQ5IDczLjggOTQuMDkgNTguNSA5MC4yOSAzOC41Qzg2Ljc5IDE1IDY5LjI5IDAgNDUuNjQ1IDBaIi8+CiAgPGVsbGlwc2UgY3g9IjQ1LjY0NSIgY3k9IjE0Ljc3IiByeD0iMTIiIHJ5PSI2IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iLjMiIGZpbHRlcj0idXJsKCNnbG9zcykiLz4KPC9zdmc+Cg==' : '');
  const base = front || `./device-air2/assets/figma-control-r32/vessel-${right?'r':'l'}.svg`;
  const shell = photoOutline ? '<span class="c32-base" role="img" aria-label="Milk container"></span>' :
    `<img class="c32-base" src="${base}" alt="Milk container">`;
  const vesselStyle = photoOutline ? ' c32-front-view c32-photo-outline' : front ? ' c32-front-view' : '';
  const mask = front ? `--pump-front:url('${front}');` : '';
  const settle = flow === 'full' ? `--full-settle-delay:${c32FullSettleDelay(side,source)};` : '';
  return `<div class="v4-pump c32-pump ${right?'right':''}"><span class="c32-vessel ${right?'c32-right':'c32-left'} c32-flow-${flow}${vesselStyle}" style="${mask}${settle}">${shell}<span class="c32-liquid-clip"><span class="c32-liquid" style="--liquid-height:${level}px;height:${level}px"><svg viewBox="0 0 100 18" preserveAspectRatio="none" aria-hidden="true"><path d="M0 9 Q12 3 25 9 T50 9 T75 9 T100 9 V18 H0Z"/></svg><i></i></span>${c32Drops(flow)}</span></span><span class="amount">${label}</span></div>`;
}
function c32Drops(flow){
  var count=flow==='low'?1:flow==='medium'?3:flow==='high'?6:0;
  return count?`<span class="c32-drops c32-drops-${flow}" data-flow-kind="${flow}">${Array.from({length:count},function(_,i){return `<img src="./device-air2/assets/figma-control-r15/milk-drop.svg" style="--drop:${i}" alt="">`;}).join('')}</span>`:'';
}
function c32UpdateVessel(pump, side, amount, source = state) {
  if (!pump) return;
  const label = pump.querySelector('.amount');
  if (label) label.textContent = `${amount <= .02 ? '0' : amount.toFixed(1)} oz`;
  const liquid = pump.querySelector('.c32-liquid');
  if (liquid) {
    const height = Math.max(0, Math.min(94, Math.round(amount / AIR2_BOWL_CAPACITY_OZ * 94)));
    liquid.style.setProperty('--liquid-height', height + 'px');
    liquid.style.height = height + 'px';
    liquid.style.display = height === 0 ? 'none' : '';
  }
  const vessel = pump.querySelector('.c32-vessel');
  if (!vessel) return;
  const flow = c32FlowKind(side, source);
  if (vessel.classList.contains('c32-flow-' + flow)) return;
  if (flow === 'full') vessel.style.setProperty('--full-settle-delay', c32FullSettleDelay(side, source));
  for (const kind of ['none','low','medium','high','paused','full']) vessel.classList.remove('c32-flow-' + kind);
  vessel.classList.add('c32-flow-' + flow);
  vessel.querySelector('.c32-drops')?.remove();
  vessel.querySelector('.c32-liquid-clip')?.insertAdjacentHTML('beforeend',c32Drops(flow));
}
v4Hardware=function(side,amount,source = state,model = window.Air2PumpModels.current()){
  return source.running ? c32Vessel(side,amount,source,model) : c15Hardware(side,amount,model);
};
if(state.reviewFrozen&&String(state.reviewScreenId||'').startsWith('control-')){air2Document.body.classList.remove('review-static');state.reviewFrozen=false;v4View=function(){root.innerHTML=v4Control();};view=v4View;}
if(String(state.reviewScreenId||'').startsWith('control-'))v4View();

