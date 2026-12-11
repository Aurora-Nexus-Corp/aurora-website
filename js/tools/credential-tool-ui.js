// Credential & Reader Compatibility - page UI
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
    cc: 'hid-prox', cr: 'hid-prox-reader', tc: 'seos-std', tr: 'signo-reader'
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

  function validId(list, id, fallback) {
    return list.some(function (x) { return x.id === id; }) ? id : fallback;
  }

  // ---------- Searchable picker ----------
  // Custom combobox on the design system's an-combobox classes. It does not use
  // data-an-combobox, so the global handlers in aurora.min.js leave it alone.
  function normalize(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function Picker(root, list, onChange) {
    var input = root.querySelector('input');
    var listEl = root.querySelector('ul');
    var self = this;
    var items = list.map(function (item, i) {
      return {
        item: item,
        optionId: input.id + '-opt-' + i,
        own: normalize([item.name, item.examples, item.aliases].join(' ')),
        haystack: normalize([item.name, item.group, item.examples, item.aliases].join(' '))
      };
    });
    var visible = [];
    var active = -1;
    this.value = list[0].id;

    function labelFor(id) {
      var hit = list.filter(function (x) { return x.id === id; })[0];
      return hit ? hit.name : '';
    }

    function setActive(idx) {
      var opts = listEl.querySelectorAll('[role="option"]');
      if (active > -1 && opts[active]) opts[active].classList.remove('is-active');
      active = idx;
      if (idx > -1 && opts[idx]) {
        opts[idx].classList.add('is-active');
        input.setAttribute('aria-activedescendant', opts[idx].id);
        var top = opts[idx].offsetTop;
        var bottom = top + opts[idx].offsetHeight;
        if (top < listEl.scrollTop) listEl.scrollTop = top - 4;
        else if (bottom > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = bottom - listEl.clientHeight + 4;
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    }

    function build(query) {
      var tokens = normalize(query).split(' ').filter(Boolean);
      function matches(field) {
        return function (it) { return tokens.every(function (t) { return it[field].indexOf(t) !== -1; }); };
      }
      // Prefer matches on the item itself; fall back to group-name matches.
      visible = items.filter(matches('own'));
      if (!visible.length) visible = items.filter(matches('haystack'));
      clear(listEl);
      active = -1;
      if (!visible.length) {
        listEl.appendChild(el('li', 'an-combobox__empty', 'No matches. Try a manufacturer, technology, or model number.'));
        return;
      }
      var group = null;
      visible.forEach(function (it) {
        if (it.item.group !== group) {
          group = it.item.group;
          var gh = el('li', 'tool-picker__group', group);
          gh.setAttribute('role', 'presentation');
          listEl.appendChild(gh);
        }
        var li = el('li', 'an-combobox__option tool-picker__option');
        li.id = it.optionId;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(it.item.id === self.value));
        var text = el('span', 'tool-picker__text');
        text.appendChild(el('span', 'tool-picker__name', it.item.name));
        if (it.item.examples) text.appendChild(el('span', 'tool-picker__meta', it.item.examples));
        li.appendChild(text);
        li.addEventListener('mousedown', function (e) { e.preventDefault(); });
        li.addEventListener('click', function () { choose(it.item.id); });
        listEl.appendChild(li);
      });
    }

    function open(query) {
      build(query);
      listEl.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      var sel = -1;
      visible.forEach(function (it, i) { if (it.item.id === self.value) sel = i; });
      setActive(query ? (visible.length ? 0 : -1) : sel);
      if (!query && sel > -1) {
        var opt = document.getElementById(visible[sel].optionId);
        if (opt) listEl.scrollTop = Math.max(0, opt.offsetTop - listEl.clientHeight / 2);
      }
    }

    function close() {
      listEl.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
      input.value = labelFor(self.value);
    }

    function choose(id) {
      var changed = id !== self.value;
      self.value = id;
      close();
      if (changed) onChange();
    }

    this.set = function (id) { self.value = id; input.value = labelFor(id); };

    input.addEventListener('focus', function () { input.select(); open(''); });
    input.addEventListener('click', function () { if (listEl.hidden) open(''); });
    input.addEventListener('input', function () { open(input.value); });
    input.addEventListener('blur', function () { close(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (listEl.hidden) { open(''); return; }
        if (!visible.length) return;
        var next = e.key === 'ArrowDown' ? Math.min(active + 1, visible.length - 1) : Math.max(active - 1, 0);
        setActive(next);
      } else if (e.key === 'Enter') {
        if (!listEl.hidden && active > -1 && visible[active]) {
          e.preventDefault();
          choose(visible[active].item.id);
        }
      } else if (e.key === 'Escape') {
        if (!listEl.hidden) { e.preventDefault(); close(); input.select(); }
      } else if (e.key === 'Tab') {
        if (!listEl.hidden && input.value && active > -1 && visible[active] && normalize(input.value) !== normalize(labelFor(self.value))) {
          choose(visible[active].item.id);
        }
      }
    });
  }

  // ---------- Elements ----------
  var PICKER_IDS = {
    c: 'check-credential', r: 'check-reader',
    cc: 'mig-current-credential', cr: 'mig-current-reader',
    tc: 'mig-target-credential', tr: 'mig-target-reader'
  };
  var checkOut = document.getElementById('check-result');
  var migrateOut = document.getElementById('migrate-result');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][data-mode]'));
  var mode = DEFAULTS.mode;

  var sel = {};
  var listFor = {};
  Object.keys(PICKER_IDS).forEach(function (key) {
    var root = document.getElementById(PICKER_IDS[key]).closest('.tool-picker');
    listFor[key] = root.getAttribute('data-role') === 'credential' ? data.credentials : data.readers;
    sel[key] = new Picker(root, listFor[key], function () { render(); });
  });

  // ---------- State <-> URL ----------
  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    mode = params.get('mode') === 'migrate' ? 'migrate' : 'check';
    Object.keys(sel).forEach(function (key) {
      sel[key].set(validId(listFor[key], params.get(key), DEFAULTS[key]));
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
