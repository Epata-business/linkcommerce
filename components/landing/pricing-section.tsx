"use client";

import { useState } from "react";
import Link from "next/link";

// Preços em Kz para o mercado angolano (1 EUR ≈ 900 AOA, com margem cambial)
// O pagamento é processado em EUR via Stripe
const PLANS = [
  {
    key: "starter",
    name: "Starter",
    priceKz: 5500,
    priceEur: 5,
    popular: false,
    target: "starter",
    cta: { pt: "Criar Loja", en: "Create Store", fr: "Créer ma boutique", es: "Crear tienda" },
    features: {
      pt: ["Até 50 produtos", "Loja online completa", "WhatsApp como CTA", "Suporte por email"],
      en: ["Up to 50 products", "Full online store", "WhatsApp CTA", "Email support"],
      fr: ["Jusqu'à 50 produits", "Boutique en ligne complète", "WhatsApp en CTA", "Support par email"],
      es: ["Hasta 50 productos", "Tienda online completa", "WhatsApp como CTA", "Soporte por email"],
    },
  },
  {
    key: "basic",
    name: "Basic",
    priceKz: 13500,
    priceEur: 15,
    popular: true,
    target: "starter",
    cta: { pt: "Começar Agora", en: "Get Started", fr: "Commencer", es: "Empezar ahora" },
    features: {
      pt: ["Até 200 produtos", "Domínio próprio", "Cupões de desconto", "Relatórios de vendas"],
      en: ["Up to 200 products", "Custom domain", "Discount coupons", "Sales reports"],
      fr: ["Jusqu'à 200 produits", "Domaine personnalisé", "Codes de réduction", "Rapports de ventes"],
      es: ["Hasta 200 productos", "Dominio propio", "Cupones de descuento", "Informes de ventas"],
    },
  },
  {
    key: "growth",
    name: "Growth",
    priceKz: 26500,
    priceEur: 29,
    popular: false,
    target: "scale",
    cta: { pt: "Escolher Plano", en: "Choose Plan", fr: "Choisir ce plan", es: "Elegir plan" },
    features: {
      pt: ["Produtos ilimitados", "Domínio próprio", "Acesso à API", "Analytics avançado"],
      en: ["Unlimited products", "Custom domain", "API access", "Advanced analytics"],
      fr: ["Produits illimités", "Domaine personnalisé", "Accès à l'API", "Analytics avancé"],
      es: ["Productos ilimitados", "Dominio propio", "Acceso a la API", "Analytics avanzado"],
    },
  },
  {
    key: "pro",
    name: "Pro",
    priceKz: 49500,
    priceEur: 59,
    popular: false,
    target: "scale",
    cta: { pt: "Falar c/ Equipa", en: "Talk to Us", fr: "Parler à l'équipe", es: "Hablar con el equipo" },
    features: {
      pt: ["Produtos ilimitados", "Domínio próprio", "White-label", "Acesso à API", "Suporte VIP prioritário"],
      en: ["Unlimited products", "Custom domain", "White-label", "API access", "Priority VIP support"],
      fr: ["Produits illimités", "Domaine personnalisé", "White-label", "Accès à l'API", "Support VIP prioritaire"],
      es: ["Productos ilimitados", "Dominio propio", "White-label", "Acceso a la API", "Soporte VIP prioritario"],
    },
  },
];

function fmtKz(n: number) {
  return n.toLocaleString("pt-AO") + " Kz";
}

interface Props {
  locale: string;
  isAngola?: boolean;
}

