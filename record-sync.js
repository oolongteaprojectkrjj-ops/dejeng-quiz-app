/* Local-cache reconciliation. Official records are read only after Google verification. */
(() => {
  const KEY = 'dejeng-challenge-rankings';
  window.addEventListener('load', async () => {
    const slot = document.getElementById('challengeEventMyRecord');
    if (!slot) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '내 공식 기록 불러오기';
    button.style.cssText = 'display:block;margin:12px auto;padding:8px 14px;color:#b9c9e4;background:#15243a;border:1px solid #405779;border-radius:8px;font-size:13px;cursor:pointer';
    slot.parentElement.insertAdjacentElement('afterend', button);
    button.addEventListener('click', async () => {
      button.disabled = true; button.textContent = '불러오는 중…';
      try {
        const employee = JSON.parse(localStorage.getItem('dejeng-challenge-event-profile') || '{}').employee || '';
        const result = await window.QuizRecordService.personalRecords(employee);
        if (!result.records.length) throw new Error('이 Google 계정으로 제출된 도전 기록이 없습니다.');
        const current = JSON.parse(localStorage.getItem(KEY) || '[]');
        const names = new Set(result.records.map(r => r.employee));
        const remaining = current.filter(r => !names.has(r.employee) || r.source === 'admin-recovery');
        localStorage.setItem(KEY, JSON.stringify([...remaining, ...result.records]));
        window.ChallengeEvent.rememberEmployee(employee || result.records[0].employee);
        window.alert('소수점까지 포함한 공식 기록을 불러왔습니다.');
      } catch (error) { window.alert(error.message); }
      finally { button.disabled = false; button.textContent = '내 공식 기록 불러오기'; }
    });
    // Opaque session IDs recover only that record's duration, never an identity/list.
    try {
      const current = JSON.parse(localStorage.getItem(KEY) || '[]');
      const pending = current.filter(r => r.sessionId && !r.precision);
      for (const record of pending) {
        const result = await window.QuizRecordService.recordPrecision(record.sessionId);
        const latest = JSON.parse(localStorage.getItem(KEY) || '[]');
        latest.forEach(r => { if (r.sessionId === record.sessionId) { r.elapsedSeconds = result.elapsedSeconds; r.precision = 3; } });
        localStorage.setItem(KEY, JSON.stringify(latest));
      }
      window.ChallengeEvent?.refresh();
    } catch (_) { /* Retain existing local records on a transient failure. */ }
  }, { once: true });
})();
