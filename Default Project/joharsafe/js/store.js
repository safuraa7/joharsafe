/* JoharSafe — local-first data store (demonstration prototype).
   Everything is kept in this browser's localStorage. No server, no upload. */
(function () {
  "use strict";

  var KEY = "joharsafe.v1";

  function nowISO() {
    return new Date().toISOString();
  }

  function defaults() {
    var t = Date.now();
    function ago(mins) {
      return new Date(t - mins * 60000).toISOString();
    }
    return {
      version: 1,
      onboarded: false,
      consentedAt: null,
      settings: {
        lang: "hi",
        voiceRate: 0.95,
        captions: true,
        largeText: false,
        highContrast: false,
        haptics: true,
        autoSpeak: true,
        storeTranscripts: false,
        storeProgress: true
      },
      consent: {
        accepted: false,
        at: null,
        storeProgress: true,
        storeTranscripts: false
      },
      session: {
        role: "guest",
        orgId: "",
        since: null
      },
      profile: {
        name: "",
        industry: "",
        role: "",
        site: ""
      },
      progress: {},
      certificates: [],
      attempts: [],
      threshold: 70,
      sync: {
        lastSync: null,
        conflict: null
      },
      /* Illustrative demo log entries; marked as such in the UI. */
      audit: [
        { at: ago(52), action: "demo.note", detail: "Illustrative sample entry — not a real worker action" },
        { at: ago(180), action: "demo.note", detail: "Illustrative sample entry — local demo dataset" },
        { at: ago(1440), action: "demo.note", detail: "Demo session created on this device" }
      ]
    };
  }

  function merge(base, saved) {
    if (!saved || typeof saved !== "object") return base;
    var out = base;
    Object.keys(base).forEach(function (k) {
      if (saved[k] === undefined) return;
      if (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]) && saved[k] && typeof saved[k] === "object" && !Array.isArray(saved[k])) {
        out[k] = merge(base[k], saved[k]);
      } else {
        out[k] = saved[k];
      }
    });
    return out;
  }

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return defaults();
      return merge(defaults(), JSON.parse(raw));
    } catch (e) {
      return defaults();
    }
  }

  var S = read();

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(S));
      return true;
    } catch (e) {
      return false;
    }
  }

  function set(fn) {
    fn(S);
    save();
    return S;
  }

  function log(action, detail) {
    S.audit.unshift({ at: nowISO(), action: action, detail: detail || "", illustrative: false });
    if (S.audit.length > 200) S.audit.length = 200;
    save();
  }

  function uid(prefix) {
    var rnd = Math.random().toString(36).slice(2, 7).toUpperCase();
    return (prefix || "ID") + "-" + Date.now().toString(36).toUpperCase() + "-" + rnd;
  }

  function moduleProgress(id) {
    if (!S.progress[id]) {
      S.progress[id] = {
        attempts: 0,
        first: null,
        best: null,
        lastScore: null,
        lastAt: null,
        completed: false,
        certId: null,
        viaVoice: false
      };
    }
    return S.progress[id];
  }

  function modulesDone() {
    return Object.keys(S.progress).filter(function (k) {
      return S.progress[k] && S.progress[k].completed;
    }).length;
  }

  function avgScore() {
    var ids = Object.keys(S.progress).filter(function (k) {
      return S.progress[k] && S.progress[k].lastScore != null;
    });
    if (!ids.length) return null;
    var sum = 0;
    ids.forEach(function (k) { sum += S.progress[k].lastScore; });
    return Math.round(sum / ids.length);
  }

  function pendingCount() {
    var n = 0;
    S.attempts.forEach(function (a) { if (!a.synced) n++; });
    return n + (S.sync.conflict ? 1 : 0);
  }

  /**
   * Record an assessment attempt.
   * Only the first attempt of a module counts for completion; later attempts
   * are practice but still update the best score.
   */
  function recordAttempt(module, score, results, opts) {
    opts = opts || {};
    var passed = score >= S.threshold;

    var comp = {};
    results.forEach(function (r) {
      if (!comp[r.competency]) comp[r.competency] = { earned: 0, total: 0 };
      comp[r.competency].total += 1;
      comp[r.competency].earned += r.earned;
    });

    var storedResults = results.map(function (r) {
      var o = {
        qid: r.qid,
        competency: r.competency,
        verdict: r.verdict,
        earned: r.earned,
        source: r.source,
        hintUsed: !!r.hintUsed
      };
      if (S.consent.storeTranscripts && r.answerText) o.answerText = r.answerText;
      return o;
    });

    var rec = {
      id: uid("ATT"),
      moduleId: module.id,
      date: nowISO(),
      score: score,
      passed: passed,
      threshold: S.threshold,
      viaVoice: !!opts.viaVoice,
      competency: comp,
      results: storedResults,
      synced: false
    };

    /* Read-only mode: return an unsaved record and leave progress untouched. */
    if (!S.consent.storeProgress) {
      rec.saved = false;
      return rec;
    }

    var p = moduleProgress(module.id);
    p.attempts += 1;
    if (p.first == null) p.first = score;
    if (p.best == null || score > p.best) p.best = score;
    p.lastScore = score;
    p.lastAt = nowISO();
    p.completed = p.completed || passed;
    if (opts.viaVoice) p.viaVoice = true;

    S.attempts.unshift(rec);
    if (S.attempts.length > 100) S.attempts.length = 100;
    save();
    log("assessment.saved", module.id + " · " + score + "%");
    return rec;
  }

  function issueCertificate(module, score, name) {
    if (!S.consent.storeProgress) return null;
    var lang = S.settings.lang;
    var title = (Johar.i18n && module.title) ? Johar.i18n.pick(module.title).text : module.id;
    var id = "JS-DEMO-" + module.id.toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    var date = nowISO();
    var verify = [
      "JOHARSAFE DEMO CERTIFICATE — NOT VALID FOR EMPLOYMENT OR LEGAL COMPLIANCE",
      "Certificate ID: " + id,
      "Worker: " + (name || S.profile.name || "Guest"),
      "Module: " + title + " (" + module.id + ")",
      "Score: " + score + "% (demo pass mark " + S.threshold + "%)",
      "Issued: " + date.slice(0, 10),
      "Language: " + lang,
      "This is a prototype demonstration record. It is not a certification, licence, identity check or compliance document."
    ].join("\n");

    var cert = {
      id: id,
      moduleId: module.id,
      moduleTitle: title,
      name: name || S.profile.name || "Guest",
      score: score,
      date: date,
      lang: lang,
      verify: verify
    };
    S.certificates.unshift(cert);
    if (S.certificates.length > 40) S.certificates.length = 40;
    var p = moduleProgress(module.id);
    p.certId = id;
    save();
    log("certificate.issued", id + " · " + module.id);
    return cert;
  }

  function findCert(id) {
    for (var i = 0; i < S.certificates.length; i++) {
      if (S.certificates[i].id === id) return S.certificates[i];
    }
    return null;
  }

  function latestCertFor(moduleId) {
    for (var i = 0; i < S.certificates.length; i++) {
      if (S.certificates[i].moduleId === moduleId) return S.certificates[i];
    }
    return null;
  }

  function syncNow() {
    var n = 0;
    S.attempts.forEach(function (a) {
      if (!a.synced) { a.synced = true; n++; }
    });
    S.sync.lastSync = nowISO();
    save();
    log("sync.completed", n + " record(s) marked synced in demo");
    return n;
  }

  function simulateConflict() {
    S.sync.conflict = {
      at: nowISO(),
      worker: "Salkhan Murmu",
      record: "Machinery Safety score",
      local: 64,
      server: 71
    };
    save();
    log("sync.conflict", "Simulated conflict for demonstration");
    return S.sync.conflict;
  }

  function resolveConflict(keep) {
    var c = S.sync.conflict;
    if (!c) return null;
    S.sync.conflict = null;
    save();
    log("sync.conflict.resolved", keep === "server" ? "Kept server version" : "Kept device version");
    return c;
  }

  function reset() {
    try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    S = defaults();
    if (window.Johar && Johar.store) Johar.store.S = S;
    save();
    return S;
  }

  function exportJSON() {
    return JSON.stringify({
      app: "JoharSafe demo",
      exportedAt: nowISO(),
      note: "Local demonstration data. No audio is stored. Not an official training record.",
      state: S
    }, null, 2);
  }

  window.Johar = window.Johar || {};
  Johar.store = {
    KEY: KEY,
    S: S,
    get state() { return S; },
    save: save,
    set: set,
    log: log,
    uid: uid,
    moduleProgress: moduleProgress,
    modulesDone: modulesDone,
    avgScore: avgScore,
    pendingCount: pendingCount,
    recordAttempt: recordAttempt,
    issueCertificate: issueCertificate,
    findCert: findCert,
    latestCertFor: latestCertFor,
    syncNow: syncNow,
    simulateConflict: simulateConflict,
    resolveConflict: resolveConflict,
    reset: reset,
    exportJSON: exportJSON,
    defaults: defaults
  };
})();
