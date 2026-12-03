import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "@/lib/router-compat";
import { useQuery } from "@tanstack/react-query";
import { Search as SearchIcon } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/seo/SEOHead";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { serviceAreas, allServices } from "@/data/serviceAreas";
import { allFaqs } from "@/data/faqData";

interface Result {
  title: string;
  href: string;
  excerpt: string;
  group: string;
}

const staticPages: Result[] = [
  { title: "Why Work With Us", href: "/why-work-with-us", excerpt: "Custom plans combining auctions, e-commerce consignment, and upfront-priced cleanout services.", group: "Pages" },
  { title: "Services", href: "/services", excerpt: "Estate sales, e-commerce consignment, business liquidation, cleanouts and junk removal.", group: "Pages" },
  { title: "Auctions & E-Commerce", href: "/auctions", excerpt: "Current online estate auctions and our eBay store.", group: "Pages" },
  { title: "Reviews", href: "/testimonials", excerpt: "What Denver families and businesses say about working with JSG ESTATE LIQUIDATORS.", group: "Pages" },
  { title: "About", href: "/about", excerpt: "Denver-based, family-run estate liquidation company.", group: "Pages" },
  { title: "Contact", href: "/contact", excerpt: "Free consultation. Call (805) 444-4069 or send us a message.", group: "Pages" },
];

