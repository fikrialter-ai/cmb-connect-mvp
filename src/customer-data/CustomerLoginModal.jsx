import React, { useState, useEffect, useRef } from "react";
import { BUSINESS_SEGMENTS, normalizeIndoPhone } from "./customerStorage";

export function CustomerLoginModal({
  isOpen,
  initialName = "",
  existingCustomers = [],
  onClose,
  onSuccess
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [segment, setSegment] = useState(BUSINESS_SEGMENTS[0]);
  const [errorMsg, setErrorMsg] = useState("");
  const nameInputRef = useRef(null);
  const phoneInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg("");

    const trimmed = String(initialName || "").trim();
    if (trimmed && !name && !companyName) {
      const parts = trimmed.split(/[·,—-]/).map((s) => s.trim()).filter(Boolean);
      if (parts.length >= 2) {
        setName(parts[0]);
        setCompanyName(parts.slice(1).join(" "));
      } else {
        setName(trimmed);
      }
    }

    const focusTimer = requestAnimationFrame(() => {
      if (trimmed) {
        phoneInputRef.current?.focus();
      } else {
        nameInputRef.current?.focus();
      }
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    const normalized = normalizeIndoPhone(phone);
    const digitsOnly = normalized.phone.replace(/\D/g, "");

    if (!cleanName) {
      setErrorMsg("Masukkan nama pemesan atau PIC terlebih dahulu.");
      nameInputRef.current?.focus();
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setErrorMsg("Masukkan nomor WhatsApp yang aktif (minimal 10 digit, contoh: 081234567890).");
      phoneInputRef.current?.focus();
      return;
    }

    setErrorMsg("");
    onSuccess({
      name: cleanName,
      phone: normalized.phone,
      companyName: companyName.trim(),
      segment
    });
  };

  const quickProfiles = existingCustomers.slice(0, 3);

  return (
    <div
      className="customer-auth-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-auth-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="customer-auth-dialog">
        <div className="customer-auth-head">
          <div>
            <h2 id="customer-auth-title">Identitas pemesan</h2>
            <p>
              Isi kontak singkat agar rincian penawaran tercatat atas nama Anda dan mudah dikonfirmasi tim marketing PT CMB.
            </p>
          </div>
          <button
            type="button"
            className="customer-auth-close"
            onClick={onClose}
            aria-label="Tutup jendela identitas pemesan"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="customer-auth-form" noValidate>
          <div className="customer-auth-field">
            <label htmlFor="auth-customer-name">Nama pemesan / PIC</label>
            <input
              ref={nameInputRef}
              id="auth-customer-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Contoh: Pak Hadi"
              required
            />
          </div>

          <div className="customer-auth-field">
            <label htmlFor="auth-customer-phone">Nomor WhatsApp aktif</label>
            <input
              ref={phoneInputRef}
              id="auth-customer-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Contoh: 081234567890"
              required
            />
            <small>Digunakan untuk konfirmasi ketersediaan stok, penguncian harga, dan urutan antrean.</small>
          </div>

          <div className="customer-auth-row">
            <div className="customer-auth-field">
              <label htmlFor="auth-customer-company">
                Nama bengkel / perusahaan <span className="auth-optional">(opsional)</span>
              </label>
              <input
                id="auth-customer-company"
                type="text"
                autoComplete="organization"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Contoh: Bengkel Las Mandiri"
              />
            </div>

            <div className="customer-auth-field">
              <label htmlFor="auth-customer-segment">Kategori pembeli</label>
              <select
                id="auth-customer-segment"
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
              >
                {BUSINESS_SEGMENTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="customer-auth-error">
              {errorMsg}
            </p>
          )}

          <div className="customer-auth-actions">
            <button type="button" className="buy-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="buy-primary">
              Simpan &amp; buka penawaran
            </button>
          </div>
        </form>

        {quickProfiles.length > 0 && (
          <div className="customer-auth-quick">
            <span>Sudah pernah masuk di perangkat ini? Pilih cepat:</span>
            <div className="customer-auth-chips">
              {quickProfiles.map((cust) => (
                <button
                  key={cust.id}
                  type="button"
                  className="customer-auth-chip"
                  onClick={() =>
                    onSuccess({
                      name: cust.name,
                      phone: cust.phone,
                      companyName: cust.companyName,
                      segment: cust.segment
                    })
                  }
                >
                  <strong>{cust.name}</strong>
                  <small>{cust.companyName ? `${cust.companyName} · ` : ""}{cust.phone}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
