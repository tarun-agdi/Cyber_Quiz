/* ==========================================================================
   SCREEN — BOOT
   ========================================================================== */

const ScreenBoot = (() => {
  const steps = [
    "Initializing security environment...",
    "Loading threat intelligence feed...",
    "Verifying operational integrity...",
    "Calibrating mission systems...",
    "Almost ready..."
  ];

  function render(root, onDone) {
    root.innerHTML = `
      <div class="boot-mark enter-fade">
        <div class="boot-mark-icon">${Icons.shield()}</div>
        <div class="boot-title">Operation Blackout<span>CYBER SECURITY CHALLENGE</span></div>
      </div>
      <div class="boot-progress enter-fade stagger-2">
        <div class="progress-track"><div class="progress-fill" id="boot-fill" style="width:0%"></div></div>
        <div style="display:flex;justify-content:space-between;width:100%;">
          <div class="boot-status" id="boot-status"></div>
          <div class="boot-percent" id="boot-pct">0%</div>
        </div>
      </div>
    `;

    const fill = root.querySelector("#boot-fill");
    const statusEl = root.querySelector("#boot-status");
    const pctEl = root.querySelector("#boot-pct");

    let i = 0;
    Sound.boot();
    const stepDuration = 1300;

    function advance() {
      if (i >= steps.length) {
        setTimeout(onDone, 500);
        return;
      }
      statusEl.style.opacity = 0;
      setTimeout(() => {
        statusEl.textContent = steps[i];
        statusEl.style.opacity = 1;
      }, 120);
      const pct = Math.round(((i + 1) / steps.length) * 100);
      gsap.to(fill, { width: pct + "%", duration: 1, ease: "power2.out" });
      gsap.to({ v: parseInt(pctEl.textContent) }, {
        v: pct, duration: 1, ease: "power2.out",
        onUpdate: function () { pctEl.textContent = Math.round(this.targets()[0].v) + "%"; }
      });
      Sound.notify();
      i += 1;
      setTimeout(advance, stepDuration);
    }

    statusEl.style.transition = "opacity 0.2s ease";
    setTimeout(advance, 500);
  }

  return { render };
})();
