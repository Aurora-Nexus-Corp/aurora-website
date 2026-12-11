// Credential & Reader Compatibility - page UI (PROTOTYPE)
// Renders CredentialCompat results. All text is set with textContent; no innerHTML.
(function () {
  'use strict';

  var data = window.CredentialData;
  var compat = window.CredentialCompat;
  if (!data || !compat) return;

  var STATUS_BADGE = { yes: 'an-badge--success', config: 'an-badge--primary', csn: 'an-badge--warning', verify: 'an-badge--outline', no: 'an-badge--error' };
  var RISK_BADGE = { critical: 'an-badge--error', high: 'an-badge--warning', moderate: 'an-badge--outline', low: 'an-badge--success' };
  var ALERT = { error: 'an-alert--error', warning: 'an-alert--warning', info: 'an-alert--info' };
  var DEFAULTS = {
    mode: 'check',
    c: 'hid-prox', r: 'signo-reader',
    cc: 'hid-prox', cr: 'hid-prox-reader', tc: 'seos', tr: 'signo-reader'
  };

  // ---------- DOM helpers ----------
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  function badge(text, variant) { return el('span', 'an-badge ' + variant, text); }
  function alertBox(level, text) {
    var box = el('div', 'an-alert ' + (ALERT[level] || ALERT.info));
    box.appendChild(el('div', null, text));
    return box;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  function fillSelect(select, list) {
    var groups = {};
    list.forEach(function (item) {
      if (!groups[item.group]) {
        groups[item.group] = el('optgroup');
        groups[item.group].label = item.group;
        select.appendChild(groups[item.group]);
      }
      var opt = el('option', null, item.name);
      opt.value = item.id;
      groups[item.group].appendChild(opt);
    });
  }
  function validId(list, id, fallback) {
    return list.some(function (x) { return x.id === id; }) ? id : fallback;
  }

  // ---------- Elements ----------
  var sel = {
    c: document.getElementById('check-credential'),
    r: document.getElementById('check-reader'),
    cc: document.getElementById('mig-current-credential'),
    cr: document.getElementById('mig-current-reader'),
    tc: document.getElementById('mig-target-credential'),
    tr: document.getElementById('mig-target-reader')
  };
  var checkOut = document.getElementById('check-result');
  var migrateOut = document.getElementById('migrate-result');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][data-mode]'));
  var mode = DEFAULTS.mode;

  Object.keys(sel).forEach(function (key) {
    var isCred = sel[key].getAttribute('data-role') === 'credential';
    fillSelect(sel[key], isCred ? data.credentials : data.readers);
  });

  // ---------- State <-> URL ----------
  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    mode = params.get('mode') === 'migrate' ? 'migrate' : 'check';
    Object.keys(sel).forEach(function (key) {
      var isCred = sel[key].getAttribute('data-role') === 'credential';
      sel[key].value = validId(isCred ? data.credentials : data.readers, params.get(key), DEFAULTS[key]);
    });
  }
  function writeUrl() {
    var params = new URLSearchParams();
    params.set('mode', mode);
    var keys = mode === 'check' ? ['c', 'r'] : ['cc', 'cr', 'tc', 'tr'];
    keys.forEach(function (k) { params.set(k, sel[k].value); });
    history.replaceState(null, '', window.location.pathname + '?' + params.toString());
  }

  function sourceNode(source) {
    if (!source.url) return document.createTextNode(source.label);
    var a = el('a', null, source.label);
    a.href = source.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  // ---------- Renderers ----------
  function riskBlock(riskKey, label) {
    var wrap = el('div', 'tool-risk');
    wrap.appendChild(el('span', 'tool-risk__label', label));
    if (!riskKey) {
      wrap.appendChild(badge('Not applicable', 'an-badge--outline'));
      return wrap;
    }
    var risk = data.riskLevels[riskKey];
    wrap.appendChild(badge(risk.label, RISK_BADGE[riskKey]));
    wrap.appendChild(el('span', 'tool-risk__summary', risk.summary));
    return wrap;
  }

  function renderCheck() {
    var res = compat.checkCompatibility(data, sel.c.value, sel.r.value);
    clear(checkOut);
    if (!res) return;

    var card = el('article', 'an-card tool-result-card');
    var head = el('div', 'tool-result__head');
    head.appendChild(badge(res.statusLabel, STATUS_BADGE[res.status]));
    head.appendChild(el('h2', 'tool-result__title', res.credential.name + ' on ' + res.reader.name));
    card.appendChild(head);
    if (res.status !== 'no') card.appendChild(riskBlock(res.effectiveRisk, 'Clone risk at this reader'));

    card.appendChild(el('h3', 'tool-section-title', 'How the reader sees this card'));
    var tableWrap = el('div', 'an-table-wrap');
    var table = el('table', 'an-table an-table--compact tool-table');
    var thead = el('thead');
    var hr = el('tr');
    ['Card technology', 'Reader support', 'Notes'].forEach(function (h) {
      var th = el('th', null, h); th.scope = 'col'; hr.appendChild(th);
    });
    thead.appendChild(hr); table.appendChild(thead);
    var tbody = el('tbody');
    res.matches.forEach(function (m) {
      var tr = el('tr');
      tr.appendChild(el('td', null, m.name));
      var td = el('td'); td.appendChild(badge(compat.STATUS_LABEL[m.status], STATUS_BADGE[m.status])); tr.appendChild(td);
      tr.appendChild(el('td', null, m.note || '-'));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody); tableWrap.appendChild(table); card.appendChild(tableWrap);

    if (res.warnings.length) {
      card.appendChild(el('h3', 'tool-section-title', 'Before you rely on this'));
      var wl = el('div', 'tool-stack');
      res.warnings.forEach(function (w) { wl.appendChild(alertBox(w.level, w.text)); });
      card.appendChild(wl);
    }

    if (res.checks.length) {
      card.appendChild(el('h3', 'tool-section-title', 'Also check'));
      var dl = el('dl', 'tool-checks');
      res.checks.forEach(function (c) { dl.appendChild(el('dt', null, c.title)); dl.appendChild(el('dd', null, c.text)); });
      card.appendChild(dl);
    }

    card.appendChild(el('h3', 'tool-section-title', 'About this credential'));
    card.appendChild(el('p', null, res.credential.notes));
    if (res.reader.examples) {
      card.appendChild(el('p', 'tool-muted', 'Reader family includes: ' + res.reader.examples + '.'));
    }
    var readerSources = (res.reader.sources || []).filter(function (k) { return data.sources[k]; });
    if (readerSources.length) {
      var src = el('p', 'tool-muted');
      src.appendChild(document.createTextNode('Reader sources: '));
      readerSources.forEach(function (k, i) {
        if (i) src.appendChild(document.createTextNode('; '));
        src.appendChild(sourceNode(data.sources[k]));
      });
      card.appendChild(src);
    }
    checkOut.appendChild(card);
  }

  function renderMigrate() {
    var plan = compat.planMigration(data, {
      currentCredential: sel.cc.value, currentReader: sel.cr.value,
      targetCredential: sel.tc.value, targetReader: sel.tr.value
    });
    clear(migrateOut);
    if (!plan) return;

    var card = el('article', 'an-card tool-result-card');
    var head = el('div', 'tool-result__head');
    var variant = plan.strategy === 'blocked' ? 'an-badge--error' : plan.strategy === 'none' ? 'an-badge--outline' : 'an-badge--primary';
    head.appendChild(badge(plan.strategy === 'blocked' ? 'Not possible as selected' : 'Recommended path', variant));
    head.appendChild(el('h2', 'tool-result__title', plan.title));
    card.appendChild(head);
    card.appendChild(el('p', 'tool-lead', plan.summary));

    if (plan.strategy !== 'none' && plan.strategy !== 'blocked') {
      var risks = el('div', 'tool-risk-compare');
      risks.appendChild(riskBlock(plan.current.effectiveRisk, 'Clone risk today'));
      risks.appendChild(riskBlock(plan.target.effectiveRisk, 'Clone risk after'));
      card.appendChild(risks);
    }

    if (plan.steps.length) {
      card.appendChild(el('h3', 'tool-section-title', 'Steps'));
      var ol = el('ol', 'tool-steps');
      plan.steps.forEach(function (s) {
        var li = el('li');
        li.appendChild(el('strong', null, s.title));
        li.appendChild(el('p', null, s.text));
        ol.appendChild(li);
      });
      card.appendChild(ol);
    }

    if (plan.notes.length) {
      card.appendChild(el('h3', 'tool-section-title', 'Things to know'));
      var nl = el('div', 'tool-stack');
      plan.notes.forEach(function (n) { nl.appendChild(alertBox(n.level, n.text)); });
      card.appendChild(nl);
    }

    if (plan.options.length) {
      card.appendChild(el('h3', 'tool-section-title', 'Options considered'));
      var ul = el('ul', 'tool-options');
      plan.options.forEach(function (o) {
        var li = el('li', o.id === plan.strategy ? 'is-recommended' : '');
        var top = el('div', 'tool-options__head');
        top.appendChild(el('strong', null, o.name));
        top.appendChild(badge(o.feasible ? 'Workable' : 'Not workable', o.feasible ? 'an-badge--success' : 'an-badge--outline'));
        li.appendChild(top);
        li.appendChild(el('p', null, o.reason));
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    card.appendChild(el('p', 'tool-muted', 'Every site is different. Confirm with the manufacturer datasheets and the access control panel vendor before quoting.'));
    migrateOut.appendChild(card);
  }

  function render() {
    if (mode === 'check') renderCheck(); else renderMigrate();
    writeUrl();
  }

  // ---------- Tabs ----------
  function setMode(next, focus) {
    mode = next;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-mode') === mode;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) tab.focus();
    });
    render();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { setMode(tab.getAttribute('data-mode')); });
    tab.addEventListener('keydown', function (e) {
      var idx = null;
      if (e.key === 'ArrowRight') idx = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') idx = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') idx = 0;
      else if (e.key === 'End') idx = tabs.length - 1;
      if (idx === null) return;
      e.preventDefault();
      setMode(tabs[idx].getAttribute('data-mode'), true);
    });
  });

  Object.keys(sel).forEach(function (k) { sel[k].addEventListener('change', render); });

  // ---------- Share / print ----------
  var copyBtn = document.getElementById('copy-link');
  var copyStatus = document.getElementById('copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var url = window.location.href;
      var done = function (msg) { copyStatus.textContent = msg; setTimeout(function () { copyStatus.textContent = ''; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { done('Link copied.'); }, function () { done('Copy failed. Use the address bar.'); });
      } else {
        done('Copy the link from the address bar.');
      }
    });
  }
  var printBtn = document.getElementById('print-result');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  // ---------- Method section ----------
  var legend = document.getElementById('risk-legend');
  Object.keys(data.riskLevels).forEach(function (k) {
    var li = el('li');
    li.appendChild(badge(data.riskLevels[k].label, RISK_BADGE[k]));
    li.appendChild(document.createTextNode(' ' + data.riskLevels[k].summary));
    legend.appendChild(li);
  });
  var sourceList = document.getElementById('source-list');
  Object.keys(data.sources).forEach(function (k) {
    var li = el('li');
    li.appendChild(sourceNode(data.sources[k]));
    sourceList.appendChild(li);
  });
  var versionEl = document.getElementById('data-version');
  if (versionEl) versionEl.textContent = 'Data version ' + data.version + '.';

  readUrl();
  setMode(mode);
})();
