/* IBM Cloud Work-Flow Station - interactive logic (no external dependencies) */
(function () {
  "use strict";

  var DATA = window.WORKFLOW_DATA;
  var STORAGE_KEY = "workflow_station_docs_v1";
  var DOC_FIELDS = ["id", "name", "department", "email", "subject", "location", "lecture_response", "lab_response"];
  var editingId = null;
  var docs = [];

  function $(id) { return document.getElementById(id); }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function setStatus(id, message, type) {
    var el = $(id);
    if (!el) return;
    el.textContent = message || "";
    el.className = "status" + (type ? " " + type : "");
  }

  /* ---------- Tabs ---------- */
  function showTab(name) {
    var views = document.querySelectorAll(".view");
    var tabs = document.querySelectorAll(".tab");
    for (var i = 0; i < views.length; i++) {
      views[i].classList.toggle("active", views[i].id === name);
    }
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.toggle("active", tabs[j].getAttribute("data-tab") === name);
    }
    if (window.scrollTo) window.scrollTo(0, 0);
  }

  var tabButtons = document.querySelectorAll("[data-tab]");
  for (var t = 0; t < tabButtons.length; t++) {
    tabButtons[t].addEventListener("click", function () {
      showTab(this.getAttribute("data-tab"));
    });
  }

  /* ---------- Overview ---------- */
  function renderOverview() {
    $("stats").innerHTML = DATA.stats.map(function (s) {
      return '<div class="stat"><div class="label">' + escapeHtml(s.label) +
        '</div><div class="value">' + escapeHtml(s.value) + "</div></div>";
    }).join("");

    $("takeaways").innerHTML = DATA.takeaways.map(function (x) {
      return "<li>" + escapeHtml(x) + "</li>";
    }).join("");

    $("security-notes").innerHTML = DATA.securityNotes.map(function (x) {
      return "<li>" + escapeHtml(x) + "</li>";
    }).join("");
  }

  /* ---------- Journal ---------- */
  function renderJournal() {
    var html = DATA.journal.map(function (entry) {
      var services = entry.services && entry.services.length
        ? '<div class="service-tags">' + entry.services.map(function (s) { return '<span class="badge">' + escapeHtml(s) + "</span>"; }).join("") + "</div>"
        : "";
      var links = entry.links && entry.links.length
        ? '<div class="journal-links">' + entry.links.filter(function (l) { return /^https:\/\//.test(l.url); }).map(function (l) {
            return '<a class="btn btn-ghost" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.label) + "</a>";
          }).join("") + "</div>"
        : "";
      var steps = entry.steps
        ? "<ol>" + entry.steps.map(function (s) { return "<li>" + escapeHtml(s) + "</li>"; }).join("") + "</ol>"
        : "";
      var commands = entry.commands.map(function (cmd) {
        return '<div class="card command-card"><div class="command-head"><h4>' + escapeHtml(cmd.name) +
          '</h4><button class="btn btn-ghost copy-cmd" type="button">Copy command</button></div>' +
          "<p class=\"muted\">" + escapeHtml(cmd.description) + "</p><pre>" +
          escapeHtml(cmd.code) + "</pre></div>";
      }).join("");
      var images = entry.images && entry.images.length
        ? "<h3>Process screenshots</h3><div class=\"shot-grid\">" + entry.images.map(function (im) {
            return '<figure class="shot"><a href="' + escapeHtml(im.src) + '" target="_blank" rel="noopener noreferrer">' +
              '<img src="' + escapeHtml(im.src) + '" alt="' + escapeHtml(im.caption) + '" loading="lazy"></a>' +
              "<figcaption>" + escapeHtml(im.caption) + "</figcaption></figure>";
          }).join("") + "</div>"
        : "";
      return '<div class="card journal-day" id="day-' + escapeHtml(entry.day.replace(/\s+/g, "-").toLowerCase()) + '"><span class="day-tag">' + escapeHtml(entry.day) + "</span>" +
        "<h2>" + escapeHtml(entry.title) + "</h2><p>" + escapeHtml(entry.summary) + "</p>" +
        services + links + steps + commands + images + "</div>";
    }).join("");
    $("journal-content").innerHTML = html + '<p id="journal-status" class="status" aria-live="polite"></p>';

    var copyButtons = document.querySelectorAll(".copy-cmd");
    for (var i = 0; i < copyButtons.length; i++) {
      copyButtons[i].addEventListener("click", function () {
        var pre = this.parentNode.parentNode.querySelector("pre");
        var text = pre ? pre.textContent : "";
        copyText(text, function (ok) {
          setStatus("journal-status", ok ? "Command copied to clipboard." : "Select and copy the command manually.", ok ? "ok" : "");
        });
      });
    }
  }

  /* ---------- Docker Guide ---------- */
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  function renderDockerGuide() {
    var container = $("docker-guide-content");
    var g = DATA.dockerGuide;
    if (!container || !g) return;

    function renderTable(t) {
      var head = "<tr>" + t.columns.map(function (c) { return "<th>" + escapeHtml(c) + "</th>"; }).join("") + "</tr>";
      var body = t.rows.map(function (row) {
        return "<tr>" + row.map(function (cell) { return "<td>" + escapeHtml(cell) + "</td>"; }).join("") + "</tr>";
      }).join("");
      return (t.title ? '<div class="table-title">' + escapeHtml(t.title) + "</div>" : "") +
        '<div class="table-wrap"><table class="dg-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></div>";
    }

    function renderNotes(notes) {
      if (!notes || !notes.length) return "";
      return notes.map(function (n) {
        return '<div class="note ' + (n.type === "warn" ? "warn" : "info") + '">' + escapeHtml(n.text) + "</div>";
      }).join("");
    }

    var flowHtml = '<div class="flow-bar">' + g.flow.map(function (step, idx) {
      return (idx > 0 ? '<span class="flow-arrow">&rarr;</span>' : "") + '<span class="flow-step">' + escapeHtml(step) + "</span>";
    }).join("") + "</div>";

    var subnav = '<div class="dg-subnav">' + g.parts.map(function (p) {
      return '<a href="#' + escapeHtml(p.id) + '" class="dg-jump">' + escapeHtml(p.tag) + "</a>";
    }).join("") + "</div>";

    var intro = '<div class="card guide-part" id="dg-top"><span class="day-tag">Complete Docker Guide</span>' +
      "<h2>" + escapeHtml(g.title) + "</h2><p>" + escapeHtml(g.summary) + "</p>" +
      flowHtml + subnav +
      renderTable(g.introTable) +
      renderNotes(g.notes) + "</div>";

    var partsHtml = g.parts.map(function (p) {
      var services = p.services && p.services.length
        ? '<div class="service-tags">' + p.services.map(function (s) { return '<span class="badge">' + escapeHtml(s) + "</span>"; }).join("") + "</div>"
        : "";
      var links = p.links && p.links.length
        ? '<div class="journal-links">' + p.links.filter(function (l) { return /^https:\/\//.test(l.url); }).map(function (l) {
            return '<a class="btn btn-ghost" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.label) + "</a>";
          }).join("") + "</div>"
        : "";
      var notes = renderNotes(p.notes);
      var tables = (p.tables || []).map(renderTable).join("");
      var steps = p.steps && p.steps.length
        ? "<h3>Step-by-step process</h3><ol>" + p.steps.map(function (s) { return "<li>" + escapeHtml(s) + "</li>"; }).join("") + "</ol>"
        : "";
      var codeBlocks = (p.codeBlocks || []).map(function (cmd, idx) {
        return '<div class="card command-card"><div class="command-head"><h4>' + escapeHtml(cmd.name) +
          '</h4><div><button class="btn btn-ghost copy-guide" type="button">Copy</button><span class="copy-msg" aria-live="polite"></span></div></div>' +
          (cmd.lang ? '<span class="badge">' + escapeHtml(cmd.lang) + "</span>" : "") +
          "<p class=\"muted\">" + escapeHtml(cmd.description || "") + "</p><pre><code>" +
          escapeHtml(cmd.code) + "</code></pre></div>";
      }).join("");
      var images = p.images && p.images.length
        ? "<h3>Screenshots &amp; proof</h3><div class=\"shot-grid\">" + p.images.map(function (im) {
            return '<figure class="shot"><a href="' + escapeHtml(im.src) + '" target="_blank" rel="noopener noreferrer">' +
              '<img src="' + escapeHtml(im.src) + '" alt="' + escapeHtml(im.caption) + '" loading="lazy"></a>' +
              "<figcaption>" + escapeHtml(im.caption) + "</figcaption></figure>";
          }).join("") + "</div>"
        : "";
      return '<div class="card guide-part" id="' + escapeHtml(p.id) + '"><span class="day-tag">' + escapeHtml(p.tag) + "</span>" +
        "<h2>" + escapeHtml(p.title) + "</h2><p>" + escapeHtml(p.summary) + "</p>" +
        services + links + notes + tables + steps + codeBlocks + images +
        '<p><a href="#dg-top" class="dg-jump" style="text-decoration:none;font-weight:bold;color:var(--blue);">&uarr; Back to guide top</a></p></div>';
    }).join("");

    container.innerHTML = intro + partsHtml;

    var jumpLinks = container.querySelectorAll(".dg-jump");
    for (var j = 0; j < jumpLinks.length; j++) {
      jumpLinks[j].addEventListener("click", function (event) {
        event.preventDefault();
        var href = this.getAttribute("href");
        var target = href && document.getElementById(href.slice(1));
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    var copyBtns = container.querySelectorAll(".copy-guide");
    for (var i = 0; i < copyBtns.length; i++) {
      copyBtns[i].addEventListener("click", function () {
        var btn = this;
        var card = btn.closest(".command-card");
        var pre = card ? card.querySelector("pre") : null;
        var msg = card ? card.querySelector(".copy-msg") : null;
        var text = pre ? pre.textContent : "";
        copyText(text, function (ok) {
          if (msg) msg.textContent = ok ? "Copied!" : "Select & copy manually";
          if (ok) {
            setTimeout(function () { msg.textContent = ""; }, 2500);
          }
        });
      });
    }
  }

  /* ---------- Documents (local demo + optional live Cloudant) ---------- */
  function loadDocs() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) { /* localStorage unavailable or invalid -> use sample */ }
    return [clone(DATA.sampleDocument)];
  }

  function saveDocs() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(docs)); } catch (e) { /* ignore */ }
  }

  function renderDocs() {
    var query = ($("doc-search").value || "").trim().toLowerCase();
    var filtered = docs.filter(function (doc) {
      if (!query) return true;
      return JSON.stringify(doc).toLowerCase().indexOf(query) !== -1;
    });
    $("doc-count").textContent = String(filtered.length);

    if (filtered.length === 0) {
      $("doc-list").innerHTML = '<p class="muted">No documents match your search.</p>';
      return;
    }

    $("doc-list").innerHTML = filtered.map(function (doc) {
      var key = doc._id || doc.id || "";
      return '<div class="doc-card">' +
        '<div class="doc-title">' + escapeHtml(doc.name || doc.id || "Untitled") + "</div>" +
        '<div class="doc-meta">id: ' + escapeHtml(doc.id || "") +
        " &middot; _id: " + escapeHtml(doc._id || "auto") +
        " &middot; subject: " + escapeHtml(doc.subject || "") + "</div>" +
        '<pre class="json">' + escapeHtml(JSON.stringify(doc, null, 2)) + "</pre>" +
        '<div class="doc-actions">' +
        '<button class="btn btn-ghost edit-doc" type="button" data-key="' + escapeHtml(key) + '">Edit</button>' +
        '<button class="btn btn-danger delete-doc" type="button" data-key="' + escapeHtml(key) + '">Delete</button>' +
        "</div></div>";
    }).join("");

    var editButtons = document.querySelectorAll(".edit-doc");
    for (var i = 0; i < editButtons.length; i++) {
      editButtons[i].addEventListener("click", function () {
        startEdit(this.getAttribute("data-key"));
      });
    }
    var deleteButtons = document.querySelectorAll(".delete-doc");
    for (var j = 0; j < deleteButtons.length; j++) {
      deleteButtons[j].addEventListener("click", function () {
        deleteDoc(this.getAttribute("data-key"));
      });
    }
  }

  function findIndexByKey(key) {
    for (var i = 0; i < docs.length; i++) {
      if ((docs[i]._id || docs[i].id || "") === key) return i;
    }
    return -1;
  }

  function resetForm() {
    editingId = null;
    $("doc-form").reset();
    $("form-title").textContent = "Add a document";
    $("save-doc").textContent = "Save document";
    $("cancel-edit").hidden = true;
  }

  function startEdit(key) {
    var idx = findIndexByKey(key);
    if (idx === -1) return;
    editingId = key;
    var doc = docs[idx];
    var form = $("doc-form");
    for (var i = 0; i < DOC_FIELDS.length; i++) {
      var field = DOC_FIELDS[i];
      if (form.elements[field]) form.elements[field].value = doc[field] || "";
    }
    $("form-title").textContent = "Edit document: " + (doc.name || doc.id || key);
    $("save-doc").textContent = "Update document";
    $("cancel-edit").hidden = false;
    setStatus("form-status", "", "");
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function deleteDoc(key) {
    var idx = findIndexByKey(key);
    if (idx === -1) return;
    docs.splice(idx, 1);
    saveDocs();
    if (editingId === key) resetForm();
    renderDocs();
    setStatus("form-status", "Document deleted locally.", "ok");
  }

  $("doc-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.target;
    var doc = {};
    for (var i = 0; i < DOC_FIELDS.length; i++) {
      var field = DOC_FIELDS[i];
      doc[field] = (form.elements[field].value || "").trim();
    }
    if (!doc.id || !doc.name) {
      setStatus("form-status", "id and name are required.", "err");
      return;
    }
    if (editingId !== null) {
      var idx = findIndexByKey(editingId);
      if (idx !== -1) {
        doc._id = docs[idx]._id || doc.id;
        doc._rev = docs[idx]._rev;
        docs[idx] = doc;
      }
      setStatus("form-status", "Document updated locally.", "ok");
    } else {
      doc._id = doc.id + "-" + Date.now().toString(16);
      doc._rev = "1-local";
      docs.unshift(doc);
      setStatus("form-status", "Document added locally.", "ok");
    }
    saveDocs();
    resetForm();
    renderDocs();
  });

  $("cancel-edit").addEventListener("click", function () {
    resetForm();
    setStatus("form-status", "", "");
  });

  $("doc-search").addEventListener("input", renderDocs);

  $("reset-demo").addEventListener("click", function () {
    docs = [clone(DATA.sampleDocument)];
    saveDocs();
    resetForm();
    renderDocs();
    setStatus("form-status", "Demo data restored to the harish_2004 sample document.", "ok");
  });

  $("export-json").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(docs, null, 2)], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "harish_2004.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
    setStatus("form-status", "Exported harish_2004.json", "ok");
  });

  $("load-live").addEventListener("click", function () {
    var url = ($("cloudant-url").value || "").trim().replace(/\/+$/, "");
    var key = ($("cloudant-key").value || "").trim();
    var db = ($("cloudant-db").value || "harish_2004").trim();
    if (!url || !key) {
      setStatus("live-status", "Enter your Cloudant service URL and API key first.", "err");
      return;
    }
    setStatus("live-status", "Connecting to IBM Cloudant...", "");
    fetch(url + "/" + encodeURIComponent(db) + "/_all_docs?include_docs=true", {
      method: "GET",
      headers: { Authorization: "Basic " + btoa("apikey:" + key) }
    }).then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status + " " + response.statusText);
      return response.json();
    }).then(function (payload) {
      var rows = payload.rows || [];
      var liveDocs = rows.map(function (row) { return row.doc; }).filter(Boolean);
      docs = liveDocs;
      resetForm();
      renderDocs();
      setStatus("live-status", "Loaded " + liveDocs.length + " live document(s) from " + db + ".", "ok");
    }).catch(function (err) {
      setStatus("live-status", "Could not load live data: " + err.message + " (check URL/key/CORS/network).", "err");
    });
  });

  /* ---------- Watson Voice Lab ---------- */
  var audioEl = null;

  function stopAudio() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (audioEl) {
      audioEl.pause();
      audioEl = null;
    }
  }

  $("stop-audio").addEventListener("click", function () {
    stopAudio();
    setStatus("tts-status", "Playback stopped.", "");
  });

  $("speak-local").addEventListener("click", function () {
    var text = ($("tts-text").value || "").trim();
    if (!text) { setStatus("tts-status", "Enter some text first.", "err"); return; }
    if (!window.speechSynthesis) {
      setStatus("tts-status", "Your browser does not support local speech synthesis. Use the Watson API option instead.", "err");
      return;
    }
    stopAudio();
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
    setStatus("tts-status", "Playing with browser speech synthesis.", "ok");
  });

  $("speak-watson").addEventListener("click", function () {
    var text = ($("tts-text").value || "").trim();
    var url = ($("watson-url").value || "").trim().replace(/\/+$/, "");
    var key = ($("watson-key").value || "").trim();
    if (!text) { setStatus("tts-status", "Enter some text first.", "err"); return; }
    if (!url || !key) {
      setStatus("tts-status", "Enter your Watson Text to Speech URL and API key first.", "err");
      return;
    }
    stopAudio();
    setStatus("tts-status", "Calling Watson Text to Speech...", "");
    fetch(url + "/v1/synthesize?voice=en-US_MichaelV3Voice", {
      method: "POST",
      headers: {
        Authorization: "Basic " + btoa("apikey:" + key),
        "Content-Type": "application/json",
        Accept: "audio/wav"
      },
      body: JSON.stringify({ text: text })
    }).then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status + " " + response.statusText);
      return response.blob();
    }).then(function (blob) {
      audioEl = new Audio(URL.createObjectURL(blob));
      audioEl.play();
      setStatus("tts-status", "Playing Watson audio response.", "ok");
    }).catch(function (err) {
      setStatus("tts-status", "Watson request failed: " + err.message + " (browser CORS may block direct calls; try curl).", "err");
    });
  });

  /* ---------- Self-Check ---------- */
  $("run-tests").addEventListener("click", function () {
    var results = [];
    function check(name, condition) {
      results.push({ name: name, pass: Boolean(condition) });
    }
    var sample = DATA.sampleDocument;
    check("Data loaded with 6 journal days", DATA.journal && DATA.journal.length === 6);
    check("Database name is harish_2004", DATA.profile.database === "harish_2004");
    check("Sample document parses as valid JSON", JSON.parse(JSON.stringify(sample)).id === "harish001");
    check("Cloudant _id and _rev present", Boolean(sample._id && sample._rev));
    check("Required profile fields present", DOC_FIELDS.every(function (f) { return Object.prototype.hasOwnProperty.call(sample, f); }));
    var journalImgs = [];
    DATA.journal.forEach(function (entry) { if (entry.images) journalImgs = journalImgs.concat(entry.images); });
    check("Journal uses 10 local process screenshots", journalImgs.length === 10 && journalImgs.every(function (im) { return /^screenshots\/process\//.test(im.src); }));
    var backup = clone(docs);
    docs = [clone(DATA.sampleDocument)];
    renderDocs();
    check("Document list renders with 1 document", $("doc-count").textContent === "1" && $("doc-list").innerHTML.indexOf("Harish_Tiwari") !== -1);
    $("doc-search").value = "dbms";
    renderDocs();
    check("Search filter works", $("doc-count").textContent === "1");
    $("doc-search").value = "no-match-xyz";
    renderDocs();
    check("Search returns empty state", $("doc-count").textContent === "0");
    $("doc-search").value = "";
    docs = backup;
    renderDocs();
    check("State restored after checks", docs.length === backup.length);

    $("test-results").innerHTML = results.map(function (r) {
      return '<li class="' + (r.pass ? "pass" : "fail") + '">' +
        (r.pass ? "PASS: " : "FAIL: ") + escapeHtml(r.name) + "</li>";
    }).join("");
    var failed = results.filter(function (r) { return !r.pass; }).length;
    setStatus("form-status", "", "");
    $("test-results").insertAdjacentHTML("afterbegin",
      '<li class="' + (failed ? "fail" : "pass") + '"><strong>' +
      (results.length - failed) + "/" + results.length + " checks passed</strong></li>");
  });

  /* ---------- Init ---------- */
  renderOverview();
  renderJournal();
  renderDockerGuide();
  docs = loadDocs();
  renderDocs();

  // Deep-link support: opening .../#dg-part-1 opens Docker Guide at that section;
  // .../#day-day-3 opens the Learning Journal at Day 3.
  (function () {
    var hash = (window.location.hash || "").slice(1);
    if (!hash) return;
    var target = document.getElementById(hash);
    if (!target) return;
    if (hash.indexOf("dg-") === 0) showTab("docker-guide");
    else if (hash.indexOf("day-day-") === 0) showTab("journal");
    setTimeout(function () {
      if (target.scrollIntoView) target.scrollIntoView({ block: "start" });
    }, 50);
  })();
})();
