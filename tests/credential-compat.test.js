// Run with: node tests/credential-compat.test.js
'use strict';
var assert = require('assert');
var data = require('../js/tools/credential-data.js');
var compat = require('../js/tools/credential-compat.js');

var passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('ok   ' + name); }
  catch (e) { console.error('FAIL ' + name + '\n     ' + e.message); process.exitCode = 1; }
}
function check(c, r) { return compat.checkCompatibility(data, c, r); }
function plan(cc, cr, tc, tr) {
  return compat.planMigration(data, { currentCredential: cc, currentReader: cr, targetCredential: tc, targetReader: tr });
}

// ---- Data integrity ----
test('every credential technology is defined', function () {
  data.credentials.forEach(function (c) {
    c.techs.forEach(function (t) { assert.ok(data.technologies[t], c.id + ' uses unknown tech ' + t); });
  });
});
test('every reader support entry uses a known tech and status', function () {
  data.readers.forEach(function (r) {
    Object.keys(r.support).forEach(function (t) {
      assert.ok(data.technologies[t], r.id + ' lists unknown tech ' + t);
      assert.ok(['yes', 'config', 'csn', 'verify', 'no'].indexOf(r.support[t].s) !== -1, r.id + '/' + t + ' bad status');
      if (r.support[t].s !== 'no') {
        assert.ok(r.bands.indexOf(data.technologies[t].band) !== -1, r.id + ' claims ' + t + ' without a ' + data.technologies[t].band + ' radio');
      }
      if (r.support[t].s === 'config' || r.support[t].s === 'verify') {
        assert.ok(r.support[t].n, r.id + '/' + t + ' needs a note explaining the condition');
      }
    });
    assert.ok(['yes', 'config', 'verify', 'no'].indexOf(r.osdp) !== -1, r.id + ' bad osdp value');
    (r.sources || []).forEach(function (k) { assert.ok(data.sources[k], r.id + ' cites unknown source ' + k); });
  });
});
test('ids are unique', function () {
  [data.credentials, data.readers].forEach(function (list) {
    var seen = {};
    list.forEach(function (x) { assert.ok(!seen[x.id], 'duplicate id ' + x.id); seen[x.id] = true; });
  });
});
test('every credential x reader pair resolves without error', function () {
  data.credentials.forEach(function (c) {
    data.readers.forEach(function (r) {
      var res = check(c.id, r.id);
      assert.ok(res && res.statusLabel, c.id + ' x ' + r.id);
    });
  });
});
test('every migration combination resolves without error', function () {
  var n = 0;
  data.credentials.forEach(function (cc) { data.readers.forEach(function (cr) {
    data.credentials.forEach(function (tc) { data.readers.forEach(function (tr) {
      var p = plan(cc.id, cr.id, tc.id, tr.id);
      assert.ok(p && p.strategy, [cc.id, cr.id, tc.id, tr.id].join(' > '));
      p.steps.forEach(function (s) { assert.ok(s.text.indexOf('undefined') === -1, 'undefined in step text'); });
      n++;
    }); });
  }); });
  assert.ok(n > 1000);
});

// ---- Compatibility behavior ----
test('125 kHz card on 13.56 MHz-only reader is not compatible', function () {
  assert.strictEqual(check('hid-prox', 'iclass-legacy-reader').status, 'no');
});
test('HID Prox on HID prox reader works but flags critical risk', function () {
  var r = check('hid-prox', 'hid-prox-reader');
  assert.strictEqual(r.status, 'yes');
  assert.strictEqual(r.effectiveRisk, 'critical');
  assert.ok(r.warnings.some(function (w) { return w.level === 'error'; }));
});
test('Seos on Signo is compatible and low risk', function () {
  var r = check('seos-std', 'signo-reader');
  assert.strictEqual(r.status, 'yes');
  assert.strictEqual(r.effectiveRisk, 'low');
});
test('Seos on legacy iCLASS reader is not compatible', function () {
  assert.strictEqual(check('seos-std', 'iclass-legacy-reader').status, 'no');
});
test('dual-tech Prox + Seos on Signo warns about prox fallback and rates by weakest tech', function () {
  var r = check('combo-prox-seos', 'signo-reader');
  assert.strictEqual(r.effectiveRisk, 'critical');
  assert.ok(r.warnings.some(function (w) { return /only as hard to clone/.test(w.text); }));
});
test('Seos on iCLASS SE reader warns that legacy iCLASS is open by default', function () {
  var r = check('seos-std', 'iclass-se-reader');
  assert.ok(r.warnings.some(function (w) { return /accepts iCLASS \(standard keys\)/.test(w.text); }));
});
test('DESFire result warns about serial-number-only reads', function () {
  var r = check('desfire', 'open-smart-reader');
  assert.ok(r.warnings.some(function (w) { return /serial number/.test(w.text); }));
});
test('unconfirmed pair is reported as verify, never as compatible', function () {
  assert.strictEqual(check('em4100', 'hid-prox-reader').status, 'verify');
});

