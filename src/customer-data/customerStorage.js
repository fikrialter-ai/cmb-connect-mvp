/**
 * Modul Penyimpanan Data Pelanggan CMB-Connect 2.0 (Mode Demo localStorage + Ekspor CSV/JSON)
 * Dirancang dengan struktur kolom yang siap dipindahkan ke tabel `customers` Supabase kapan saja.
 */

export const CUSTOMER_STORAGE_KEYS = {
  list: "cmb_connect_v2_customers",
  activeSession: "cmb_connect_v2_active_customer"
};

export const BUSINESS_SEGMENTS = [
  "Bengkel Las / Fabrikasi",
  "Kontraktor / Renovasi",
  "Toko Bangunan / Proyek Umum",
  "Pembeli Pribadi / Lainnya"
];

export const INITIAL_CUSTOMERS = [
  {
    id: "CUST-2611-01",
    name: "Alfin",
    companyName: "Kontraktor Renovasi Rumah & Ruko",
    phone: "081234560101",
    waNumber: "6281234560101",
    segment: "Kontraktor / Renovasi",
    status: "submitted_order",
    quoteViews: 2,
    ordersCount: 1,
    lastEstimateTotal: 8880000,
    lastOrderId: "CMB-2611-02",
    entryType: "simulation",
    createdAt: "29 Nov 2026, 09.15",
    lastActiveAt: "29 Nov 2026, 09.20"
  },
  {
    id: "CUST-2611-02",
    name: "Hadi",
    companyName: "Bengkel Las Mandiri",
    phone: "081355550202",
    waNumber: "6281355550202",
    segment: "Bengkel Las / Fabrikasi",
    status: "checked_quote",
    quoteViews: 1,
    ordersCount: 0,
    lastEstimateTotal: 5300000,
    lastOrderId: "",
    entryType: "simulation",
    createdAt: "29 Nov 2026, 13.40",
    lastActiveAt: "29 Nov 2026, 13.46"
  }
];

export function normalizeIndoPhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return { phone: "", waNumber: "" };
  if (digits.startsWith("62")) {
    return {
      phone: "0" + digits.slice(2),
      waNumber: digits
    };
  }
  if (digits.startsWith("0")) {
    return {
      phone: digits,
      waNumber: "62" + digits.slice(1)
    };
  }
  if (digits.startsWith("8")) {
    return {
      phone: "0" + digits,
      waNumber: "62" + digits
    };
  }
  return { phone: digits, waNumber: digits };
}

export function formatTimestampId(date = new Date()) {
  try {
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }) + ", " + date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    }).replace(":", ".");
  } catch {
    return date.toISOString().slice(0, 16).replace("T", " ");
  }
}

export function loadStoredCustomers() {
  try {
    const raw = localStorage.getItem(CUSTOMER_STORAGE_KEYS.list);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error("Gagal memuat daftar pelanggan dari localStorage:", err);
  }
  return INITIAL_CUSTOMERS;
}

export function saveStoredCustomers(customers) {
  try {
    localStorage.setItem(CUSTOMER_STORAGE_KEYS.list, JSON.stringify(customers));
  } catch (err) {
    console.error("Gagal menyimpan daftar pelanggan ke localStorage:", err);
  }
}

export function loadActiveCustomerSession() {
  try {
    const raw = localStorage.getItem(CUSTOMER_STORAGE_KEYS.activeSession);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.id && parsed.phone) return parsed;
    }
  } catch (err) {
    console.error("Gagal memuat sesi login pelanggan:", err);
  }
  return null;
}

export function saveActiveCustomerSession(customer) {
  try {
    if (!customer) {
      localStorage.removeItem(CUSTOMER_STORAGE_KEYS.activeSession);
    } else {
      localStorage.setItem(CUSTOMER_STORAGE_KEYS.activeSession, JSON.stringify(customer));
    }
  } catch (err) {
    console.error("Gagal menyimpan sesi login pelanggan:", err);
  }
}

