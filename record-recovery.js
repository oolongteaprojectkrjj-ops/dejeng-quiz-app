/* Restore an administrator-approved record to this device only.
 * The allowlisted SHA-256 digest binds all fields; this never submits a score.
 * Private record data is carried only in the recipient's URL fragment.
 */
(() => {
  const APPROVED_DIGESTS = new Set(['71ebf4a5fc407c0fda485bf893535b258ad8065cbe1a1c23f42e331babf128b2']);
  const KEY = 'dejeng-challenge-rankings';
  async function restore() {
    const encoded = new URLSearchParams(location.hash.slice(1)).get('restore-record');
    if (!encoded) return;
    try {
      if (encoded.length > 2048) throw new Error('유효하지 않은 기록 복원 링크입니다.');
      const bytes = Uint8Array.from(atob(encoded.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
      const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), b => b.toString(16).padStart(2, '0')).join('');
      if (!APPROVED_DIGESTS.has(hash)) throw new Error('유효하지 않은 기록 복원 링크입니다.');
      const record = JSON.parse(new TextDecoder().decode(bytes));
      const precise = await window.QuizRecordService.recordPrecision(record.sessionId);
      record.elapsedSeconds = precise.elapsedSeconds;
      record.precision = 3;
      const duration = window.QuizTime.format(record.elapsedSeconds);
      if (!window.confirm(record.employee + ' 님의 ' + duration + ' 기록을 이 기기에 표시할까요?')) return;
      const records = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(records)) throw new Error('기기에 저장된 기록을 확인할 수 없습니다.');
      const existing = records.findIndex(item => item.sessionId === record.sessionId);
      if (existing >= 0) records[existing] = { ...record, source: 'admin-recovery' };
      else records.push({ ...record, source: 'admin-recovery' });
      localStorage.setItem(KEY, JSON.stringify(records));
      window.ChallengeEvent.rememberEmployee(record.employee);
      history.replaceState(null, '', location.pathname + location.search);
      document.getElementById('btnEventMode')?.click();
      window.ChallengeEvent.refresh();
      window.alert('기록이 복원되었습니다. 랭킹보드에는 최단기록이 표시됩니다.');
    } catch (error) {
      window.alert(error.message || '기록을 복원하지 못했습니다. 다시 시도해 주세요.');
    }
  }
  window.addEventListener('load', restore, { once: true });
})();
