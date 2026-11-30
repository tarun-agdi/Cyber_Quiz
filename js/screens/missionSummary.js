/* ==========================================================================
   SCREEN — MISSION SUMMARY
   ========================================================================== */

const ScreenSummary = (() => {
  function render(root, mission, result, isFinal, onContinue) {
    const accuracy = result.total ? Math.round((result.correct / result.total) * 100) : 0;
    const seconds = Math.round(result.timeMs / 1000);
    const timeStr = `${Math.floor(seconds / 60)}m ${seconds % 60}s`;

    root.innerHTML = `
      <div class="card glass enter-up" style="width:100%; max-width: 560px; margin: 0 auto;">
        <div class="summary-icon" style="background: var(--success-dim); border-color: rgba(52,211,153,0.35);">${Icons.check()}</div>
        <div class="summary-title" style="color: var(--success); font-size: 28px; font-weight: 700; margin-bottom: var(--space-2);">Mission Cleared</div>
        <p class="summary-sub" style="font-size: 15px; color: var(--text-secondary); margin-bottom: var(--space-6);">${isFinal ? "Generating Cyber Awareness Report..." : "Proceeding to Next Mission..."}</p>
        <div class="stat-grid">
          <div class="stat"><div class="stat-value">${accuracy}%</div><div class="stat-label">Accuracy</div></div>
          <div class="stat"><div class="stat-value" style="color:var(--success)">${result.correct}</div><div class="stat-label">Correct</div></div>
          <div class="stat"><div class="stat-value" style="color:var(--alert)">${result.wrong}</div><div class="stat-label">Wrong</div></div>
          <div class="stat"><div class="stat-value mono">${timeStr}</div><div class="stat-label">Time</div></div>
        </div>
        <div class="summary-actions" style="margin-top: var(--space-6); display: flex; justify-content: flex-end;">
          <button class="btn btn-primary" id="summary-next">
            ${isFinal ? "View Report" : "Continue"} ${Icons.arrowRight()}
          </button>
        </div>
      </div>
    `;
    Sound.missionComplete();

    const autoTimer = setTimeout(() => {
      onContinue();
    }, 2500);

    root.querySelector("#summary-next").addEventListener("click", () => {
      clearTimeout(autoTimer);
      Sound.click();
      onContinue();
    });
  }
  return { render };
})();
