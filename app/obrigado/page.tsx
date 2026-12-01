import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Obrigado — LinkCommerce",
  description: "Conta criada com sucesso. Bem-vindo ao LinkCommerce.",
  robots: { index: false },
};

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen bg-[#080A12] flex items-center justify-center px-6 font-montserrat">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background:"rgba(21,61,236,0.15)", border:"1px solid rgba(21,61,236,0.3)" }}>
          <CheckCircle2 className="w-8 h-8 text-indigo-400" strokeWidth={1.75} />
        </div>

        <h1 className="text-3xl font-extrabold text-white mb-3">Conta criada!</h1>
        <p className="text-white/50 text-sm leading-relaxed mb-8">
          Bem-vindo ao LinkCommerce. A tua conta está pronta — agora é só criar a tua primeira loja e começar a vender.
        </p>

        <Link href="/dashboard"
          className="inline-flex items-center justify-center w-full rounded-2xl py-3.5 text-sm font-bold text-white mb-3"
          style={{ background:"linear-gradient(135deg,#153DEC,#8381FB)", boxShadow:"0 4px 20px rgba(21,61,236,0.4)" }}>
          Ir para o dashboard →
        </Link>

        <Link href="/"
          className="inline-flex items-center justify-center w-full rounded-2xl border border-white/10 py-3 text-sm font-medium text-white/50 hover:text-white hover:border-white/20 transition-colors">
          Voltar à página inicial
        </Link>
      </div>
    </div>
  );
}
