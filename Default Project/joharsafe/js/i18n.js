/* JoharSafe — i18n core: language metadata, lookup with fallback, coverage. */
(function () {
  "use strict";

  var hi = window.JS_I18N_HI || {};
  var en = window.JS_I18N_EN || {};
  var sat = Object.assign({}, window.JS_I18N_SAT_1 || {}, window.JS_I18N_SAT_2 || {});

  var dicts = { hi: hi, en: en, sat: sat };

  var LANGS = {
    hi: {
      id: "hi",
      name: "हिन्दी",
      english: "Hindi",
      short: "HI",
      speech: "hi-IN",
      status: "full",
      note: "आवाज़ और पाठ उपलब्ध"
    },
    en: {
      id: "en",
      name: "English",
      english: "English",
      short: "EN",
      speech: "en-IN",
      status: "full",
      note: "Voice and text available"
    },
    sat: {
      id: "sat",
      name: "ᱥᱟᱱᱛᱟᱲᱤ / संताली",
      english: "Santali",
      short: "SAT",
      speech: "hi-IN",
      status: "draft",
      note: "Draft translations — voice uses Hindi model"
    }
  };

  function currentLang() {
    try {
      if (window.Johar && Johar.store && Johar.store.S && Johar.store.S.settings && Johar.store.S.settings.lang) {
        return Johar.store.S.settings.lang;
      }
    } catch (e) { /* ignore */ }
    return "hi";
  }

  function t(key, vars) {
    var lang = currentLang();
    var s = dicts[lang] ? dicts[lang][key] : null;
    if (s == null || s === "") s = hi[key];
    if (s == null || s === "") s = en[key];
    if (s == null) {
      if (window.console) console.warn("[i18n] missing key:", key);
      s = key;
    }
    if (vars) {
      s = String(s).replace(/\{(\w+)\}/g, function (m, k) {
        return vars[k] != null ? vars[k] : m;
      });
    }
    return s;
  }

  function coverage(lang) {
    var baseKeys = Object.keys(hi);
    var d = dicts[lang] || {};
    var have = 0;
    for (var i = 0; i < baseKeys.length; i++) {
      var v = d[baseKeys[i]];
      if (typeof v === "string" && v.trim()) have++;
    }
    return Math.round((have / baseKeys.length) * 100);
  }

  function langName(code) {
    return (LANGS[code] && LANGS[code].english) || code;
  }

  /** Pick a localised field from a {hi,en,sat} object with documented fallback. */
  function pick(obj, lang) {
    if (!obj) return { text: "", fallback: false };
    lang = lang || currentLang();
    var chain = lang === "sat" ? ["sat", "hi", "en"] : [lang, "en", "hi"];
    for (var i = 0; i < chain.length; i++) {
      var v = obj[chain[i]];
      if (typeof v === "string" && v.trim()) {
        return { text: v, fallback: chain[i] !== lang };
      }
      if (Array.isArray(v) && v.length) {
        return { text: v, fallback: chain[i] !== lang };
      }
    }
    return { text: "", fallback: false };
  }

  window.Johar = window.Johar || {};
  Johar.i18n = { dicts: dicts, LANGS: LANGS, t: t, coverage: coverage, langName: langName, pick: pick, currentLang: currentLang };
  Johar.t = t;
})();
