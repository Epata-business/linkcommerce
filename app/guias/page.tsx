import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guias para Vender Online em Angola",
  description:
    "Guias práticos para negócios angolanos: como vender pelo WhatsApp, aceitar pagamentos Multicaixa Express, criar loja online e gerir encomendas em Angola.",
  keywords: [
    "guias vender online Angola",
    "como criar loja online Angola",
    "WhatsApp negócio Angola",
    "Multicaixa Express tutorial",
  ],
  alternates: {
    canonical: "https://linkcommerce.cc/guias",
  },
};

const GUIDES = [
  {
    slug: "vender-pelo-whatsapp-angola",
    title: "Como Vender pelo WhatsApp em Angola (Guia Completo)",
    desc: "Aprende a organizar catálogo, aceitar pagamentos Multicaixa e gerir encomendas sem perder o fio à meada nas conversas.",
    tag: "WhatsApp",
    color: "#153DEC",
  },
  {
    slug: "multicaixa-express-loja-online",
    title: "Como Aceitar Multicaixa Express na Tua Loja Online",
    desc: "Guia prático sobre referências de pagamento, QR Code e gestão de comprovativos Multicaixa Express para lojas online angolanas.",
    tag: "Pagamentos",
    color: "#8381FB",
  },
];

export default function GuiasPage() {
  return (
    <main style={{ maxWidth: 740, margin: "0 auto", padding: "48px 20px 80px" }}>
      <header style={{ marginBottom: 40 }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#153DEC", marginBottom: 12 }}>
          Recursos Gratuitos
        </div>
        <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
          Guias para Vender Online em Angola
        </h1>
        <p style={{ fontSize: "1.05rem", color: "#666", lineHeight: 1.7 }}>
          Tutoriais práticos para negócios angolanos que querem organizar as vendas online, aceitar pagamentos Multicaixa e gerir encomendas de forma profissional.
        </p>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/guias/${g.slug}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <article
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                padding: "20px 24px",
                transition: "border-color 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = g.color;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px rgba(0,0,0,0.06)`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#e5e7eb";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: g.color,
                  background: `${g.color}15`,
                  padding: "3px 10px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                {g.tag}
              </span>
              <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>
                {g.title}
              </h2>
              <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.6, margin: 0 }}>
                {g.desc}
              </p>
            </article>
          </Link>
        ))}
      </div>
    </main>
  );
}
