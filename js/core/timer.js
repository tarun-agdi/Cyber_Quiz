/* ==========================================================================
   OPERATION BLACKOUT — TIMER
   Simple countdown used inside the mission HUD. Purely cosmetic pressure —
   never auto-submits, so a slow read never costs a team the question.
   ========================================================================== */

const Timer = (() => {
  let intervalId = null;
  let remaining = 0;
  let onTick = () => {};

  function start(seconds, tickCb, timeoutCb) {
    stop();
    remaining = seconds;
    onTick = tickCb || (() => {});
    onTick(remaining);
    intervalId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 5 && remaining >= 0) Sound.countdownTick();
      onTick(remaining);
      if (remaining <= 0) {
        stop();
        if (timeoutCb) timeoutCb();
      }
    }, 1000);
  }

  function stop() {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
  }

  return { start, stop };
})();
