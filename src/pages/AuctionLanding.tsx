import { Link } from "@tanstack/react-router";

const AUCTION_URL = "https://denveronlineauctions.com/auction/silver-crystal-coins-";
const HERO = "https://xpert.b-cdn.net/denveronlineauctions/8158/1977472-16794197_thumbnail.jpg";
const TITLE = "Premier Estate Auction: Sterling Silver, Baccarat, Lalique & Rare Coins";

const FEATURED = [
  "Reed & Barton sterling flatware set (3 lb 10.5 oz)",
  "Baccarat Massena crystal sets",
  "Lalique and Sabino French art glass",
  "1961 and 1962 US Mint silver proof sets",
  "Walking Liberty half dollars",
  "1857 Flying Eagle cents",
  "Civil War soldier letter dated Jan 3, 1862",
];

type W = Window & { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };

// Fire-and-forget tracking; never blocks the link's normal navigation.
function track(metaEvent: string, gaEvent: string) {
  try {
    const q = new URLSearchParams(window.location.search);
    const params: Record<string, string> = {};
    const c = q.get("utm_campaign");
    const ct = q.get("utm_content");
    if (c) params["campaign"] = c;
    if (ct) params["content"] = ct;
    const w = window as W;
    if (typeof w.fbq === "function") w.fbq("trackCustom", metaEvent, params);
    if (typeof w.gtag === "function") w.gtag("event", gaEvent, { ...params, transport_type: "beacon" });
  } catch {
    /* tracking must never break navigation */
  }
}

const bidBtn =
  "block w-full rounded-lg bg-primary px-6 py-4 text-center text-lg font-bold text-primary-foreground shadow-md hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2";

export default function AuctionLanding() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-xl px-4 py-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          JSG ESTATE LIQUIDATORS - Online Auction
        </p>
        <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">{TITLE}</h1>
        <p className="mt-2 text-base">Bidding is open now. 140+ lots, opening bids from $5.</p>

        <img
          src={HERO}
          alt="Sterling silver, crystal and coins from the Premier Estate Auction"
          width={640}
          height={480}
          fetchPriority="high"
          className="mt-4 aspect-[4/3] w-full rounded-lg bg-muted object-cover"
        />

        <div className="mt-4">
          <a href={AUCTION_URL} className={bidBtn} onClick={() => track("AuctionBidClick", "auction_bid_click")}>
            View the Catalog &amp; Place Bids
          </a>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Free to register. Please review photos carefully before bidding; many items are sold as listed.
          </p>
        </div>

        <ul className="mt-5 space-y-2 rounded-lg bg-muted p-4 text-sm">
          <li><strong>Closes:</strong> Tuesday, Dec 15, 2026 starting at 7:00 PM (soft close: a bid in the last 2 minutes extends that lot by 2 minutes)</li>
          <li><strong>Pickup:</strong> Dec 16-17, 10:00 AM to 2:00 PM, Littleton, Colorado</li>
          <li><strong>Where:</strong> Online only, hosted on Denver Online Auctions</li>
        </ul>

        <section className="mt-6">
          <h2 className="text-xl font-bold">Featured in this auction</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {FEATURED.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </section>

        <a href={AUCTION_URL} className={`${bidBtn} mt-6`} onClick={() => track("AuctionBidClick", "auction_bid_click")}>
          Browse All 140+ Lots
        </a>

        <section className="mt-8 rounded-lg border border-border bg-white p-5 text-neutral-900">
          <h2 className="text-lg font-semibold">Have something to sell?</h2>
          <p className="mt-2 text-sm">
            A single collection, a full estate, or a house that needs clearing: we handle the sale for you. Free
            consultation, and our 35% commission is only charged when your items sell.
          </p>
          <a
            href="https://jsgliquidators.com/contact"
            onClick={() => track("SellerLeadClick", "seller_lead_click")}
            className="mt-4 inline-block rounded-lg border-2 border-primary px-5 py-2 font-semibold text-primary hover:bg-primary/5"
          >
            Get a Free Evaluation
          </a>
        </section>

        <footer className="mt-8 border-t border-border pt-4 text-center text-sm text-muted-foreground">
          <Link to="/" className="hover:underline">JSG ESTATE LIQUIDATORS - Denver, Colorado</Link>
        </footer>
      </div>
    </main>
  );
}
