import { useParams, Link } from "react-router-dom";
import { states } from "@/data/states";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SuggestionForm from "@/components/SuggestionForm";
import SuggestionList from "@/components/SuggestionList";
import StateGallery from "@/components/StateGallery";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Sparkles, Star, MessageSquarePlus, Images } from "lucide-react";

const StatePage = () => {
  const { slug } = useParams();
  const state = states.find((s) => s.slug === slug);

  if (!state) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-foreground mb-2">State not found</h1>
          <Link to="/states" className="text-primary hover:underline">← Back to states</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container max-w-4xl">
          <Link to="/states" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> All States
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">{state.name}</h1>
                <p className="text-muted-foreground">{state.tagline}</p>
              </div>
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              Capital: <span className="text-foreground font-medium">{state.capital}</span>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-display font-semibold text-foreground mb-4">
              <Star className="w-5 h-5 text-secondary" /> Cultural Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {state.highlights.map((h) => (
                <div key={h} className="rounded-xl bg-card border border-border p-4 text-center">
                  <span className="text-sm font-medium text-foreground">{h}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Suggested Activities */}
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-display font-semibold text-foreground mb-4">
              <Sparkles className="w-5 h-5 text-primary" /> Suggested Activities
            </h2>
            <div className="space-y-3">
              {state.suggestedActivities.map((a, i) => (
                <div key={i} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4">
                  <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-sm shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-foreground text-sm">{a}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Gallery */}
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-display font-semibold text-foreground mb-4">
              <Images className="w-5 h-5 text-primary" /> Photo Gallery
            </h2>
            <StateGallery stateSlug={state.slug} />
          </motion.section>

          {/* Fan Suggestions */}
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-display font-semibold text-foreground mb-4">
              <MessageSquarePlus className="w-5 h-5 text-primary" /> Fan Suggestions
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-2">
                <SuggestionForm stateSlug={state.slug} />
              </div>
              <div className="lg:col-span-3">
                <SuggestionList stateSlug={state.slug} />
              </div>
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-8 rounded-2xl bg-card border border-border text-center box-glow"
          >
            <h3 className="font-display font-bold text-foreground text-lg mb-2">
              Want to collaborate in {state.name}?
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Apply now to connect with Peller when he visits your state.
            </p>
            <Link
              to="/collaborate"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Apply to Collaborate
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StatePage;
