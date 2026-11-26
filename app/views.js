// NusaData views — one function per page. Each page is reached by a hash
// route from the navigation, shows real BPS figures with source + year, and
// every control on it works (see main.js for the handlers).

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function sourceLine(text) {
  return '<p class="source">Sumber: ' + esc(text) + '</p>';
}

function kpiCards() {
  return '<div class="kpi-grid">' + KPIS.map(function (k) {
    return '<article class="kpi"><span class="kpi-label">' + esc(k.label) + '</span>'
      + '<span class="kpi-value">' + esc(k.value) + '</span>'
      + '<span class="kpi-sub">' + esc(k.sub) + '</span>'
      + '<span class="kpi-src">' + esc(k.source) + '</span></article>';
  }).join("") + '</div>';
}

function releaseList() {
  return '<ul class="releases">' + RELEASES.map(function (r) {
    return '<li><span class="rel-date">' + esc(r.date) + '</span><span class="rel-tag">' + esc(r.tag) + '</span><span class="rel-title">' + esc(r.title) + '</span></li>';
  }).join("") + '</ul>';
}

function viewHome() {
  return '<section class="hero"><p class="eyebrow">Indonesia &middot; Badan Pusat Statistik</p>'
    + '<h1>Statistik Indonesia,<br>dalam satu tempat.</h1>'
    + '<p class="lede">Penduduk, ekonomi, harga, pekerjaan, dan kesejahteraan — angka resmi BPS '
    + 'dengan sumber dan tahunnya, disusun agar mudah dibaca di layar besar maupun di ponsel.</p>'
    + '<p class="hero-cta"><a class="btn" href="#/penduduk">Lihat penduduk</a> '
    + '<a class="btn ghost" href="#/penjelajah">Buka penjelajah data</a></p></section>'
    + '<section><h2>Angka utama hari ini</h2>' + kpiCards() + '</section>'
    + '<section class="two-col"><div><h2>Pertumbuhan ekonomi, 2019–2024</h2>'
    + '<div class="chart">' + barChart(YEARS.map(String), SERIES.growth.values, { label: "Pertumbuhan ekonomi Indonesia 2019-2024", min: -2.5, max: 5.5 }) + '</div>'
    + sourceLine(SERIES.growth.source + " — 2020 turun karena pandemi COVID-19.") + '</div>'
    + '<div><h2>Kemiskinan terus turun</h2>'
    + '<div class="chart">' + lineChart(YEARS.map(String), SERIES.poverty.values, { label: "Penduduk miskin September 2019-2024", min: 8, max: 10 }) + '</div>'
    + sourceLine(SERIES.poverty.source + " — September 2024: 8,57% atau 24,06 juta jiwa.") + '</div></section>'
    + '<section><h2>Rilis BPS terbaru</h2>' + releaseList()
    + '<p class="hint">Angka-angka di situs ini mengikuti rilis BPS terbaru; lihat halaman <a href="#/sumber">Sumber &amp; metodologi</a> untuk daftar publikasi.</p></section>';
}

