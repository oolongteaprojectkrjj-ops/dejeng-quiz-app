/* Event admission UI; the record server enforces the same deadline. */
(() => {
  const cutoff = Date.parse('2026-12-04T00:00:00+09:00');
  const preview = new URLSearchParams(location.search).get('eventPreview') === 'closed';
  const isClosed = () => preview || Date.now() >= cutoff;
  function refresh() {
    const closed = isClosed();
    document.getElementById('eventClosedNotice')?.classList.toggle('hidden', !closed);
    document.getElementById('eventPredictionCard')?.classList.toggle('hidden', closed);
    document.getElementById('btnStartChallengeFromEvent')?.classList.toggle('hidden', closed);
    document.querySelector('.challenge-event__card--quiz')?.classList.toggle('hidden', closed);
    if (closed) window.EventResults?.refresh();
    const tab = document.getElementById('btnEventMode');
    if (tab) tab.textContent = '랭킹보드';
  }
  async function admit(kind) {
    if (kind === 'challenge') return window.QuizRecordService.createSessionId();
    if (isClosed()) { refresh(); throw new Error('이벤트가 종료되어 새로 참여할 수 없습니다.'); }
    const sessionId = window.QuizRecordService.createSessionId();
    await window.QuizRecordService.reserveEntry(sessionId, kind);
    return sessionId;
  }
  window.EventDeadline = { isClosed, refresh, admit };
  document.addEventListener('DOMContentLoaded', () => {
    refresh();
    setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
    if (preview) setTimeout(() => document.getElementById('btnEventMode')?.click(), 0);
  });
})();