// ---- Migration behavior ----
test('prox to Seos on a 125 kHz-capable Signo is readers first', function () {
  var p = plan('hid-prox', 'hid-prox-reader', 'seos-std', 'signo-reader');
  assert.strictEqual(p.strategy, 'readers-first');
});
test('readers first on a configurable reader carries a condition note', function () {
  // Signo Elite reads prox only as "config", which still counts as readers-first feasible.
  var p = plan('hid-prox', 'hid-prox-reader', 'seos-elite', 'signo-elite-reader');
  assert.strictEqual(p.strategy, 'readers-first');
  assert.ok(p.notes.some(function (n) { return /depends on/.test(n.text); }));
});
test('bridge cards are used when the target reader cannot confirm prox support', function () {
  var p = plan('hid-prox', 'hid-prox-reader', 'seos-std', 'multiclass-se-reader');
  // multiCLASS SE (RP models) reads prox, so readers can go first.
  assert.strictEqual(p.strategy, 'readers-first');
  var p1 = plan('hid-prox', 'hid-prox-reader', 'seos-std', 'iclass-se-reader');
  // iCLASS SE R models have no 125 kHz radio, so Prox + Seos bridge cards go first.
  assert.strictEqual(p1.strategy, 'credentials-first');
  assert.ok(p1.steps.some(function (s) { return /HID Prox \+ Seos/.test(s.text); }));
  var p2 = plan('hid-prox', 'hid-prox-reader', 'desfire', 'open-smart-reader');
  // Open smart reader prox support is unconfirmed, so a DESFire bridge card is used.
  assert.strictEqual(p2.strategy, 'credentials-first');
  assert.ok(p2.steps.some(function (s) { return /HID Prox \+ DESFire/.test(s.text); }));
});
test('blocked, overlapping, and no-overlap migrations', function () {
  var p = plan('em4100', 'other-prox-reader', 'seos-std', 'iclass-legacy-reader');
  assert.strictEqual(p.strategy, 'blocked'); // legacy iCLASS reader cannot read Seos
  var p2 = plan('mifare-classic', 'open-smart-reader', 'seos-std', 'signo-reader');
  assert.ok(['readers-first', 'credentials-first'].indexOf(p2.strategy) !== -1);
  var p3 = plan('indala', 'other-prox-reader', 'iclass-legacy', 'iclass-legacy-reader');
  assert.strictEqual(p3.strategy, 'all-at-once');
});
test('same setup returns none', function () {
  assert.strictEqual(plan('seos-std', 'signo-reader', 'seos-std', 'signo-reader').strategy, 'none');
});
test('reader-only change warns that clone risk is unchanged', function () {
  var p = plan('hid-prox', 'hid-prox-reader', 'hid-prox', 'signo-reader');
  assert.strictEqual(p.strategy, 'readers-only');
  assert.ok(p.notes.some(function (n) { return /clone risk stays the same/.test(n.text); }));
});
test('credential-only change on readers that can be configured', function () {
  var p = plan('iclass-legacy', 'signo-reader', 'seos-std', 'signo-reader');
  assert.strictEqual(p.strategy, 'credentials-only');
});
test('downgrade target is flagged', function () {
  var p = plan('seos-std', 'signo-reader', 'hid-prox', 'hid-prox-reader');
  assert.ok(p.notes.some(function (n) { return /not lower risk/.test(n.text); }));
});