function viewPopulation() {
  const total = PROVINCES.reduce(function (a, p) { return a + p.pop; }, 0);
  return '<section><p class="eyebrow">Penduduk</p><h1>281,6 juta jiwa, di 38 provinsi.</h1>'
    + '<p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. '
    + 'Sensus 2020 mencatat 270,2 juta jiwa; proyeksi BPS pertengahan 2024 mencapai 281,6 juta jiwa.</p></section>'
    + '<section><h2>Enam sensus terakhir</h2><div class="chart">'
    + barChart(CENSUS.map(function (c) { return String(c.year); }), CENSUS.map(function (c) { return c.value; }), { label: "Penduduk Indonesia menurut sensus" })
    + '</div>' + sourceLine("BPS, Sensus Penduduk 1971–2020 (juta jiwa).") + '</section>'
    + '<section><h2>Di mana penduduk tinggal</h2><p>Lebih dari separuh penduduk tinggal di Jawa. '
    + 'Sepuluh provinsi terbesar menampung ' + fmtNum(Math.round(total * 10) / 10) + ' juta jiwa — sekitar '
    + Math.round((total / 281.6) * 100) + '% dari seluruh penduduk.</p>'
    + '<div class="chart">' + barChart(PROVINCES.map(function (p) { return p.name.replace("Jawa ", "J.").replace("Sumatera ", "Sum.").replace("Sulawesi ", "Sul."); }), PROVINCES.map(function (p) { return p.pop; }), { label: "Sepuluh provinsi terbesar menurut penduduk 2024" })
    + '</div>' + sourceLine("BPS, proyeksi penduduk pertengahan 2024 (juta jiwa). Tabel lengkap ada di halaman Daerah.") + '</section>'
    + '<section><h2>Kelompok pulau</h2>' + shareBars(ISLANDS.map(function (i) { return { name: i.name, share: i.share }; }), "%")
    + '<p class="hint">Pangsa penduduk per kelompok pulau, 2024 (perkiraan). ' + ISLANDS.map(function (i) { return i.name + ": " + i.note; }).join("; ") + '.</p>'
    + sourceLine("BPS, proyeksi penduduk 2024.") + '</section>';
}

function viewEconomy() {
  return '<section><p class="eyebrow">Ekonomi</p><h1>Ekonomi tumbuh 5,03% pada 2024.</h1>'
    + '<p class="lede">PDB Indonesia 2024 mencapai Rp 22.139 triliun dengan PDB per kapita Rp 78,6 juta. '
    + 'Pertumbuhan ditopang konsumsi rumah tangga, investasi, dan ekspor.</p></section>'
    + '<section><h2>Pertumbuhan dan PDB, 2019–2024</h2><div class="chart">'
    + barChart(YEARS.map(String), SERIES.growth.values, { label: "Pertumbuhan ekonomi 2019-2024", min: -2.5, max: 5.5 }) + '</div>'
    + sourceLine(SERIES.growth.source + ".") + '<div class="chart">'
    + lineChart(YEARS.map(String), SERIES.gdpNominal.values, { label: "PDB harga berlaku 2019-2024", min: 14000 }) + '</div>'
    + sourceLine(SERIES.gdpNominal.source + " (Rp triliun).") + '</section>'
    + '<section><h2>Struktur PDB 2024</h2>' + shareBars(SECTORS)
    + sourceLine("BPS, PDB menurut lapangan usaha 2024 — pangsa terhadap PDB. Industri pengolahan tetap lapangan usaha terbesar.") + '</section>'
    + '<section><h2>Perdagangan luar negeri</h2><p>Ekspor 2024 mencapai US$264,7 miliar dan impor US$233,7 miliar — '
    + 'surplus US$31,0 miliar. Ekspor terbesar: batu bara, minyak sawit, serta besi dan baja.</p>'
    + '<div class="chart">' + barChart(YEARS.map(String), SERIES.exports.values, { label: "Ekspor Indonesia 2019-2024" }) + '</div>'
    + sourceLine(SERIES.exports.source + " (US$ miliar).") + '</section>';
}

function viewPrices() {
  return '<section><p class="eyebrow">Harga &amp; perdagangan</p><h1>Inflasi 2024: 1,57% — terendah dalam enam tahun.</h1>'
    + '<p class="lede">Inflasi Desember 2024 (y-on-y) sebesar 1,57%, turun dari 2,61% pada 2023 dan jauh di bawah 5,51% pada 2022.</p></section>'
    + '<section><h2>Inflasi Desember, 2019–2024</h2><div class="chart">'
    + barChart(YEARS.map(String), SERIES.inflation.values, { label: "Inflasi Desember 2019-2024" }) + '</div>'
    + sourceLine(SERIES.inflation.source + ".") + '</section>'
    + '<section><h2>Ekspor vs impor (US$ miliar)</h2><div class="chart">'
    + lineChart(YEARS.map(String), SERIES.exports.values, { label: "Ekspor 2019-2024", min: 150 }) + '</div>'
    + sourceLine(SERIES.exports.source + ".") + '<div class="chart">'
    + lineChart(YEARS.map(String), SERIES.imports.values, { label: "Impor 2019-2024", min: 130 }) + '</div>'
    + sourceLine(SERIES.imports.source + ".") + '<p class="hint">Neraca perdagangan 2024 surplus US$31,0 miliar '
    + '(ekspor US$264,7 miliar dikurangi impor US$233,7 miliar).</p></section>';
}