const Search = () => {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  useEffect(() => {
    const id = setTimeout(() => {
      if (query) setParams({ q: query }, { replace: true });
      else setParams({}, { replace: true });
    }, 300);
    return () => clearTimeout(id);
  }, [query, setParams]);

  const { data: posts } = useQuery({
    queryKey: ["blog-posts-search"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("title, slug, excerpt")
        .eq("published", true)
        .order("published_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const index = useMemo<Result[]>(() => {
    const serviceHubs: Result[] = allServices.map((s) => ({
      title: s.name,
      href: `/services/${s.slug}`,
      excerpt: `${s.name} across Denver, Aurora, Lakewood, Boulder and the Front Range.`,
      group: "Services",
    }));

    const areas: Result[] = serviceAreas.map((a) => ({
      title: `Estate Services in ${a.city}, CO`,
      href: `/areas/${a.slug}`,
      excerpt: a.description,
      group: "Service Areas",
    }));

    const faqs: Result[] = allFaqs.map((f) => ({
      title: f.question,
      href: "/faq",
      excerpt: f.answer,
      group: "FAQ",
    }));

    const blog: Result[] = (posts ?? []).map((p) => ({
      title: p.title,
      href: `/blog/${p.slug}`,
      excerpt: p.excerpt ?? "",
      group: "Blog",
    }));

    return [...staticPages, ...serviceHubs, ...areas, ...blog, ...faqs];
  }, [posts]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];
    return index
      .map((item) => {
        const haystack = `${item.title} ${item.excerpt}`.toLowerCase();
        const score = terms.reduce(
          (acc, t) =>
            acc + (item.title.toLowerCase().includes(t) ? 3 : 0) + (haystack.includes(t) ? 1 : 0),
          0,
        );
        return { item, score, matchedAll: terms.every((t) => haystack.includes(t)) };
      })
      .filter((r) => r.matchedAll)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40)
      .map((r) => r.item);
  }, [index, query]);

  return (
    <Layout>
      <SEOHead
        title="Search"
        description="Search JSG ESTATE LIQUIDATORS for estate sales, consignment, business liquidation, cleanouts, service areas, FAQs and blog articles across Denver and Colorado."
        canonical="/search"
        noindex
      />
      <section className="container mx-auto px-4 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
          Search JSG ESTATE LIQUIDATORS
        </h1>

        <div className="relative mb-8">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “estate sale Boulder”, “consignment”, or “how much does it cost”"
            aria-label="Search the site"
            className="pl-12 h-14 text-base"
          />
        </div>

        {query && (
          <p className="text-sm text-muted-foreground mb-6">
            {results.length} result{results.length === 1 ? "" : "s"} for “{query}”
          </p>
        )}

        <div className="space-y-4">
          {results.map((r) => (
            <Link
              key={`${r.group}-${r.href}-${r.title}`}
              to={r.href}
              className="block rounded-xl border border-border bg-card p-5 hover:border-primary transition-colors"
            >
              <span className="text-xs font-medium uppercase tracking-wide text-accent">
                {r.group}
              </span>
              <h2 className="text-lg font-semibold text-foreground mt-1">{r.title}</h2>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{r.excerpt}</p>
            </Link>
          ))}
        </div>

        {query && results.length === 0 && (
          <div className="rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-foreground font-medium mb-2">No matches for “{query}”.</p>
            <p className="text-muted-foreground text-sm">
              Call David at{" "}
              <a href="tel:805-444-4069" className="text-primary font-medium">
                (805) 444-4069
              </a>{" "}
              or browse our{" "}
              <Link to="/services" className="text-primary font-medium">
                services
              </Link>{" "}
              and{" "}
              <Link to="/faq" className="text-primary font-medium">
                FAQs
              </Link>
              .
            </p>
          </div>
        )}
        {!query && (
          <div className="mt-12 space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-xl font-display font-bold text-foreground mb-3">Estate sales, consignment and cleanouts in Denver</h2>
              <p>JSG ESTATE LIQUIDATORS helps families, executors, property owners and businesses decide what to sell, keep or remove. Our <Link to="/services/estate-sales" className="text-primary underline">online estate sales</Link> include research, photography, listings and buyer coordination for approved items. <Link to="/services/consignment" className="text-primary underline">E-commerce consignment</Link> is an option for individual pieces and smaller collections, with packing and shipping handled under the agreement. Acceptance depends on condition, demand and the marketplace that fits each item.</p>
            </section>
            <section>
              <h2 className="text-xl font-display font-bold text-foreground mb-3">How are the charges separated?</h2>
              <p>Auction and e-commerce consignment carry a 35% commission on items sold; you keep 65% of the sale price. <Link to="/pricing" className="text-primary underline">Pricing and commission details</Link> include an estimator for comparing a potential sale with a cleanout quote. Cleanout work is quoted case by case after a walkthrough and paid upfront. That charge is separate from any sales commission. Sale proceeds may help recoup some or all of the cleanout cost, but no recovery amount or sale result is guaranteed.</p>
            </section>
            <section>
              <h2 className="text-xl font-display font-bold text-foreground mb-3">Where does JSG work?</h2>
              <p>Our service areas include {serviceAreas.map((area, i) => <span key={area.slug}>{i > 0 ? ", " : ""}<Link to={`/areas/${area.slug}`} className="text-primary underline">{area.city}</Link></span>)}. A consultation establishes the property scope, access requirements and deadline before we recommend a plan. Commercial projects have included the Mint House hotel, the Marina at Pelican Bay and Hilton Home2 Suites in Highlands Ranch.</p>
            </section>
            <section>
              <h2 className="text-xl font-display font-bold text-foreground mb-3">What happens at the first consultation?</h2>
              <p>David or Vincent Billera discusses your goals, what needs to stay and which items may suit auction or consignment. For a cleanout, the walkthrough identifies the contents, labor, access and disposal requirements before a written quote is prepared. Scheduling depends on the property and any selected sales channels. Read our <Link to="/faq" className="text-primary underline">frequently asked questions</Link> or <Link to="/contact" className="text-primary underline">request a free consultation</Link> to discuss your own property.</p>
              <p className="mt-4">You can also <Link to="/walkthrough" className="text-primary underline">request a free one-hour on-site walk-through</Link> during weekday business hours, Monday through Friday, 8am to 6pm Mountain time. Your preferred date and time are a request, not a confirmed appointment; our team follows up to agree on the visit.</p>
            </section>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Search;
