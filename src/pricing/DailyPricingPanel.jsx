import React, { useState, useEffect, useMemo } from "react";
import {
  applyBulkPriceAdjustment,
  downloadPriceSheetCsv,
  normalizeGoogleSheetCsvUrl,
  parsePriceSheetCsv,
  parseRupiahNumber
} from "./priceStorage";

export function DailyPricingPanel({
  pricingState,
  onPublishPricing,
  onResetPricing,
  formatIDR
}) {
  const [draftItems, setDraftItems] = useState(pricingState.items);
  const [updatedBy, setUpdatedBy] = useState(pricingState.updatedBy || "Tim Marketing PT CMB");
  const [sheetUrl, setSheetUrl] = useState(pricingState.sheetUrl || "");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Semua");

  const [toolTab, setToolTab] = useState("sheets");
  const [csvPasteText, setCsvPasteText] = useState("");
  const [importFeedback, setImportFeedback] = useState(null);
  const [isFetchingSheet, setIsFetchingSheet] = useState(false);

  const [bulkCategory, setBulkCategory] = useState("Semua");
  const [bulkMode, setBulkMode] = useState("percent");
  const [bulkValue, setBulkValue] = useState("");

  useEffect(() => {
    setDraftItems(pricingState.items);
    setSheetUrl(pricingState.sheetUrl || "");
    setUpdatedBy(pricingState.updatedBy || "Tim Marketing PT CMB");
  }, [pricingState]);

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(draftItems.map((it) => it.category)))],
    [draftItems]
  );

  const savedByCode = useMemo(
    () => new Map(pricingState.items.map((it) => [it.code, it])),
    [pricingState.items]
  );

  const changedCount = useMemo(() => {
    return draftItems.filter((item) => {
      const saved = savedByCode.get(item.code);
      if (!saved) return true;
      return (
        saved.price !== item.price ||
        saved.stock !== item.stock ||
        Boolean(saved.needsConfirm) !== Boolean(item.needsConfirm)
      );
    }).length;
  }, [draftItems, savedByCode]);

  const confirmRequiredCount = useMemo(
    () => draftItems.filter((it) => it.needsConfirm).length,
    [draftItems]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return draftItems.filter((item) => {
      if (categoryFilter !== "Semua" && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [draftItems, searchQuery, categoryFilter]);

  const handleItemChange = (code, patch) => {
    setDraftItems((prev) =>
      prev.map((item) => (item.code === code ? { ...item, ...patch } : item))
    );
  };

  const handleApplyCsvText = (rawText, sourceLabel) => {
    const result = parsePriceSheetCsv(rawText, draftItems);
    if (result.matchedCount === 0) {
      setImportFeedback({
        type: "error",
        message:
          result.skippedRows[0] ||
          "Tidak ada kode material yang cocok. Pastikan memakai kode katalog seperti PK-4040-20."
      });
      return;
    }

    setDraftItems(result.updatedItems);
    setImportFeedback({
      type: "success",
      message: `${result.matchedCount} item harga dimuat ke draft dari ${sourceLabel}. Periksa tabel lalu klik Publikasikan Harga Hari Ini.${
        result.skippedRows.length > 0 ? ` (${result.skippedRows.length} baris dilewati.)` : ""
      }`
    });
  };

  const handleCsvFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      setCsvPasteText(text);
      handleApplyCsvText(text, `file ${file.name}`);
    };
    reader.onerror = () => {
      setImportFeedback({
        type: "error",
        message: "Gagal membaca file CSV. Pastikan format file berupa .csv UTF-8."
      });
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleFetchGoogleSheet = async () => {
    const csvUrl = normalizeGoogleSheetCsvUrl(sheetUrl);
    if (!csvUrl) {
      setImportFeedback({
        type: "error",
        message: "Masukkan tautan Google Sheets atau URL file CSV yang valid."
      });
      return;
    }

    setIsFetchingSheet(true);
    setImportFeedback(null);
    try {
      const response = await fetch(csvUrl, { method: "GET" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const csvText = await response.text();
      if (csvText.trim().startsWith("<!DOCTYPE") || csvText.trim().startsWith("<html")) {
        throw new Error("SHEET_NOT_PUBLIC");
      }
      const result = parsePriceSheetCsv(csvText, draftItems);
      if (result.matchedCount === 0) {
        setImportFeedback({
          type: "error",
          message:
            "Tautan terbuka tetapi tidak ada kode katalog yang cocok. Unduh Template CSV agar nama kolom sesuai."
        });
      } else {
        setDraftItems(result.updatedItems);
        onPublishPricing({
          items: result.updatedItems,
          updatedBy: updatedBy.trim() || "Tim Marketing PT CMB",
          source: "sheets",
          sheetUrl: sheetUrl.trim()
        });
        setImportFeedback({
          type: "success",
          message: `${result.matchedCount} harga berhasil ditarik dari Google Sheets dan langsung dipublikasikan ke portal pelanggan.`
        });
      }
    } catch (err) {
      const isNotPublic = err?.message === "SHEET_NOT_PUBLIC";
      setImportFeedback({
        type: "error",
        message: isNotPublic
          ? "Google Sheets masih privat. Buka menu File > Bagikan > Publikasikan ke web (format CSV), atau salin isinya ke kotak tempel CSV di bawah."
          : "Gagal menarik tautan Google Sheets (akses privat atau dibatasi browser/CORS). Gunakan publikasi CSV atau unggah file CSV."
      });
    } finally {
      setIsFetchingSheet(false);
    }
  };

  const handleApplyBulk = () => {
    const numeric = Number(String(bulkValue).replace(",", "."));
    if (!Number.isFinite(numeric) || numeric === 0) {
      setImportFeedback({
        type: "error",
        message: "Masukkan angka perubahan selain 0 (contoh: 2 untuk naik 2%, atau -10000 untuk turun Rp 10.000)."
      });
      return;
    }
    const next = applyBulkPriceAdjustment(draftItems, {
      category: bulkCategory,
      mode: bulkMode,
      value: numeric
    });
    setDraftItems(next);
    setImportFeedback({
      type: "success",
      message: `Penyesuaian ${bulkMode === "percent" ? `${numeric > 0 ? "+" : ""}${numeric}%` : `${numeric > 0 ? "+" : ""}${formatIDR(numeric)}`} diterapkan ke draft (${bulkCategory}). Klik Publikasikan Harga Hari Ini untuk mengaktifkan.`
    });
  };

  const handlePublish = () => {
    const sanitized = draftItems.map((item) => {
      const saved = savedByCode.get(item.code);
      const validPrice = Number(item.price) >= 1000 ? Math.round(Number(item.price)) : (saved?.price || 1000);
      return { ...item, price: validPrice };
    });
    setDraftItems(sanitized);
    onPublishPricing({
      items: sanitized,
      updatedBy: updatedBy.trim() || "Tim Marketing PT CMB",
      source: importFeedback?.type === "success" && toolTab === "sheets" ? "csv" : "manual",
      sheetUrl: sheetUrl.trim()
    });
    setImportFeedback(null);
  };

  const sourceLabelMap = {
    default: "Bawaan demo",
    manual: "Edit manual staf",
    csv: "Impor CSV / Excel",
    sheets: "Sinkron Google Sheets"
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-[#F4F7FA] border border-[#D5DFE7] border-t-[3px] border-t-[#10233A] rounded-lg p-4">
          <p className="text-xs font-medium text-[#4B5F73]">Pembaruan harga terakhir</p>
          <p className="text-base font-bold text-[#10233A] mt-1.5 leading-snug">
            {pricingState.updatedAt}
          </p>
          <p className="text-xs text-[#4B5F73] mt-1">
            {pricingState.updatedBy} · {sourceLabelMap[pricingState.source] || "Edit manual"}
          </p>
        </div>

        <div className="bg-white border border-[#D5DFE7] rounded-lg p-4">
          <p className="text-xs font-medium text-[#4B5F73]">Status perubahan draft</p>
          <p className={`kpi-display mt-1 ${changedCount > 0 ? "text-[#1D4ED8]" : "text-[#15803D]"}`}>
            {changedCount > 0 ? `${changedCount} item` : "Sinkron"}
          </p>
          <p className="text-xs text-[#4B5F73] mt-1">
            {changedCount > 0
              ? "Belum dipublikasikan ke portal pelanggan"
              : "Seluruh 20 item sama dengan portal pelanggan"}
          </p>
        </div>

        <div className="bg-white border border-[#D5DFE7] rounded-lg p-4">
          <p className="text-xs font-medium text-[#4B5F73]">Item perlu konfirmasi WA</p>
          <p className={`kpi-display mt-1 ${confirmRequiredCount > 0 ? "text-[#B45309]" : "text-[#10233A]"}`}>
            {confirmRequiredCount}
          </p>
          <p className="text-xs text-[#4B5F73] mt-1">
            Menampilkan penanda cek harga ke marketing
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#D5DFE7] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5DFE7] pb-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setToolTab("sheets")}
              className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold border ${
                toolTab === "sheets"
                  ? "bg-[#10233A] text-white border-[#10233A]"
                  : "bg-white text-[#4B5F73] border-[#D5DFE7] hover:bg-[#F4F7FA]"
              }`}
            >
              Impor CSV / Google Sheets
            </button>
            <button
              type="button"
              onClick={() => setToolTab("bulk")}
              className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold border ${
                toolTab === "bulk"
                  ? "bg-[#10233A] text-white border-[#10233A]"
                  : "bg-white text-[#4B5F73] border-[#D5DFE7] hover:bg-[#F4F7FA]"
              }`}
            >
              Penyesuaian massal pasar (%/Rp)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadPriceSheetCsv(draftItems)}
              className="min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold border border-[#b8c9d9] bg-white hover:bg-[#eff5fb] text-[#17479b]"
            >
              Unduh Template CSV
            </button>
            <button
              type="button"
              onClick={onResetPricing}
              className="min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-700"
            >
              Reset Harga Awal
            </button>
          </div>
        </div>

        {toolTab === "sheets" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2.5 p-3.5 rounded-lg bg-[#F4F7FA] border border-[#D5DFE7]">
              <label htmlFor="pricing-sheet-url" className="block text-xs font-bold text-[#10233A]">
                Tautan Google Sheets Publik (CSV)
              </label>
              <p className="text-xs text-[#4B5F73] leading-relaxed">
                Tempel link Google Sheets tim marketing (setel <em>Publikasikan ke web → CSV</em> atau bagikan publik) agar cukup 1 klik setiap pagi.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="pricing-sheet-url"
                  type="url"
                  value={sheetUrl}
                  onChange={(e) => setSheetUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                  className="flex-1 min-h-[40px] px-3 py-1.5 rounded-md bg-white border border-[#abbac8] text-xs sm:text-sm text-[#10233A]"
                />
                <button
                  type="button"
                  disabled={isFetchingSheet || !sheetUrl.trim()}
                  onClick={handleFetchGoogleSheet}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-md bg-[#1D4ED8] hover:bg-[#163EB0] disabled:opacity-50 text-white text-xs font-bold whitespace-nowrap"
                >
                  {isFetchingSheet ? "Menarik..." : "Tarik dari Sheets"}
                </button>
              </div>
            </div>

            <div className="space-y-2.5 p-3.5 rounded-lg bg-[#F4F7FA] border border-[#D5DFE7]">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <label htmlFor="pricing-csv-paste" className="text-xs font-bold text-[#10233A]">
                  Unggah File CSV atau Tempel Baris Excel
                </label>
                <label className="inline-flex items-center min-h-[32px] px-2.5 py-1 rounded-md border border-[#b8c9d9] bg-white hover:bg-[#eff5fb] text-xs font-semibold text-[#17479b] cursor-pointer">
                  <span>Pilih file .csv</span>
                  <input
                    type="file"
                    accept=".csv,.txt"
                    onChange={handleCsvFileUpload}
                    className="sr-only"
                  />
                </label>
              </div>
              <textarea
                id="pricing-csv-paste"
                rows={3}
                value={csvPasteText}
                onChange={(e) => setCsvPasteText(e.target.value)}
                placeholder={"Kode,Harga_Harian_IDR,Stok_Simulasi\nPK-4040-20,170000,420\nPH-48-20,605000,220"}
                className="w-full px-3 py-2 rounded-md bg-white border border-[#abbac8] text-xs font-mono text-[#10233A]"
              />
              <button
                type="button"
                disabled={!csvPasteText.trim()}
                onClick={() => handleApplyCsvText(csvPasteText, "teks CSV")}
                className="min-h-[38px] px-3.5 py-1.5 rounded-md border border-[#b8c9d9] bg-white hover:bg-[#eff5fb] disabled:opacity-50 text-xs font-bold text-[#17479b]"
              >
                Muat CSV ke Draft Tabel
              </button>
            </div>
          </div>
        )}

        {toolTab === "bulk" && (
          <div className="p-3.5 rounded-lg bg-[#F4F7FA] border border-[#D5DFE7] space-y-3">
            <p className="text-xs text-[#4B5F73]">
              Gunakan saat info supplier WA pagi mengabarkan kenaikan/penurunan serentak (angka persentase otomatis dibulatkan ke Rp 1.000 terdekat).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
              <div>
                <label htmlFor="bulk-cat" className="block text-xs font-semibold text-[#10233A] mb-1">
                  Kategori baja
                </label>
                <select
                  id="bulk-cat"
                  value={bulkCategory}
                  onChange={(e) => setBulkCategory(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-md bg-white border border-[#abbac8] text-xs sm:text-sm text-[#10233A]"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "Semua" ? "Semua kategori (20 item)" : cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bulk-mode" className="block text-xs font-semibold text-[#10233A] mb-1">
                  Jenis perubahan
                </label>
                <select
                  id="bulk-mode"
                  value={bulkMode}
                  onChange={(e) => setBulkMode(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-md bg-white border border-[#abbac8] text-xs sm:text-sm text-[#10233A]"
                >
                  <option value="percent">Persentase (%)</option>
                  <option value="nominal">Nominal tetap (Rp)</option>
                </select>
              </div>
              <div>
                <label htmlFor="bulk-val" className="block text-xs font-semibold text-[#10233A] mb-1">
                  Nilai (+ naik / - turun)
                </label>
                <input
                  id="bulk-val"
                  type="text"
                  inputMode="decimal"
                  value={bulkValue}
                  onChange={(e) => setBulkValue(e.target.value)}
                  placeholder={bulkMode === "percent" ? "Contoh: 2 atau -1.5" : "Contoh: 10000 atau -5000"}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-md bg-white border border-[#abbac8] text-xs sm:text-sm text-[#10233A]"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyBulk}
                className="min-h-[40px] px-3.5 py-2 rounded-md bg-[#10233A] hover:bg-slate-800 text-white text-xs font-bold"
              >
                Terapkan ke Draft
              </button>
            </div>
          </div>
        )}

        {importFeedback && (
          <div
            role={importFeedback.type === "error" ? "alert" : "status"}
            className={`px-3.5 py-2.5 rounded-md border text-xs font-medium ${
              importFeedback.type === "error"
                ? "bg-amber-50 border-[#D97706] text-amber-950"
                : "bg-emerald-50 border-[#15803D] text-emerald-950"
            }`}
          >
            {importFeedback.message}
          </div>
        )}
      </div>

      <div className="ledger-panel bg-white border border-[#D5DFE7] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 border-b border-[#D5DFE7] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#10233A]">
              Daftar harga jual harian (per batang / lembar utuh)
            </h2>
            <p className="text-xs text-[#4B5F73] mt-0.5">
              Perubahan berlaku untuk penawaran baru setelah dipublikasikan; order yang sudah masuk antrean tetap menjaga harga saat dikunci.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="pricing-pic-name">Nama PIC pengubah harga</label>
            <input
              id="pricing-pic-name"
              type="text"
              value={updatedBy}
              onChange={(e) => setUpdatedBy(e.target.value)}
              placeholder="Nama PIC (mis. Kakak 1)"
              className="min-h-[40px] px-3 py-1.5 rounded-md bg-white border border-[#abbac8] text-xs text-[#10233A] w-44"
            />
            <button
              type="button"
              onClick={handlePublish}
              className="min-h-[40px] px-4 py-2 rounded-md bg-[#1D4ED8] hover:bg-[#163EB0] text-white text-xs sm:text-sm font-bold"
            >
              Publikasikan Harga Hari Ini{changedCount > 0 ? ` (${changedCount})` : ""}
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari kode atau nama material"
            placeholder="Cari kode (mis. PK-4040) atau nama baja"
            className="flex-1 min-h-[42px] px-3 py-2 rounded-md border border-[#abbac8] text-sm text-[#10233A]"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter kategori baja"
            className="min-h-[42px] px-3 py-2 rounded-md border border-[#abbac8] text-sm text-[#10233A] bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "Semua" ? "Semua kategori" : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#D5DFE7] text-xs text-[#4B5F73]">
                <th className="py-2.5 pr-3 font-semibold">Kode &amp; material</th>
                <th className="py-2.5 px-2 font-semibold">Satuan</th>
                <th className="py-2.5 px-3 font-semibold">Harga harian (Rp)</th>
                <th className="py-2.5 px-3 font-semibold">Stok</th>
                <th className="py-2.5 pl-3 font-semibold">Status di portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EBF0]">
              {filteredItems.map((item) => {
                const saved = savedByCode.get(item.code);
                const diff = saved ? item.price - saved.price : 0;
                const isModified =
                  saved &&
                  (saved.price !== item.price ||
                    saved.stock !== item.stock ||
                    Boolean(saved.needsConfirm) !== Boolean(item.needsConfirm));

                return (
                  <tr key={item.code} className={isModified ? "bg-[#F4F8FF]" : undefined}>
                    <td className="py-3 pr-3">
                      <span className="font-mono text-[11px] font-semibold text-[#4B5F73]">
                        {item.code} · {item.category}
                      </span>
                      <p className="font-semibold text-[#10233A]">{item.name}</p>
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap font-semibold text-[#4B5F73]">
                      {item.unit}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label={`Harga ${item.name}`}
                          value={item.price > 0 ? item.price.toLocaleString("id-ID") : ""}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, "");
                            handleItemChange(item.code, { price: digits ? parseInt(digits, 10) : 0 });
                          }}
                          onBlur={() => {
                            if (!item.price || item.price < 1000) {
                              handleItemChange(item.code, { price: saved?.price || 1000 });
                            }
                          }}
                          className="w-32 min-h-[38px] px-2.5 py-1 rounded-md border border-[#abbac8] bg-white font-semibold text-[#10233A] text-right"
                        />
                        {diff !== 0 && (
                          <span
                            className={`text-[11px] font-bold ${
                              diff > 0 ? "text-[#B45309]" : "text-[#15803D]"
                            }`}
                          >
                            {diff > 0 ? `+${formatIDR(diff)}` : formatIDR(diff)}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <input
                        type="number"
                        min={0}
                        aria-label={`Stok ${item.name}`}
                        value={item.stock}
                        onChange={(e) =>
                          handleItemChange(item.code, {
                            stock: Math.max(0, parseInt(e.target.value, 10) || 0)
                          })
                        }
                        className="w-20 min-h-[38px] px-2 py-1 rounded-md border border-[#abbac8] bg-white text-[#10233A] text-right"
                      />
                    </td>
                    <td className="py-3 pl-3 whitespace-nowrap">
                      <label className="inline-flex items-center gap-2 text-xs text-[#344b60] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(item.needsConfirm)}
                          onChange={(e) =>
                            handleItemChange(item.code, { needsConfirm: e.target.checked })
                          }
                          className="w-4 h-4 accent-[#D97706] rounded cursor-pointer"
                        />
                        <span className={item.needsConfirm ? "font-semibold text-[#B45309]" : ""}>
                          {item.needsConfirm ? "Perlu konfirmasi WA" : "Harga aktif"}
                        </span>
                      </label>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
