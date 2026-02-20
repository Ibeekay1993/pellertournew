import { states } from "@/data/states";
import StateCard from "@/components/StateCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const States = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-foreground mb-3">
              All <span className="gradient-text">States</span>
            </h1>
            <p className="text-muted-foreground max-w-lg">
              Explore every state on Peller's tour. Suggest locations, activities, and collaborations.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {states.map((state, i) => (
              <StateCard key={state.slug} state={state} index={i} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default States;
