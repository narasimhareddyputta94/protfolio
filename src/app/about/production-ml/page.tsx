// app/about/production-ml/page.tsx
import type { Metadata } from "next";
import ProductionMlClient from "./Client";

export const metadata: Metadata = {
  title: "Production ML Systems — Narasimha Reddy Putta",
  description:
    "Notebook → service with CI/CD, canaries, SLOs, shadow deploys, and rollbacks.",
};

export default function Page() {
  return <ProductionMlClient />;
}
