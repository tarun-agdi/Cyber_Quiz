/* ==========================================================================
   SCREEN — INTRO STORY
   ========================================================================== */

const ScreenIntro = (() => {
  function render(root, onContinue) {
    root.innerHTML = `
      <div class="card glass enter-up" style="width:100%; max-width: 620px; margin: 0 auto;">
        <div class="eyebrow intro-eyebrow" style="color: var(--accent-soft); margin-bottom: var(--space-3);">Incident Briefing · Operations</div>
        <h1 class="intro-title" style="font-size: 32px; font-weight: 700; line-height: 1.25; margin-bottom: var(--space-5); letter-spacing: -0.02em;">One click. One mistake. One cyberattack.</h1>
        <div class="intro-body" style="font-size: 15.5px; line-height: 1.7; display: flex; flex-direction: column; gap: var(--space-4);">
          <p>Every day, people fall victim to phishing emails, weak passwords, malware and ransomware.</p>
          <p>CyberQuest transforms cybersecurity awareness into an interactive mission experience. Participants defend a virtual organization by solving realistic cyber challenges.</p>
          <p>Each successful mission unlocks the next. One mistake can end the operation.</p>
          <p style="font-weight: 600; color: var(--accent-soft);">Can you complete all five missions and become Cyber Ready?</p>
        </div>
        <div class="intro-actions" style="margin-top: var(--space-6); display: flex; justify-content: flex-end;">
          <button class="btn btn-primary" id="intro-begin">Begin Operation ${Icons.arrowRight()}</button>
        </div>
      </div>
    `;
    root.querySelector("#intro-begin").addEventListener("click", () => {
      Sound.click();
      onContinue();
    });
  }
  return { render };
})();
