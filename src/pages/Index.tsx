import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Users, ThumbsUp } from "lucide-react";
import { states } from "@/data/states";
import StateCard from "@/components/StateCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.jpg";
import HomePhotoGallery from "@/components/HomePhotoGallery";
import GalleryPreviewCarousel from "@/components/GalleryPreviewCarousel";

const Index = () => {
  return (
    <div className="min-h-[100dvh] bg-background overscroll-y-contain">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[90dvh] flex items-center justify-center overflow-hidden bg-background">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-background/90 z-0" />
        <div className="relative z-10 container text-center px-4 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 text-sm font-medium text-primary uppercase mb-3">
              <span>🇳🇬</span>
              <span className="tracking-widest">The Movement Starts Here</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              <span className="gradient-text">Peller</span>{" "}
              <span className="text-foreground">Nigeria</span>
              <br />
              <span className="text-foreground">State Tour</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Vote. Suggest. Collaborate. Help Peller explore every corner of Nigeria — your city, your culture, your way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/states"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-base hover:opacity-90 transition-opacity box-glow"
              >
                Explore States <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/collaborate"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-primary/40 text-foreground font-display font-semibold text-base hover:border-primary hover:box-glow transition-all"
              >
                Apply to Collaborate
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
            {[
              { icon: MapPin, label: "States", value: "19" },
              { icon: Users, label: "Creators", value: "∞" },
              { icon: ThumbsUp, label: "Community", value: "You" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-2"
              >
                <stat.icon className="w-6 h-6 text-primary" />
                <span className="text-2xl sm:text-3xl font-display font-bold text-foreground">{stat.value}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured States */}
      <section className="py-8">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-3">
              Tour <span className="gradient-text">States</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Click on any state to suggest places, activities, and creators Peller should connect with.
            </p>
          </motion.div>

          <div className="grid grid-cols-4 gap-2">
            {states.map((state, i) => (
              <StateCard key={state.slug} state={state} index={i} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/states"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              View all states <ArrowRight className="w-4h-4" />
            </Link>
          </div>
        </div>
      </section>

      <GalleryPreviewCarousel />
      <HomePhotoGallery />

      {/* CTA */}
      <section className="py-20 border-t border-border">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center rounded-2xl bg-card border border-border p-10 sm:p-16 box-glow">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Are You a <span className="gradient-text">Creator</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Streamers, comedians, musicians, influencers — apply to collaborate with Peller when he visits your state.
            </p>
            <Link
              to="/collaborate"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold hover:opacity-90 transition-opacity box-glow"
            >
              Apply to Collaborate <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
