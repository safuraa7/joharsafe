/* JoharSafe — speech output + optional browser speech recognition.
   No audio is recorded or stored. When the browser lacks recognition,
   the UI switches to a clearly labelled simulated input sheet. */
(function () {
  "use strict";

  var synth = window.speechSynthesis || null;
  var voices = [];
  var currentUtter = null;
  var currentRec = null;
  var speaking = false;

  function refreshVoices() {
    try {
      voices = synth ? (synth.getVoices() || []) : [];
    } catch (e) {
      voices = [];
    }
  }

  if (synth) {
    refreshVoices();
    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", refreshVoices);
    } else {
      synth.onvoiceschanged = refreshVoices;
    }
    window.setTimeout(refreshVoices, 400);
    window.setTimeout(refreshVoices, 1400);
  }

  function langMeta(id) {
    try { return Johar.i18n.LANGS[id] || Johar.i18n.LANGS.hi; }
    catch (e) { return { id: "hi", speech: "hi-IN" }; }
  }

  function currentLang() {
    try { return Johar.store.S.settings.lang; } catch (e) { return "hi"; }
  }

  function canSpeak() {
    return !!(synth && window.SpeechSynthesisUtterance);
  }

  function normLang(code) {
    return String(code || "").replace("_", "-").toLowerCase();
  }

  function pickVoice(locale, langId) {
    if (!voices.length) return null;
    var loc = normLang(locale);
    var base = loc.split("-")[0];
    var exact = [];
    var sameBase = [];
    var indian = [];
    voices.forEach(function (v) {
      var vl = normLang(v.lang);
      if (vl === loc) exact.push(v);
      else if (vl.indexOf(base) === 0) sameBase.push(v);
      else if (/-in$/.test(vl)) indian.push(v);
    });
    var pool = exact.length ? exact : (sameBase.length ? sameBase : indian);
    if (!pool.length && langId === "en") {
      pool = voices.filter(function (v) { return normLang(v.lang).indexOf("en") === 0; });
    }
    if (!pool.length) return null;
    /* Prefer a local/offline voice, then a female-sounding named voice. */
    var local = pool.filter(function (v) { return v.localService; });
    return (local.length ? local : pool)[0];
  }

  function emit(name, detail) {
    try {
      window.dispatchEvent(new CustomEvent("johar:" + name, { detail: detail || {} }));
    } catch (e) { /* ignore */ }
  }

  function speak(text, opts) {
    opts = opts || {};
    if (!text || !canSpeak()) return false;
    try { synth.cancel(); } catch (e) { /* ignore */ }
    var langId = opts.lang || currentLang();
    var meta = langMeta(langId);
    var utter = new window.SpeechSynthesisUtterance(String(text));
    utter.lang = meta.speech || "hi-IN";
    var v = pickVoice(utter.lang, langId);
    if (v) utter.voice = v;
    var rate = opts.rate != null ? opts.rate : (Johar.store ? Johar.store.S.settings.voiceRate : 0.95);
    utter.rate = Math.max(0.5, Math.min(1.5, Number(rate) || 0.95));
    utter.pitch = 1;
    utter.volume = 1;
    utter.onstart = function () {
      speaking = true;
      currentUtter = utter;
      emit("speakstart", { text: String(text) });
    };
    utter.onend = function () {
      speaking = false;
      currentUtter = null;
      emit("speakend", {});
    };
    utter.onerror = function () {
      speaking = false;
      currentUtter = null;
      emit("speakend", {});
    };
    currentUtter = utter;
    try {
      if (synth.paused) synth.resume();
      synth.speak(utter);
      return true;
    } catch (e) {
      speaking = false;
      return false;
    }
  }

  function stopSpeaking() {
    if (!synth) return;
    try { synth.cancel(); } catch (e) { /* ignore */ }
    speaking = false;
    currentUtter = null;
    emit("speakend", {});
  }

  function isSpeaking() {
    return speaking;
  }

  /* --- recognition ------------------------------------------------------ */

  function RecognitionCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function recognitionAvailable() {
    return !!RecognitionCtor();
  }

  function mapError(code) {
    switch (code) {
      case "not-allowed":
      case "service-not-allowed":
        return "permissionDenied";
      case "no-speech":
        return "noSpeech";
      case "network":
        return "networkError";
      case "audio-capture":
        return "couldNotHear";
      case "aborted":
        return "aborted";
      default:
        return "recognitionEnded";
    }
  }

  /**
   * opts: { lang, onInterim, onResult, onError, onStart, onEnd }
   * Single utterance, no continuous listening.
   */
  function startRecognition(opts) {
    opts = opts || {};
    var Ctor = RecognitionCtor();
    if (!Ctor) return { ok: false, reason: "unsupported" };
    if (currentRec) {
      try { currentRec.abort(); } catch (e) { /* ignore */ }
      currentRec = null;
    }

    var rec = new Ctor();
    var langId = opts.lang || currentLang();
    var meta = langMeta(langId);
    rec.lang = meta.speech || "hi-IN";
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    var finalText = "";
    var interim = "";
    var ended = false;
    var cancelled = false;
    var errored = null;

    function finish() {
      if (ended) return;
      ended = true;
      currentRec = null;
      var text = (finalText || interim || "").trim();
      if (opts.onEnd) opts.onEnd();
      if (cancelled) return;
      if (errored && errored !== "aborted") {
        if (opts.onError) opts.onError(errored);
        return;
      }
      if (!text) {
        if (opts.onError) opts.onError("noSpeech");
        return;
      }
      if (opts.onResult) opts.onResult(text);
    }

    rec.onstart = function () {
      if (opts.onStart) opts.onStart();
    };

    rec.onresult = function (event) {
      var interimNow = "";
      for (var i = event.resultIndex; i < event.results.length; i++) {
        var res = event.results[i];
        if (res.isFinal) finalText += res[0].transcript;
        else interimNow += res[0].transcript;
      }
      if (interimNow) interim = interimNow;
      if (opts.onInterim) opts.onInterim((finalText + " " + interimNow).trim());
    };

    rec.onerror = function (event) {
      errored = mapError(event && event.error);
    };

    rec.onend = finish;

    try {
      rec.start();
    } catch (e) {
      currentRec = null;
      if (opts.onError) opts.onError("recognitionEnded");
      return { ok: false, reason: "error" };
    }

    currentRec = rec;

    return {
      ok: true,
      stop: function () {
        if (!rec) return;
        try { rec.stop(); } catch (e) { /* ignore */ }
      },
      cancel: function () {
        cancelled = true;
        try { rec.abort(); } catch (e) { /* ignore */ }
        currentRec = null;
        finish();
      },
      isActive: function () { return currentRec === rec && !ended; }
    };
  }

  function stopRecognition() {
    if (currentRec) {
      try { currentRec.stop(); } catch (e) { /* ignore */ }
    }
  }

  function buzz(pattern) {
    try {
      if (Johar.store && Johar.store.S.settings.haptics && navigator.vibrate) {
        navigator.vibrate(pattern || 18);
      }
    } catch (e) { /* ignore */ }
  }

  window.Johar = window.Johar || {};
  Johar.speech = {
    speak: speak,
    stopSpeaking: stopSpeaking,
    isSpeaking: isSpeaking,
    canSpeak: canSpeak,
    voices: function () { return voices.slice(); },
    recognitionAvailable: recognitionAvailable,
    startRecognition: startRecognition,
    stopRecognition: stopRecognition,
    buzz: buzz,
    langMeta: langMeta
  };
})();
