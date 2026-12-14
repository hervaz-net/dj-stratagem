import type { Metadata } from "next"
import StratagemHome from "../src/App"

export const metadata: Metadata = {
  title: "D&J Stratagem | Construction Growth & Bid Intelligence Platform",
  description: "Software for contractors to find projects, match work to their trades, track bids, manage leads, and measure performance.",
}
export default function HomePage() {
  return <StratagemHome />
}
