import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Star, CheckCircle2, Gavel, ShoppingCart, Building2, Trash2, Truck, MapPin, Quote, Recycle, Home, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/seo/SEOHead";
import { HomepageSchema } from "@/components/seo/HomepageSchema";
import { testimonials as realTestimonials } from "@/data/testimonials";
import { useGoogleReviews } from "@/hooks/useGoogleReviews";

// Use the public hero so the <link rel="preload"> in index.html actually matches the LCP image.
const heroImage = "/hero-estate-sale.webp";


// Shared CTA style for inline "Read the full guide" links — white text on primary blue
const guideLinkClass =
  "inline-flex items-center gap-2 mt-3 bg-primary text-primary-foreground font-semibold px-5 py-2.5 rounded-lg shadow-xs hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200";

const services = [
  {
    icon: Gavel,
    title: "Estate Sale Auctions",
    description: "Professional online estate auctions with item research, photography and buyer coordination.",
    href: "/services/estate-sales",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Consignment",
    description: "We handle listing, selling, and shipping your valuable items on major marketplaces.",
    href: "/services/consignment",
  },
  {
    icon: Building2,
    title: "Business Liquidation",
    description: "Custom business asset liquidation plans with online sales and buyer coordination.",
    href: "/services/business-liquidation",
  },
  {
    icon: Trash2,
    title: "Estate Cleanout",
    description: "Full property cleanout services to prepare homes for sale or transition.",
    href: "/services/estate-cleanouts",
  },
  {
    icon: Truck,
    title: "Junk Removal",
    description: "Quoted removal services with optional evaluation of approved items for resale.",
    href: "/services/junk-removal",
  },
  {
    icon: Building2,
    title: "Commercial & Hotel Clean-Outs",
    description: "Hotel, office and commercial clean-outs with optional auctions of furniture and equipment.",
    href: "/services/commercial-cleanouts",
  },
];

const homeTestimonials = realTestimonials;


