/* ==========================================================================
   HUD — persistent mission header with the signature "system pulse" line.
   The pulse is a live heartbeat: calm and steady at rest, spikes green on a
   correct answer, spikes red on a wrong one. It's the one recurring visual
   thread that ties every mission screen together.
   ========================================================================== */

const HUD = (() => {
  let pulsePath = null;
  let pulseAnim = null;

  const CALM = "M0,14 L14,14 L18,14 L22,10 L26,18 L30,14 L120,14";
  const GOOD = "M0,14 L14,14 L18,14 L22,4 L26,22 L30,6 L34,20 L38,14 L120,14";
  const BAD =  "M0,14 L14,14 L18,14 L20,20 L24,6 L28,22 L32,8 L36,16 L38,14 L120,14";

  function markup(mission, teamName) {
    return `
      <div class="hud">
        <div class="hud-left">
          <div class="hud-team">Unit <strong>${teamName}</strong></div>
          <div class="mission-dots" id="hud-dots"></div>
        </div>
        <div class="hud-mission">${mission.title}</div>
        <div class="hud-right">
          <div class="pulse-wrap">
            <svg viewBox="0 0 120 28" preserveAspectRatio="none">
              <path id="hud-pulse" class="pulse-line" d="${CALM}" />
            </svg>
          </div>
          <div class="timer" id="hud-timer"><span class="timer-dot"></span><span id="hud-timer-val">--</span></div>
        </div>
      </div>
    `;
  }

  function mount() {
    pulsePath = document.getElementById("hud-pulse");
  }

  function renderDots(missionIndex, total) {
    const wrap = document.getElementById("hud-dots");
    if (!wrap) return;
    wrap.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const d = document.createElement("div");
      d.className = "mission-dot" + (i < missionIndex ? " done" : i === missionIndex ? " active" : "");
      wrap.appendChild(d);
    }
  }

  function pulse(kind) {
    if (!pulsePath) return;
    if (pulseAnim) pulseAnim.kill();
    const shape = kind === "good" ? GOOD : kind === "bad" ? BAD : CALM;
    pulsePath.classList.remove("good", "bad");
    if (kind === "good") pulsePath.classList.add("good");
    if (kind === "bad") pulsePath.classList.add("bad");
    pulsePath.setAttribute("d", shape);
    pulseAnim = gsap.to(pulsePath, {
      duration: 0.9,
      delay: 0.5,
      attr: { d: CALM },
      onComplete: () => pulsePath.classList.remove("good", "bad")
    });
  }

  function setTimer(seconds) {
    const el = document.getElementById("hud-timer-val");
    const wrap = document.getElementById("hud-timer");
    if (!el || !wrap) return;
    const m = Math.floor(Math.max(seconds, 0) / 60).toString().padStart(2, "0");
    const s = Math.max(seconds, 0) % 60;
    el.textContent = `${m}:${s.toString().padStart(2, "0")}`;
    wrap.classList.toggle("low", seconds <= 10);
  }

  return { markup, mount, renderDots, pulse, setTimer };
})();
