/* =========================================================
   config.js — ImplantKu
   SATU-SATUNYA tempat menyimpan URL Web App (webhook).
   Kalau URL Web App berubah (deploy baru), CUKUP ganti di SINI.
   Semua file (cro-dashboard.html, index.html, pasien.html)
   membaca dari sini.
   ========================================================= */
window.IMPLANTKU_CONFIG = {
  // URL Web App Apps Script (Deploy > Manage deployments)
  WEB_APP_URL: "/*** =======================================================
     Code.gs — ImplantKu
     Berisi: terima form, simpan ke sheet, kirim ke n8n
     (WA otomatis ke KLINIK via WAHA nomor BD Support; klinik
     yang meneruskan ke pasien pakai link/template dari n8n),
     data untuk pasien.html, dan API untuk Dashboard CRO.
     File watzap.gs SUDAH TIDAK DIPAKAI — hapus dari proyek.
     ======================================================= ***/

const BASE_URL   = 'https://mhdcbusdev.github.io/ImplantKu/pasien.html';
const SHEET_NAME = 'Data Estimasi';

/*** ---------- KONFIG n8n ---------- ***/
const N8N_WEBHOOK = 'https://n8n.mhdc.co.id/webhook/implantku';
const N8N_SECRET  = 'GU8RZv0u55MUcX5uIbLZoyUW8yBd2PNF';

// MODE TES: isi nomor di array ini kalau suatu saat mau tes dulu
// (hanya HP pasien = nomor ini yang dikirim otomatis).
// Kosong [] = LIVE, semua estimasi langsung terkirim otomatis.
const N8N_NOMOR_TES = [];

/*** TERIMA DATA DARI FORM (index.html) ***/
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    const data = JSON.parse(e.postData.contents || "{}");

    const linkEstimasi = data.link || "";

    const idEstimasi = "IK" +
      Utilities.formatDate(new Date(), "Asia/Jakarta", "yyMMdd") +
      String(sheet.getLastRow()).padStart(3, "0");

    const shortLink = BASE_URL + "?id=" + idEstimasi;

    // --- Anti dobel berdasarkan Link Estimasi ---
    if (linkEstimasi) {
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        const links = sheet.getRange(2, 23, lastRow - 1, 1).getValues().flat();
        if (links.includes(linkEstimasi)) {
          return jsonOutput({ status: "duplicate_skip" });
        }
      }
    }

    const tambahanArr = data.penunjang || [];
    const tambahanDetail = tambahanArr.map(x => x.name + ": " + x.price).join(" | ");
    const tambahanTotal = tambahanArr.reduce((s, x) => s + (Number(x.price) || 0), 0);
    const grandTotal = Number(data.grandTotal || 0);

    // --- Tulis baris (29 kolom) ---
    sheet.appendRow([
      Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm:ss"), // 1  Timestamp
      data.tanggalPeriksa || "",                  // 2  Tanggal Periksa
      data.namaPasien || "",                      // 3  Nama Pasien
      data.usia || "",                            // 4  Usia
      "'" + cleanPhone(data.noHp),                // 5  No HP Pasien
      data.klinik || "",                          // 6  Klinik
      "'" + cleanPhone(data.noKlinik),            // 7  WA Klinik
      data.dokter || "",                          // 8  Dokter
      data.jumlahGigi || "",                      // 9  Jumlah Gigi
      data.daftarGigi || "",                      // 10 Daftar Gigi
      data.pembayaran || "",                      // 11 Pembayaran
      data.brandImplant || "",                    // 12 Brand Implant
      data.hargaImplant || "",                    // 13 Harga Implant / Gigi
      data.crown || "",                           // 14 Crown
      data.hargaCrown || "",                      // 15 Harga Crown / Gigi
      "",                                         // 16 Bone Graft (kosong)
      "",                                         // 17 Harga Bone Graft (kosong)
      data.subtotalPerGigi || "",                 // 18 Subtotal Per Gigi
      data.totalTindakanUtama || "",              // 19 Total Tindakan Utama
      tambahanDetail,                             // 20 Tindakan Tambahan Detail
      tambahanTotal || "",                        // 21 Total Tindakan Tambahan
      grandTotal || "",                           // 22 Grand Total Estimasi
      linkEstimasi,                               // 23 Link Estimasi
      shortLink,                                  // 24 Link Pendek
      "Belum dikirim",                            // 25 Status WA Pasien
      "",                                         // 26 Status WA Klinik
      "",                                         // 27 Follow Up
      data.catatan || "",                         // 28 Catatan
      idEstimasi + " | " + JSON.stringify(data)   // 29 ID + JSON cadangan
    ]);

    const row = sheet.getLastRow();

    // --- Kirim ke n8n → WA otomatis ke pasien + klinik ---
    const n8nRes = kirimKeN8n(data, idEstimasi, shortLink, row, sheet);

    return jsonOutput({
      status: "success",
      id: idEstimasi,
      shortLink: shortLink,
      kirimOtomatis: n8nRes
    });

  } catch (err) {
    Logger.log("doPost ERROR: " + err.message);
    return jsonOutput({ status: "error", message: err.message });
  } finally {
    lock.releaseLock();
  }
}