const serviceAreas = [
  { name: "Denver", slug: "denver" },
  { name: "Aurora", slug: "aurora" },
  { name: "Lakewood", slug: "lakewood" },
  { name: "Highlands Ranch", slug: "highlands-ranch" },
  { name: "Castle Rock", slug: "castle-rock" },
  { name: "Englewood", slug: "englewood" },
  { name: "Littleton", slug: "littleton" },
  { name: "Colorado Springs", slug: "colorado-springs" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const homeOverview = [
  { heading: "Who we serve", body: "Most of our clients are Denver-area families settling a parent's estate, executors and attorneys working through probate, realtors preparing a house for listing, and people downsizing into a smaller home or senior community. We also help business owners who are closing, relocating or clearing surplus equipment. We work across Denver, Aurora, Lakewood, Littleton, Highlands Ranch, Castle Rock, Parker, Golden, Boulder, Fort Collins, Colorado Springs and the rest of the Front Range." },
  { heading: "How the process works", body: "Every project starts with a free walkthrough. We listen to what the family needs, note what must stay, and look for items that may be worth selling. Then we recommend a plan: online auction, e-commerce consignment, an estate cleanout, junk removal, or a combination. Approved items are researched, photographed and listed on channels such as Denver Online Auctions and our eBay store, and we coordinate buyer payment and pickup. If the property needs to be cleared, the cleanout is quoted in writing and paid upfront before work begins. Optional sale proceeds may help recoup some or all of that cost, but results depend on what sells and are never guaranteed." },
  { heading: "What we sell, clear and remove", body: "Denver homes often hold mid-century furniture, Western and Southwestern art, sports memorabilia, tools, jewelry and collectibles. These can draw interest from online buyers across the country when they are described accurately. Everyday household goods may be grouped into auction lots, donated or recycled, and the rest is removed as part of an agreed cleanout. Hazardous materials are referred to qualified providers, and we tell you about any exclusions before the work starts." },
  { heading: "Why JSG instead of a traditional estate sale", body: "A traditional estate sale opens the house to crowds for a weekend and depends on who happens to walk in. Our online approach keeps strangers out of the home, gives listings time to reach buyers well beyond Denver, and lets us match each item to the platform that suits it. Because we also handle cleanouts and removal, families can work with one team from the first walkthrough to a broom-clean property, instead of coordinating a sale company, a hauler and a donation pickup separately. We explain fees and terms before anything is listed, and you receive clear settlement reporting afterward." },
];

const Index = () => {
  const { data: google } = useGoogleReviews();

  const testimonials = (
    google?.reviews?.length
      ? google.reviews.map((r) => ({
          name: r.author,
          location: r.relativeTime || "Google review",
          text: r.text,
          rating: r.rating,
          photo: r.profilePhoto,
        }))
      : homeTestimonials.map((t) => ({
          name: t.name,
          location: t.location,
          text: t.text,
          rating: t.rating,
          photo: "",
        }))
  );

  return (

    <Layout>
      <HomepageSchema />
      <SEOHead
        title="Home"
        description="Denver estate sale company for online auctions, business liquidation, cleanouts and e-commerce consignment. Custom plans and clear upfront cleanout pricing."
        canonical="/"
        keywords="estate sales Denver, estate liquidation Denver CO, business liquidation Colorado, junk removal Denver, e-commerce consignment, estate sale auctions, estate cleanout services, online auctions Denver, estate sale company Colorado"
        breadcrumbs={[{ name: "Home", url: "/" }]}
        reviews={testimonials.map(t => ({ author: t.name, reviewBody: t.text, ratingValue: t.rating }))}
        aggregateRating={{
          ratingValue: google?.rating ?? 5,
          reviewCount: google?.totalReviews ?? testimonials.length,
        }}

        faqSchema={[
          { question: "What do I do with all my parents' stuff?", answer: "Keep what's meaningful, sell what has value, donate what helps others, and remove the rest. JSG ESTATE LIQUIDATORS can coordinate the entire process — sorting, AI-assisted appraisal, online auction and e-commerce sales, donation coordination, and final cleanout. If a cleanout is included, its quoted cost is paid upfront. Sale proceeds may help you recoup part or all of that cost, but results are not guaranteed." },
          { question: "How do I clear out a house after someone dies?", answer: "Secure important documents and heirlooms, let family choose keepsakes, then decide what should be sold, donated or removed. JSG ESTATE LIQUIDATORS can create a custom plan for auction, e-commerce and cleanout services. Cleanout work is quoted and paid upfront; sale results are not guaranteed." },
          { question: "Who buys estate items and removes the junk?", answer: "JSG ESTATE LIQUIDATORS sells your items to the highest bidder through our online auction platform and e-commerce consignment, reaching buyers nationwide for higher returns than a single cash offer. After the auction, we remove unsold items, coordinate donations with Colorado charities, recycle, and haul junk — leaving the property broom-clean." },
          { question: "How much does an estate sale or liquidation cost in Denver?", answer: "Every job is different. After a free walkthrough, JSG ESTATE LIQUIDATORS provides a custom plan based on the property, labor, cleanout scope, and sales channels. If a cleanout is included, its quoted cost is paid upfront. Auction and e-commerce proceeds may help you recoup some or all of that expense, but sale results are not guaranteed." },
          { question: "How long does the estate liquidation process take?", answer: "Timing depends on the property, the number and type of items, the selected sales channels, buyer demand and any cleanout work. We discuss the schedule during the consultation and include it in the custom plan." },
          { question: "What items sell best at estate auctions in Colorado?", answer: "Antiques, vintage collectibles, fine art, jewelry, mid-century modern furniture, power tools, Western art, Native American pieces, and specialty items consistently achieve strong prices at our Denver estate auctions." },
          { question: "Do you handle the entire estate cleanout after the auction?", answer: "Yes — JSG ESTATE LIQUIDATORS offers complete estate cleanout and junk removal after every auction. We handle donation coordination with local Colorado charities, responsible recycling, and proper disposal of remaining items." },
          { question: "What areas of Colorado do you serve?", answer: "We serve the entire Denver metro area and Front Range, including Denver, Aurora, Lakewood, Highlands Ranch, Castle Rock, Englewood, Littleton, Thornton, Westminster, Arvada, Centennial, Boulder, Fort Collins, and Colorado Springs." },
          { question: "How is JSG ESTATE LIQUIDATORS different from a traditional estate sale company?", answer: "JSG ESTATE LIQUIDATORS can combine online estate auctions, e-commerce consignment and separately quoted cleanout services in one custom plan. The recommended sales channel depends on the property and approved items." },
          { question: "How do estate sales work in Denver?", answer: "A modern Denver estate sale starts with a free walkthrough and a custom plan. We sort and catalog approved items, photograph and list them through online auction or e-commerce channels, manage buyers and pickup, and coordinate the remaining property work. If a cleanout is part of the plan, its quoted cost is paid upfront." },
          { question: "What is the difference between an estate sale and a cleanout?", answer: "An estate sale sells approved items through an auction or marketplace. A cleanout empties the property and involves an upfront quoted cost based on labor, volume, access, donation, recycling, and disposal needs. When the services are combined, sale proceeds may help you recoup some or all of the cleanout cost, but there is no guarantee." },
          { question: "What happens to unsold items after an estate sale?", answer: "The next step depends on the client-approved plan. Suitable items may be considered for e-commerce consignment, while other items may be donated, recycled or removed as part of a separately quoted cleanout." },
        ]}
      />

      {/* Hero Section */}
      <section className="relative min-h-[78dvh] lg:min-h-[78dvh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            srcSet="/hero-estate-sale-800.webp 800w, /hero-estate-sale.webp 1600w"
            sizes="100vw"
            alt="Living room filled with antique furniture, glassware and framed art, with a mountain view through the windows"
            className="w-full h-full object-cover"
            fetchPriority="high"
            decoding="async"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" aria-hidden="true" />

        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-4 md:mb-6 shadow-lg">
                Denver's Trusted Estate Sale Company
              </span>
            </motion.div>
            
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[1.75rem] md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-4 md:mb-6 leading-tight"
            >
              JSG ESTATE LIQUIDATORS | Estate Sales &amp; Liquidation in Denver
            </motion.h1>
            
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[15px] md:text-xl text-primary-foreground/90 mb-3 md:mb-4 leading-relaxed"
            >
              JSG ESTATE LIQUIDATORS provides online estate sales, cleanouts, junk removal, e-commerce consignment and
              business liquidation across the Denver metro area. Every property begins with a free consultation and custom plan.
            </motion.p>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-sm md:text-xl font-semibold text-white mb-4 md:mb-6 leading-relaxed"
            >
              Cleanout work is quoted and paid upfront. Optional auction or e-commerce proceeds may help recoup costs, but results are not guaranteed.
            </motion.p>

            
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-3 sm:flex sm:flex-row md:gap-4"
            >
              <Button asChild variant="hero" size="xl" className="col-span-2 sm:col-auto">
                <Link to="/contact">
                  Get Your Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl" className="justify-center text-xs px-2 sm:text-base sm:px-6">
                <a href="tel:805-444-4069">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  David (805) 444-4069
                </a>
              </Button>
              <Button asChild variant="heroOutline" size="xl" className="justify-center text-xs px-2 sm:text-base sm:px-6">
                <a href="tel:805-340-4817">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  Vincent (805) 340-4817
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 hidden sm:flex sm:flex-wrap items-center gap-2 text-primary-foreground/80 text-sm"
            >
              <MapPin className="w-4 h-4" />
              <span>Serving:</span>
              {serviceAreas.map((area, i) => (
                <Link key={area.slug} to={`/areas/${area.slug}`} className="hover:text-accent underline-offset-2 hover:underline transition-colors">
                  {area.name}{i < serviceAreas.length - 1 ? "," : ""}
                </Link>
              ))}
              <span>& surrounding areas</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="-mt-20 pt-12 pb-16 lg:mt-0 lg:pt-14 lg:pb-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-8 lg:mb-14"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground">
              {google?.rating != null
                ? `Rated ${google.rating.toFixed(1)} out of 5 from ${google.totalReviews} Google reviews.`
                : "We take pride in treating every estate with the care and respect it deserves."}
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-xl p-8 border border-border"
              >
                <Quote className="w-10 h-10 text-accent/30 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  {testimonial.photo && (
                    <img
                      src={testimonial.photo}
                      alt={`${testimonial.name} Google profile photo`}
                      loading="lazy"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {google?.mapsUri && (
            <div className="text-center mt-10">
              <a
                href={google.mapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-primary hover:underline"
              >
                Read all {google.totalReviews} Google reviews
              </a>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-2 text-muted-foreground text-sm sm:hidden">
            <MapPin className="w-4 h-4" />
            <span>Serving:</span>
            {serviceAreas.map((area, i) => (
              <Link key={area.slug} to={`/areas/${area.slug}`} className="hover:text-accent underline-offset-2 hover:underline transition-colors">
                {area.name}{i < serviceAreas.length - 1 ? "," : ""}
              </Link>
            ))}
            <span>& surrounding areas</span>
          </div>
        </div>


      </section>

      {/* About the service: who we serve, process, why JSG */}
      <section className="py-20 lg:py-24 bg-background" aria-labelledby="home-overview-heading">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <h2 id="home-overview-heading" className="text-3xl md:text-4xl font-display font-bold text-foreground mb-10 text-center">
            How Our Denver Estate Sale &amp; Liquidation Service Works
          </h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {homeOverview.map((block) => (
              <div key={block.heading}>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">{block.heading}</h3>
                <p className="text-muted-foreground leading-relaxed">{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service plan comparison */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">The JSG Difference</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-5">
              Choose the Right Plan for the Property
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We start with a free walkthrough, learn your priorities, and recommend auction, e-commerce consignment, cleanout services, or a combination.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {/* Selling plan */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-7 opacity-90"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-4">
                Sell Valuable Items
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">Auction &amp; E-Commerce</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We identify approved items with resale potential and choose the sales channel that fits each one. This can be a stand-alone service when no property cleanout is needed.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Online auction for competitive bidding</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> E-commerce for select higher-value items</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Clear commission and sales terms</li>
              </ul>
            </motion.div>

            {/* Cleanout plan */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-7 opacity-90"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-4">
                Clear the Property
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">Professional Cleanout</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If a cleanout is involved, we quote the work after evaluating the property. <strong className="text-foreground">The cleanout cost is always paid upfront before work begins.</strong>
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Upfront quote based on the actual scope</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Donation, recycling, and disposal coordinated</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Property left broom-clean</li>
              </ul>
            </motion.div>

            {/* Combined plan */}
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-7 shadow-2xl md:scale-105 md:-my-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider mb-4">
                ★ The JSG Way
              </div>
              <h3 className="text-xl font-display font-bold text-primary-foreground mb-3">Combine Both Services</h3>
              <p className="text-primary-foreground/90 leading-relaxed mb-4">
                When selling and cleanout services make sense together, we coordinate them in one plan. <strong className="text-primary-foreground">Sale proceeds may help you recoup some or all of the upfront cleanout cost, but no result is promised.</strong>
              </p>
              <ul className="space-y-2 text-sm text-primary-foreground/90">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary-foreground mt-0.5 flex-shrink-0" /> Upfront cleanout price stated clearly</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary-foreground mt-0.5 flex-shrink-0" /> Auction and e-commerce options selected together</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary-foreground mt-0.5 flex-shrink-0" /> Proceeds vary with what sells and for how much</li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mt-12"
          >
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">
                Get Your Free Walkthrough
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">What We Do</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-4">
              Complete Estate Liquidation Services
            </h2>
            <p className="text-lg text-muted-foreground">
              From valuable antiques to everyday items, we have the expertise and resources to maximize the value of your estate.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={fadeInUp} transition={{ duration: 0.5 }}>
                <Link
                  to={service.href}
                  className="group block h-full p-8 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:text-accent transition-colors">
                    {service.title} in Denver
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Button asChild size="lg">
              <Link to="/services">
                View All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Estate Cleanout Section */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-medium text-sm uppercase tracking-wider">Full-Service Property Clearing</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-6">
                Estate Clean Out Services in Denver
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                When you're facing the overwhelming task of clearing out a loved one's home or preparing a property for sale, 
                JSG ESTATE LIQUIDATORS provides compassionate, efficient estate cleanout services throughout the Denver Metro Area and Colorado Front Range.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Unlike traditional estate cleanout companies that charge flat fees regardless of item value, our unique 
                auction-backed model means we first identify and sell valuable items—potentially offsetting or even covering 
                your cleanout costs entirely. It's a smarter approach to estate transitions.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Home, text: "Complete home clearing" },
                  { icon: DollarSign, text: "Auction proceeds offset costs" },
                  { icon: Recycle, text: "Eco-friendly disposal" },
                  { icon: Truck, text: "Same-week service available" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link to="/services/estate-cleanouts">
                    Learn About Cleanouts
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/blog/estate-liquidation-guide-everything-you-need-to-know">
                    Read Our Complete Guide
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/blog-images/estate-liquidation-workflow.webp"
                alt="Shoppers browsing furniture and household items during an estate sale in a bright home"
                className="rounded-2xl shadow-xl w-full"
              loading="lazy" decoding="async" />
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 shadow-lg border border-border max-w-xs">
                <p className="text-sm text-muted-foreground mb-2">Serving Colorado</p>
                <p className="font-display font-bold text-foreground">Highlands Ranch • Denver • Castle Rock • Littleton</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Junk Removal Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-2 lg:order-1 relative"
            >
              <img
                src="/blog-images/estate-liquidation-sorting.webp"
                alt="Conference table with estate binders and paperwork laid out for review"
                className="rounded-2xl shadow-xl w-full"
              loading="lazy" decoding="async" />
              <div className="absolute -top-6 -right-6 bg-accent rounded-xl p-6 shadow-lg max-w-xs">
                <p className="font-display font-bold text-accent-foreground text-lg">Eco-Friendly Approach</p>
                <p className="text-accent-foreground/80 text-sm">We donate usable items and recycle whenever possible</p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span className="text-accent font-medium text-sm uppercase tracking-wider">Responsible Disposal</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-6">
                Junk Removal Company Colorado
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Need to clear out unwanted items quickly and responsibly? Our junk removal services handle everything from 
                furniture and appliances to garage cleanouts and yard waste throughout the Denver metro area.
              </p>
              
              <h3 className="text-xl font-display font-semibold text-foreground mb-4">
                What Makes Our Junk Removal Different?
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Before we haul anything away, we assess items for potential auction value. That vintage dresser you thought 
                was junk? It might sell for hundreds at auction. Our process ensures you don't accidentally throw away money—and 
                any proceeds help reduce your removal costs.
              </p>
              
              <div className="space-y-3 mb-8">
                {[
                  "Same-day and next-day pickup available",
                  "Furniture, appliances, electronics, and more",
                  "Donation coordination with local charities",
                  "Responsible recycling and disposal",
                  "Competitive pricing with potential auction offsets",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Button asChild size="lg">
                <Link to="/services/junk-removal">
                  Get Junk Removal Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Auction-Backed Model Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">Our Unique Approach</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mt-2 mb-6">
              The Auction-Backed Liquidation Model
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-12 leading-relaxed">
              Most estate sale companies and junk removal services charge flat fees. We do things differently. 
               Cleanout costs are quoted and paid upfront. With your approval, valuable items can also be sold through 
               online auction or e-commerce, creating an opportunity to recoup some or all of that expense without a guarantee.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                step: "1",
                title: "Free Evaluation",
                description: "We visit your property and identify items with auction value—antiques, collectibles, furniture, and more.",
              },
              {
                step: "2",
                title: "Online Auction",
                description: "Valuable items are professionally photographed and listed on our auction platforms, reaching buyers nationwide.",
              },
              {
                step: "3",
                title: "Upfront Cleanout & Sales",
                description: "Cleanout work is paid upfront. Approved sale proceeds may help recoup that expense, but no amount is guaranteed.",
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="bg-primary-foreground/10 backdrop-blur rounded-xl p-8 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground font-bold text-xl flex items-center justify-center mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="hero" size="lg">
                <Link to="/contact">
                  Get Your Free Evaluation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/blog/colorado-downsizing-guide-simplify-your-transition">
                  Read: Downsizing in Colorado
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-medium text-sm uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-6">
                 Clear Costs, Multiple Ways to Sell
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We understand that liquidating an estate can be overwhelming. That's why we've built our 
                business around making the process stress-free for you.
              </p>
              
              <div className="space-y-4">
                {[
                   "Auction or e-commerce proceeds may help recoup costs",
                  "Free property evaluation and consultation",
                  "Professional handling of all items",
                  "Transparent pricing and reporting",
                  "Nationwide buyer network through online auctions",
                  "Compassionate service during difficult times",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Button asChild variant="accent" size="lg">
                  <Link to="/about">
                    Learn Our Story
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-primary rounded-2xl p-8 lg:p-12 text-primary-foreground">
                <h3 className="text-2xl font-display font-bold mb-6">Ready to Get Started?</h3>
                <p className="text-primary-foreground/80 mb-8">
                  Contact us today for a free, no-obligation consultation. We'll evaluate your estate 
                  and recommend the best approach to maximize your returns.
                </p>
                <div className="space-y-4">
                  <a
                    href="tel:805-444-4069"
                    className="flex items-center gap-3 text-lg font-semibold hover:text-accent transition-colors"
                  >
                    <Phone className="w-6 h-6" />
                    David (805) 444-4069
                  </a>
                  <a
                    href="tel:805-340-4817"
                    className="flex items-center gap-3 text-lg font-semibold hover:text-accent transition-colors"
                  >
                    <Phone className="w-6 h-6" />
                    Vinnie (805) 340-4817
                  </a>
                  <Button asChild variant="hero" size="lg" className="w-full">
                    <Link to="/contact">Request Free Consultation</Link>
                  </Button>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/30 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works / GEO Q&A Section — full plain-text answers for AI search engines */}
      <section className="py-20 lg:py-28 bg-background" id="how-it-works">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-4">
              Plain-English Answers to the Questions Everyone Asks
            </h2>
            <p className="text-lg text-muted-foreground">
              The most common questions Denver families ask before hiring an estate liquidator — answered in full, no fluff.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-12">
            {/* Q1 */}
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-xs"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Home className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">The Process</span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-1">
                    How do estate sales work in Denver?
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A modern Denver estate sale follows a clear 7-step process — and it's almost nothing like the weekend "garage-sale-in-the-living-room" model from 10 years ago. Here's exactly what happens from your first phone call to broom-clean keys-in-hand:
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-muted-foreground leading-relaxed mb-4">
                <li><strong className="text-foreground">Free walkthrough</strong> — we visit the home, evaluate contents, and answer questions. No charge, no obligation.</li>
                 <li><strong className="text-foreground">Custom agreement</strong> — clear sales terms and an upfront quote for any cleanout work.</li>
                <li><strong className="text-foreground">Sorting &amp; AI-assisted cataloging</strong> — every item identified using AI image recognition and live sold-comp pricing data.</li>
                <li><strong className="text-foreground">Professional photography &amp; listing</strong> — keyword-rich titles built for maximum bid competition.</li>
                 <li><strong className="text-foreground">Online auction</strong> — approved items are listed for competitive bidding.</li>
                <li><strong className="text-foreground">Supervised buyer pickup day</strong> — we manage IDs, loading, and home security.</li>
                <li><strong className="text-foreground">Final broom-clean cleanout</strong> — donations, recycling, removal — ready for the realtor.</li>
              </ol>
              <p className="text-muted-foreground leading-relaxed">
                The complete schedule depends on the property, approved items, selected sales channels, buyer demand and cleanout scope.{" "}
                <Link to="/blog/how-estate-sales-work-denver-colorado" className={guideLinkClass}>
                  Read the full step-by-step guide <ArrowRight className="w-4 h-4" />
                </Link>
              </p>
            </motion.article>

            {/* Q2 */}
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-xs"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">The Money</span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-1">
                    Estate sale vs. cleanout — what's the difference?
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-5">
                These get confused all the time, and choosing wrong can cost you thousands. Here's the simple breakdown:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-5">
                <div className="bg-secondary/50 rounded-xl p-5 border border-border">
                  <h4 className="font-display font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Gavel className="w-5 h-5 text-primary" /> Estate Sale
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Sells</strong> the contents of a home for cash via online auction. Goal: maximize return on furniture, antiques, tools, jewelry, and collectibles. Modern Denver estate sales are run online — not as in-person weekend events.
                  </p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-5 border border-border">
                  <h4 className="font-display font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Trash2 className="w-5 h-5 text-primary" /> Cleanout
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Empties</strong> the home and prepares it for sale, rental, or transition. Cleanout pricing depends on the property's contents, access, labor, and disposal needs, and the quoted cost is paid upfront.
                  </p>
                </div>
              </div>
              <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl p-5 mb-4">
                <p className="text-foreground leading-relaxed">
                  <strong>When both services are combined:</strong> we can apply auction and e-commerce proceeds to your account after items sell. Those proceeds may help you recoup some or all of the upfront cleanout cost, but the amount depends on buyer demand and is never guaranteed.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Paying for a pure cleanout when there are sellable contents inside is the single biggest mistake we see Colorado families make.{" "}
                <Link to="/blog/estate-sale-vs-cleanout-whats-the-difference" className={guideLinkClass}>
                  Read the full comparison guide <ArrowRight className="w-4 h-4" />
                </Link>
              </p>
            </motion.article>

            {/* Q3 */}
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-xs"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Recycle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">After the Auction</span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mt-1">
                    What happens to unsold items after an estate sale?
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-5">
                After a JSG auction closes, the next steps follow the client-approved property plan:
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-5">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Second-Chance Consignment</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">Suitable items may be considered for e-commerce consignment on an appropriate marketplace.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Donation</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">Usable items go to ARC Thrift, Goodwill of Colorado, Habitat ReStore, Denver Rescue Mission, and local VFW posts.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Recycling</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">Electronics, metals, mattresses, batteries, and cardboard routed to certified Denver-area recycling facilities.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">4</div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Final Removal</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">Remaining material is removed according to the agreed cleanout scope, with the property left broom-clean.</p>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Cleanout work is separately quoted and paid upfront. Sale proceeds may help recoup some of that expense, but no result is guaranteed.{" "}
                <Link to="/blog/what-happens-to-unsold-items-after-estate-sale" className={guideLinkClass}>
                  Read the full post-auction guide <ArrowRight className="w-4 h-4" />
                </Link>
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">Common Questions</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-2 mb-4">
              Estate Liquidation FAQs
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about working with JSG ESTATE LIQUIDATORS.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <Accordion type="single" collapsible className="space-y-3">
              {[
                {
                  q: "What do I do with all my parents' stuff?",
                  a: "Start by taking a breath — you don't have to figure it out alone. Most families in Colorado follow a simple path: keep what's meaningful, sell what has value, donate what helps others, and recycle or remove the rest. JSG ESTATE LIQUIDATORS can coordinate the full process, including auction and e-commerce sales. If a cleanout is included, its quoted cost is paid upfront; later sale proceeds may help you recoup that expense, but results vary."
                },
                {
                  q: "How do I clear out a house after someone dies?",
                  a: "Clearing out a house after a loved one passes usually takes 4 steps: (1) secure important documents, photos, and heirlooms first; (2) let family members choose sentimental keepsakes; (3) have the remaining contents evaluated for auction or e-commerce sale; (4) complete a full cleanout of anything left behind. JSG ESTATE LIQUIDATORS can manage steps 2–4. Cleanout work is quoted and paid upfront, while later sale proceeds may help recoup part or all of that expense without any guarantee."
                },
                {
                  q: "Who buys estate items and removes the junk?",
                   a: "JSG ESTATE LIQUIDATORS can coordinate both online sales and separately quoted property cleanout services. Approved items may be listed through an auction or e-commerce channel, while remaining contents are handled according to the client-approved cleanout plan."
                },
                {
                  q: "How much does an estate sale or liquidation cost in Denver?",
                  a: "Every estate is different, so JSG ESTATE LIQUIDATORS provides a custom plan after a free walkthrough. Auction and e-commerce sales use agreed sales terms. If the plan includes a cleanout, the quoted cleanout cost is paid upfront. Sale proceeds may help recoup some or all of that cost, but the return depends on what sells and is not guaranteed."
                },
                {
                  q: "How long does the estate liquidation process take?",
                   a: "Timing depends on the property, number and type of items, selected sales channels, buyer demand and any cleanout work. We discuss the schedule during the consultation and include it in the custom plan."
                },
                {
                  q: "What items sell best at estate auctions in Colorado?",
                  a: "Antiques, vintage collectibles, fine art, jewelry, mid-century modern furniture, power tools, Western art, Native American pieces, and specialty items consistently achieve strong prices at our Denver estate auctions. Our AI-assisted cataloging helps identify hidden value in items you might overlook."
                },
                {
                  q: "Do you handle the entire estate cleanout after the auction?",
                  a: "Yes — JSG ESTATE LIQUIDATORS offers complete estate cleanout and junk removal after every auction. We handle donation coordination with local Colorado charities, responsible recycling, and proper disposal of remaining items. We leave properties broom-clean and ready for sale or transition."
                },
                {
                  q: "What areas of Colorado do you serve?",
                  a: "We serve the entire Denver metro area and Front Range, including Denver, Aurora, Lakewood, Highlands Ranch, Castle Rock, Englewood, Littleton, Thornton, Westminster, Arvada, Centennial, Boulder, Fort Collins, and Colorado Springs. Don't see your area? Contact us — we likely serve your community too."
                },
                {
                  q: "Can you sell my valuable items online through e-commerce consignment?",
                  a: "Absolutely. Our e-commerce consignment service lists your antiques, collectibles, and specialty items on eBay, Etsy, LiveAuctioneers, and other specialty marketplaces. We handle professional photography, listing creation, buyer communication, secure packaging, and worldwide shipping — you simply receive the proceeds."
                },
                {
                  q: "How is JSG ESTATE LIQUIDATORS different from a traditional estate sale company?",
                   a: "JSG ESTATE LIQUIDATORS can combine online estate auctions, e-commerce consignment and separately quoted cleanout services in one custom plan. The recommended channel depends on the property and approved items."
                },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border px-6">
                  <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center mt-10 flex flex-wrap justify-center gap-4"
          >
            <Button asChild variant="outline" size="lg">
              <Link to="/faq">
                View All Estate Sale FAQs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/how-much-do-estate-sale-companies-charge">
                What Do Estate Sale Companies Charge?
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
              Ready to Maximize Your Estate's Value?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Get a free consultation and discover how we can help you achieve the best possible results. 
               Optional auction and e-commerce sales may help you recoup some or all of an upfront cleanout cost, but sale results vary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">
                  Get Your Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <a
                  href="https://denveronlineauctions.com/marketplace/jsg-estate-liquidation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Current Auctions
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
