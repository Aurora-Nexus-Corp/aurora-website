// Identify your reader - filter page and reader detail page.
// Text is set with textContent. Only the generated illustrations use innerHTML,
// and they are built from catalog values, not from user input.
(function () {
  'use strict';

  var catalog = window.ReaderCatalog;
  var art = window.ReaderArt;
  var data = window.CredentialData;
  if (!catalog || !art) return;

  var READERS = catalog.readers;

  var SHAPES = [
    { id: 'mullion', label: 'Narrow', hint: 'Fits on a door frame' },
    { id: 'wall', label: 'Standard', hint: 'About light-switch size' },
    { id: 'square', label: 'Square', hint: 'Roughly as wide as tall' },
    { id: 'large', label: 'Large', hint: 'Long-range or oversized' }
  ];
  var COLORS = [
    { id: 'black', label: 'Black' },
    { id: 'gray', label: 'Gray (any shade)' },
    { id: 'white', label: 'White' },
    { id: 'beige', label: 'Beige, cream, or ivory' },
    { id: 'silver', label: 'Silver or metal' }
  ];
  var LIGHTS = [
    { id: 'bar', label: 'A bar of light', hint: 'A thin strip that lights up' },
    { id: 'ring', label: 'A ring or circle of light' },
    { id: 'dots', label: 'A cluster of small dots' },
    { id: 'single', label: 'One small light' },
    { id: 'pair', label: 'Two small lights' },
    { id: 'three', label: 'Three small lights' }
  ];
  var FEATURES = [
    { id: 'keypad', label: 'Keypad' },
    { id: 'fingerprint', label: 'Fingerprint sensor' },
    { id: 'touchscreen', label: 'Touchscreen' },
    { id: 'camera', label: 'Camera' },
    { id: 'button', label: 'Call button' },
    { id: 'glass', label: 'Glass front' }
  ];
  var MAKER_SITE = {
    'HID Global': 'https://www.hidglobal.com',
    'Wavelynx': 'https://wavelynx.com',
    'STid': 'https://stid-security.com',
    'Farpointe Data': 'https://www.farpointedata.com',
    'Keri Systems': 'https://kerisys.com',
    'Schlage (Allegion)': 'https://commercial.schlage.com',
    'AWID': 'https://www.awid.com',
    'Verkada': 'https://www.verkada.com',
    'Avigilon Alta (Openpath)': 'https://www.avigilon.com',
    'Brivo': 'https://www.brivo.com',
    'LenelS2': 'https://www.lenels2.com',
    'Identiv': 'https://www.identiv.com',
    'Paxton': 'https://www.paxton-access.com',
    'Kantech': 'https://www.kantech.com',
    'Hirsch (Identiv)': 'https://www.hirschsecure.com',
    'ELATEC': 'https://www.elatec-rfid.com'
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

  function illustration(r, size) {
    var wrap = el('div', 'ra-figure' + (size ? ' ra-figure--' + size : ''));
    if (r.photo) {
      var img = el('img');
      img.src = '../' + r.photo;
      img.alt = r.name;
      img.loading = 'lazy';
      wrap.appendChild(img);
    } else {
      wrap.innerHTML = art.render(r);
    }
    return wrap;
  }

  function readerUrl(r) { return 'reader.html?id=' + encodeURIComponent(r.id); }

  // ---------------------------------------------------------------------------
  // Filter page
  // ---------------------------------------------------------------------------
  function initIdentify(root) {
    var state = { shape: [], color: [], light: [], feature: [], q: '' };

    var params = new URLSearchParams(window.location.search);
    ['shape', 'color', 'light', 'feature'].forEach(function (k) {
      var v = params.get(k);
      if (v) state[k] = v.split(',').filter(Boolean);
    });
    state.q = params.get('q') || '';

    var groups = root.querySelector('[data-ri-filters]');
    var resultsEl = root.querySelector('[data-ri-results]');
    var countEl = root.querySelector('[data-ri-count]');
    var clearBtn = root.querySelector('[data-ri-clear]');
    var qInput = root.querySelector('[data-ri-q]');
    var wordsEl = root.querySelector('[data-ri-words]');
    var buttons = [];

    function toggleGroup(key, title, items, iconFn) {
      var fs = el('fieldset', 'ri-group');
      fs.appendChild(el('legend', 'ri-group__title', title));
      var wrap = el('div', 'ri-options');
      items.forEach(function (it) {
        var b = el('button', 'an-toggle an-toggle--outline ri-option');
        b.type = 'button';
        b.setAttribute('aria-pressed', state[key].indexOf(it.id) !== -1 ? 'true' : 'false');
        if (iconFn) {
          var ic = el('span', 'ri-option__icon');
          ic.innerHTML = iconFn(it.id);
          b.appendChild(ic);
        }
        var txt = el('span', 'ri-option__text');
        txt.appendChild(el('span', null, it.label));
        if (it.hint) txt.appendChild(el('span', 'ri-option__hint', it.hint));
        b.appendChild(txt);
        b.addEventListener('click', function () {
          var i = state[key].indexOf(it.id);
          if (i === -1) state[key].push(it.id); else state[key].splice(i, 1);
          b.setAttribute('aria-pressed', i === -1 ? 'true' : 'false');
          update();
        });
        buttons.push({ key: key, id: it.id, node: b });
        wrap.appendChild(b);
      });
      fs.appendChild(wrap);
      return fs;
    }

    groups.appendChild(toggleGroup('shape', 'Shape and size', SHAPES, art.shapeIcon));
    groups.appendChild(toggleGroup('color', 'Color', COLORS, function (id) { return art.swatch(id); }));
    groups.appendChild(toggleGroup('light', 'Where is the light?', LIGHTS, art.ledIcon));
    groups.appendChild(toggleGroup('feature', 'Anything else on the front?', FEATURES, null));

    // Quick words drawn from the catalog's printed markings.
    // The most common words show first; the rest sit behind a toggle.
    var words = {};
    READERS.forEach(function (r) { (r.markings || []).forEach(function (m) { words[m] = (words[m] || 0) + 1; }); });
    var TOP = 12;
    var top = Object.keys(words).sort(function (a, b) { return words[b] - words[a] || a.localeCompare(b); }).slice(0, TOP);
    var ordered = top.slice().sort(function (a, b) { return a.localeCompare(b); })
      .concat(Object.keys(words).filter(function (w) { return top.indexOf(w) === -1; }).sort(function (a, b) { return a.localeCompare(b); }));
    var extra = [];
    ordered.forEach(function (w, i) {
      var b = el('button', 'an-badge an-badge--outline ri-word', w);
      b.type = 'button';
      if (i >= TOP) { b.hidden = true; extra.push(b); }
      b.addEventListener('click', function () {
        qInput.value = w;
        state.q = w;
        update();
      });
      wordsEl.appendChild(b);
    });
    if (extra.length) {
      var more = el('button', 'an-btn an-btn--ghost an-btn--sm ri-more', 'Show all ' + ordered.length);
      more.type = 'button';
      more.setAttribute('aria-expanded', 'false');
      more.addEventListener('click', function () {
        var open = more.getAttribute('aria-expanded') !== 'true';
        extra.forEach(function (x) { x.hidden = !open; });
        more.setAttribute('aria-expanded', open ? 'true' : 'false');
        more.textContent = open ? 'Show fewer' : 'Show all ' + ordered.length;
      });
      wordsEl.appendChild(more);
    }

    qInput.value = state.q;
    qInput.addEventListener('input', function () { state.q = qInput.value; update(); });

    clearBtn.addEventListener('click', function () {
      state = { shape: [], color: [], light: [], feature: [], q: '' };
      qInput.value = '';
      buttons.forEach(function (b) { b.node.setAttribute('aria-pressed', 'false'); });
      update();
    });

    // A reader passes a group when the group is empty, when the reader's value is
    // unknown (null), or when the reader matches any selected option.
    function passes(r) {
      if (state.shape.length && r.shape && state.shape.indexOf(r.shape) === -1) return false;
      if (state.color.length && r.colors && r.colors.length) {
        var ok = state.color.some(function (c) {
          var def = byId(COLORS, c);
          return r.colors.indexOf(c) !== -1;
        });
        if (!ok) return false;
      }
      if (state.light.length && r.led && state.light.indexOf(r.led) === -1) {
        if (!(r.ledAlt && r.ledAlt.some(function (l) { return state.light.indexOf(l) !== -1; }))) return false;
      }
      if (state.feature.length) {
        var f = r.features || [];
        if (!state.feature.every(function (x) { return f.indexOf(x) !== -1; })) return false;
      }
      if (state.q.trim()) {
        var hay = norm([r.name, r.maker, r.models, (r.markings || []).join(' '), r.aliases || '', oemText(r)].join(' '));
        hay = hay + ' ' + hay.replace(/ /g, '');
        var tokens = norm(state.q).split(' ').filter(Boolean);
        if (!tokens.every(function (t) { return hay.indexOf(t) !== -1; })) return false;
      }
      return true;
    }

    function writeUrl() {
      var p = new URLSearchParams();
      ['shape', 'color', 'light', 'feature'].forEach(function (k) { if (state[k].length) p.set(k, state[k].join(',')); });
      if (state.q.trim()) p.set('q', state.q.trim());
      var qs = p.toString();
      history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
    }

    // Count how many selected groups the reader matches on confirmed data. A
    // reader that only passes because a detail is unconfirmed is a possible match.
    function unconfirmed(r) {
      var n = 0;
      if (state.color.length && !(r.colors && r.colors.length)) n++;
      if (state.light.length && !r.led) n++;
      return n;
    }

    function card(r) {
      var a = el('a', 'an-card ri-card');
      a.href = readerUrl(r);
      a.appendChild(illustration(r));
      var body = el('div', 'ri-card__body');
      body.appendChild(el('span', 'ri-card__maker', r.maker));
      body.appendChild(el('strong', 'ri-card__name', r.name));
      if (r.models) body.appendChild(el('span', 'ri-card__models', r.models));
      if (r.oem && r.oem.madeBy) body.appendChild(el('span', 'ri-card__models', 'Made by ' + r.oem.madeBy));
      if (r.status === 'discontinued') body.appendChild(el('span', 'an-badge an-badge--muted an-badge--subtle an-badge--sm', 'Discontinued'));
      if (r.status === 'eol') body.appendChild(el('span', 'an-badge an-badge--warning an-badge--subtle an-badge--sm', 'End of life 2026'));
      a.appendChild(body);
      return a;
    }

    function update() {
      var list = READERS.filter(passes);
      var sure = list.filter(function (r) { return !unconfirmed(r); });
      var maybe = list.filter(function (r) { return unconfirmed(r); });
      var active = state.shape.length + state.color.length + state.light.length + state.feature.length + (state.q.trim() ? 1 : 0);
      if (!active) countEl.textContent = 'Showing all ' + READERS.length + ' readers';
      else if (maybe.length) countEl.textContent = sure.length + ' match, ' + maybe.length + ' more possible';
      else countEl.textContent = sure.length + ' of ' + READERS.length + ' readers match';
      clearBtn.hidden = !active;
      clear(resultsEl);
      if (!list.length) {
        var empty = el('div', 'ri-empty');
        empty.appendChild(el('p', null, 'No readers match all of those details. Try removing one, especially color or light, which can be hard to judge on an older or dirty reader.'));
        resultsEl.appendChild(empty);
      }
      sure.forEach(function (r) { resultsEl.appendChild(card(r)); });
      if (maybe.length) {
        var head = el('div', 'ri-section-title');
        head.appendChild(el('strong', null, 'Possible matches'));
        head.appendChild(el('span', null, 'These match everything else, but we have not confirmed their ' +
          (state.color.length && state.light.length ? 'color or light' : state.color.length ? 'color' : 'light') + ' yet.'));
        resultsEl.appendChild(head);
        maybe.forEach(function (r) { resultsEl.appendChild(card(r)); });
      }
      writeUrl();
    }

    update();
  }

  // ---------------------------------------------------------------------------
  // Detail page
  // ---------------------------------------------------------------------------
  var STATUS_TEXT = { yes: 'Reads as shipped', config: 'When enabled or ordered', csn: 'Serial number only' };
  var STATUS_BADGE = { yes: 'an-badge--success', config: 'an-badge--primary', csn: 'an-badge--warning' };
  var RISK_BADGE = { critical: 'an-badge--error', high: 'an-badge--warning', moderate: 'an-badge--outline', low: 'an-badge--success' };

  function readList(cr) {
    var rows = [];
    Object.keys(cr.support).forEach(function (t) {
      var s = cr.support[t].s;
      if (s === 'yes' || s === 'config' || s === 'csn') rows.push({ tech: t, s: s, n: cr.support[t].n || '' });
    });
    var order = { yes: 0, config: 1, csn: 2 };
    rows.sort(function (a, b) {
      return (order[a.s] - order[b.s]) ||
        (data.riskLevels[data.technologies[b.tech].risk].rank - data.riskLevels[data.technologies[a.tech].risk].rank);
    });
    return rows;
  }

  function verdict(rows) {
    var secure = rows.filter(function (x) { return x.s !== 'csn' && data.technologies[x.tech].risk !== 'critical' && data.technologies[x.tech].risk !== 'high'; });
    var weakShipped = rows.filter(function (x) { return x.s === 'yes' && (data.technologies[x.tech].risk === 'critical' || data.technologies[x.tech].risk === 'high'); });
    var weakAny = rows.filter(function (x) { return data.technologies[x.tech].risk === 'critical' || data.technologies[x.tech].risk === 'high'; });
    if (!rows.length) {
      return { level: 'info', title: 'Not enough information', text: 'We have not confirmed which technologies this reader reads. Check the datasheet.' };
    }
    if (!secure.length) {
      return { level: 'error', title: 'Not secure', text: 'Every technology this reader can read is easy to copy. Plan to replace it, and the badges it reads, with modern smart card or mobile technology.' };
    }
    if (weakShipped.length) {
      return { level: 'warning', title: 'Can be secure, but not as shipped', text: 'It can read modern secure credentials, but it also reads technologies that are easy to copy. It is only as secure as the weakest badge it accepts, so turn off the older technologies once no one depends on them.' };
    }
    if (weakAny.length) {
      return { level: 'success', title: 'Capable of secure operation', text: 'It reads modern secure credentials. It can also be set to read some easy-to-copy cards, or only their serial numbers; keep that off unless a migration requires it.' };
    }
    return { level: 'success', title: 'Capable of secure operation', text: 'It reads modern secure credentials when correctly configured with keys you control or trust.' };
  }

  var ALERT = { error: 'an-alert--error', warning: 'an-alert--warning', success: 'an-alert--success', info: 'an-alert--info' };
  var GENERIC = { 'open-smart-reader': '13.56 MHz smart card readers', 'other-prox-reader': '125 kHz proximity readers' };
  var OSDP_TEXT = { yes: 'Supports OSDP.', config: 'Supports OSDP on some models or when configured.', verify: 'OSDP support not confirmed. Check the datasheet.', no: 'Does not support OSDP.' };

  function labelFor(list, id) { var x = byId(list, id); return x ? x.label : id; }

  // OEM: a reader sold under one brand but made by another company. The
  // catalog records it on the rebranded reader (oem.madeBy, oem.madeById) and
  // may list other brand names on the original (oem.soldAs).
  function oemText(r) {
    if (!r.oem) return '';
    return [r.oem.madeBy || '', (r.oem.soldAs || []).join(' '), rebrandsOf(r).map(function (x) { return x.maker + ' ' + x.name; }).join(' ')].join(' ');
  }
  function rebrandsOf(r) {
    return READERS.filter(function (x) { return x.oem && x.oem.madeById === r.id; });
  }
  function alsoSoldAs(r) {
    var out = [];
    rebrandsOf(r).forEach(function (x) { if (out.indexOf(x.name) === -1) out.push(x.name); });
    ((r.oem && r.oem.soldAs) || []).forEach(function (n) { if (out.indexOf(n) === -1) out.push(n); });
    return out;
  }
  function oemSection(root, r) {
    var base = r.oem && r.oem.madeById ? byId(READERS, r.oem.madeById) : null;
    var rebrands = rebrandsOf(r);
    if (!(r.oem && (r.oem.madeBy || r.oem.note)) && !rebrands.length) return;
    root.appendChild(el('h2', null, 'Who makes it'));
    if (r.oem && r.oem.madeBy) {
      root.appendChild(el('p', null, 'This reader carries the ' + r.maker + ' brand but is manufactured by ' + r.oem.madeBy + '. Readers built on the same hardware usually share the same card technologies and firmware family, so the ' + r.oem.madeBy + ' documentation is often the best reference for it.'));
    }
    if (r.oem && r.oem.note) root.appendChild(el('p', null, r.oem.note));
    if (base) {
      var p = el('p');
      p.appendChild(document.createTextNode('Based on: '));
      var a = el('a', null, base.name);
      a.href = readerUrl(base);
      p.appendChild(a);
      root.appendChild(p);
    }
    if (rebrands.length) {
      root.appendChild(el('p', null, 'Other companies sell this reader under their own brand:'));
      var ul = el('ul');
      rebrands.forEach(function (x) {
        var li = el('li');
        var a2 = el('a', null, x.name);
        a2.href = readerUrl(x);
        li.appendChild(a2);
        ul.appendChild(li);
      });
      root.appendChild(ul);
    }
  }

  function initDetail(root) {
    var id = new URLSearchParams(window.location.search).get('id');
    var r = byId(READERS, id);
    var titleEl = document.querySelector('[data-rd-title]');
    var leadEl = document.querySelector('[data-rd-lead]');
    var crumbEl = document.querySelector('[data-rd-crumb]');
    if (!r) {
      titleEl.textContent = 'Reader not found';
      leadEl.textContent = 'That reader is not in our catalog. Go back and try narrowing it down again.';
      return;
    }
    document.title = r.name + ' | Aurora Nexus';
    titleEl.textContent = r.name;
    leadEl.textContent = r.summary || '';
    crumbEl.textContent = r.name;

    var top = el('div', 'rd-top');
    var fig = el('figure', 'rd-figure');
    fig.appendChild(illustration(r, 'lg'));
    if (r.photo && r.photoSource) {
      var cap = el('figcaption', 'rd-photo-credit');
      cap.appendChild(document.createTextNode('Image: '));
      var pa = el('a', null, (r.photoCredit || r.maker));
      pa.href = r.photoSource;
      pa.target = '_blank';
      pa.rel = 'noopener';
      cap.appendChild(pa);
      fig.appendChild(cap);
    }
    top.appendChild(fig);
    var facts = el('div', 'rd-facts');
    var dl = el('dl', 'rd-dl');
    function fact(k, v) { if (!v) return; dl.appendChild(el('dt', null, k)); dl.appendChild(el('dd', null, v)); }
    fact('Brand', r.maker);
    fact('Made by', r.oem && r.oem.madeBy ? r.oem.madeBy : null);
    fact('Models', r.models);
    var soldAs = alsoSoldAs(r);
    fact('Also sold as', soldAs.length ? soldAs.join(', ') : null);
    fact('Status', r.status === 'discontinued' ? 'Discontinued. Still common in the field.' : r.status === 'eol' ? 'End of life December 31, 2026.' : null);
    fact('Shape', labelFor(SHAPES, r.shape) + (r.size ? ', ' + r.size : ''));
    fact('Colors', r.colors ? r.colors.map(function (c) { return { black: 'Black', gray: 'Gray', white: 'White', beige: 'Beige or cream', silver: 'Silver' }[c] || c; }).join(', ') : 'Not confirmed');
    fact('Light', r.ledNote || (r.led ? labelFor(LIGHTS, r.led) : 'Not confirmed'));

    facts.appendChild(dl);
    var href = r.url || MAKER_SITE[r.maker];
    if (href) {
      var link = el('a', 'an-btn an-btn--outline an-btn--sm', r.url ? 'Manufacturer product page' : r.maker + ' website');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener';
      facts.appendChild(link);
    }
    top.appendChild(facts);
    root.appendChild(top);

    oemSection(root, r);

    if (r.recognize && r.recognize.length) {
      root.appendChild(el('h2', null, 'How to recognize it'));
      var ul = el('ul');
      r.recognize.forEach(function (t) { ul.appendChild(el('li', null, t)); });
      root.appendChild(ul);
    }

    if (r.reads && r.reads.length) {
      root.appendChild(el('h2', null, 'What the manufacturer lists'));
      var rl = el('ul');
      r.reads.forEach(function (t) { rl.appendChild(el('li', null, t)); });
      root.appendChild(rl);
    }

    var configs = (r.compat || []).map(function (c) {
      var cr = data && byId(data.readers, c.id);
      return cr ? { cfg: c, reader: cr } : null;
    }).filter(Boolean);

    if (configs.length) {
      root.appendChild(el('h2', null, 'What it reads and is it secure?'));
      if (configs.length > 1) {
        root.appendChild(el('p', null, 'The same housing ships in more than one configuration, and the configuration decides what it can read. If you are not sure which you have, the part number on the label on the back of the reader tells you.'));
      }
      configs.forEach(function (item, idx) {
        var box;
        if (idx === 0) {
          box = el('section', 'rd-config');
          box.appendChild(el('h3', null, item.cfg.label || item.reader.name));
        } else {
          box = el('details', 'rd-config');
          box.appendChild(el('summary', null, item.cfg.label || item.reader.name));
        }
        if (GENERIC[item.reader.id]) {
          box.appendChild(el('p', 'rd-note', 'We do not have model-specific compatibility data for this reader yet. This is general guidance for ' + GENERIC[item.reader.id] + '. Confirm the details against the manufacturer\'s datasheet.'));
        }
        var rows = readList(item.reader);
        var v = verdict(rows);
        var alert = el('div', 'an-alert ' + ALERT[v.level]);
        var inner = el('div');
        inner.appendChild(el('strong', null, v.title + '. '));
        inner.appendChild(document.createTextNode(v.text));
        alert.appendChild(inner);
        box.appendChild(alert);

        if (rows.length) {
          var wrap = el('div', 'learn-table-wrap');
          var table = el('table', 'an-table learn-table');
          var thead = el('thead');
          var hr = el('tr');
          ['Technology', 'Support', 'Copy risk'].forEach(function (h) { var th = el('th', null, h); th.scope = 'col'; hr.appendChild(th); });
          thead.appendChild(hr);
          table.appendChild(thead);
          var tb = el('tbody');
          rows.forEach(function (x) {
            var tr = el('tr');
            var t = data.technologies[x.tech];
            var td1 = el('td');
            td1.appendChild(el('span', null, t.name));
            if (x.n) td1.appendChild(el('span', 'rd-note', x.n));
            tr.appendChild(td1);
            var td2 = el('td');
            td2.appendChild(el('span', 'an-badge an-badge--subtle ' + STATUS_BADGE[x.s], STATUS_TEXT[x.s]));
            tr.appendChild(td2);
            var td3 = el('td');
            var risk = x.s === 'csn' && data.riskLevels[t.risk].rank < data.riskLevels.high.rank ? 'high' : t.risk;
            td3.appendChild(el('span', 'an-badge an-badge--subtle ' + RISK_BADGE[risk], data.riskLevels[risk].label));
            tr.appendChild(td3);
            tb.appendChild(tr);
          });
          table.appendChild(tb);
          wrap.appendChild(table);
          box.appendChild(wrap);
        }
        var meta = el('p', 'rd-meta');
        meta.appendChild(document.createTextNode((OSDP_TEXT[item.reader.osdp] || '') + ' '));
        var check = el('a', null, 'Check a credential against this reader');
        check.href = '../credential-compatibility.html?mode=check&r=' + encodeURIComponent(item.reader.id);
        meta.appendChild(check);
        box.appendChild(meta);
        root.appendChild(box);
      });
    }

    if (r.notes) {
      root.appendChild(el('h2', null, 'Good to know'));
      root.appendChild(el('p', null, r.notes));
    }

    if (r.sources && r.sources.length) {
      root.appendChild(el('h2', null, 'Sources'));
      var sl = el('ul', 'learn-sources');
      r.sources.forEach(function (u) {
        var li = el('li');
        var short = u.replace(/^https?:\/\/(www\d?\.)?/, '');
        var a = el('a', null, short.length > 70 ? short.slice(0, 67) + '...' : short);
        a.href = u;
        a.target = '_blank';
        a.rel = 'noopener';
        li.appendChild(a);
        sl.appendChild(li);
      });
      root.appendChild(sl);
    }

    var related = function (x) { return (x.oem && x.oem.madeById === r.id) || (r.oem && r.oem.madeById === x.id); };
    var similar = READERS.filter(function (x) { return x.id !== r.id && related(x); })
      .concat(READERS.filter(function (x) { return x.id !== r.id && !related(x) && (x.family === r.family || (x.maker === r.maker && x.shape === r.shape)); }))
      .slice(0, 4);
    if (similar.length) {
      root.appendChild(el('h2', null, 'Looks similar'));
      var grid = el('div', 'ri-results ri-results--compact');
      similar.forEach(function (s) {
        var a = el('a', 'an-card ri-card');
        a.href = readerUrl(s);
        a.appendChild(illustration(s));
        var body = el('div', 'ri-card__body');
        body.appendChild(el('span', 'ri-card__maker', s.maker));
        body.appendChild(el('strong', 'ri-card__name', s.name));
        a.appendChild(body);
        grid.appendChild(a);
      });
      root.appendChild(grid);
    }
  }

  var idRoot = document.querySelector('[data-reader-identify]');
  if (idRoot) initIdentify(idRoot);
  var dRoot = document.querySelector('[data-reader-detail]');
  if (dRoot) initDetail(dRoot);
})();
