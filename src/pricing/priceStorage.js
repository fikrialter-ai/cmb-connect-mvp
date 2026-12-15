/**
 * Modul Harga Harian Baja Konstruksi CMB-Connect 2.0
 * Mendukung edit manual per kode material, penyesuaian massal (%/Rp),
 * impor file/tempel CSV (Excel/Google Sheets), serta tarik otomatis dari tautan Google Sheets publik.
 */

export const PRICING_STORAGE_KEY = "cmb_connect_v2_catalog_pricing";

export function formatPriceTimestampWib(date = new Date()) {
  try {
    const tanggal = date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    const jam = date
      .toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      })
      .replace(":", ".");
    return `${tanggal}, ${jam} WIB`;
  } catch {
    return `${date.toISOString().slice(0, 16).replace("T", " ")} WIB`;
  }
}

export function createDefaultPricingState(defaultCatalog) {
  return {
    items: defaultCatalog.map((item) => ({
      ...item,
      needsConfirm: false
    })),
    updatedAt: "Acuan pasar Surabaya (15 Des 2026)",
    updatedBy: "Tim Marketing PT CMB",
    source: "default",
    sheetUrl: ""
  };
}

export function loadCatalogPricing(defaultCatalog) {
  const fallback = createDefaultPricingState(defaultCatalog);
  try {
    const raw = localStorage.getItem(PRICING_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.items)) {
      return fallback;
    }
    // Jika masih bawaan default, selalu ikuti pembaruan harga katalog terbaru dari aplikasi
    if (!parsed.source || parsed.source === "default") {
      return fallback;
    }

    const overridesByCode = new Map(
      parsed.items
        .filter((it) => it && it.code)
        .map((it) => [String(it.code).toUpperCase(), it])
    );

    const mergedItems = defaultCatalog.map((base) => {
      const override = overridesByCode.get(base.code.toUpperCase());
      if (!override) return { ...base, needsConfirm: false };
      const parsedPrice = Number(override.price);
      const parsedStock = Number(override.stock);
      return {
        ...base,
        price: Number.isFinite(parsedPrice) && parsedPrice > 0 ? Math.round(parsedPrice) : base.price,
        stock: Number.isFinite(parsedStock) && parsedStock >= 0 ? Math.round(parsedStock) : base.stock,
        needsConfirm: Boolean(override.needsConfirm)
      };
    });

    return {
      items: mergedItems,
      updatedAt: parsed.updatedAt || fallback.updatedAt,
      updatedBy: parsed.updatedBy || fallback.updatedBy,
      source: parsed.source || "manual",
      sheetUrl: parsed.sheetUrl || ""
    };
  } catch (err) {
    console.error("Gagal memuat harga harian dari localStorage:", err);
    return fallback;
  }
}

export function saveCatalogPricing(pricingState) {
  try {
    if (!pricingState || pricingState.source === "default") {
      localStorage.removeItem(PRICING_STORAGE_KEY);
      return;
    }
    const slimPayload = {
      updatedAt: pricingState.updatedAt,
      updatedBy: pricingState.updatedBy,
      source: pricingState.source,
      sheetUrl: pricingState.sheetUrl || "",
      items: pricingState.items.map((it) => ({
        code: it.code,
        price: it.price,
        stock: it.stock,
        needsConfirm: Boolean(it.needsConfirm)
      }))
    };
    localStorage.setItem(PRICING_STORAGE_KEY, JSON.stringify(slimPayload));
  } catch (err) {
    console.error("Gagal menyimpan harga harian ke localStorage:", err);
  }
}

export function clearCatalogPricingStorage() {
  try {
    localStorage.removeItem(PRICING_STORAGE_KEY);
  } catch (err) {
    console.error("Gagal mereset harga harian:", err);
  }
}

export function parseRupiahNumber(raw) {
  if (typeof raw === "number") return Number.isFinite(raw) ? Math.round(raw) : NaN;
  const text = String(raw || "").trim();
  if (!text) return NaN;
  const cleaned = text.replace(/rp/gi, "").replace(/\s+/g, "");
  // Jika pakai koma sebagai desimal (mis. 165000,00) buang bagian desimalnya
  const withoutTrailingDecimals = cleaned.replace(/[.,]\d{2}$/, (match) => {
    const prefix = cleaned.slice(0, -match.length);
    return prefix.length >= 4 ? "" : match;
  });
  const digits = withoutTrailingDecimals.replace(/\D/g, "");
  return digits ? parseInt(digits, 10) : NaN;
}

