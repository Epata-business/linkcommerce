import type { Metadata } from "next";
import Link from "next/link";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Como Aceitar Multicaixa Express na Tua Loja Online (Angola)",
  description:
    "Guia completo sobre como integrar pagamentos Multicaixa Express na tua loja online em Angola. Recebe pagamentos por referência, QR Code e comprovativo.",
  keywords: [
    "Multicaixa Express loja online Angola",
    "pagamentos Multicaixa Angola",
    "receber pagamentos online Angola",
    "Multicaixa Express integração",
    "pagamento por referência Angola",
    "QR Code Multicaixa Angola",
  ],
  openGraph: {
    title: "Como Aceitar Multicaixa Express na Tua Loja Online (Angola)",
    description:
      "Guia prático sobre pagamentos Multicaixa Express para lojas online em Angola: referência, QR Code e gestão de comprovativos.",
    url: "https://linkcommerce.cc/guias/multicaixa-express-loja-online",
    type: "article",
  },
  alternates: {
    canonical: "https://linkcommerce.cc/guias/multicaixa-express-loja-online",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Como Aceitar Multicaixa Express na Tua Loja Online em Angola",
  description:
    "Guia prático sobre como integrar pagamentos Multicaixa Express na tua loja online em Angola.",
  datePublished: "2025-01-01",
  dateModified: "2025-01-01",
  author: { "@type": "Organization", name: "LinkCommerce", url: "https://linkcommerce.cc" },
  publisher: { "@type": "Organization", name: "LinkCommerce", url: "https://linkcommerce.cc" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://linkcommerce.cc/guias/multicaixa-express-loja-online" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "O que é o Multicaixa Express?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O Multicaixa Express é o sistema de pagamentos digital em Angola, gerido pelo EMIS. Permite fazer pagamentos por referência bancária, QR Code ou transferência instantânea entre bancos angolanos.",
      },
    },
    {
      "@type": "Question",
      name: "Como integrar o Multicaixa Express numa loja online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Para aceitar Multicaixa Express na tua loja online, precisas de uma integração com o gateway de pagamentos do EMIS ou usar uma plataforma como o LinkCommerce que já tem essa integração feita.",
      },
    },
    {
      "@type": "Question",
      name: "Quais são as taxas do Multicaixa Express para negócios?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "As taxas do Multicaixa Express variam conforme o banco e o volume de transacções. Geralmente ficam entre 1% e 2% do valor transaccionado. Recomendamos consultar directamente o teu banco.",
      },
    },
  ],
};

