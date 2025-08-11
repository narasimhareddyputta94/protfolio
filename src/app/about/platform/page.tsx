// app/about/platform/page.tsx
import type { Metadata } from "next";
import PlatformClient from "./Client";

export const metadata: Metadata = {
  title: "Data & Platform — Narasimha Reddy Putta",
  description:
    "dbt/Airflow/Spark + BQ/PG modeling that balances cost, reliability, and latency.",
};

export default function Page() {
  return <PlatformClient />;
}
