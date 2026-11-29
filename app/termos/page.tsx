import type { Metadata } from "next";
import TermosClient from "./termos-client";

export const metadata: Metadata = { title: "Termos de Serviço — LinkCommerce" };

export default function TermosPage() {
  return <TermosClient />;
}
