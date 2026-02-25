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
  const { stateSlug } = useParams();
  const state = states.find((s) => s.slug === stateSlug);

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

          {/* Cultural Highlights */}
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-display font-semibold text-foreground mb-4">
              <Star className="w-5 h-5 text-secondary" /> Cultural Highlights
            </h2>
            <SuggestionList stateSlug={state.slug} filter="cultural_highlight" />
          </motion.section>

          {/* Approved Fan Suggestions */}
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-display font-semibold text-foreground mb-4">
              <Sparkles className="w-5 h-5 text-primary" /> Approved Fan Suggestions
            </h2>
            <SuggestionList stateSlug={state.slug} />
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
              <MessageSquarePlus className="w-5 h-5 text-primary" /> Suggest an Activity
            </h2>
            <SuggestionForm stateSlug={state.slug} />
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
