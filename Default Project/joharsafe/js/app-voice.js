/* JoharSafe — voice answer capture, transcript confirmation, demo input, voice Q&A.
   Audio is never stored. When recognition is unavailable the UI is clearly
   labelled as a simulated demo input. */
(function () {
  "use strict";

  var U = Johar.ui;
  var esc = U.esc;
  var icon = U.icon;
  var t = function (k, v) { return Johar.t(k, v); };

  function RT() { return Johar.runtime || {}; }
  function S() { return Johar.store.S; }

  function moduleById(id) {
    return Johar.MODULES.filter(function (m) { return m.id === id; })[0] || null;
  }

  function currentQ() {
    var rt = RT();
    if (!rt.attempt) return null;
    var m = moduleById(rt.attempt.moduleId);
    if (!m) return null;
    return m.questions[rt.attempt.idx] || null;
  }

  function rerender() {
    if (Johar.app && Johar.app.render) Johar.app.render({ silent: true, keepScroll: true });
  }

  function say(text, rate) {
    if (!S().settings.autoSpeak) return;
    Johar.speech.speak(text, { rate: rate });
  }

  function errorText(code) {
    switch (code) {
      case "permissionDenied": return t("permissionDenied");
      case "noSpeech": return t("noSpeech");
      case "networkError": return t("networkError");
      case "couldNotHear": return t("couldNotHear");
      case "aborted": return "";
      default: return t("recognitionEnded");
    }
  }

  function startAnswer() {
    var rt = RT();
    var q = currentQ();
    if (!q || !rt.answer) return;
    if (!Johar.speech.recognitionAvailable()) {
      openDemoInput();
      return;
    }
    Johar.speech.stopSpeaking();
    if (rt.recognition) {
      try { rt.recognition.cancel(); } catch (e) { /* ignore */ }
      rt.recognition = null;
    }
    rt.voiceTarget = "answer";
    rt.recording = true;
    rt.interim = "";
    rt.answer.mode = "voice";
    rerender();

    rt.recognition = Johar.speech.startRecognition({
      lang: S().settings.lang,
      onInterim: function (txt) {
        rt.interim = txt;
        var el = document.getElementById("interim-text");
        if (el) el.textContent = txt;
      },
      onStart: function () {
        Johar.speech.buzz(18);
      },
      onResult: function (txt) {
        rt.recording = false;
        rt.recognition = null;
        rt.interim = "";
        rerender();
        openTranscript(txt);
      },
      onError: function (code) {
        rt.recording = false;
        rt.recognition = null;
        rt.interim = "";
        rerender();
        var msg = errorText(code);
        if (msg) U.toast(msg, code === "permissionDenied" ? "danger" : undefined);
        if (code === "permissionDenied") {
          U.announce(t("permissionDenied"));
        }
        /* No live recognition result: offer a clearly labelled demo input. */
        if (code !== "aborted") {
          openDemoInput();
        }
      },
      onEnd: function () {
        if (rt.recording && !rt.recognition) {
          rt.recording = false;
          rerender();
        }
      }
    });

    if (!rt.recognition || !rt.recognition.ok) {
      rt.recording = false;
      rerender();
      openDemoInput();
    }
  }

  function stopAnswer() {
    var rt = RT();
    if (rt.recognition && rt.recognition.stop) rt.recognition.stop();
  }

  function cancelAnswer() {
    var rt = RT();
    if (rt.recognition && rt.recognition.cancel) {
      try { rt.recognition.cancel(); } catch (e) { /* ignore */ }
    }
    rt.recognition = null;
    rt.recording = false;
    rt.interim = "";
    rerender();
  }

  function openTranscript(text) {
    var rt = RT();
    var sat = S().settings.lang === "sat";
    U.openSheet({
      title: t("voiceInputTitle"),
      sub: t("audioNotStored"),
      dismissible: false,
      body: '<div class="stack">' +
        '<p class="small muted">' + esc(t("didYouSay")) + "</p>" +
        '<div class="field"><label for="tr-text">' + esc(t("yourAnswer")) + "</label>" +
        '<textarea id="tr-text" name="transcript" autocomplete="off" spellcheck="true">' + esc(text) + "</textarea>" +
        '<div class="field__hint">' + esc(t("transcriptEditable")) + "</div></div>" +
        '<div class="notice notice--brand">' + icon("shield") + "<div>" + esc(t("audioNotStored")) + "</div></div>" +
        (sat ? U.notice("amber", esc(t("satRecognitionNote")), "warning") : "") +
        '<p class="tiny muted">' + esc(t("attemptNote")) + "</p></div>",
      foot: '<button class="btn btn--ghost" data-action="tr-retry">' + icon("refresh") + esc(t("tryAgain")) + "</button>" +
        '<button class="btn btn--ghost" data-action="tr-type">' + icon("edit") + esc(t("typeInstead")) + "</button>" +
        '<button class="btn btn--primary" data-action="tr-confirm">' + icon("check") + esc(t("confirmTranscript")) + "</button>"
    });
    var ta = document.getElementById("tr-text");
    if (ta) {
      window.setTimeout(function () {
        try { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) { /* ignore */ }
      }, 80);
    }
  }

  function openDemoInput() {
    var q = currentQ();
    if (!q) return;
    var rt = RT();
    rt.voiceTarget = "demo";
    if (rt.recognition && rt.recognition.cancel) {
      try { rt.recognition.cancel(); } catch (e) { /* ignore */ }
    }
    rt.recognition = null;
    rt.recording = false;
    rt.interim = "";
    var samples = q.options.map(function (o) { return U.loc(o.label); });
    U.openSheet({
      title: t("demoVoiceTitle"),
      sub: t("demoModeChip"),
      body: '<div class="stack">' +
        U.notice("amber", esc(t("demoVoiceNote")), "info") +
        '<div><div class="field__label">' + esc(t("sampleReplies")) + "</div>" +
        '<div class="chip-list mt-2">' + samples.map(function (s) {
          return '<button class="chip chip--brand" data-action="demo-sample" data-text="' + esc(s) + '" style="text-align:left;height:auto;padding:8px 11px">' + esc(s) + "</button>";
        }).join("") + "</div></div>" +
        '<div class="field"><label for="demo-text">' + esc(t("typeInstead")) + "</label>" +
        '<textarea id="demo-text" name="demoAnswer" autocomplete="off" spellcheck="true" placeholder="' + esc(t("typeAnswerFirst")) + '"></textarea></div>' +
        '<p class="tiny muted">' + esc(t("demoInputUsed")) + "</p></div>",
      foot: '<button class="btn btn--ghost" data-action="sheet-close">' + esc(t("cancel")) + "</button>" +
        '<button class="btn btn--primary" data-action="demo-confirm">' + icon("check") + esc(t("useThis")) + "</button>"
    });
  }

  /* --- voice Q&A -------------------------------------------------------- */

  var TOPICS = [
    { id: "fire", match: ["fire", "आग", "सेंगेल", "smoke", "धुआँ", "धुआं", "burn"], module: "fire" },
    { id: "gas", match: ["gas", "गैस", "leak", "लीक", "confined", "बंद जगह", "सीमित"], module: "gas" },
    { id: "machinery", match: ["machine", "मशीन", "conveyor", "guard", "गार्ड", "jam", "जाम"], module: "machinery" },
    { id: "emergency", match: ["emergency", "आपात", "evacuat", "निकासी", "alarm", "अलार्म", "assembly"], module: "emergency" }
  ];

  function norm(s) {
    return " " + String(s || "").toLowerCase().replace(/[.,!?;:()[\]{}"'“”‘’\/\\|—–-]/g, " ").replace(/\s+/g, " ").trim() + " ";
  }

  function topicHtml(m) {
    var p = S().progress[m.id] || {};
    return '<div class="card card--flat"><div class="card__head"><span class="card__icon" style="background:' + esc(m.color) + ';color:#fff">' + icon(m.icon || "book") + "</span>" +
      "<h3>" + esc(U.loc(m.title)) + "</h3></div>" +
      '<p class="small muted">' + esc(U.loc(m.goal)) + "</p>" +
      '<div class="chip-list mt-2">' + U.chip(t("duration", { n: m.duration }), null, "clock") +
      (p.best != null ? U.chip(t("bestScore") + " " + p.best + "%", "brand", "target") : "") + "</div>" +
      '<button class="btn btn--primary btn--block mt-3" data-action="open-module" data-id="' + esc(m.id) + '">' + icon("play") + esc(t("startLesson")) + "</button>" +
      '<button class="btn btn--ghost btn--block mt-2" data-action="speak" data-text="' + esc(U.loc(m.safeActionLabel || m.goal)) + '">' + icon("speaker") + esc(t("listen")) + "</button></div>";
  }

  function handleAsk(text) {
    var input = document.getElementById("ask-input");
    if (input) input.value = text;
    var reply = document.getElementById("ask-reply");
    if (!reply) return;
    var n = norm(text);
    var topic = null;
    for (var i = 0; i < TOPICS.length; i++) {
      if (TOPICS[i].match.some(function (k) { return n.indexOf(norm(k).trim()) >= 0; })) {
        topic = TOPICS[i];
        break;
      }
    }

    var html = "";
    var spoken = "";
    if (topic) {
      var m = moduleById(topic.module);
      if (m) {
        html = topicHtml(m);
        spoken = U.loc(m.goal);
      }
    } else if (n.indexOf("progress") >= 0 || n.indexOf("प्रगति") >= 0 || n.indexOf("स्कोर") >= 0 ||
      n.indexOf("score") >= 0 || n.indexOf("training") >= 0 || n.indexOf("ट्रेनिंग") >= 0 || n.indexOf("सेखा") >= 0) {
      var total = Johar.MODULES.filter(function (x) { return !x.comingSoon; }).length;
      var done = Johar.store.modulesDone();
      var avg = Johar.store.avgScore();
      var cert = S().certificates[0];
      spoken = t("yourProgressSpeech", {
        total: total, done: done, score: avg == null ? "—" : avg,
        cert: cert ? t("certReady", { module: cert.moduleTitle }) : t("noCertYet")
      });
      html = '<div class="card card--flat"><div class="card__head"><span class="card__icon">' + icon("chart") + "</span><h3>" + esc(t("progressTitle")) + "</h3></div>" +
        '<p class="small">' + esc(spoken) + "</p>" +
        '<button class="btn btn--primary btn--block mt-3" data-action="nav-progress">' + icon("chart") + esc(t("open")) + "</button></div>";
    } else if (n.indexOf("help") >= 0 || n.indexOf("मदद") >= 0 || n.indexOf("emergency") >= 0 || n.indexOf("आपात") >= 0) {
      spoken = t("emergencyBody");
      html = '<div class="card card--danger"><div class="card__head"><span class="card__icon card__icon--danger">' + icon("warning") + "</span><h3>" + esc(t("emergencyTitle")) + "</h3></div>" +
        '<p class="small">' + esc(t("emergencyBody")) + "</p>" +
        '<div class="btn-row mt-3"><button class="btn btn--danger" data-action="emergency">' + icon("warning") + esc(t("needHelp")) + "</button>" +
        '<button class="btn btn--ghost" data-action="nav-help">' + esc(t("helpTitle")) + "</button></div></div>";
    } else {
      html = '<div class="card card--amber"><div class="card__head"><span class="card__icon card__icon--amber">' + icon("help") + "</span><h3>" + esc(t("askTryTopics")) + "</h3></div>" +
        '<p class="small">' + esc(t("askNoMatch")) + "</p>" +
        '<div class="chip-list mt-2">' +
        '<button class="chip chip--brand" data-action="ask-fill" data-q="' + esc(t("askExample1")) + '">' + esc(t("askExample1")) + "</button>" +
        '<button class="chip chip--brand" data-action="ask-fill" data-q="' + esc(t("askExample2")) + '">' + esc(t("askExample2")) + "</button>" +
        '<button class="chip chip--brand" data-action="ask-fill" data-q="' + esc(t("askExample3")) + '">' + esc(t("askExample3")) + "</button>" +
        "</div></div>";
      spoken = t("askNoMatch");
    }

    reply.innerHTML = html;
    if (spoken) say(spoken, 0.9);
    U.announce(spoken || t("askTryTopics"));
  }

  function askVoice() {
    var recEl = document.getElementById("ask-rec");
    if (!Johar.speech.recognitionAvailable()) {
      U.toast(t("micUnsupported"));
      var inp = document.getElementById("ask-input");
      if (inp) inp.focus();
      return;
    }
    var rt = RT();
    if (rt.recognition && rt.recognition.cancel) {
      try { rt.recognition.cancel(); } catch (e) { /* ignore */ }
    }
    rt.voiceTarget = "ask";
    if (recEl) recEl.hidden = false;
    rt.recognition = Johar.speech.startRecognition({
      lang: S().settings.lang,
      onInterim: function (txt) {
        var inp = document.getElementById("ask-input");
        if (inp && txt) inp.value = txt;
      },
      onStart: function () { Johar.speech.buzz(16); },
      onResult: function (txt) {
        rt.recognition = null;
        if (recEl) recEl.hidden = true;
        handleAsk(txt);
      },
      onError: function (code) {
        rt.recognition = null;
        if (recEl) recEl.hidden = true;
        var msg = errorText(code);
        if (msg) U.toast(msg, code === "permissionDenied" ? "danger" : undefined);
      },
      onEnd: function () {
        if (recEl) recEl.hidden = true;
      }
    });
    if (!rt.recognition || !rt.recognition.ok) {
      if (recEl) recEl.hidden = true;
      U.toast(t("micUnsupported"));
    }
  }

  function openAsk(prefill) {
    var examples = [t("askExample1"), t("askExample2"), t("askExample3")];
    U.openSheet({
      title: t("voiceAskTitle"),
      sub: t("voiceAskSub"),
      body: '<div class="stack">' +
        '<div class="mic-zone"><button class="mic" data-action="ask-voice" aria-label="' + esc(t("askAnything")) + '">' + icon("mic") + "</button>" +
        '<div class="mic__label">' + esc(t("tapToSpeak")) + "</div></div>" +
        '<div class="rec-bar" id="ask-rec" hidden><span class="rec-dot"></span>' + esc(t("listening")) + "</div>" +
        '<div class="field"><label for="ask-input">' + esc(t("askAnything")) + "</label>" +
        '<input id="ask-input" type="text" name="ask" autocomplete="off" spellcheck="false" placeholder="' + esc(t("askExample1")) + '"></div>' +
        '<button class="btn btn--primary btn--block" data-action="ask-submit">' + icon("search") + esc(t("askAnything")) + "</button>" +
        '<div><div class="field__label">' + esc(t("askTryTopics")) + "</div>" +
        '<div class="chip-list mt-2">' + examples.map(function (e) {
          return '<button class="chip" data-action="ask-fill" data-q="' + esc(e) + '">' + esc(e) + "</button>";
        }).join("") + "</div></div>" +
        '<p class="tiny muted">' + esc(t("askHintLine")) + "</p>" +
        '<div id="ask-reply"></div>' +
        "</div>",
      foot: '<button class="btn btn--ghost" data-action="sheet-close">' + esc(t("close")) + "</button>"
    });
    if (prefill) {
      window.setTimeout(function () { handleAsk(prefill); }, 120);
    } else {
      var inp = document.getElementById("ask-input");
      if (inp) window.setTimeout(function () { try { inp.focus(); } catch (e) { /* ignore */ } }, 120);
    }
  }

  function closeActive() {
    var rt = RT();
    if (rt.recognition && rt.recognition.cancel) {
      try { rt.recognition.cancel(); } catch (e) { /* ignore */ }
    }
    rt.recognition = null;
    rt.recording = false;
    rt.voiceTarget = null;
    rt.interim = "";
  }

  window.Johar = window.Johar || {};
  Johar.voice = {
    startAnswer: startAnswer,
    stopAnswer: stopAnswer,
    cancelAnswer: cancelAnswer,
    openTranscript: openTranscript,
    openDemoInput: openDemoInput,
    openAsk: openAsk,
    askVoice: askVoice,
    handleAsk: handleAsk,
    closeActive: closeActive,
    currentQ: currentQ,
    norm: norm
  };
})();
