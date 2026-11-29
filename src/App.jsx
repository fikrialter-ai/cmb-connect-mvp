import React, { useState, useEffect, useMemo } from "react";

/**
 * ============================================================================
 * 0. IKON INLINE SVG (KOMPATIBEL PENUH REACT 18 TANPA KONFLIK VERSI EKSTERNAL)
 * ============================================================================
 */
function SvgIcon({ className = "w-4 h-4", children, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

const ExternalLink = (p) => (
  <SvgIcon {...p}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </SvgIcon>
);

const QrCode = (p) => (
  <SvgIcon {...p}>
    <rect width="5" height="5" x="3" y="3" rx="1" />
    <rect width="5" height="5" x="16" y="3" rx="1" />
    <rect width="5" height="5" x="3" y="16" rx="1" />
    <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
    <path d="M21 21v.01" />
    <path d="M12 7v3a2 2 0 0 1-2 2H7" />
    <path d="M3 12h.01" />
    <path d="M12 3h.01" />
    <path d="M12 16v.01" />
    <path d="M16 12h1" />
    <path d="M21 12v.01" />
    <path d="M12 21v-1" />
  </SvgIcon>
);

const RotateCcw = (p) => (
  <SvgIcon {...p}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </SvgIcon>
);

const Sparkles = (p) => (
  <SvgIcon {...p}>
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </SvgIcon>
);

const Clock = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </SvgIcon>
);

const AlertTriangle = (p) => (
  <SvgIcon {...p}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </SvgIcon>
);

const CheckCircle2 = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </SvgIcon>
);

const Package = (p) => (
  <SvgIcon {...p}>
    <path d="m16.5 9.4-9-5.19" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.29 7 12 12 20.71 7" />
    <line x1="12" x2="12" y1="22" y2="12" />
  </SvgIcon>
);

const Truck = (p) => (
  <SvgIcon {...p}>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </SvgIcon>
);

const ClipboardCheck = (p) => (
  <SvgIcon {...p}>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="m9 14 2 2 4-4" />
  </SvgIcon>
);

const Send = (p) => (
  <SvgIcon {...p}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </SvgIcon>
);

const Search = (p) => (
  <SvgIcon {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </SvgIcon>
);

const Printer = (p) => (
  <SvgIcon {...p}>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
    <rect x="6" y="14" width="12" height="8" rx="1" />
  </SvgIcon>
);

const X = (p) => (
  <SvgIcon {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </SvgIcon>
);

const Plus = (p) => (
  <SvgIcon {...p}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </SvgIcon>
);

const Minus = (p) => (
  <SvgIcon {...p}>
    <path d="M5 12h14" />
  </SvgIcon>
);

const Info = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </SvgIcon>
);

const MessageSquare = (p) => (
  <SvgIcon {...p}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </SvgIcon>
);

const Download = (p) => (
  <SvgIcon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </SvgIcon>
);

const Check = (p) => (
  <SvgIcon {...p}>
    <path d="M20 6 9 17l-5-5" />
  </SvgIcon>
);

const Ban = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m4.9 4.9 14.2 14.2" />
  </SvgIcon>
);

const SlidersHorizontal = (p) => (
  <SvgIcon {...p}>
    <line x1="21" x2="14" y1="4" y2="4" />
    <line x1="10" x2="3" y1="4" y2="4" />
    <line x1="21" x2="12" y1="12" y2="12" />
    <line x1="8" x2="3" y1="12" y2="12" />
    <line x1="21" x2="16" y1="20" y2="20" />
    <line x1="12" x2="3" y1="20" y2="20" />
    <line x1="14" x2="14" y1="2" y2="6" />
    <line x1="8" x2="8" y1="10" y2="14" />
    <line x1="16" x2="16" y1="18" y2="22" />
  </SvgIcon>
);

const Copy = (p) => (
  <SvgIcon {...p}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </SvgIcon>
);

const Link2 = (p) => (
  <SvgIcon {...p}>
    <path d="M9 17H7A5 5 0 0 1 7 7h2" />
    <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
    <line x1="8" x2="16" y1="12" y2="12" />
  </SvgIcon>
);

const Settings = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </SvgIcon>
);

const Trash2 = (p) => (
  <SvgIcon {...p}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </SvgIcon>
);

const ChevronDown = (p) => (
  <SvgIcon {...p}>
    <path d="m6 9 6 6 6-6" />
  </SvgIcon>
);

const ChevronUp = (p) => (
  <SvgIcon {...p}>
    <path d="m18 15-6-6-6 6" />
  </SvgIcon>
);

const Upload = (p) => (
  <SvgIcon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </SvgIcon>
);

const Smartphone = (p) => (
  <SvgIcon {...p}>
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </SvgIcon>
);

const Globe = (p) => (
  <SvgIcon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </SvgIcon>
);

/**
 * ============================================================================
 * 1. KATALOG BAJA KONSTRUKSI (HARGA ILUSTRASI HARIAN - BUKAN DATA AKTUAL)
 * ============================================================================
 * Prioritas 1 = Struktur / Rangka Utama (diutamakan masuk Tahap 1 saat DP terbatas)
 * Prioritas 2 = Plat / Pelengkap (dapat menyusul di Tahap 2 saat termin cair)
 * Satuan baku: 'BTG' (Batang) atau 'LBR' (Lembar)
 */
const INITIAL_CATALOG = [
  {
    code: "PK-4040-20",
    category: "Pipa Kotak",
    name: "Pipa Kotak 40x40x2.0mm (6m)",
    unit: "BTG",
    price: 165000,
    priority: 1,
    stock: 420,
    aliases: ["pipa kotak 40x40", "hollow 40x40", "pipa kotak 40", "hollow 40"]
  },
  {
    code: "PK-5050-23",
    category: "Pipa Kotak",
    name: "Pipa Kotak 50x50x2.3mm (6m)",
    unit: "BTG",
    price: 235000,
    priority: 1,
    stock: 310,
    aliases: ["pipa kotak 50x50", "hollow 50x50", "pipa kotak 50", "hollow 50"]
  },
  {
    code: "UNP-080-6M",
    category: "UNP",
    name: "Kanal U / UNP 80x45x5mm (6m)",
    unit: "BTG",
    price: 385000,
    priority: 1,
    stock: 195,
    aliases: ["unp 80", "kanal u 80", "unp80"]
  },
  {
    code: "UNP-100-6M",
    category: "UNP",
    name: "Kanal U / UNP 100x50x5mm (6m)",
    unit: "BTG",
    price: 495000,
    priority: 1,
    stock: 240,
    aliases: ["unp 100", "kanal u 100", "unp100"]
  },
  {
    code: "UNP-120-6M",
    category: "UNP",
    name: "Kanal U / UNP 120x55x7mm (6m)",
    unit: "BTG",
    price: 680000,
    priority: 1,
    stock: 130,
    aliases: ["unp 120", "kanal u 120", "unp120"]
  },
  {
    code: "CNP-100-23",
    category: "CNP",
    name: "Kanal C / CNP 100x50x20x2.3mm (6m)",
    unit: "BTG",
    price: 178000,
    priority: 1,
    stock: 510,
    aliases: ["cnp 100", "kanal c 100", "cnp100", "lip channel 100"]
  },
  {
    code: "SK-4040-40",
    category: "Besi Siku",
    name: "Besi Siku 40x40x4.0mm (6m)",
    unit: "BTG",
    price: 148000,
    priority: 1,
    stock: 360,
    aliases: ["siku 40x40", "besi siku 40", "siku 40"]
  },
  {
    code: "SK-5050-50",
    category: "Besi Siku",
    name: "Besi Siku 50x50x5.0mm (6m)",
    unit: "BTG",
    price: 228000,
    priority: 1,
    stock: 275,
    aliases: ["siku 50x50", "besi siku 50", "siku 50"]
  },
  {
    code: "WF-150-6M",
    category: "H-Beam / WF",
    name: "Besi WF 150x75x5x7mm (6m)",
    unit: "BTG",
    price: 1420000,
    priority: 1,
    stock: 85,
    aliases: ["wf 150", "hbeam 150", "h-beam 150", "wide flange 150"]
  },
  {
    code: "HB-200-12M",
    category: "H-Beam / WF",
    name: "H-Beam 200x200x8x12mm (12m)",
    unit: "BTG",
    price: 5450000,
    priority: 1,
    stock: 48,
    aliases: ["hbeam 200", "h-beam 200", "hb 200"]
  },
  {
    code: "PH-48-12",
    category: "Plat Hitam 4x8",
    name: "Plat Hitam 4x8 (1220x2440mm) Tebal 1.2mm",
    unit: "LBR",
    price: 365000,
    priority: 2,
    stock: 190,
    aliases: ["plat hitam 1.2", "plat 1.2mm", "plat hitam 1,2"]
  },
  {
    code: "PH-48-20",
    category: "Plat Hitam 4x8",
    name: "Plat Hitam 4x8 (1220x2440mm) Tebal 2.0mm",
    unit: "LBR",
    price: 590000,
    priority: 2,
    stock: 220,
    aliases: ["plat hitam 2.0", "plat hitam 2mm", "plat 2mm", "plat 2.0mm", "plat hitam 2"]
  },
  {
    code: "PH-48-30",
    category: "Plat Hitam 4x8",
    name: "Plat Hitam 4x8 (1220x2440mm) Tebal 3.0mm",
    unit: "LBR",
    price: 885000,
    priority: 2,
    stock: 145,
    aliases: ["plat hitam 3.0", "plat hitam 3mm", "plat 3mm", "plat hitam 3"]
  },
  {
    code: "PH-48-50",
    category: "Plat Hitam 4x8",
    name: "Plat Hitam 4x8 (1220x2440mm) Tebal 5.0mm",
    unit: "LBR",
    price: 1460000,
    priority: 2,
    stock: 95,
    aliases: ["plat hitam 5.0", "plat hitam 5mm", "plat 5mm", "plat hitam 5"]
  },
  {
    code: "PB-48-30",
    category: "Plat Bordes 4x8",
    name: "Plat Bordes 4x8 Tebal 3.0mm",
    unit: "LBR",
    price: 940000,
    priority: 2,
    stock: 110,
    aliases: ["plat bordes 3", "bordes 3mm", "plat bordes"]
  },
  {
    code: "PB-48-43",
    category: "Plat Bordes 4x8",
    name: "Plat Bordes 4x8 Tebal 4.3mm",
    unit: "LBR",
    price: 1290000,
    priority: 2,
    stock: 75,
    aliases: ["plat bordes 4.3", "bordes 4.3mm", "bordes 4mm"]
  },
  {
    code: "PKP-520-08",
    category: "Plat Kapal",
    name: "Plat Kapal 5x20 (1500x6000mm) Tebal 8mm",
    unit: "LBR",
    price: 6850000,
    priority: 2,
    stock: 36,
    aliases: ["plat kapal 8", "plat kapal 8mm", "plat kapal"]
  },
  {
    code: "PKP-520-10",
    category: "Plat Kapal",
    name: "Plat Kapal 5x20 (1500x6000mm) Tebal 10mm",
    unit: "LBR",
    price: 8550000,
    priority: 2,
    stock: 28,
    aliases: ["plat kapal 10", "plat kapal 10mm"]
  },
  {
    code: "PS-30-30",
    category: "Plat Strip",
    name: "Plat Strip 30x3.0mm (6m)",
    unit: "BTG",
    price: 68000,
    priority: 2,
    stock: 450,
    aliases: ["plat strip 30x3", "strip 30x3", "plat strip 30", "strip 3mm"]
  },
  {
    code: "PS-50-50",
    category: "Plat Strip",
    name: "Plat Strip 50x5.0mm (6m)",
    unit: "BTG",
    price: 165000,
    priority: 2,
    stock: 320,
    aliases: ["plat strip 50x5", "strip 50x5", "plat strip 50", "strip 5mm"]
  }
];

/**
 * ============================================================================
 * 2. DATA ANTREAN AWAL (FIRST COME FIRST SERVE) & SURVEY VALIDASI
 * ============================================================================
 */
const INITIAL_QUEUE = [
  {
    id: "CMB-2611-01",
    customerName: "CV Karya Baja Sentosa (Klien Langganan)",
    sourceChannel: "WA Pribadi Kakak",
    deliveryType: "Kirim Armada CMB",
    notes: "Order pagi jam 08.10 — prioritas antrean #1 FCFS.",
    items: [
      { code: "UNP-100-6M", name: "Kanal U / UNP 100x50x5mm (6m)", qty: 18, unit: "BTG", price: 495000 },
      { code: "PK-4040-20", name: "Pipa Kotak 40x40x2.0mm (6m)", qty: 25, unit: "BTG", price: 165000 }
    ],
    steps: {
      stockLocked: true,
      fleetOrSlotReady: true,
      checklistVerified: true,
      readyOrDispatched: true
    },
    fleetIssue: false,
    fleetIssueReason: "",
    urgentRequest: { status: "none", reason: "" }
  },
  {
    id: "CMB-2611-02",
    customerName: "Alfin — Kontraktor Renovasi Rumah & Ruko",
    sourceChannel: "WA Marketing",
    deliveryType: "Kirim Armada CMB",
    notes: "Kiriman mendesak untuk jadwal renovasi ruko; butuh kepastian jam tiba.",
    items: [
      { code: "CNP-100-23", name: "Kanal C / CNP 100x50x20x2.3mm (6m)", qty: 30, unit: "BTG", price: 178000 },
      { code: "PH-48-20", name: "Plat Hitam 4x8 (1220x2440mm) Tebal 2.0mm", qty: 6, unit: "LBR", price: 590000 }
    ],
    steps: {
      stockLocked: true,
      fleetOrSlotReady: false,
      checklistVerified: false,
      readyOrDispatched: false
    },
    fleetIssue: false,
    fleetIssueReason: "",
    urgentRequest: { status: "none", reason: "" }
  },
  {
    id: "CMB-2611-03",
    customerName: "Bengkel Las Mandiri Jaya (Walk-In)",
    sourceChannel: "Walk-In Kertas",
    deliveryType: "Ambil Sendiri (Pikap / Tanpa Min. Order)",
    notes: "Ambil sendiri pakai pikap L300 di gudang sesuai urutan FCFS.",
    items: [
      { code: "PK-4040-20", name: "Pipa Kotak 40x40x2.0mm (6m)", qty: 12, unit: "BTG", price: 165000 },
      { code: "SK-4040-40", name: "Besi Siku 40x40x4.0mm (6m)", qty: 8, unit: "BTG", price: 148000 }
    ],
    steps: {
      stockLocked: true,
      fleetOrSlotReady: true,
      checklistVerified: false,
      readyOrDispatched: false
    },
    fleetIssue: false,
    fleetIssueReason: "",
    urgentRequest: { status: "none", reason: "" }
  }
];

