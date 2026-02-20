import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { states } from "@/data/states";

const TAGS = ["culture", "food", "event", "nightlife", "nature", "landmark"];

const AdminGalleryUpload = () => {
  const [stateSlug, setStateSlug] = useState("");
  const [caption, setCaption] = useState("");
  const [tag, setTag] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    setFiles(selected);
    setPreviews(selected.map((f) => URL.createObjectURL(f)));
  };

  const removeFile = (i: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== i));
    setPreviews((prev) => prev.filter((_, idx) => idx !== i));
  };

  const handleUpload = async () => {
    if (!stateSlug || files.length === 0) {
      toast.error("Select a state and at least one photo.");
      return;
    }
    setUploading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { toast.error("Not authenticated"); setUploading(false); return; }

    for (const file of files) {
      const ext = file.name.split(".").pop();
      const path = `${stateSlug}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("gallery")
        .upload(path, file, { upsert: false });

      if (uploadError) {
        toast.error(`Upload failed: ${uploadError.message}`);
        continue;
      }

      const { data: urlData } = supabase.storage.from("gallery").getPublicUrl(path);

      await supabase.from("gallery_images").insert({
        state_slug: stateSlug,
        image_url: urlData.publicUrl,
        caption: caption.trim() || null,
        tag: tag || null,
        uploaded_by: user.id,
      });
    }

    toast.success(`${files.length} photo(s) uploaded!`);
    setFiles([]);
    setPreviews([]);
    setCaption("");
    setTag("");
    setUploading(false);
  };

  const inputClass =
    "w-full rounded-xl bg-muted border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all";

  return (
    <div className="rounded-2xl bg-card border border-border p-6 space-y-5">
      <h2 className="font-display font-bold text-foreground text-lg flex items-center gap-2">
        <ImageIcon className="w-5 h-5 text-primary" /> Upload Gallery Photos
      </h2>

      <div>
        <label className="block text-xs font-medium text-muted-foreground mb-1.5">State</label>
        <select value={stateSlug} onChange={(e) => setStateSlug(e.target.value)} className={inputClass}>
          <option value="">Select state</option>
          {states.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-muted-foreground mb-1.5">Tag</label>
        <select value={tag} onChange={(e) => setTag(e.target.value)} className={inputClass}>
          <option value="">No tag</option>
          {TAGS.map((t) => (
            <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-muted-foreground mb-1.5">Caption (applies to all)</label>
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className={inputClass}
          placeholder="Optional caption…"
          maxLength={200}
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-muted-foreground mb-1.5">Photos</label>
        <label className="flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed border-border hover:border-primary/50 cursor-pointer bg-muted/30 transition-colors">
          <Upload className="w-6 h-6 text-muted-foreground mb-2" />
          <span className="text-xs text-muted-foreground">Click to select photos (multiple allowed)</span>
          <input type="file" accept="image/*" multiple className="hidden" onChange={handleFileChange} />
        </label>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {previews.map((src, i) => (
            <div key={i} className="relative rounded-lg overflow-hidden aspect-square bg-muted">
              <img src={src} className="w-full h-full object-cover" />
              <button
                onClick={() => removeFile(i)}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={uploading || files.length === 0 || !stateSlug}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
      >
        <Upload className="w-4 h-4" />
        {uploading ? "Uploading…" : `Upload ${files.length > 0 ? files.length : ""} Photo${files.length !== 1 ? "s" : ""}`}
      </button>
    </div>
  );
};

export default AdminGalleryUpload;
