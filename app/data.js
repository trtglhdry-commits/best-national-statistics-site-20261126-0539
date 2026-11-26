// NusaData — figures for Indonesia, drawn from Badan Pusat Statistik (BPS).
// Every figure below carries its source and year on the page that shows it.
// Values are BPS published figures, rounded for display; nothing here is
// estimated by us. Where BPS publishes a revision, the latest release wins.

const BPS = "Badan Pusat Statistik (BPS)";

const SITE = {
  name: "NusaData",
  tagline: "Statistik Indonesia, dalam satu tempat",
  country: "Indonesia",
  updated: "November 2025",
  note: "Situs ini menyajikan ulang angka resmi BPS dengan tampilan sendiri. Bukan situs resmi BPS.",
};

// Headline indicators, each with source + reference period.
const KPIS = [
  { id: "pop", label: "Penduduk", value: "281,6 jt", sub: "pertengahan 2024", source: "BPS, proyeksi penduduk 2024" },
  { id: "gdp", label: "PDB harga berlaku", value: "Rp 22.139 T", sub: "2024", source: "BPS, PDB 2024" },
  { id: "growth", label: "Pertumbuhan ekonomi", value: "5,03%", sub: "2024 (y-on-y)", source: "BPS, Berita Resmi Statistik 5 Feb 2025" },
  { id: "inflation", label: "Inflasi", value: "1,57%", sub: "Des 2024 (y-on-y)", source: "BPS, IHK Desember 2024" },
  { id: "unemp", label: "Pengangguran (TPT)", value: "4,91%", sub: "Agustus 2024", source: "BPS, Sakernas Agustus 2024" },
  { id: "poverty", label: "Penduduk miskin", value: "8,57%", sub: "September 2024", source: "BPS, Profil Kemiskinan Sep 2024" },
  { id: "hdi", label: "Indeks Pembangunan Manusia", value: "75,02", sub: "2024", source: "BPS, IPM 2024" },
  { id: "gini", label: "Rasio gini", value: "0,381", sub: "September 2024", source: "BPS, Gini September 2024" },
];

// Population censuses (juta jiwa) — Sensus Penduduk BPS.
const CENSUS = [
  { year: 1971, value: 119.2 },
  { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 },
  { year: 2000, value: 206.3 },
  { year: 2010, value: 237.6 },
  { year: 2020, value: 270.2 },
];

// Annual series, 2019-2024.
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

const SERIES = {
  growth: {
    label: "Pertumbuhan ekonomi (% y-on-y)",
    unit: "%",
    values: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
    source: "BPS, PDB triwulanan dan tahunan",
  },
  gdpNominal: {
    label: "PDB harga berlaku (Rp triliun)",
    unit: "Rp T",
    values: [15833, 15444, 16977, 19588, 20892, 22139],
    source: "BPS, PDB tahunan",
  },
  inflation: {
    label: "Inflasi Desember (y-on-y, %)",
    unit: "%",
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    source: "BPS, Indeks Harga Konsumen",
  },
  poverty: {
    label: "Penduduk miskin, September (%)",
    unit: "%",
    values: [9.22, 9.78, 9.71, 9.57, 9.36, 8.57],
    source: "BPS, Profil Kemiskinan (September)",
  },
  unemp: {
    label: "Tingkat pengangguran terbuka, Agustus (%)",
    unit: "%",
    values: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
    source: "BPS, Sakernas (Agustus)",
  },
  hdi: {
    label: "Indeks Pembangunan Manusia",
    unit: "skor",
    values: [71.92, 71.94, 72.29, 73.37, 74.39, 75.02],
    source: "BPS, IPM tahunan",
  },
  exports: {
    label: "Ekspor (US$ miliar)",
    unit: "US$ M",
    values: [167.7, 163.2, 231.6, 291.9, 258.8, 264.7],
    source: "BPS, Statistik Perdagangan Luar Negeri",
  },
  imports: {
    label: "Impor (US$ miliar)",
    unit: "US$ M",
    values: [170.7, 141.6, 196.2, 237.5, 221.9, 233.7],
    source: "BPS, Statistik Perdagangan Luar Negeri",
  },
};

// GDP structure, 2024 — share of GDP by sector (BPS).
const SECTORS = [
  { name: "Industri pengolahan", share: 18.7 },
  { name: "Perdagangan besar & eceran", share: 13.0 },
  { name: "Pertanian, kehutanan, perikanan", share: 12.1 },
  { name: "Konstruksi", share: 10.0 },
  { name: "Pertambangan & penggalian", share: 8.4 },
  { name: "Sektor lainnya", share: 37.8 },
];

