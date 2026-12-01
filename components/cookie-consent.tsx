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
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6" role="dialog" aria-label="Preferências de cookies">
      <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-2xl p-5">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center">
            <Cookie className="w-4 h-4 text-indigo-600" strokeWidth={1.75} />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-slate-800 mb-1">Cookies e análise de utilização</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Usamos cookies de análise (PostHog) para perceber como a plataforma é utilizada e melhorá-la.
              Os teus dados nunca são vendidos. Podes recusar sem perder funcionalidade.{" "}
              <a href="/privacidade" className="underline hover:text-slate-700 transition-colors">Política de Privacidade</a>.
            </p>
          </div>
          <button onClick={decline} className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors" aria-label="Fechar">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-3 mt-4 ml-12">
          <button
            onClick={accept}
            className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
          >
            Aceitar análise
          </button>
          <button
            onClick={decline}
            className="rounded-xl border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Recusar
          </button>
        </div>
      </div>
    </div>
  );
}
