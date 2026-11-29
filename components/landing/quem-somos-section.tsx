"use client";

import { useEffect, useRef, useState } from "react";

const COPY = {
  pt: {
    badge: "Quem Somos",
    headline1: "A infraestrutura que transforma",
    headline2: "audiência em vendas",
    sub: "Nascemos para automatizar o que milhares de negócios angolanos ainda fazem manualmente — do WhatsApp à entrega.",
    missionLabel: "Missão",
    missionText: "\"Dar a cada pequeno negócio angolano as ferramentas que antes só as grandes marcas tinham — loja digital, pagamentos, gestão e entregas, num só lugar.\"",
    visionLabel: "Visão",
    visionText: "\"Ser a infraestrutura de comércio digital dos pequenos negócios angolanos — do catálogo à entrega, num só lugar.\"",
  },
  en: {
    badge: "About Us",
    headline1: "The infrastructure that turns",
    headline2: "audience into sales",
    sub: "We were born to automate what thousands of Angolan businesses still do manually — from WhatsApp to delivery.",
    missionLabel: "Mission",
    missionText: "\"Give every small Angolan business the tools that only big brands used to have — digital store, payments, management and deliveries, all in one place.\"",
    visionLabel: "Vision",
    visionText: "\"Be the digital commerce infrastructure for small Angolan businesses — from catalogue to delivery, in one place.\"",
  },
  fr: {
    badge: "À propos",
    headline1: "L'infrastructure qui transforme",
    headline2: "l'audience en ventes",
    sub: "Nous sommes nés pour automatiser ce que des milliers d'entreprises angolaises font encore manuellement — de WhatsApp à la livraison.",
    missionLabel: "Mission",
    missionText: "\"Donner à chaque petite entreprise angolaise les outils que seules les grandes marques avaient — boutique digitale, paiements, gestion et livraisons, en un seul endroit.\"",
    visionLabel: "Vision",
    visionText: "\"Être l'infrastructure du commerce digital des petites entreprises angolaises — du catalogue à la livraison, en un seul endroit.\"",
  },
  es: {
    badge: "Quiénes somos",
    headline1: "La infraestructura que transforma",
    headline2: "la audiencia en ventas",
    sub: "Nacimos para automatizar lo que miles de negocios angoleños aún hacen manualmente — de WhatsApp a la entrega.",
    missionLabel: "Misión",
    missionText: "\"Dar a cada pequeño negocio angoleño las herramientas que antes solo tenían las grandes marcas — tienda digital, pagos, gestión y entregas, en un solo lugar.\"",
    visionLabel: "Visión",
    visionText: "\"Ser la infraestructura de comercio digital de los pequeños negocios angoleños — del catálogo a la entrega, en un solo lugar.\"",
  },
};

interface Props { locale?: string }

export function QuemSomosSection({ locale = "pt" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const c = COPY[locale as keyof typeof COPY] ?? COPY.pt;

  return (
    <section
      ref={ref}
      className="relative py-24 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080A12 0%, #060818 100%)", borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Badge */}
        <div className={`flex justify-center mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold"
            style={{ background: "rgba(21,61,236,0.1)", border: "1px solid rgba(21,61,236,0.25)", color: "#8381FB" }}>
            {c.badge}
          </span>
        </div>

        {/* Headline */}
        <div className={`text-center mb-14 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
            {c.headline1}<br />
            <span style={{ background: "linear-gradient(135deg,#153DEC,#8381FB)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {c.headline2}
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto leading-relaxed">{c.sub}</p>
        </div>

        {/* Mission + Vision */}
        <div className={`grid md:grid-cols-2 gap-5 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="rounded-2xl p-8"
            style={{ background: "rgba(21,61,236,0.06)", border: "1px solid rgba(21,61,236,0.15)" }}>
            <p className="text-xs font-bold text-[#8381FB] uppercase tracking-widest mb-4">{c.missionLabel}</p>
            <p className="text-white font-semibold text-lg leading-relaxed">{c.missionText}</p>
          </div>
          <div className="rounded-2xl p-8"
            style={{ background: "rgba(131,129,251,0.06)", border: "1px solid rgba(131,129,251,0.15)" }}>
            <p className="text-xs font-bold text-[#8381FB] uppercase tracking-widest mb-4">{c.visionLabel}</p>
            <p className="text-white font-semibold text-lg leading-relaxed">{c.visionText}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
