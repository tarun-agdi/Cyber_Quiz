/* ==========================================================================
   OPERATION BLACKOUT — APP CONTROLLER
   Owns the single #stage element. Every screen module renders its markup
   into #stage; this file handles the fade/blur transition between them and
   the high-level flow: boot → intro → team → briefing → mission loop →
   summary → (next mission | final results) → restart.
   ========================================================================== */

(function () {
  const stage = document.getElementById("stage");
  let currentTimerSeconds = 60;

  function transitionTo(renderFn) {
    gsap.to(stage, {
      opacity: 0, y: -10, filter: "blur(6px)", duration: 0.28, ease: "power2.in",
      onComplete: () => {
        Timer.stop();
        renderFn();
        gsap.fromTo(stage, { opacity: 0, y: 10, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: "power2.out" });
      }
    });
  }

  function goBoot() {
    stage.className = "screen";
    stage.id = "screen-boot";
    ScreenBoot.render(stage, () => transitionTo(goIntro));
  }

  function goIntro() {
    stage.id = "screen-intro";
    ScreenIntro.render(stage, () => transitionTo(goTeamEntry));
  }

  function goTeamEntry() {
    stage.id = "screen-team";
    ScreenTeamEntry.render(stage, (name) => {
      State.get().teamName = name || "Unnamed Unit";
      transitionTo(goRules);
    });
  }

  function goRules() {
    stage.id = "screen-rules";
    ScreenRules.render(stage, () => {
      transitionTo(goBriefing);
    });
  }

  function goBriefing() {
    stage.id = "screen-briefing";
    const mission = State.currentMission();
    ScreenBriefing.render(stage, mission, () => {
      State.startMissionTimer();
      transitionTo(goMission);
    });
  }

  function goMission() {
    stage.id = "screen-mission";
    const s = State.get();
    const mission = s.missions[s.missionIndex];
    ScreenMission.renderShell(stage, s.teamName, mission, s.questionIndex, mission.questions.length);
    currentTimerSeconds = timerFor(mission.questions[s.questionIndex].type);
    Timer.start(currentTimerSeconds, (sec) => HUD.setTimer(sec), () => ScreenMission.triggerTimeout());
    ScreenMission.renderQuestion(mission.questions[s.questionIndex], onQuestionResolved);
  }

  function timerFor(type) {
    if (type === "decode") return 75;
    if (type === "match") return 60;
    if (type === "investigation") return 45;
    return 40;
  }

  function onQuestionResolved(correct) {
    Timer.stop();
    State.recordAnswer(correct);
    if (!correct) {
      State.stopMissionTimer();
      State.setTerminated();
      transitionTo(goFailed);
      return;
    }
    State.nextQuestion();
    if (State.hasMoreQuestions()) {
      transitionTo(goMission);
    } else {
      State.stopMissionTimer();
      transitionTo(goSummary);
    }
  }

  function goSummary() {
    stage.id = "screen-summary";
    const s = State.get();
    const mission = s.missions[s.missionIndex];
    const result = s.missionResults[s.missionIndex];
    const isFinal = !State.hasMoreMissions();
    ScreenSummary.render(stage, mission, result, isFinal, () => {
      if (State.hasMoreMissions()) {
        State.nextMission();
        transitionTo(goBriefing);
      } else {
        transitionTo(goResults);
      }
    });
  }

  function goFailed() {
    stage.id = "screen-failed";
    const s = State.get();
    const mission = s.missions[s.missionIndex];
    const failMessage = mission.failMessage || "Operation terminated due to security breach.";
    ScreenFailed.render(stage, mission, failMessage, () => {
      transitionTo(goResults);
    });
  }

  function goResults() {
    stage.id = "screen-results";
    const s = State.get();
    ScreenResults.render(stage, s.teamName, () => {
      State.reset();
      transitionTo(goTeamEntry);
    });
  }

  document.addEventListener("click", () => Sound.unlock(), { once: true });
  goBoot();
})();
