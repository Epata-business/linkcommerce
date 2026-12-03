import type { Metadata } from "next";
import Link from "next/link";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Como Vender pelo WhatsApp em Angola (Guia 2025)",
  description:
    "Aprende a organizar as tuas vendas pelo WhatsApp em Angola: catálogo digital, receber pagamentos Multicaixa Express, gerir encomendas e fazer entregas por zonas em Luanda.",
  keywords: [
    "vender pelo WhatsApp Angola",
    "organizar encomendas WhatsApp Angola",
    "catálogo digital Angola",
    "WhatsApp Business Angola",
    "vender online Angola",
    "loja WhatsApp Angola",
  ],
  openGraph: {
    title: "Como Vender pelo WhatsApp em Angola (Guia 2025)",
    description:
      "Guia completo para organizar as tuas vendas pelo WhatsApp em Angola: catálogo, pagamentos Multicaixa e entregas por zonas.",
    url: "https://linkcommerce.cc/guias/vender-pelo-whatsapp-angola",
    type: "article",
  },
  alternates: {
    canonical: "https://linkcommerce.cc/guias/vender-pelo-whatsapp-angola",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Como Vender pelo WhatsApp em Angola (Guia Completo)",
  description:
    "Guia completo para organizar as tuas vendas pelo WhatsApp em Angola: catálogo digital, pagamentos Multicaixa Express e gestão de encomendas.",
  datePublished: "2025-01-01",
  dateModified: "2025-01-01",
  author: { "@type": "Organization", name: "LinkCommerce", url: "https://linkcommerce.cc" },
  publisher: { "@type": "Organization", name: "LinkCommerce", url: "https://linkcommerce.cc" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://linkcommerce.cc/guias/vender-pelo-whatsapp-angola" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Como criar um catálogo de produtos para vender pelo WhatsApp em Angola?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Podes usar o LinkCommerce para criar um catálogo digital com os teus produtos, preços em Kz e fotos. Partilhas o link directamente no WhatsApp com os teus clientes.",
      },
    },
    {
      "@type": "Question",
      name: "Como aceitar pagamentos pelo WhatsApp em Angola?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No Angola, os métodos mais usados são: transferência bancária com comprovativo, Multicaixa Express (referência ou QR Code) e dinheiro na entrega. O LinkCommerce gere automaticamente os comprovativos enviados pelo WhatsApp.",
      },
    },
    {
      "@type": "Question",
      name: "Como organizar as encomendas recebidas pelo WhatsApp?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O LinkCommerce centraliza todas as encomendas num único painel: vês o cliente, o produto, o pagamento e o estado de entrega — sem precisar de andar a rever conversas do WhatsApp.",
      },
    },
  ],
};

