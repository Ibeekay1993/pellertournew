import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";
import type { Tables } from "@/integrations/supabase/types";

const categoryLabels: Record<string, string> = {
  place: "🏛 Place",
  activity: "🎯 Activity",
  food: "🍲 Food",
  collab: "🤝 Collab",
  event: "🎉 Event",
  safety_tip: "🛡 Safety Tip",
};

// Track votes in localStorage for anonymous users
const getLocalVotes = (): Set<string> => {
  try {
    const stored = localStorage.getItem("peller_votes");
    return new Set(stored ? JSON.parse(stored) : []);
  } catch {
    return new Set();
  }
};

const saveLocalVotes = (votes: Set<string>) => {
  localStorage.setItem("peller_votes", JSON.stringify([...votes]));
};

const SuggestionList = ({ stateSlug }: { stateSlug: string }) => {
  const [suggestions, setSuggestions] = useState<Tables<"suggestions">[]>([]);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    setVotedIds(getLocalVotes());
  }, []);

  const fetchData = async () => {
    const { data } = await supabase
      .from("suggestions")
      .select("*")
      .eq("state_slug", stateSlug)
      .eq("status", "approved")
      .order("upvote_count", { ascending: false });

    setSuggestions(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [stateSlug]);

  const toggleVote = async (suggestionId: string) => {
    const hasVoted = votedIds.has(suggestionId);

    if (hasVoted) {
      // Remove vote
      const { error } = await supabase
        .from("votes")
        .delete()
        .eq("suggestion_id", suggestionId)
        .is("user_id", null);

      if (!error) {
        const next = new Set(votedIds);
        next.delete(suggestionId);
        setVotedIds(next);
        saveLocalVotes(next);
        setSuggestions((prev) =>
          prev.map((s) => (s.id === suggestionId ? { ...s, upvote_count: s.upvote_count - 1 } : s))
        );
      }
    } else {
      // Add vote
      const { error } = await supabase
        .from("votes")
        .insert({ suggestion_id: suggestionId, user_id: null });

      if (!error) {
        const next = new Set(votedIds).add(suggestionId);
        setVotedIds(next);
        saveLocalVotes(next);
        setSuggestions((prev) =>
          prev.map((s) => (s.id === suggestionId ? { ...s, upvote_count: s.upvote_count + 1 } : s))
        );
      } else {
        toast.error("Could not record vote");
      }
    }
  };

  const filtered = filter
    ? suggestions.filter((s) => s.category === filter)
    : suggestions;

  if (loading) {
    return <div className="text-center text-muted-foreground text-sm py-8">Loading suggestions...</div>;
  }

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFilter("")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            !filter ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          All
        </button>
        {Object.entries(categoryLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground text-sm text-center py-8">
          No suggestions yet. Be the first! 🚀
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 rounded-xl bg-card border border-border p-4"
            >
              <button
                onClick={() => toggleVote(s.id)}
                className={`flex flex-col items-center gap-1 shrink-0 pt-0.5 transition-colors ${
                  votedIds.has(s.id) ? "text-primary" : "text-muted-foreground hover:text-primary"
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span className="text-xs font-bold">{s.upvote_count}</span>
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground">
                    {categoryLabels[s.category] || s.category}
                  </span>
                  {s.featured && (
                    <span className="text-xs px-2 py-0.5 rounded-md bg-secondary/20 text-secondary font-medium">
                      ⭐ Featured
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-semibold text-foreground">{s.title}</h4>
                {s.description && (
                  <p className="text-xs text-muted-foreground mt-1">{s.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SuggestionList;
