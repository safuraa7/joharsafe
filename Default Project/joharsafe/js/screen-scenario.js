/* JoharSafe — scenario practice, results and demo certificate. */
(function () {
  "use strict";

  var U = Johar.ui;
  var t = function (k, v) { return Johar.t(k, v); };
  var esc = U.esc;
  var icon = U.icon;

  function RT() { return Johar.runtime || {}; }

  function moduleById(id) {
    return Johar.MODULES.filter(function (m) { return m.id === id; })[0] || null;
  }

  function verdictMeta(verdict) {
    if (verdict === "correct") return { cls: "correct", icon: "checkCircle", title: t("verdictCorrect") };
    if (verdict === "unsafe") return { cls: "unsafe", icon: "warning", title: t("verdictUnsafe") };
    return { cls: "missing", icon: "info", title: t("verdictMissing") };
  }

  function sourceLabel(source) {
    if (source === "voice") return t("answeredViaVoice");
    if (source === "demo") return t("demoModeChip");
    if (source === "tap" || source === "option") return t("answeredViaTap");
    return t("answeredViaText");
  }

  function scoreSoFar(attempt) {
    if (!attempt || !attempt.results.length) return null;
    var sum = 0;
    attempt.results.forEach(function (r) { sum += r.earned; });
    return Math.round((sum / attempt.results.length) * 100);
  }

  function scenario() {
    var rt = RT();
    var attempt = rt.attempt;
    if (!attempt) {
      return '<div class="screen">' + U.appbar({ back: "home" }) + U.ribbon(t("heroDemo")) +
        '<main class="main main--pad"><div class="wrap stack">' +
        U.empty(t("moduleUnavailable"), "warning") +
        '<button class="btn btn--primary btn--block" data-action="nav-home">' + esc(t("backHome")) + "</button></div></main></div>";
    }
    var m = moduleById(attempt.moduleId);
    if (!m || !m.questions.length) {
      return '<div class="screen">' + U.appbar({ back: "home" }) + U.ribbon(t("heroDemo")) +
        '<main class="main main--pad"><div class="wrap stack">' + U.empty(t("moduleUnavailable"), "warning") + "</div></main></div>";
    }
    var idx = Math.min(attempt.idx, m.questions.length - 1);
    var q = m.questions[idx];
    var A = rt.answer || {};
    var total = m.questions.length;
    var pct = Math.round(((idx) / total) * 100);
    var soFar = scoreSoFar(attempt);
    var segs = U.loc(q.segments) || [];
    if (!Array.isArray(segs)) segs = [String(segs)];
    var hintOpen = !!A.showHint;
    var simplerOpen = !!A.showSimpler;
    var submitted = !!A.submitted;
    var recording = rt.recording === true;
    var interim = rt.interim || "";
    var demoMode = !Johar.speech.recognitionAvailable();

    var answerBlock;
    if (submitted) {
      answerBlock = "";
    } else if (A.mode === "text") {
      answerBlock = '<div class="card"><div class="row row--between mb-2"><span class="h3">' + esc(t("yourTurn")) + "</span>" +
        '<button class="link-btn" data-action="answer-mode" data-mode="voice">' + icon("mic") + " " + esc(t("answerSpeak")) + "</button></div>" +
        '<div class="field"><label for="answer-text">' + esc(t("answerType")) + "</label>" +
        '<textarea id="answer-text" data-answer-text name="answer" autocomplete="off" placeholder="' + esc(t("typeAnswerFirst")) + '">' + esc(A.text || "") + "</textarea>" +
        '<div class="field__hint">' + esc(t("transcriptEditable")) + "</div></div>" +
        '<button class="btn btn--primary btn--block" data-action="submit-answer">' + icon("check") + esc(t("confirm")) + "</button></div>";
    } else {
      answerBlock = '<div class="card"><div class="row row--between mb-2"><span class="h3">' + esc(t("yourTurn")) + "</span>" +
        '<button class="link-btn" data-action="answer-mode" data-mode="text">' + icon("edit") + " " + esc(t("answerType")) + "</button></div>" +
        (recording ?
          '<div class="stack-sm"><div class="rec-bar"><span class="rec-dot"></span>' + esc(t("recording")) + "</div>" +
          '<p class="small muted center">' + esc(t("recordingHint")) + "</p>" +
          '<div class="transcript" id="interim-text">' + esc(interim || t("hearing")) + "</div>" +
          '<div class="btn-row"><button class="btn btn--danger" data-action="stop-voice">' + icon("stop") + esc(t("stop")) + "</button>" +
          '<button class="btn btn--ghost" data-action="cancel-voice">' + esc(t("cancel")) + "</button></div></div>" :
          '<div class="stack-sm">' +
          U.micButton("answer-voice", false, t("answerSpeak")) +
          '<p class="small muted center">' + esc(t("tapToSpeak")) + " · " + esc(t("audioNotStored")) + "</p>" +
          (A.text ? '<div class="transcript">' + esc(A.text) + "</div>" : '<div class="transcript transcript--empty">' + esc(t("answerHere")) + "</div>") +
          (A.text ? '<button class="btn btn--primary btn--block" data-action="submit-answer">' + icon("check") + esc(t("confirm")) + "</button>" : "") +
          "</div>") +
        '<div class="row row--between mt-3"><span class="chip ' + (demoMode ? "chip--amber" : "chip--brand") + '">' +
        icon(demoMode ? "info" : "mic") + (demoMode ? t("demoModeChip") : t("liveModeChip")) + "</span>" +
        '<span class="tiny muted">' + esc(t("audioNotStored")) + "</span></div></div>";
    }

    var optionsHtml = '<div class="options mt-3">' + q.options.map(function (o, i) {
      var cls = "option";
      var pressed = A.optionIndex === i;
      if (submitted) {
        if (o.correct) cls += " option--correct";
        else if (pressed) cls += " option--wrong";
      } else if (pressed) {
        cls += " option--correct";
      }
      return '<button class="' + cls + '" data-action="option-pick" data-i="' + i + '" aria-pressed="' + (pressed ? "true" : "false") + '"' + (submitted ? " disabled" : "") + ">" +
        '<span class="option__mark">' + String.fromCharCode(65 + i) + "</span>" +
        '<span class="option__text">' + esc(U.loc(o.label)) + "</span></button>";
    }).join("") + "</div>";

    var feedback = "";
    if (submitted && A.result) {
      var vm = verdictMeta(A.result.verdict);
      var chosen = A.optionIndex != null ? q.options[A.optionIndex] : null;
      var best = chosen || q.options.filter(function (o) { return o.correct; })[0] || null;
      var explain = best ? U.loc(best.why) : U.loc(q.safeAction);
      var kp = U.loc(q.keyPoints);
      if (!Array.isArray(kp)) kp = [String(kp)];
      feedback = '<div class="stack">' +
        '<div class="verdict verdict--' + vm.cls + '">' +
        '<span class="verdict__icon">' + icon(vm.icon) + "</span>" +
        "<div><h3>" + esc(vm.title) + "</h3>" +
        "<p>" + esc(explain) + "</p>" +
        '<div class="chip-list mt-2">' + U.chip(sourceLabel(A.result.source), "brand") +
        (A.hintUsed ? U.chip(t("hintUsedNote"), "amber", "info") : "") + "</div></div></div>" +
        (A.text ? '<div class="answer-quote">' + esc(t("yourAnswer")) + ": " + esc(A.text) + "</div>" : "") +
        '<div class="safe-box"><div class="safe-box__label">' + esc(t("safeAction")) + "</div><p>" + esc(U.loc(q.safeAction)) + "</p></div>" +
        '<div class="card card--flat"><div class="card__head"><span class="card__icon">' + icon("check") + "</span><h3>" + esc(t("keyPoints")) + "</h3></div>" +
        '<div class="points">' + kp.map(function (p) { return '<div class="point">' + icon("check") + "<span>" + esc(p) + "</span></div>"; }).join("") + "</div></div>" +
        '<div class="point point--warn">' + icon("warning") + "<span><strong>" + esc(t("consequence")) + ":</strong> " + esc(U.loc(q.consequence)) + "</span></div>" +
        (soFar != null ? '<div class="row row--between"><span class="small muted">' + esc(t("scoreSoFar")) + "</span>" + U.chip(soFar + "%", "brand") + "</div>" : "") +
        '<button class="btn btn--primary btn--lg btn--block" data-action="next-scenario">' +
        (idx + 1 >= total ? icon("chart") + esc(t("seeResults")) : icon("arrowRight") + esc(t("nextScenario"))) + "</button>" +
        '<p class="tiny muted center">' + esc(t("attemptNote")) + "</p></div>";
    }

    return '<div class="screen">' +
      U.appbar({ back: "home" }) +
      U.ribbon(t("simDisclaimer")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div class="row row--between">' +
      '<span class="small strong">' + esc(U.loc(m.title)) + "</span>" +
      '<span class="small muted">' + esc(t("scenarioOf", { n: idx + 1, total: total })) + "</span></div>" +
      '<div class="progress-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="scenario">' +
      '<div class="scenario__top"><span class="dot"></span>' + esc(t("situation")) + " · " + esc(t("step")) + " " + (idx + 1) + "</div>" +
      '<div class="scenario__scene">' + segs.map(function (s, i) {
        return '<div class="seg"><p>' + esc(s) + '</p><button class="seg__play" data-action="speak-seg" data-i="' + i + '" aria-label="' + esc(t("listen")) + '">' + icon("play") + "</button></div>";
      }).join("") + "</div>" +
      '<div class="scenario__q"><p>' + esc(U.loc(q.question)) + "</p>" +
      '<div class="scenario__tools">' +
      '<button class="tool-btn" data-action="speak-scenario">' + icon("speaker") + esc(t("speakScenario")) + "</button>" +
      '<button class="tool-btn" data-action="toggle-hint">' + icon("help") + esc(t("hintBtn")) + "</button>" +
      '<button class="tool-btn" data-action="toggle-simpler">' + icon("eye") + esc(t("simplerBtn")) + "</button>" +
      "</div></div></div>" +
      (simplerOpen ? '<div class="card card--amber"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("eye") + "</span><h3>" + esc(t("simplerTitle")) + '</h3></div><p class="small">' + esc(U.loc(q.simpler)) + "</p></div>" : "") +
      (hintOpen ? U.notice("amber", "<strong>" + esc(t("hintTitle")) + ":</strong> " + esc(U.loc(q.hint)) + "<br><span class=\"tiny\">" + esc(t("hintUsedNote")) + "</span>", "help") : "") +
      '<div class="row row--between">' +
      '<button class="btn btn--sm btn--ghost" data-action="exit-training">' + icon("logout") + esc(t("exitTraining")) + "</button>" +
      '<button class="btn btn--sm btn--danger-soft" data-action="emergency">' + icon("warning") + esc(t("needHelp")) + "</button></div>" +
      answerBlock +
      (submitted ? "" : '<div class="card"><div class="card__head"><span class="card__icon">' + icon("message") + "</span><h3>" + esc(t("tapOption")) + "</h3></div>" +
        optionsHtml +
        (A.optionIndex != null ? '<button class="btn btn--primary btn--block mt-3" data-action="submit-answer">' + icon("check") + esc(t("confirm")) + "</button>" : "") +
        "</div>") +
      feedback +
      "</div></main></div>";
  }

  function compSummary(results) {
    var map = {};
    results.forEach(function (r) {
      if (!map[r.competency]) map[r.competency] = { earned: 0, total: 0 };
      map[r.competency].earned += r.earned;
      map[r.competency].total += 1;
    });
    return Object.keys(map).map(function (k) {
      return {
        key: k,
        label: U.loc(Johar.COMPETENCIES[k] || k),
        pct: Math.round((map[k].earned / map[k].total) * 100)
      };
    });
  }

  function results() {
    var rt = RT();
    var R = rt.lastResult;
    if (!R) {
      return '<div class="screen">' + U.appbar({ back: "home" }) + U.ribbon(t("heroDemo")) +
        '<main class="main main--pad"><div class="wrap stack">' + U.empty(t("noActivity"), "chart") +
        '<button class="btn btn--primary btn--block" data-action="nav-home">' + esc(t("backHome")) + "</button></div></main></div>";
    }
    var m = moduleById(R.moduleId);
    var title = m ? U.loc(m.title) : R.moduleTitle || R.moduleId;
    var pass = R.passed;
    var comps = compSummary(R.results);
    var strengths = comps.filter(function (c) { return c.pct >= 80; });
    var gaps = comps.filter(function (c) { return c.pct < 70; });
    var correct = R.results.filter(function (r) { return r.verdict === "correct" && r.earned >= 1; }).length;
    var partial = R.results.filter(function (r) { return r.verdict === "correct" && r.earned < 1; }).length;
    var wrong = R.results.filter(function (r) { return r.verdict !== "correct"; }).length;
    var qs = m ? m.questions : [];
    var review = R.results.filter(function (r) { return r.verdict !== "correct"; }).map(function (r) {
      var q = qs.filter(function (x) { return x.id === r.qid; })[0];
      if (!q) return "";
      return '<div style="padding:9px 0;border-bottom:1px solid var(--line)">' +
        '<div class="row row--between"><span class="small strong">' + esc(U.loc(q.question)) + "</span>" +
        U.chip(r.verdict === "unsafe" ? t("verdictUnsafe") : t("verdictMissing"), r.verdict === "unsafe" ? "danger" : "amber") + "</div>" +
        '<p class="tiny muted mt-2">' + esc(U.loc(q.safeAction)) + "</p></div>";
    }).join("");

    var cert = null;
    if (R.saved && R.attemptId) cert = Johar.store.latestCertFor(R.moduleId);
    var certBlock = "";
    if (pass && R.saved) {
      certBlock = cert
        ? '<button class="btn btn--amber btn--lg btn--block" data-action="cert-open" data-id="' + esc(cert.id) + '">' + icon("badge") + esc(t("getCertificate")) + "</button>"
        : '<button class="btn btn--amber btn--lg btn--block" data-action="issue-cert" data-id="' + esc(R.moduleId) + '">' + icon("badge") + esc(t("getCertificate")) + "</button>";
    } else if (pass && !R.saved) {
      certBlock = U.notice("amber", esc(t("readOnlyCertNote")), "info");
    }

    return '<div class="screen">' +
      U.appbar({ back: "home" }) + U.ribbon(t("demoRecordNote")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div class="center"><div class="eyebrow">' + esc(t("resultsTitle")) + "</div>" +
      '<h1 class="h1 mt-2">' + esc(pass ? t("passedTitle") : t("failedTitle")) + "</h1>" +
      '<p class="small muted mt-2">' + esc(title) + "</p></div>" +
      '<div class="card"><div class="score-hero">' +
      U.ring(R.score, { pass: pass, label: t("scoreLabel") }) +
      '<div style="flex:1;min-width:0"><div class="h2">' + esc(pass ? t("passed") : t("notPassed")) + "</div>" +
      '<p class="small muted mt-2">' + esc(t("passMark", { n: R.threshold })) + " · " + esc(t("thresholdNote", { n: R.threshold })) + "</p>" +
      '<div class="chip-list mt-2">' + U.chip(R.viaVoice ? t("answeredViaVoice") : t("answeredViaTap"), "brand", R.viaVoice ? "mic" : "target") +
      U.chip(t("demoRecordNote"), "amber", "info") + "</div></div></div></div>" +
      '<div class="stat-grid">' +
      U.stat(t("correctCount"), String(correct), "") +
      U.stat(t("partialCount"), String(partial), "") +
      U.stat(t("wrongCount"), String(wrong), "") +
      U.stat(t("competency"), String(comps.length), t("assessmentSummary")) +
      "</div>" +
      certBlock +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("chart") + "</span><h3>" + esc(t("assessmentSummary")) + "</h3></div>" +
      comps.map(function (c) {
        return '<div style="padding:7px 0"><div class="row row--between"><span class="small strong">' + esc(c.label) + "</span><span class=\"small muted\">" + c.pct + "%</span></div>" +
          '<div class="progress-bar mt-2' + (c.pct < 70 ? " progress-bar--amber" : "") + '"><i style="width:' + c.pct + '%"></i></div></div>';
      }).join("") +
      '<div class="chip-list mt-3">' +
      strengths.map(function (c) { return U.chip(t("strengths") + ": " + c.label, "ok", "check"); }).join("") +
      gaps.map(function (c) { return U.chip(t("gaps") + ": " + c.label, "amber", "target"); }).join("") +
      "</div>" +
      (gaps.length || wrong ? "" : '<p class="small muted mt-2">' + esc(t("noGaps")) + "</p>") +
      "</div>" +
      (review ? '<div class="card"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("target") + "</span><h3>" + esc(t("gaps")) + "</h3></div>" + review + "</div>" : "") +
      '<div class="card card--brand"><div class="card__head"><span class="card__icon" style="background:rgba(255,255,255,.15);color:#fff">' + icon("spark") + '</span><h3 style="color:#fff">' + esc(t("recommended")) + "</h3></div>" +
      '<p class="small" style="color:rgba(255,255,255,.85)">' + esc(pass ? t("keepPractising") : t("attemptNote")) + "</p>" +
      '<div class="btn-row mt-3"><button class="btn btn--white" data-action="module-start" data-id="' + esc(R.moduleId) + '">' + icon("refresh") + esc(t("reviewWeak")) + "</button>" +
      '<button class="btn btn--ghost" style="color:#fff;border-color:rgba(255,255,255,.35)" data-action="nav-home">' + icon("home") + esc(t("backHome")) + "</button></div></div>" +
      '<p class="tiny muted center">' + esc(t("demoRecordNote")) + "</p>" +
      "</div></main></div>";
  }

  function qrSvg(text) {
    try {
      if (typeof window.qrcode !== "function") return "";
      var qr = window.qrcode(0, "M");
      qr.addData(text);
      qr.make();
      return qr.createSvgTag(3, 0, t("qrAlt"), "");
    } catch (e) {
      return '<div class="tiny muted">QR unavailable</div>';
    }
  }

  function certificate(params) {
    var cert = Johar.store.findCert(params.id) || null;
    if (!cert) {
      return '<div class="screen">' + U.appbar({ back: "progress" }) + U.ribbon(t("heroDemo")) +
        '<main class="main main--pad"><div class="wrap stack">' + U.empty(t("certNotFound"), "badge") +
        '<button class="btn btn--primary btn--block" data-action="nav-progress">' + esc(t("backToResults")) + "</button></div></main></div>";
    }
    var m = moduleById(cert.moduleId);
    var threshold = Johar.store.S.threshold;

    var certHtml = '<div class="cert" id="cert-print">' +
      '<div class="cert__watermark">DEMO</div>' +
      '<div class="cert__head">' +
      '<span class="brand__mark">' + icon("logo") + "</span>" +
      '<span class="cert__brand" translate="no">' + esc(t("appName")) + "</span>" +
      '<span class="cert__kind">' + esc(t("demo")) + "</span></div>" +
      '<div class="cert__title">' + esc(t("certTitle")) + "</div>" +
      '<div class="cert__sub">' + esc(t("certifies")) + "</div>" +
      '<div class="cert__name">' + esc(cert.name) + "</div>" +
      '<div class="cert__line"></div>' +
      '<div class="cert__meta">' +
      "<dl>" +
      "<div><dt>" + esc(t("certModule")) + "</dt><dd>" + esc(cert.moduleTitle || (m ? U.loc(m.title) : cert.moduleId)) + "</dd></div>" +
      "<div><dt>" + esc(t("certScore")) + "</dt><dd>" + cert.score + "% <span class=\"tiny muted\">(demo " + threshold + "%)</span></dd></div>" +
      "<div><dt>" + esc(t("certDate")) + "</dt><dd>" + esc(U.fmtDate(cert.date)) + "</dd></div>" +
      "<div><dt>" + esc(t("certId")) + "</dt><dd style=\"font-family:var(--mono);font-size:.68rem\">" + esc(cert.id) + "</dd></div>" +
      "</dl>" +
      '<div class="cert__qr" role="img" aria-label="' + esc(t("qrAlt")) + '">' + qrSvg(cert.verify) + "</div>" +
      "</div>" +
      '<div class="cert__warn">' + esc(t("notValid")) + "<br>" + esc(t("certNote")) + "</div>" +
      "</div>";

    return '<div class="screen">' +
      U.appbar({ back: "progress", actions: '<span class="badge-demo">' + esc(t("demo")) + "</span>" }) +
      U.ribbon(t("notValid"), true) +
      '<main class="main main--pad"><div class="wrap stack">' +
      certHtml +
      '<p class="tiny muted center">' + esc(t("qrHelp")) + "</p>" +
      '<div class="btn-row no-print"><button class="btn btn--primary" data-action="cert-print">' + icon("print") + esc(t("printCert")) + "</button>" +
      '<button class="btn btn--ghost" data-action="cert-download">' + icon("image") + esc(t("downloadPng")) + "</button></div>" +
      '<button class="btn btn--ghost btn--block no-print" data-action="cert-copy">' + icon("copy") + esc(t("copyVerify")) + "</button>" +
      '<button class="btn btn--ghost btn--block no-print" data-action="nav-progress">' + icon("arrowLeft") + esc(t("backToResults")) + "</button>" +
      '<p class="tiny muted center no-print">' + esc(t("certNote")) + "</p>" +
      "</div></main></div>";
  }

  window.Johar = window.Johar || {};
  Johar.screens = Johar.screens || {};
  Johar.screens.scenario = scenario;
  Johar.screens.results = results;
  Johar.screens.certificate = certificate;
})();