function viewPeople() {
  return '<section><p class="eyebrow">Ketenagakerjaan &amp; kesejahteraan</p><h1>Lebih banyak yang bekerja, lebih sedikit yang miskin.</h1>'
    + '<p class="lede">Pengangguran Agustus 2024 turun ke 4,91% — terendah sejak 2019 — dan kemiskinan September 2024 ke 8,57%. '
    + 'IPM naik ke 75,02 pada 2024.</p></section>'
    + '<section class="two-col"><div><h2>Pengangguran, Agustus 2019–2024</h2><div class="chart">'
    + lineChart(YEARS.map(String), SERIES.unemp.values, { label: "Pengangguran Agustus 2019-2024", min: 4 }) + '</div>'
    + sourceLine(SERIES.unemp.source + ".") + '</div>'
    + '<div><h2>IPM naik setiap tahun</h2><div class="chart">'
    + lineChart(YEARS.map(String), SERIES.hdi.values, { label: "IPM 2019-2024", min: 71 }) + '</div>'
    + sourceLine(SERIES.hdi.source + ".") + '</div></section>'
    + '<section><h2>Angka-angka manusia, 2024</h2><div class="people-grid">'
    + PEOPLE.map(function (p) {
      return '<article class="person"><span class="person-label">' + esc(p.label) + '</span>'
        + '<span class="person-value">' + esc(p.value) + '</span><span class="person-src">' + esc(p.source) + '</span></article>';
    }).join("") + '</div>'
    + '<p class="hint">Gini September 2024 sebesar 0,381 — ketimpangan pengeluaran sedikit naik dari 0,379 pada Maret 2024.</p></section>';
}

function provinceRows(list) {
  return list.map(function (p) {
    const share = Math.round((p.pop / 281.6) * 1000) / 10;
    return '<tr><td>' + esc(p.name) + '</td><td>' + esc(p.capital) + '</td>'
      + '<td class="num">' + fmtNum(p.pop) + '</td><td class="num">' + fmtNum(share) + '%</td></tr>';
  }).join("");
}

function viewRegions() {
  return '<section><p class="eyebrow">Daerah</p><h1>Sepuluh provinsi terbesar.</h1>'
    + '<p class="lede">Jawa Barat adalah provinsi terpadat dengan 50,35 juta jiwa pada 2024. '
    + 'Cari provinsi di bawah ini, atau urutkan tabel berdasarkan penduduk.</p></section>'
    + '<section><div class="controls"><label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa, Riau…" autocomplete="off"></label>'
    + '<button class="btn small" id="sort-pop" type="button">Urutkan: penduduk ↓</button>'
    + '<button class="btn small ghost" id="sort-name" type="button">Urutkan: nama A–Z</button>'
    + '<button class="btn small ghost" id="dl-csv" type="button">Unduh CSV</button></div>'
    + '<div class="table-wrap"><table id="prov-table"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk 2024 (jt)</th><th class="num">Pangsa</th></tr></thead>'
    + '<tbody>' + provinceRows(PROVINCES) + '</tbody></table></div>'
    + '<p class="hint" id="prov-count">Menampilkan 10 dari 10 provinsi terbesar.</p>'
    + sourceLine("BPS, proyeksi penduduk pertengahan 2024. Daftar lengkap 38 provinsi ada di publikasi Statistik Indonesia 2025.") + '</section>'
    + '<section><h2>Kelompok pulau</h2>' + shareBars(ISLANDS.map(function (i) { return { name: i.name, share: i.share }; }), "%")
    + '<ul class="island-notes">' + ISLANDS.map(function (i) { return '<li><strong>' + esc(i.name) + ':</strong> ' + esc(i.note) + '</li>'; }).join("") + '</ul></section>';
}

