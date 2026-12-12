import type { Metadata } from "next";
import PlaneHome from "../src/App";

export const metadata: Metadata = {
  title: "Plane | Project management and knowledge management for teams and agents",
  description: "Plane brings projects, docs, and AI-powered workflows into one unified workspace so teams and agents can plan, execute, and stay aligned.",
  icons: { icon: "/plane/footer/logo-light.svg" },
};

export default function HomePage() {
  return <PlaneHome />;
}
