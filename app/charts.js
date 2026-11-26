// NusaData charts — plain SVG bar and line charts, drawn from data.js.
// No library, no network: every pixel comes from numbers in this repo.

function fmtNum(v) {
  return String(v).replace(".", ",");
}

function svgOpen(w, h, label) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet">';
}

// Vertical bar chart. labels: string[], values: number[].
function barChart(labels, values, opts) {
  const o = opts || {};
  const w = 640, h = 300, padL = 52, padB = 34, padT = 14, padR = 10;
  const min = o.min !== undefined ? o.min : Math.min(0, Math.min.apply(null, values));
  const max = o.max !== undefined ? o.max : Math.max.apply(null, values);
  const span = (max - min) || 1;
  const cw = w - padL - padR, ch = h - padT - padB;
  const n = values.length;
  const slot = cw / n;
  const barW = Math.min(46, slot * 0.62);
  let s = svgOpen(w, h, o.label || "Grafik batang");
  const zeroY = padT + ch * (1 - (0 - min) / span);
  // gridlines
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * g) / 4;
    const y = padT + ch * (1 - g / 4);
    s += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" class="grid"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" class="tick" text-anchor="end">' + fmtNum(Math.round(v * 100) / 100) + '</text>';
  }
  s += '<line x1="' + padL + '" y1="' + zeroY.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + zeroY.toFixed(1) + '" class="axis"/>';
  for (let i = 0; i < n; i++) {
    const x = padL + slot * i + (slot - barW) / 2;
    const v = values[i];
    const y = padT + ch * (1 - (v - min) / span);
    const top = Math.min(y, zeroY), bot = Math.max(y, zeroY);
    const cls = v < 0 ? "bar-neg" : "bar";
    s += '<rect class="' + cls + '" x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(1, bot - top).toFixed(1) + '" rx="3"/>';
    s += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (top - 6).toFixed(1) + '" class="val" text-anchor="middle">' + fmtNum(v) + '</text>';
    s += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (h - 10) + '" class="tick" text-anchor="middle">' + labels[i] + '</text>';
  }
  return s + '</svg>';
}

// Line chart with dots and value labels.
function lineChart(labels, values, opts) {
  const o = opts || {};
  const w = 640, h = 300, padL = 52, padB = 34, padT = 20, padR = 16;
  const min = o.min !== undefined ? o.min : Math.min.apply(null, values);
  const max = o.max !== undefined ? o.max : Math.max.apply(null, values);
  const span = (max - min) || 1;
  const cw = w - padL - padR, ch = h - padT - padB;
  const n = values.length;
  const px = (i) => padL + (cw * i) / (n - 1);
  const py = (v) => padT + ch * (1 - (v - min) / span);
  let s = svgOpen(w, h, o.label || "Grafik garis");
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * g) / 4;
    const y = padT + ch * (1 - g / 4);
    s += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" class="grid"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" class="tick" text-anchor="end">' + fmtNum(Math.round(v * 100) / 100) + '</text>';
  }
  let pts = "";
  for (let i = 0; i < n; i++) pts += px(i).toFixed(1) + "," + py(values[i]).toFixed(1) + " ";
  s += '<polyline points="' + pts + '" class="line" fill="none"/>';
  for (let i = 0; i < n; i++) {
    s += '<circle cx="' + px(i).toFixed(1) + '" cy="' + py(values[i]).toFixed(1) + '" r="4.5" class="dot"/>';
    s += '<text x="' + px(i).toFixed(1) + '" y="' + (py(values[i]) - 10).toFixed(1) + '" class="val" text-anchor="middle">' + fmtNum(values[i]) + '</text>';
    s += '<text x="' + px(i).toFixed(1) + '" y="' + (h - 10) + '" class="tick" text-anchor="middle">' + labels[i] + '</text>';
  }
  return s + '</svg>';
}

// Horizontal share bars (for sector shares and island shares).
function shareBars(rows, unit) {
  let s = '<div class="shares">';
  rows.forEach(function (r) {
    s += '<div class="share-row"><span class="share-name">' + r.name + '</span>'
      + '<span class="share-track"><span class="share-fill" style="width:' + r.share + '%"></span></span>'
      + '<span class="share-val">' + fmtNum(r.share) + (unit || "%") + '</span></div>';
  });
  return s + '</div>';
}
