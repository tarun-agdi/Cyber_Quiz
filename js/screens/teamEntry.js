/* ==========================================================================
   SCREEN — TEAM ENTRY
   ========================================================================== */

const ScreenTeamEntry = (() => {
  function render(root, onContinue) {
    root.innerHTML = `
      <div class="card glass enter-up" style="width:100%;">
        <div class="eyebrow" style="margin-bottom:var(--space-3);">Response Unit Registration</div>
        <h2 class="team-title">Identify your unit</h2>
        <p class="team-sub">Enter your team name to begin the operation. This will appear on your final incident report.</p>
        <div class="field">
          <label for="team-input">Team Name</label>
          <input id="team-input" type="text" maxlength="28" placeholder="e.g. Firewall Five" autocomplete="off" />
        </div>
        <div class="team-actions">
          <button class="btn btn-primary btn-block" id="team-begin" disabled>Begin Mission ${Icons.arrowRight()}</button>
        </div>
      </div>
    `;

    const input = root.querySelector("#team-input");
    const btn = root.querySelector("#team-begin");
    input.focus();

    input.addEventListener("input", () => {
      btn.disabled = input.value.trim().length === 0;
    });

    function submit() {
      if (btn.disabled) return;
      Sound.click();
      onContinue(input.value.trim());
    }

    btn.addEventListener("click", submit);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
  }
  return { render };
})();