export function clearCustomerSandboxStorage() {
  try {
    localStorage.removeItem(CUSTOMER_STORAGE_KEYS.list);
    localStorage.removeItem(CUSTOMER_STORAGE_KEYS.activeSession);
  } catch (err) {
    console.error("Gagal mereset data pelanggan:", err);
  }
}

/**
 * Mencatat login/identitas pelanggan baru atau memperbarui pelanggan lama berdasarkan nomor WA.
 */
export function upsertCustomerIdentity(customers, payload) {
  const cleanName = String(payload.name || "").trim();
  const cleanCompany = String(payload.companyName || "").trim();
  const segment = payload.segment || BUSINESS_SEGMENTS[0];
  const { phone, waNumber } = normalizeIndoPhone(payload.phone);
  const nowLabel = formatTimestampId();
  const estimateTotal = Number(payload.estimateTotal) || 0;

  const existingIndex = customers.findIndex(
    (item) => item.waNumber === waNumber || item.phone === phone
  );

  if (existingIndex >= 0) {
    const existing = customers[existingIndex];
    const updated = {
      ...existing,
      name: cleanName || existing.name,
      companyName: cleanCompany || existing.companyName,
      phone,
      waNumber,
      segment: segment || existing.segment,
      quoteViews: (Number(existing.quoteViews) || 0) + 1,
      lastEstimateTotal: estimateTotal > 0 ? estimateTotal : existing.lastEstimateTotal,
      entryType: "customer",
      lastActiveAt: nowLabel
    };
    const nextList = [...customers];
    nextList[existingIndex] = updated;
    return { customer: updated, customers: nextList, isReturning: true };
  }

  const nextNumber = String(customers.length + 1).padStart(2, "0");
  const created = {
    id: `CUST-2611-${nextNumber}`,
    name: cleanName,
    companyName: cleanCompany,
    phone,
    waNumber,
    segment,
    status: "checked_quote",
    quoteViews: 1,
    ordersCount: 0,
    lastEstimateTotal: estimateTotal,
    lastOrderId: "",
    entryType: "customer",
    createdAt: nowLabel,
    lastActiveAt: nowLabel
  };

  return {
    customer: created,
    customers: [created, ...customers],
    isReturning: false
  };
}

export function markCustomerOrderSubmitted(customers, customerId, orderId, orderTotal) {
  if (!customerId) return customers;
  const nowLabel = formatTimestampId();
  return customers.map((cust) => {
    if (cust.id !== customerId) return cust;
    return {
      ...cust,
      status: "submitted_order",
      ordersCount: (Number(cust.ordersCount) || 0) + 1,
      lastOrderId: orderId || cust.lastOrderId,
      lastEstimateTotal: Number(orderTotal) || cust.lastEstimateTotal,
      lastActiveAt: nowLabel
    };
  });
}

function escapeCsvCell(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function downloadCustomersCsv(customers) {
  const headers = [
    "ID_Pelanggan",
    "Nama_Pemesan",
    "Bengkel_Perusahaan",
    "No_WhatsApp",
    "Segmen_Usaha",
    "Status_Aktivitas",
    "Jumlah_Cek_Penawaran",
    "Jumlah_Order_Antrean",
    "Estimasi_Terakhir_IDR",
    "Kode_Order_Terakhir",
    "Sumber_Data",
    "Pertama_Masuk",
    "Aktivitas_Terakhir"
  ];

  const rows = customers.map((c) => [
    c.id,
    c.name,
    c.companyName || "-",
    c.phone,
    c.segment,
    c.status === "submitted_order" ? "Sudah Ajukan Antrean" : "Cek Penawaran",
    c.quoteViews || 1,
    c.ordersCount || 0,
    c.lastEstimateTotal || 0,
    c.lastOrderId || "-",
    c.entryType === "simulation" ? "Data Simulasi" : "Data Pelanggan",
    c.createdAt || "-",
    c.lastActiveAt || "-"
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "CMB-Data-Pelanggan.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadCustomersJson(customers) {
  const jsonContent = JSON.stringify(customers, null, 2);
  const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "CMB-Data-Pelanggan.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
