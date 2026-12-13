import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected case studies from Matriotic Studios LLC — e-commerce, hospitality, SaaS, architecture, cafés and fitness brands.",
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}