function viewExplorer() {
  const opts = Object.keys(SERIES).map(function (k) {
    return '<option value="' + k + '">' + esc(SERIES[k].label) + '</option>';
  }).join("");
  return '<section><p class="eyebrow">Penjelajah data</p><h1>Buat grafikmu sendiri.</h1>'
    + '<p class="lede">Pilih satu indikator, rentang tahun, dan bentuk grafik. Semua angka berasal dari data BPS di situs ini.</p></section>'
    + '<section><div class="controls">'
    + '<label>Indikator <select id="ex-metric">' + opts + '</select></label>'
    + '<label>Tahun <select id="ex-range"><option value="6">2019–2024</option><option value="4">2021–2024</option><option value="3">2022–2024</option></select></label>'
    + '<label>Bentuk <select id="ex-kind"><option value="bar">Batang</option><option value="line">Garis</option></select></label>'
    + '</div><div class="chart" id="ex-chart"></div>'
    + '<p class="source" id="ex-source"></p>'
    + '<p class="hint">Coba: indikator “Penduduk miskin” sebagai garis 2019–2024, lalu bandingkan dengan “Pengangguran”.</p></section>';
}

function viewSources() {
  return '<section><p class="eyebrow">Sumber &amp; metodologi</p><h1>Dari mana angka-angka ini berasal.</h1>'
    + '<p class="lede">Semua angka di situs ini adalah angka resmi Badan Pusat Statistik (BPS) dan APJII untuk pengguna internet. '
    + 'NusaData menyajikan ulang angka-angka itu dengan tampilan sendiri; situs ini bukan situs resmi BPS.</p></section>'
    + '<section><h2>Publikasi yang dipakai</h2><ul class="pubs">'
    + '<li><strong>Statistik Indonesia 2025</strong> — BPS, Februari 2025</li>'
    + '<li><strong>Berita Resmi Statistik: Pertumbuhan Ekonomi 2024</strong> — BPS, 5 Februari 2025</li>'
    + '<li><strong>Profil Kemiskinan September 2024</strong> — BPS, Januari 2025</li>'
    + '<li><strong>Keadaan Ketenagakerjaan Agustus 2024</strong> — BPS, November 2024</li>'
    + '<li><strong>Indeks Pembangunan Manusia 2024</strong> — BPS, 2024</li>'
    + '<li><strong>Survei Penetrasi Internet 2024</strong> — APJII, 2024</li></ul></section>'
    + '<section><h2>Istilah yang dipakai</h2><dl class="defs">'
    + DEFINITIONS.map(function (d) { return '<dt>' + esc(d.term) + '</dt><dd>' + esc(d.def) + '</dd>'; }).join("")
    + '</dl></section>'
    + '<section><h2>Catatan</h2><p>Angka dibulatkan untuk dibaca; angka rinci ada di publikasi BPS. '
    + 'Bila BPS merevisi sebuah angka, rilis terbaru yang berlaku. Situs ini tidak mengambil data dari jaringan: '
    + 'semua angka tersimpan di berkas situs ini sendiri.</p></section>';
}

const VIEWS = {
  "/": viewHome,
  "/penduduk": viewPopulation,
  "/ekonomi": viewEconomy,
  "/harga": viewPrices,
  "/masyarakat": viewPeople,
  "/daerah": viewRegions,
  "/penjelajah": viewExplorer,
  "/sumber": viewSources,
};
