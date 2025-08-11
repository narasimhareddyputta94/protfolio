// app/about/growth-retention/page.tsx
import type { Metadata } from "next";
import GrowthRetentionClient from "./Client";

export const metadata: Metadata = {
  title: "Growth & Retention — Narasimha Reddy Putta",
  description:
    "Causal uplift, policy learning, and lifecycle orchestration that drive measurable revenue.",
};

export default function Page() {
  // Server component wrapper (allowed to export metadata)
  return <GrowthRetentionClient />;
}
