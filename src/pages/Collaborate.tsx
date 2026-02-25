import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { states } from "@/data/states";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const categories = [
  "Streamer", "Comedian", "Musician", "Influencer", "Brand", "Event Host", "Content Creator", "Other",
];

const Collaborate = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    creatorName: "",
    state: "",
    city: "",
    category: "",
    tiktok: "",
    instagram: "",
    youtube: "",
    phone: "",
    email: "",
    audienceSize: "",
    bio: "",
    whyCollab: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { error } = await supabase.from('collaborations').insert({
        full_name: formData.fullName,
        creator_name: formData.creatorName,
        state: formData.state,
        city: formData.city,
        category: formData.category,
        tiktok: formData.tiktok,
        instagram: formData.instagram,
        youtube: formData.youtube,
        phone: formData.phone,
        email: formData.email,
        audience_size: formData.audienceSize,
        bio: formData.bio,
        why_collab: formData.whyCollab,
    });

    setIsSubmitting(false);

    if (error) {
        console.error('Error submitting collaboration:', error);
        toast.error(`Submission failed: ${error.message}`);
    } else {
        toast.success("Application submitted! We'll be in touch soon. 🎉");
        setFormData({
          fullName: "", creatorName: "", state: "", city: "", category: "",
          tiktok: "", instagram: "", youtube: "", phone: "", email: "",
          audienceSize: "", bio: "", whyCollab: "",
        });
    }
  };

  const inputClass =
    "w-full rounded-xl bg-muted border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all";
  const labelClass = "block text-sm font-medium text-foreground mb-1.5";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-2">
              <span className="gradient-text">Collaborate</span> with Peller
            </h1>
            <p className="text-muted-foreground mb-10">
              Streamers, comedians, musicians, influencers — fill out this form to apply for a collaboration when Peller visits your state.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input name="fullName" value={formData.fullName} onChange={handleChange} required className={inputClass} placeholder="Your full name" />
              </div>
              <div>
                <label className={labelClass}>Creator / Brand Name *</label>
                <input name="creatorName" value={formData.creatorName} onChange={handleChange} required className={inputClass} placeholder="Your brand name" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>State *</label>
                <select name="state" value={formData.state} onChange={handleChange} required className={inputClass}>
                  <option value="">Select state</option>
                  {states.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>City *</label>
                <input name="city" value={formData.city} onChange={handleChange} required className={inputClass} placeholder="Your city" />
              </div>
            </div>

            <div>
              <label className={labelClass}>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required className={inputClass}>
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>TikTok URL *</label>
                <input name="tiktok" value={formData.tiktok} onChange={handleChange} required className={inputClass} placeholder="https://tiktok.com/@..." />
              </div>
              <div>
                <label className={labelClass}>Instagram URL *</label>
                <input name="instagram" value={formData.instagram} onChange={handleChange} required className={inputClass} placeholder="https://instagram.com/..." />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>YouTube URL</label>
                <input name="youtube" value={formData.youtube} onChange={handleChange} className={inputClass} placeholder="https://youtube.com/@..." />
              </div>
              <div>
                <label className={labelClass}>Audience Size *</label>
                <input name="audienceSize" value={formData.audienceSize} onChange={handleChange} required className={inputClass} placeholder="e.g. 50k" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Phone *</label>
                <input name="phone" type="tel" value={formData.phone} onChange={handleChange} required className={inputClass} placeholder="+234..." />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder="you@email.com" />
              </div>
            </div>

            <div>
              <label className={labelClass}>Short Bio *</label>
              <textarea name="bio" value={formData.bio} onChange={handleChange} required className={inputClass} rows={3} placeholder="Tell us about yourself..." />
            </div>

            <div>
              <label className={labelClass}>Why do you want to collaborate? *</label>
              <textarea name="whyCollab" value={formData.whyCollab} onChange={handleChange} required className={inputClass} rows={3} placeholder="What makes this collab a great idea?" />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-base hover:opacity-90 transition-opacity box-glow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </motion.form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Collaborate;
