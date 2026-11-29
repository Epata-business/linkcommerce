"use client";

import { useEffect, useRef, useState } from "react";
import { CreditCard, Smartphone, Zap, Camera, MessageCircle, ShoppingBag, Banknote, Package, Truck, RefreshCw } from "lucide-react";

const STATS = [
  { valor: "27,8 biliões", unidade: "Kz", Icon: CreditCard },
  { valor: "49,3%", Icon: Smartphone },
  { valor: "8,7 milhões", Icon: Zap },
];

const FLOW_ICONS = [Camera, MessageCircle, ShoppingBag, Banknote, Package, Truck, RefreshCw];

const COPY = {
  pt: {
    badge: "Construído para Angola",
    headline1: "A infraestrutura do",
    headline2: "comércio eletrónico angolano.",
    subtitle: "A infraestrutura que permite a qualquer pequeno negócio angolano transformar a sua audiência em vendas reais e organizadas.",
    statsHeader: "O mercado angolano em números — fontes públicas 2025/2026",
    statsUnidade: ["Kz", "do valor total", "operações"],
    statsLabel: [
      "total processado pela Multicaixa no 1.º semestre de 2026",
      "da Multicaixa já são pagamentos digitais (dados 2025)",
      "no KWiK no 1.º semestre de 2026",
    ],
    flow: ["Instagram", "WhatsApp", "LinkCommerce", "Pagamento", "Encomenda", "Entrega", "Recompra"],
    cards: [
      { titulo: "Paga como Angola paga", desc: "Transferências bancárias e comprovativo digital. Integração Multicaixa em desenvolvimento." },
      { titulo: "Entrega onde Angola vive", desc: "Define zonas de entrega — Talatona, Viana, Luanda Centro — com preços personalizados por zona." },
      { titulo: "Vende onde Angola está", desc: "Botão WhatsApp integrado, link da loja para o Instagram, QR Code para os seus cartões." },
    ],
    quote: "O vendedor recebe pedidos automaticamente, cobra digitalmente, controla stock, acompanha entregas e vende novamente",
    quoteHighlight: "sem precisar de organizar tudo manualmente.",
  },
  en: {
    badge: "Built for Angola",
    headline1: "The infrastructure of",
    headline2: "Angolan e-commerce.",
    subtitle: "The infrastructure that enables any small Angolan business to transform their audience into real, organised sales.",
    statsHeader: "The Angolan market in numbers — public sources 2025/2026",
    statsUnidade: ["Kz", "of total value", "operations"],
    statsLabel: [
      "total processed by Multicaixa in H1 2026",
      "of Multicaixa transactions are digital payments (2025 data)",
      "on KWiK in H1 2026",
    ],
    flow: ["Instagram", "WhatsApp", "LinkCommerce", "Payment", "Order", "Delivery", "Repurchase"],
    cards: [
      { titulo: "Pay the way Angola pays", desc: "Bank transfers and digital proof of payment. Multicaixa integration in development." },
      { titulo: "Deliver where Angola lives", desc: "Set delivery zones — Talatona, Viana, Luanda Centro — with custom prices per zone." },
      { titulo: "Sell where Angola is", desc: "Built-in WhatsApp button, store link for Instagram, QR Code for your business cards." },
    ],
    quote: "The seller receives orders automatically, charges digitally, controls stock, tracks deliveries and sells again",
    quoteHighlight: "without having to organise everything manually.",
  },
  fr: {
    badge: "Conçu pour l'Angola",
    headline1: "L'infrastructure du",
    headline2: "e-commerce angolais.",
    subtitle: "L'infrastructure qui permet à n'importe quelle petite entreprise angolaise de transformer son audience en ventes réelles et organisées.",
    statsHeader: "Le marché angolais en chiffres — sources publiques 2025/2026",
    statsUnidade: ["Kz", "de la valeur totale", "opérations"],
    statsLabel: [
      "total traité par Multicaixa au 1er semestre 2026",
      "des transactions Multicaixa sont des paiements numériques (données 2025)",
      "sur KWiK au 1er semestre 2026",
    ],
    flow: ["Instagram", "WhatsApp", "LinkCommerce", "Paiement", "Commande", "Livraison", "Réachat"],
    cards: [
      { titulo: "Paye comme l'Angola paie", desc: "Virements bancaires et preuve de paiement numérique. Intégration Multicaixa en développement." },
      { titulo: "Livre où l'Angola vit", desc: "Définissez des zones de livraison — Talatona, Viana, Luanda Centro — avec des prix personnalisés par zone." },
      { titulo: "Vend où l'Angola est", desc: "Bouton WhatsApp intégré, lien de boutique pour Instagram, QR Code pour vos cartes de visite." },
    ],
    quote: "Le vendeur reçoit des commandes automatiquement, encaisse numériquement, contrôle les stocks, suit les livraisons et revend",
    quoteHighlight: "sans avoir à tout organiser manuellement.",
  },
  es: {
    badge: "Construido para Angola",
    headline1: "La infraestructura del",
    headline2: "comercio electrónico angoleño.",
    subtitle: "La infraestructura que permite a cualquier pequeño negocio angoleño transformar su audiencia en ventas reales y organizadas.",
    statsHeader: "El mercado angoleño en cifras — fuentes públicas 2025/2026",
    statsUnidade: ["Kz", "del valor total", "operaciones"],
    statsLabel: [
      "total procesado por Multicaixa en el 1.er semestre de 2026",
      "de las transacciones Multicaixa son pagos digitales (datos 2025)",
      "en KWiK en el 1.er semestre de 2026",
    ],
    flow: ["Instagram", "WhatsApp", "LinkCommerce", "Pago", "Pedido", "Entrega", "Recompra"],
    cards: [
      { titulo: "Paga como Angola paga", desc: "Transferencias bancarias y comprobante digital. Integración Multicaixa en desarrollo." },
      { titulo: "Entrega donde Angola vive", desc: "Define zonas de entrega — Talatona, Viana, Luanda Centro — con precios personalizados por zona." },
      { titulo: "Vende donde Angola está", desc: "Botón WhatsApp integrado, enlace de tienda para Instagram, QR Code para tus tarjetas." },
    ],
    quote: "El vendedor recibe pedidos automáticamente, cobra digitalmente, controla el stock, hace seguimiento de entregas y vuelve a vender",
    quoteHighlight: "sin necesidad de organizarlo todo manualmente.",
  },
};

