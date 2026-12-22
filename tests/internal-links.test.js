// Run with: node tests/internal-links.test.js [file.html ...]
// Checks that every relative href and src in the site's HTML points to a file
// that exists in the repository. External URLs and in-page anchors are skipped.
// With no arguments it checks every .html file; with arguments, only those files.
'use strict';
var fs = require('fs');
var path = require('path');

var ROOT = path.resolve(__dirname, '..');
var SKIP_DIRS = ['.git', '.github', '.claude', 'node_modules', 'vendor'];

function findHtml(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (entry) {
    var full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.indexOf(entry.name) === -1) findHtml(full, out);
    } else if (/\.html$/.test(entry.name)) {
      out.push(full);
    }
  });
  return out;
}

function isExternal(url) {
  return /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url) || url === '' || url.indexOf('${') !== -1;
}

function targetExists(fromFile, url) {
  var clean = url.split('#')[0].split('?')[0];
  if (clean === '') return true;
  var base = clean.charAt(0) === '/' ? ROOT : path.dirname(fromFile);
  var decoded;
  try { decoded = decodeURIComponent(clean); } catch (e) { return false; }
  var target = path.join(base, decoded);
  if (!fs.existsSync(target)) return false;
  if (fs.statSync(target).isDirectory()) return fs.existsSync(path.join(target, 'index.html'));
  return true;
}

var files = process.argv.length > 2
  ? process.argv.slice(2).map(function (f) { return path.resolve(f); })
  : findHtml(ROOT, []);

var ATTR = /\s(?:href|src)\s*=\s*("([^"]*)"|'([^']*)')/gi;
var broken = 0;
var checked = 0;

files.forEach(function (file) {
  var html = fs.readFileSync(file, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, function (tag) {
      // Keep the opening tag (its src attribute counts), drop inline script bodies.
      return tag.slice(0, tag.indexOf('>') + 1);
    });
  var match;
  ATTR.lastIndex = 0;
  while ((match = ATTR.exec(html)) !== null) {
    var url = (match[2] !== undefined ? match[2] : match[3]).trim();
    if (isExternal(url)) continue;
    checked++;
    if (!targetExists(file, url)) {
      broken++;
      console.error('FAIL ' + path.relative(ROOT, file) + ': broken link "' + url + '"');
    }
  }
});

if (broken) {
  console.error('\n' + broken + ' broken internal link(s) in ' + files.length + ' file(s)');
  process.exitCode = 1;
} else {
  console.log('ok   ' + checked + ' internal links in ' + files.length + ' file(s) resolve');
}