const INITIAL_SURVEYS = [
  {
    id: "SRV-01",
    respondent: "Alfin (Kontraktor Renovasi — Contoh Awal)",
    role: "Pelanggan Berulang",
    opinion:
      "Kartu status antrean bikin saya bisa atur jadwal tukang lebih tenang, apalagi kalau armada ada kendala langsung kelihatan.",
    freeImpact: "Sangat mendorong memilih CMB meski selisih harga tipis",
    easeScore: 5,
    revisionMinutes: 4,
    entryType: "simulation",
    submittedAt: "29 Nov 2026"
  },
  {
    id: "SRV-02",
    respondent: "Hadi (Bengkel Las — Contoh Awal)",
    role: "Non-Pelanggan / Target Baru",
    opinion:
      "Pecah tahap sesuai DP sangat membantu pas uang muka proyek belum penuh, jadi nggak buang waktu hitung ulang ke banyak toko.",
    freeImpact: "Mendorong memilih CMB jika harga setara",
    easeScore: 4,
    revisionMinutes: 6,
    entryType: "simulation",
    submittedAt: "29 Nov 2026"
  }
];

const DEFAULT_PARSER_TEXT = `Pesanan dari WA (perlu dicek satuan):
Pipa kotak 40x40 2mm 15 btg
Plat hitam 2.0mm 4 lbr
UNP 100 6 btg
Plat bordes 3mm 5`;

const PAPER_NOTE_SIMULATION_TEXT = `Nota tulis tangan walk-in gudang:
Besi siku 40x40 12 btg
Plat hitam 3.0mm 3
CNP 100 10 btg
Plat strip 30x3 8`;

const STORAGE_KEYS = {
  queue: "cmb_connect_v2_queue",
  surveys: "cmb_connect_v2_surveys",
  syncSettings: "cmb_connect_v2_sync_settings"
};

const DEFAULT_SYNC_SETTINGS = {
  picWaNumber: "6281200000000",
  googleFormUrl: "",
  webhookUrl: ""
};

/**
 * ============================================================================
 * UTILITAS SINKRONISASI LINTAS PERANGKAT (UTF-8 SAFE BASE64 & EKSPOR VALIDASI)
 * ============================================================================
 */