/*** KIRIM DATA KE n8n ***/
function kirimKeN8n(data, idEstimasi, shortLink, row, sheet) {
  try {
    const hp = cleanPhone(data.noHp);
    let nomorKlinik = cleanPhone(data.noKlinik);

    // ---- mode tes ----
    if (N8N_NOMOR_TES.length) {
      if (N8N_NOMOR_TES.indexOf(hp) === -1) {
        Logger.log("Mode tes: " + idEstimasi + " tidak dikirim otomatis (HP " + hp + ")");
        return { ok: false, info: "mode tes - tidak dikirim" };
      }
      nomorKlinik = N8N_NOMOR_TES[0];
    }

    const payload = {
      id: idEstimasi,
      nama: data.namaPasien || "",
      usia: data.usia || "",
      hp: hp,
      klinik: data.klinik || "",
      nomorklinik: nomorKlinik,
      dokter: data.dokter || "",
      tgl: data.tanggalPeriksa || "",
      jumlahGigi: data.jumlahGigi || "",
      daftarGigi: data.daftarGigi || "",
      pembayaran: data.pembayaran || "",
      brandImplant: data.brandImplant || "",
      crown: data.crown || "",
      grandTotal: data.grandTotal || 0,
      link: shortLink
    };

    const res = UrlFetchApp.fetch(N8N_WEBHOOK, {
      method: "post",
      contentType: "application/json",
      headers: { "x-implantku-secret": N8N_SECRET },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    const code = res.getResponseCode();
    const ok = code === 200;
    Logger.log("n8n ImplantKu " + idEstimasi + " | HTTP " + code + " | " + res.getContentText());

    const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm");
    if (ok) {
      // Pasien TIDAK dikirimi langsung. Kolom 25 tetap "Belum dikirim"
      // sampai klinik/CRO menandai "Terkirim" di Dashboard CRO.
      sheet.getRange(row, 26).setValue("Terkirim ke klinik (" + stamp + ")");
    } else {
      sheet.getRange(row, 26).setValue("Gagal kirim ke n8n (HTTP " + code + ")");
    }
    return { ok: ok, info: "HTTP " + code };

  } catch (err) {
    // gagal kirim WA tidak boleh membatalkan penyimpanan data
    Logger.log("Gagal kirim ke n8n: " + err.message);
    try { sheet.getRange(row, 26).setValue("Gagal kirim ke n8n: " + err.message); } catch (e2) {}
    return { ok: false, info: err.message };
  }
}

/*** ROUTER GET ***/
function doGet(e) {
  const action = (e.parameter.action || "").trim();
  if (action === "list")        return listEstimasi(e);
  if (action === "markSent")    return markStatus(e, "Terkirim");
  if (action === "markPending") return markStatus(e, "Belum dikirim");
  return getPasienData(e); // default: pasien.html?id=...
}

/*** DAFTAR ESTIMASI UNTUK DASHBOARD CRO ***/
function listEstimasi(e) {
  const limit = Math.min(Number(e.parameter.limit) || 80, 300);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return jsonOutput({ status: "success", data: [] });

  const startRow = Math.max(2, lastRow - limit + 1);
  const count = lastRow - startRow + 1;
  const values = sheet.getRange(startRow, 1, count, 29).getValues();

  const out = [];
  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const rowNumber = startRow + i;

    const col29 = String(row[28] || "");
    const sep = col29.indexOf(" | ");
    const id = sep > -1 ? col29.substring(0, sep) : "";

    const namaPasien = row[2] || "Pasien";
    const noHp       = cleanPhone(row[4]);
    const klinik     = row[5] || "";
    const dokter     = row[7] || "";
    const shortLink  = row[23] || (id ? (BASE_URL + "?id=" + id) : "");
    const grandTotal = Number(row[21] || 0);
    const statusWA   = row[24] || "Belum dikirim";

    const pesan = buildPasienMessage({ namaPasien, klinik, dokter, shortLink });
    const waPasienLink = noHp
      ? ("https://wa.me/" + noHp + "?text=" + encodeURIComponent(pesan))
      : "";

    out.push({
      row: rowNumber, id: id, timestamp: row[0] || "",
      tanggalPeriksa: row[1] || "", namaPasien: namaPasien, noHp: noHp,
      klinik: klinik, dokter: dokter, jumlahGigi: row[8] || "",
      grandTotal: grandTotal, shortLink: shortLink, statusWA: statusWA,
      followUp: row[26] || "", waPasienLink: waPasienLink
    });
  }

  out.reverse(); // terbaru di atas
  return jsonOutput({ status: "success", data: out, total: out.length });
}

/*** TEMPLATE PESAN PASIEN untuk kirim ULANG manual via Dashboard CRO ***/
// Disamakan dengan template di n8n (yang dikirim ke WA klinik).
function buildPasienMessage(d) {
  const namaKlinik = d.klinik || "klinik kami";
  const namaDokter = d.dokter || "dokter kami";
  return (
"Halo, " + (d.namaPasien || "Bapak/Ibu") + " 👋\n\n" +
"Terima kasih sudah berkonsultasi implant gigi di " + namaKlinik + " bersama " + namaDokter + ". 🦷✨\n\n" +
"Berikut rencana perawatan & estimasi biaya implant Anda. Silakan dibuka melalui link berikut :\n\n" +
(d.shortLink || "") + "\n\n" +
"Jika ada yang ingin ditanyakan atau ingin langsung menjadwalkan tindakan, silakan balas pesan ini ya. Kami siap membantu! 😊\n\n" +
"Salam sehat dan senyum menawan,\nTim " + namaKlinik
  );
}

/*** TANDAI STATUS KIRIM KE PASIEN (kolom 25) ***/
function markStatus(e, statusText) {
  const rowNumber = Number(e.parameter.row);
  if (!rowNumber || rowNumber < 2) {
    return jsonOutput({ status: "error", message: "Nomor baris tidak valid" });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    let value = statusText;
    if (statusText === "Terkirim") {
      const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm");
      value = "Terkirim (" + stamp + ")";
    }
    sheet.getRange(rowNumber, 25).setValue(value);
    return jsonOutput({ status: "success", row: rowNumber, statusWA: value });
  } catch (err) {
    return jsonOutput({ status: "error", message: err.message });
  } finally {
    lock.releaseLock();
  }
}

/*** DATA UNTUK HALAMAN PASIEN (pasien.html?id=...) ***/
function getPasienData(e) {
  const id = e.parameter.id || "";
  if (!id) return jsonOutput({ status: "error", message: "ID kosong" });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return jsonOutput({ status: "error", message: "Data kosong" });

  const values = sheet.getRange(2, 1, lastRow - 1, 29).getValues();

  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const col29 = String(row[28] || "");
    const sep = col29.indexOf(" | ");
    const savedId = sep > -1 ? col29.substring(0, sep) : "";
    const jsonStr = sep > -1 ? col29.substring(sep + 3) : col29;

    if (String(savedId) === String(id)) {
      let saved = {};
      try { saved = JSON.parse(jsonStr || "{}"); } catch (err) { saved = {}; }

      let penunjang = parsePenunjang(saved.biayaPenunjangDetail || row[19]);
      const legacyBoneGraft = saved.boneGraft || null;
      if (legacyBoneGraft && legacyBoneGraft.name && legacyBoneGraft.price > 0) {
        const alreadyIn = penunjang.some(p => p.name === legacyBoneGraft.name);
        if (!alreadyIn) {
          penunjang = [{ name: legacyBoneGraft.name, price: legacyBoneGraft.price }, ...penunjang];
        }
      }

      const result = {
        name: saved.namaPasien || row[2] || "Pasien",
        age: saved.usia || row[3] || "",
        doctor: saved.dokter || row[7] || "",
        date: saved.tanggalPeriksa || row[1] || "",
        phone: saved.noHp || row[4] || "",
        clinicName: saved.klinik || row[5] || "",
        clinicPhone: saved.noKlinik || row[6] || "",
        teeth: parseTeeth(saved.daftarGigi || row[9]),
        note: saved.catatan || row[27] || "",
        payType: saved.pembayaran || row[10] || "",
        brand: saved.brandImplant || row[11] || "",
        implantPrice: Number(saved.hargaImplant || row[12] || 0),
        crownName: saved.crown || row[13] || "",
        crownPrice: Number(saved.hargaCrown || row[14] || 0),
        boneGraft: null,
        penunjang: penunjang
      };
      return jsonOutput({ status: "success", data: result });
    }
  }
  return jsonOutput({ status: "error", message: "ID tidak ditemukan" });
}

