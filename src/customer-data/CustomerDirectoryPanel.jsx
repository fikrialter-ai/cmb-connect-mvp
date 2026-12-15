import React, { useState, useMemo } from "react";
import { downloadCustomersCsv, downloadCustomersJson } from "./customerStorage";

export function CustomerDirectoryPanel({
  customers,
  onClearSimulationCustomers,
  formatIDR
}) {
  const [query, setQuery] = useState("");
  const [filterMode, setFilterMode] = useState("all");

  const stats = useMemo(() => {
    const realCount = customers.filter((c) => c.entryType !== "simulation").length;
    const quoteOnlyCount = customers.filter((c) => c.status !== "submitted_order").length;
    const orderedCount = customers.filter((c) => c.status === "submitted_order").length;
    return {
      total: customers.length,
      realCount,
      quoteOnlyCount,
      orderedCount
    };
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      if (filterMode === "real" && c.entryType === "simulation") return false;
      if (filterMode === "followup" && c.status === "submitted_order") return false;
      if (!q) return true;
      return (
        String(c.name || "").toLowerCase().includes(q) ||
        String(c.companyName || "").toLowerCase().includes(q) ||
        String(c.phone || "").toLowerCase().includes(q) ||
        String(c.segment || "").toLowerCase().includes(q) ||
        String(c.lastOrderId || "").toLowerCase().includes(q)
      );
    });
  }, [customers, query, filterMode]);

  const hasSimulationData = customers.some((c) => c.entryType === "simulation");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-[#F4F7FA] border border-[#D5DFE7] border-t-[3px] border-t-[#10233A] rounded-lg p-4">
          <p className="text-xs font-medium text-[#4B5F73]">Total kontak tercatat</p>
          <p className="kpi-display mt-1 text-[#10233A]">{stats.total}</p>
          <p className="text-xs text-[#4B5F73] mt-1">
            {stats.realCount} input baru · {stats.total - stats.realCount} contoh simulasi
          </p>
        </div>
        <div className="bg-white border border-[#D5DFE7] rounded-lg p-4">
          <p className="text-xs font-medium text-[#4B5F73]">Perlu tindak lanjut penawaran</p>
          <p className="kpi-display mt-1 text-[#B45309]">{stats.quoteOnlyCount}</p>
          <p className="text-xs text-[#4B5F73] mt-1">
            Sudah cek harga, belum masuk antrean muat
          </p>
        </div>
        <div className="bg-white border border-[#D5DFE7] rounded-lg p-4">
          <p className="text-xs font-medium text-[#4B5F73]">Sudah ajukan ke antrean</p>
          <p className="kpi-display mt-1 text-[#15803D]">{stats.orderedCount}</p>
          <p className="text-xs text-[#4B5F73] mt-1">
            Tersambung dengan kode order antrean FCFS
          </p>
        </div>
      </div>

      <div className="ledger-panel bg-white border border-[#D5DFE7] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              Buku kontak pelanggan (simulasi perangkat ini)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Unduh file CSV/JSON untuk disimpan ke folder <code className="bg-slate-100 px-1.5 py-0.5 rounded">data-pelanggan/</code> atau diolah tim marketing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasSimulationData && (
              <button
                type="button"
                onClick={onClearSimulationCustomers}
                className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Hapus contoh simulasi
              </button>
            )}
            <button
              type="button"
              onClick={() => downloadCustomersJson(customers)}
              disabled={!customers.length}
              className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Unduh JSON
            </button>
            <button
              type="button"
              onClick={() => downloadCustomersCsv(customers)}
              disabled={!customers.length}
              className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold bg-[#1D4ED8] hover:bg-blue-800 text-white disabled:opacity-50"
            >
              Unduh CSV Pelanggan
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari nama, bengkel, atau nomor WhatsApp pelanggan"
            placeholder="Cari nama, bengkel, nomor WA, atau kode order"
            className="flex-1 min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 text-sm text-[#0F172A]"
          />
          <select
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value)}
            aria-label="Filter daftar pelanggan"
            className="min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 text-sm text-[#0F172A] bg-white"
          >
            <option value="all">Semua kontak ({customers.length})</option>
            <option value="real">Input pelanggan baru ({stats.realCount})</option>
            <option value="followup">Belum masuk antrean ({stats.quoteOnlyCount})</option>
          </select>
        </div>

        {filteredCustomers.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-slate-300 rounded-xl px-4 space-y-1.5">
            <p className="text-sm font-semibold text-[#0F172A]">
              Belum ada data pelanggan pada filter ini
            </p>
            <p className="text-xs text-slate-600">
              Data otomatis tercatat saat pelanggan mengisi identitas sebelum membuka halaman Periksa penawaran.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-600">
                  <th className="py-2.5 pr-3 font-semibold">Pemesan &amp; usaha</th>
                  <th className="py-2.5 px-3 font-semibold">No. WhatsApp</th>
                  <th className="py-2.5 px-3 font-semibold">Status &amp; estimasi</th>
                  <th className="py-2.5 px-3 font-semibold">Waktu aktif</th>
                  <th className="py-2.5 pl-3 font-semibold text-right">Tindak lanjut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredCustomers.map((cust) => {
                  const followUpText = encodeURIComponent(
                    `Halo ${cust.name}${cust.companyName ? ` (${cust.companyName})` : ""}, kami dari Tim Marketing PT Cahaya Mandiri Bajamas menindaklanjuti rincian kebutuhan baja konstruksi Anda di CMB Connect.`
                  );
                  return (
                    <tr key={cust.id} className="align-top">
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <strong className="text-[#0F172A]">{cust.name}</strong>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                              cust.entryType === "simulation"
                                ? "bg-slate-100 text-slate-600"
                                : "bg-blue-50 text-[#1D4ED8]"
                            }`}
                          >
                            {cust.entryType === "simulation" ? "Simulasi" : "Baru"}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {cust.companyName || "Tanpa nama usaha"} · {cust.segment}
                        </p>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap font-medium text-[#0F172A]">
                        {cust.phone}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded ${
                            cust.status === "submitted_order"
                              ? "bg-emerald-50 text-[#15803D]"
                              : "bg-amber-50 text-[#B45309]"
                          }`}
                        >
                          {cust.status === "submitted_order"
                            ? `Masuk antrean (${cust.lastOrderId || "FCFS"})`
                            : "Baru cek penawaran"}
                        </span>
                        {cust.lastEstimateTotal > 0 && (
                          <p className="text-xs text-slate-600 mt-1">
                            Estimasi: <strong>{formatIDR(cust.lastEstimateTotal)}</strong>
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-600 whitespace-nowrap">
                        {cust.lastActiveAt}
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {cust.quoteViews || 1}x cek · {cust.ordersCount || 0}x ajukan
                        </p>
                      </td>
                      <td className="py-3 pl-3 text-right whitespace-nowrap">
                        <a
                          href={`https://wa.me/${cust.waNumber}?text=${followUpText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#17479b]"
                        >
                          Hubungi WA
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
