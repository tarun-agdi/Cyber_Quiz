/* ==========================================================================
   SCREEN — MISSION (question runner)
   Handles mcq, scenario, investigation (same option-card UI), decode
   (text-entry ciphers) and match (click-to-pair) question types.
   ========================================================================== */

const ScreenMission = (() => {
  const TYPE_LABEL = {
    mcq: "Assessment",
    scenario: "Scenario",
    decode: "Decode Challenge",
    match: "Match the Pairs",
    investigation: "Investigation"
  };

  let activeTimeoutHandler = null;

  function typeIcon(type) {
    if (type === "decode") return Icons.code();
    if (type === "match") return Icons.search();
    if (type === "investigation") return Icons.alertTriangle();
    return Icons.target();
  }

  function renderShell(root, teamName, mission, qIndex, totalQ) {
    root.innerHTML = `
      ${HUD.markup(mission, teamName)}
      <div class="mission-shell">
        <div class="mission-meta">
          <span class="eyebrow">Question ${qIndex + 1} / ${totalQ}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" id="q-progress"></div></div>
        <div class="card qcard glass enter-up" id="qcard"></div>
      </div>
    `;
    HUD.mount();
    HUD.renderDots(State.get().missionIndex, State.get().missions.length);
    const fill = root.querySelector("#q-progress");
    gsap.fromTo(fill, { width: "0%" }, { width: `${((qIndex + 1) / totalQ) * 100}%`, duration: 0.6, ease: "power2.out" });
  }

  function renderQuestion(question, onResolved) {
    const card = document.getElementById("qcard");
    const typeBadge = `<span class="badge badge-accent qcard-type">${typeIcon(question.type)} ${TYPE_LABEL[question.type]}</span>`;
    const contextBlock = question.context
      ? `<div class="evidence qcard-context">${escapeHtml(question.context)}</div>`
      : "";

    if (question.type === "match") {
      renderMatch(card, question, typeBadge, onResolved);
      return;
    }
    if (question.type === "decode") {
      renderDecode(card, question, typeBadge, contextBlock, onResolved);
      return;
    }
    renderChoice(card, question, typeBadge, contextBlock, onResolved);
  }

  function renderChoice(card, question, typeBadge, contextBlock, onResolved) {
    card.innerHTML = `
      ${typeBadge}
      <div class="qcard-prompt">${question.prompt}</div>
      ${contextBlock}
      <div class="qcard-options">
        ${question.options.map((opt, i) => `
          <button class="option" data-index="${i}">
            <span class="option-marker">${String.fromCharCode(65 + i)}</span>
            <span>${opt}</span>
          </button>`).join("")}
      </div>
      <div class="qcard-footer">
        <div class="qcard-feedback" id="qcard-feedback"></div>
      </div>
    `;
    let answered = false;
    activeTimeoutHandler = () => {
      if (answered) return;
      answered = true;
      card.querySelectorAll(".option").forEach((b) => {
        b.disabled = true;
        const bi = parseInt(b.dataset.index, 10);
        if (bi === question.correctIndex) b.classList.add("correct");
      });
      settle(card, false, "Time is up! " + question.explanation, onResolved);
    };
    card.querySelectorAll(".option").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const idx = parseInt(btn.dataset.index, 10);
        const correct = idx === question.correctIndex;
        card.querySelectorAll(".option").forEach((b) => {
          b.disabled = true;
          const bi = parseInt(b.dataset.index, 10);
          if (bi === question.correctIndex) b.classList.add("correct");
          else if (bi === idx) b.classList.add("wrong");
        });
        settle(card, correct, question.explanation, onResolved);
      });
    });
  }

  function renderDecode(card, question, typeBadge, contextBlock, onResolved) {
    card.innerHTML = `
      ${typeBadge}
      <div class="qcard-prompt">${question.prompt}</div>
      <div class="evidence qcard-context mono">${escapeHtml(question.context)}</div>
      <div class="decode-answer">
        <input type="text" id="decode-input" placeholder="Type the decoded message..." aria-label="Decoded message" autocomplete="off" />
        <button class="btn btn-primary" id="decode-submit">Submit</button>
      </div>
      <div class="qcard-footer">
        <button class="btn btn-ghost" id="decode-hint" style="padding:10px 18px;font-size:13px;">Show Hint</button>
        <div class="qcard-feedback" id="qcard-feedback"></div>
      </div>
    `;
    const input = card.querySelector("#decode-input");
    const submitBtn = card.querySelector("#decode-submit");
    const hintBtn = card.querySelector("#decode-hint");
    const feedback = card.querySelector("#qcard-feedback");
    let answered = false;

    activeTimeoutHandler = () => {
      if (answered) return;
      answered = true;
      input.disabled = true;
      submitBtn.disabled = true;
      hintBtn.disabled = true;
      input.value = question.answer;
      settle(card, false, "Time is up! " + (question.explanation || `Correct answer: ${question.answer}`), onResolved);
    };

    hintBtn.addEventListener("click", () => {
      Sound.click();
      feedback.textContent = `Hint: ${question.hint}`;
      feedback.className = "qcard-feedback";
    });

    function submit() {
      if (answered) return;
      const val = input.value.trim().toUpperCase().replace(/\s+/g, "");
      const target = question.answer.toUpperCase().replace(/\s+/g, "");
      const correct = val === target;
      if (!correct && val.length > 0) {
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 400);
      }
      answered = true;
      input.disabled = true;
      submitBtn.disabled = true;
      hintBtn.disabled = true;
      if (!correct) input.value = question.answer;
      settle(card, correct, question.explanation || `Correct answer: ${question.answer}`, onResolved);
    }

    submitBtn.addEventListener("click", submit);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
    input.focus();
  }

  function renderMatch(card, question, typeBadge, onResolved) {
    const rightShuffled = shuffle(question.pairs.map((p, i) => ({ text: p.right, i })));
    card.innerHTML = `
      ${typeBadge}
      <div class="qcard-prompt">${question.prompt}</div>
      <div class="match-grid">
        <div class="match-col" id="match-left">
          ${question.pairs.map((p, i) => `<div class="match-item" data-i="${i}" data-side="left">${p.left}</div>`).join("")}
        </div>
        <div class="match-col" id="match-right">
          ${rightShuffled.map((p) => `<div class="match-item" data-i="${p.i}" data-side="right">${p.text}</div>`).join("")}
        </div>
      </div>
      <div class="qcard-footer">
        <div class="qcard-feedback" id="qcard-feedback"></div>
      </div>
    `;

    let selectedLeft = null;
    let pairedCount = 0;
    let wrongAttempts = 0;
    const total = question.pairs.length;

    activeTimeoutHandler = () => {
      if (pairedCount === total) return;
      card.querySelectorAll(".match-item").forEach((el) => {
        el.style.pointerEvents = "none";
      });
      settle(card, false, "Time is up!", onResolved, true);
    };

    card.querySelectorAll('.match-item[data-side="left"]').forEach((el) => {
      el.addEventListener("click", () => {
        if (el.classList.contains("paired")) return;
        card.querySelectorAll('.match-item[data-side="left"]').forEach((e) => e.classList.remove("selected"));
        el.classList.add("selected");
        selectedLeft = el;
        Sound.hover();
      });
    });

    card.querySelectorAll('.match-item[data-side="right"]').forEach((el) => {
      el.addEventListener("click", () => {
        if (el.classList.contains("paired") || !selectedLeft) return;
        const leftI = parseInt(selectedLeft.dataset.i, 10);
        const rightI = parseInt(el.dataset.i, 10);
        if (leftI === rightI) {
          selectedLeft.classList.remove("selected");
          selectedLeft.classList.add("paired");
          el.classList.add("paired");
          Sound.correct();
          pairedCount += 1;
          selectedLeft = null;
          if (pairedCount === total) {
            const correct = wrongAttempts === 0;
            settle(card, correct, correct ? "All pairs matched correctly." : "All pairs matched — with a few missteps along the way.", onResolved, true);
          }
        } else {
          wrongAttempts += 1;
          el.classList.add("shake");
          Sound.wrong();
          setTimeout(() => el.classList.remove("shake"), 400);
        }
      });
    });
  }

  function settle(card, correct, explanation, onResolved, isMatch) {
    activeTimeoutHandler = null;
    HUD.pulse(correct ? "good" : "bad");
    if (correct) Sound.correct(); else if (!isMatch) Sound.wrong();
    const feedback = card.querySelector("#qcard-feedback");
    feedback.className = "qcard-feedback " + (correct ? "good" : "bad");
    feedback.textContent = (correct ? "Correct — " : "Incorrect — ") + explanation;
    setTimeout(() => onResolved(correct), 1600);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function triggerTimeout() {
    if (activeTimeoutHandler) activeTimeoutHandler();
  }

  return { renderShell, renderQuestion, triggerTimeout };
})();
