(() => {
  const STORAGE_KEY = 'dejeng-challenge-event-predictions';
  const CHALLENGE_RECORDS_KEY = 'dejeng-challenge-rankings';
  const PROFILE_KEY = 'dejeng-challenge-event-profile';

  function predictionValue() {
    const minutes = document.getElementById('challengePredictionMinutes').value.padStart(2, '0');
    const seconds = document.getElementById('challengePredictionSeconds').value.padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  function normalizeTimeInput(input, maximum) {
    const digits = input.value.replace(/\D/g, '').slice(0, 2);
    const numericValue = Number(digits || 0);
    input.value = String(Math.min(numericValue, maximum)).padStart(2, '0');
  }

  function savePreviewPrediction(employee, value) {
    const records = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    records[employee] = { value, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }

  function getProfileEmployee() {
    try {
      return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}').employee || '';
    } catch (_) {
      return '';
    }
  }

  function rememberEmployee(employee) {
    if (!employee) return;
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ employee, updatedAt: new Date().toISOString() }));
    renderPersonalSummary();
  }

  function formatDuration(seconds) {
    return window.QuizTime.format(seconds);
  }

  function formatRecord(record) {
    const text = formatDuration(Number(record.elapsedSeconds));
    return record.precision || !Number.isInteger(Number(record.elapsedSeconds)) ? text : text.split('.')[0];
  }

  function renderPersonalBest(employee) {
    const centerSlot = document.getElementById('challengeEventMyRecord');
    if (!centerSlot) return;
    const records = JSON.parse(localStorage.getItem(CHALLENGE_RECORDS_KEY) || '[]');
    const best = records
      .filter((record) => record.employee === employee && Number.isFinite(Number(record.elapsedSeconds)))
      .sort((left, right) => Number(left.elapsedSeconds) - Number(right.elapsedSeconds))[0];
    centerSlot.textContent = best ? formatRecord(best) : '???';
    centerSlot.classList.toggle('has-record', Boolean(best));
  }

  function renderPersonalSummary() {
    const employee = getProfileEmployee();
    const name = document.getElementById('challengePersonalName');
    const quizRecord = document.getElementById('challengePersonalQuizRecord');
    const prediction = document.getElementById('challengePersonalPrediction');
    const hint = document.getElementById('challengePersonalHint');
    const savedNotice = document.getElementById('challengePredictionSaved');
    const records = JSON.parse(localStorage.getItem(CHALLENGE_RECORDS_KEY) || '[]');
    const best = records
      .filter((record) => record.employee === employee && Number.isFinite(Number(record.elapsedSeconds)))
      .sort((left, right) => Number(left.elapsedSeconds) - Number(right.elapsedSeconds))[0];
    const predictions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const savedPrediction = employee ? predictions[employee]?.value : '';

    if (savedNotice) {
      savedNotice.textContent = savedPrediction
        ? `${savedPrediction.includes(':') ? savedPrediction + ' (분:초)' : savedPrediction + '초 (이전 응모)'} 예측이 저장되어 있습니다. 다시 응모하면 예측을 수정할 수 있습니다.`
        : '';
    }
    if (!name || !quizRecord || !prediction || !hint) {
      renderPersonalBest(employee);
      return;
    }

    name.textContent = employee ? `${employee}의 기록` : '내 기록';
    quizRecord.textContent = best ? formatRecord(best) : '아직 기록 없음';
    prediction.textContent = savedPrediction ? `${savedPrediction.includes(':') ? savedPrediction + ' (분:초)' : savedPrediction + '초 (이전 응모)'}` : '아직 제출 전';
    hint.textContent = employee
      ? '이 휴대폰에 저장된 개인 기록입니다.'
      : '도전 기록 또는 예측을 제출하면 이 휴대폰에 자동 저장됩니다.';
    renderPersonalBest(employee);
  }

  let celebrationTimer;
  function celebratePersonalBest() {
    const slot = document.getElementById('challengeEventMyRecord');
    if (!slot) return;
    clearTimeout(celebrationTimer);
    slot.classList.remove('is-personal-best');
    slot.querySelector('.personal-best-badge')?.remove();
    const badge = document.createElement('span');
    badge.className = 'personal-best-badge';
    badge.setAttribute('role', 'status');
    badge.textContent = '✨ 최단 기록 갱신!';
    slot.append(badge);
    // Restart the brief effect even if another improvement arrives immediately.
    void slot.offsetWidth;
    slot.classList.add('is-personal-best');
    celebrationTimer = setTimeout(() => {
      slot.classList.remove('is-personal-best');
      badge.remove();
    }, 3200);
  }

  window.ChallengeEvent = {
    init(employees) {
      const form = document.getElementById('challengePredictionForm');
      if (!form || form.dataset.ready === 'true') return;
      form.dataset.ready = 'true';
      const employeeSelect = document.getElementById('challengePredictionEmployee');
      const modal = document.getElementById('challengePredictionModal');
      const openButton = document.getElementById('btnOpenPredictionModal');
      const closeButton = document.getElementById('btnClosePredictionModal');
      let admittedSessionId = '';
      let admissionPending = false;
      employees.forEach((employee) => {
        const option = document.createElement('option');
        option.value = employee;
        option.textContent = employee;
        employeeSelect.append(option);
      });
      const secondsInput = document.getElementById('challengePredictionSeconds');
      const minutesInput = document.getElementById('challengePredictionMinutes');
      employeeSelect.value = getProfileEmployee();
      [[minutesInput, 99], [secondsInput, 59]]
        .forEach(([input, maximum]) => {
          input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, 2); });
          input.addEventListener('blur', () => normalizeTimeInput(input, maximum));
        });

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!employeeSelect.value) return;
        normalizeTimeInput(secondsInput, 59);
        normalizeTimeInput(minutesInput, 99);
        const submitButton = form.querySelector('button[type="submit"]');
        const value = predictionValue();
        try {
          if (!window.QuizRecordService?.isConfigured?.()) throw new Error('공식 기록 서버가 아직 연결되지 않았습니다.');
          if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = '제출 중…';
          }
          if (!admittedSessionId) throw new Error('응모하기를 눌러 다시 시작해 주세요.');
          const sessionId = admittedSessionId;
          await window.QuizRecordService.submitPrediction(sessionId, employeeSelect.value, minutesInput.value, secondsInput.value);
          savePreviewPrediction(employeeSelect.value, value);
          rememberEmployee(employeeSelect.value);
          modal?.classList.add('hidden');
          window.alert('응모 제출이 완료되었습니다.');
        } catch (error) {
          window.alert(error.message || '예측 기록을 제출하지 못했습니다.');
        } finally {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = '제출';
          }
        }
      });
      openButton?.addEventListener('click', async () => {
        if (admissionPending) return;
        admissionPending = true; openButton.disabled = true;
        try {
          admittedSessionId = await window.EventDeadline.admit('event');
          modal?.classList.remove('hidden');
        } catch (error) { window.alert(error.message); }
        finally { admissionPending = false; openButton.disabled = false; }
      });
      closeButton?.addEventListener('click', () => modal?.classList.add('hidden'));
      modal?.addEventListener('click', (event) => {
        if (event.target === modal) modal.classList.add('hidden');
      });
      renderPersonalSummary();
    }
    ,
    rememberEmployee,
    celebratePersonalBest,
    refresh: renderPersonalSummary
  };
})();