function encodeSurveyPayload(payload) {
  try {
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch (err) {
    console.error("Gagal mengodekan payload survei:", err);
    return "";
  }
}

function extractSurveyCode(rawInput) {
  const trimmed = String(rawInput || "").trim();
  if (!trimmed) return "";

  const urlParamMatch = trimmed.match(/[?&]survey=([A-Za-z0-9\-_+/=]+)/i);
  if (urlParamMatch && urlParamMatch[1]) {
    return decodeURIComponent(urlParamMatch[1]);
  }

  const labelMatch = trimmed.match(/Kode\s+Impor\s*:\s*([A-Za-z0-9\-_+/=]+)/i);
  if (labelMatch && labelMatch[1]) {
    return labelMatch[1].trim();
  }

  return trimmed.replace(/\s+/g, "");
}

function decodeSurveyPayload(rawInput) {
  const code = extractSurveyCode(rawInput);
  if (!code) {
    throw new Error("Tautan atau kode impor kosong.");
  }

  const normalized = code.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + "=".repeat(padLength);

  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const jsonText = new TextDecoder().decode(bytes);
  const data = JSON.parse(jsonText);

  if (!data || typeof data !== "object" || !data.respondent || !data.opinion) {
    throw new Error("Format payload survei tidak valid atau tidak lengkap.");
  }

  return {
    id: String(data.id || `IMP-${Date.now().toString(36).toUpperCase()}`),
    respondent: String(data.respondent).trim(),
    role: String(data.role || "Responden Lapangan").trim(),
    opinion: String(data.opinion).trim(),
    freeImpact: String(
      data.freeImpact || "Mendorong memilih CMB jika harga setara"
    ).trim(),
    easeScore: Math.min(5, Math.max(1, Number(data.easeScore) || 4)),
    revisionMinutes: Math.max(1, Number(data.revisionMinutes) || 5),
    entryType: data.entryType === "simulation" ? "simulation" : "field",
    submittedAt:
      String(data.submittedAt || "").trim() ||
      new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
  };
}

function buildSurveyDeepLink(encoded) {
  try {
    return `${window.location.origin}${window.location.pathname}?survey=${encoded}`;
  } catch {
    return `?survey=${encoded}`;
  }
}

function sanitizeWaDigits(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  return digits || DEFAULT_SYNC_SETTINGS.picWaNumber;
}

function buildSurveyWaUrl(entry, encoded, syncUrl, picWaNumber) {
  const targetPhone = sanitizeWaDigits(picWaNumber);
  const msg = [
    `Halo PIC CMB-Connect, berikut hasil uji coba MVP dari perangkat responden:`,
    `- ID: ${entry.id}`,
    `- Responden: ${entry.respondent} (${entry.role})`,
    `- Skor Kemudahan: ${entry.easeScore}/5`,
    `- Durasi Revisi: ~${entry.revisionMinutes} menit`,
    `- Dampak Layanan Gratis: ${entry.freeImpact}`,
    `- Pendapat: "${entry.opinion}"`,
    ``,
    `Klik tautan ini di laptop PIC untuk impor otomatis ke rekap:`,
    syncUrl,
    ``,
    `Kode Impor: ${encoded}`
  ].join("\n");

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(msg)}`;
}

function normalizeSurveyList(list) {
  return (list || []).map((item) => ({
    ...item,
    entryType:
      item.entryType ||
      (item.id === "SRV-01" || item.id === "SRV-02" ? "simulation" : "field")
  }));
}

function generateValidationCSV(surveyList) {
  const headers = [
    "ID_Survei",
    "Kategori_Data",
    "Nama_Responden",
    "Segmen_Peran",
    "Skor_Kemudahan_1_5",
    "Durasi_Revisi_Menit",
    "Dampak_Layanan_Gratis",
    "Pendapat_Responden",
    "Tanggal_Submit"
  ];

  const rows = (surveyList || []).map((s) => {
    const vals = [
      s.id,
      s.entryType === "simulation" ? "Simulasi" : "Data Lapangan / Impor",
      s.respondent,
      s.role,
      s.easeScore,
      s.revisionMinutes,
      s.freeImpact,
      s.opinion,
      s.submittedAt
    ];
    return vals.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",");
  });

  return [headers.join(","), ...rows].join("\n");
}

const formatIDR = (num) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(num) || 0);

const formatElapsed = (sec) => {
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
};

/**
 * ============================================================================
 * 3. MESIN LOGIKA SMART-STAGING & GUARDRAIL PURE STOCKIST
 * ============================================================================
 */
function checkGuardrail(text) {
  const lower = (text || "").toLowerCase();
  const forbiddenKeywords = [
    "potong",
    "cutting",
    "custom",
    "furnitur",
    "furniture",
    "adjustable desk",
    "stainless meja",
    "meja kerja"
  ];
  const matched = forbiddenKeywords.filter((kw) => lower.includes(kw));
  return {
    triggered: matched.length > 0,
    matched
  };
}

function parseFreeTextToSelections(text, catalog) {
  const lines = (text || "")
    .split(/\n|,|;/)
    .map((l) => l.trim())
    .filter(Boolean);

  const parsedMap = {};
  for (const line of lines) {
    const low = line.toLowerCase();
    const sortedCatalog = [...catalog].sort((a, b) => {
      const maxA = Math.max(a.name.length, ...(a.aliases || []).map((x) => x.length));
      const maxB = Math.max(b.name.length, ...(b.aliases || []).map((x) => x.length));
      return maxB - maxA;
    });

    const matchItem = sortedCatalog.find((item) => {
      if (low.includes(item.code.toLowerCase())) return true;
      return (item.aliases || []).some((al) => low.includes(al.toLowerCase()));
    });

    if (matchItem) {
      const cleanedSpec = low.replace(/\d+(\.\d+)?\s*(x\s*\d+(\.\d+)?)*\s*(mm|m|cm)?/g, " ");
      const qtyMatch =
        cleanedSpec.match(/\b(\d+)\b/) ||
        low.match(/\b(\d+)\s*(btg|batang|lbr|lembar|pcs|bj)?\b/);
      const qty = qtyMatch ? Math.max(1, parseInt(qtyMatch[1], 10)) : 1;
      parsedMap[matchItem.code] = (parsedMap[matchItem.code] || 0) + qty;
    }
  }
  return parsedMap;
}

function computeSmartStaging(selections, catalog, dpAmount) {
  const selectedList = Object.entries(selections)
    .filter(([, qty]) => qty > 0)
    .map(([code, qty]) => {
      const item = catalog.find((c) => c.code === code);
      if (!item) return null;
      return {
        ...item,
        qty,
        subtotal: item.price * qty
      };
    })
    .filter(Boolean);

  const totalOrder = selectedList.reduce((sum, it) => sum + it.price * it.qty, 0);
  const totalQty = selectedList.reduce((sum, it) => sum + it.qty, 0);
  const hasDpFilter = typeof dpAmount === "number" && dpAmount > 0 && dpAmount < totalOrder;

  if (!hasDpFilter) {
    return {
      totalOrder,
      totalQty,
      isStaged: false,
      stage1Items: selectedList,
      stage1Total: totalOrder,
      stage2Items: [],
      stage2Total: 0,
      remainingDp: dpAmount > 0 ? Math.max(0, dpAmount - totalOrder) : 0
    };
  }

  const ordered = [...selectedList].sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    return a.price - b.price;
  });

  let budgetLeft = dpAmount;
  const stage1Items = [];
  const stage2Items = [];

  for (const entry of ordered) {
    const unitPrice = entry.price;
    const maxAffordableQty = Math.floor(budgetLeft / unitPrice);

    if (maxAffordableQty >= entry.qty) {
      stage1Items.push({ ...entry, subtotal: entry.qty * unitPrice });
      budgetLeft -= entry.qty * unitPrice;
    } else if (maxAffordableQty > 0) {
      stage1Items.push({
        ...entry,
        qty: maxAffordableQty,
        subtotal: maxAffordableQty * unitPrice,
        partialNote: `Sebagian (${maxAffordableQty} dari ${entry.qty} ${entry.unit}) sesuai dana DP`
      });
      const leftoverQty = entry.qty - maxAffordableQty;
      stage2Items.push({
        ...entry,
        qty: leftoverQty,
        subtotal: leftoverQty * unitPrice,
        partialNote: `Sisa ${leftoverQty} ${entry.unit} untuk termin berikutnya`
      });
      budgetLeft -= maxAffordableQty * unitPrice;
    } else {
      stage2Items.push({ ...entry, subtotal: entry.qty * unitPrice });
    }
  }

  const stage1Total = stage1Items.reduce((s, x) => s + x.subtotal, 0);
  const stage2Total = stage2Items.reduce((s, x) => s + x.subtotal, 0);

  return {
    totalOrder,
    totalQty,
    isStaged: stage2Items.length > 0,
    stage1Items,
    stage1Total,
    stage2Items,
    stage2Total,
    remainingDp: Math.max(0, dpAmount - stage1Total)
  };
}

/**
 * ============================================================================
 * 4. PARSER PESANAN 3 PINTU (HUMAN-IN-THE-LOOP ANTI SALAH BACA)
 * ============================================================================
 */
function parseRawOrderLines(rawText, catalog) {
  const lines = (rawText || "")
    .split(/\n/)
    .map((l) => l.trim())
    .filter(
      (l) =>
        l &&
        !l.toLowerCase().startsWith("pesanan dari") &&
        !l.toLowerCase().startsWith("nota tulis")
    );

  return lines.map((rawLine, idx) => {
    const low = rawLine.toLowerCase();

    const sortedCatalog = [...catalog].sort((a, b) => {
      const maxA = Math.max(a.name.length, ...(a.aliases || []).map((x) => x.length));
      const maxB = Math.max(b.name.length, ...(b.aliases || []).map((x) => x.length));
      return maxB - maxA;
    });

    const matched = sortedCatalog.find((item) => {
      if (low.includes(item.code.toLowerCase())) return true;
      return (item.aliases || []).some((al) => low.includes(al.toLowerCase()));
    });

    const hasExplicitUnit = /\b(btg|batang|lbr|lembar|kg)\b/i.test(rawLine);
    const cleanedSpec = low.replace(/\d+(\.\d+)?\s*(x\s*\d+(\.\d+)?)*\s*(mm|m|cm)?/g, " ");
    const qtyMatch = cleanedSpec.match(/\b(\d+)\b/) || low.match(/\b(\d+)\b/);
    const qty = qtyMatch ? Math.max(1, parseInt(qtyMatch[1], 10)) : 1;

    const unit = /\b(lbr|lembar)\b/i.test(rawLine)
      ? "LBR"
      : /\b(btg|batang)\b/i.test(rawLine)
      ? "BTG"
      : matched
      ? matched.unit
      : "BTG";

    const needsReview = !matched || !hasExplicitUnit;
    const reason = !matched
      ? "Spesifikasi/ukuran belum cocok katalog"
      : !hasExplicitUnit
      ? "Satuan (BTG/LBR) tidak tertulis eksplisit di chat/nota"
      : "Terbaca jelas";

    return {
      id: `ROW-${idx + 1}`,
      rawLine,
      code: matched ? matched.code : "MANUAL-CEK",
      itemName: matched ? matched.name : rawLine,
      qty,
      unit,
      price: matched ? matched.price : 250000,
      needsReview,
      verifiedByStaff: !needsReview,
      reason
    };
  });
}

function generateAccurateCSV(queueList) {
  const headers = [
    "No_Order",
    "Urutan_FCFS",
    "Sumber_Kanal",
    "Nama_Pelanggan",
    "Skema_Kirim_Ambil",
    "Status_Armada",
    "Kode_Barang",
    "Nama_Barang",
    "Qty",
    "Satuan",
    "Harga_Ilustrasi_Satuan",
    "Subtotal"
  ];

  const rows = [];
  queueList.forEach((ord, idx) => {
    (ord.items || []).forEach((it) => {
      const sub = (it.price || 0) * (it.qty || 0);
      const vals = [
        ord.id,
        `FCFS-${idx + 1}`,
        ord.sourceChannel,
        ord.customerName,
        ord.deliveryType,
        ord.fleetIssue ? "KENDALA_ARMADA" : "NORMAL",
        it.code,
        it.name,
        it.qty,
        it.unit,
        it.price,
        sub
      ];
      rows.push(vals.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
    });
  });

  return [headers.join(","), ...rows].join("\n");
}

/**
 * ============================================================================
 * 5. KOMPONEN UTAMA APLIKASI: CMB-CONNECT 2.0
 * ============================================================================
 */
export function App() {
  const [activeTab, setActiveTab] = useState("customer");
  const [customerSubTab, setCustomerSubTab] = useState("staging");
  const [staffSubTab, setStaffSubTab] = useState("parser");
  const [showQrModal, setShowQrModal] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // State antrean FCFS & survei validasi tersimpan di localStorage
  const [queue, setQueue] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.queue);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.error("Gagal membaca antrean dari localStorage:", err);
    }
    return INITIAL_QUEUE;
  });

  const [surveys, setSurveys] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.surveys);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return normalizeSurveyList(parsed);
        }
      }
    } catch (err) {
      console.error("Gagal membaca survei dari localStorage:", err);
    }
    return INITIAL_SURVEYS;
  });

  const [syncSettings, setSyncSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.syncSettings);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          return { ...DEFAULT_SYNC_SETTINGS, ...parsed };
        }
      }
    } catch (err) {
      console.error("Gagal membaca pengaturan sinkronisasi:", err);
    }
    return DEFAULT_SYNC_SETTINGS;
  });

  const [latestSubmission, setLatestSubmission] = useState(null);
  const [importBanner, setImportBanner] = useState(null);
  const [manualImportInput, setManualImportInput] = useState("");
  const [showSyncSettings, setShowSyncSettings] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.queue, JSON.stringify(queue));
    } catch (err) {
      console.error("Gagal menyimpan antrean:", err);
    }
  }, [queue]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.surveys, JSON.stringify(surveys));
    } catch (err) {
      console.error("Gagal menyimpan survei:", err);
    }
  }, [surveys]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.syncSettings, JSON.stringify(syncSettings));
    } catch (err) {
      console.error("Gagal menyimpan pengaturan sinkronisasi:", err);
    }
  }, [syncSettings]);

  // Deteksi otomatis parameter URL ?survey=... saat aplikasi dimuat
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const surveyParam = params.get("survey");
      if (!surveyParam) return;

      const decodedEntry = decodeSurveyPayload(surveyParam);
      const importedEntry = { ...decodedEntry, entryType: "field" };

      setSurveys((prev) => {
        const exists = prev.some((item) => item.id === importedEntry.id);
        if (exists) {
          setImportBanner({
            respondent: importedEntry.respondent,
            easeScore: importedEntry.easeScore,
            id: importedEntry.id,
            status: "duplicate",
            sourceLabel: "Tautan Otomatis (?survey=...)"
          });
          return prev;
        }
        setImportBanner({
          respondent: importedEntry.respondent,
          easeScore: importedEntry.easeScore,
          id: importedEntry.id,
          status: "imported",
          sourceLabel: "Tautan Otomatis (?survey=...)"
        });
        return [importedEntry, ...prev];
      });

      setActiveTab("validation");

      const cleanUrl = `${window.location.origin}${window.location.pathname}${window.location.hash || ""}`;
      window.history.replaceState({}, document.title, cleanUrl);
    } catch (err) {
      console.error("Gagal mengimpor survei dari URL:", err);
      setActiveTab("validation");
      setImportBanner({
        respondent: "Data Tautan Tidak Valid",
        easeScore: 0,
        id: "-",
        status: "error",
        sourceLabel: "Gagal mendekode parameter ?survey= dari tautan."
      });
    }
  }, []);

  // State Portal Pelanggan: AI Smart-Staging
  const [customerNameInput, setCustomerNameInput] = useState("Hadi — Bengkel Las Mandiri");
  const [quickTextInput, setQuickTextInput] = useState(
    "Pipa kotak 40x40 2mm 16 btg, Besi siku 40x40 10 btg, Plat hitam 2.0mm 5 lbr, Plat strip 30x3 8 btg"
  );
  const [dpInput, setDpInput] = useState("5500000");
  const [deliveryPreference, setDeliveryPreference] = useState("auto");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selections, setSelections] = useState({
    "PK-4040-20": 16,
    "SK-4040-40": 10,
    "PH-48-20": 5,
    "PS-30-30": 8
  });
  const [revisionSeconds, setRevisionSeconds] = useState(0);
  const [revisionActive, setRevisionActive] = useState(true);

  useEffect(() => {
    if (!revisionActive || activeTab !== "customer" || customerSubTab !== "staging") return;
    const timer = setInterval(() => {
      setRevisionSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [revisionActive, activeTab, customerSubTab]);

  // State Portal Pelanggan: Live FCFS Queue & Modal Kondisi Darurat
  const [selectedOrderId, setSelectedOrderId] = useState("CMB-2611-02");
  const [searchOrderQuery, setSearchOrderQuery] = useState("");
  const [showUrgentModal, setShowUrgentModal] = useState(false);
  const [urgentReasonText, setUrgentReasonText] = useState("");

  // State Dashboard Staf: AI Order Parser 3 Pintu
  const [parserChannel, setParserChannel] = useState("WA Marketing");
  const [parserCustomerName, setParserCustomerName] = useState("CV Mitra Bangun Gresik");
  const [parserRawText, setParserRawText] = useState(DEFAULT_PARSER_TEXT);
  const [parsedRows, setParsedRows] = useState(() =>
    parseRawOrderLines(DEFAULT_PARSER_TEXT, INITIAL_CATALOG)
  );

  // State Tab Validasi & Metrik
  const [surveyForm, setSurveyForm] = useState({
    respondent: "",
    role: "Bengkel Las / Non-Pelanggan",
    opinion: "",
    freeImpact: "Sangat mendorong memilih CMB meski selisih harga tipis",
    easeScore: 5,
    revisionMinutes: 5
  });

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? "" : prev));
    }, 3600);
  };

  // ==========================================================================
  // PRESET DEMO 1-KLIK UNTUK PRESENTASI BOARDROOM
  // ==========================================================================
  const applyDemo1Hadi = () => {
    setActiveTab("customer");
    setCustomerSubTab("staging");
    setCustomerNameInput("Hadi — Bengkel Las Mandiri");
    const textHadi =
      "Pipa kotak 40x40 2mm 16 btg, Besi siku 40x40 10 btg, Plat hitam 2.0mm 5 lbr, Plat strip 30x3 8 btg";
    setQuickTextInput(textHadi);
    setDpInput("5500000");
    setDeliveryPreference("pickup");
    setSelections({
      "PK-4040-20": 16,
      "SK-4040-40": 10,
      "PH-48-20": 5,
      "PS-30-30": 8
    });
    setRevisionSeconds(42);
    setRevisionActive(true);
    triggerToast("Demo 1 aktif: Kasus Hadi (pecah tahap sesuai DP Rp 5,5 jt, tanpa utang & tanpa min. beli).");
  };

  const applyDemo2Alfin = () => {
    setActiveTab("customer");
    setCustomerSubTab("queue");
    setSelectedOrderId("CMB-2611-02");
    setSearchOrderQuery("");
    setQueue((prev) =>
      prev.map((ord) =>
        ord.id === "CMB-2611-02"
          ? {
              ...ord,
              fleetIssue: true,
              fleetIssueReason:
                "Armada truk engkel jadwal pagi mengalami kendala teknis di jalur; opsi truk cadangan atau penyesuaian slot tersedia.",
              steps: {
                ...ord.steps,
                stockLocked: true,
                fleetOrSlotReady: false
              }
            }
          : ord
      )
    );
    triggerToast("Demo 2 aktif: Kasus Alfin (peringatan dini kendala armada & eskalasi darurat logistik).");
  };

  const applyDemo3Staff = () => {
    setActiveTab("staff");
    setStaffSubTab("parser");
    setParserChannel("WA Pribadi Kakak");
    setParserCustomerName("Bengkel Las Jaya Abadi");
    setParserRawText(DEFAULT_PARSER_TEXT);
    setParsedRows(parseRawOrderLines(DEFAULT_PARSER_TEXT, INITIAL_CATALOG));
    triggerToast("Demo 3 aktif: AI Order Parser 3 pintu mendeteksi baris ambigu (Amber) sebelum ke Accurate.");
  };

  const handleResetSandbox = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.queue);
      localStorage.removeItem(STORAGE_KEYS.surveys);
    } catch (err) {
      console.error("Gagal membersihkan localStorage:", err);
    }
    setQueue(INITIAL_QUEUE);
    setSurveys(INITIAL_SURVEYS);
    setSelectedOrderId("CMB-2611-02");
    setSearchOrderQuery("");
    setCustomerNameInput("Hadi — Bengkel Las Mandiri");
    setQuickTextInput(
      "Pipa kotak 40x40 2mm 16 btg, Besi siku 40x40 10 btg, Plat hitam 2.0mm 5 lbr, Plat strip 30x3 8 btg"
    );
    setDpInput("5500000");
    setDeliveryPreference("auto");
    setSelections({
      "PK-4040-20": 16,
      "SK-4040-40": 10,
      "PH-48-20": 5,
      "PS-30-30": 8
    });
    setRevisionSeconds(0);
    setRevisionActive(true);
    setParserChannel("WA Marketing");
    setParserCustomerName("CV Mitra Bangun Gresik");
    setParserRawText(DEFAULT_PARSER_TEXT);
    setParsedRows(parseRawOrderLines(DEFAULT_PARSER_TEXT, INITIAL_CATALOG));
    setLatestSubmission(null);
    setImportBanner(null);
    setManualImportInput("");
    triggerToast("Sandbox direset ke kondisi awal.");
  };

  // ==========================================================================
  // PERHITUNGAN SMART-STAGING, GUARDRAIL, ANTREAN FCFS & PARSER STAF
  // ==========================================================================
  const numericDp = useMemo(() => {
    const digits = String(dpInput || "").replace(/\D/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }, [dpInput]);

  const guardrailStatus = useMemo(
    () => checkGuardrail(quickTextInput),
    [quickTextInput]
  );

  const stagingResult = useMemo(
    () => computeSmartStaging(selections, INITIAL_CATALOG, numericDp),
    [selections, numericDp]
  );

  const effectiveDeliveryMode = useMemo(() => {
    if (deliveryPreference === "pickup") {
      return "Ambil Sendiri (Pikap / L300 — Tanpa Min. Order)";
    }
    if (deliveryPreference === "delivery") {
      return "Ajukan Pengantaran Armada CMB (Tergantung Kondisi & Antrean FCFS)";
    }
    const stage1Qty = stagingResult.stage1Items.reduce((s, it) => s + it.qty, 0);
    if (stagingResult.stage1Total >= 15000000 || stage1Qty >= 25) {
      return "Ajukan Pengantaran Armada CMB (Volume Partai Besar — Tergantung Kondisi)";
    }
    return "Ambil Sendiri (Pikap / L300 — Tanpa Min. Order)";
  }, [deliveryPreference, stagingResult]);

  const waDummyMessage = useMemo(() => {
    const lines = [
      `Halo Tim Marketing PT CMB, saya ${customerNameInput || "Pelanggan"} ingin mengajukan pesanan Tahap 1:`,
      ...stagingResult.stage1Items.map(
        (it) => `- ${it.name}: ${it.qty} ${it.unit} (${formatIDR(it.subtotal)})`
      ),
      `Total Tahap 1 (Ilustrasi): ${formatIDR(stagingResult.stage1Total)}`,
      `Skema Pengambilan: ${effectiveDeliveryMode}`,
      `Catatan: Penawaran non-deal berlaku 1 hari; harga diikat bila deal & stok tersedia.`
    ];
    return encodeURIComponent(lines.join("\n"));
  }, [customerNameInput, stagingResult, effectiveDeliveryMode]);

  const handleApplyTextToStaging = () => {
    const parsed = parseFreeTextToSelections(quickTextInput, INITIAL_CATALOG);
    const count = Object.keys(parsed).length;
    if (count === 0) {
      triggerToast(
        "Belum ada nama material katalog yang cocok. Gunakan katalog di bawah atau sebutkan contoh: Pipa kotak 40x40, UNP 100, Plat hitam 2mm."
      );
      return;
    }
    setSelections(parsed);
    setRevisionActive(true);
    triggerToast(`${count} jenis material berhasil diekstrak ke Smart-Staging.`);
  };

  const updateItemQty = (code, delta) => {
    setRevisionActive(true);
    setSelections((prev) => {
      const nextQty = Math.max(0, (prev[code] || 0) + delta);
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[code];
      } else {
        updated[code] = nextQty;
      }
      return updated;
    });
  };

  const handleSubmitStage1ToQueue = () => {
    if (stagingResult.stage1Items.length === 0) {
      triggerToast("Pilih minimal 1 material sebelum mengajukan ke antrean FCFS.");
      return;
    }

    const nextNum = String(queue.length + 1).padStart(2, "0");
    const newOrderId = `CMB-2611-${nextNum}`;
    const newOrder = {
      id: newOrderId,
      customerName: customerNameInput.trim() || "Pelanggan Baru CMB-Connect",
      sourceChannel: "Portal CMB-Connect (WA)",
      deliveryType: effectiveDeliveryMode,
      notes: stagingResult.isStaged
        ? `Pengajuan Tahap 1 sesuai DP (${formatIDR(numericDp)}); Tahap 2 menyusul saat termin cair.`
        : "Pengajuan penuh melalui Smart-Staging.",
      items: stagingResult.stage1Items.map((it) => ({
        code: it.code,
        name: it.name,
        qty: it.qty,
        unit: it.unit,
        price: it.price
      })),
      steps: {
        stockLocked: false,
        fleetOrSlotReady: false,
        checklistVerified: false,
        readyOrDispatched: false
      },
      fleetIssue: false,
      fleetIssueReason: "",
      urgentRequest: { status: "none", reason: "" }
    };

    setQueue((prev) => [...prev, newOrder]);
    setSelectedOrderId(newOrderId);
    setRevisionActive(false);
    setCustomerSubTab("queue");
    triggerToast(
      `Pesanan ${newOrderId} masuk ke antrean FCFS #${queue.length + 1} dan langsung tampil di Dashboard Staf.`
    );
  };

  const filteredOrders = useMemo(() => {
    const q = searchOrderQuery.trim().toLowerCase();
    if (!q) return queue;
    return queue.filter(
      (ord) =>
        ord.id.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.sourceChannel.toLowerCase().includes(q)
    );
  }, [queue, searchOrderQuery]);

  const activeOrder = useMemo(() => {
    return queue.find((o) => o.id === selectedOrderId) || queue[0] || null;
  }, [queue, selectedOrderId]);

  const activeOrderFcfsIndex = useMemo(() => {
    if (!activeOrder) return 0;
    const idx = queue.findIndex((o) => o.id === activeOrder.id);
    return idx >= 0 ? idx : 0;
  }, [queue, activeOrder]);

  const handleSubmitUrgentRequest = (e) => {
    e.preventDefault();
    if (!activeOrder) return;
    if (!urgentReasonText.trim()) {
      triggerToast("Tuliskan alasan kondisi darurat & batas waktunya terlebih dahulu.");
      return;
    }

    setQueue((prev) =>
      prev.map((ord) =>
        ord.id === activeOrder.id
          ? {
              ...ord,
              urgentRequest: {
                status: "pending",
                reason: urgentReasonText.trim()
              }
            }
          : ord
      )
    );
    setUrgentReasonText("");
    setShowUrgentModal(false);
    triggerToast(
      `Pengajuan prioritas darurat untuk ${activeOrder.id} dikirim ke PIC (Dashboard Staf).`
    );
  };

  const handleSimulatePaperNote = () => {
    setParserChannel("Walk-In Kertas");
    setParserCustomerName("Pak Slamet — Walk-In Gudang Kebomas");
    setParserRawText(PAPER_NOTE_SIMULATION_TEXT);
    setParsedRows(parseRawOrderLines(PAPER_NOTE_SIMULATION_TEXT, INITIAL_CATALOG));
    triggerToast("Simulasi foto/transkrip nota kertas walk-in dimuat (2 baris butuh cek satuan manual).");
  };

  const handleRunParser = () => {
    const rows = parseRawOrderLines(parserRawText, INITIAL_CATALOG);
    setParsedRows(rows);
    const flaggedCount = rows.filter((r) => r.needsReview && !r.verifiedByStaff).length;
    triggerToast(
      flaggedCount > 0
        ? `${rows.length} baris diekstrak — ${flaggedCount} baris ditandai Amber untuk cek satuan manual.`
        : `${rows.length} baris berhasil diekstrak & siap dikunci ke antrean FCFS.`
    );
  };

  const hasUnverifiedParserRows = useMemo(
    () => parsedRows.some((r) => r.needsReview && !r.verifiedByStaff),
    [parsedRows]
  );

  const handleUpdateParsedRow = (rowId, patch) => {
    setParsedRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, ...patch } : row))
    );
  };

  const handleLockParserOrderToQueue = () => {
    if (hasUnverifiedParserRows || parsedRows.length === 0) return;

    const nextNum = String(queue.length + 1).padStart(2, "0");
    const newOrderId = `CMB-2611-${nextNum}`;
    const totalOrder = parsedRows.reduce((s, r) => s + r.qty * r.price, 0);

    const newOrder = {
      id: newOrderId,
      customerName: parserCustomerName.trim() || "Pelanggan Terverifikasi Staf",
      sourceChannel: parserChannel,
      deliveryType:
        totalOrder >= 15000000
          ? "Kirim Armada CMB"
          : "Ambil Sendiri (Pikap / Tanpa Min. Order)",
      notes: `Terverifikasi staf melalui AI Order Parser (${parserChannel}).`,
      items: parsedRows.map((r) => ({
        code: r.code,
        name: r.itemName,
        qty: r.qty,
        unit: r.unit,
        price: r.price
      })),
      steps: {
        stockLocked: true,
        fleetOrSlotReady: false,
        checklistVerified: false,
        readyOrDispatched: false
      },
      fleetIssue: false,
      fleetIssueReason: "",
      urgentRequest: { status: "none", reason: "" }
    };

    setQueue((prev) => [...prev, newOrder]);
    setSelectedOrderId(newOrderId);
    setStaffSubTab("queue");
    triggerToast(
      `Order ${newOrderId} terverifikasi, harga dikunci, dan masuk antrean FCFS #${queue.length + 1}.`
    );
  };

  const toggleFleetIssue = (orderId) => {
    setQueue((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const nextIssue = !ord.fleetIssue;
        return {
          ...ord,
          fleetIssue: nextIssue,
          fleetIssueReason: nextIssue
            ? "Armada utama mengalami kendala di lapangan; tim gudang menyiapkan armada pengganti atau opsi jadwal baru."
            : "",
          steps: nextIssue ? { ...ord.steps, fleetOrSlotReady: false } : ord.steps
        };
      })
    );
    triggerToast(`Status kendala armada untuk ${orderId} diperbarui & tersinkron ke Portal Pelanggan.`);
  };

  const decideUrgentRequest = (orderId, decision) => {
    setQueue((prev) => {
      const updated = prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              urgentRequest: { ...ord.urgentRequest, status: decision }
            }
          : ord
      );

      if (decision === "approved") {
        const target = updated.find((o) => o.id === orderId);
        const others = updated.filter((o) => o.id !== orderId);
        const dispatched = others.filter((o) => o.steps.readyOrDispatched);
        const waiting = others.filter((o) => !o.steps.readyOrDispatched);
        return [...dispatched, target, ...waiting];
      }
      return updated;
    });

    triggerToast(
      decision === "approved"
        ? `Prioritas darurat ${orderId} disetujui PIC dan dinaikkan di antrean muat.`
        : `Pengajuan darurat ${orderId} ditolak; order tetap berjalan pada urutan FCFS.`
    );
  };

  const toggleQueueStep = (orderId, stepKey) => {
    setQueue((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              steps: {
                ...ord.steps,
                [stepKey]: !ord.steps[stepKey]
              }
            }
          : ord
      )
    );
  };

  const handleDownloadAccurateCSV = () => {
    try {
      const csvContent = generateAccurateCSV(queue);
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "CMB-Connect-Accurate-Import.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      triggerToast("File CSV siap impor Accurate berhasil diunduh.");
    } catch (err) {
      console.error("Gagal mengunduh CSV Accurate:", err);
      triggerToast("Gagal membuat file CSV Accurate.");
    }
  };

  // ==========================================================================
  // SURVEI VALIDASI & METRIK (SINKRONISASI LINTAS PERANGKAT)
  // ==========================================================================
  const handleCopyText = async (text, label) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        triggerToast(`${label} berhasil disalin ke clipboard.`);
        return;
      }
      const tempArea = document.createElement("textarea");
      tempArea.value = text;
      tempArea.setAttribute("readonly", "");
      tempArea.style.position = "absolute";
      tempArea.style.left = "-9999px";
      document.body.appendChild(tempArea);
      tempArea.select();
      document.execCommand("copy");
      document.body.removeChild(tempArea);
      triggerToast(`${label} berhasil disalin.`);
    } catch (err) {
      console.error("Gagal menyalin teks:", err);
      triggerToast(`Gagal menyalin otomatis. Silakan salin manual ${label.toLowerCase()}.`);
    }
  };

  const handleSurveySubmit = async (e) => {
    e.preventDefault();
    if (!surveyForm.respondent.trim() || !surveyForm.opinion.trim()) {
      triggerToast("Lengkapi nama/peran responden dan pendapat singkatnya.");
      return;
    }

    const uniqueId = `SRV-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 5)
      .toUpperCase()}`;

    const newEntry = {
      id: uniqueId,
      respondent: surveyForm.respondent.trim(),
      role: surveyForm.role,
      opinion: surveyForm.opinion.trim(),
      freeImpact: surveyForm.freeImpact,
      easeScore: Number(surveyForm.easeScore) || 4,
      revisionMinutes: Number(surveyForm.revisionMinutes) || 5,
      entryType: "field",
      submittedAt: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    };

    const encoded = encodeSurveyPayload(newEntry);
    const syncUrl = buildSurveyDeepLink(encoded);
    const waLink = buildSurveyWaUrl(newEntry, encoded, syncUrl, syncSettings.picWaNumber);

    setSurveys((prev) => [newEntry, ...prev]);
    setSurveyForm({
      respondent: "",
      role: "Bengkel Las / Non-Pelanggan",
      opinion: "",
      freeImpact: "Sangat mendorong memilih CMB meski selisih harga tipis",
      easeScore: 5,
      revisionMinutes: 5
    });

    const hasWebhook = Boolean((syncSettings.webhookUrl || "").trim());
    setLatestSubmission({
      entry: newEntry,
      encoded,
      syncUrl,
      waLink,
      webhookStatus: hasWebhook ? "sending" : "idle",
      webhookMessage: hasWebhook
        ? "Mengirim salinan JSON ke Webhook eksternal..."
        : ""
    });

    triggerToast("Hasil survei tersimpan. Siap dikirim ke laptop PIC via WA atau tautan sinkronisasi.");

    if (hasWebhook) {
      try {
        const res = await fetch(syncSettings.webhookUrl.trim(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "CMB-Connect-2.0-MVP",
            ...newEntry,
            syncUrl
          })
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        setLatestSubmission((prev) =>
          prev && prev.entry.id === newEntry.id
            ? {
                ...prev,
                webhookStatus: "success",
                webhookMessage: "Terkirim otomatis ke Webhook eksternal."
              }
            : prev
        );
      } catch (err) {
        console.error("Pengiriman Webhook gagal:", err);
        setLatestSubmission((prev) =>
          prev && prev.entry.id === newEntry.id
            ? {
                ...prev,
                webhookStatus: "error",
                webhookMessage:
                  "Webhook tidak dapat dijangkau (CORS/URL). Gunakan tombol WhatsApp atau Tautan Sinkronisasi di bawah sebagai cadangan."
              }
            : prev
        );
      }
    }
  };

  const handleManualImport = () => {
    if (!manualImportInput.trim()) {
      triggerToast("Tempelkan tautan ?survey=... atau kode impor dari HP responden terlebih dahulu.");
      return;
    }
    try {
      const decoded = decodeSurveyPayload(manualImportInput);
      const importedEntry = { ...decoded, entryType: "field" };
      const isDuplicate = surveys.some((s) => s.id === importedEntry.id);

      if (isDuplicate) {
        setImportBanner({
          respondent: importedEntry.respondent,
          easeScore: importedEntry.easeScore,
          id: importedEntry.id,
          status: "duplicate",
          sourceLabel: "Impor Manual dari HP Responden"
        });
        triggerToast(`Data ${importedEntry.id} sudah ada di rekap (duplikat dicegah).`);
        return;
      }

      setSurveys((prev) => [importedEntry, ...prev]);
      setImportBanner({
        respondent: importedEntry.respondent,
        easeScore: importedEntry.easeScore,
        id: importedEntry.id,
        status: "imported",
        sourceLabel: "Impor Manual dari HP Responden"
      });
      setManualImportInput("");
      triggerToast(`Respon ${importedEntry.respondent} berhasil diimpor ke rekap laptop.`);
    } catch (err) {
      console.error("Gagal impor manual:", err);
      triggerToast("Kode atau tautan tidak valid. Pastikan salinan lengkap tanpa terpotong.");
    }
  };

  const handleSimulateCrossDeviceImport = () => {
    const sampleId = `SIM-HP-${Date.now().toString(36).slice(-4).toUpperCase()}`;
    const simulatedPayload = {
      id: sampleId,
      respondent: "Pak Budi — Bengkel Las Kebomas (Uji Impor HP)",
      role: "Bengkel Las / Non-Pelanggan",
      opinion:
        "Diisi dari HP saat simulasi di bengkel: pecahan Tahap 1 sesuai DP langsung jelas dan antrean muat tidak bikin ragu.",
      freeImpact: "Sangat mendorong memilih CMB meski selisih harga tipis",
      easeScore: 5,
      revisionMinutes: 5,
      entryType: "simulation",
      submittedAt: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    };

    const encoded = encodeSurveyPayload(simulatedPayload);
    const simulatedLink = buildSurveyDeepLink(encoded);
    setManualImportInput(simulatedLink);

    try {
      const decoded = decodeSurveyPayload(simulatedLink);
      const finalEntry = { ...decoded, entryType: "simulation" };
      setSurveys((prev) => {
        if (prev.some((x) => x.id === finalEntry.id)) return prev;
        return [finalEntry, ...prev];
      });
      setImportBanner({
        respondent: finalEntry.respondent,
        easeScore: finalEntry.easeScore,
        id: finalEntry.id,
        status: "imported",
        sourceLabel: "Simulasi Impor Lintas Perangkat (?survey=...)"
      });
      triggerToast("Simulasi impor tautan lintas perangkat berhasil diuji!");
    } catch (err) {
      console.error("Gagal simulasi impor:", err);
      triggerToast("Terjadi kendala saat menjalankan simulasi impor.");
    }
  };

  const handleRemoveSimulationSurveys = () => {
    const simCount = surveys.filter((s) => s.entryType === "simulation").length;
    if (simCount === 0) {
      triggerToast("Tidak ada data simulasi tersisa; seluruh rekap sudah berupa data lapangan/impor.");
      return;
    }
    setSurveys((prev) => prev.filter((s) => s.entryType !== "simulation"));
    triggerToast(`${simCount} entri simulasi dihapus. Data lapangan/impor tetap aman tersimpan.`);
  };

  const handleExportValidationCSV = () => {
    if (surveys.length === 0) {
      triggerToast("Belum ada data survei untuk diekspor ke CSV.");
      return;
    }
    try {
      const csvContent = generateValidationCSV(surveys);
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "CMB-Connect-Rekap-Validasi.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      triggerToast("File CSV rekap validasi berhasil diunduh untuk lampiran Pitch Deck AFL 3.");
    } catch (err) {
      console.error("Gagal mengekspor CSV validasi:", err);
      triggerToast("Gagal membuat file CSV rekap validasi.");
    }
  };

  const fieldSurveyCount = useMemo(
    () => surveys.filter((s) => s.entryType !== "simulation").length,
    [surveys]
  );

  const simSurveyCount = useMemo(
    () => surveys.filter((s) => s.entryType === "simulation").length,
    [surveys]
  );

  const avgEaseScore = useMemo(() => {
    if (!surveys.length) return "0.00";
    const sum = surveys.reduce((acc, s) => acc + (Number(s.easeScore) || 0), 0);
    return (sum / surveys.length).toFixed(2);
  }, [surveys]);

  const avgRevisionMinutes = useMemo(() => {
    if (!surveys.length) return "0.0";
    const sum = surveys.reduce((acc, s) => acc + (Number(s.revisionMinutes) || 0), 0);
    return (sum / surveys.length).toFixed(1);
  }, [surveys]);

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(INITIAL_CATALOG.map((c) => c.category)))],
    []
  );

  const visibleCatalog = useMemo(() => {
    if (selectedCategory === "Semua") return INITIAL_CATALOG;
    return INITIAL_CATALOG.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A] flex flex-col">
      {/* ====================================================================
          TOP NAVIGATION BAR
         ==================================================================== */}
      <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-auto py-3 lg:h-16 lg:py-0 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center font-bold text-sm">
                CM
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base tracking-tight text-[#0F172A]">
                    CMB-Connect 2.0
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#1D4ED8] border border-blue-200">
                    SANDBOX MVP
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  PT Cahaya Mandiri Bajamas • Pure Stockist Sejak 1986 (Surabaya &amp; Gresik)
                </p>
              </div>
            </div>

            <a
              href="https://cmb-company-profile-website.vercel.app/#beranda"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:text-blue-800 bg-slate-50 hover:bg-blue-50 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <span>Website Utama PT CMB</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <nav className="flex items-center bg-[#F8FAFC] p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setActiveTab("customer")}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "customer"
                    ? "bg-[#1D4ED8] text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-200/60"
                }`}
              >
                Portal Pelanggan
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("staff")}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "staff"
                    ? "bg-[#1D4ED8] text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-200/60"
                }`}
              >
                Dashboard Staf
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("validation")}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === "validation"
                    ? "bg-[#1D4ED8] text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-200/60"
                }`}
              >
                Validasi &amp; Metrik
              </button>
            </nav>

            <button
              type="button"
              onClick={() => setShowQrModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#F8FAFC] hover:bg-slate-100 text-[#0F172A] border border-slate-300 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#1D4ED8]" />
              <span>QR Gudang</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          QUICK DEMO PRESET BAR
         ==================================================================== */}
      <div className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-slate-600 mr-1">
              Preset Demo Boardroom:
            </span>
            <button
              type="button"
              onClick={applyDemo1Hadi}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-blue-50 text-[#0F172A] border border-slate-300 hover:border-[#1D4ED8] transition-colors cursor-pointer"
            >
              Demo 1: Kasus Hadi (Pecah DP)
            </button>
            <button
              type="button"
              onClick={applyDemo2Alfin}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-amber-50 text-[#0F172A] border border-slate-300 hover:border-[#D97706] transition-colors cursor-pointer"
            >
              Demo 2: Kasus Alfin (Kendala Armada)
            </button>
            <button
              type="button"
              onClick={applyDemo3Staff}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-blue-50 text-[#0F172A] border border-slate-300 hover:border-[#1D4ED8] transition-colors cursor-pointer"
            >
              Demo 3: Staf (3 Pintu -&gt; Accurate)
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetSandbox}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sandbox</span>
          </button>
        </div>
      </div>

      {/* Toast Pemberitahuan */}
      {toastMsg && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-3">
          <div className="bg-[#0F172A] text-white text-xs sm:text-sm px-4 py-2.5 rounded-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{toastMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMsg("")}
              className="text-slate-300 hover:text-white cursor-pointer"
              aria-label="Tutup notifikasi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          KONTEN UTAMA BERDASARKAN TAB AKTIF
         ==================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* ------------------------------------------------------------------
            TAB 1: PORTAL PELANGGAN
           ------------------------------------------------------------------ */}
        {activeTab === "customer" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  Portal Pelanggan — CMB-Connect 2.0
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Pure stockist baja konstruksi (tanpa jasa potong) • Bebas minimum beli • Gratis sebagai pengungkit nilai.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-[#F8FAFC] p-1 rounded-xl border border-slate-200 self-start">
                <button
                  type="button"
                  onClick={() => setCustomerSubTab("staging")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    customerSubTab === "staging"
                      ? "bg-[#1D4ED8] text-white"
                      : "text-slate-700 hover:bg-slate-200/70"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>AI Smart-Staging</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCustomerSubTab("queue")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    customerSubTab === "queue"
                      ? "bg-[#1D4ED8] text-white"
                      : "text-slate-700 hover:bg-slate-200/70"
                  }`}
                >
                  <Truck className="w-4 h-4" />
                  <span>Live FCFS Queue ({queue.length})</span>
                </button>
              </div>
            </div>

            {/* SUB-TAB A: AI SMART-STAGING */}
            {customerSubTab === "staging" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-5">
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                        1. Kebutuhan Material &amp; Kesiapan Dana DP
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0F172A]">
                        <Clock className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        <span>Durasi Revisi: {formatElapsed(revisionSeconds)}</span>
                        <span className="text-emerald-700 font-bold">(Target &lt; 15:00)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Pelanggan / Bengkel / Proyek
                        </label>
                        <input
                          type="text"
                          value={customerNameInput}
                          onChange={(e) => setCustomerNameInput(e.target.value)}
                          placeholder="Contoh: Hadi — Bengkel Las"
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Dana DP / Budget Siap Hari Ini (Rp — Opsional)
                        </label>
                        <input
                          type="text"
                          value={dpInput}
                          onChange={(e) => {
                            setRevisionActive(true);
                            setDpInput(e.target.value);
                          }}
                          placeholder="Contoh: 5500000 (kosongkan jika bayar penuh)"
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          Estimasi DP terbaca: <strong>{formatIDR(numericDp)}</strong> • Tanpa utang/tempo.
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <label className="block text-xs font-semibold text-slate-700">
                          Input Cepat Daftar Kebutuhan (Teks Bebas)
                        </label>
                        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                          Harga ilustrasi harian
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={quickTextInput}
                        onChange={(e) => setQuickTextInput(e.target.value)}
                        placeholder="Contoh: Pipa kotak 40x40 2mm 16 btg, Plat hitam 2.0mm 5 lbr..."
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <div className="mt-2 flex items-center justify-between gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={handleApplyTextToStaging}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1D4ED8] hover:bg-blue-800 text-white transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Proses Teks ke Smart-Staging</span>
                        </button>
                        <span className="text-[11px] text-slate-500">
                          Aturan harga: Penawaran non-deal berlaku 1 hari; diikat lebih lama bila deal &amp; stok tersedia.
                        </span>
                      </div>
                    </div>

                    {guardrailStatus.triggered && (
                      <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 flex items-start gap-2.5">
                        <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                        <div className="text-xs text-[#0F172A] space-y-1">
                          <p className="font-bold text-amber-900">
                            Guardrail Pure Stockist Aktif (Terdeteksi: {guardrailStatus.matched.join(", ")})
                          </p>
                          <p className="text-slate-700 leading-relaxed">
                            PT Cahaya Mandiri Bajamas beroperasi sebagai <strong>pure stockist baja konstruksi</strong> (penjualan utuh per batang 6m/12m atau lembar standar) <strong>tanpa jasa potong/custom cutting</strong> maupun pengadaan non-konstruksi (seperti besi khusus furnitur/meja), agar struktur biaya tetap ramping dan harga tetap bersaing.
                          </p>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferensi Pengambilan / Pengiriman
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {[
                          { id: "auto", label: "Otomatis Sesuai Volume" },
                          { id: "pickup", label: "Ambil Sendiri (Pikap)" },
                          { id: "delivery", label: "Ajukan Kirim Armada" }
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDeliveryPreference(opt.id)}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-colors cursor-pointer ${
                              deliveryPreference === opt.id
                                ? "bg-blue-50 border-[#1D4ED8] text-[#1D4ED8]"
                                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1.5">
                        <strong>Catatan Gudang:</strong> Tidak ada batas minimum beli (bebas beli berapapun). Pembelian sedikit ambil sendiri; pembelian lebih banyak dapat mengajukan pengantaran sesuai kondisi armada &amp; antrean FCFS.
                      </p>
                    </div>
                  </div>

                  {/* Katalog Lengkap Baja Konstruksi */}
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-sm font-bold text-[#0F172A]">
                          2. Katalog Baja Konstruksi PT CMB ({INITIAL_CATALOG.length} Item)
                        </h2>
                        <p className="text-xs text-slate-500">
                          Klik + / - untuk simulasi revisi instan. Prioritas 1 (Struktur) diprioritaskan di Tahap 1 saat DP terbatas.
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                        Harga ilustrasi harian
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                            selectedCategory === cat
                              ? "bg-[#0F172A] text-white border-[#0F172A]"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
                      {visibleCatalog.map((item) => {
                        const currentQty = selections[item.code] || 0;
                        return (
                          <div
                            key={item.code}
                            className="p-3 flex items-center justify-between gap-3 hover:bg-slate-50/80"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[11px] font-mono font-semibold text-slate-500">
                                  {item.code}
                                </span>
                                <span
                                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                    item.priority === 1
                                      ? "bg-blue-50 text-[#1D4ED8] border border-blue-200"
                                      : "bg-slate-100 text-slate-700 border border-slate-200"
                                  }`}
                                >
                                  {item.priority === 1 ? "Prioritas Struktur (Tahap 1)" : "Plat/Pelengkap"}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate mt-0.5">
                                {item.name}
                              </p>
                              <p className="text-xs text-slate-600">
                                <strong className="text-[#0F172A]">{formatIDR(item.price)}</strong> /{" "}
                                {item.unit} • Stok gudang: {item.stock} {item.unit}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => updateItemQty(item.code, -1)}
                                disabled={currentQty === 0}
                                className="w-8 h-8 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center text-[#0F172A] cursor-pointer"
                                aria-label={`Kurangi ${item.name}`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-9 text-center text-xs sm:text-sm font-bold text-[#0F172A]">
                                {currentQty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateItemQty(item.code, 1)}
                                className="w-8 h-8 rounded-lg border border-[#1D4ED8] bg-[#1D4ED8] hover:bg-blue-800 text-white flex items-center justify-center cursor-pointer"
                                aria-label={`Tambah ${item.name}`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Kolom Kanan: Hasil Pecah-Tahap & Pengajuan WA/FCFS */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 sticky top-24">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base font-bold text-[#0F172A]">
                        Ringkasan Skema Belanja (Smart-Staging)
                      </h2>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200">
                        Tanpa Utang / Tempo
                      </span>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950 flex items-start gap-2">
                      <Info className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                      <p>
                        <strong>Penawaran non-deal berlaku 1 hari;</strong> harga dapat diikat lebih lama bila deal &amp; stok tersedia.
                      </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>Total Kebutuhan Dipilih ({stagingResult.totalQty} unit)</span>
                        <span className="font-semibold text-[#0F172A]">
                          {formatIDR(stagingResult.totalOrder)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Dana DP Siap Hari Ini</span>
                        <span className="font-semibold text-[#1D4ED8]">
                          {numericDp > 0 ? formatIDR(numericDp) : "Bayar Penuh / Belum Diisi"}
                        </span>
                      </div>
                      <div className="border-t border-slate-100 pt-2 flex justify-between font-bold text-[#0F172A]">
                        <span>Nominal Tahap 1 (Ditebus Saat Ini)</span>
                        <span className="text-[#1D4ED8]">{formatIDR(stagingResult.stage1Total)}</span>
                      </div>
                      {stagingResult.isStaged && (
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Estimasi Tahap 2 (Termin Berikutnya)</span>
                          <span className="font-semibold">{formatIDR(stagingResult.stage2Total)}</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-white border-2 border-[#1D4ED8] rounded-xl p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wide text-[#1D4ED8]">
                          Tahap 1 — Prioritas Eksekusi Sekarang
                        </span>
                        <span className="text-xs font-bold text-[#0F172A]">
                          {formatIDR(stagingResult.stage1Total)}
                        </span>
                      </div>

                      {stagingResult.stage1Items.length === 0 ? (
                        <p className="text-xs text-slate-500 py-2">
                          Belum ada item yang dipilih. Gunakan katalog di kiri atau klik Preset Demo 1.
                        </p>
                      ) : (
                        <ul className="divide-y divide-slate-100 text-xs">
                          {stagingResult.stage1Items.map((it, idx) => (
                            <li key={`${it.code}-t1-${idx}`} className="py-1.5 flex justify-between gap-2">
                              <div>
                                <p className="font-semibold text-[#0F172A]">{it.name}</p>
                                <p className="text-[11px] text-slate-500">
                                  {it.qty} {it.unit} x {formatIDR(it.price)}
                                  {it.partialNote ? ` • ${it.partialNote}` : ""}
                                </p>
                              </div>
                              <span className="font-semibold text-[#0F172A] shrink-0">
                                {formatIDR(it.subtotal)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                        <strong>Skema Logistik:</strong> {effectiveDeliveryMode}
                      </div>
                    </div>

                    {stagingResult.isStaged && (
                      <div className="bg-white border border-slate-300 rounded-xl p-3.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wide text-slate-700">
                            Tahap 2 — Menyusul Saat Termin Cair
                          </span>
                          <span className="text-xs font-bold text-slate-700">
                            {formatIDR(stagingResult.stage2Total)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Disimpan sebagai rencana lanjutan tanpa mengikat harga sebelum transaksi deal &amp; stok tersedia.
                        </p>
                        <ul className="divide-y divide-slate-100 text-xs">
                          {stagingResult.stage2Items.map((it, idx) => (
                            <li key={`${it.code}-t2-${idx}`} className="py-1.5 flex justify-between gap-2">
                              <div>
                                <p className="font-medium text-slate-800">{it.name}</p>
                                <p className="text-[11px] text-slate-500">
                                  {it.qty} {it.unit} x {formatIDR(it.price)}
                                </p>
                              </div>
                              <span className="font-medium text-slate-800 shrink-0">
                                {formatIDR(it.subtotal)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="space-y-2.5 pt-1">
                      <button
                        type="button"
                        onClick={handleSubmitStage1ToQueue}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Ajukan Tahap 1 ke Antrean FCFS &amp; Staf</span>
                      </button>

                      <a
                        href={`https://wa.me/6281234567890?text=${waDummyMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-4 rounded-xl bg-white hover:bg-slate-50 text-[#0F172A] border border-slate-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 text-[#15803D]" />
                        <span>Buka Draft Pesan WhatsApp (Nomor Dummy)</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                      </a>

                      <div className="bg-slate-100 rounded-lg p-2.5 text-[11px] font-mono text-slate-600 break-all">
                        Preview Link WA: https://wa.me/6281234567890?text={waDummyMessage.slice(0, 80)}...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-TAB B: LIVE FCFS QUEUE */}
            {customerSubTab === "queue" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
                  <div>
                    <h2 className="text-base font-bold text-[#0F172A]">
                      Antrean First-Come First-Served (FCFS)
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Urutan pemrosesan berjalan berurutan sesuai waktu masuk order.
                    </p>
                  </div>

                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchOrderQuery}
                      onChange={(e) => setSearchOrderQuery(e.target.value)}
                      placeholder="Cari kode order (CMB-2611-02) atau nama..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div className="space-y-2.5">
                    {filteredOrders.map((ord, index) => {
                      const isSelected = activeOrder && activeOrder.id === ord.id;
                      const doneCount = Object.values(ord.steps).filter(Boolean).length;
                      return (
                        <button
                          key={ord.id}
                          type="button"
                          onClick={() => setSelectedOrderId(ord.id)}
                          className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-white border-[#1D4ED8] ring-1 ring-[#1D4ED8]"
                              : "bg-white border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1D4ED8] border border-blue-200">
                                Antrean #{index + 1}
                              </span>
                              <span className="text-xs font-mono font-bold text-[#0F172A]">
                                {ord.id}
                              </span>
                            </div>
                            <span className="text-xs font-semibold text-slate-500">
                              {doneCount}/4 Tahap
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[#0F172A] mt-1.5">
                            {ord.customerName}
                          </p>
                          <div className="flex items-center justify-between gap-2 mt-1.5 flex-wrap">
                            <span className="text-[11px] text-slate-500">{ord.deliveryType}</span>
                            {ord.fleetIssue && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-[#D97706] border border-amber-300">
                                Kendala Armada
                              </span>
                            )}
                            {ord.urgentRequest?.status === "pending" && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-300">
                                Menunggu PIC Darurat
                              </span>
                            )}
                            {ord.urgentRequest?.status === "approved" && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200">
                                Prioritas Darurat Disetujui
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {activeOrder ? (
                    <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#1D4ED8] text-white">
                              Posisi FCFS #{activeOrderFcfsIndex + 1} dari {queue.length}
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                              {activeOrder.id}
                            </span>
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-[#15803D] border border-emerald-200">
                              Kartu Kesiapan Aktif
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-[#0F172A] mt-2">
                            {activeOrder.customerName}
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {activeOrder.deliveryType} • Kanal awal: {activeOrder.sourceChannel}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowUrgentModal(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-amber-50 text-[#0F172A] border border-amber-400 transition-colors cursor-pointer"
                        >
                          <AlertTriangle className="w-4 h-4 text-[#D97706]" />
                          <span>Ajukan Prioritas Kondisi Darurat</span>
                        </button>
                      </div>

                      {activeOrder.fleetIssue && (
                        <div className="bg-amber-50 border-2 border-[#D97706] rounded-xl p-4 space-y-2.5">
                          <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
                            <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0" />
                            <span>Peringatan Dini: Kendala Armada Terdeteksi</span>
                          </div>
                          <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                            {activeOrder.fleetIssueReason ||
                              "Armada utama mengalami kendala pengiriman; tim logistik menyiapkan opsi penanganan."}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() =>
                                triggerToast(
                                  `Opsi 'Tunggu Armada Pengganti' dipilih untuk ${activeOrder.id}.`
                                )
                              }
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0F172A] text-white hover:bg-slate-800 cursor-pointer"
                            >
                              Opsi 1: Tunggu Armada Pengganti
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                triggerToast(
                                  `Opsi 'Sepakati Jadwal Baru via WA' disiapkan untuk ${activeOrder.id}.`
                                )
                              }
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-[#0F172A] border border-amber-500 hover:bg-amber-100 cursor-pointer"
                            >
                              Opsi 2: Sepakati Jadwal Baru via WA
                            </button>
                          </div>
                        </div>
                      )}

                      {activeOrder.urgentRequest?.status !== "none" && (
                        <div className="bg-white border border-slate-300 rounded-xl p-3.5 text-xs space-y-1">
                          <p className="font-bold text-[#0F172A]">
                            Status Pengajuan Prioritas Darurat:{" "}
                            <span
                              className={
                                activeOrder.urgentRequest.status === "approved"
                                  ? "text-[#15803D]"
                                  : activeOrder.urgentRequest.status === "rejected"
                                  ? "text-red-700"
                                  : "text-[#D97706]"
                              }
                            >
                              {activeOrder.urgentRequest.status === "approved"
                                ? "Disetujui PIC"
                                : activeOrder.urgentRequest.status === "rejected"
                                ? "Belum Dapat Diprioritaskan (Tetap FCFS)"
                                : "Menunggu Persetujuan PIC"}
                            </span>
                          </p>
                          <p className="text-slate-600">Alasan: {activeOrder.urgentRequest.reason}</p>
                        </div>
                      )}

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                          4 Tahap Kesiapan Pesanan
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {[
                            {
                              key: "stockLocked",
                              title: "1. Stok & Harga Terkunci",
                              desc: "Barang tersedia & harga deal terkonfirmasi",
                              icon: Package
                            },
                            {
                              key: "fleetOrSlotReady",
                              title: "2. Armada / Slot Muat",
                              desc: "Truk/sopir terjadwal atau slot pikap siap",
                              icon: Truck
                            },
                            {
                              key: "checklistVerified",
                              title: "3. Checklist Surat Jalan",
                              desc: "Jenis, jumlah & spesifikasi dicocokkan",
                              icon: ClipboardCheck
                            },
                            {
                              key: "readyOrDispatched",
                              title: "4. Siap Ambil / Berangkat",
                              desc: "Unit siap diambil atau sedang menuju lokasi",
                              icon: CheckCircle2
                            }
                          ].map((st) => {
                            const IconComp = st.icon;
                            const done = Boolean(activeOrder.steps[st.key]);
                            return (
                              <div
                                key={st.key}
                                className={`p-3.5 rounded-xl border bg-white flex items-start gap-3 ${
                                  done ? "border-emerald-300" : "border-slate-200"
                                }`}
                              >
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                    done
                                      ? "bg-emerald-50 text-[#15803D]"
                                      : "bg-slate-100 text-slate-500"
                                  }`}
                                >
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <p className="text-xs font-bold text-[#0F172A]">{st.title}</p>
                                    {done && (
                                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-[#15803D]">
                                        Selesai
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-slate-500 mt-0.5">{st.desc}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
                        <p className="text-xs font-bold text-[#0F172A]">
                          Rincian Material (Harga Ilustrasi Harian)
                        </p>
                        <div className="divide-y divide-slate-100 text-xs">
                          {(activeOrder.items || []).map((it, idx) => (
                            <div key={`${it.code}-${idx}`} className="py-2 flex justify-between gap-2">
                              <div>
                                <p className="font-semibold text-[#0F172A]">{it.name}</p>
                                <p className="text-slate-500">
                                  {it.qty} {it.unit} x {formatIDR(it.price)}
                                </p>
                              </div>
                              <span className="font-bold text-[#0F172A]">
                                {formatIDR(it.qty * it.price)}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-[#0F172A]">
                          <span>Total Nilai Order</span>
                          <span>
                            {formatIDR(
                              (activeOrder.items || []).reduce(
                                (sum, it) => sum + it.qty * it.price,
                                0
                              )
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------
            TAB 2: DASHBOARD STAF
           ------------------------------------------------------------------ */}
        {activeTab === "staff" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  Dashboard Staf &amp; Gudang — Penyatuan 3 Pintu &amp; FCFS
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Menyatukan WA Marketing, WA Pribadi Kakak, dan Walk-In Kertas ke satu antrean &amp; format CSV siap impor Accurate.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-[#F8FAFC] p-1 rounded-xl border border-slate-200 self-start">
                <button
                  type="button"
                  onClick={() => setStaffSubTab("parser")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    staffSubTab === "parser"
                      ? "bg-[#1D4ED8] text-white"
                      : "text-slate-700 hover:bg-slate-200/70"
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>AI Order Parser (3 Pintu)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStaffSubTab("queue")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    staffSubTab === "queue"
                      ? "bg-[#1D4ED8] text-white"
                      : "text-slate-700 hover:bg-slate-200/70"
                  }`}
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Antrean FCFS, Checklist &amp; Accurate</span>
                </button>
              </div>
            </div>

            {staffSubTab === "parser" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#0F172A]">
                      Input Pesanan Mentah (3 Kanal Masuk)
                    </h2>
                    <button
                      type="button"
                      onClick={handleSimulatePaperNote}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white hover:bg-amber-50 text-[#0F172A] border border-slate-300 cursor-pointer"
                    >
                      Simulasi Nota Kertas
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Sumber Pintu Masuk
                    </label>
                    <select
                      value={parserChannel}
                      onChange={(e) => setParserChannel(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                    >
                      <option value="WA Marketing">WA Marketing</option>
                      <option value="WA Pribadi Kakak">WA Pribadi Kakak</option>
                      <option value="Walk-In Kertas">Walk-In Kertas</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Pelanggan / Perusahaan
                    </label>
                    <input
                      type="text"
                      value={parserCustomerName}
                      onChange={(e) => setParserCustomerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tempel Chat WA atau Transkrip Nota Kertas
                    </label>
                    <textarea
                      rows={6}
                      value={parserRawText}
                      onChange={(e) => setParserRawText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-mono text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleRunParser}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Ekstrak Baris Pesanan</span>
                  </button>
                </div>

                <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-bold text-[#0F172A]">
                        Hasil Ekstraksi &amp; Verifikasi Staf (Human-in-the-Loop)
                      </h2>
                      <p className="text-xs text-slate-500">
                        Baris berlatar Amber wajib diperiksa/dikonfirmasi staf sebelum dikunci ke antrean FCFS.
                      </p>
                    </div>
                    {hasUnverifiedParserRows ? (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 text-[#D97706] border border-amber-300">
                        Ada Baris Perlu Cek Satuan Manual
                      </span>
                    ) : (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-[#15803D] border border-emerald-200">
                        Semua Baris Terverifikasi
                      </span>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {parsedRows.map((row) => {
                      const flagged = row.needsReview && !row.verifiedByStaff;
                      return (
                        <div
                          key={row.id}
                          className={`p-3.5 rounded-xl border transition-colors ${
                            flagged
                              ? "bg-amber-50/90 border-[#D97706]"
                              : "bg-white border-slate-200"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-mono text-slate-600">
                              Input: &ldquo;{row.rawLine}&rdquo;
                            </span>
                            {flagged ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />
                                <span>Cek Satuan Manual</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Terverifikasi</span>
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                            <div className="sm:col-span-5">
                              <p className="text-xs font-bold text-[#0F172A]">{row.itemName}</p>
                              <p className="text-[11px] text-slate-600">{row.reason}</p>
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-[10px] font-semibold text-slate-500">
                                Qty
                              </label>
                              <input
                                type="number"
                                min={1}
                                value={row.qty}
                                onChange={(e) =>
                                  handleUpdateParsedRow(row.id, {
                                    qty: Math.max(1, parseInt(e.target.value, 10) || 1)
                                  })
                                }
                                className="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-[#0F172A]"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-[10px] font-semibold text-slate-500">
                                Satuan
                              </label>
                              <select
                                value={row.unit}
                                onChange={(e) =>
                                  handleUpdateParsedRow(row.id, { unit: e.target.value })
                                }
                                className="w-full px-2 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-[#0F172A]"
                              >
                                <option value="BTG">BTG</option>
                                <option value="LBR">LBR</option>
                              </select>
                            </div>

                            <div className="sm:col-span-3 flex sm:justify-end pt-2 sm:pt-3">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateParsedRow(row.id, {
                                    needsReview: false,
                                    verifiedByStaff: true,
                                    reason: "Disetujui & divalidasi staf"
                                  })
                                }
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                  flagged
                                    ? "bg-[#D97706] hover:bg-amber-700 text-white"
                                    : "bg-slate-100 text-slate-700"
                                }`}
                              >
                                {flagged ? "Sahkan Satuan" : "Sudah Dicek"}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
                    <div className="text-xs text-slate-600">
                      Estimasi Total (Harga Ilustrasi):{" "}
                      <strong className="text-[#0F172A]">
                        {formatIDR(parsedRows.reduce((s, r) => s + r.qty * r.price, 0))}
                      </strong>
                    </div>

                    <button
                      type="button"
                      disabled={hasUnverifiedParserRows || parsedRows.length === 0}
                      onClick={handleLockParserOrderToQueue}
                      className="px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 disabled:opacity-45 text-white text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Kunci Harga &amp; Masukkan ke Antrean FCFS</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {staffSubTab === "queue" && (
              <div className="space-y-4">
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">
                      Kontrol Antrean Kronologis FCFS, Checklist Gudang &amp; Ekspor Accurate
                    </h2>
                    <p className="text-xs text-slate-600">
                      Setiap perubahan status di sini langsung memperbarui tampilan kartu pelanggan pada tab Live FCFS Queue.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadAccurateCSV}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#15803D] hover:bg-green-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh CSV Siap Impor Accurate</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {queue.map((ord, idx) => {
                    const totalOrd = (ord.items || []).reduce(
                      (sum, it) => sum + it.qty * it.price,
                      0
                    );
                    const waPreviewText = encodeURIComponent(
                      `Update PT CMB (${ord.id} - Antrean FCFS #${idx + 1}) untuk ${
                        ord.customerName
                      }: Stok Terkunci=${ord.steps.stockLocked ? "Ya" : "Proses"}, Armada/Slot=${
                        ord.fleetIssue
                          ? "Kendala Armada (Opsi Pengganti/Jadwal Ulang)"
                          : ord.steps.fleetOrSlotReady
                          ? "Siap"
                          : "Proses"
                      }, Checklist SJ=${ord.steps.checklistVerified ? "OK" : "Proses"}.`
                    );

                    return (
                      <div
                        key={ord.id}
                        className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-blue-50 text-[#1D4ED8] border border-blue-200">
                                FCFS #{idx + 1}
                              </span>
                              <span className="text-xs font-mono font-bold text-[#0F172A]">
                                {ord.id}
                              </span>
                              <span className="text-xs px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-medium">
                                {ord.sourceChannel}
                              </span>
                              {ord.fleetIssue && (
                                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-50 text-[#D97706] border border-amber-300">
                                  Kendala Armada Aktif
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-bold text-[#0F172A] mt-1.5">
                              {ord.customerName}
                            </h3>
                            <p className="text-xs text-slate-600">
                              {ord.deliveryType} • Total Ilustrasi: <strong>{formatIDR(totalOrd)}</strong>
                            </p>
                          </div>

                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              type="button"
                              onClick={() => toggleFleetIssue(ord.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                                ord.fleetIssue
                                  ? "bg-amber-100 text-amber-950 border-amber-400"
                                  : "bg-white hover:bg-amber-50 text-slate-800 border-slate-300"
                              }`}
                            >
                              <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />
                              <span>
                                {ord.fleetIssue ? "Batalkan Tanda Kendala" : "Tandai Kendala Armada"}
                              </span>
                            </button>

                            <a
                              href={`https://wa.me/6281234567890?text=${waPreviewText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-100 text-[#0F172A] border border-slate-300"
                            >
                              <MessageSquare className="w-3.5 h-3.5 text-[#15803D]" />
                              <span>Kirim Status WA (Dummy)</span>
                            </a>
                          </div>
                        </div>

                        {ord.urgentRequest?.status === "pending" && (
                          <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="text-xs text-amber-950">
                              <p className="font-bold">
                                Permintaan Prioritas Kondisi Darurat dari {ord.customerName}
                              </p>
                              <p className="mt-0.5">Alasan: &ldquo;{ord.urgentRequest.reason}&rdquo;</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => decideUrgentRequest(ord.id, "approved")}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#15803D] text-white hover:bg-green-800 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Setujui</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => decideUrgentRequest(ord.id, "rejected")}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:bg-slate-100 cursor-pointer"
                              >
                                <Ban className="w-3.5 h-3.5" />
                                <span>Tolak (Tetap FCFS)</span>
                              </button>
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                          {[
                            { key: "stockLocked", label: "Stok & Harga Terkunci" },
                            { key: "fleetOrSlotReady", label: "Armada / Slot Muat Siap" },
                            { key: "checklistVerified", label: "Checklist Surat Jalan OK" },
                            { key: "readyOrDispatched", label: "Siap Ambil / Berangkat" }
                          ].map((chk) => {
                            const checked = Boolean(ord.steps[chk.key]);
                            return (
                              <label
                                key={chk.key}
                                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                                  checked
                                    ? "bg-emerald-50/70 border-emerald-300 text-[#0F172A]"
                                    : "bg-white border-slate-200 text-slate-700"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleQueueStep(ord.id, chk.key)}
                                  className="w-4 h-4 accent-[#15803D] rounded cursor-pointer"
                                />
                                <span>{chk.label}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------
            TAB 3: VALIDASI & METRIK
           ------------------------------------------------------------------ */}
        {activeTab === "validation" && (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  Validasi Empiris &amp; Metrik Uji Coba (Sinkronisasi Lintas Perangkat)
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Rekam dan gabungkan umpan balik responden dari HP (Alfin, Hadi, Kakak/Staf) ke laptop PIC tanpa server berbayar • Target skor &ge; 4,0 / 5,0.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {syncSettings.googleFormUrl.trim() && (
                  <a
                    href={syncSettings.googleFormUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-blue-50 hover:bg-blue-100 text-[#1D4ED8] border border-blue-200 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Buka Google Form Resmi</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleRemoveSimulationSurveys}
                  disabled={simSurveyCount === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-red-50 disabled:opacity-45 text-slate-800 hover:text-red-700 border border-slate-300 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Data Simulasi ({simSurveyCount})</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportValidationCSV}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#15803D] hover:bg-green-800 text-white transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Ekspor Rekap Validasi (.CSV)</span>
                </button>
              </div>
            </div>

            {importBanner && (
              <div
                className={`rounded-2xl p-4 border-2 flex items-start justify-between gap-3 ${
                  importBanner.status === "error"
                    ? "bg-amber-50 border-[#D97706] text-amber-950"
                    : "bg-emerald-50 border-[#15803D] text-emerald-950"
                }`}
              >
                <div className="flex items-start gap-3">
                  {importBanner.status === "error" ? (
                    <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-0.5 text-xs sm:text-sm">
                    <p className="font-bold">
                      {importBanner.status === "imported"
                        ? `Berhasil Mengimpor Respon Lapangan: ${importBanner.respondent} (Skor Kemudahan: ${importBanner.easeScore}/5)`
                        : importBanner.status === "duplicate"
                        ? `Respon ${importBanner.respondent} (${importBanner.id}) Sudah Tercatat Sebelumnya`
                        : "Gagal Mendekode Tautan Survei"}
                    </p>
                    <p className="text-xs opacity-90">
                      Sumber: {importBanner.sourceLabel} • ID:{" "}
                      <span className="font-mono font-semibold">{importBanner.id}</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setImportBanner(null)}
                  className="opacity-70 hover:opacity-100 cursor-pointer"
                  aria-label="Tutup banner impor"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4">
                <p className="text-xs font-semibold text-slate-500">Rata-Rata Skor Kemudahan (1-5)</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-bold text-[#1D4ED8]">{avgEaseScore}</span>
                  <span className="text-xs font-semibold text-[#15803D]">
                    {surveys.length === 0
                      ? "Belum ada data"
                      : Number(avgEaseScore) >= 4.0
                      ? "Memenuhi Target (>= 4.0)"
                      : "Di bawah Target 4.0"}
                  </span>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4">
                <p className="text-xs font-semibold text-slate-500">
                  Rata-Rata Durasi Simulasi Revisi
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-bold text-[#0F172A]">{avgRevisionMinutes} mnt</span>
                  <span className="text-xs font-medium text-slate-500">
                    (Sebelumnya molor s/d 1 hari)
                  </span>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4">
                <p className="text-xs font-semibold text-slate-500">Komposisi Responden Tercatat</p>
                <div className="flex items-baseline gap-2 mt-1 flex-wrap">
                  <span className="text-2xl font-bold text-[#0F172A]">{surveys.length}</span>
                  <span className="text-xs font-semibold text-[#15803D]">
                    {fieldSurveyCount} Lapangan/Impor
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs font-medium text-slate-600">
                    {simSurveyCount} Simulasi
                  </span>
                </div>
              </div>
            </div>

            {latestSubmission && (
              <div className="bg-white border-2 border-[#1D4ED8] rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-[#1D4ED8] border border-blue-200">
                        Sinkronisasi Lintas Perangkat
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {latestSubmission.entry.id}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-[#0F172A] mt-1">
                      Hasil Uji Coba Siap Dikirim ke PIC
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Karena aplikasi berjalan di browser (tanpa database server), kirimkan tautan di bawah ke WhatsApp PIC agar respon <strong>{latestSubmission.entry.respondent}</strong> (Skor {latestSubmission.entry.easeScore}/5) otomatis masuk ke rekap laptop saat dibuka.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLatestSubmission(null)}
                    className="text-slate-400 hover:text-[#0F172A] cursor-pointer"
                    aria-label="Tutup kartu kirim PIC"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {latestSubmission.webhookStatus !== "idle" && (
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-medium flex items-center gap-2 border ${
                      latestSubmission.webhookStatus === "success"
                        ? "bg-emerald-50 border-emerald-200 text-[#15803D]"
                        : latestSubmission.webhookStatus === "error"
                        ? "bg-amber-50 border-amber-300 text-amber-950"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    {latestSubmission.webhookStatus === "success" ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : latestSubmission.webhookStatus === "error" ? (
                      <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 shrink-0" />
                    )}
                    <span>{latestSubmission.webhookMessage}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={latestSubmission.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-green-800 text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Kirim Hasil via WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(latestSubmission.syncUrl, "Tautan sinkronisasi")
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Link2 className="w-4 h-4" />
                    <span>Salin Tautan Sinkronisasi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(latestSubmission.encoded, "Kode impor")
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 text-[#0F172A] border border-slate-300 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4 text-slate-600" />
                    <span>Salin Kode Impor</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px] font-mono">
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 break-all text-slate-600">
                    <span className="block font-sans font-bold text-slate-700 mb-0.5">
                      Tautan Auto-Import (?survey=...):
                    </span>
                    {latestSubmission.syncUrl}
                  </div>
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 break-all text-slate-600">
                    <span className="block font-sans font-bold text-slate-700 mb-0.5">
                      Kode Impor (UTF-8 Base64):
                    </span>
                    {latestSubmission.encoded}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-5">
                <form
                  onSubmit={handleSurveySubmit}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#0F172A]">
                      Form Survei Uji Coba Cepat (3 Pertanyaan)
                    </h2>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200">
                      Data Lapangan
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nama / Inisial Responden
                      </label>
                      <input
                        type="text"
                        value={surveyForm.respondent}
                        onChange={(e) =>
                          setSurveyForm((prev) => ({ ...prev, respondent: e.target.value }))
                        }
                        placeholder="Contoh: Pak Hadi / Pak Alfin"
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Segmen / Peran
                      </label>
                      <select
                        value={surveyForm.role}
                        onChange={(e) =>
                          setSurveyForm((prev) => ({ ...prev, role: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                      >
                        <option value="Bengkel Las / Non-Pelanggan">Bengkel Las / Non-Pelanggan</option>
                        <option value="Kontraktor / Pelanggan Lama">Kontraktor / Pelanggan Lama</option>
                        <option value="Staf / Keluarga Internal">Staf / Keluarga Internal</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      1. Menurut pengalaman Bapak/Ibu, bagaimana pendapat Anda tentang fitur pecah-tahap belanja &amp; kartu status antrean CMB-Connect ini?
                    </label>
                    <textarea
                      rows={3}
                      value={surveyForm.opinion}
                      onChange={(e) =>
                        setSurveyForm((prev) => ({ ...prev, opinion: e.target.value }))
                      }
                      placeholder="Catat reaksi, manfaat yang dirasakan, atau catatan perbaikan..."
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      2. Jika layanan ini diberikan gratis sebagai pengungkit nilai, seberapa besar pengaruhnya pada pilihan Anda ke PT CMB?
                    </label>
                    <select
                      value={surveyForm.freeImpact}
                      onChange={(e) =>
                        setSurveyForm((prev) => ({ ...prev, freeImpact: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                    >
                      <option value="Sangat mendorong memilih CMB meski selisih harga tipis">
                        Sangat mendorong memilih CMB meski selisih harga tipis
                      </option>
                      <option value="Mendorong memilih CMB jika harga setara">
                        Mendorong memilih CMB jika harga setara
                      </option>
                      <option value="Tetap memilih toko termurah">
                        Tetap memilih toko termurah
                      </option>
                      <option value="Bersedia bayar biaya ekstra khusus untuk kebutuhan kirim darurat">
                        Bersedia bayar biaya ekstra khusus untuk kebutuhan kirim darurat
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        3. Seberapa mudah digunakan? (Skor 1-5)
                      </label>
                      <select
                        value={surveyForm.easeScore}
                        onChange={(e) =>
                          setSurveyForm((prev) => ({
                            ...prev,
                            easeScore: parseInt(e.target.value, 10)
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                      >
                        <option value={5}>5 — Sangat Mudah</option>
                        <option value={4}>4 — Mudah</option>
                        <option value={3}>3 — Cukup</option>
                        <option value={2}>2 — Kurang Mudah</option>
                        <option value={1}>1 — Sulit</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Waktu Revisi Observasi (Menit)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={surveyForm.revisionMinutes}
                        onChange={(e) =>
                          setSurveyForm((prev) => ({
                            ...prev,
                            revisionMinutes: parseInt(e.target.value, 10) || 1
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    Simpan &amp; Buat Tautan Sinkronisasi PIC
                  </button>
                </form>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setShowSyncSettings((prev) => !prev)}
                    className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-100/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-[#1D4ED8]" />
                      <span className="text-xs sm:text-sm font-bold text-[#0F172A]">
                        Pengaturan Sinkronisasi Eksternal (Opsional)
                      </span>
                    </div>
                    {showSyncSettings ? (
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </button>

                  {showSyncSettings && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 space-y-3.5 border-t border-slate-200">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nomor WA PIC Rekap Survei
                        </label>
                        <input
                          type="text"
                          value={syncSettings.picWaNumber}
                          onChange={(e) =>
                            setSyncSettings((prev) => ({
                              ...prev,
                              picWaNumber: e.target.value
                            }))
                          }
                          placeholder="6281200000000"
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-mono text-[#0F172A]"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          Default dummy <span className="font-mono">6281200000000</span>. Ubah ke nomor WA Anda (format 628...) saat uji coba langsung dengan Alfin/Hadi.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Tautan Google Form Survei (Opsional)
                        </label>
                        <input
                          type="url"
                          value={syncSettings.googleFormUrl}
                          onChange={(e) =>
                            setSyncSettings((prev) => ({
                              ...prev,
                              googleFormUrl: e.target.value
                            }))
                          }
                          placeholder="https://forms.gle/..."
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          Jika diisi, tombol <strong>Buka Google Form Resmi</strong> muncul di tab ini dan tautan referensinya ikut tercetak di modal <strong>QR Gudang</strong> A5.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Webhook URL (Google Apps Script / Formspree — Opsional)
                        </label>
                        <input
                          type="url"
                          value={syncSettings.webhookUrl}
                          onChange={(e) =>
                            setSyncSettings((prev) => ({
                              ...prev,
                              webhookUrl: e.target.value
                            }))
                          }
                          placeholder="https://formspree.io/f/... atau Apps Script URL"
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          Mengirim salinan JSON otomatis di latar belakang saat survei dikirim, dengan WA &amp; tautan sinkronisasi tetap aktif sebagai cadangan.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-[#1D4ED8]" />
                      <h2 className="text-sm font-bold text-[#0F172A]">
                        Impor Hasil dari HP Responden
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={handleSimulateCrossDeviceImport}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white hover:bg-blue-50 text-[#1D4ED8] border border-blue-300 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Coba Simulasi Impor Lintas Perangkat</span>
                    </button>
                  </div>

                  <p className="text-xs text-slate-600">
                    Tempelkan tautan <span className="font-mono font-semibold">?survey=...</span>, salinan pesan WhatsApp dari responden, atau kode impor Base64 mentah di bawah ini untuk digabung ke rekap laptop Anda.
                  </p>

                  <textarea
                    rows={2}
                    value={manualImportInput}
                    onChange={(e) => setManualImportInput(e.target.value)}
                    placeholder="Tempel tautan https://.../?survey=... atau kode impor dari HP responden..."
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-mono text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                  />

                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] text-slate-500">
                      Sistem otomatis mendeteksi duplikat berdasarkan ID survei.
                    </span>
                    <button
                      type="button"
                      onClick={handleManualImport}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Impor ke Rekap</span>
                    </button>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#0F172A]">
                      Log Umpan Balik Responden ({surveys.length})
                    </h2>
                    <span className="text-[11px] text-slate-500">
                      Klik <strong>Hapus Data Simulasi</strong> di atas sebelum mengambil tangkapan layar akhir Boardroom.
                    </span>
                  </div>

                  {surveys.length === 0 ? (
                    <div className="bg-white border border-dashed border-slate-300 rounded-xl p-6 text-center text-xs text-slate-500">
                      Belum ada respon tercatat. Isi form survei di samping atau impor tautan dari HP responden.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {surveys.map((item) => {
                        const isSimulation = item.entryType === "simulation";
                        return (
                          <div
                            key={item.id}
                            className="bg-white border border-slate-200 rounded-xl p-4 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <p className="text-sm font-bold text-[#0F172A]">
                                    {item.respondent}
                                  </p>
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                      isSimulation
                                        ? "bg-slate-100 text-slate-700 border-slate-300"
                                        : "bg-emerald-50 text-[#15803D] border-emerald-200"
                                    }`}
                                  >
                                    {isSimulation ? "Simulasi" : "Data Lapangan / Impor"}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 mt-0.5">
                                  <span className="font-mono">{item.id}</span> • {item.role} •{" "}
                                  {item.submittedAt} • Revisi: ~{item.revisionMinutes} menit
                                </p>
                              </div>
                              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-[#15803D] border border-emerald-200">
                                Kemudahan: {item.easeScore} / 5
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              &ldquo;{item.opinion}&rdquo;
                            </p>
                            <p className="text-xs font-semibold text-[#1D4ED8]">
                              Dampak Layanan Gratis: {item.freeImpact}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          MODAL AJUKAN PRIORITAS KONDISI DARURAT
         ==================================================================== */}
      {showUrgentModal && activeOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">
                Ajukan Prioritas Kondisi Darurat ({activeOrder.id})
              </h3>
              <button
                type="button"
                onClick={() => setShowUrgentModal(false)}
                className="text-slate-500 hover:text-[#0F172A] cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Antrean standar berjalan <strong>First-Come First-Served (FCFS)</strong>. Pengajuan prioritas khusus hanya dikirim ke PIC untuk dievaluasi pada kondisi darurat tervalidasi (misal jadwal keberangkatan kapal logistik).
            </p>

            <form onSubmit={handleSubmitUrgentRequest} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Detail Kondisi Darurat &amp; Batas Waktu
                </label>
                <textarea
                  rows={3}
                  value={urgentReasonText}
                  onChange={(e) => setUrgentReasonText(e.target.value)}
                  placeholder="Contoh: Material harus masuk pelabuhan/kapal logistik besok pagi pukul 07.00..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm text-[#0F172A]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowUrgentModal(false)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#D97706] hover:bg-amber-700 text-white cursor-pointer"
                >
                  Kirim ke PIC (Dashboard Staf)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL QR GUDANG (PRINTABLE A5 TABLE TENT)
         ==================================================================== */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="text-base font-bold text-[#0F172A]">
                  Kartu Meja Kasir Gudang (Format A5 Siap Cetak)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="text-slate-500 hover:text-[#0F172A] cursor-pointer"
                aria-label="Tutup modal QR"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-2 border-[#0F172A] rounded-2xl p-5 bg-[#F8FAFC] space-y-4">
              <div className="text-center border-b border-slate-300 pb-3">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#1D4ED8]">
                  PT Cahaya Mandiri Bajamas • Sejak 1986
                </p>
                <h4 className="text-lg font-bold text-[#0F172A] mt-0.5">
                  CMB-Connect 2.0 — Loket &amp; Antrean Gudang
                </h4>
                <p className="text-xs text-slate-600">
                  Pure Stockist Baja Konstruksi • Bebas Minimum Beli • Antrean Tertib FCFS
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="bg-white border border-slate-300 rounded-xl p-3.5 flex flex-col items-center text-center">
                  <svg
                    viewBox="0 0 84 84"
                    className="w-24 h-24 text-[#0F172A]"
                    aria-label="QR Simulasi Smart Staging"
                  >
                    <rect x="4" y="4" width="24" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="11" y="11" width="10" height="10" fill="currentColor" />
                    <rect x="56" y="4" width="24" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="63" y="11" width="10" height="10" fill="currentColor" />
                    <rect x="4" y="56" width="24" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="11" y="63" width="10" height="10" fill="currentColor" />
                    <rect x="36" y="8" width="6" height="6" fill="currentColor" />
                    <rect x="36" y="20" width="6" height="12" fill="currentColor" />
                    <rect x="8" y="36" width="14" height="6" fill="currentColor" />
                    <rect x="28" y="36" width="16" height="6" fill="currentColor" />
                    <rect x="50" y="36" width="10" height="6" fill="currentColor" />
                    <rect x="66" y="36" width="14" height="6" fill="currentColor" />
                    <rect x="36" y="48" width="6" height="16" fill="currentColor" />
                    <rect x="48" y="52" width="12" height="6" fill="currentColor" />
                    <rect x="66" y="48" width="12" height="12" fill="currentColor" />
                    <rect x="48" y="66" width="16" height="14" fill="currentColor" />
                    <rect x="70" y="68" width="10" height="12" fill="currentColor" />
                  </svg>
                  <p className="text-xs font-bold text-[#0F172A] mt-2">
                    Scan: Hitung Pecah Tahap DP
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Simulasi belanja bertahap &amp; estimasi harga ilustrasi
                  </p>
                </div>

                <div className="space-y-2 text-xs text-slate-700">
                  <p className="font-bold text-[#0F172A]">Panduan Cepat di Gudang:</p>
                  <p>1. Belanja bertahap sesuai dana DP tersedia tanpa skema utang.</p>
                  <p>2. Penawaran non-deal berlaku 1 hari; diikat lebih lama bila deal &amp; stok tersedia.</p>
                  <p>3. Proses muat/kirim mengikuti antrean FCFS (kecuali kondisi darurat tervalidasi).</p>
                </div>
              </div>

              {syncSettings.googleFormUrl.trim() && (
                <div className="bg-white border border-blue-200 rounded-xl p-3 text-xs space-y-1">
                  <p className="font-bold text-[#1D4ED8] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Tautan Survei Resmi Google Form (Uji Coba Modul 4):</span>
                  </p>
                  <p className="font-mono text-[11px] text-slate-700 break-all">
                    {syncSettings.googleFormUrl.trim()}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1D4ED8] hover:bg-blue-800 text-white cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Kartu A5</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Ringkas */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>CMB-Connect 2.0 • MVP Validasi AFL 3 Executive Boardroom — PT Cahaya Mandiri Bajamas</span>
          <span>Data harga dalam prototipe bersifat ilustrasi harian untuk keperluan pengujian &amp; presentasi.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;