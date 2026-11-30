/* ==========================================================================
   SCREEN — OPERATION TERMINATED (Mission Failed)
   ========================================================================== */

const ScreenFailed = (() => {
  function render(root, mission, failMessage, onDone) {
    // Elegant, premium fail layout using existing variables
    root.innerHTML = `
      <div class="card glass enter-fade" style="width:100%; max-width: 520px; margin: 0 auto; text-align: center; padding: var(--space-8) var(--space-6); display: flex; flex-direction: column; align-items: center;">
        
        <!-- Red status indicator -->
        <div class="status-indicator-red" style="width: 16px; height: 16px; border-radius: 50%; background: var(--alert); box-shadow: 0 0 16px var(--alert); margin-bottom: var(--space-5); animation: pulseRed 1.8s infinite alternate;"></div>
        
        <h2 style="font-family: var(--font-display); font-size: 30px; font-weight: 700; color: var(--alert); margin-bottom: var(--space-2); letter-spacing: -0.01em;">Operation Terminated</h2>
        <p style="font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; color: var(--text-tertiary); letter-spacing: 0.12em; margin-bottom: var(--space-6);">Mission ${mission.code} Failed</p>
        
        <!-- Forensics box for failure message -->
        <div class="evidence mono" style="width: 100%; text-align: center; margin-bottom: var(--space-5); border-color: rgba(255, 77, 77, 0.2); background: rgba(255, 77, 77, 0.04); padding: var(--space-5); border-radius: var(--radius-md); font-size: 14.5px; line-height: 1.6;">
          "${failMessage}"
        </div>
        
        <div style="font-family: var(--font-mono); font-size: 12px; color: var(--text-tertiary);">
          Compiling incident report...
        </div>
      </div>
      
      <style>
        @keyframes pulseRed {
          0% { box-shadow: 0 0 6px var(--alert); transform: scale(0.92); }
          100% { box-shadow: 0 0 20px var(--alert); transform: scale(1.08); }
        }
      </style>
    `;

    // Make sure timer is stopped and play failure sound effect
    Sound.wrong();

    // Auto transition to report screen after 3.2 seconds
    setTimeout(() => {
      onDone();
    }, 3200);
  }
  return { render };
})();
