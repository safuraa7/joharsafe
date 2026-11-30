/* JoharSafe — onboarding screens: welcome, language, consent, profile, sign-in. */
(function () {
  "use strict";

  var U = Johar.ui;
  var t = function (k, v) { return Johar.t(k, v); };
  var esc = U.esc;
  var icon = U.icon;

  function langChips() {
    var cur = Johar.store.S.settings.lang;
    return '<div class="lang-choices" role="group" aria-label="' + esc(t("chooseLangHint")) + '">' +
      ["hi", "en", "sat"].map(function (code) {
        var m = Johar.i18n.LANGS[code];
        return '<button class="lang-choice" data-action="lang-quick" data-lang="' + code + '" aria-pressed="' + (cur === code ? "true" : "false") + '">' +
          esc(m.name) + "</button>";
      }).join("") + "</div>";
  }

  function welcome() {
    var S = Johar.store.S;
    var done = Johar.store.modulesDone();
    var total = Johar.MODULES.filter(function (m) { return !m.comingSoon; }).length;
    var started = S.onboarded || S.consent.accepted;
    var primaryLabel = started ? t("continue") : t("startSpeaking");
    var sample = Johar.MODULES.filter(function (m) { return !m.comingSoon; })[0];

    var stage = sample ? (
      '<div class="stage-card">' +
      '<div class="stage-card__top"><span class="stage-dot"></span><span>' + esc(t("voiceGuide")) + "</span>" +
      '<span class="stage-badge">' + esc(t("demo")) + "</span></div>" +
      '<div class="stage-scenario"><span class="stage-scenario__icon">' + icon(sample.icon || "book") + "</span>" +
      '<span class="stage-scenario__body"><strong>' + esc(U.loc(sample.title)) + "</strong>" +
      "<span>" + esc(t("duration", { n: sample.duration })) + " · " + sample.questions.length + " " + esc(t("questionNoun")) + "</span></span></div>" +
      '<div class="orb-wrap orb-wrap--stage">' +
      '<span class="orb-ring"></span><span class="orb-ring"></span><span class="orb-ring"></span>' +
      '<button class="orb" data-action="start-flow" aria-label="' + esc(primaryLabel) + '">' + icon("mic") + "</button>" +
      "</div>" +
      '<div class="stage-label">' + esc(primaryLabel) + "</div>" +
      '<div class="stage-wave"><span class="wave"><i></i><i></i><i></i><i></i><i></i></span><span>' + esc(t("tapToSpeak")) + "</span></div>" +
      "</div>" +
      '<div class="stage-note">' + icon("shield") + "<span>" + esc(t("heroDemo")) + "</span></div>"
    ) : "";

    return '<div class="screen screen--welcome">' +
      '<header class="marketbar"><div class="wrap wrap--wide marketbar__inner">' +
      '<div class="marketbar__brand"><span class="brand__mark">' + icon("logo") + "</span>" +
      '<span class="marketbar__brand-text" translate="no">' + esc(t("appName")) + "<small>" + esc(t("brandSub")) + "</small></span></div>" +
      '<div class="marketbar__actions">' +
      '<button class="marketbar__link" data-action="auth-open" aria-label="' + esc(t("workerSignIn")) + '">' + icon("user") +
      "<span>" + esc(t("workerSignIn")) + "</span></button>" +
      '<span class="market-pill">' + esc(t("demo")) + "</span>" +
      "</div></div></header>" +
      '<main class="main">' +
      '<section class="wrap wrap--wide welcome-grid">' +
      '<div class="welcome-copy">' +
      '<span class="eyebrow-pill">' + esc(t("welcomeBadge")) + "</span>" +
      '<h1 class="welcome-title">' + esc(t("welcomeTitle")) + "</h1>" +
      '<p class="welcome-sub">' + esc(t("welcomeSub")) + "</p>" +
      langChips() +
      '<div class="welcome-cta">' +
      '<button class="btn btn--primary btn--lg" data-action="start-flow">' + icon("mic") + esc(primaryLabel) + "</button>" +
      '<button class="btn btn--ghost btn--lg" data-action="start-flow">' + esc(t("useText")) + "</button>" +
      "</div>" +
      '<ul class="welcome-points">' +
      "<li>" + icon("checkCircle") + "<span>" + esc(t("welcomePoint1")) + "</span></li>" +
      "<li>" + icon("checkCircle") + "<span>" + esc(t("welcomePoint2")) + "</span></li>" +
      "<li>" + icon("checkCircle") + "<span>" + esc(t("welcomePoint3")) + "</span></li>" +
      "</ul>" +
      (started ? '<div class="welcome-progress">' + icon("chart") + "<span>" + esc(t("modulesCompleted")) +
        " <strong>" + done + " / " + total + "</strong></span></div>" : "") +
      "</div>" +
      '<aside class="welcome-stage">' + stage + "</aside>" +
      "</section>" +
      '<section class="wrap wrap--wide welcome-features" aria-labelledby="welcome-why">' +
      '<h2 class="sr-only" id="welcome-why">' + esc(t("homeWhy")) + "</h2>" +
      '<article class="feature-card"><span class="feature-card__icon">' + icon("mic") + "</span>" +
      "<h3>" + esc(t("homeVoiceFirst")) + "</h3><p>" + esc(t("homeVoiceFirstSub")) + "</p></article>" +
      '<article class="feature-card"><span class="feature-card__icon feature-card__icon--amber">' + icon("clock") + "</span>" +
      "<h3>" + esc(t("homeShortLessons")) + "</h3><p>" + esc(t("homeShortLessonsSub")) + "</p></article>" +
      '<article class="feature-card"><span class="feature-card__icon">' + icon("shield") + "</span>" +
      "<h3>" + esc(t("homePrivate")) + "</h3><p>" + esc(t("homePrivateSub")) + "</p></article>" +
      "</section>" +
      '<footer class="wrap wrap--wide welcome-footer">' +
      '<div class="welcome-footer__links">' +
      '<button class="link-soft" data-action="auth-open">' + icon("user") + esc(t("workerSignIn")) + "</button>" +
      '<button class="link-soft" data-action="sup-open">' + icon("shield") + esc(t("supervisor")) + "</button>" +
      "</div>" +
      '<div class="welcome-footer__note">' + icon("info") + "<span>" + esc(t("notValid")) + "</span></div>" +
      "</footer>" +
      "</main></div>";
  }

  function lang() {
    var S = Johar.store.S;
    var current = S.settings.lang;
    var meta = Johar.i18n.LANGS[current];
    var cover = Johar.i18n.coverage(current);
    var sample = t("welcomeTitle") + " " + t("tagline");
    var satSelected = current === "sat";

    var access = '<div class="card">' +
      '<div class="card__head">' + '<span class="card__icon">' + icon("settings") + "</span><h3>" + esc(t("accessLabel")) + "</h3></div>" +
      '<div class="switch-row"><div class="switch-row__body"><div class="switch-row__title">' + esc(t("captions")) + '</div><div class="switch-row__desc">' + esc(t("captionsNote")) + "</div></div>" +
      '<label class="switch"><input type="checkbox" data-setting="captions"' + (S.settings.captions ? " checked" : "") + ' aria-label="' + esc(t("captions")) + '"><span class="switch__track"></span></label></div>' +
      '<div class="switch-row"><div class="switch-row__body"><div class="switch-row__title">' + esc(t("largeText")) + '</div><div class="switch-row__desc">' + esc(t("largeTextNote")) + "</div></div>" +
      '<label class="switch"><input type="checkbox" data-setting="largeText"' + (S.settings.largeText ? " checked" : "") + ' aria-label="' + esc(t("largeText")) + '"><span class="switch__track"></span></label></div>' +
      '<div class="switch-row"><div class="switch-row__body"><div class="switch-row__title">' + esc(t("highContrast")) + '</div><div class="switch-row__desc">' + esc(t("highContrastNote")) + "</div></div>" +
      '<label class="switch"><input type="checkbox" data-setting="highContrast"' + (S.settings.highContrast ? " checked" : "") + ' aria-label="' + esc(t("highContrast")) + '"><span class="switch__track"></span></label></div>' +
      "</div>";

    return '<div class="screen">' +
      U.appbar({ back: "welcome", actions: '<span class="badge-draft">' + esc(t("draft")) + "</span>" }) +
      U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="eyebrow">' + esc(t("step")) + " 1 / 3</div>" +
      '<h1 class="h1 mt-2">' + esc(t("langTitle")) + "</h1>" +
      '<p class="lead mt-2">' + esc(t("langSub")) + "</p></div>" +
      U.guide(sample, { label: t("voiceGuide") + " · " + meta.name }) +
      '<div class="lang-list">' + ["hi", "en", "sat"].map(function (c) { return U.langCard(c, c === current); }).join("") + "</div>" +
      (satSelected ? U.notice("amber", "<strong>" + esc(t("langCoverage", { n: cover })) + "</strong><br>" + esc(t("langReviewNote")), "warning") : "") +
      '<div class="card">' +
      '<div class="card__head"><span class="card__icon card__icon--amber">' + icon("speaker") + "</span><h3>" + esc(t("voiceTitle")) + "</h3></div>" +
      '<p class="small muted">' + esc(Johar.speech.canSpeak() ? t("voiceAvailable") : t("voiceUnavailable")) + "</p>" +
      '<div class="btn-row mt-3"><button class="btn btn--soft" data-action="preview-voice">' + icon("play") + esc(t("previewVoice")) + "</button></div>" +
      '<div class="range-row mt-3"><input type="range" min="0.6" max="1.3" step="0.05" value="' + (S.settings.voiceRate || 0.95) + '" data-rate aria-label="' + esc(t("speechRate")) + '"><span class="range-value">' + (S.settings.voiceRate || 0.95).toFixed(2) + "×</span></div>" +
      '<div class="tiny muted">' + esc(t("speechRate")) + "</div>" +
      "</div>" +
      access +
      '<button class="btn btn--primary btn--lg btn--block" data-action="lang-continue">' + esc(t("continueLang")) + icon("arrowRight") + "</button>" +
      '<p class="tiny muted center">' + esc(t("langReviewNote")) + "</p>" +
      "</div></main></div>";
  }

  function consent() {
    var S = Johar.store.S;
    var progress = S.consent.storeProgress !== false;
    var transcripts = !!S.consent.storeTranscripts;

    return '<div class="screen">' +
      U.appbar({ back: "lang", actions: '<span class="badge-demo">' + esc(t("demo")) + "</span>" }) +
      U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="eyebrow">' + esc(t("step")) + " 2 / 3</div>" +
      '<h1 class="h1 mt-2">' + esc(t("consentTitle")) + "</h1>" +
      '<p class="lead mt-2">' + esc(t("consentIntro")) + "</p></div>" +
      '<div class="card stack-sm">' +
      '<div class="point">' + icon("mic") + "<div><strong>" + esc(t("audioNotStored")) + "</strong><br><span class=\"small muted\">" + esc(t("consentP1")) + "</span></div></div>" +
      '<div class="point">' + icon("shield") + "<div><strong>" + esc(t("deviceStorage")) + "</strong><br><span class=\"small muted\">" + esc(t("consentP2")) + "</span></div></div>" +
      '<div class="point">' + icon("eye") + "<div><strong>" + esc(t("consentP3")) + "</strong></div></div>" +
      "</div>" +
      '<div class="card">' +
      '<div class="switch-row"><div class="switch-row__body"><div class="switch-row__title">' + esc(t("consentProgress")) + '</div><div class="switch-row__desc">' + esc(t("consentProgressNote")) + "</div></div>" +
      '<label class="switch"><input type="checkbox" data-consent="storeProgress"' + (progress ? " checked" : "") + ' aria-label="' + esc(t("consentProgress")) + '"><span class="switch__track"></span></label></div>' +
      '<div class="switch-row"><div class="switch-row__body"><div class="switch-row__title">' + esc(t("consentTranscriptOpt")) + '</div><div class="switch-row__desc">' + esc(t("consentTranscriptOptNote")) + "</div></div>" +
      '<label class="switch"><input type="checkbox" data-consent="storeTranscripts"' + (transcripts ? " checked" : "") + ' aria-label="' + esc(t("consentTranscriptOpt")) + '"><span class="switch__track"></span></label></div>' +
      "</div>" +
      (!progress ? U.notice("amber", "<strong>" + esc(t("readOnly")) + "</strong><br>" + esc(t("consentReadOnlyNote")), "warning") : "") +
      '<button class="btn btn--primary btn--lg btn--block" data-action="consent-continue">' + esc(t("consentAccept")) + icon("arrowRight") + "</button>" +
      '<button class="btn btn--ghost btn--block" data-action="consent-readonly">' + esc(t("consentReadOnly")) + "</button>" +
      '<p class="tiny muted center">' + esc(t("consentReadOnlyNote")) + "</p>" +
      "</div></main></div>";
  }

  function profile() {
    var S = Johar.store.S;
    var p = S.profile;
    function opts(list, selected) {
      return list.map(function (o) {
        return '<option value="' + esc(o.id) + '"' + (o.id === selected ? " selected" : "") + ">" + esc(U.loc(o.label)) + "</option>";
      }).join("");
    }
    function siteOpts() {
      return Johar.SITES.map(function (s) {
        return '<option value="' + esc(s) + '"' + (s === p.site ? " selected" : "") + ">" + esc(s) + "</option>";
      }).join("");
    }

    return '<div class="screen">' +
      U.appbar({ back: "consent", actions: '<button class="lang-chip" data-action="nav-lang">' + icon("globe") + "<span>" + esc(Johar.i18n.LANGS[S.settings.lang].short) + "</span></button>" }) +
      U.ribbon(t("heroDemo")) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="eyebrow">' + esc(t("step")) + " 3 / 3</div>" +
      '<h1 class="h1 mt-2">' + esc(t("profileTitle")) + "</h1>" +
      '<p class="lead mt-2">' + esc(t("profileSub")) + "</p></div>" +
      '<form class="card" data-form="profile" novalidate>' +
      '<div class="field"><label for="pf-name">' + esc(t("yourName")) + "</label>" +
      '<input id="pf-name" type="text" name="name" autocomplete="off" spellcheck="false" autocapitalize="words" value="' + esc(p.name) + '" placeholder="' + esc(t("namePlaceholder")) + '"></div>' +
      '<div class="field"><label for="pf-industry">' + esc(t("industry")) + "</label>" +
      '<select id="pf-industry" name="industry" autocomplete="off"><option value="">' + esc(t("selectPlaceholder")) + "</option>" + opts(Johar.INDUSTRIES, p.industry) + "</select></div>" +
      '<div class="field"><label for="pf-role">' + esc(t("role")) + "</label>" +
      '<select id="pf-role" name="role" autocomplete="off"><option value="">' + esc(t("selectPlaceholder")) + "</option>" + opts(Johar.ROLES, p.role) + "</select></div>" +
      '<div class="field"><label for="pf-site">' + esc(t("site")) + " <span class=\"small muted\">" + esc(t("optional")) + "</span></label>" +
      '<select id="pf-site" name="site" autocomplete="off"><option value="">' + esc(t("selectPlaceholder")) + "</option>" + siteOpts() + "</select></div>" +
      '<p class="field__hint">' + esc(t("profileSkipNote")) + "</p>" +
      "</form>" +
      '<button class="btn btn--primary btn--lg btn--block" data-action="profile-continue">' + esc(t("profileContinue")) + icon("arrowRight") + "</button>" +
      '<button class="btn btn--ghost btn--block" data-action="profile-skip">' + esc(t("skip")) + "</button>" +
      '<div class="tiny muted center">' + esc(t("dataLocalNote")) + "</div>" +
      "</div></main></div>";
  }

  function auth() {
    return '<div class="screen">' +
      U.appbar({ back: "welcome", actions: '<span class="badge-demo">' + esc(t("authBadge")) + "</span>" }) +
      U.ribbon(t("authDemoNote"), true) +
      '<main class="main main--pad"><div class="wrap stack">' +
      '<div><div class="eyebrow">' + esc(t("workerSignIn")) + "</div>" +
      '<h1 class="h1 mt-2">' + esc(t("authTitle")) + "</h1>" +
      '<p class="lead mt-2">' + esc(t("authSub")) + "</p></div>" +
      U.guide(t("authSub"), { label: t("voiceGuide") }) +
      '<form class="card" data-form="auth" novalidate>' +
      '<div class="field"><label for="au-org">' + esc(t("orgId")) + "</label>" +
      '<input id="au-org" type="text" name="orgId" autocomplete="off" spellcheck="false" autocapitalize="off" inputmode="text" placeholder="JS-DEMO-01"></div>' +
      '<div class="field"><label for="au-pin">' + esc(t("pin")) + "</label>" +
      '<input id="au-pin" type="password" name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="••••"></div>' +
      '<p class="field__hint">' + esc(t("authDemoNote")) + "</p>" +
      "</form>" +
      '<button class="btn btn--primary btn--lg btn--block" data-action="auth-submit">' + icon("key") + esc(t("signIn")) + "</button>" +
      '<button class="btn btn--ghost btn--block" data-action="guest-demo">' + esc(t("guestDemo")) + "</button>" +
      "</div></main></div>";
  }

  window.Johar = window.Johar || {};
  Johar.screens = Johar.screens || {};
  Johar.screens.welcome = welcome;
  Johar.screens.lang = lang;
  Johar.screens.consent = consent;
  Johar.screens.profile = profile;
  Johar.screens.auth = auth;
})();
