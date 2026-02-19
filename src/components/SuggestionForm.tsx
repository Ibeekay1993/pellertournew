import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { Send } from "lucide-react";

const categories = [
  { value: "place", label: "🏛 Place to Visit" },
  { value: "activity", label: "🎯 Activity to Do" },
  { value: "food", label: "🍲 Local Food" },
  { value: "collab", label: "🤝 Person to Collab With" },
  { value: "event", label: "🎉 Event to Attend" },
  { value: "safety_tip", label: "🛡 Safety Tip" },
];

const SuggestionForm = ({ stateSlug }: { stateSlug: string }) => {
  const { user } = useAuth();
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!user) {
    return (
      <div className="rounded-xl bg-card border border-border p-6 text-center">
        <p className="text-muted-foreground text-sm mb-3">Sign in to submit suggestions</p>
        <Link
          to="/auth"
          className="inline-flex items-center px-4 py-2 rounded-lg bg-primary text-primary-foreground font-display font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !title.trim()) return;

    setSubmitting(true);
    const { error } = await supabase.from("suggestions").insert({
      state_slug: stateSlug,
      user_id: user.id,
      category,
      title: title.trim(),
      description: description.trim() || null,
    });

    if (error) {
      toast.error("Failed to submit. Try again.");
    } else {
      toast.success("Suggestion submitted! It'll appear after review. 🎉");
      setCategory("");
      setTitle("");
      setDescription("");
    }
    setSubmitting(false);
  };

  const inputClass =
    "w-full rounded-xl bg-muted border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all";

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-card border border-border p-6 space-y-4">
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
        className={inputClass}
      >
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        maxLength={100}
        className={inputClass}
        placeholder="Your suggestion title"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={inputClass}
        rows={3}
        maxLength={500}
        placeholder="Add more details (optional)"
      />

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        {submitting ? "Submitting..." : "Submit Suggestion"}
      </button>
    </form>
  );
};

export default SuggestionForm;
