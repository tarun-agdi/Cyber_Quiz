/* ==========================================================================
   OPERATION BLACKOUT — STATE
   Single source of truth for the run. Lives only in memory for one session,
   as required — no storage of any kind.
   ========================================================================== */

const State = (() => {
  let data = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fresh() {
    const shuffledMissions = MISSIONS.map((m) => {
      // Shuffle the order of the questions within the mission
      const questionsCopy = shuffle(m.questions.map((q) => {
        // Deep clone question
        const qCopy = { ...q };
        if (q.options) {
          // MCQ or scenario: shuffle options and adjust correctIndex
          const originalOptions = q.options;
          const originalCorrectIndex = q.correctIndex;
          const mapped = originalOptions.map((opt, idx) => ({
            opt,
            isCorrect: idx === originalCorrectIndex
          }));
          const shuffledMapped = shuffle(mapped);
          qCopy.options = shuffledMapped.map(item => item.opt);
          qCopy.correctIndex = shuffledMapped.findIndex(item => item.isCorrect);
        }
        if (q.pairs) {
          // Match type: shuffle pairs
          qCopy.pairs = shuffle(q.pairs);
        }
        return qCopy;
      }));

      return {
        ...m,
        questions: questionsCopy
      };
    });

    return {
      teamName: "",
      missionIndex: 0,
      questionIndex: 0,
      missionStartedAt: 0,
      isTerminated: false,
      missions: shuffledMissions,
      missionResults: shuffledMissions.map((m) => ({
        id: m.id,
        correct: 0,
        wrong: 0,
        total: m.questions.length,
        timeMs: 0
      })),
      runStartedAt: 0
    };
  }

  function reset() {
    data = fresh();
    return data;
  }

  function get() {
    if (!data) data = fresh();
    return data;
  }

  function currentMission() {
    return get().missions[get().missionIndex];
  }

  function currentQuestion() {
    const s = get();
    return s.missions[s.missionIndex].questions[s.questionIndex];
  }

  function recordAnswer(isCorrect) {
    const s = get();
    const res = s.missionResults[s.missionIndex];
    if (isCorrect) res.correct += 1;
    else res.wrong += 1;
  }

  function startMissionTimer() {
    get().missionStartedAt = performance.now();
  }

  function stopMissionTimer() {
    const s = get();
    const res = s.missionResults[s.missionIndex];
    res.timeMs = performance.now() - s.missionStartedAt;
  }

  function nextQuestion() {
    get().questionIndex += 1;
  }

  function nextMission() {
    const s = get();
    s.missionIndex += 1;
    s.questionIndex = 0;
  }

  function hasMoreQuestions() {
    const s = get();
    return s.questionIndex < s.missions[s.missionIndex].questions.length;
  }

  function hasMoreMissions() {
    return get().missionIndex < get().missions.length - 1;
  }

  function setTerminated() {
    get().isTerminated = true;
  }

  function overallStats() {
    const s = get();
    let correct = 0, total = 0, timeMs = 0;
    const maxIndex = s.isTerminated ? s.missionIndex : s.missions.length - 1;
    for (let i = 0; i <= maxIndex; i++) {
      const r = s.missionResults[i];
      correct += r.correct;
      if (s.isTerminated && i === s.missionIndex) {
        total += (r.correct + r.wrong);
      } else {
        total += r.total;
      }
      timeMs += r.timeMs;
    }
    const pct = total ? Math.round((correct / total) * 100) : 0;
    return { correct, total, pct, timeMs };
  }

  function grade(pct) {
    if (pct >= 90) return { grade: "S", label: "Elite Response" };
    if (pct >= 75) return { grade: "A", label: "Highly Effective" };
    if (pct >= 60) return { grade: "B", label: "Solid Response" };
    if (pct >= 40) return { grade: "C", label: "Needs Refinement" };
    return { grade: "D", label: "Critical Gaps" };
  }

  return {
    reset, get, currentMission, currentQuestion, recordAnswer,
    startMissionTimer, stopMissionTimer, nextQuestion, nextMission,
    hasMoreQuestions, hasMoreMissions, setTerminated, overallStats, grade
  };
})();
