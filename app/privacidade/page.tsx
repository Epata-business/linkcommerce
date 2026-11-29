import type { Metadata } from "next";
import PrivacidadeClient from "./privacidade-client";

export const metadata: Metadata = { title: "Política de Privacidade — LinkCommerce" };

export default function PrivacidadePage() {
  return <PrivacidadeClient />;
}
