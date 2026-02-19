import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import type { StateData } from "@/data/states";
import { motion } from "framer-motion";

const StateCard = ({ state, index }: { state: StateData; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        to={`/states/${state.slug}`}
        className="group block rounded-xl bg-card border border-border p-5 hover:box-glow hover:border-primary/40 transition-all duration-300"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors truncate">
              {state.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">{state.tagline}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {state.highlights.slice(0, 2).map((h) => (
                <span
                  key={h}
                  className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default StateCard;
