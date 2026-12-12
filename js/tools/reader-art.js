/*
 * Reader illustrations.
 *
 * Draws a simplified front view of a reader from its catalog attributes, so the
 * identify tool can show every model the same way. A catalog entry with a
 * `photo` path is shown as that photo instead.
 */
(function (root) {
  'use strict';

  // Housing finishes. These describe physical products, so they are literal colors.
  var FINISH = {
    black: { body: '#1f2226', face: '#2a2e33', line: '#3a3f46', mark: '#8b9098' },
    darkgray: { body: '#4a4f57', face: '#565c64', line: '#6b717a', mark: '#c4c8ce' },
    gray: { body: '#9da2a9', face: '#b1b5bb', line: '#868b92', mark: '#53585f' },
    white: { body: '#eceef0', face: '#f7f8f9', line: '#c5c9ce', mark: '#7d828a' },
    beige: { body: '#d8ceba', face: '#e3dac8', line: '#b9ae98', mark: '#7a705e' },
    silver: { body: '#c3c7cc', face: '#d6d9dd', line: '#9fa4aa', mark: '#5c6168' }
  };

  // Housing outline for each form factor, in a 120 x 160 view box.
  var SHAPE = {
    mullion: { x: 42, y: 14, w: 36, h: 132, r: 9 },
    wall: { x: 26, y: 22, w: 68, h: 116, r: 10 },
    square: { x: 18, y: 38, w: 84, h: 84, r: 12 },
    keypad: { x: 24, y: 10, w: 72, h: 140, r: 10 },
    large: { x: 10, y: 14, w: 100, h: 132, r: 10 }
  };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function led(kind, b) {
    var cx = b.x + b.w / 2;
    switch (kind) {
      case 'single':
        return '<circle class="ra-led" cx="' + cx + '" cy="' + (b.y + 12) + '" r="3.6"/>';
      case 'pair':
        return '<circle class="ra-led" cx="' + (b.x + 11) + '" cy="' + (b.y + 11) + '" r="3"/><circle class="ra-led" cx="' + (b.x + b.w - 11) + '" cy="' + (b.y + 11) + '" r="3"/>';
      case 'three':
        return [-9, 0, 9].map(function (d) { return '<circle class="ra-led" cx="' + (cx + d) + '" cy="' + (b.y + 12) + '" r="2.8"/>'; }).join('');
      case 'dots': {
        var out = '', cy0 = b.y + b.h * 0.42, gap = Math.min(b.w, b.h) * 0.16;
        for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) out += '<circle class="ra-led" cx="' + (cx + j * gap) + '" cy="' + (cy0 + i * gap) + '" r="2.2"/>';
        return out;
      }
      case 'bar':
      case 'top-bar':
        return '<rect class="ra-led" x="' + (b.x + b.w * 0.22) + '" y="' + (b.y + 8) + '" width="' + (b.w * 0.56) + '" height="4.5" rx="2.25"/>';
      case 'bottom-bar':
        return '<rect class="ra-led" x="' + (b.x + b.w * 0.22) + '" y="' + (b.y + b.h - 13) + '" width="' + (b.w * 0.56) + '" height="4.5" rx="2.25"/>';
      case 'edge':
        return '<rect class="ra-led-line" x="' + (b.x + 2.5) + '" y="' + (b.y + 2.5) + '" width="' + (b.w - 5) + '" height="' + (b.h - 5) + '" rx="' + (b.r - 2) + '"/>';
      case 'ring': {
        var r = Math.min(b.w, b.h) * 0.2;
        return '<circle class="ra-led-line" cx="' + cx + '" cy="' + (b.y + b.h * 0.42) + '" r="' + r + '"/><circle class="ra-led" cx="' + cx + '" cy="' + (b.y + b.h * 0.42) + '" r="2.4"/>';
      }
      case 'center-dot':
        return '<circle class="ra-led" cx="' + cx + '" cy="' + (b.y + b.h * 0.42) + '" r="5"/>';
      case 'face':
        return '<rect class="ra-led-face" x="' + (b.x + 5) + '" y="' + (b.y + 5) + '" width="' + (b.w - 10) + '" height="' + (b.h - 10) + '" rx="' + (b.r - 4) + '"/>';
      default:
        return '';
    }
  }

  function keypad(b, f, startY) {
    var out = '';
    var cols = 3, rows = 4;
    var gw = b.w * 0.62, gx = b.x + (b.w - gw) / 2;
    var gh = (b.y + b.h - 10) - startY;
    var cw = gw / cols, ch = gh / rows;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        out += '<rect x="' + (gx + c * cw + 2).toFixed(1) + '" y="' + (startY + r * ch + 2).toFixed(1) + '" width="' + (cw - 4).toFixed(1) + '" height="' + (ch - 4).toFixed(1) + '" rx="2.5" fill="none" stroke="' + f.mark + '" stroke-width="1.2"/>';
      }
    }
    return out;
  }

  function render(r, opts) {
    opts = opts || {};
    var feats0 = r.features || [];
    var shapeKey = r.shape === 'wall' && feats0.indexOf('keypad') !== -1 ? 'keypad' : r.shape;
    var shape = SHAPE[shapeKey] || SHAPE.wall;
    var b = { x: shape.x, y: shape.y, w: shape.w, h: shape.h, r: shape.r };
    var f = FINISH[(r.colors && r.colors[0]) || 'black'] || FINISH.black;
    var parts = [];
    var label = opts.title || (r.name + ' illustration');

    // Body and face.
    parts.push('<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="' + b.r + '" fill="' + f.body + '" stroke="' + f.line + '" stroke-width="1.5"/>');
    parts.push('<rect x="' + (b.x + 4) + '" y="' + (b.y + 4) + '" width="' + (b.w - 8) + '" height="' + (b.h - 8) + '" rx="' + (b.r - 3) + '" fill="' + f.face + '"/>');

    var feats = r.features || [];
    var hasKeys = feats.indexOf('keypad') !== -1;
    var faceMidY = b.y + b.h * 0.42;

    if (feats.indexOf('touchscreen') !== -1) {
      parts.push('<rect x="' + (b.x + 9) + '" y="' + (b.y + 20) + '" width="' + (b.w - 18) + '" height="' + (b.h * 0.42) + '" rx="4" fill="#0d1117" stroke="' + f.line + '"/>');
    }
    if (feats.indexOf('camera') !== -1) {
      parts.push('<circle cx="' + (b.x + b.w / 2) + '" cy="' + (b.y + 16) + '" r="5" fill="#0d1117" stroke="' + f.mark + '" stroke-width="1.2"/>');
    }
    if (hasKeys) {
      parts.push(keypad(b, f, b.y + b.h * 0.5));
      faceMidY = b.y + b.h * 0.27;
    }
    if (feats.indexOf('fingerprint') !== -1) {
      var fy = hasKeys ? b.y + b.h * 0.3 : b.y + b.h * 0.68;
      var fx = b.x + b.w / 2;
      parts.push('<ellipse cx="' + fx + '" cy="' + fy + '" rx="9" ry="12" fill="#11151a" stroke="' + f.mark + '" stroke-width="1"/>');
      parts.push('<path d="M' + (fx - 4) + ',' + (fy + 5) + ' q4,-12 8,0 M' + (fx - 6) + ',' + (fy + 2) + ' q6,-16 12,0" fill="none" stroke="' + f.mark + '" stroke-width="0.9"/>');
    }
    if (feats.indexOf('glass') !== -1) {
      parts.push('<path d="M' + (b.x + 8) + ',' + (b.y + b.h * 0.55) + ' L' + (b.x + b.w * 0.55) + ',' + (b.y + 8) + '" stroke="#ffffff" stroke-opacity="0.25" stroke-width="3" stroke-linecap="round"/>');
    }
    if (feats.indexOf('button') !== -1) {
      parts.push('<circle cx="' + (b.x + b.w / 2) + '" cy="' + (b.y + b.h - 22) + '" r="7" fill="none" stroke="' + f.mark + '" stroke-width="1.6"/>');
    }

    // Tap target hint when nothing else marks the face.
    if (!hasKeys && r.led !== 'ring' && r.led !== 'dots' && feats.indexOf('touchscreen') === -1 && feats.indexOf('fingerprint') === -1) {
      parts.push('<g fill="none" stroke="' + f.mark + '" stroke-width="1.1" stroke-linecap="round" opacity="0.7">' +
        '<path d="M' + (b.x + b.w / 2 - 5) + ',' + (faceMidY - 5) + ' a7,7 0 0 1 0,10"/>' +
        '<path d="M' + (b.x + b.w / 2) + ',' + (faceMidY - 8) + ' a11,11 0 0 1 0,16"/>' +
        '<path d="M' + (b.x + b.w / 2 + 5) + ',' + (faceMidY - 11) + ' a15,15 0 0 1 0,22"/></g>');
    }

    var ledKind = r.led;
    if (ledKind === 'ring' && hasKeys) {
      parts.push('<circle class="ra-led-line" cx="' + (b.x + b.w / 2) + '" cy="' + (b.y + b.h * 0.25) + '" r="' + (b.w * 0.17) + '"/>');
    } else {
      parts.push(led(ledKind, b));
    }

    return '<svg class="ra-svg" viewBox="0 0 120 160" role="img" aria-label="' + esc(label) + '">' + parts.join('') + '</svg>';
  }

  // Small icons for the filter buttons.
  function ledIcon(kind) {
    var b = { x: 9, y: 4, w: 22, h: 32, r: 4 };
    var inner = '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="' + b.r + '" class="ra-icon-body"/>';
    var cx = b.x + b.w / 2;
    switch (kind) {
      case 'single': inner += '<circle class="ra-led" cx="' + cx + '" cy="10" r="2.4"/>'; break;
      case 'pair': inner += '<circle class="ra-led" cx="14.5" cy="9.5" r="2"/><circle class="ra-led" cx="25.5" cy="9.5" r="2"/>'; break;
      case 'three': inner += '<circle class="ra-led" cx="15" cy="10" r="1.8"/><circle class="ra-led" cx="20" cy="10" r="1.8"/><circle class="ra-led" cx="25" cy="10" r="1.8"/>'; break;
      case 'bar': inner += '<rect class="ra-led" x="13" y="8.5" width="14" height="3" rx="1.5"/>'; break;
      case 'ring': inner += '<circle class="ra-led-line" cx="' + cx + '" cy="19" r="5.5"/>'; break;
      case 'dots':
        for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) inner += '<circle class="ra-led" cx="' + (cx + j * 4.5) + '" cy="' + (19 + i * 4.5) + '" r="1.3"/>';
        break;
      default: inner += '<path d="M14 14 l12 12 M26 14 l-12 12" class="ra-icon-x"/>';
    }
    return '<svg class="ra-icon" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  function shapeIcon(kind) {
    var s = { mullion: [15, 3, 10, 34], wall: [11, 5, 18, 30], square: [7, 9, 26, 22], keypad: [11, 3, 18, 34], large: [5, 4, 30, 32] }[kind] || [11, 5, 18, 30];
    var inner = '<rect x="' + s[0] + '" y="' + s[1] + '" width="' + s[2] + '" height="' + s[3] + '" rx="3" class="ra-icon-body"/>';
    if (kind === 'keypad') {
      for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) inner += '<rect x="' + (14 + c * 4.5) + '" y="' + (19 + r * 4) + '" width="3" height="2.6" rx="0.6" class="ra-icon-key"/>';
    }
    return '<svg class="ra-icon" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  function swatch(color) {
    var f = FINISH[color] || FINISH.black;
    return '<span class="ra-swatch" style="background:' + f.body + '" aria-hidden="true"></span>';
  }

  var api = { render: render, ledIcon: ledIcon, shapeIcon: shapeIcon, swatch: swatch, finishes: Object.keys(FINISH) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ReaderArt = api;
})(typeof window !== 'undefined' ? window : this);
