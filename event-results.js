(() => {
  let pending = false, lastFetch = 0, snapshotLoaded = false;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const decimal = value => (Math.round(Number(value) * 100 + 1e-7) / 100).toFixed(2);
  const time = value => window.QuizTime.format(value);
  function card(entry, title, result) {
    if (!entry) return `<div class="result-entry"><small>${title}</small><p>해당 응모 없음</p></div>`;
    const winner = result.winners.includes(entry.name);
    const gap = decimal(Math.abs(entry.seconds - result.target.seconds));
    return `<div class="result-entry ${winner?'winner':''}"><small>${title}</small><h3>${escape(entry.name)}</h3><strong>${time(entry.seconds)}</strong><p>${gap}초 차이</p>${winner?'<span>🎉 특별상</span>':''}</div>`;
  }
  function render(data) {
    const root = document.getElementById('eventClosedNotice');
    if (!data.closed) { root.innerHTML = '<h2>결과발표</h2><p>공개 시각을 기다리고 있습니다.</p>'; return; }
    const entries = data.exact.length ? data.exact.map(e=>card(e,'정확히 맞힌 예측',data)).join('') : card(data.below,'실제보다 짧은 예측',data)+card(data.above,'실제보다 긴 예측',data);
    root.innerHTML = `<header class="results-heading"><small>QUIZ EVENT</small><h2>결과발표</h2></header><div class="results-columns"><section class="result-panel result-prediction"><h3>7등의 시간을 맞춰라!!!</h3>${data.target?`<div class="result-actual"><small>7등 기록</small><strong>${time(data.target.seconds).split(".")[0]}</strong><span>${escape(data.target.name)}</span></div><div class="result-compare">${entries}</div>${data.winners.length?`<p class="result-reason">${decimal(data.distance)}초 차이로 맞힌 ${data.winners.map(escape).join(', ')}님이 특별상!</p>`:''}`:'<p>7등 기록이 아직 없습니다.</p>'}</section><section class="result-panel result-ranking"><h3>최종 랭킹</h3><div class="result-row result-label"><span>순위</span><span>이름</span><span>최단 기록</span></div>${data.rankings.map(r=>`<div class="result-row ${[1,6,11].includes(r.rank)?'winner':''}"><span>${r.rank}</span><strong>${escape(r.name)} ${[1,6,11].includes(r.rank)?'🎉':''}</strong><span>${time(r.seconds)}</span></div>`).join('')||'<p>등록된 기록이 없습니다.</p>'}</section></div><p class="results-foot">전체 참여자의 개인별 최단 기록을 표시합니다.<br>집계 시각 ${escape(new Date(data.updatedAt).toLocaleString('ko-KR', {timeZone:'Asia/Seoul'}))}</p>`;
  }
  async function refresh(force=false) {
    if (!window.EventDeadline?.isClosed() || pending || (!force && Date.now()-lastFetch<60000)) return;
    const root=document.getElementById('eventClosedNotice');
    if(!root) return;
    pending=true;
    lastFetch=Date.now();
    if (!root.dataset.loaded) root.innerHTML='<h2>결과발표</h2><p role="status">결과를 불러오는 중…</p>';
    try {
      if (!snapshotLoaded) {
        try {
          const response = await fetch('event-results.json?v=20261204-fix', { cache: 'no-cache' });
          if (!response.ok) throw new Error('snapshot');
          const saved = await response.json();
          if (saved.ok && saved.closed && Array.isArray(saved.rankings)) {
            render(saved); root.dataset.loaded='true'; snapshotLoaded=true;
          }
        } catch (_) { /* Continue with the live API if the static snapshot is unavailable. */ }
      }
      const data=await window.QuizRecordService.publicResults(); render(data);root.dataset.loaded='true';lastFetch=Date.now(); }
    catch(error) { if(!root.dataset.loaded) {root.innerHTML='<h2>결과발표</h2><p>결과를 불러오지 못했습니다.</p><button type="button" id="retryResults">다시 불러오기</button>';root.querySelector('button').onclick=()=>refresh(true);} }
    finally {pending=false;}
  }
  window.EventResults={refresh};
  document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('btnEventMode')?.addEventListener('click',()=>refresh(true));
    setInterval(()=>{if(!document.hidden && !document.getElementById('challengeEvent')?.classList.contains('hidden'))refresh();},60000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden && !document.getElementById('challengeEvent')?.classList.contains('hidden'))refresh();});
    refresh();
  });
})();