function splitCsvRow(line, delimiter) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function detectDelimiter(sampleLines) {
  const firstLine = sampleLines[0] || "";
  if (firstLine.includes("\t")) return "\t";
  const semicolons = (firstLine.match(/;/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  return semicolons > commas ? ";" : ",";
}

/**
 * Mengimpor data harga dari teks CSV/TSV (hasil ekspor Excel, Google Sheets, atau copy-paste).
 * Mendukung header fleksibel (Kode, Harga, Stok, Status) maupun format ringkas tanpa header: `PK-4040-20, 170000, 420`.
 */
export function parsePriceSheetCsv(csvText, currentItems) {
  const rawLines = String(csvText || "")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (rawLines.length === 0) {
    return {
      updatedItems: currentItems,
      matchedCount: 0,
      skippedRows: ["Isi CSV masih kosong."]
    };
  }

  const delimiter = detectDelimiter(rawLines);
  const firstCols = splitCsvRow(rawLines[0], delimiter).map((c) => c.toLowerCase());

  let codeCol = firstCols.findIndex((c) => c.includes("kode") || c === "code" || c === "sku");
  let priceCol = firstCols.findIndex((c) => c.includes("harga") || c.includes("price"));
  let stockCol = firstCols.findIndex((c) => c.includes("stok") || c.includes("stock"));
  let statusCol = firstCols.findIndex((c) => c.includes("status") || c.includes("konfirmasi"));

  const hasHeader = codeCol >= 0 || priceCol >= 0;
  if (!hasHeader) {
    codeCol = 0;
    priceCol = 1;
    stockCol = 2;
    statusCol = 3;
  } else {
    if (codeCol < 0) codeCol = 0;
    if (priceCol < 0) priceCol = 1;
  }

  const itemMap = new Map(currentItems.map((it) => [it.code.toUpperCase(), { ...it }]));
  let matchedCount = 0;
  const skippedRows = [];

  const startIndex = hasHeader ? 1 : 0;
  for (let idx = startIndex; idx < rawLines.length; idx += 1) {
    const cols = splitCsvRow(rawLines[idx], delimiter);
    const rawCode = String(cols[codeCol] || "").trim().toUpperCase();
    if (!rawCode) continue;

    const target = itemMap.get(rawCode);
    if (!target) {
      skippedRows.push(`Baris ${idx + 1}: kode "${rawCode}" tidak ditemukan di katalog.`);
      continue;
    }

    const parsedPrice = parseRupiahNumber(cols[priceCol]);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 1000) {
      skippedRows.push(`Baris ${idx + 1} (${rawCode}): nominal harga tidak valid.`);
      continue;
    }

    target.price = parsedPrice;

    if (stockCol >= 0 && cols[stockCol] !== undefined && cols[stockCol] !== "") {
      const parsedStock = parseRupiahNumber(cols[stockCol]);
      if (Number.isFinite(parsedStock) && parsedStock >= 0) {
        target.stock = parsedStock;
      }
    }

    if (statusCol >= 0 && cols[statusCol] !== undefined && cols[statusCol] !== "") {
      const statusText = String(cols[statusCol]).toLowerCase();
      target.needsConfirm =
        statusText.includes("konfirmasi") ||
        statusText.includes("tanya") ||
        statusText.includes("cek");
    }

    matchedCount += 1;
  }

  return {
    updatedItems: currentItems.map((it) => itemMap.get(it.code.toUpperCase()) || it),
    matchedCount,
    skippedRows
  };
}

export function normalizeGoogleSheetCsvUrl(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed) return "";

  try {
    const url = new URL(trimmed);
    // Sudah berupa link publikasikan ke web format CSV
    if (url.pathname.includes("/pub") && url.searchParams.get("output") === "csv") {
      return url.toString();
    }
    // Link Google Sheets standar: /spreadsheets/d/{ID}/edit#gid={GID}
    const match = url.pathname.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (match) {
      const sheetId = match[1];
      const gidFromQuery = url.searchParams.get("gid");
      const gidFromHash = (url.hash || "").match(/gid=(\d+)/)?.[1];
      const gid = gidFromQuery || gidFromHash || "0";
      return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
    }
    return url.toString();
  } catch {
    return "";
  }
}

export function applyBulkPriceAdjustment(items, { category = "Semua", mode = "percent", value = 0 }) {
  const numVal = Number(value);
  if (!Number.isFinite(numVal) || numVal === 0) return items;

  return items.map((item) => {
    if (category !== "Semua" && item.category !== category) return item;
    let nextPrice = item.price;
    if (mode === "percent") {
      const adjusted = item.price * (1 + numVal / 100);
      nextPrice = Math.max(1000, Math.round(adjusted / 1000) * 1000);
    } else {
      nextPrice = Math.max(1000, Math.round(item.price + numVal));
    }
    return { ...item, price: nextPrice };
  });
}

function escapeCsvCell(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function downloadPriceSheetCsv(items) {
  const headers = [
    "Kode",
    "Kategori",
    "Nama_Material",
    "Satuan",
    "Harga_Harian_IDR",
    "Stok_Simulasi",
    "Status_Harga"
  ];
  const rows = items.map((it) => [
    it.code,
    it.category,
    it.name,
    it.unit,
    it.price,
    it.stock,
    it.needsConfirm ? "Perlu Konfirmasi WA" : "Aktif"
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
  link.download = "CMB-Daftar-Harga-Harian.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