export default function GuiaWhatsAppAngola() {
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
          <span>Vender pelo WhatsApp em Angola</span>
        </nav>

        <article>
          <header style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#153DEC", marginBottom: 12 }}>
              Guia Prático
            </div>
            <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              Como Vender pelo WhatsApp em Angola (Guia Completo 2025)
            </h1>
            <p style={{ fontSize: "1.05rem", color: "#666", lineHeight: 1.7 }}>
              Tens um negócio em Angola e estás a vender pelo WhatsApp? Neste guia mostramos como organizar o teu catálogo, aceitar pagamentos com Multicaixa Express e gerir as encomendas sem perder o fio à meada.
            </p>
          </header>

          <section>
            <h2>Porque é que tantos negócios em Angola vendem pelo WhatsApp?</h2>
            <p>
              Em Luanda, Benguela, Huambo e outras cidades angolanas, o WhatsApp tornou-se a ferramenta de vendas mais usada pelos pequenos e médios negócios. É simples, toda a gente tem, e permite partilhar fotos dos produtos em segundos.
            </p>
            <p>
              O problema aparece quando o negócio cresce: as mensagens multiplicam-se, perdes-te nas encomendas, não sabes quem pagou e quem não pagou, e os comprovativos chegam todos misturados na conversa.
            </p>
          </section>

          <section style={{ marginTop: 32 }}>
            <h2>Passo 1 — Cria o teu catálogo digital</h2>
            <p>
              Em vez de enviar fotos avulsas no WhatsApp, cria um catálogo digital com o link da tua loja. Os teus clientes podem ver todos os teus produtos, com fotos, preços em Kz e descrições — e tu não precisas de responder individualmente a cada pedido de preço.
            </p>
            <p>
              Com o <strong>LinkCommerce</strong>, crias a tua loja em minutos e partilhas o link directamente no WhatsApp: <code>linkcommerce.cc/[nome-da-tua-loja]</code>.
            </p>
          </section>

          <section style={{ marginTop: 32 }}>
            <h2>Passo 2 — Aceita pagamentos de forma organizada</h2>
            <p>
              Os métodos de pagamento mais usados em Angola para vendas online são:
            </p>
            <ul>
              <li><strong>Transferência bancária com comprovativo</strong> — o cliente envia o comprovativo pelo WhatsApp ou faz o upload na tua loja</li>
              <li><strong>Multicaixa Express</strong> — geração de referência de pagamento ou QR Code directamente na tua loja</li>
              <li><strong>Pagamento na entrega</strong> — o cliente paga quando recebe a encomenda</li>
            </ul>
            <p>
              O LinkCommerce verifica automaticamente os comprovativos e actualiza o estado das encomendas — sem precisares de andar a confirmar manualmente cada pagamento.
            </p>
          </section>

          <section style={{ marginTop: 32 }}>
            <h2>Passo 3 — Gere as encomendas num único lugar</h2>
            <p>
              Com um sistema centralizado, consegues ver de um relance:
            </p>
            <ul>
              <li>Quem encomendou o quê e quando</li>
              <li>Se o pagamento foi confirmado</li>
              <li>Em que zona de Luanda está o cliente (Talatona, Viana, Benfica...)</li>
              <li>Se a encomenda já foi entregue ou está a aguardar</li>
            </ul>
            <p>
              Isto é especialmente importante quando tens mais de 10 encomendas por dia — altura em que a gestão manual pelo WhatsApp começa a falhar.
            </p>
          </section>

          <section style={{ marginTop: 32 }}>
            <h2>Passo 4 — Entregas por zonas em Luanda e outras cidades</h2>
            <p>
              Uma das maiores dores dos negócios angolanos é organizar as entregas por zonas. Com o LinkCommerce, podes definir zonas de entrega (ex: Talatona 500 Kz, Viana 800 Kz, Cacuaco 1.000 Kz) e o cliente vê o custo automaticamente quando faz a encomenda.
            </p>
          </section>

          {/* FAQ */}
          <section style={{ marginTop: 48 }}>
            <h2>Perguntas frequentes</h2>

            <details style={{ marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 16 }}>
              <summary style={{ cursor: "pointer", fontWeight: 600, padding: "8px 0" }}>
                Como criar um catálogo de produtos para vender pelo WhatsApp em Angola?
              </summary>
              <p style={{ marginTop: 8, color: "#555" }}>
                Podes usar o LinkCommerce para criar um catálogo digital com os teus produtos, preços em Kz e fotos. Partilhas o link directamente no WhatsApp com os teus clientes.
              </p>
            </details>

            <details style={{ marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 16 }}>
              <summary style={{ cursor: "pointer", fontWeight: 600, padding: "8px 0" }}>
                Como aceitar pagamentos pelo WhatsApp em Angola?
              </summary>
              <p style={{ marginTop: 8, color: "#555" }}>
                Os métodos mais usados são: transferência bancária com comprovativo, Multicaixa Express (referência ou QR Code) e dinheiro na entrega. O LinkCommerce gere automaticamente os comprovativos enviados pelo WhatsApp.
              </p>
            </details>

            <details style={{ marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 16 }}>
              <summary style={{ cursor: "pointer", fontWeight: 600, padding: "8px 0" }}>
                Como organizar as encomendas recebidas pelo WhatsApp?
              </summary>
              <p style={{ marginTop: 8, color: "#555" }}>
                O LinkCommerce centraliza todas as encomendas num único painel: vês o cliente, o produto, o pagamento e o estado de entrega — sem precisar de andar a rever conversas do WhatsApp.
              </p>
            </details>
          </section>

          {/* CTA */}
          <section style={{ marginTop: 48, background: "linear-gradient(135deg, #153DEC 0%, #8381FB 100%)", borderRadius: 16, padding: "32px 28px", color: "white" }}>
            <h2 style={{ color: "white", marginBottom: 12 }}>Começa a vender de forma organizada hoje</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: 24 }}>
              Cria a tua loja no LinkCommerce em menos de 5 minutos. Sem código, sem complicações — feito para Angola.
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
