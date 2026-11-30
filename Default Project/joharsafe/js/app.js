/* JoharSafe — application runtime: routing, assessment rubric, actions.
   Zero dependencies, classic script, works from file://. */
(function () {
  "use strict";

  var U = Johar.ui;
  var t = function (k, v) { return Johar.t(k, v); };
  var esc = U.esc;
  var icon = U.icon;

  function ST() { return Johar.store.S; }
  function save() { Johar.store.save(); }
  function log(action, detail) { Johar.store.log(action, detail); }

  var rt = Johar.runtime = Johar.runtime || {};
  var defaults = {
    attempt: null,
    answer: null,
    lastResult: null,
    recording: false,
    interim: "",
    voiceTarget: null,
    recognition: null,
    supUnlocked: false,
    pinAttempts: 0,
    pinLockUntil: 0,
    pinError: "",
    workerQuery: "",
    workerSite: "",
    markedRefreshers: {},
    lastActivity: Date.now(),
    spokenKey: null,
    langReturn: null,
    userInteracted: false,
    demoSample: "",
    route: null
  };
  Object.keys(defaults).forEach(function (k) {
    if (rt[k] === undefined) rt[k] = defaults[k];
  });
  if (!rt.markedRefreshers) rt.markedRefreshers = {};

  /* --- helpers ---------------------------------------------------------- */

  function moduleById(id) {
    return Johar.MODULES.filter(function (m) { return m.id === id; })[0] || null;
  }

  function currentQ() {
    if (!rt.attempt) return null;
    var m = moduleById(rt.attempt.moduleId);
    return m ? m.questions[rt.attempt.idx] || null : null;
  }

  function freshAnswer() {
    return {
      mode: "voice",
      text: "",
      optionIndex: null,
      showHint: false,
      showSimpler: false,
      submitted: false,
      result: null,
      hintUsed: false,
      source: null
    };
  }

  function currentPath() {
    var raw = String(location.hash || "").replace(/^#\/?/, "");
    return raw || defaultRoute();
  }

  function defaultRoute() {
    var s = ST();
    if (s.consent && s.consent.accepted) return s.onboarded ? "home" : "profile";
    return "welcome";
  }

  function say(text, rate) {
    if (!text) return;
    if (!Johar.speech.canSpeak()) {
      U.toast(t("voiceUnavailable"));
      return;
    }
    Johar.speech.speak(text, { rate: rate });
  }

  /* --- render ----------------------------------------------------------- */

  function parse() {
    var segs = String(location.hash || "").replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!segs.length) segs = [defaultRoute()];
    try { segs = segs.map(decodeURIComponent); } catch (e) { /* ignore */ }
    var name = segs[0];
    var params = {};
    if (name === "briefing" || name === "cert") params.id = segs[1] || "";
    if (name === "sup") params.tab = segs[1] || "overview";
    return { name: name, params: params, segs: segs };
  }

  function notfound() {
    return '<div class="screen">' + U.appbar({}) + U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      U.empty(t("notFound"), "warning") +
      '<button class="btn btn--primary btn--block" data-action="nav-home">' + esc(t("backHome")) + "</button>" +
      "</div></main></div>";
  }

  function errorScreen(err) {
    if (window.console) console.error(err);
    return '<div class="screen">' + U.appbar({}) + U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      U.notice("danger", "<strong>" + esc(t("notFound")) + "</strong><br><span class=\"small\">" +
        esc(String(err && err.message ? err.message : err)) + "</span>", "warning") +
      '<button class="btn btn--primary btn--block" data-action="nav-home">' + esc(t("backHome")) + "</button>" +
      "</div></main></div>";
  }

  function captureFocus() {
    var a = document.activeElement;
    if (!a || !a.id) return null;
    return { id: a.id, start: a.selectionStart, end: a.selectionEnd };
  }

  function restoreFocus(f) {
    if (!f) return;
    window.setTimeout(function () {
      var el = document.getElementById(f.id);
      if (!el) return;
      try {
        el.focus();
        if (f.start != null && el.setSelectionRange) el.setSelectionRange(f.start, f.end);
      } catch (e) { /* ignore */ }
    }, 10);
  }

  function autoSpeak(r) {
    var s = ST();
    if (!s.settings.autoSpeak || !rt.userInteracted) return;
    if (r.name === "scenario" && rt.attempt) {
      var key = "scenario:" + rt.attempt.moduleId + ":" + rt.attempt.idx;
      if (rt.spokenKey === key) return;
      var q = currentQ();
      if (!q) return;
      rt.spokenKey = key;
      var segs = U.loc(q.segments);
      if (!Array.isArray(segs)) segs = [String(segs)];
      Johar.speech.speak(segs.join(" ") + " " + U.loc(q.question), { rate: 0.92 });
    } else if (r.name === "home") {
      if (rt.spokenKey === "home") return;
      rt.spokenKey = "home";
      Johar.speech.speak(t("homePrompt"), { rate: 0.95 });
    } else {
      rt.spokenKey = null;
    }
  }

  function render(opts) {
    opts = opts || {};
    var app = document.getElementById("app");
    if (!app) return;
    var r = parse();
    rt.route = r;
    if (rt.userInteracted !== true) rt.userInteracted = false;
    var screenName = r.name === "cert" ? "certificate" : r.name;
    var fn = Johar.screens[screenName];
    var html;
    try {
      html = fn ? fn(r.params) : notfound();
    } catch (err) {
      html = errorScreen(err);
    }
    var focus = captureFocus();
    app.innerHTML = html;
    U.applyTheme();
    try { document.documentElement.lang = ST().settings.lang || "hi"; } catch (e) { /* ignore */ }
    document.title = t("appName") + " — " + t("tagline");
    restoreFocus(focus);
    if (!opts.keepScroll) {
      try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
    }
    if (!opts.silent) autoSpeak(r);
    else if (r.name !== "scenario" && r.name !== "home") rt.spokenKey = null;
  }

  function go(path) {
    var clean = String(path || defaultRoute()).replace(/^#\/?/, "");
    U.closeSheet();
    Johar.voice.closeActive();
    var hash = "#/" + clean;
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  /* --- rubric ----------------------------------------------------------- */

  function normKey(k) {
    return Johar.voice.norm(k).trim();
  }

  function keywordHit(textNorm, key) {
    var k = normKey(key);
    if (!k) return false;
    if (k.indexOf(" ") >= 0 || k.length >= 4) return textNorm.indexOf(k) >= 0;
    return textNorm.indexOf(" " + k + " ") >= 0;
  }

  function negated(textNorm, key) {
    var k = normKey(key);
    if (!k) return false;
    var idx = textNorm.indexOf(k);
    while (idx >= 0) {
      var before = textNorm.slice(Math.max(0, idx - 42), idx);
      var after = textNorm.slice(idx + k.length, idx + k.length + 30);
      var win = before + " " + after;
      var neg = /(^|\s)(not|never|dont|do not|avoid|without|no)\s/.test(win) ||
        /(मत|नहीं|बाङ्|मना)/.test(win);
      if (!neg) return false;
      idx = textNorm.indexOf(k, idx + k.length);
    }
    return true;
  }

  function unsafeHit(textNorm, keys) {
    for (var i = 0; i < keys.length; i++) {
      if (keywordHit(textNorm, keys[i]) && !negated(textNorm, keys[i])) return keys[i];
    }
    return null;
  }

  function matchedGroups(textNorm, groups) {
    var n = 0;
    groups.forEach(function (group) {
      var hit = false;
      (group || []).forEach(function (k) {
        if (!hit && keywordHit(textNorm, k)) hit = true;
      });
      if (hit) n++;
    });
    return n;
  }

  function evaluate(q, a, text, source, hintUsed) {
    var base = {
      qid: q.id,
      competency: q.competency,
      source: source,
      hintUsed: !!hintUsed,
      answerText: text || ""
    };
    var unsafeKeys = (q.keywords && q.keywords.unsafe) || [];

    if (text) {
      var tn = Johar.voice.norm(text);
      var uh = unsafeHit(tn, unsafeKeys);
      if (uh) {
        return Object.assign(base, { verdict: "unsafe", earned: 0, matched: uh });
      }
      var groups = (q.keywords && q.keywords.correct) || [];
      var matched = matchedGroups(tn, groups);
      if (groups.length && matched === groups.length) {
        return Object.assign(base, { verdict: "correct", earned: hintUsed ? 0.6 : 1, matched: matched + "/" + groups.length });
      }
      return Object.assign(base, {
        verdict: "missing",
        earned: matched > 0 ? 0.4 : 0,
        matched: matched + "/" + groups.length
      });
    }

    var o = q.options[a.optionIndex];
    if (!o) {
      return Object.assign(base, { verdict: "missing", earned: 0, matched: "0/1" });
    }
    if (o.correct) {
      return Object.assign(base, { verdict: "correct", earned: hintUsed ? 0.6 : 1, matched: "1/1" });
    }
    var on = Johar.voice.norm(U.loc(o.label));
    var bad = unsafeHit(on, unsafeKeys);
    return Object.assign(base, { verdict: bad ? "unsafe" : "missing", earned: 0, matched: bad ? "unsafe" : "0/1" });
  }

  function submitAnswer() {
    var a = rt.answer;
    var q = currentQ();
    if (!a || !q || a.submitted) return;
    var text = String(a.text || "").trim();
    if (!text && a.optionIndex == null) {
      U.toast(t("chooseAnswerFirst"));
      return;
    }
    var source = text
      ? ((a.source === "voice" || a.source === "demo" || a.source === "text") ? a.source : (a.mode === "text" ? "text" : "voice"))
      : "tap";
    var hintUsed = !!a.hintUsed || !!a.showHint;
    var result = evaluate(q, a, text, source, hintUsed);
    a.submitted = true;
    a.result = result;
    a.source = source;
    rt.attempt.results[rt.attempt.idx] = result;
    if (source === "voice") rt.attempt.viaVoice = true;
    Johar.speech.stopSpeaking();
    U.announce(result.verdict === "correct" ? t("verdictCorrect") : result.verdict === "unsafe" ? t("verdictUnsafe") : t("verdictMissing"));
    if (ST().settings.autoSpeak) {
      var spoken = (result.verdict === "correct" ? t("verdictCorrect") : result.verdict === "unsafe" ? t("verdictUnsafe") : t("verdictMissing")) +
        ". " + U.loc(q.safeAction);
      Johar.speech.speak(spoken, { rate: 0.9 });
    }
    render({ silent: true, keepScroll: true });
  }

  function startAttempt(moduleId) {
    var m = moduleById(moduleId);
    if (!m || m.comingSoon) {
      U.toast(t("moduleUnavailable"));
      return;
    }
    rt.attempt = { moduleId: moduleId, idx: 0, results: [], startedAt: Date.now(), viaVoice: false };
    rt.answer = freshAnswer();
    rt.lastResult = null;
    rt.spokenKey = null;
    go("scenario");
  }

  function nextScenario() {
    if (!rt.attempt || !rt.answer || !rt.answer.submitted) return;
    var m = moduleById(rt.attempt.moduleId);
    if (!m) return;
    if (rt.attempt.idx + 1 < m.questions.length) {
      rt.attempt.idx += 1;
      rt.answer = freshAnswer();
      render({ keepScroll: false });
      return;
    }
    finishAttempt(m);
  }

  function finishAttempt(m) {
    var results = rt.attempt.results.filter(function (r) { return !!r; });
    var total = m.questions.length;
    var sum = 0;
    results.forEach(function (r) { sum += r.earned; });
    var score = Math.round((sum / total) * 100);
    var rec = Johar.store.recordAttempt(m, score, results, { viaVoice: rt.attempt.viaVoice });
    var saved = rec.saved !== false;
    rt.lastResult = {
      moduleId: m.id,
      moduleTitle: U.loc(m.title),
      score: score,
      passed: score >= ST().threshold,
      threshold: ST().threshold,
      results: results,
      viaVoice: !!rt.attempt.viaVoice,
      saved: saved,
      attemptId: rec.id
    };
    rt.attempt = null;
    rt.answer = null;
    U.closeSheet();
    go("results");
    U.toast(t(saved ? "assessmentSaved" : "readOnly"));
  }

  function issueCert() {
    var R = rt.lastResult;
    var m = R ? moduleById(R.moduleId) : null;
    if (!R || !m || !R.passed) {
      U.toast(t("certificateLocked"));
      return;
    }
    var cert = Johar.store.issueCertificate(m, R.score, ST().profile.name || t("guest"));
    if (!cert) {
      U.toast(t("readOnlyCertNote"));
      return;
    }
    U.toast(t("certIssuedToast"));
    go("cert/" + cert.id);
  }

  /* --- exports ---------------------------------------------------------- */

  function exportData() {
    U.download("joharsafe-data.json", Johar.store.exportJSON(), "application/json;charset=utf-8");
    U.toast(t("exported"));
  }

  function exportWorkers() {
    var rows = [["ID", "Name", "Site", "Role", "Language", "Modules", "Average", "Certificate", "Sync", "Last active"]];
    Johar.DEMO_WORKERS.forEach(function (w) {
      rows.push([w.id, w.name, w.site, w.role, Johar.i18n.langName(w.lang), w.modules + "/4", w.avg, w.cert ? w.cert : "none", w.sync, w.last]);
    });
    U.download("joharsafe-workers-demo.csv", U.csv(rows), "text/csv;charset=utf-8");
    U.toast(t("exported"));
  }

  function exportAudit() {
    var rows = [["Time", "Action", "Detail", "Illustrative"]];
    ST().audit.forEach(function (a) {
      rows.push([a.at, a.action, a.detail || "", a.illustrative === false ? "no" : "yes"]);
    });
    U.download("joharsafe-audit-demo.csv", U.csv(rows), "text/csv;charset=utf-8");
    U.toast(t("exported"));
  }

  function copyVerify() {
    var cert = ST().certificates[0];
    if (!cert) {
      U.toast(t("certNotFound"));
      return;
    }
    U.copyText(cert.verify).then(function () {
      U.toast(t("copied"));
    }).catch(function () {
      U.toast(t("copyFailed"), "danger");
    });
  }

  window.Johar = window.Johar || {};
  Johar.app = {
    render: render,
    go: go,
    currentPath: currentPath,
    startAttempt: startAttempt,
    submitAnswer: submitAnswer,
    nextScenario: nextScenario,
    issueCert: issueCert
  };

  /* --- actions ---------------------------------------------------------- */

  function setLang(code) {
    if (!Johar.i18n.LANGS[code]) return;
    var s = ST();
    var changed = s.settings.lang !== code;
    s.settings.lang = code;
    save();
    U.applyTheme();
    document.documentElement.lang = code;
    render({ silent: true, keepScroll: true });
    if (changed) U.toast(t("langSwitched"));
  }

  function profileContinue() {
    var s = ST();
    var f = document.querySelector('[data-form="profile"]');
    if (f) {
      var name = f.querySelector('[name="name"]');
      var industry = f.querySelector('[name="industry"]');
      var role = f.querySelector('[name="role"]');
      var site = f.querySelector('[name="site"]');
      s.profile.name = name ? name.value.trim() : "";
      s.profile.industry = industry ? industry.value : "";
      s.profile.role = role ? role.value : "";
      s.profile.site = site ? site.value : "";
    }
    s.onboarded = true;
    save();
    log("profile.saved", s.profile.name || "guest");
    go("home");
  }

  function authSubmit() {
    var s = ST();
    var f = document.querySelector('[data-form="auth"]');
    var org = f && f.querySelector('[name="orgId"]') ? f.querySelector('[name="orgId"]').value.trim() : "";
    var pin = f && f.querySelector('[name="pin"]') ? f.querySelector('[name="pin"]').value.trim() : "";
    if (!org || !/^\d{4}$/.test(pin)) {
      U.toast(t("authInvalid"), "danger");
      var pinEl = f ? f.querySelector('[name="pin"]') : null;
      if (pinEl) pinEl.focus();
      return;
    }
    s.session.role = "worker";
    s.session.orgId = org;
    s.session.since = new Date().toISOString();
    save();
    log("session.demoSignIn", "worker demo sign-in");
    U.toast(t("demoSignInSuccess"));
    if (!s.consent.accepted) {
      go("consent");
      return;
    }
    go(s.onboarded ? "home" : "profile");
  }

  function consentContinue() {
    var s = ST();
    var wasOnboarded = !!s.onboarded;
    s.consent.accepted = true;
    s.consent.at = new Date().toISOString();
    s.settings.storeProgress = s.consent.storeProgress !== false;
    s.settings.storeTranscripts = !!s.consent.storeTranscripts;
    save();
    log("consent.accepted", s.consent.storeProgress === false ? "read-only" : "local progress allowed");
    go(wasOnboarded ? "home" : "profile");
  }

  function consentReadOnly() {
    var s = ST();
    var wasOnboarded = !!s.onboarded;
    s.consent.accepted = true;
    s.consent.at = new Date().toISOString();
    s.consent.storeProgress = false;
    s.consent.storeTranscripts = false;
    s.settings.storeProgress = false;
    s.settings.storeTranscripts = false;
    save();
    log("consent.accepted", "read-only mode");
    go(wasOnboarded ? "home" : "profile");
  }

  function doReset(messageKey) {
    Johar.voice.closeActive();
    Johar.speech.stopSpeaking();
    Johar.store.reset();
    rt.attempt = null;
    rt.answer = null;
    rt.lastResult = null;
    rt.supUnlocked = false;
    rt.pinAttempts = 0;
    rt.pinLockUntil = 0;
    rt.pinError = "";
    rt.workerQuery = "";
    rt.workerSite = "";
    rt.markedRefreshers = {};
    rt.spokenKey = null;
    rt.langReturn = null;
    U.applyTheme();
    go("welcome");
    U.toast(t(messageKey));
  }

  function exitTraining() {
    U.confirmSheet({
      title: t("exitTitle"),
      body: t("exitBody"),
      yesLabel: t("exitTraining"),
      noLabel: t("stayTraining"),
      danger: true,
      onYes: function () {
        rt.attempt = null;
        rt.answer = null;
        log("training.exited", "unfinished attempt discarded");
        go("home");
      }
    });
  }

  function deleteData() {
    U.confirmSheet({
      title: t("deleteTitle"),
      body: t("deleteBody"),
      yesLabel: t("deleteConfirm"),
      noLabel: t("cancel"),
      danger: true,
      onYes: function () { doReset("deletedMsg"); }
    });
  }

  function resetDemo() {
    U.confirmSheet({
      title: t("deleteTitle"),
      body: t("deleteBody"),
      yesLabel: t("deleteConfirm"),
      noLabel: t("cancel"),
      danger: true,
      onYes: function () { doReset("dataDeleted"); }
    });
  }

  function signOut() {
    U.confirmSheet({
      title: t("signOut"),
      body: t("logoutConfirm"),
      yesLabel: t("signOut"),
      noLabel: t("cancel"),
      onYes: function () {
        var s = ST();
        s.session.role = "guest";
        s.session.orgId = "";
        s.session.since = null;
        save();
        log("session.signedOut", "demo session ended");
        rt.attempt = null;
        rt.answer = null;
        go("home");
      }
    });
  }

  function supPinSubmit() {
    var now = Date.now();
    if (rt.pinLockUntil > now) {
      U.toast(t("pinLocked"), "danger");
      render({ silent: true, keepScroll: true });
      return;
    }
    var input = document.getElementById("sup-pin");
    var value = input ? input.value.trim() : "";
    if (value === "2468") {
      rt.supUnlocked = true;
      rt.pinAttempts = 0;
      rt.pinError = "";
      rt.pinLockUntil = 0;
      rt.lastActivity = now;
      log("supervisor.unlocked", "demo PIN accepted");
      go("sup/overview");
      return;
    }
    rt.pinAttempts += 1;
    if (rt.pinAttempts >= 3) {
      rt.pinLockUntil = now + 30000;
      rt.pinAttempts = 0;
      rt.pinError = t("pinLocked");
      window.setTimeout(function () {
        if (rt.pinLockUntil && rt.pinLockUntil <= Date.now()) {
          rt.pinLockUntil = 0;
          rt.pinError = "";
          if (rt.route && rt.route.name === "sup-pin") render({ silent: true, keepScroll: true });
        }
      }, 30500);
    } else {
      rt.pinError = t("pinError");
    }
    log("supervisor.pinRejected", "demo PIN rejected");
    render({ silent: true, keepScroll: true });
  }

  function lockSupervisor() {
    rt.supUnlocked = false;
    rt.pinError = "";
    U.closeSheet();
    U.toast(t("supLocked"));
    go("sup-pin");
  }

  function workerRefresher(id) {
    if (!id) return;
    rt.markedRefreshers[id] = true;
    U.closeSheet();
    log("worker.refresher", id);
    render({ silent: true, keepScroll: true });
    U.toast(t("refresherMarked"));
  }

  function saveThreshold() {
    var input = document.getElementById("threshold-range");
    if (!input) return;
    var val = parseInt(input.value, 10);
    if (isNaN(val)) return;
    var s = ST();
    s.threshold = val;
    save();
    log("content.threshold", String(val) + "%");
    U.toast(t("thresholdSaved"));
    render({ silent: true, keepScroll: true });
  }

  function syncNow() {
    if (navigator.onLine === false) {
      U.toast(t("offline"));
      return;
    }
    Johar.store.syncNow();
    render({ silent: true, keepScroll: true });
    U.toast(t("syncedToast"));
  }

  function simulateConflict() {
    Johar.store.simulateConflict();
    render({ silent: true, keepScroll: true });
    U.toast(t("conflictTitle"));
  }

  function resolveConflict(keep) {
    Johar.store.resolveConflict(keep);
    render({ silent: true, keepScroll: true });
    U.toast(t("conflictResolved"));
  }

  function copyVerify() {
    var id = rt.route && rt.route.params ? rt.route.params.id : "";
    var cert = id ? Johar.store.findCert(id) : ST().certificates[0];
    if (!cert) {
      U.toast(t("certNotFound"));
      return;
    }
    U.copyText(cert.verify).then(function () {
      U.toast(t("copied"));
    }).catch(function () {
      U.toast(t("copyFailed"), "danger");
    });
  }

  function downloadCert() {
    var id = rt.route && rt.route.params ? rt.route.params.id : "";
    var cert = id ? Johar.store.findCert(id) : ST().certificates[0];
    if (!cert) {
      U.toast(t("certNotFound"));
      return;
    }
    var card = document.getElementById("cert-print");
    var svgEl = card ? card.querySelector(".cert__qr svg") : null;
    var svgText = "";
    try {
      if (svgEl) svgText = new XMLSerializer().serializeToString(svgEl);
    } catch (e) { svgText = ""; }

    var W = 1000;
    var H = 1414;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      U.toast(t("downloadPng") + " — " + t("notAvailable"));
      return;
    }

    function center(text, y, font, color) {
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.fillText(String(text), W / 2, y);
    }

    function wrapped(text, y, maxWidth, lineHeight, font, color) {
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      var words = String(text).split(/\s+/);
      var line = "";
      var lines = [];
      words.forEach(function (w) {
        var test = line ? line + " " + w : w;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      });
      if (line) lines.push(line);
      lines.forEach(function (l, i) { ctx.fillText(l, W / 2, y + i * lineHeight); });
      return lines.length;
    }

    function drawBase() {
      ctx.fillStyle = "#fbf7ee";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#0b4f42";
      ctx.lineWidth = 6;
      ctx.strokeRect(38, 38, W - 76, H - 76);
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.rotate(-Math.PI / 7);
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(11,79,66,0.055)";
      ctx.font = "bold 230px system-ui, sans-serif";
      ctx.fillText("DEMO", 0, 70);
      ctx.restore();

      center("DEMO — NOT VALID FOR EMPLOYMENT OR LEGAL COMPLIANCE", 104, "bold 20px system-ui, sans-serif", "#b91c1c");
      center("JoharSafe", 165, "bold 46px system-ui, sans-serif", "#0b4f42");
      center("voice-first safety learning", 196, "17px system-ui, sans-serif", "#6b7280");
      center(t("certTitle").toUpperCase(), 270, "bold 52px system-ui, sans-serif", "#123c33");
      center(t("certifies"), 316, "20px system-ui, sans-serif", "#6b7280");
      center(cert.name, 386, "bold 45px system-ui, sans-serif", "#111827");
      ctx.strokeStyle = "#d6d3c7";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(180, 414);
      ctx.lineTo(W - 180, 414);
      ctx.stroke();
      center(t("certModule"), 470, "bold 17px system-ui, sans-serif", "#6b7280");
      wrapped(cert.moduleTitle, 507, 720, 33, "bold 29px system-ui, sans-serif", "#0b4f42");
      center(t("certScore") + ": " + cert.score + "%  (demo " + ST().threshold + "%)", 570, "bold 24px system-ui, sans-serif", "#111827");
      center(t("certDate") + ": " + U.fmtDate(cert.date), 608, "19px system-ui, sans-serif", "#374151");
      center(t("language") + ": " + Johar.i18n.langName(cert.lang || "hi"), 641, "19px system-ui, sans-serif", "#374151");
    }

    function drawQr(img) {
      var size = 232;
      var x = (W - size) / 2;
      var y = 700;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x - 12, y - 12, size + 24, size + 24);
      ctx.strokeStyle = "#d6d3c7";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 12, y - 12, size + 24, size + 24);
      if (img) {
        try { ctx.drawImage(img, x, y, size, size); } catch (e) { /* ignore */ }
      }
      center(t("verifyLabel"), y + size + 34, "bold 16px system-ui, sans-serif", "#6b7280");
    }

    function drawFoot() {
      center(t("certId"), 1024, "bold 16px system-ui, sans-serif", "#6b7280");
      center(cert.id, 1054, "bold 21px ui-monospace, monospace", "#111827");
      ctx.strokeStyle = "#e5e1d6";
      ctx.beginPath();
      ctx.moveTo(90, 1090);
      ctx.lineTo(W - 90, 1090);
      ctx.stroke();
      center(t("notValid"), 1136, "bold 21px system-ui, sans-serif", "#b91c1c");
      wrapped(t("certNote"), 1168, 790, 26, "16px system-ui, sans-serif", "#4b5563");
      wrapped(t("qrHelp"), 1224, 790, 24, "14px system-ui, sans-serif", "#6b7280");
      center("JoharSafe demo build 0.9 · " + U.fmtDate(new Date().toISOString()), 1320, "13px system-ui, sans-serif", "#9ca3af");
    }

    function finish() {
      function fallbackSvg() {
        if (svgText) {
          U.download("joharsafe-demo-qr.svg", svgText, "image/svg+xml;charset=utf-8");
          U.toast(t("exported"));
        } else {
          U.toast(t("notAvailable"));
        }
      }
      try {
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (blob) {
              U.download("joharsafe-demo-certificate.png", blob, "image/png");
              U.toast(t("exported"));
            } else {
              fallbackSvg();
            }
          }, "image/png");
        } else {
          var url = canvas.toDataURL("image/png");
          var a = document.createElement("a");
          a.href = url;
          a.download = "joharsafe-demo-certificate.png";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          U.toast(t("exported"));
        }
      } catch (e) {
        fallbackSvg();
      }
    }

    if (svgText && typeof window.Image === "function") {
      var img = new window.Image();
      var settled = false;
      img.onload = function () {
        if (settled) return;
        settled = true;
        drawBase();
        drawQr(img);
        drawFoot();
        finish();
      };
      img.onerror = function () {
        if (settled) return;
        settled = true;
        drawBase();
        drawQr(null);
        drawFoot();
        finish();
      };
      try {
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);
      } catch (e) {
        settled = true;
        drawBase();
        drawQr(null);
        drawFoot();
        finish();
      }
    } else {
      drawBase();
      drawQr(null);
      drawFoot();
      finish();
    }
  }

  var ACTIONS = {
    "start-flow": function () {
      go(ST().consent.accepted ? "home" : "lang");
    },
    "lang-pick": function (el) { setLang(el.getAttribute("data-lang")); },
    "lang-quick": function (el) { setLang(el.getAttribute("data-lang")); },
    "lang-continue": function () {
      var s = ST();
      if (!s.consent.accepted) {
        go("consent");
        return;
      }
      var back = rt.langReturn;
      rt.langReturn = null;
      go(back || "home");
    },
    "preview-voice": function () {
      say(t("welcomeTitle") + " " + t("tagline"), 0.9);
    },
    "consent-continue": consentContinue,
    "consent-readonly": consentReadOnly,
    "profile-continue": profileContinue,
    "profile-skip": function () {
      var s = ST();
      s.onboarded = true;
      save();
      log("profile.skipped", "");
      go("home");
    },
    "auth-open": function () { go("auth"); },
    "auth-submit": authSubmit,
    "guest-demo": function () {
      var s = ST();
      if (!s.consent.accepted) { go("consent"); return; }
      s.session.role = "guest";
      save();
      log("session.guest", "guest demo");
      go(s.onboarded ? "home" : "profile");
    },
    "nav-home": function () { go("home"); },
    "nav-progress": function () { go("progress"); },
    "nav-help": function () { go("help"); },
    "nav-settings": function () { go("settings"); },
    "nav-lang": function () {
      rt.langReturn = currentPath();
      go("lang");
    },
    "back": function (el) {
      var to = el.getAttribute("data-to");
      if (to) { go(to); return; }
      if (window.history && window.history.length > 1) window.history.back();
      else go(defaultRoute());
    },
    "open-module": function (el) {
      var id = el.getAttribute("data-id");
      var m = moduleById(id);
      if (!m) { U.toast(t("moduleUnavailable")); return; }
      if (m.comingSoon) { U.toast(t("moduleUnavailable")); return; }
      go("briefing/" + id);
    },
    "module-start": function (el) { startAttempt(el.getAttribute("data-id")); },
    "exit-training": exitTraining,
    "emergency": function () {
      Johar.voice.closeActive();
      Johar.speech.stopSpeaking();
      log("emergency.opened", "real-help panel opened");
      U.emergencySheet();
    },
    "emg-close": function () { U.closeSheet(); },
    "emg-exit": function () {
      U.closeSheet();
      rt.attempt = null;
      rt.answer = null;
      log("training.exited", "emergency exit");
      go("welcome");
    },
    "sheet-close": function () { U.closeSheet(); },
    "confirm-yes": function () { U.resolveConfirm(true); },
    "confirm-no": function () { U.resolveConfirm(false); },
    "ask-open": function () { Johar.voice.openAsk(); },
    "ask-example": function (el) { Johar.voice.openAsk(el.getAttribute("data-q")); },
    "ask-progress": function () { Johar.voice.openAsk(t("askProgressPhrase")); },
    "ask-voice": function () { Johar.voice.askVoice(); },
    "ask-fill": function (el) {
      Johar.voice.handleAsk(el.getAttribute("data-q") || "");
    },
    "ask-submit": function () {
      var input = document.getElementById("ask-input");
      var text = input ? input.value.trim() : "";
      if (!text) { U.toast(t("typeAnswerFirst")); return; }
      Johar.voice.handleAsk(text);
    },
    "answer-voice": function () { Johar.voice.startAnswer(); },
    "stop-voice": function () { Johar.voice.stopAnswer(); },
    "cancel-voice": function () { Johar.voice.cancelAnswer(); },
    "answer-mode": function (el) {
      if (!rt.answer) return;
      rt.answer.mode = el.getAttribute("data-mode") || "voice";
      render({ silent: true, keepScroll: true });
      if (rt.answer.mode === "text") {
        window.setTimeout(function () {
          var ta = document.getElementById("answer-text");
          if (ta) { try { ta.focus(); } catch (e) { /* ignore */ } }
        }, 30);
      }
    },
    "option-pick": function (el) {
      if (!rt.answer) return;
      var i = parseInt(el.getAttribute("data-i"), 10);
      if (isNaN(i)) return;
      rt.answer.optionIndex = i;
      rt.answer.text = "";
      rt.answer.source = "tap";
      rt.answer.submitted = false;
      render({ silent: true, keepScroll: true });
    },
    "submit-answer": submitAnswer,
    "next-scenario": nextScenario,
    "toggle-hint": function () {
      if (!rt.answer) return;
      rt.answer.showHint = !rt.answer.showHint;
      if (rt.answer.showHint) rt.answer.hintUsed = true;
      render({ silent: true, keepScroll: true });
    },
    "toggle-simpler": function () {
      if (!rt.answer) return;
      rt.answer.showSimpler = !rt.answer.showSimpler;
      render({ silent: true, keepScroll: true });
    },
    "speak": function (el) { say(el.getAttribute("data-text") || "", 0.9); },
    "speak-seg": function (el) {
      var q = currentQ();
      if (!q) return;
      var segs = U.loc(q.segments);
      if (!Array.isArray(segs)) segs = [String(segs)];
      var i = parseInt(el.getAttribute("data-i"), 10);
      say(segs[i] || "", 0.9);
    },
    "speak-scenario": function () {
      var q = currentQ();
      if (!q) return;
      var segs = U.loc(q.segments);
      if (!Array.isArray(segs)) segs = [String(segs)];
      say(segs.join(" ") + " " + U.loc(q.question), 0.9);
    },
    "glossary-speak": function (el) {
      var g = Johar.GLOSSARY.filter(function (x) { return x.id === el.getAttribute("data-id"); })[0];
      if (!g) return;
      say(U.loc(g.term) + ". " + U.loc(g.full) + ". " + U.loc(g.def), 0.72);
    },
    "tr-confirm": function () {
      var ta = document.getElementById("tr-text");
      var text = ta ? ta.value.trim() : "";
      if (!text) { U.toast(t("noSpeech"), "danger"); return; }
      if (!rt.answer) return;
      rt.answer.text = text;
      rt.answer.source = rt.voiceTarget === "demo" ? "demo" : "voice";
      rt.answer.mode = "voice";
      U.closeSheet();
      rt.voiceTarget = null;
      submitAnswer();
    },
    "tr-type": function () {
      U.closeSheet();
      if (!rt.answer) return;
      rt.answer.mode = "text";
      render({ silent: true, keepScroll: true });
      window.setTimeout(function () {
        var ta = document.getElementById("answer-text");
        if (ta) { try { ta.focus(); } catch (e) { /* ignore */ } }
      }, 40);
    },
    "tr-retry": function () {
      U.closeSheet();
      rt.voiceTarget = "answer";
      Johar.voice.startAnswer();
    },
    "demo-sample": function (el) {
      var text = el.getAttribute("data-text") || "";
      rt.demoSample = text;
      var ta = document.getElementById("demo-text");
      if (ta) ta.value = text;
    },
    "demo-confirm": function () {
      var ta = document.getElementById("demo-text");
      var text = ta ? ta.value.trim() : "";
      if (!text) text = rt.demoSample;
      if (!text) { U.toast(t("typeAnswerFirst")); return; }
      if (!rt.answer) return;
      rt.answer.text = text;
      rt.answer.source = "demo";
      rt.answer.mode = "voice";
      rt.demoSample = "";
      U.closeSheet();
      submitAnswer();
    },
    "issue-cert": issueCert,
    "cert-open": function (el) { go("cert/" + el.getAttribute("data-id")); },
    "cert-print": function () { window.print(); },
    "cert-download": downloadCert,
    "cert-copy": copyVerify,
    "export-data": exportData,
    "export-workers": exportWorkers,
    "export-audit": exportAudit,
    "delete-data": deleteData,
    "reset-demo": resetDemo,
    "sign-out": signOut,
    "sync-now": syncNow,
    "simulate-conflict": simulateConflict,
    "resolve-local": function () { resolveConflict("local"); },
    "resolve-server": function () { resolveConflict("server"); },
    "sup-open": function () {
      if (rt.supUnlocked) go("sup/overview");
      else go("sup-pin");
    },
    "sup-pin-submit": supPinSubmit,
    "sup-tab": function (el) { go("sup/" + (el.getAttribute("data-tab") || "overview")); },
    "sup-lock": lockSupervisor,
    "sup-clear-filter": function () {
      rt.workerQuery = "";
      rt.workerSite = "";
      render({ silent: true, keepScroll: true });
    },
    "worker-open": function (el) {
      var id = el.getAttribute("data-id");
      if (id) Johar.workerSheet(id);
    },
    "worker-refresher": function (el) { workerRefresher(el.getAttribute("data-id")); },
    "threshold-save": saveThreshold
  };

  /* --- event wiring ----------------------------------------------------- */

  function onKeydown(e) {
    if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
    var el = e.target;
    if (!el || !el.closest) return;
    var actionEl = el.closest("[data-action]");
    if (!actionEl) return;
    /* Native <button>/<a> already fire click; avoid double handling. */
    if (actionEl.tagName === "BUTTON" || actionEl.tagName === "A" || actionEl.tagName === "INPUT") return;
    e.preventDefault();
    e.stopPropagation();
    actionEl.click();
  }

  function onClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var el = target.closest("[data-action]");
    if (!el) return;
    var action = el.getAttribute("data-action");
    if (!ACTIONS[action]) return;
    e.preventDefault();
    rt.userInteracted = true;
    if (rt.supUnlocked) rt.lastActivity = Date.now();
    ACTIONS[action](el, e);
  }

  function scheduleAdminRender() {
    clearTimeout(rt._searchTimer);
    rt._searchTimer = window.setTimeout(function () {
      if (rt.route && rt.route.name === "sup") render({ silent: true, keepScroll: true });
    }, 220);
  }

  function onInput(e) {
    var el = e.target;
    if (!el || !el.matches) return;
    if (el.matches("[data-answer-text]") && rt.answer) {
      rt.answer.text = el.value;
      rt.answer.source = el.value.trim() ? "text" : null;
      return;
    }
    if (el.matches("[data-module-search]")) {
      var query = el.value.trim().toLowerCase();
      var cards = document.querySelectorAll("#module-list .module");
      var shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var match = !query || (cards[i].textContent || "").toLowerCase().indexOf(query) >= 0;
        cards[i].hidden = !match;
        if (match) shown++;
      }
      var empty = document.getElementById("module-empty");
      if (empty) empty.hidden = shown !== 0;
      return;
    }
    if (el.matches("[data-rate]")) {
      var s = ST();
      s.settings.voiceRate = Number(el.value) || 0.95;
      var row = el.closest(".range-row");
      var val = row ? row.querySelector(".range-value") : null;
      if (val) val.textContent = s.settings.voiceRate.toFixed(2) + "×";
      save();
      return;
    }
    if (el.matches("[data-threshold]")) {
      var out = document.getElementById("threshold-value");
      if (out) out.textContent = el.value + "%";
      return;
    }
    if (el.matches("[data-sup-search]")) {
      rt.workerQuery = el.value;
      scheduleAdminRender();
    }
  }

  function onChange(e) {
    var el = e.target;
    if (!el || !el.matches) return;
    if (el.matches("[data-sup-site]")) {
      rt.workerSite = el.value;
      render({ silent: true, keepScroll: true });
      return;
    }
    if (el.matches("[data-setting]")) {
      var s = ST();
      var key = el.getAttribute("data-setting");
      s.settings[key] = el.checked;
      if (key === "storeProgress") s.consent.storeProgress = el.checked;
      if (key === "storeTranscripts") s.consent.storeTranscripts = el.checked;
      save();
      if (key === "largeText" || key === "highContrast") U.applyTheme();
      render({ silent: true, keepScroll: true });
      U.toast(t("settingsSaved"));
      return;
    }
    if (el.matches("[data-consent]")) {
      var st = ST();
      var k = el.getAttribute("data-consent");
      st.consent[k] = el.checked;
      if (k === "storeProgress") st.settings.storeProgress = el.checked;
      if (k === "storeTranscripts") st.settings.storeTranscripts = el.checked;
      save();
      render({ silent: true, keepScroll: true });
    }
  }

  function onSubmit(e) {
    var form = e.target;
    if (!form || !form.getAttribute) return;
    e.preventDefault();
    var name = form.getAttribute("data-form");
    if (name === "profile") profileContinue();
    else if (name === "auth") authSubmit();
    else if (name === "sup-pin") supPinSubmit();
  }

  function onOnline() {
    U.toast(t("online"));
    render({ silent: true, keepScroll: true });
  }

  function onOffline() {
    U.toast(t("offline"));
    render({ silent: true, keepScroll: true });
  }

  function checkIdle() {
    if (!rt.supUnlocked) return;
    if (Date.now() - (rt.lastActivity || Date.now()) < 10 * 60 * 1000) return;
    rt.supUnlocked = false;
    if (rt.route && rt.route.name === "sup") {
      U.toast(t("supLocked"));
      go("sup-pin");
    }
  }

  function boot() {
    U.applyTheme();
    document.addEventListener("click", onClick, false);
    document.addEventListener("input", onInput, false);
    document.addEventListener("change", onChange, false);
    document.addEventListener("submit", onSubmit, false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    window.addEventListener("hashchange", function () { render(); });
    document.addEventListener("keydown", onKeydown, false);
    ["click", "keydown", "touchstart"].forEach(function (ev) {
      document.addEventListener(ev, function () {
        rt.userInteracted = true;
        if (rt.supUnlocked) rt.lastActivity = Date.now();
      }, true);
    });
    window.setInterval(checkIdle, 15000);
    if (!location.hash) {
      try { window.history.replaceState(null, "", "#/" + defaultRoute()); } catch (e) { /* ignore */ }
    }
    render();
    if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () { /* optional */ });
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();