import { createFileRoute } from "@tanstack/react-router";
import AuctionLanding from "@/pages/AuctionLanding";

const URL = "https://jsgliquidators.com/auction";
const TITLE = "Premier Estate Auction: Silver, Baccarat & Coins";
const DESC = "Online estate auction: sterling silver, Baccarat, Lalique and rare coins. 140+ lots from $5. Closes Dec 15, 2026; pickup in Littleton, CO.";
const IMG = "https://xpert.b-cdn.net/denveronlineauctions/8158/1977472-16794197_thumbnail.jpg";

export const Route = createFileRoute("/auction")({
  component: AuctionLanding,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:image", content: IMG },
      { name: "twitter:image", content: IMG },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "preload", as: "image", href: IMG },
    ],
  }),
});
