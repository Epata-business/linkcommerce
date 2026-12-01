"use client";

import { useState, useEffect } from "react";
import { X, Cookie } from "lucide-react";
import posthog from "posthog-js";

const STORAGE_KEY = "lc_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      // private browsing — skip banner
    }
  }, []);

  function accept() {
    try { localStorage.setItem(STORAGE_KEY, "accepted"); } catch { /* ignore */ }
    posthog.opt_in_capturing();
    setVisible(false);
  }

  function decline() {
    try { localStorage.setItem(STORAGE_KEY, "declined"); } catch { /* ignore */ }
    posthog.opt_out_capturing();
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center px-4" role="dialog" aria-label="Preferências de cookies">
      <div
        className="flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl"
        style={{
          background: "rgba(14,16,28,0.92)",
          border: "1px solid rgba(131,129,251,0.25)",
          backdropFilter: "blur(20px)",
          maxWidth: "600px",
          width: "100%",
        }}
      >
        {/* icon */}
        <div className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(21,61,236,0.2)", border: "1px solid rgba(21,61,236,0.3)" }}>
          <Cookie className="w-4 h-4" style={{ color: "#8381FB" }} strokeWidth={1.75} />
        </div>

        {/* text */}
        <p className="flex-1 text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
          Usamos cookies de análise para melhorar a plataforma.{" "}
          <a href="/privacidade" className="underline transition-opacity hover:opacity-80" style={{ color: "rgba(255,255,255,0.75)" }}>
            Privacidade
          </a>
        </p>

        {/* actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={accept}
            className="rounded-xl px-4 py-1.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#153DEC,#8381FB)" }}
          >
            Aceitar
          </button>
          <button
            onClick={decline}
            className="rounded-xl px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Não
          </button>
        </div>

        {/* close */}
        <button onClick={decline} className="flex-shrink-0 transition-opacity hover:opacity-70" style={{ color: "rgba(255,255,255,0.25)" }} aria-label="Fechar">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
