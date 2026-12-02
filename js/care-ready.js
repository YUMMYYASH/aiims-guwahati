/* =========================================================
   AIIMS GUWAHATI — Care Ready
   A small, accessible readiness game for OPD visitors.
   Progress is stored in this browser only.
   ========================================================= */
(function () {
  "use strict";

  var section = document.getElementById("care");
  if (!section) return;

  var $ = function (sel, ctx) { return (ctx || section).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || section).querySelectorAll(sel)); };

  var STORAGE_KEY = "aiims-care-ready-v1";
  var RING_CIRCUMFERENCE = 2 * Math.PI * 52;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var steps = $$(".care-step__input");
  var stepRows = steps.map(function (input) { return input.closest(".care-step"); });
  var totalPoints = steps.reduce(function (sum, input) {
    return sum + (parseInt(input.getAttribute("data-points"), 10) || 0);
  }, 0);

  var countEl = $("#careCount");
  var fillEl = $("#careFill");
  var trackEl = $("#careTrack");
  var scoreEl = $("#careScore");
  var ringEl = $("#careRing");
  var levelEl = $("#careLevel");
  var levelNoteEl = $("#careLevelNote");
  var panelEl = $("#carePanel");
  var badges = $$(".care-badge");
  var resetBtn = $("#careReset");
  var announceEl = $("#careAnnounce");

  var bestEl = $("#careQuizBest");
  var quizEl = $("#careQuiz");
  var progressEl = $("#careQuizProgress");
  var dots = $$(".care__dot");
  var questionEl = $("#careQuestion");
  var optionsEl = $("#careOptions");
  var feedbackEl = $("#careFeedback");
  var nextBtn = $("#careNext");
  var panelQuizEl = $("#careQuizPanel");
  var resultEl = $("#careResult");
  var resultScoreEl = $("#careQuizScore");
  var resultNoteEl = $("#careQuizResultNote");
  var retryBtn = $("#careQuizRetry");

  var QUIZ = [
    {
      q: "You are visiting the OPD for the first time. What should you carry?",
      options: [
        "A government photo ID and your appointment details",
        "Only your phone",
        "Nothing — the hospital keeps every record"
      ],
      answer: 0,
      why: "A photo ID and appointment details help the desk find or create your record quickly."
    },
    {
      q: "A fasting blood test is scheduled. What is the safest next step?",
      options: [
        "Skip all medicines on the day",
        "Confirm fasting and medicine instructions with the hospital",
        "Eat a light breakfast anyway"
      ],
      answer: 1,
      why: "Preparation rules vary by test. Confirm with the hospital, and never stop prescribed medicine on your own."
    },
    {
      q: "You are running late for an OPD slot. What should you do?",
      options: [
        "Travel safely and call the enquiry desk to check your slot",
        "Skip the visit without telling anyone",
        "Rush and skip safety"
      ],
      answer: 0,
      why: "Call 0361 291 2011 to check whether your slot can be held or moved."
    }
  ];

  var state = {
    done: [],
    quizBest: 0
  };
  var quiz = {
    qi: 0,
    answered: false,
    correct: 0
  };
  var numberFrame = null;

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved && Array.isArray(saved.done)) {
        state.done = saved.done.map(Number).filter(function (n) {
          return n >= 0 && n < steps.length;
        });
      }
      if (saved && typeof saved.quizBest === "number") {
        state.quizBest = Math.max(0, Math.min(QUIZ.length, saved.quizBest));
      }
    } catch (err) {
      state.done = [];
      state.quizBest = 0;
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* Storage can be blocked; the checklist still works for this visit. */
    }
  }

  function checkedPoints() {
    return steps.reduce(function (sum, input, i) {
      return input.checked ? sum + (parseInt(input.getAttribute("data-points"), 10) || 0) : sum;
    }, 0);
  }

  function checkedCount() {
    return steps.filter(function (input) { return input.checked; }).length;
  }

  function announce(message) {
    if (!announceEl) return;
    announceEl.textContent = "";
    window.setTimeout(function () { announceEl.textContent = message; }, 40);
  }

  function animateNumber(el, to) {
    if (!el) return;
    var from = parseInt(el.textContent, 10);
    if (isNaN(from)) from = 0;
    if (reduced || from === to) {
      el.textContent = String(to);
      return;
    }
    if (numberFrame) window.cancelAnimationFrame(numberFrame);
    var start = null;
    var duration = 420;
    function tick(now) {
      if (start === null) start = now;
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(from + (to - from) * eased));
      if (t < 1) numberFrame = window.requestAnimationFrame(tick);
    }
    numberFrame = window.requestAnimationFrame(tick);
  }

  function levelFor(n) {
    if (n === 0) return ["Not started", "Tick your first step to begin."];
    if (n < 3) {
      var left = 5 - n;
      return ["Getting ready", left + (left === 1 ? " step to go." : " steps to go.")];
    }
    if (n < 5) {
      return ["Almost ready", "One step to go."];
    }
    return ["Care ready", "All five checks complete. Keep this page for reference."];
  }

  function syncChecklist(animate) {
    var n = checkedCount();
    var score = checkedPoints();
    var pct = totalPoints ? Math.round((score / totalPoints) * 100) : 0;
    var level = levelFor(n);

    if (countEl) countEl.textContent = n + " of " + steps.length;
    if (fillEl) fillEl.style.width = pct + "%";
    if (trackEl) {
      trackEl.setAttribute("aria-valuenow", String(pct));
      trackEl.setAttribute("aria-valuetext", pct + " of 100, " + n + " of " + steps.length + " steps complete");
    }
    if (ringEl) {
      ringEl.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct / 100));
    }
    if (animate) {
      animateNumber(scoreEl, pct);
    } else if (scoreEl) {
      scoreEl.textContent = String(pct);
    }
    if (levelEl) levelEl.textContent = level[0];
    if (levelNoteEl) levelNoteEl.textContent = level[1];
    if (panelEl) {
      panelEl.classList.toggle("is-started", n > 0);
      panelEl.classList.toggle("is-complete", n === steps.length);
    }

    stepRows.forEach(function (row, i) {
      if (!row) return;
      var done = steps[i].checked;
      row.classList.toggle("is-done", done);
      var pointsEl = $(".care-step__points", row);
      if (pointsEl) pointsEl.textContent = done ? "Done" : "20 pts";
    });

    badges.forEach(function (badge) {
      var threshold = parseInt(badge.getAttribute("data-badge"), 10) || 0;
      var on = n >= threshold;
      badge.classList.toggle("is-on", on);
      var stateEl = $(".care-badge__state", badge);
      if (stateEl) stateEl.textContent = on ? "Unlocked" : "Locked";
    });

    return { n: n, score: score, pct: pct, level: level[0] };
  }

  function restoreChecklist() {
    steps.forEach(function (input, i) {
      input.checked = state.done.indexOf(i) !== -1;
    });
  }

  function handleStepChange() {
    state.done = steps.reduce(function (list, input, i) {
      if (input.checked) list.push(i);
      return list;
    }, []);
    saveState();
    var summary = syncChecklist(true);
    announce(
      summary.n === steps.length
        ? "Checklist complete. 100 of 100. Care ready badge unlocked."
        : summary.n + " of " + steps.length + " steps complete. " + summary.pct + " of 100. " + summary.level + "."
    );
  }

  steps.forEach(function (input) {
    input.addEventListener("change", handleStepChange);
  });

  /* ---------------------------------------------------------
     Visit IQ quiz
     --------------------------------------------------------- */

  function renderDots() {
    if (!dots.length) return;
    if (resultEl && !resultEl.hidden) {
      dots.forEach(function (dot) {
        dot.classList.add("is-done");
        dot.classList.remove("is-current");
      });
      return;
    }
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-current", i === quiz.qi);
      dot.classList.toggle("is-done", i < quiz.qi || (i === quiz.qi && quiz.answered));
    });
  }

  function optionButton(text, index) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "care-option";
    btn.setAttribute("data-index", String(index));

    var key = document.createElement("span");
    key.className = "care-option__key mono";
    key.setAttribute("aria-hidden", "true");
    key.textContent = String.fromCharCode(65 + index);

    var label = document.createElement("span");
    label.className = "care-option__text";
    label.textContent = text;

    var mark = document.createElement("span");
    mark.className = "care-option__mark";
    mark.setAttribute("aria-hidden", "true");

    btn.appendChild(key);
    btn.appendChild(label);
    btn.appendChild(mark);
    btn.addEventListener("click", function () { answer(index); });
    return btn;
  }

  function renderQuestion(moveFocus) {
    if (!quizEl || !questionEl || !optionsEl) return;
    var q = QUIZ[quiz.qi];
    questionEl.textContent = q.q;
    optionsEl.innerHTML = "";
    q.options.forEach(function (text, i) {
      optionsEl.appendChild(optionButton(text, i));
    });

    if (feedbackEl) {
      feedbackEl.textContent = "";
      feedbackEl.className = "care__feedback";
    }
    if (nextBtn) {
      nextBtn.hidden = true;
      nextBtn.textContent = quiz.qi === QUIZ.length - 1 ? "See result" : "Next question";
    }
    if (panelQuizEl) panelQuizEl.hidden = false;
    if (resultEl) resultEl.hidden = true;
    if (progressEl) progressEl.textContent = "Question " + (quiz.qi + 1) + " of " + QUIZ.length;
    renderDots();

    if (moveFocus) {
      questionEl.focus({ preventScroll: true });
    }
  }

  function answer(index) {
    if (!quizEl || quiz.answered || resultEl.hidden === false) return;
    quiz.answered = true;
    var q = QUIZ[quiz.qi];
    var buttons = $$(".care-option", optionsEl);
    var correct = index === q.answer;

    if (correct) quiz.correct += 1;

    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      var mark = $(".care-option__mark", btn);
      if (i === q.answer) {
        btn.classList.add("is-correct");
        if (mark) mark.textContent = "\u2713";
      } else if (i === index) {
        btn.classList.add("is-wrong");
        if (mark) mark.textContent = "\u00d7";
      }
    });

    if (feedbackEl) {
      feedbackEl.className = "care__feedback " + (correct ? "is-good" : "is-bad");
      feedbackEl.textContent = (correct ? "Correct. " : "Not quite. ") + q.why;
    }

    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.textContent = quiz.qi === QUIZ.length - 1 ? "See result" : "Next question";
      nextBtn.focus({ preventScroll: true });
    }
    renderDots();
  }

  function showResult() {
    if (!resultEl) return;
    if (panelQuizEl) panelQuizEl.hidden = true;
    resultEl.hidden = false;

    var perfect = quiz.correct === QUIZ.length;
    if (perfect) quiz.correct = QUIZ.length;

    if (resultScoreEl) resultScoreEl.textContent = String(quiz.correct);
    if (resultNoteEl) {
      resultNoteEl.textContent = perfect
        ? "Perfect score. You know the pre-visit drill — the checklist above puts it into practice."
        : quiz.correct === 2
          ? "Nearly there. Review the checklist above, then try again."
          : "Worth another look at the checklist above, then try again.";
      resultNoteEl.tabIndex = -1;
      resultNoteEl.focus({ preventScroll: true });
    }

    if (quiz.correct > state.quizBest) {
      state.quizBest = quiz.correct;
      saveState();
    }
    if (bestEl) bestEl.textContent = "Best " + state.quizBest + " / " + QUIZ.length;
    if (progressEl) progressEl.textContent = "Complete";
    renderDots();
  }

  function nextQuestion() {
    if (quiz.qi < QUIZ.length - 1) {
      quiz.qi += 1;
      quiz.answered = false;
      renderQuestion(true);
    } else {
      showResult();
    }
  }

  function retryQuiz(moveFocus) {
    quiz.qi = 0;
    quiz.correct = 0;
    quiz.answered = false;
    if (panelQuizEl) panelQuizEl.hidden = false;
    if (resultEl) resultEl.hidden = true;
    renderQuestion(moveFocus !== false);
  }

  if (nextBtn) nextBtn.addEventListener("click", nextQuestion);
  if (retryBtn) retryBtn.addEventListener("click", retryQuiz);

  /* ---------------------------------------------------------
     Reset + init
     --------------------------------------------------------- */

  function resetAll() {
    steps.forEach(function (input) { input.checked = false; });
    state.done = [];
    state.quizBest = 0;
    saveState();
    syncChecklist(true);
    if (bestEl) bestEl.textContent = "Best 0 / " + QUIZ.length;
    if (quizEl) retryQuiz(false);
    announce("All progress reset. Checklist and quiz score cleared.");
  }

  if (resetBtn) resetBtn.addEventListener("click", resetAll);

  loadState();
  restoreChecklist();
  syncChecklist(false);
  if (bestEl) bestEl.textContent = "Best " + state.quizBest + " / " + QUIZ.length;
  if (quizEl) renderQuestion(false);
})();