/*** TES: kirim 1 estimasi palsu ke n8n (pakai nomor tes) ***/
function testKirimN8n() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const dummy = {
    namaPasien: "Tes ImplantKu", usia: "30", noHp: N8N_NOMOR_TES[0] || "6285171087351",
    klinik: "Medikids Test", noKlinik: "6285171087351", dokter: "drg. Tes",
    tanggalPeriksa: Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd"),
    jumlahGigi: 1, daftarGigi: "14", pembayaran: "pribadi",
    brandImplant: "Essential Implant", crown: "Metal Porcelain", grandTotal: 13950000
  };
  // row & sheet dipakai untuk update status; pakai baris terakhir hanya untuk tes log
  const hasil = kirimKeN8n(dummy, "IKTES001", BASE_URL + "?id=IKTES001", null, {
    getRange: function(){ return { setValue: function(){} }; }
  });
  Logger.log("HASIL testKirimN8n -> " + JSON.stringify(hasil));
}

/*** HELPER UMUM ***/
function cleanPhone(phone) {
  let s = String(phone == null ? "" : phone).trim();
  if (s.indexOf(".") > -1) s = s.split(".")[0];
  s = s.replace(/\D/g, "");
  if (!s) return "";
  if (s.startsWith("620")) s = "62" + s.substring(3);
  else if (s.startsWith("0")) s = "62" + s.substring(1);
  else if (s.startsWith("8")) s = "62" + s;
  return s;
}
function formatRupiah(value) {
  value = String(value || "0").replace(/\D/g, "");
  if (!value) return "0";
  return value.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function parseTeeth(value) {
  if (!value) return [];
  return String(value).split(",").map(x => Number(x.trim())).filter(Boolean);
}
function parsePenunjang(value) {
  if (!value) return [];
  return String(value).split("|").map(item => {
    const parts = item.split(":");
    return { name: (parts[0] || "").trim(),
             price: Number(String(parts[1] || "").replace(/\D/g, "")) || 0 };
  }).filter(x => x.name);
}
function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}",

  // Base link halaman pasien (biasanya tidak berubah)
  BASE_URL: "https://mhdcbusdev.github.io/ImplantKu/pasien.html",

  // Nomor WhatsApp CRO — tujuan notifikasi dari anak klinik
  CRO_WA: "6285162717531"
};