export function PricingSection({ locale, isAngola = false }: Props) {
  const [anual, setAnual] = useState(false);
  const [filtro, setFiltro] = useState<"all" | "starter" | "scale">("all");

  const c = (pt: string, en: string, fr: string, es: string) =>
    locale === "en" ? en : locale === "fr" ? fr : locale === "es" ? es : pt;

  const visiblePlans =
    filtro === "all"
      ? PLANS
      : PLANS.filter((p) => p.target === filtro);

  const calcPriceKz = (base: number) =>
    anual ? Math.round(base * 12 * 0.85) : base;

  const calcPriceEur = (base: number) =>
    anual ? Math.round(base * 12 * 0.85) : base;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Título */}
      <div className="text-center mb-10">
        <p className="text-xs font-semibold tracking-widest text-[#8381FB] uppercase mb-3">
          {c("Preços", "Pricing", "Tarifs", "Precios")}
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold">
          {c("Comece, cresça ao seu ritmo", "Start, grow at your pace", "Commencez, évoluez à votre rythme", "Empieza, crece a tu ritmo")}
        </h2>
        <p className="mt-3 text-white/40">
          {c("Sem surpresas. Mude de plano quando quiser.", "No surprises. Change plans whenever you want.", "Sans surprises. Changez de plan quand vous voulez.", "Sin sorpresas. Cambia de plan cuando quieras.")}
        </p>
      </div>

      {/* Filtro "tamanho do negócio" */}
      <div className="flex flex-col items-center gap-4 mb-10">
        <p className="text-sm font-semibold text-white/60">
          {c("Qual é o tamanho do seu negócio hoje?", "What is the size of your business today?", "Quelle est la taille de votre entreprise aujourd'hui ?", "¿Cuál es el tamaño de tu negocio hoy?")}
        </p>
        <div className="flex gap-2 p-1 rounded-2xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
          {[
            { id: "all",     label: c("Ver todos",       "See all",              "Voir tous",             "Ver todos") },
            { id: "starter", label: c("Estou a começar", "Just starting out",    "Je commence",           "Estoy empezando") },
            { id: "scale",   label: c("Já vendo muito",  "Already selling a lot","Je vends déjà beaucoup","Ya vendo mucho") },
          ].map((op) => (
            <button
              key={op.id}
              onClick={() => setFiltro(op.id as typeof filtro)}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
              style={
                filtro === op.id
                  ? { background: "linear-gradient(135deg,#153DEC,#8381FB)", color: "#fff", boxShadow: "0 0 20px rgba(21,61,236,0.4)" }
                  : { color: "rgba(255,255,255,0.45)" }
              }
            >
              {op.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toggle Mensal / Anual */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className={`text-sm font-semibold transition-colors ${!anual ? "text-white" : "text-white/40"}`}>
          {c("Mensal", "Monthly", "Mensuel", "Mensual")}
        </span>
        <button
          onClick={() => setAnual((a) => !a)}
          className="relative w-14 h-7 rounded-full transition-all"
          style={{ background: anual ? "linear-gradient(135deg,#153DEC,#8381FB)" : "rgba(255,255,255,0.12)" }}
        >
          <span
            className="absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all"
            style={{ left: anual ? "calc(100% - 24px)" : "4px" }}
          />
        </button>
        <span className={`text-sm font-semibold transition-colors flex items-center gap-2 ${anual ? "text-white" : "text-white/40"}`}>
          {c("Anual", "Annual", "Annuel", "Anual")}
          <span className="text-[10px] font-bold rounded-full px-2 py-0.5 text-white" style={{ background: "#22c55e" }}>
            -15%
          </span>
        </span>
      </div>

      {/* Cards de planos */}
      <div className={`grid gap-5 transition-all ${visiblePlans.length === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : visiblePlans.length === 2 ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto" : "grid-cols-1 max-w-sm mx-auto"}`}>
        {visiblePlans.map((plan) => {
          const priceKz = calcPriceKz(plan.priceKz);
          const priceEur = calcPriceEur(plan.priceEur);
          const features = plan.features[locale as keyof typeof plan.features] ?? plan.features.pt;
          const cta = plan.cta[locale as keyof typeof plan.cta] ?? plan.cta.pt;

          return (
            <div
              key={plan.key}
              className="relative rounded-2xl flex flex-col"
              style={
                plan.popular
                  ? { background: "linear-gradient(145deg,rgba(21,61,236,0.18),rgba(131,129,251,0.12))", border: "1px solid rgba(131,129,251,0.4)", boxShadow: "0 0 40px rgba(21,61,236,0.2)" }
                  : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }
              }
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white"
                  style={{ background: "linear-gradient(135deg,#153DEC,#8381FB)" }}>
                  {c("Mais Popular", "Most Popular", "Le plus populaire", "Más popular")}
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-1">{plan.name}</p>

                <div className="my-4">
                  {isAngola ? (
                    <>
                      <div className="flex items-end gap-2">
                        <span className="text-3xl font-black text-white">{fmtKz(priceKz)}</span>
                        <span className="text-sm text-white/40 mb-1">{anual ? c("/ano", "/year", "/an", "/año") : c("/mês", "/mo", "/mois", "/mes")}</span>
                      </div>
                      <p className="text-xs text-white/35 mt-1 flex items-center gap-1.5">
                        {anual ? (
                          <>
                            <span className="text-green-400 font-semibold">−15% · </span>
                            {c(
                              `poupa ${fmtKz(Math.round(plan.priceKz * 12) - Math.round(plan.priceKz * 12 * 0.85))}/ano`,
                              `save ${fmtKz(Math.round(plan.priceKz * 12) - Math.round(plan.priceKz * 12 * 0.85))}/year`,
                              `économisez ${fmtKz(Math.round(plan.priceKz * 12) - Math.round(plan.priceKz * 12 * 0.85))}/an`,
                              `ahorra ${fmtKz(Math.round(plan.priceKz * 12) - Math.round(plan.priceKz * 12 * 0.85))}/año`,
                            )}
                          </>
                        ) : (
                          <>
                            {c("por mês", "per month", "par mois", "por mes")}
                            <span className="opacity-50">·</span>
                            <span className="font-mono">{c("transf. bancária", "bank transfer", "virement bancaire", "transf. bancaria")}</span>
                          </>
                        )}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-end gap-2">
                        <span className="text-3xl font-black text-white">€{priceEur}</span>
                        <span className="text-sm text-white/40 mb-1">{anual ? c("/ano", "/year", "/an", "/año") : c("/mês", "/mo", "/mois", "/mes")}</span>
                      </div>
                      <p className="text-xs text-white/35 mt-1">
                        {anual ? (
                          <>
                            <span className="text-green-400 font-semibold">−15% · </span>
                            {c(
                              `poupa €${Math.round(plan.priceEur * 12 * 0.15)}/ano`,
                              `save €${Math.round(plan.priceEur * 12 * 0.15)}/year`,
                              `économisez €${Math.round(plan.priceEur * 12 * 0.15)}/an`,
                              `ahorra €${Math.round(plan.priceEur * 12 * 0.15)}/año`,
                            )}
                          </>
                        ) : (
                          c("por mês", "per month", "par mois", "por mes")
                        )}
                      </p>
                    </>
                  )}
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                      <span className="mt-0.5 text-green-400 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {plan.key === "pro" ? (
                  <a
                    href="https://wa.me/244939720871"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center rounded-xl py-3 text-sm font-bold transition-all hover:scale-105 hover:opacity-90"
                    style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    {cta}
                  </a>
                ) : (
                  <Link
                    href="/comecar"
                    className="block text-center rounded-xl py-3 text-sm font-bold transition-all hover:scale-105 hover:opacity-90"
                    style={
                      plan.popular
                        ? { background: "linear-gradient(135deg,#153DEC,#8381FB)", color: "#fff", boxShadow: "0 0 24px rgba(21,61,236,0.4)" }
                        : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.1)" }
                    }
                  >
                    {cta}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <p className="text-center text-xs text-white/25">
          {isAngola
            ? c("Preços em AOA · Pagamento via transferência bancária · Cancele quando quiser", "Prices in AOA · Payment via bank transfer · Cancel anytime", "Prix en AOA · Paiement par virement bancaire · Résiliez quand vous voulez", "Precios en AOA · Pago por transferencia bancaria · Cancela cuando quieras")
            : c("Preços em EUR · Cobrado via Stripe · Cancele quando quiser", "Prices in EUR · Charged via Stripe · Cancel anytime", "Prix en EUR · Facturé via Stripe · Résiliez quand vous voulez", "Precios en EUR · Cobrado via Stripe · Cancela cuando quieras")}
        </p>
        {/* Nota de transferência bancária */}
        <a
          href="https://wa.me/244939720871"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all hover:opacity-80"
          style={{ background: "rgba(37,211,102,0.12)", border: "1px solid rgba(37,211,102,0.25)", color: "#25D366" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          {c("Sem cartão internacional? Pague via transferência bancária — fale connosco", "No international card? Pay via bank transfer — talk to us", "Pas de carte internationale ? Payez par virement bancaire — contactez-nous", "¿Sin tarjeta internacional? Paga por transferencia bancaria — contáctanos")}
        </a>
      </div>
    </div>
  );
}
