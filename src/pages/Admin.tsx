import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Check, X, Star, LogOut, Image as ImageIcon, ListChecks, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";
import AdminGalleryUpload from "@/components/AdminGalleryUpload";

type Suggestion = {
  id: string;
  state_slug: string;
  category: string;
  title: string;
  description: string | null;
  status: string;
  upvote_count: number;
  featured: boolean;
  created_at: string;
};

const categoryLabels: Record<string, string> = {
  place: "🏛 Place",
  activity: "🎯 Activity",
  food: "🍲 Food",
  collab: "🤝 Collab",
  event: "🎉 Event",
  safety_tip: "🛡 Safety Tip",
};

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "suggestions", label: "Suggestions", icon: ListChecks },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
];

const Admin = () => {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState("overview");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0 });

  // Guard: verify admin role server-side
  useEffect(() => {
    const verify = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { navigate("/auth"); return; }

      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .single();

      if (!data) { navigate("/"); return; }
      setChecking(false);
    };
    verify();
  }, [navigate]);

  useEffect(() => {
    if (!checking) fetchSuggestions();
  }, [checking, statusFilter]);

  const fetchSuggestions = async () => {
    const { data } = await supabase
      .from("suggestions")
      .select("*")
      .eq("status", statusFilter)
      .order("created_at", { ascending: false });

    setSuggestions((data as Suggestion[]) || []);

    // Stats
    const [total, pending, approved] = await Promise.all([
      supabase.from("suggestions").select("id", { count: "exact", head: true }),
      supabase.from("suggestions").select("id", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("suggestions").select("id", { count: "exact", head: true }).eq("status", "approved"),
    ]);
    setStats({
      total: total.count || 0,
      pending: pending.count || 0,
      approved: approved.count || 0,
    });
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("suggestions").update({ status }).eq("id", id);
    if (error) { toast.error("Update failed"); return; }
    toast.success(`Suggestion ${status}`);
    setSuggestions((prev) => prev.filter((s) => s.id !== id));
    setStats((prev) => ({
      ...prev,
      pending: status === "approved" || status === "rejected" ? prev.pending - 1 : prev.pending,
      approved: status === "approved" ? prev.approved + 1 : prev.approved,
    }));
  };

  const toggleFeatured = async (id: string, current: boolean) => {
    await supabase.from("suggestions").update({ featured: !current }).eq("id", id);
    setSuggestions((prev) => prev.map((s) => s.id === id ? { ...s, featured: !current } : s));
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground text-sm">
        Verifying access…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border h-14 flex items-center px-6 justify-between">
        <span className="font-display font-bold text-foreground gradient-text">Admin Panel</span>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="pt-14 flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-52 shrink-0 border-r border-border pt-6 hidden sm:flex flex-col gap-1 px-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors w-full text-left ${
                tab === t.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
              {t.id === "suggestions" && stats.pending > 0 && (
                <span className="ml-auto text-xs bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 font-bold">
                  {stats.pending}
                </span>
              )}
            </button>
          ))}
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Mobile tabs */}
          <div className="flex gap-2 mb-6 sm:hidden flex-wrap">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                  tab === t.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Overview */}
          {tab === "overview" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-2xl font-display font-bold text-foreground mb-6">Overview</h1>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Total Suggestions", value: stats.total, color: "text-foreground" },
                  { label: "Pending Review", value: stats.pending, color: "text-yellow-500" },
                  { label: "Approved", value: stats.approved, color: "text-green-500" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl bg-card border border-border p-6">
                    <p className="text-sm text-muted-foreground mb-1">{s.label}</p>
                    <p className={`text-4xl font-display font-bold ${s.color}`}>{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-card border border-border p-6">
                <p className="text-sm text-muted-foreground">
                  Use the <strong className="text-foreground">Suggestions</strong> tab to approve or reject fan submissions, and the <strong className="text-foreground">Gallery</strong> tab to upload photos per state.
                </p>
              </div>
            </motion.div>
          )}

          {/* Suggestions */}
          {tab === "suggestions" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-2xl font-display font-bold text-foreground mb-4">Suggestions</h1>
              {/* Status filter */}
              <div className="flex gap-2 mb-5 flex-wrap">
                {["pending", "approved", "rejected"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                      statusFilter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {suggestions.length === 0 ? (
                <p className="text-muted-foreground text-sm py-12 text-center">No {statusFilter} suggestions.</p>
              ) : (
                <div className="space-y-3">
                  {suggestions.map((s) => (
                    <div key={s.id} className="rounded-xl bg-card border border-border p-4 flex flex-col sm:flex-row sm:items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground">
                            {categoryLabels[s.category] || s.category}
                          </span>
                          <span className="text-xs text-muted-foreground">📍 {s.state_slug}</span>
                          <span className="text-xs text-muted-foreground">👍 {s.upvote_count}</span>
                          {s.featured && <span className="text-xs text-secondary">⭐ Featured</span>}
                        </div>
                        <p className="text-sm font-semibold text-foreground">{s.title}</p>
                        {s.description && <p className="text-xs text-muted-foreground mt-1">{s.description}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {statusFilter !== "approved" && (
                          <button
                            onClick={() => updateStatus(s.id, "approved")}
                            className="w-8 h-8 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 flex items-center justify-center transition-colors"
                            title="Approve"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        {statusFilter !== "rejected" && (
                          <button
                            onClick={() => updateStatus(s.id, "rejected")}
                            className="w-8 h-8 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 flex items-center justify-center transition-colors"
                            title="Reject"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => toggleFeatured(s.id, s.featured)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            s.featured ? "bg-yellow-500/20 text-yellow-500" : "bg-muted text-muted-foreground hover:text-yellow-500"
                          }`}
                          title="Toggle featured"
                        >
                          <Star className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Gallery */}
          {tab === "gallery" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-2xl font-display font-bold text-foreground mb-6">Gallery Upload</h1>
              <div className="max-w-xl">
                <AdminGalleryUpload />
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
