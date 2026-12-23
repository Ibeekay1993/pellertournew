import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, BriefcaseBusiness, Megaphone, ShieldCheck, Star } from "lucide-react";

type Partnership = {
  name: string;
  category: string;
  relationship: string;
  status: "reported" | "needs-confirmation" | "management";
  summary: string;
  source?: { label: string; url: string; date: string };
};

const confirmedCoverage: Partnership[] = [
  {
    name: "Moremonee Microfinance Bank",
    category: "Financial services",
    relationship: "Brand ambassador",
    status: "reported",
    summary: "Peller was publicly announced as a brand ambassador alongside media personality Dami Adenuga in May 2025. The announcement described planned digital campaigns and youth-focused financial content.",
    source: { label: "Punch", url: "https://punchng.com/peller-inks-new-deal/", date: "25 May 2025" },
  },
  {
    name: "BetGenius Academy",
    category: "Sports / entertainment",
    relationship: "Ambassador deal reported",
    status: "reported",
    summary: "Entertainment coverage reported an ambassador agreement in August 2024. Contract value and current status have not been independently verified.",
    source: { label: "XclusiveLoaded", url: "https://xclusiveloaded.ng/entertainment/tiktok-icon-peller-bags-100m-endorsement-deal-with-betgenius/", date: "10 August 2024" },
  },
  {
    name: "The Owlet",
    category: "Creator technology / digital services",
    relationship: "Brand ambassador partnership announced",
    status: "reported",
    summary: "The Owlet published a partnership announcement in June 2025 describing Peller as its brand ambassador. This listing reflects the public announcement, not a claim that the contract remains active.",
    source: { label: "The Owlet", url: "https://blog.the-owlet.com/peller-announces-multi-million-naira-partnership-with-the-owlet-as-brand-ambassador/", date: "22 June 2025" },
  },
];

const additionalCoverage = [
  { name: "KICK", category: "Livestreaming platform" },
  { name: "Stake", category: "Online entertainment" },
  { name: "iTel", category: "Consumer technology" },
  { name: "Promiseland Estate", category: "Real estate" },
  { name: "Huncho Gadget Store", category: "Consumer electronics" },
  { name: "Roomde", category: "Lifestyle / commerce" },
];

const Brands = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-28 pb-20">
      <section className="container max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-6">
            <BriefcaseBusiness className="h-4 w-4" /> Brand partnerships
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-bold leading-tight mb-5">
            Culture moves fast.<br /><span className="gradient-text">Brands move with Peller.</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            A look at publicly reported brand partnerships and commercial collaborations connected to Peller. For brands, agencies and campaign teams exploring a partnership, this is the starting point.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          {[
            { icon: Star, title: "Creator-led campaigns", text: "Social-first storytelling built around culture and conversation." },
            { icon: Megaphone, title: "Brand visibility", text: "Campaign integrations, appearances and promotional content." },
            { icon: ShieldCheck, title: "Professional enquiries", text: "A clear route for partnership proposals and campaign briefs." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card p-6">
              <item.icon className="h-6 w-6 text-primary mb-4" />
              <h2 className="font-display font-bold text-lg mb-2">{item.title}</h2>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">Publicly documented</p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">Partnership highlights</h2>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 text-xs text-muted-foreground"><BadgeCheck className="h-4 w-4" /> Source-linked coverage</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {confirmedCoverage.map((deal, index) => (
            <motion.article key={deal.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="rounded-2xl border border-border bg-card p-6 flex flex-col min-h-[290px]">
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="text-xs uppercase tracking-wider text-primary font-semibold">{deal.category}</span>
                <span className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground">Public report</span>
              </div>
              <h3 className="text-xl font-display font-bold mb-2">{deal.name}</h3>
              <p className="text-sm text-primary font-medium mb-3">{deal.relationship}</p>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{deal.summary}</p>
              {deal.source && (
                <a href={deal.source.url} target="_blank" rel="noopener noreferrer" className="mt-6 pt-4 border-t border-border inline-flex items-center justify-between gap-3 text-sm font-medium hover:text-primary transition-colors">
                  <span>Source: {deal.source.label} · {deal.source.date}</span><ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              )}
            </motion.article>
          ))}
        </div>

        <section className="mt-16 rounded-3xl border border-amber-500/20 bg-amber-500/[0.04] p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold mb-2">Further names reported in entertainment coverage</p>
          <h2 className="text-2xl font-display font-bold mb-3">Additional reported associations</h2>
          <p className="text-sm text-muted-foreground max-w-3xl mb-6">
            These names have appeared in secondary coverage of Peller’s endorsements and collaborations. The precise relationship, campaign scope and current contract status need confirmation from his authorised management before being presented as official active deals.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {additionalCoverage.map((item) => (
              <div key={item.name} className="rounded-xl border border-border bg-background/70 p-4">
                <p className="font-semibold text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.category}</p>
                <p className="text-[10px] text-amber-400 mt-3 uppercase tracking-wider">Verify with management</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-5">
            Reference: <a className="underline hover:text-foreground" href="https://www.summitnigeria.com/nigerian-streamer-peller-endorsements-stake-kick-itel/" target="_blank" rel="noopener noreferrer">Summit Nigeria, 16 January 2026</a>.
          </p>
        </section>

        <section className="mt-16 rounded-3xl bg-card border border-border p-8 sm:p-12 text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5"><BriefcaseBusiness className="h-6 w-6 text-primary" /></div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3">Work with Peller</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Let’s build something people remember.</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-7">
            For brand ambassadorships, sponsored content, event appearances, product campaigns and strategic partnerships, reach out through Peller’s verified official or authorised management channels.
          </p>
          <p className="text-xs text-muted-foreground">Please verify all representatives and payment instructions independently. This website does not publish an unverified booking email or phone number.</p>
        </section>
      </section>
    </main>
    <Footer />
  </div>
);

export default Brands;
