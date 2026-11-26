// NusaData router + controls. Hash routes only, no network: every control
// below reads from data.js and updates the page in place.

(function () {
  var app = document.getElementById("app");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));

  function currentRoute() {
    var hash = window.location.hash || "#/";
    var path = hash.slice(1) || "/";
    return VIEWS[path] ? path : "/";
  }

  function render() {
    var path = currentRoute();
    app.innerHTML = VIEWS[path]();
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + path);
    });
    window.scrollTo(0, 0);
    if (path === "/daerah") bindRegions();
    if (path === "/penjelajah") bindExplorer();
  }

  // ---- Regions page: search, sort, CSV download -----------------------
  function bindRegions() {
    var search = document.getElementById("prov-search");
    var tbody = document.querySelector("#prov-table tbody");
    var count = document.getElementById("prov-count");
    var order = PROVINCES.slice();
    var query = "";

    function apply() {
      var list = order.filter(function (p) {
        return p.name.toLowerCase().indexOf(query) !== -1
          || p.capital.toLowerCase().indexOf(query) !== -1;
      });
      tbody.innerHTML = provinceRows(list);
      count.textContent = "Menampilkan " + list.length + " dari 10 provinsi terbesar."
        + (list.length === 0 ? " Tidak ada yang cocok — coba kata lain." : "");
    }

    search.addEventListener("input", function () {
      query = search.value.trim().toLowerCase();
      apply();
    });
    document.getElementById("sort-pop").addEventListener("click", function () {
      order = PROVINCES.slice().sort(function (a, b) { return b.pop - a.pop; });
      apply();
    });
    document.getElementById("sort-name").addEventListener("click", function () {
      order = PROVINCES.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "id"); });
      apply();
    });
    document.getElementById("dl-csv").addEventListener("click", function () {
      var lines = ["Provinsi,Ibu kota,Penduduk 2024 (juta),Pangsa (%)"];
      PROVINCES.forEach(function (p) {
        lines.push(p.name + "," + p.capital + "," + String(p.pop).replace(".", ",") + ","
          + String(Math.round((p.pop / 281.6) * 1000) / 10).replace(".", ","));
      });
      var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "provinsi-terbesar-indonesia-2024.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
  }

  // ---- Explorer page: metric / range / chart kind ----------------------
  function bindExplorer() {
    var metric = document.getElementById("ex-metric");
    var range = document.getElementById("ex-range");
    var kind = document.getElementById("ex-kind");
    var chart = document.getElementById("ex-chart");
    var src = document.getElementById("ex-source");

    function draw() {
      var s = SERIES[metric.value];
      var n = parseInt(range.value, 10);
      var labels = YEARS.slice(YEARS.length - n).map(String);
      var values = s.values.slice(s.values.length - n);
      chart.innerHTML = kind.value === "line"
        ? lineChart(labels, values, { label: s.label })
        : barChart(labels, values, { label: s.label });
      src.textContent = "Sumber: " + s.source + " — " + labels[0] + "–" + labels[labels.length - 1] + ".";
    }
    metric.addEventListener("change", draw);
    range.addEventListener("change", draw);
    kind.addEventListener("change", draw);
    draw();
  }

  window.addEventListener("hashchange", render);
  render();
})();
