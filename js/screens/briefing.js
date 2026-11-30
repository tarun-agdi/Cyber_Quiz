/* ==========================================================================
   SCREEN — MISSION BRIEFING
   ========================================================================== */

const ScreenBriefing = (() => {
  function render(root, mission, onContinue) {
    const topicChips = mission.topics.map((t) => `<span class="badge badge-accent">${t}</span>`).join("");
    root.innerHTML = `
      <div class="card glass enter-up" style="width:100%;">
        <span class="badge badge-accent briefing-mission-badge">Mission ${mission.code} of 05</span>
        <h2 class="briefing-title">${mission.title}</h2>
        <p class="briefing-desc">${mission.briefDesc}</p>
        <div class="briefing-topics">${topicChips}</div>
        <div class="briefing-actions">
          <button class="btn btn-primary" id="briefing-start">Deploy ${Icons.arrowRight()}</button>
        </div>
      </div>
    `;
    root.querySelector("#briefing-start").addEventListener("click", () => {
      Sound.click();
      onContinue();
    });
  }
  return { render };
})();
