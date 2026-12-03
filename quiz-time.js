(() => {
  window.QuizTime = { format(seconds) {
    const n = Math.max(0, Math.round(Number(seconds) * 100));
    return `${String(Math.floor(n / 6000)).padStart(2, '0')}:${String(Math.floor(n / 100) % 60).padStart(2, '0')}.${String(n % 100).padStart(2, '0')}`;
  }};
})();
