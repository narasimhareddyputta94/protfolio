// app/about/playbook/page.tsx
import type { Metadata } from "next";
import PlaybookClient from "./Client";

export const metadata: Metadata = {
  title: "My Delivery Playbook — Narasimha Reddy Putta",
  description:
    "Strategy → experiments → production. Guarded rollouts, SLOs, and rollback playbooks.",
};

export default function Page() {
  return <PlaybookClient />;
}
