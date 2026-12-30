/* =========================================================
   config.js — ImplantKu
   SATU-SATUNYA tempat menyimpan URL Web App (webhook).
   Kalau URL Web App berubah (deploy baru), CUKUP ganti di SINI.
   Semua file (cro-dashboard.html, index.html, pasien.html)
   membaca dari sini.
   ========================================================= */
window.IMPLANTKU_CONFIG = {
  // URL Web App Apps Script (Deploy > Manage deployments)
  WEB_APP_URL: "https://script.google.com/macros/s/AKfycbytaDSdkqHuPsgEfT7WTV-7qMzk8NQumUGYJEhvlmUg7mAtqMu2Ykpe663DGZZpAlMATg/exec",

  // Base link halaman pasien (biasanya tidak berubah)
  BASE_URL: "https://mhdcbusdev.github.io/ImplantKu/pasien.html",

  // Nomor WhatsApp CRO — tujuan notifikasi dari anak klinik
  CRO_WA: "6285162717531"
};

/* =========================================================
   DATA KLINIK — untuk kop Surat Pengajuan (PDF).
   alamat = alamat klinik, telp = telepon, wa = nomor WhatsApp.
   Tambah/ubah alamat klinik di sini saja.
   ========================================================= */
window.CLINIK_INFO = {
  "Medikids Test": { alamat: "Komplek TNI AL, Jl. Tlk. Peleng No.A10, RT.4/RW.8, Ps. Minggu, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12520", telp: "", wa: "085171087351" },
  "MHDC Bulog": { alamat: "Gedung Bulog Corporate University, Jl. Kuningan Timur Blok M2 No. 5, Kel. Kuningan Timur, Kec. Setiabudi, Kota Adm. Jakarta Selatan, Prov. DKI Jakarta", telp: "0215210285", wa: "08111375531" },
  "MHDC Kalibata city": { alamat: "Mall Kalibata City Square, Lt. Ground, Unit G-419, Jl. TMP Kalibata No. 1, Desa/Kelurahan Rawajati, Kec. Pancoran, Kota Adm. Jakarta Selatan, Provinsi DKI Jakarta", telp: "02179160026", wa: "08119515531" },
  "MHDC Menara Sentraya": { alamat: "Gedung Menara Sentraya GF Unit B1 Jl. Iskandarsyah Raya No. 1A, Jakarta Selatan", telp: "02127881766", wa: "08118405531" },
  "MHDC Wisma 46": { alamat: "Wisma 46 – Kota BNI, Lantai 1 Suite 1.10 Jl. Jend. Sudirman Kav. 1, Jakarta Pusat", telp: "0215742211", wa: "08111805531" },
  "Medikids Batam": { alamat: "Jl. Raya H. Fisabilillah Komp. Pertokoan Mahkota Raya Blok G No. 03A KPBPB Batam, Kota Batam, Prov. Kepulauan Riau 29456", telp: "", wa: "081180115531" },
  "Medikids Bekasi": { alamat: "Ruko Graha Bulevar Blok GB-B08 Jl.Bulevar Ahmad Yani, Summarecon, Kel. Harapanmulya, Kec. Medansatria, Kota Bekasi, Jawa Barat", telp: "02189460123", wa: "08118905531" },
  "Medikids Bintaro": { alamat: "Ruko Kebayoran Arcade 5 Blok F5-18 Pondok Pucung, Pondok Aren, Bintaro Jaya, Tangerang Selatan", telp: "02122929886", wa: "08119135531" },
  "Medikids Bogor": { alamat: "Ruko The Plaza Perumahan Bukit Cimanggu City Blok RKA No. 6 Jl. K.H. Sholeh Iskandar, Cibadak, Tanah Sareal, Kota Bogor, Jawa Barat", telp: "02512006010", wa: "08111865531" },
  "Medikids BSD": { alamat: "Ruko Mendrisio Square Jl. Jend. Sudirman No. 35, Kel. Cihuni, Kec. Pagedangan, Kab. Tangerang, Prov. Banten", telp: "02155685620", wa: "08111015531" },
  "Medikids Cibinong": { alamat: "Cibinong City Centre, Blok B No.12A, Pakansari, Kec. Cibinong, Kabupaten Bogor, Jawa Barat 16915", telp: "02138741036", wa: "08111045531" },
  "Medikids Cibubur": { alamat: "Ruko Cibubur Ardan III Unit No. 1, Jl. Alternatif Cibubur RT 001/RW 003, Kel. Jatikarya, Kec. Jatisampurna, Kota Bekasi, Jawa Barat 17435", telp: "02138853094", wa: "081183055315" },
  "Medikids Cikarang": { alamat: "Jl. Orange Country Boulevard Ruko The Hive Spark North No. N99 Kel. Cibatu, Kec. Cikarang Selatan Kab. Bekasi, Jawa Barat 17530", telp: "", wa: "081112055531" },
  "Medikids Cikupa": { alamat: "Ruko Little Ginza P 02/219 Jl. Ecopolis Boulevard Utama Selatan, Citra Raya Kel, Ciakar, Kec. Panongan, Kab. Tangerang, Prov. Banten", telp: "02159660871", wa: "08118175531" },
  "Medikids Cilegon": { alamat: "Cilegon City Square Jl. Lingkar Selatan, Kedaleman, Cibeber Kota Cilegon, Banten", telp: "02542410008", wa: "08111385531" },
  "Medikids Cipondoh": { alamat: "Jl. KH Hasyim Ashari Komplek TU No.15 C-D, RT 001 RW 07, Kel. Buaran Indah, Kec. Tangerang Kota Tangerang 15119, Provinsi Banten", telp: "02138924975", wa: "081181185531" },
  "Medikids Dago": { alamat: "Jl. Ir. H. Juanda No.25 Lantai 1, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115", telp: "02263196269", wa: "" },
  "Medikids Depok": { alamat: "Gedung Mall Pesona Square Lantai 3, Jl. Ir. H. Juanda No. 99, Kel. Baktijaya, Kec. Sukmajaya, Kota Depok, Jawa Barat", telp: "", wa: "08119925531" },
  "Medikids Grand Wisata": { alamat: "Festive Garden Blok AA 16 Nomor Unit 76-77, Kel. Lambangsari, Kec. Tambun Selatan, Kab. Bekasi, Jawa Barat", telp: "02138716200", wa: "081119755531" },
  "Medikids Green Terace": { alamat: "Pintu I TMII Green Terrace D No.2, Kel. Ceger, Kec. Cipayung, Kota Jakarta Timur, Provinsi DKI Jakarta", telp: "02129840066", wa: "08111875531" },
  "Medikids JGC": { alamat: "Ruko The Boulevard Jl. Jakarta Garden City No. 11 Kel. Cakung Timur Kec. Cakung, Jakarta Timur", telp: "02180607598", wa: "081181255312" },
  "Medikids Kalimalang": { alamat: "Jl. Kalimalang/Per Kav PTB Blok A2 No. 04 Pondok Kelapa, Duren Sawit, Jakarta Timur", telp: "02138856007", wa: "08118065531" },
  "Medikids Karawang": { alamat: "Kavling Kayana Blok XIII-E Nomor 1 dan 2 Jl. Arteri Galuh Mas, Perumahan Galuh Mas, Kelurahan Sukaharja, Kecamatan Telukjambe Timur, Kab. Karawang, Jawa Barat 41361", telp: "02675287335", wa: "081181955314" },
  "Medikids Karawaci": { alamat: "Perumahan Palem Semi, Jalan Lingkar Palem Semi Ruko CBD Nomor 15, Kel. Panunggangan Barat, Kec. Cibodas, Kota Tangerang", telp: "02138959173", wa: "081119915531" },
  "Medikids Kebon Jeruk": { alamat: "Ruko Graha Mas Jl. Perjuangan Blok C No. 3A, Kebon Jeruk Jakarta Barat", telp: "0215300006", wa: "08119465531" },
  "Medikids Kemang": { alamat: "Jl. Ampera Raya No. 5 A-B, Kel. Pejaten Barat, Kec. Pasar Minggu, Jakarta Selatan", telp: "02122715917", wa: "08111895531" },
  "Medikids Lebak Bulus": { alamat: "Komplek Bona Indah Bisnis Center No. 8W Jl. Karang Tengah Raya Blok B/1, Kel. Lebak Bulus, Kec. Cilandak, Jakarta Selatan", telp: "02138805254", wa: "081119055531" },
  "Medikids Makassar": { alamat: "Jl. Ahmad Yani No. 17 - 19, Desa/Kelurahan Pattunuang, Kec. Wajo, Kota Makassar, Provinsi Sulawesi Selatan, Kode Pos: 90174", telp: "", wa: "081181165531" },
  "Medikids Malang": { alamat: "Jl. Ciliwung No.16, Purwantoro, Kec. Blimbing, Kota Malang, Jawa Timur 65126", telp: "03414391748", wa: "081122235531" },
  "Medikids Padang": { alamat: "Jl. KIS Mangunsarkoro No. 39, Kel. Jati Baru, Kec. Padang Timur, Kota Padang, Sumatera Barat", telp: "", wa: "08118675531" },
  "Medikids Palembang": { alamat: "Jl. Jend. Sudirman No. 134 Kel. Dua-puluh Ilir Satu, Kec. Ilir Timur Satu, Kota Palembang, Sumatera Selatan", telp: "0711372646", wa: "08118715531" },
  "Medikids Pancoran Mas": { alamat: "Jalan Raya Sawangan RT.003/RW.001 Kel. Mampang, Kec. Pancoran Mas, Kota Depok, Jawa Barat", telp: "02138750054", wa: "081188075531" },
  "Medikids Pondok Indah": { alamat: "Jl. Sultan Iskandar Muda No. 17 Kebayoran Lama Selatan, Kebayoran Lama, Jakarta Selatan", telp: "0217221370", wa: "08119321531" },
  "Medikids Rawamangun": { alamat: "Jalan Paus No. 91E RT.001/RW.002 Kel. Jati, Kec. Pulogadung, Jakarta Timur", telp: "02138858075", wa: "081119753531" },
  "Medikids Rempoa": { alamat: "Jalan RC Veteran 29 , Desa/Kelurahan Bintaro, Kec. Pesanggrahan, Kota Adm. Jakarta Selatan, Provinsi DKI Jakarta, Kode Pos: 12330", telp: "02138802129", wa: "081119985531" },
  "Medikids Sawangan": { alamat: "Jl. Ir. Muchtar NO. 38, Bojongsari Lama, Bojongsari Kota Depok, Jawa Barat", telp: "02518608370", wa: "0811815531" },
  "Medikids Semarang": { alamat: "Jalan Main Boulevard Citraland BSB City, The Ivy Park Arcade Blok A1 No. 8, Kel. Pesantren, Kec. Mijen, Kota Semarang", telp: "02435321078", wa: "081119705531" },
  "Medikids Serpong (Ciater BSD)": { alamat: "Alfresco Dining Tipe Ruko Nomor 03, Jalan Lingkar Timur BSD, Kelurahan Rawa Mekarjaya, Kec. Serpong, Kota Tangerang Selatan, Provinsi Banten, 15310", telp: "02138938018", wa: "081110155531" },
  "Medikids Solo": { alamat: "Ruko The Park C2 RT 006/RW 004, Kel. Madegondo, Kec. Grogol, Kab. Sukoharjo, Prov. Jawa Tengah, 57552", telp: "02716007041", wa: "081181245531" },
  "Medikids Sunter": { alamat: "Jalan Danau Agung 2 Blok E-10 No. 22 C, Kel. Danau Sunter, Kec. Tanjung Priok, Jakarta Utara", telp: "02138888046", wa: "081188085531" },
  "Medikids Surabaya": { alamat: "Jl. Dr. Ir. H. Soekarno S-3/214-K Kel. Klampis Ngasem Kec. Sukolilo Kota Surabaya,Jawa Timur", telp: "03135954098", wa: "081188255313" },
};
