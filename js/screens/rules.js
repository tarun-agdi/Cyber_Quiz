/* ==========================================================================
   SCREEN — MISSION RULES
   ========================================================================== */

const ScreenRules = (() => {
  function render(root, onContinue) {
    root.innerHTML = `
      <div class="card glass enter-up" style="width:100%; max-width: 540px; margin: 0 auto;">
        <div class="eyebrow" style="margin-bottom:var(--space-3); color: var(--accent-soft);">Operational Protocols</div>
        <h2 class="team-title" style="margin-bottom:var(--space-4); font-size: 28px; font-weight: 700; letter-spacing: -0.01em;">Mission Rules</h2>
        
        <div style="display: flex; flex-direction: column; gap: var(--space-4); text-align: left; margin-bottom: var(--space-6);">
          <div style="display: flex; align-items: flex-start; gap: var(--space-3); padding: 12px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
            <div style="color: var(--accent-soft); font-family: var(--font-mono); font-size: 13px; font-weight: 600; min-width: 24px;">[01]</div>
            <div style="font-size: 14.5px; line-height: 1.5;">Complete each mission to unlock the next. Every level acts as an operational checkpoint.</div>
          </div>
          
          <div style="display: flex; align-items: flex-start; gap: var(--space-3); padding: 12px; background: rgba(255,77,77,0.02); border: 1px solid rgba(255,77,77,0.15); border-radius: var(--radius-md);">
            <div style="color: var(--alert); font-family: var(--font-mono); font-size: 13px; font-weight: 600; min-width: 24px;">[02]</div>
            <div style="font-size: 14.5px; line-height: 1.5;">A failed mission immediately ends the operation. One security lapse terminates the run.</div>
          </div>
          
          <div style="display: flex; align-items: flex-start; gap: var(--space-3); padding: 12px; background: rgba(255,77,77,0.02); border: 1px solid rgba(255,77,77,0.15); border-radius: var(--radius-md);">
            <div style="color: var(--alert); font-family: var(--font-mono); font-size: 13px; font-weight: 600; min-width: 24px;">[03]</div>
            <div style="font-size: 14.5px; line-height: 1.5;">There are no retries during a run. Decisions are final and logged permanently.</div>
          </div>
          
          <div style="display: flex; align-items: flex-start; gap: var(--space-3); padding: 12px; background: rgba(52,211,153,0.02); border: 1px solid rgba(52,211,153,0.15); border-radius: var(--radius-md);">
            <div style="color: var(--success); font-family: var(--font-mono); font-size: 13px; font-weight: 600; min-width: 24px;">[04]</div>
            <div style="font-size: 14.5px; line-height: 1.5;">Accuracy and decision making are more important than speed. Take your time to analyze threats.</div>
          </div>
        </div>
        
        <div class="team-actions">
          <button class="btn btn-primary btn-block" id="rules-accept">Acknowledge & Begin</button>
        </div>
      </div>
    `;

    root.querySelector("#rules-accept").addEventListener("click", () => {
      Sound.click();
      onContinue();
    });
  }
  return { render };
})();
