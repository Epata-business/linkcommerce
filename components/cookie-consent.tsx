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
    <div className="fixed bottom-5 left-0 right-0 z-50 flex justify-center px-4" role="dialog" aria-label="Preferências de cookies">
      <div
        className="flex items-center gap-4 px-5 py-4 shadow-2xl"
        style={{
          background: "rgba(10,12,24,0.95)",
          border: "1px solid rgba(131,129,251,0.3)",
          backdropFilter: "blur(24px)",
          borderRadius: "999px",
          boxShadow: "0 8px 40px rgba(2,5,61,0.6), 0 0 0 1px rgba(131,129,251,0.15)",
          maxWidth: "520px",
          width: "100%",
        }}
      >
        {/* icon */}
        <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,rgba(21,61,236,0.3),rgba(131,129,251,0.2))", border: "1px solid rgba(131,129,251,0.3)" }}>
          <Cookie className="w-4 h-4" style={{ color: "#8381FB" }} strokeWidth={1.75} />
        </div>

        {/* text */}
        <p className="flex-1 text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
          Usamos cookies de análise para melhorar a plataforma.{" "}
          <a href="/privacidade" className="underline transition-opacity hover:opacity-80" style={{ color: "rgba(131,129,251,0.9)" }}>
            Privacidade
          </a>
        </p>

        {/* actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={accept}
            className="rounded-full px-5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#153DEC,#8381FB)", boxShadow: "0 4px 16px rgba(21,61,236,0.4)" }}
          >
            Aceitar
          </button>
          <button
            onClick={decline}
            className="rounded-full px-4 py-2 text-xs font-medium transition-all hover:opacity-80"
            style={{ color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            Recusar
          </button>
        </div>
      </div>
    </div>
  );
}
