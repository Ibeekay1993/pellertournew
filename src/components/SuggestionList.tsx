import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";
import type { Tables } from "@/integrations/supabase/types";
import { getSessionId } from "@/lib/session";

const categoryLabels: Record<string, string> = {
  place: "🏛 Place",
  activity: "🎯 Activity",
  food: "🍲 Food",
  collab: "🤝 Collab",
  event: "🎉 Event",
  safety_tip: "🛡 Safety Tip",
  cultural_highlight: "⭐ Cultural Highlight",
};

const SuggestionList = ({ stateSlug }: { stateSlug: string }) => {
  const [suggestions, setSuggestions] = useState<Tables<"suggestions">[]>([]);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const sessionId = getSessionId();

  const fetchData = async () => {
    const { data } = await supabase
      .from("suggestions")
      .select("*")
      .eq("state_slug", stateSlug)
      .eq("status", "approved")
      .order("upvote_count", { ascending: false });

    setSuggestions(data || []);

    // Fetch this session's votes from the DB
    const { data: myVotes } = await supabase
      .from("votes")
      .select("suggestion_id")
      .eq("session_id", sessionId);

    setVotedIds(new Set((myVotes || []).map((v) => v.suggestion_id)));
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [stateSlug]);

  const toggleVote = async (suggestionId: string) => {
    const hasVoted = votedIds.has(suggestionId);

    if (hasVoted) {
      const { error } = await supabase
        .from("votes")
        .delete()
        .eq("suggestion_id", suggestionId)
        .eq("session_id", sessionId);

      if (!error) {
        setVotedIds((prev) => { const next = new Set(prev); next.delete(suggestionId); return next; });
        setSuggestions((prev) =>
          prev.map((s) => s.id === suggestionId ? { ...s, upvote_count: s.upvote_count - 1 } : s)
        );
      }
    } else {
      const { error } = await supabase
        .from("votes")
        .insert({ suggestion_id: suggestionId, session_id: sessionId, user_id: null });

      if (error) {
        // unique constraint violation = already voted
        toast("You already voted for this! 👍");
        return;
      }
      setVotedIds((prev) => new Set(prev).add(suggestionId));
      setSuggestions((prev) =>
        prev.map((s) => s.id === suggestionId ? { ...s, upvote_count: s.upvote_count + 1 } : s)
      );
    }
  };

  const filtered = filter ? suggestions.filter((s) => s.category === filter) : suggestions;

  if (loading) {
    return <div className="text-center text-muted-foreground text-sm py-8">Loading suggestions...</div>;
  }

  return (
    <div>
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
        <p className="text-muted-foreground text-sm text-center py-8">No suggestions yet. Be the first! 🚀</p>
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
