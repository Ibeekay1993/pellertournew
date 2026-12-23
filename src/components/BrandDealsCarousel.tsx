import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Megaphone, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";

type Deal = {
  brand: string;
  category: string;
  headline: string;
  detail: string;
  sourceLabel: string;
  sourceUrl: string;
  sourceDate: string;
  status: "Announced" | "Reported";
};

const deals: Deal[] = [
  {
    brand: "KICK",
    category: "LIVE STREAMING",
    headline: "Peller x KICK",
    detail: "A high-profile creator and livestreaming-platform association covered by Nigerian broadcaster TVC News in September 2025.",
    sourceLabel: "TVC News",
    sourceUrl: "https://www.youtube.com/watch?v=bj5C02QJYCk",
    sourceDate: "11 Sep 2025",
    status: "Reported",
  },
  {
    brand: "MOREMONEE",
    category: "FINANCIAL SERVICES",
    headline: "Peller joins Moremonee as brand ambassador",
    detail: "Moremonee publicly unveiled Peller and Dami Adenuga as brand ambassadors, with youth-focused digital campaigns planned.",
    sourceLabel: "The Guardian",
    sourceUrl: "https://guardian.ng/features/peller-adenuga-join-moremonee-as-new-ambassadors/",
    sourceDate: "23 May 2025",
    status: "Announced",
  },
  {
    brand: "THE OWLET",
    category: "CREATOR TECHNOLOGY",
    headline: "A creator-growth partnership",
    detail: "The Owlet announced Peller as its brand ambassador in a partnership focused on creator visibility and digital growth.",
    sourceLabel: "The Owlet",
    sourceUrl: "https://blog.the-owlet.com/peller-announces-multi-million-naira-partnership-with-the-owlet-as-brand-ambassador/",
    sourceDate: "22 Jun 2025",
    status: "Announced",
  },
  {
    brand: "BETGENIUS ACADEMY",
    category: "SPORTS & ENTERTAINMENT",
    headline: "BetGenius Academy ambassador",
    detail: "Entertainment outlets reported Peller's endorsement in 2024 and a return as ambassador in March 2025. Contract status should be reconfirmed.",
    sourceLabel: "XclusiveLoaded",
    sourceUrl: "https://xclusiveloaded.ng/entertainment/tiktok-icon-peller-bags-100m-endorsement-deal-with-betgenius/",
    sourceDate: "10 Aug 2024",
    status: "Reported",
  },
  {
    brand: "STAKE",
    category: "DIGITAL ENTERTAINMENT",
    headline: "Peller x Stake",
    detail: "Stake is included among Peller's reported brand associations in a January 2026 entertainment-industry roundup.",
    sourceLabel: "Summit Nigeria",
    sourceUrl: "https://www.summitnigeria.com/nigerian-streamer-peller-endorsements-stake-kick-itel/",
    sourceDate: "16 Jan 2026",
    status: "Reported",
  },
  {
    brand: "iTEL",
    category: "CONSUMER TECHNOLOGY",
    headline: "Technology brand association",
    detail: "iTel is named among Peller's reported endorsements in published coverage. Specific campaign details and current status await management confirmation.",
    sourceLabel: "Summit Nigeria",
    sourceUrl: "https://www.summitnigeria.com/nigerian-streamer-peller-endorsements-stake-kick-itel/",
    sourceDate: "16 Jan 2026",
    status: "Reported",
  },
  {
    brand: "ORAIMO",
    category: "CONSUMER TECHNOLOGY",
    headline: "A reported livestream collaboration",
    detail: "A January 2026 report described a high-profile livestream collaboration with Oraimo. It is presented as a reported collaboration, not a confirmed ambassador contract.",
    sourceLabel: "Summit Nigeria",
    sourceUrl: "https://www.summitnigeria.com/nigerian-streamer-peller-endorsements-stake-kick-itel/",
    sourceDate: "16 Jan 2026",
    status: "Reported",
  },
];

const BrandDealsCarousel = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = deals[active];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % deals.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: number) => {
    setActive((index) => (index + direction + deals.length) % deals.length);
  };

  return (
    <section
      aria-label="Peller brand partnership highlights"
      className="relative overflow-hidden border-y border-border bg-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="container py-10 sm:py-14">
        <div className="flex items-center justify-between gap-4 mb-7">
          <div>
            <div className="flex items-center gap-2 text-primary text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-2">
              <Megaphone className="w-4 h-4" /> Brand spotlight
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold">Brands in the Peller universe</h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">Selected partnerships and collaborations in public coverage.</p>
          </div>
          <Link to="/brands" className="hidden sm:inline-flex items-center gap-2 text-sm text-primary font-semibold hover:underline">
            All partnerships <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative rounded-2xl sm:rounded-3xl border border-primary/20 bg-background overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-30" style={{ background: "radial-gradient(circle at 85% 20%, hsl(var(--primary) / .25), transparent 38%)" }} />
          <div className="relative grid md:grid-cols-[0.85fr_1.15fr] min-h-[270px] sm:min-h-[300px]">
            <div className="p-6 sm:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-border">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] tracking-[0.18em] font-bold text-muted-foreground uppercase">Featured partnership</span>
                <span className="text-[10px] rounded-full border border-border px-2.5 py-1 text-muted-foreground">{current.status}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={current.brand} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }} className="py-8 md:py-4">
                  <p className="text-xs font-semibold tracking-[0.25em] text-primary mb-3">{current.category}</p>
                  <div className="text-4xl sm:text-5xl font-display font-black tracking-tight break-words">{current.brand}</div>
                  <p className="text-xs text-muted-foreground mt-3">Peller · Partnership highlights</p>
                </motion.div>
              </AnimatePresence>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => move(-1)} aria-label="Previous partnership" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                <button type="button" onClick={() => move(1)} aria-label="Next partnership" className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"><ChevronRight className="w-5 h-5" /></button>
                <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play automatic carousel" : "Pause automatic carousel"} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">{paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}</button>
                <span className="ml-auto text-xs tabular-nums text-muted-foreground">{String(active + 1).padStart(2, "0")} / {String(deals.length).padStart(2, "0")}</span>
              </div>
            </div>

            <div className="p-6 sm:p-10 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div key={current.brand + "-detail"} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.25 }}>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{current.sourceDate} · {current.sourceLabel}</p>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold leading-tight mb-4">{current.headline}</h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground max-w-xl">{current.detail}</p>
                  <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-primary hover:underline">
                    Read published coverage <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-1.5 mt-8" aria-label="Choose a partnership">
                {deals.map((deal, index) => (
                  <button key={deal.brand} type="button" onClick={() => setActive(index)} aria-label={`Show ${deal.brand} partnership`} aria-current={active === index ? "true" : undefined} className={`h-1.5 rounded-full transition-all ${active === index ? "w-9 bg-primary" : "w-3 bg-muted hover:bg-muted-foreground"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="sm:hidden mt-5 text-center">
          <Link to="/brands" className="inline-flex items-center gap-2 text-sm text-primary font-semibold">Explore all brand deals <ArrowRight className="w-4 h-4" /></Link>
        </div>
        <p className="text-[10px] text-muted-foreground mt-4">Deal references reflect published reports and announcements. They do not confirm that every agreement remains active or imply endorsement by the brands shown.</p>
      </div>
    </section>
  );
};

export default BrandDealsCarousel;