// ---- New data rules ----
test('serial-number-only read is compatible but at least high risk, with an error warning', function () {
  var r = check('desfire', 'verkada-reader');
  assert.strictEqual(r.status, 'csn');
  assert.strictEqual(r.effectiveRisk, 'high');
  assert.ok(r.warnings.some(function (w) { return w.level === 'error' && /only the serial number/.test(w.text); }));
  assert.ok(!r.checks.some(function (c) { return c.title === 'Keys'; }), 'no key check for serial-number reads');
});
test('reader without the radio is not compatible by rule', function () {
  var r = check('hid-prox', 'wavelynx-apex-ascent');
  assert.strictEqual(r.status, 'no');
  assert.ok(/no 125 kHz radio/.test(r.matches[0].note));
});
test('vendor-locked credentials do not cross ecosystems', function () {
  assert.strictEqual(check('mobile-verkada', 'signo-reader').status, 'no');
  assert.strictEqual(check('wallet-hid', 'wavelynx-apex-summit').status, 'no');
  assert.strictEqual(check('wallet-wavelynx', 'wavelynx-apex-summit').status, 'config');
});
test('unlisted open-standard pairing is unconfirmed, not assumed', function () {
  assert.strictEqual(check('pkoc-card', 'signo-reader').status, 'verify');
  assert.strictEqual(check('aliro', 'open-smart-reader').status, 'verify');
});
test('LEAF Universal on Wavelynx works out of the box and is low risk', function () {
  var r = check('leaf-universal', 'wavelynx-apex-summit');
  assert.strictEqual(r.status, 'yes');
  assert.strictEqual(r.effectiveRisk, 'low');
});
test('manufacturer-stated incompatibilities are respected', function () {
  assert.strictEqual(check('seos-std', 'wavelynx-apex-summit').status, 'no');
  assert.strictEqual(check('indala', 'verkada-reader').status, 'no');
  assert.strictEqual(check('iclass-elite', 'bluediamond-reader').status, 'no');
});
test('platform-locked readers add a platform check', function () {
  assert.ok(check('hid-prox', 'verkada-reader').checks.some(function (c) { return c.title === 'Platform'; }));
  assert.ok(!check('hid-prox', 'signo-reader').checks.some(function (c) { return c.title === 'Platform'; }));
});
test('migration from prox to LEAF on APEX Summit is readers first', function () {
  var p = plan('hid-prox', 'hid-prox-reader', 'leaf-universal', 'wavelynx-apex-summit');
  assert.strictEqual(p.strategy, 'readers-first');
  assert.strictEqual(p.target.effectiveRisk, 'low');
});

// ---- Keysets, profiles, and model variants ----
test('Elite credentials need an Elite-keyed reader and standard credentials need a standard one', function () {
  assert.strictEqual(check('seos-elite', 'signo-reader').status, 'no');
  assert.strictEqual(check('seos-elite', 'signo-elite-reader').status, 'config');
  assert.strictEqual(check('seos-std', 'signo-elite-reader').status, 'no');
  assert.strictEqual(check('iclass-se-elite', 'iclass-se-elite-reader').status, 'config');
  assert.strictEqual(check('iclass-se-std', 'iclass-se-elite-reader').status, 'no');
  assert.strictEqual(check('iclass-elite', 'iclass-legacy-elite-reader').status, 'config');
  assert.strictEqual(check('iclass-legacy', 'iclass-legacy-elite-reader').status, 'no');
});
test('Signo Seos-only configurations reject other technologies', function () {
  assert.strictEqual(check('seos-std', 'signo-seos-reader').status, 'yes');
  assert.strictEqual(check('iclass-legacy', 'signo-seos-reader').status, 'no');
  assert.strictEqual(check('hid-prox', 'signo-seos-reader').status, 'no');
  assert.strictEqual(check('iclass-se-elite', 'signo-elite-seos-reader').status, 'no');
  assert.strictEqual(check('seos-elite', 'signo-elite-seos-reader').status, 'config');
});
test('model variants differ where the hardware differs', function () {
  assert.strictEqual(check('hid-prox', 'iclass-se-reader').status, 'no');
  assert.strictEqual(check('hid-prox', 'multiclass-se-reader').status, 'yes');
  assert.strictEqual(check('hid-prox', 'signo-hf-reader').status, 'no');
  assert.strictEqual(check('mobile-schlage', 'schlage-mt-reader').status, 'no');
  assert.strictEqual(check('mobile-schlage', 'schlage-mtb-reader').status, 'yes');
  assert.strictEqual(check('wallet-verkada', 'verkada-ad34').status, 'yes');
  assert.strictEqual(check('wallet-verkada', 'verkada-reader').status, 'no');
  assert.strictEqual(check('hid-prox', 'farpointe-pyramid-reader').status, 'no');
  assert.strictEqual(check('hid-prox', 'farpointe-pyramid-h').status, 'yes');
  assert.strictEqual(check('hid-prox', 'wavelynx-ethos-hf').status, 'no');
});
test('DESFire EV1 is serial number only on Wavelynx while EV2 / EV3 reads securely', function () {
  assert.strictEqual(check('desfire-ev1', 'wavelynx-apex-ascent').status, 'csn');
  assert.strictEqual(check('desfire', 'wavelynx-apex-ascent').status, 'config');
});
test('credential names describe the technology, not the physical form', function () {
  data.credentials.forEach(function (c) {
    assert.ok(!/\b(card or fob|fob)\b/i.test(c.name), c.id + ': ' + c.name);
  });
});
test('readers carry model numbers for search', function () {
  function reader(id) { return data.readers.filter(function (r) { return r.id === id; })[0]; }
  assert.ok(/RP40/.test(reader('multiclass-se-reader').aliases));
  assert.ok(/MTB15/.test(reader('schlage-mtb-reader').aliases));
  assert.ok(/AD34/.test(reader('verkada-ad34').aliases));
  assert.ok(/20K/.test(reader('signo-reader').aliases));
});

console.log('\n' + passed + ' passed' + (process.exitCode ? ', some FAILED' : ''));
