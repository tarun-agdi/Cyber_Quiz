/* ==========================================================================
   SCREEN — FINAL RESULTS (Cyber Awareness Report)
   ========================================================================== */

const ScreenResults = (() => {
  function render(root, teamName, onRestart) {
    const s = State.get();
    const overall = State.overallStats();
    const g = State.grade(overall.pct);
    const totalSeconds = Math.round(overall.timeMs / 1000);
    const timeStr = `${Math.floor(totalSeconds / 60)}m ${totalSeconds % 60}s`;
    const results = s.missionResults;
    const isFailed = s.isTerminated;
    const currentIdx = s.missionIndex;
    
    const missionReached = isFailed ? `M${currentIdx + 1}: ${s.missions[currentIdx].title}` : "All Missions Cleared";

    const circumference = 2 * Math.PI * 82;
    const offset = circumference - (overall.pct / 100) * circumference;

    root.innerHTML = `
      <div class="card glass enter-up" style="width:100%; max-width: 720px; margin: 0 auto;">
        
        <!-- Header -->
        <div style="text-align: center; border-bottom: 1px solid var(--border-subtle); padding-bottom: var(--space-4); margin-bottom: var(--space-6);">
          <div class="eyebrow" style="color: var(--accent-soft); letter-spacing: 0.15em;">Assessment Overview</div>
          <h1 style="font-family: var(--font-display); font-size: 30px; font-weight: 700; margin-top: var(--space-2); margin-bottom: 0;">Cyber Awareness Report</h1>
        </div>

        <!-- Prominent Status Banner -->
        <div style="margin-bottom: var(--space-6); text-align: center; padding: var(--space-4); border-radius: var(--radius-md); 
          background: ${isFailed ? "rgba(255, 77, 77, 0.05)" : "rgba(52, 211, 153, 0.05)"}; 
          border: 1px solid ${isFailed ? "rgba(255, 77, 77, 0.18)" : "rgba(52, 211, 153, 0.18)"};">
          <div style="font-family: var(--font-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: var(--text-tertiary);">Operation Status</div>
          <div style="font-family: var(--font-display); font-size: 24px; font-weight: 800; color: ${isFailed ? "var(--alert)" : "var(--success)"}; letter-spacing: 0.06em; margin-top: 4px;">
            MISSION STATUS: ${isFailed ? "FAILED" : "SUCCESS"}
          </div>
        </div>

        <div class="results-head" style="margin-bottom: var(--space-6); display: flex; align-items: center; justify-content: space-between; gap: var(--space-5); flex-wrap: wrap;">
          <div class="results-team">
            <span>Incident Report For</span>
            <strong>${escapeHtml(teamName)}</strong>
          </div>
          
          <div class="rating-ring">
            <svg viewBox="0 0 180 180" width="180" height="180">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="${isFailed ? "rgba(255, 77, 77, 0.4)" : "var(--accent-soft)"}"/>
                  <stop offset="100%" stop-color="${isFailed ? "var(--alert)" : "var(--accent)"}"/>
                </linearGradient>
              </defs>
              <circle class="rating-ring-bg" cx="90" cy="90" r="82"/>
              <circle class="rating-ring-fill" id="ring-fill" cx="90" cy="90" r="82"
                stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"/>
            </svg>
            <div class="rating-ring-label">
              <div class="rating-ring-grade" style="color: ${isFailed ? "var(--alert)" : "var(--success)"};">${g.grade}</div>
              <div class="rating-ring-pct">${overall.pct}%</div>
            </div>
          </div>
        </div>

        <div class="stat-grid" style="margin-bottom: var(--space-7);">
          <div class="stat">
            <div class="stat-value" style="font-size: 16px; font-family: var(--font-mono); text-transform: uppercase; color: ${isFailed ? "var(--alert)" : "var(--success)"};">${g.label}</div>
            <div class="stat-label">Overall Rating</div>
          </div>
          <div class="stat">
            <div class="stat-value" style="font-size: 20px; font-weight: 600;">${missionReached}</div>
            <div class="stat-label">Mission Reached</div>
          </div>
          <div class="stat">
            <div class="stat-value" style="font-size: 20px; font-weight: 600; color: var(--success);">${overall.correct}</div>
            <div class="stat-label">Correct Answers</div>
          </div>
          <div class="stat">
            <div class="stat-value" style="font-size: 20px; font-weight: 600;">${overall.pct}%</div>
            <div class="stat-label">Accuracy</div>
          </div>
          <div class="stat">
            <div class="stat-value mono" style="font-size: 20px; font-weight: 600;">${timeStr}</div>
            <div class="stat-label">Time Taken</div>
          </div>
        </div>

        <div class="results-breakdown" style="border-top: 1px solid var(--border-subtle); padding-top: var(--space-6);">
          <span class="eyebrow" style="margin-bottom: var(--space-4);">Operational Checkpoints</span>
          ${results.map((r, i) => {
            const pct = r.total ? Math.round((r.correct / r.total) * 100) : 0;
            
            // Checkpoint status determination
            let checkpointStatus = "";
            let checkpointStyle = "";
            if (i < currentIdx) {
              checkpointStatus = "PASSED";
              checkpointStyle = "color: var(--success); font-weight: 600;";
            } else if (i === currentIdx) {
              checkpointStatus = isFailed ? "FAILED" : "PASSED";
              checkpointStyle = isFailed ? "color: var(--alert); font-weight: 600;" : "color: var(--success); font-weight: 600;";
            } else {
              checkpointStatus = "LOCKED";
              checkpointStyle = "color: var(--text-tertiary);";
            }
            
            return `
              <div class="result-row" style="padding: var(--space-3) 0;">
                <div class="result-row-name" style="display: flex; justify-content: space-between; width: 100%; font-size: 14.5px;">
                  <span>Mission ${s.missions[i].code} — ${s.missions[i].title}</span>
                  <span style="font-family: var(--font-mono); font-size: 11px; ${checkpointStyle}">${checkpointStatus}</span>
                </div>
                <div class="result-row-track" style="margin-left: auto;"><div class="progress-track"><div class="progress-fill" style="width:${pct}%; background: ${isFailed && i === currentIdx ? "var(--alert)" : "linear-gradient(90deg, var(--accent), var(--accent-soft))"}"></div></div></div>
                <div class="result-row-pct">${pct}%</div>
              </div>`;
          }).join("")}
        </div>

        <div class="results-actions" style="margin-top: var(--space-7); display: flex; justify-content: center;">
          <button class="btn btn-ghost" id="results-restart">${Icons.refresh()} Restart Operation</button>
        </div>
      </div>
    `;

    const ringFill = root.querySelector("#ring-fill");
    gsap.to(ringFill, { strokeDashoffset: offset, duration: 1.4, ease: "power3.out", delay: 0.3 });

    root.querySelector("#results-restart").addEventListener("click", () => {
      Sound.click();
      onRestart();
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  return { render };
})();
