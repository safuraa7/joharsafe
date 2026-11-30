/* JoharSafe — learner screens: home, module briefing, progress, help, settings. */
(function () {
  "use strict";

  var U = Johar.ui;
  var t = function (k, v) { return Johar.t(k, v); };
  var esc = U.esc;
  var icon = U.icon;

  function moduleIconName(m) {
    return m.icon || "book";
  }

  function moduleCard(m) {
    var S = Johar.store.S;
    var p = S.progress[m.id];
    var cert = Johar.store.latestCertFor(m.id);
    var status;
    if (m.comingSoon) status = U.chip(t("comingSoon"), "amber", "clock");
    else if (cert) status = U.chip(t("certified"), "ok", "badge");
    else if (p && p.best != null) status = U.chip(t("bestScore") + " " + p.best + "%", "brand", "target");
    else if (p && p.attempts) status = U.chip(t("inProgress"), "amber", "refresh");
    else status = U.chip(t("notStarted"), null, "play");

    var pct = cert ? 100 : (p && p.best != null ? p.best : (p && p.attempts ? 20 : 0));
    var coverLabel = m.comingSoon ? t("comingSoon") : t("minutes", { n: m.duration });

    return '<button class="module' + (m.comingSoon ? " module--soon" : "") + '" data-action="open-module" data-id="' + esc(m.id) + '"' +
      (m.comingSoon ? ' aria-disabled="true"' : "") + ">" +
      '<span class="module__cover" style="--module-color:' + esc(m.color) + '">' +
      '<span class="module__icon">' + icon(moduleIconName(m)) + "</span>" +
      '<span class="module__cover-chip">' + icon("clock") + esc(coverLabel) + "</span>" +
      "</span>" +
      '<span class="module__body"><span class="module__title">' + esc(U.loc(m.title)) + "</span>" +
      '<span class="module__sub">' + esc(U.loc(m.subtitle)) + "</span>" +
      '<span class="module__meta">' + status + "</span>" +
      (!m.comingSoon && pct ? '<span class="module__score"><span class="module__bar"><i style="width:' + pct + '%"></i></span><small>' + pct + "%</small></span>" : "") +
      "</span></button>";
  }

  function home() {
    var S = Johar.store.S;
    var done = Johar.store.modulesDone();
    var total = Johar.MODULES.filter(function (m) { return !m.comingSoon; }).length;
    var avg = Johar.store.avgScore();
    var certs = S.certificates.length;
    var name = S.profile.name || (S.session.role === "worker" ? t("worker") : t("guest"));
    var roleChip = S.session.role === "worker" ? t("worker") : t("guest");
    var pending = Johar.store.pendingCount();
    var online = navigator.onLine !== false;
    var working = Johar.MODULES.filter(function (m) { return !m.comingSoon; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    var next = null;
    var anyStarted = false;
    for (var i = 0; i < working.length; i++) {
      var q = S.progress[working[i].id];
      if (q && q.attempts) anyStarted = true;
      if (!next && (!q || !q.completed)) next = working[i];
    }
    if (!next) next = working[0];
    var donePct = total ? Math.round((done / total) * 100) : 0;
    var ctaLabel = anyStarted ? t("homeContinue") : t("homeStart");
    var greeting = U.guide(t("homePrompt"), { label: t("voiceGuide") });

    return '<div class="screen screen--home screen--tabbed">' +
      U.appbar({
        actions: '<button class="lang-chip" data-action="nav-lang" aria-label="' + esc(t("language")) + '">' + icon("globe") +
          "<span>" + esc(Johar.i18n.LANGS[S.settings.lang].short) + "</span></button>" +
          '<button class="icon-btn" data-action="nav-settings" aria-label="' + esc(t("settings")) + '">' + icon("settings") + "</button>"
      }) +
      U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<section class="home-hero">' +
      '<div class="home-hero__copy">' +
      '<div class="eyebrow">' + esc(t("brandSub")) + "</div>" +
      '<h1 class="home-hero__title">' + esc(t("greet", { name: name })) + "</h1>" +
      '<p class="home-hero__sub">' + esc(t("homeSub")) + "</p>" +
      '<div class="home-hero__actions">' +
      (next ? '<button class="btn btn--primary btn--lg" data-action="open-module" data-id="' + esc(next.id) + '">' + icon("play") + esc(ctaLabel) + "</button>" : "") +
      '<button class="btn btn--ghost btn--lg" data-action="ask-open">' + icon("mic") + esc(t("askAnything")) + "</button>" +
      "</div>" +
      '<div class="chip-list mt-3">' + U.chip(roleChip, "brand", "user") +
      (S.profile.site ? U.chip(S.profile.site, null, "mapPin") : "") +
      (S.consent.storeProgress === false ? U.chip(t("readOnly"), "amber", "eye") : "") + "</div>" +
      "</div>" +
      '<div class="home-hero__side">' +
      U.ring(donePct, { label: t("progress") }) +
      '<div class="home-hero__side-label"><strong>' + done + " / " + total + "</strong><span>" + esc(t("modulesCompleted")) + "</span></div>" +
      "</div>" +
      "</section>" +
      greeting +
      '<div class="stat-grid stat-grid--home">' +
      U.stat(t("modulesCompleted"), done + '<small> / ' + total + "</small>", t("modulesDone", { n: done, total: total })) +
      U.stat(t("avgScore"), avg == null ? "—" : avg + "%", t("scoreLabel")) +
      U.stat(t("certState"), String(certs), t("demo")) +
      U.stat(t("sync"), String(pending), (online ? t("online") : t("offline")) + " · " + t("pending")) +
      "</div>" +
      '<section class="home-topics">' +
      '<div class="section-head"><div><div class="eyebrow">' + esc(t("homeExplore")) + "</div>" +
      '<h2 class="mt-2">' + esc(t("learnTitle")) + "</h2></div>" +
      '<button data-action="nav-progress">' + esc(t("progress")) + icon("arrowRight") + "</button></div>" +
      '<div class="topic-search" role="search">' +
      '<label class="sr-only" for="topic-search">' + esc(t("homeSearchPlaceholder")) + "</label>" +
      icon("search") +
      '<input id="topic-search" name="topic-search" type="search" data-module-search placeholder="' + esc(t("homeSearchPlaceholder")) +
      '" autocomplete="off" spellcheck="false" aria-controls="module-list" />' +
      "</div>" +
      '<div class="modules" id="module-list">' + working.map(moduleCard).join("") + "</div>" +
      '<div class="search-empty" id="module-empty" role="status" aria-live="polite" hidden>' + icon("search") + "<p>" + esc(t("homeNoResults")) + "</p></div>" +
      "</section>" +
      '<div class="home-links">' +
      '<button class="card home-link" data-action="nav-progress">' +
      '<span class="home-link__icon">' + icon("chart") + "</span>" +
      '<span class="home-link__body"><span class="h3">' + esc(t("progressCard")) + "</span>" +
      '<span class="small muted">' + esc(t("modulesDone", { n: done, total: total })) + " · " + (avg == null ? esc(t("notStarted")) : avg + "%") + "</span></span>" +
      '<span class="module__go">' + icon("chevronRight") + "</span></button>" +
      '<button class="card home-link" data-action="nav-help">' +
      '<span class="home-link__icon home-link__icon--amber">' + icon("help") + "</span>" +
      '<span class="home-link__body"><span class="h3">' + esc(t("helpCard")) + "</span>" +
      '<span class="small muted">' + esc(t("glossaryTitle")) + " · " + esc(t("emergencyTitle")) + "</span></span>" +
      '<span class="module__go">' + icon("chevronRight") + "</span></button>" +
      "</div>" +
      '<div class="tiny muted center">' + esc(t("offlineReady")) + " · " + esc(t("dataLocalNote")) + "</div>" +
      "</div></main>" +
      U.bottomNav("home") +
      "</div>";
  }

  function briefing(params) {
    var m = Johar.MODULES.filter(function (x) { return x.id === params.id; })[0];
    if (!m) return Johar.screens.notfound ? Johar.screens.notfound() : '<div class="screen">' + U.appbar({}) + '<main class="main main--pad"><div class="wrap">' + U.empty(t("moduleUnavailable"), "warning") + "</div></main></div>";
    var S = Johar.store.S;
    var p = S.progress[m.id];
    var cert = Johar.store.latestCertFor(m.id);

    if (m.comingSoon) {
      return '<div class="screen">' + U.appbar({ back: "home" }) + U.ribbon(t("heroDemo")) +
        '<main class="main main--pad"><div class="wrap stack">' +
        '<div class="module__icon" style="width:64px;height:64px;background:' + esc(m.color) + '">' + icon(moduleIconName(m)) + "</div>" +
        '<h1 class="h1">' + esc(U.loc(m.title)) + "</h1>" +
        '<p class="lead">' + esc(U.loc(m.subtitle)) + "</p>" +
        U.notice("amber", "<strong>" + esc(t("comingSoon")) + "</strong><br>" + esc(t("moduleUnavailable")), "clock") +
        '<button class="btn btn--primary btn--block" data-action="nav-home">' + esc(t("backHome")) + "</button>" +
        "</div></main></div>";
    }

    return '<div class="screen">' +
      U.appbar({ back: "home", actions: '<span class="lang-chip">' + icon("globe") + "<span>" + esc(Johar.i18n.LANGS[S.settings.lang].short) + "</span></span>" }) +
      U.ribbon(t("simDisclaimer")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="row">' +
      '<span class="module__icon" style="width:56px;height:56px;background:' + esc(m.color) + '">' + icon(moduleIconName(m)) + "</span>" +
      '<div style="flex:1;min-width:0"><div class="eyebrow">' + esc(t("briefingTitle")) + "</div>" +
      '<h1 class="h1 mt-2">' + esc(U.loc(m.title)) + "</h1></div></div>" +
      '<p class="lead mt-3">' + esc(U.loc(m.subtitle)) + "</p>" +
      '<div class="chip-list mt-3">' + U.chip(t("duration", { n: m.duration }), null, "clock") +
      U.chip(m.questions.length + " " + t("questionNoun"), null, "message") +
      (p && p.best != null ? U.chip(t("bestScore") + " " + p.best + "%", "brand", "target") : U.chip(t("notStarted"), null, "play")) +
      (cert ? U.chip(t("certified"), "ok", "badge") : "") + "</div></div>" +
      U.guide(U.loc(m.goal), { label: t("lessonGoal") }) +
      '<div class="card"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("help") + "</span><h3>" + esc(t("controlsTitle")) + "</h3></div>" +
      '<p class="small muted">' + esc(t("controlsBody")) + "</p></div>" +
      U.notice("amber", "<strong>" + esc(t("simDisclaimer")) + "</strong>", "warning") +
      '<div class="card card--flat"><div class="card__head"><span class="card__icon">' + icon("note") + "</span><h3>" + esc(t("contentSource")) + "</h3></div>" +
      "<dl>" +
      '<div class="kv"><dt>' + esc(t("source")) + "</dt><dd>" + esc(U.loc(m.source)) + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("reviewStatus")) + "</dt><dd>" + esc(U.loc(m.review)) + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("version")) + "</dt><dd>" + esc(m.version) + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("passMark", { n: S.threshold })) + "</dt><dd>" + esc(t("thresholdNote", { n: S.threshold })) + "</dd></div>" +
      "</dl></div>" +
      '<button class="btn btn--primary btn--lg btn--block" data-action="module-start" data-id="' + esc(m.id) + '">' +
      (p && p.attempts ? icon("refresh") + esc(t("resumeLesson")) : icon("play") + esc(t("startLessonBtn"))) + "</button>" +
      (cert ? '<button class="btn btn--soft btn--block" data-action="cert-open" data-id="' + esc(cert.id) + '">' + icon("badge") + esc(t("viewCertificate")) + "</button>" : "") +
      '<p class="tiny muted center">' + esc(t("attemptNote")) + "</p>" +
      "</div></main></div>";
  }

  function competencyTotals() {
    var S = Johar.store.S;
    var out = {};
    S.attempts.forEach(function (a) {
      Object.keys(a.competency || {}).forEach(function (k) {
        if (!out[k]) out[k] = { earned: 0, total: 0 };
        out[k].earned += a.competency[k].earned;
        out[k].total += a.competency[k].total;
      });
    });
    return out;
  }

  function activityList(limit) {
    var S = Johar.store.S;
    var items = [];
    S.attempts.forEach(function (a) {
      items.push({ at: a.date, type: "attempt", score: a.score, moduleId: a.moduleId, id: a.id });
    });
    S.certificates.forEach(function (c) {
      items.push({ at: c.date, type: "cert", moduleId: c.moduleId, id: c.id, score: c.score });
    });
    items.sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
    return items.slice(0, limit || 8);
  }

  function progress() {
    var S = Johar.store.S;
    var done = Johar.store.modulesDone();
    var total = Johar.MODULES.filter(function (m) { return !m.comingSoon; }).length;
    var avg = Johar.store.avgScore();
    var comps = competencyTotals();
    var compKeys = Object.keys(Johar.COMPETENCIES);
    var activities = activityList(8);
    var voiceAttempts = S.attempts.filter(function (a) { return a.viaVoice; }).length;
    var certs = S.certificates;

    var compHtml = compKeys.map(function (k) {
      var c = comps[k];
      var pct = c && c.total ? Math.round((c.earned / c.total) * 100) : null;
      var label = U.loc(Johar.COMPETENCIES[k]);
      if (pct == null) {
        return '<div class="row row--between" style="padding:7px 0"><span class="small">' + esc(label) + '</span><span class="small muted">' + esc(t("notStarted")) + "</span></div>";
      }
      return '<div style="padding:7px 0"><div class="row row--between"><span class="small strong">' + esc(label) + '</span><span class="small muted">' + pct + "%</span></div>" +
        '<div class="progress-bar mt-2' + (pct < 60 ? " progress-bar--amber" : "") + '"><i style="width:' + pct + '%"></i></div></div>';
    }).join("");

    var moduleRows = Johar.MODULES.filter(function (m) { return !m.comingSoon; }).map(function (m) {
      var p = S.progress[m.id] || {};
      var cert = Johar.store.latestCertFor(m.id);
      return '<div style="padding:9px 0;border-bottom:1px solid var(--line)">' +
        '<div class="row row--between"><span class="row" style="gap:8px">' + '<span class="module__icon" style="width:30px;height:30px;border-radius:8px;background:' + esc(m.color) + '">' + icon(moduleIconName(m), "") + "</span>" +
        '<span class="small strong">' + esc(U.loc(m.title)) + "</span></span>" +
        '<span class="small muted">' + (p.best != null ? p.best + "%" : "—") + "</span></div>" +
        '<div class="progress-bar mt-2' + (p.completed ? "" : " progress-bar--amber") + '"><i style="width:' + (p.best || 0) + '%"></i></div>' +
        '<div class="row row--between mt-2"><span class="tiny muted">' + esc(t("completed") + ": " + (p.completed ? t("yes") : t("no"))) + "</span>" +
        (cert ? '<button class="link-btn tiny" data-action="cert-open" data-id="' + esc(cert.id) + '">' + esc(t("viewCertificate")) + "</button>" : "") + "</div></div>";
    }).join("");

    var actHtml = activities.length ? activities.map(function (a) {
      var mod = Johar.MODULES.filter(function (m) { return m.id === a.moduleId; })[0];
      var title = mod ? U.loc(mod.title) : a.moduleId;
      var text = a.type === "attempt"
        ? t("activityAssessment", { module: title, score: a.score })
        : t("activityCertificate", { module: title });
      return '<div class="audit-item"><span class="audit-item__dot"></span><div><b>' + esc(text) + "</b><time>" + esc(U.fmtDate(a.at, true)) + "</time></div></div>";
    }).join("") : U.empty(t("noActivity"), "chart");

    var certHtml = certs.length ? certs.slice(0, 5).map(function (c) {
      return '<div class="row row--between" style="padding:8px 0;border-bottom:1px solid var(--line)">' +
        '<span class="row" style="gap:9px"><span class="card__icon">' + icon("badge") + "</span>" +
        '<span><span class="small strong">' + esc(c.moduleTitle) + "</span><br><span class=\"tiny muted\">" + esc(U.fmtDate(c.date)) + " · " + c.score + "%</span></span></span>" +
        '<button class="btn btn--sm btn--soft" data-action="cert-open" data-id="' + esc(c.id) + '">' + esc(t("open")) + "</button></div>";
    }).join("") : U.empty(t("noCertYet"), "badge");

    return '<div class="screen screen--tabbed">' +
      U.appbar({ back: "home" }) + U.ribbon(t("demoRecordNote")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="eyebrow">' + esc(t("progress")) + "</div>" +
      '<h1 class="h1 mt-2">' + esc(t("progressTitle")) + "</h1>" +
      '<p class="lead mt-2">' + esc(t("yourProgressSpeech", {
        total: total, done: done, score: avg == null ? "—" : avg,
        cert: certs.length ? t("certReady", { module: certs[0].moduleTitle }) : t("noCertYet")
      })) + "</p></div>" +
      '<div class="stat-grid">' +
      U.stat(t("modulesCompleted"), done + '<small> / ' + total + "</small>", t("completed")) +
      U.stat(t("avgScore"), avg == null ? "—" : avg + "%", t("scoreLabel")) +
      U.stat(t("certState"), String(certs.length), t("demo")) +
      U.stat(t("kpiVoice"), String(voiceAttempts), t("answeredViaVoice")) +
      "</div>" +
      '<button class="btn btn--soft btn--block" data-action="ask-progress">' + icon("mic") + esc(t("askProgress")) + "</button>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("target") + "</span><h3>" + esc(t("competencyStatus")) + "</h3></div>" + compHtml +
      '<p class="tiny muted mt-2">' + esc(t("attemptNote")) + "</p></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("book") + "</span><h3>" + esc(t("learnTitle")) + "</h3></div>" + moduleRows + "</div>" +
      '<div class="card"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("badge") + "</span><h3>" + esc(t("certState")) + "</h3></div>" + certHtml + "</div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("clock") + "</span><h3>" + esc(t("recentActivity")) + "</h3></div>" + actHtml + "</div>" +
      '<button class="btn btn--danger-soft btn--block" data-action="delete-data">' + icon("trash") + esc(t("deleteAll")) + "</button>" +
      "</div></main>" + U.bottomNav("progress") + "</div>";
  }

  function help() {
    var S = Johar.store.S;
    var glossary = Johar.GLOSSARY.map(function (g) {
      return '<div class="row row--between" style="padding:10px 0;border-bottom:1px solid var(--line);align-items:flex-start">' +
        '<div style="flex:1;min-width:0"><div class="small strong">' + esc(U.loc(g.term)) +
        (U.loc(g.full) ? ' <span class="tiny muted">· ' + esc(U.loc(g.full)) + "</span>" : "") + "</div>" +
        '<div class="tiny muted mt-2">' + esc(U.loc(g.def)) + "</div></div>" +
        '<button class="icon-btn" data-action="glossary-speak" data-id="' + esc(g.id) + '" aria-label="' + esc(t("saySlowly")) + '">' + icon("speaker") + "</button></div>";
    }).join("");

    return '<div class="screen screen--tabbed">' +
      U.appbar({ back: "home" }) + U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="eyebrow">' + esc(t("help")) + "</div>" +
      '<h1 class="h1 mt-2">' + esc(t("helpTitle")) + "</h1></div>" +
      '<div class="emergency-panel">' +
      '<div class="chip" style="background:rgba(0,0,0,.2);border-color:rgba(255,255,255,.3);color:#fff">' + icon("warning") + esc(t("emgBadge")) + "</div>" +
      '<h2 class="mt-2">' + esc(t("emergencyTitle")) + "</h2>" +
      "<p>" + esc(t("emergencyBody")) + "</p>" +
      '<div class="notice mt-3" style="background:rgba(0,0,0,.18);border-color:rgba(255,255,255,.25);color:#fff">' + icon("phone") + "<div>" + esc(t("emergencyNote")) + "</div></div>" +
      '<button class="btn btn--white btn--block mt-3" data-action="emergency">' + icon("warning") + esc(t("needHelp")) + "</button></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("shield") + "</span><h3>" + esc(t("whatTitle")) + '</h3></div><p class="small">' + esc(t("whatBody")) + "</p></div>" +
      '<div class="card card--amber"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("xCircle") + "</span><h3>" + esc(t("notTitle")) + '</h3></div><p class="small">' + esc(t("notBody")) + "</p></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("book") + "</span><h3>" + esc(t("glossaryTitle")) + "</h3></div>" +
      '<p class="tiny muted">' + esc(t("glossarySub")) + "</p>" + glossary + "</div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("info") + "</span><h3>" + esc(t("aboutTitle")) + "</h3></div>" +
      '<p class="small muted">' + esc(t("aboutBody")) + "</p>" +
      '<div class="mt-3"><div class="h3">' + esc(t("contactTitle")) + '</div><p class="small muted">' + esc(t("contactBody")) + "</p></div>" +
      '<button class="btn btn--ghost btn--block mt-3" data-action="nav-settings">' + icon("settings") + esc(t("settingsLink")) + "</button></div>" +
      '<div class="tiny muted center">' + esc(t("versionLabel")) + " 0.9 demo · " + esc(t("dataLocalNote")) + "</div>" +
      "</div></main>" + U.bottomNav("help") + "</div>";
  }

  function settings() {
    var S = Johar.store.S;
    var pending = Johar.store.pendingCount();
    var conflict = S.sync.conflict;
    var online = navigator.onLine !== false;

    function sw(key, title, desc, checked) {
      return '<div class="switch-row"><div class="switch-row__body"><div class="switch-row__title">' + esc(title) + '</div><div class="switch-row__desc">' + esc(desc) + "</div></div>" +
        '<label class="switch"><input type="checkbox" data-setting="' + esc(key) + '"' + (checked ? " checked" : "") + ' aria-label="' + esc(title) + '"><span class="switch__track"></span></label></div>';
    }

    return '<div class="screen">' +
      U.appbar({ back: "home" }) + U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="eyebrow">' + esc(t("settings")) + "</div>" +
      '<h1 class="h1 mt-2">' + esc(t("settingsTitle")) + "</h1></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("globe") + "</span><h3>" + esc(t("languageAndVoice")) + "</h3></div>" +
      '<div class="lang-list">' + ["hi", "en", "sat"].map(function (c) { return U.langCard(c, c === S.settings.lang); }).join("") + "</div>" +
      '<div class="btn-row mt-3"><button class="btn btn--soft" data-action="preview-voice">' + icon("play") + esc(t("previewVoice")) + "</button></div>" +
      '<div class="range-row mt-3"><input type="range" min="0.6" max="1.3" step="0.05" value="' + (S.settings.voiceRate || 0.95) + '" data-rate aria-label="' + esc(t("speechRate")) + '"><span class="range-value">' + (S.settings.voiceRate || 0.95).toFixed(2) + "×</span></div>" +
      '<div class="tiny muted">' + esc(t("speechRate")) + " · " + esc(Johar.speech.canSpeak() ? t("voiceAvailable") : t("voiceUnavailable")) + "</div></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("eye") + "</span><h3>" + esc(t("accessLabel")) + "</h3></div>" +
      sw("captions", t("captions"), t("captionsNote"), S.settings.captions) +
      sw("largeText", t("largeText"), t("largeText"), S.settings.largeText) +
      sw("highContrast", t("highContrast"), t("highContrast"), S.settings.highContrast) +
      sw("haptics", t("haptics"), t("haptics"), S.settings.haptics) +
      sw("autoSpeak", t("autoSpeak"), t("autoSpeak"), S.settings.autoSpeak) + "</div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("shield") + "</span><h3>" + esc(t("privacyLabel")) + "</h3></div>" +
      sw("storeProgress", t("consentProgress"), t("consentProgressNote"), S.consent.storeProgress !== false) +
      sw("storeTranscripts", t("storeTranscripts"), t("storeTranscriptsNote"), !!S.consent.storeTranscripts) +
      '<p class="tiny muted mt-2">' + esc(t("dataLocalNote")) + "</p>" +
      '<div class="btn-row mt-3"><button class="btn btn--ghost" data-action="export-data">' + icon("download") + esc(t("exportData")) + "</button>" +
      '<button class="btn btn--danger-soft" data-action="delete-data">' + icon("trash") + esc(t("deleteData")) + "</button></div></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon(online ? "wifi" : "wifiOff") + "</span><h3>" + esc(t("syncLabel")) + "</h3></div>" +
      '<div class="row row--between"><span class="small">' + (online ? t("online") : t("offline")) + "</span>" + U.chip(pending ? t("pending") + " " + pending : t("synced"), pending ? "amber" : "ok", pending ? "clock" : "check") + "</div>" +
      '<div class="kv mt-2"><dt>' + esc(t("pendingRecords")) + "</dt><dd>" + pending + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("lastSync")) + "</dt><dd>" + esc(S.sync.lastSync ? U.fmtDate(S.sync.lastSync, true) : t("none")) + "</dd></div>" +
      (conflict ? U.notice("danger", "<strong>" + esc(t("conflictTitle")) + "</strong><br>" + esc(t("conflictBody")) +
        '<div class="btn-row mt-2"><button class="btn btn--sm btn--ghost" data-action="resolve-local">' + esc(t("keepLocal")) + "</button>" +
        '<button class="btn btn--sm btn--ghost" data-action="resolve-server">' + esc(t("keepServer")) + "</button></div>", "warning") : "") +
      '<p class="tiny muted mt-2">' + esc(t("syncDemoNote")) + "</p>" +
      '<div class="btn-row mt-3"><button class="btn btn--soft" data-action="sync-now">' + icon("refresh") + esc(t("syncNow")) + "</button>" +
      '<button class="btn btn--ghost" data-action="simulate-conflict">' + esc(t("simulateConflict")) + "</button></div></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("user") + "</span><h3>" + esc(S.session.role === "worker" ? t("signedInAs", { name: S.profile.name || S.session.orgId || t("worker") }) : t("guest")) + "</h3></div>" +
      '<div class="kv"><dt>' + esc(t("role")) + "</dt><dd>" + esc(S.session.role === "worker" ? t("worker") : t("guest")) + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("site")) + "</dt><dd>" + esc(S.profile.site || t("unknown")) + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("versionLabel")) + "</dt><dd>0.9-demo</dd></div>" +
      '<p class="tiny muted mt-2">' + esc(t("idleNote")) + "</p>" +
      '<div class="btn-row mt-3"><button class="btn btn--ghost" data-action="sign-out">' + icon("logout") + esc(t("signOut")) + "</button>" +
      '<button class="btn btn--danger-soft" data-action="reset-demo">' + esc(t("clearSession")) + "</button></div></div>" +
      "</div></main></div>";
  }

  window.Johar = window.Johar || {};
  Johar.screens = Johar.screens || {};
  Johar.screens.home = home;
  Johar.screens.briefing = briefing;
  Johar.screens.progress = progress;
  Johar.screens.help = help;
  Johar.screens.settings = settings;
})();
