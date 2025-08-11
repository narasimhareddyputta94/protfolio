// app/about/proof/page.tsx
import type { Metadata } from "next";
import ProofClient from "./Client";

export const metadata: Metadata = {
  title: "Evidence & Dashboards — Narasimha Reddy Putta",
  description:
    "Snapshots and summaries of KPI impact behind the homepage highlights. Redacted, share-on-request.",
};

export default function Page() {
  return <ProofClient />;
}
