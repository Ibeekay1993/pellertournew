import { Link } from "react-router-dom";
import type { StateData } from "@/data/states";
import { motion } from "framer-motion";

const StateCard = ({ state, index }: { state: StateData; index: number }) => {
  const displayName = state.name.replace(" State", "").replace(" (FCT)", "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
    >
      <Link
        to={`/states/${state.slug}`}
        className="group flex items-center justify-center h-14 rounded-lg bg-card border border-border px-3 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 text-center"
      >
        <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors leading-tight">
          {displayName}
        </span>
      </Link>
    </motion.div>
  );
};

export default StateCard;