export default function GuiaMulticaixaExpress() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <main style={{ maxWidth: 740, margin: "0 auto", padding: "48px 20px 80px" }}>
        {/* Breadcrumb */}
        <nav style={{ fontSize: 13, color: "#888", marginBottom: 24 }}>
          <Link href="/" style={{ color: "#153DEC", textDecoration: "none" }}>LinkCommerce</Link>
          <span style={{ margin: "0 8px" }}>›</span>
          <Link href="/guias" style={{ color: "#153DEC", textDecoration: "none" }}>Guias</Link>
          <span style={{ margin: "0 8px" }}>›</span>
          <span>Multicaixa Express na Loja Online</span>
        </nav>

        <article>
          <header style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#153DEC", marginBottom: 12 }}>
              Guia de Pagamentos
            </div>
            <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              Como Aceitar Multicaixa Express na Tua Loja Online em Angola
            </h1>
            <p style={{ fontSize: "1.05rem", color: "#666", lineHeight: 1.7 }}>
              O Multicaixa Express é o método de pagamento digital mais usado em Angola. Neste guia, explicamos como podes integrar pagamentos Multicaixa na tua loja online e gerir os comprovativos de forma automática.
            </p>
          </header>

          <section>
            <h2>O que é o Multicaixa Express?</h2>
            <p>
              O <strong>Multicaixa Express</strong> é o sistema de pagamentos electrónicos em Angola, gerido pelo EMIS (Empresa Interbancária de Serviços). Permite a qualquer angolano fazer pagamentos digitais através da app do banco, QR Code ou referência de pagamento — sem precisar de dinheiro físico.
            </p>
            <p>
              Para os negócios, é a forma mais segura de receber pagamentos online sem depender de dinheiro em mãos ou de transferências bancárias manuais.
            </p>
          </section>

          <section style={{ marginTop: 32 }}>
            <h2>Métodos de pagamento Multicaixa para lojas online</h2>

            <h3 style={{ marginTop: 24 }}>1. Referência de pagamento</h3>
            <p>
              Generates automaticamente uma referência única para cada encomenda. O cliente introduz a referência na app do banco e o pagamento é confirmado automaticamente. É o método mais simples e mais usado pelas lojas online angolanas.
            </p>

            <h3 style={{ marginTop: 24 }}>2. QR Code Multicaixa</h3>
            <p>
              O cliente lê o QR Code com a app do banco e confirma o pagamento. Ideal para vendas presenciais ou quando o cliente está a usar o telemóvel para comprar.
            </p>

            <h3 style={{ marginTop: 24 }}>3. Comprovativo de transferência</h3>
            <p>
              O método mais comum actualmente: o cliente faz uma transferência bancária e envia o comprovativo (captura de ecrã). Com o LinkCommerce, o cliente faz o upload do comprovativo directamente na loja — sem precisar de enviar pelo WhatsApp.
            </p>
          </section>

          <section style={{ marginTop: 32 }}>
            <h2>Como o LinkCommerce gere os pagamentos Multicaixa</h2>
            <p>
              Com o LinkCommerce, não precisas de te preocupar com a gestão manual dos pagamentos:
            </p>
            <ul>
              <li>O cliente faz o upload do comprovativo directamente na página da encomenda</li>
              <li>Recebes uma notificação e confirmas (ou rejeiras) o comprovativo</li>
              <li>A encomenda muda automaticamente de estado: "A aguardar pagamento" → "Pagamento confirmado"</li>
              <li>O cliente recebe uma notificação quando o pagamento for aceite</li>
            </ul>
          </section>

          <section style={{ marginTop: 32 }}>
            <h2>Dicas para reduzir comprovativos falsos</h2>
            <ul>
              <li>Verifica sempre o nome do banco e o valor no comprovativo</li>
              <li>Pede comprovativos com data e hora visíveis</li>
              <li>Não despaças a encomenda antes de verificar o valor na tua conta bancária</li>
              <li>Usa o LinkCommerce para manter um histórico de todos os comprovativos</li>
            </ul>
          </section>

          {/* FAQ */}
          <section style={{ marginTop: 48 }}>
            <h2>Perguntas frequentes</h2>

            <details style={{ marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 16 }}>
              <summary style={{ cursor: "pointer", fontWeight: 600, padding: "8px 0" }}>
                O que é o Multicaixa Express?
              </summary>
              <p style={{ marginTop: 8, color: "#555" }}>
                O Multicaixa Express é o sistema de pagamentos digital em Angola, gerido pelo EMIS. Permite fazer pagamentos por referência bancária, QR Code ou transferência instantânea entre bancos angolanos.
              </p>
            </details>

            <details style={{ marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 16 }}>
              <summary style={{ cursor: "pointer", fontWeight: 600, padding: "8px 0" }}>
                Como integrar o Multicaixa Express numa loja online?
              </summary>
              <p style={{ marginTop: 8, color: "#555" }}>
                Para aceitar Multicaixa Express na tua loja online, usa uma plataforma como o LinkCommerce que já tem a integração feita — sem precisares de programar nada ou contratar um developer.
              </p>
            </details>

            <details style={{ marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 16 }}>
              <summary style={{ cursor: "pointer", fontWeight: 600, padding: "8px 0" }}>
                Preciso de conta empresarial para aceitar Multicaixa Express?
              </summary>
              <p style={{ marginTop: 8, color: "#555" }}>
                Para aceitar pagamentos por referência ou QR Code Multicaixa, geralmente precisas de uma conta empresarial no banco. Para comprovativos de transferência, podes usar qualquer conta bancária angolana.
              </p>
            </details>
          </section>

          {/* CTA */}
          <section style={{ marginTop: 48, background: "linear-gradient(135deg, #153DEC 0%, #8381FB 100%)", borderRadius: 16, padding: "32px 28px", color: "white" }}>
            <h2 style={{ color: "white", marginBottom: 12 }}>Aceita pagamentos Multicaixa na tua loja hoje</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: 24 }}>
              Cria a tua loja no LinkCommerce e começa a aceitar comprovativos Multicaixa Express de forma organizada — sem código, sem complicações.
            </p>
            <Link
              href="/comecar"
              style={{
                display: "inline-block",
                background: "white",
                color: "#153DEC",
                fontWeight: 700,
                padding: "12px 24px",
                borderRadius: 8,
                textDecoration: "none",
                fontSize: 15,
              }}
            >
              Criar a minha loja grátis
            </Link>
          </section>
        </article>
      </main>
    </>
  );
}