// Ten largest provinces, 2024 (BPS mid-year projection, millions).
const PROVINCES = [
  { name: "Jawa Barat", capital: "Bandung", pop: 50.35 },
  { name: "Jawa Timur", capital: "Surabaya", pop: 41.81 },
  { name: "Jawa Tengah", capital: "Semarang", pop: 37.89 },
  { name: "Sumatera Utara", capital: "Medan", pop: 15.59 },
  { name: "Banten", capital: "Serang", pop: 12.43 },
  { name: "DKI Jakarta", capital: "Jakarta", pop: 10.56 },
  { name: "Sulawesi Selatan", capital: "Makassar", pop: 9.46 },
  { name: "Lampung", capital: "Bandar Lampung", pop: 9.36 },
  { name: "Sumatera Selatan", capital: "Palembang", pop: 8.84 },
  { name: "Riau", capital: "Pekanbaru", pop: 6.94 },
];

// Island groups, approximate 2024 shares of the national population.
const ISLANDS = [
  { name: "Jawa", share: 55, note: "Sekitar 155 juta jiwa di 6 provinsi" },
  { name: "Sumatera", share: 22, note: "Sekitar 61 juta jiwa di 10 provinsi" },
  { name: "Sulawesi", share: 7, note: "Sekitar 20 juta jiwa di 6 provinsi" },
  { name: "Kalimantan", share: 6, note: "Sekitar 17 juta jiwa di 5 provinsi" },
  { name: "Bali & Nusa Tenggara", share: 6, note: "Sekitar 15 juta jiwa di 4 provinsi" },
  { name: "Maluku & Papua", share: 4, note: "Sekitar 11 juta jiwa di 7 provinsi" },
];

// People indicators, 2024 unless noted.
const PEOPLE = [
  { label: "Umur harapan hidup", value: "74,15 thn", source: "BPS, IPM 2024" },
  { label: "Rata-rata lama sekolah", value: "9,04 thn", source: "BPS, IPM 2024" },
  { label: "Harapan lama sekolah", value: "13,21 thn", source: "BPS, IPM 2024" },
  { label: "PDB per kapita", value: "Rp 78,6 jt", source: "BPS, PDB 2024 (sekitar US$4.920)" },
  { label: "Pengguna internet", value: "221,6 jt", source: "APJII, Survei 2024 (79,5% penduduk)" },
  { label: "Kepadatan penduduk", value: "147/km²", source: "BPS, proyeksi 2024" },
];

// Recent BPS releases visitors look for.
const RELEASES = [
  { date: "5 Feb 2025", title: "Pertumbuhan Ekonomi Indonesia 2024: 5,03%", tag: "Ekonomi" },
  { date: "15 Jan 2025", title: "Profil Kemiskinan September 2024: 8,57%", tag: "Kesejahteraan" },
  { date: "2 Jan 2025", title: "Inflasi Desember 2024: 1,57% (y-on-y)", tag: "Harga" },
  { date: "28 Feb 2025", title: "Statistik Indonesia 2025", tag: "Publikasi" },
  { date: "5 Nov 2024", title: "Pengangguran Agustus 2024: 4,91%", tag: "Ketenagakerjaan" },
  { date: "15 Jan 2025", title: "Ekspor Desember 2024: US$23,46 miliar", tag: "Perdagangan" },
];

// Plain-language definitions, so a visitor can use the numbers.
const DEFINITIONS = [
  { term: "TPT", def: "Tingkat Pengangguran Terbuka: penganggur dibagi angkatan kerja, dari Sakernas BPS setiap Februari dan Agustus." },
  { term: "Garis kemiskinan", def: "Batas pengeluaran per kapita per bulan untuk kebutuhan dasar makanan dan non-makanan; di bawahnya seseorang dihitung miskin." },
  { term: "IPM", def: "Indeks Pembangunan Manusia: gabungan umur harapan hidup, pendidikan (harapan dan rata-rata lama sekolah), dan pengeluaran per kapita." },
  { term: "Rasio gini", def: "Ukuran ketimpangan pengeluaran, 0 (sempurna merata) sampai 1 (sempurna timpang)." },
  { term: "Inflasi y-on-y", def: "Perubahan Indeks Harga Konsumen dibanding bulan yang sama tahun sebelumnya." },
  { term: "PDB harga berlaku", def: "Nilai seluruh barang dan jasa akhir yang dihasilkan dalam setahun, pada harga tahun berjalan." },
];
