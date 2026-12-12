import type { Metadata } from "next"
import StratagemHome from "../src/App"

export const metadata: Metadata = {
  title: "D&J Stratagem | Construction bidding and procurement",
  description: "Discover Southern California projects, request and compare bids, and track purchase orders through delivery with D&J Stratagem.",
}
export default function HomePage() {
  return <StratagemHome />
}
