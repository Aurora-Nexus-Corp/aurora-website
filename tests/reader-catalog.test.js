// Run with: node tests/reader-catalog.test.js
'use strict';
var assert = require('assert');
var data = require('../js/tools/credential-data.js');
var catalog = require('../js/tools/reader-catalog.js');
var art = require('../js/tools/reader-art.js');

var passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('ok   ' + name); }
  catch (e) { console.error('FAIL ' + name + '\n     ' + e.message); process.exitCode = 1; }
}

var SHAPES = ['mullion', 'wall', 'square', 'large'];
var COLORS = ['black', 'gray', 'white', 'beige', 'silver'];
var LIGHTS = ['bar', 'ring', 'dots', 'single', 'pair', 'three'];
var FEATURES = ['keypad', 'fingerprint', 'touchscreen', 'camera', 'button', 'glass'];
var STATUS = ['discontinued', 'eol'];
var readerIds = data.readers.map(function (r) { return r.id; });

test('reader ids are unique and URL-safe', function () {
  var seen = {};
  catalog.readers.forEach(function (r) {
    assert.ok(/^[a-z0-9-]+$/.test(r.id), r.id);
    assert.ok(!seen[r.id], 'duplicate ' + r.id);
    seen[r.id] = true;
  });
});
test('every reader has a name, maker, shape, and summary', function () {
  catalog.readers.forEach(function (r) {
    assert.ok(r.name && r.maker && r.summary, r.id);
    assert.ok(SHAPES.indexOf(r.shape) !== -1, r.id + ' shape ' + r.shape);
  });
});
test('appearance values come from the filter vocabularies', function () {
  catalog.readers.forEach(function (r) {
    (r.colors || []).forEach(function (c) { assert.ok(COLORS.indexOf(c) !== -1, r.id + ' color ' + c); });
    if (r.led) assert.ok(LIGHTS.indexOf(r.led) !== -1, r.id + ' led ' + r.led);
    (r.ledAlt || []).forEach(function (l) { assert.ok(LIGHTS.indexOf(l) !== -1, r.id + ' ledAlt ' + l); });
    (r.features || []).forEach(function (f) { assert.ok(FEATURES.indexOf(f) !== -1, r.id + ' feature ' + f); });
    if (r.status) assert.ok(STATUS.indexOf(r.status) !== -1, r.id + ' status ' + r.status);
  });
});
test('every reader links to compatibility configurations that exist, or lists what it reads', function () {
  catalog.readers.forEach(function (r) {
    assert.ok((r.compat && r.compat.length) || (r.reads && r.reads.length), r.id + ' has no compat and no reads');
    (r.compat || []).forEach(function (c) { assert.ok(readerIds.indexOf(c.id) !== -1, r.id + ' -> unknown ' + c.id); });
  });
});
test('links are https', function () {
  catalog.readers.forEach(function (r) {
    if (r.url) assert.ok(/^https:\/\//.test(r.url), r.id + ' url');
    (r.sources || []).forEach(function (s) { assert.ok(/^https:\/\//.test(s), r.id + ' source ' + s); });
  });
});
test('OEM records are well formed and sourced', function () {
  var ids = catalog.readers.map(function (r) { return r.id; });
  catalog.readers.forEach(function (r) {
    if (!r.oem) return;
    assert.ok(r.oem.madeBy || (r.oem.soldAs && r.oem.soldAs.length) || r.oem.note, r.id + ' empty oem');
    if (r.oem.madeById) {
      assert.ok(ids.indexOf(r.oem.madeById) !== -1, r.id + ' -> unknown madeById ' + r.oem.madeById);
      assert.notStrictEqual(r.oem.madeById, r.id, r.id + ' made by itself');
    }
    if (r.oem.madeBy) assert.notStrictEqual(r.oem.madeBy, r.maker, r.id + ' madeBy equals brand');
    assert.ok(r.sources && r.sources.length, r.id + ' OEM claim without sources');
  });
});
test('photos exist on disk and credit an https source page', function () {
  var fs = require('fs');
  var path = require('path');
  catalog.readers.forEach(function (r) {
    if (!r.photo) return;
    assert.strictEqual(r.photo, 'assets/readers/' + r.id + '.webp', r.id + ' photo path');
    assert.ok(fs.existsSync(path.join(__dirname, '..', r.photo)), r.id + ' photo file missing');
    assert.ok(/^https:\/\//.test(r.photoSource || ''), r.id + ' photoSource');
    assert.ok(r.photoCredit, r.id + ' photoCredit');
  });
});
test('every reader renders as an SVG drawing', function () {
  catalog.readers.forEach(function (r) {
    var svg = art.render(r);
    assert.ok(/^<svg[\s\S]*<\/svg>$/.test(svg), r.id);
  });
});

console.log('\n' + passed + ' passed' + (process.exitCode ? ', some FAILED' : ''));