const CARD_COLORS = ["#cc0000", "#153DEC", "#8381FB"];
const CARD_ICONS = [CreditCard, Truck, Smartphone];

interface Props { locale?: string }

export function AngolaSection({ locale = "pt" }: Props) {
  const c = COPY[locale as keyof typeof COPY] ?? COPY.pt;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeFlow, setActiveFlow] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setActiveFlow((p) => (p + 1) % FLOW_ICONS.length);
    }, 800);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-14 px-6"
      style={{ background: "linear-gradient(180deg, #080A12 0%, #05082a 50%, #080A12 100%)" }}>

      {/* Fundo decorativo Angola */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #cc0000 0%, #000000 70%)" }} />
        {/* Grade de pontos */}
        {[...Array(8)].map((_, i) => (
          [...Array(12)].map((_, j) => (
            <div key={`${i}-${j}`}
              className="absolute w-px h-px rounded-full"
              style={{
                background: "rgba(131,129,251,0.3)",
                top: `${(i / 7) * 100}%`,
                left: `${(j / 11) * 100}%`,
                opacity: Math.random() * 0.5 + 0.1,
              }} />
          ))
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Badge Angola */}
        <div className={`flex justify-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-bold"
            style={{ background: "rgba(204,0,0,0.12)", border: "1px solid rgba(204,0,0,0.3)", color: "#ff6b6b" }}>
            <span className="text-lg">🇦🇴</span>
            {c.badge}
          </div>
        </div>

        {/* Headline principal */}
        <div className={`text-center mb-6 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-4">
            <span className="text-white">{c.headline1} </span>
            <span style={{
              background: "linear-gradient(135deg, #153DEC, #8381FB, #cc0000)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              {c.headline2}
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        {/* Flow animado WhatsApp → Entrega */}
        <div className={`flex items-center justify-center gap-0 mb-12 flex-wrap transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {c.flow.map((label, i) => {
            const FlowIcon = FLOW_ICONS[i];
            return (
              <div key={label} className="flex items-center">
                <div className={`flex flex-col items-center gap-1.5 px-3 transition-all duration-300 ${activeFlow === i ? "scale-110" : "scale-95 opacity-50"}`}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all duration-300"
                    style={{
                      background: activeFlow === i
                        ? "linear-gradient(135deg, #153DEC, #8381FB)"
                        : "rgba(255,255,255,0.04)",
                      border: activeFlow === i
                        ? "1px solid rgba(131,129,251,0.6)"
                        : "1px solid rgba(255,255,255,0.06)",
                      boxShadow: activeFlow === i ? "0 0 20px rgba(21,61,236,0.4)" : "none",
                    }}>
                    <FlowIcon className="w-5 h-5 text-white" strokeWidth={1.75} />
                  </div>
                  <span className="text-[10px] font-semibold text-white/50">{label}</span>
                </div>
                {i < c.flow.length - 1 && (
                  <div className="w-4 h-px mx-1" style={{ background: "rgba(131,129,251,0.2)" }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Stats do mercado angolano */}
        <p className={`text-center text-xs font-bold text-white/30 uppercase tracking-widest mb-5 transition-all duration-700 delay-250 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {c.statsHeader}
        </p>
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {STATS.map((s, i) => (
            <div key={i} className="rounded-2xl p-5 text-center group hover:scale-105 transition-transform"
              style={{
                background: "rgba(21,61,236,0.06)",
                border: "1px solid rgba(21,61,236,0.15)",
              }}>
              <div className="flex justify-center mb-2"><s.Icon className="w-6 h-6 text-[#8381FB]" strokeWidth={1.75} /></div>
              <p className="text-2xl font-extrabold text-white">{s.valor}</p>
              <p className="text-xs font-semibold text-[#8381FB] mb-1">{c.statsUnidade[i]}</p>
              <p className="text-[10px] text-white/30 leading-snug">{c.statsLabel[i]}</p>
            </div>
          ))}
        </div>

        {/* Três razões */}
        <div className={`grid md:grid-cols-3 gap-5 transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {c.cards.map((r, i) => {
            const CardIcon = CARD_ICONS[i];
            const cor = CARD_COLORS[i];
            return (
              <div key={r.titulo} className="rounded-2xl p-6 hover:scale-[1.02] transition-transform"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: `${cor}18`, border: `1px solid ${cor}30` }}>
                  <CardIcon className="w-5 h-5" style={{ color: cor }} strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-white text-base mb-2">{r.titulo}</h3>
                <p className="text-sm text-white/35 leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Citação final */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <blockquote className="text-xl sm:text-2xl font-semibold text-white/60 italic max-w-3xl mx-auto leading-relaxed">
            &ldquo;{c.quote}
            {" — "}<span className="text-white not-italic font-bold">{c.quoteHighlight}</span>&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
