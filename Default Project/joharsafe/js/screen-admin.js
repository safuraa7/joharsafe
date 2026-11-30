/* JoharSafe — supervisor demo: PIN gate, pilot dashboard, workers, content, audit. */
(function () {
  "use strict";

  var U = Johar.ui;
  var t = function (k, v) { return Johar.t(k, v); };
  var esc = U.esc;
  var icon = U.icon;

  function RT() { return Johar.runtime || {}; }

  function moduleTitle(id) {
    var m = Johar.MODULES.filter(function (x) { return x.id === id; })[0];
    return m ? U.loc(m.title) : id;
  }

  function pin() {
    var rt = RT();
    var locked = rt.pinLockUntil && rt.pinLockUntil > Date.now();
    var left = locked ? Math.ceil((rt.pinLockUntil - Date.now()) / 1000) : 0;
    return '<div class="screen">' +
      U.appbar({ back: "welcome", actions: '<span class="badge-demo">' + esc(t("demo")) + "</span>" }) +
      U.ribbon(t("demoPin"), true) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div class="center mt-4"><span class="card__icon card__icon--danger" style="width:64px;height:64px;margin:0 auto 12px">' + icon("lock") + "</span>" +
      '<h1 class="h1">' + esc(t("pinTitle")) + "</h1>" +
      '<p class="lead mt-2">' + esc(t("pinSub")) + "</p></div>" +
      (rt.pinError ? U.notice("danger", esc(rt.pinError), "warning") : "") +
      (locked ? U.notice("amber", esc(t("pinLocked")) + " (" + left + "s)", "clock") : "") +
      '<form class="card" data-form="sup-pin" novalidate>' +
      '<div class="field"><label for="sup-pin">' + esc(t("pinPlaceholder")) + "</label>" +
      '<input id="sup-pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="••••" aria-label="' + esc(t("pinPlaceholder")) + '"></div>' +
      '<button type="button" class="btn btn--primary btn--lg btn--block" data-action="sup-pin-submit"' + (locked ? " disabled" : "") + ">" + icon("unlock") + esc(t("unlock")) + "</button>" +
      "</form>" +
      '<div class="notice notice--amber">' + icon("info") + "<div><strong>" + esc(t("demoPin")) + "</strong><br>" + esc(t("authDemoNote")) + "</div></div>" +
      '<p class="tiny muted center">' + esc(t("idleNote")) + "</p>" +
      "</div></main></div>";
  }

  function tabBar(active) {
    var tabs = [
      { id: "overview", label: t("overview") },
      { id: "workers", label: t("workers") },
      { id: "content", label: t("content") },
      { id: "audit", label: t("audit") }
    ];
    return '<div class="sup-tabs" role="tablist">' + tabs.map(function (x) {
      return '<button class="sup-tab" role="tab" aria-selected="' + (active === x.id ? "true" : "false") + '" data-action="sup-tab" data-tab="' + x.id + '">' + esc(x.label) + "</button>";
    }).join("") + "</div>";
  }

  function chartBars(items) {
    return '<div class="chart">' + items.map(function (it) {
      return '<div class="chart__col"><div class="chart__bar" style="height:' + Math.max(4, Math.min(100, it.value)) + '%;background:' + (it.color || "var(--brand)") + '"><span>' + it.value + "%</span></div>" +
        '<div class="chart__label">' + esc(it.label) + "</div></div>";
    }).join("") + "</div>";
  }

  function kpiGrid() {
    var p = Johar.PILOT;
    return '<div class="kpi-grid">' +
      U.stat(t("kpiEnrolled"), String(p.enrolled), t("targetCount", { n: p.targets.enrolled }), true) +
      U.stat(t("kpiCompletion"), p.completion + "<small>%</small>", t("target", { n: p.targets.completion })) +
      U.stat(t("kpiImprovement"), p.improvement + "<small>%</small>", t("target", { n: p.targets.improvement })) +
      U.stat(t("kpiVoice"), p.voice + "<small>%</small>", t("target", { n: p.targets.voice })) +
      U.stat(t("kpiSync"), p.sync + "<small>%</small>", t("target", { n: p.targets.sync })) +
      "</div>";
  }

  function syncPanel() {
    var S = Johar.store.S;
    var pending = Johar.store.pendingCount();
    var conflict = S.sync.conflict;
    return '<div class="card"><div class="card__head"><span class="card__icon">' + icon("wifi") + "</span><h3>" + esc(t("syncPanel")) + "</h3></div>" +
      '<div class="row row--between"><span class="small">' + esc(t("pendingRecords")) + "</span>" + U.chip(String(pending), pending ? "amber" : "ok", pending ? "clock" : "check") + "</div>" +
      '<div class="kv mt-2"><dt>' + esc(t("lastSync")) + "</dt><dd>" + esc(S.sync.lastSync ? U.fmtDate(S.sync.lastSync, true) : t("none")) + "</dd></div>" +
      (conflict ? U.notice("danger", "<strong>" + esc(t("conflictTitle")) + "</strong><br>" +
        esc(t("conflictBody")) + "<br><br><strong>" + esc(conflict.worker) + "</strong> · " + esc(conflict.record) +
        " · " + esc(t("keepLocal")) + ": " + conflict.local + " · " + esc(t("keepServer")) + ": " + conflict.server +
        '<div class="btn-row mt-2"><button class="btn btn--sm btn--ghost" data-action="resolve-local">' + esc(t("keepLocal")) + "</button>" +
        '<button class="btn btn--sm btn--ghost" data-action="resolve-server">' + esc(t("keepServer")) + "</button></div>", "warning") : "") +
      '<p class="tiny muted mt-2">' + esc(t("syncDemoNote")) + "</p>" +
      '<div class="btn-row mt-2"><button class="btn btn--soft btn--sm" data-action="sync-now">' + icon("refresh") + esc(t("syncNow")) + "</button>" +
      '<button class="btn btn--ghost btn--sm" data-action="simulate-conflict">' + esc(t("simulateConflict")) + "</button></div></div>";
  }

  function overview() {
    var modules = Johar.MODULES.filter(function (m) { return !m.comingSoon; });
    var completion = [78, 64, 59, 71];
    var gaps = [
      { key: "hazard", value: 42 },
      { key: "decision", value: 34 },
      { key: "order", value: 39 },
      { key: "controls", value: 36 },
      { key: "communication", value: 28 }
    ];
    return '<div class="sup-layout sup-layout--main">' +
      '<div class="sup-col">' +
      '<div class="card"><div class="section-head"><h2>' + esc(t("overview")) + "</h2>" + U.chip(t("illustrative"), "amber", "info") + "</div>" +
      kpiGrid() +
      '<p class="tiny muted mt-3">' + esc(t("demoDataNote")) + "</p></div>" +
      '<div class="card"><div class="section-head"><h2>' + esc(t("moduleCompletion")) + "</h2>" + U.chip(t("illustrative"), "amber", "info") + "</div>" +
      chartBars(modules.map(function (m, i) {
        return { label: U.loc(m.title).split(" ").slice(0, 2).join(" "), value: completion[i] || 0, color: m.color };
      })) +
      '<p class="tiny muted mt-2">' + esc(t("target", { n: 80 })) + " · " + esc(t("demoDataNote")) + "</p></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("target") + "</span><h3>" + esc(t("competencyGaps")) + "</h3></div>" +
      gaps.map(function (g) {
        return '<div style="padding:7px 0"><div class="row row--between"><span class="small">' + esc(U.loc(Johar.COMPETENCIES[g.key])) + "</span><span class=\"tiny muted\">" + g.value + "%</span></div>" +
          '<div class="progress-bar mt-2 progress-bar--amber"><i style="width:' + g.value + '%"></i></div></div>';
      }).join("") +
      '<p class="tiny muted mt-2">' + esc(t("demoDataNote")) + "</p></div>" +
      "</div>" +
      '<div class="sup-col">' +
      syncPanel() +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("users") + "</span><h3>" + esc(t("workersTitle")) + "</h3></div>" +
      '<p class="small muted">' + esc(t("modulesDone", { n: 6, total: 12 })) + "</p>" +
      '<button class="btn btn--soft btn--block mt-3" data-action="sup-tab" data-tab="workers">' + icon("users") + esc(t("viewAll")) + "</button></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("shield") + "</span><h3>" + esc(t("privacyLabel")) + "</h3></div>" +
      '<p class="small muted">' + esc(t("dataLocalNote")) + "</p>" +
      '<div class="btn-row mt-3"><button class="btn btn--ghost btn--sm" data-action="export-workers">' + icon("download") + "CSV</button>" +
      '<button class="btn btn--ghost btn--sm" data-action="sup-lock">' + icon("lock") + esc(t("lockNow")) + "</button></div></div>" +
      "</div></div>";
  }

  function filteredWorkers() {
    var rt = RT();
    var q = String(rt.workerQuery || "").toLowerCase();
    var site = rt.workerSite || "";
    return Johar.DEMO_WORKERS.filter(function (w) {
      var okQ = !q || (w.name + " " + w.site + " " + w.id).toLowerCase().indexOf(q) >= 0;
      var okS = !site || w.site === site;
      return okQ && okS;
    });
  }

  function syncChip(status) {
    if (status === "synced") return U.chip(t("synced"), "ok", "check");
    if (status === "conflict") return U.chip(t("needsReview"), "danger", "warning");
    return U.chip(t("pending"), "amber", "clock");
  }

  function workers() {
    var rt = RT();
    var list = filteredWorkers();
    var marked = rt.markedRefreshers || {};
    var rows = list.map(function (w) {
      var cert = w.cert ? t("certIssued") : t("certNotIssued");
      return '<tr data-action="worker-open" data-id="' + esc(w.id) + '" role="button" tabindex="0" aria-label="' + esc(w.name + " · " + w.id) + '">' +
        '<td><span class="table-user"><span class="avatar">' + esc(U.initials(w.name)) + '</span><span><span class="cell-main">' + esc(w.name) + '</span><br><span class="cell-sub">' + esc(w.id) + ' · ' + esc(w.role) + "</span></span></span></td>" +
        "<td>" + esc(w.site) + "</td>" +
        "<td>" + w.modules + " / 4</td>" +
        '<td><div class="row" style="gap:8px"><span class="nowrap">' + w.avg + '%</span><span class="progress-bar" style="width:60px"><i style="width:' + w.avg + '%"></i></span></div></td>' +
        "<td>" + esc(U.loc(Johar.COMPETENCIES[w.gap] || w.gap)) + "</td>" +
        "<td>" + esc(cert) + "</td>" +
        "<td>" + syncChip(w.sync) + "</td>" +
        "<td>" + esc(w.last) + "</td>" +
        "</tr>";
    }).join("");

    var siteOpts = '<option value="">' + esc(t("allSites")) + "</option>" + Johar.SITES.map(function (s) {
      return '<option value="' + esc(s) + '"' + (rt.workerSite === s ? " selected" : "") + ">" + esc(s) + "</option>";
    }).join("");

    return '<div class="card">' +
      '<div class="section-head"><h2>' + esc(t("workersTitle")) + "</h2>" + U.chip(t("illustrative"), "amber", "info") + "</div>" +
      '<div class="row row--wrap" style="gap:8px">' +
      '<div class="field" style="flex:1 1 220px;margin:0"><label class="sr-only" for="sup-search">' + esc(t("searchPlaceholder")) + "</label>" +
      '<input id="sup-search" type="search" data-sup-search value="' + esc(rt.workerQuery || "") + '" placeholder="' + esc(t("searchPlaceholder")) + '"></div>' +
      '<div class="field" style="flex:0 1 200px;margin:0"><label class="sr-only" for="sup-site">' + esc(t("site")) + "</label>" +
      '<select id="sup-site" data-sup-site>' + siteOpts + "</select></div>" +
      '<button class="btn btn--ghost btn--sm" data-action="sup-clear-filter">' + icon("filter") + esc(t("reset")) + "</button></div>" +
      '<p class="tiny muted mt-2">' + esc(t("demoDataNote")) + "</p>" +
      (list.length ? '<div class="table-wrap mt-3"><table class="data"><thead><tr>' +
        "<th>" + esc(t("name")) + "</th><th>" + esc(t("site")) + "</th><th>" + esc(t("modulesCol")) + "</th><th>" + esc(t("scoreCol")) + "</th>" +
        "<th>" + esc(t("gapCol")) + "</th><th>" + esc(t("certCol")) + "</th><th>" + esc(t("syncCol")) + "</th><th>" + esc(t("lastActive")) + "</th>" +
        "</tr></thead><tbody>" + rows + "</tbody></table></div>" : U.empty(t("noResults"), "search")) +
      '<div class="btn-row mt-3"><button class="btn btn--ghost btn--sm" data-action="export-workers">' + icon("download") + esc(t("exportWorkers")) + "</button></div>" +
      (Object.keys(marked).length ? '<p class="tiny muted mt-2">' + esc(t("refresherMarked") + " " + Object.keys(marked).length) + "</p>" : "") +
      "</div>";
  }

  function content() {
    var S = Johar.store.S;
    var rows = Johar.MODULES.map(function (m) {
      return "<tr><td><span class=\"cell-main\">" + esc(U.loc(m.title)) + "</span><br><span class=\"cell-sub\">" + esc(m.id) + "</span></td>" +
        "<td>" + esc(m.version) + "</td>" +
        "<td>" + esc(U.loc(m.source)) + "</td>" +
        "<td>" + (m.comingSoon ? U.chip(t("comingSoon"), "amber", "clock") : U.chip(t("needsReview"), "amber", "eye")) + "</td>" +
        "<td>" + (m.questions ? m.questions.length : 0) + "</td></tr>";
    }).join("");
    return '<div class="stack">' +
      '<div class="card"><div class="section-head"><h2>' + esc(t("contentTitle")) + "</h2>" + U.chip(t("draft"), "amber", "note") + "</div>" +
      U.notice("amber", esc(t("contentNote")), "warning") +
      '<div class="table-wrap mt-3"><table class="data"><thead><tr><th>' + esc(t("name")) + "</th><th>" + esc(t("versionCol")) + "</th><th>" + esc(t("sourceCol")) + "</th><th>" + esc(t("reviewCol")) + "</th><th>" + esc(t("questionNoun")) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="tiny muted mt-2">' + esc(t("demoDataNote")) + "</p></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("target") + "</span><h3>" + esc(t("thresholdTitle")) + "</h3></div>" +
      '<p class="small muted">' + esc(t("thresholdAdminNote")) + "</p>" +
      '<div class="row mt-3"><input id="threshold-range" type="range" min="50" max="90" step="5" value="' + S.threshold + '" data-threshold aria-label="' + esc(t("thresholdTitle")) + '"><span class="range-value" id="threshold-value">' + S.threshold + "%</span></div>" +
      '<div class="btn-row mt-2"><button class="btn btn--soft" data-action="threshold-save">' + icon("save") + esc(t("saveThreshold")) + "</button></div></div>" +
      "</div>";
  }

  function audit() {
    var S = Johar.store.S;
    var items = S.audit.slice(0, 50);
    return '<div class="stack">' +
      '<div class="card"><div class="section-head"><h2>' + esc(t("auditTitle")) + "</h2>" + U.chip(t("demo"), "amber", "info") + "</div>" +
      U.notice("amber", esc(t("auditNote")), "warning") +
      '<div class="mt-3">' + (items.length ? items.map(function (a) {
        return '<div class="audit-item"><span class="audit-item__dot"></span><div><b>' + esc(a.action) + "</b>" +
          (a.detail ? " · " + esc(a.detail) : "") +
          "<time>" + esc(U.fmtDate(a.at, true)) + (a.illustrative === false ? "" : " · " + esc(t("illustrative"))) + "</time></div></div>";
      }).join("") : U.empty(t("noActivity"), "note")) + "</div>" +
      '<div class="btn-row mt-3"><button class="btn btn--ghost" data-action="export-audit">' + icon("download") + esc(t("exportAudit")) + "</button>" +
      '<button class="btn btn--danger-soft" data-action="sup-lock">' + icon("lock") + esc(t("lockNow")) + "</button></div></div>" +
      '<div class="card"><div class="card__head"><span class="card__icon">' + icon("shield") + "</span><h3>" + esc(t("privacyLabel")) + "</h3></div>" +
      '<p class="small muted">' + esc(t("auditNote")) + "</p>" +
      '<p class="tiny muted mt-2">' + esc(t("autoLogout")) + "</p></div>" +
      "</div>";
  }

  function dashboard(params) {
    var rt = RT();
    if (!rt.supUnlocked) return pin();
    var tab = params.tab || "overview";
    if (["overview", "workers", "content", "audit"].indexOf(tab) < 0) tab = "overview";
    var body = tab === "workers" ? workers() : tab === "content" ? content() : tab === "audit" ? audit() : overview();

    return '<div class="screen">' +
      U.appbar({
        wide: true,
        back: "home",
        actions: '<span class="chip chip--brand">' + icon("shield") + esc(t("supervisorRole")) + "</span>" +
          '<button class="icon-btn" data-action="sup-lock" aria-label="' + esc(t("lockNow")) + '">' + icon("lock") + "</button>"
      }) +
      U.ribbon(t("supSub"), true) +
      '<main class="main main--pad"><div class="wrap wrap--wide stack">' +
      '<div class="row row--between row--wrap">' +
      '<div><div class="eyebrow">' + esc(t("supTitle")) + "</div>" +
      '<h1 class="h1 mt-2">' + esc(t("supWelcome")) + "</h1>" +
      '<p class="small muted mt-2">' + esc(t("supSub")) + "</p></div>" +
      U.chip(t("demoPin"), "amber", "key") +
      "</div>" +
      tabBar(tab) +
      body +
      '<p class="tiny muted center">' + esc(t("autoLogout")) + " · " + esc(t("demoDataNote")) + "</p>" +
      "</div></main></div>";
  }

  function workerSheet(id) {
    var w = Johar.DEMO_WORKERS.filter(function (x) { return x.id === id; })[0];
    if (!w) return;
    var marked = (RT().markedRefreshers || {})[id];
    var body = '<div class="row" style="gap:14px">' +
      '<span class="avatar" style="width:52px;height:52px;font-size:1.1rem">' + esc(U.initials(w.name)) + "</span>" +
      "<div><div class=\"h2\">" + esc(w.name) + '</div><div class="small muted">' + esc(w.role) + " · " + esc(w.id) + "</div></div></div>" +
      '<div class="chip-list mt-3">' + U.chip(w.site, null, "mapPin") + U.chip(Johar.i18n.langName(w.lang), "brand", "globe") +
      syncChip(w.sync) + (marked ? U.chip(t("needsReview"), "danger", "flag") : "") + "</div>" +
      '<div class="stat-grid mt-3">' +
      U.stat(t("modulesCol"), w.modules + "<small> / 4</small>", "") +
      U.stat(t("avgScore"), w.avg + "%", "") +
      U.stat(t("gaps"), U.loc(Johar.COMPETENCIES[w.gap] || w.gap), "") +
      U.stat(t("certCol"), String(w.certCount), t("certIssued")) +
      "</div>" +
      '<div class="card card--flat mt-3"><dl>' +
      '<div class="kv"><dt>' + esc(t("lastActive")) + "</dt><dd>" + esc(w.last) + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("kpiVoice")) + "</dt><dd>" + (w.voice ? t("yes") : t("no")) + "</dd></div>" +
      '<div class="kv"><dt>' + esc(t("certState")) + "</dt><dd>" + (w.cert ? esc(moduleTitle(w.cert)) + " · " + t("certIssued") : t("certNotIssued")) + "</dd></div>" +
      "</dl></div>" +
      U.notice("amber", esc(t("demoDataNote")), "info") +
      '<button class="btn btn--primary btn--block mt-3" data-action="worker-refresher" data-id="' + esc(w.id) + '"' + (marked ? " disabled" : "") + ">" +
      icon("flag") + esc(marked ? t("refresherMarked") : t("markRefresher")) + "</button>";

    U.openSheet({
      title: t("workerDetail"),
      sub: w.name,
      body: body,
      foot: '<button class="btn btn--ghost" data-action="sheet-close">' + esc(t("close")) + "</button>"
    });
  }

  window.Johar = window.Johar || {};
  Johar.screens = Johar.screens || {};
  Johar.screens["sup-pin"] = pin;
  Johar.screens.sup = dashboard;
  Johar.workerSheet = workerSheet;
})();
