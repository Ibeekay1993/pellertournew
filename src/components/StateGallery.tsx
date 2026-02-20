import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ImageIcon } from "lucide-react";

interface GalleryImage {
  id: string;
  image_url: string;
  caption: string | null;
  tag: string | null;
  created_at: string;
}

const StateGallery = ({ stateSlug }: { stateSlug: string }) => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("gallery_images")
        .select("id, image_url, caption, tag, created_at")
        .eq("state_slug", stateSlug)
        .order("created_at", { ascending: false });
      setImages(data || []);
      setLoading(false);
    };
    fetch();
  }, [stateSlug]);

  if (loading) {
    return <div className="text-center text-muted-foreground text-sm py-8">Loading gallery...</div>;
  }

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-3">
        <ImageIcon className="w-10 h-10 opacity-30" />
        <p className="text-sm">No photos yet for this state.</p>
      </div>
    );
  }

  return (
    <>
      {/* Masonry grid */}
      <div className="columns-2 sm:columns-3 gap-3 space-y-3">
        {images.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            className="break-inside-avoid cursor-pointer group relative rounded-xl overflow-hidden border border-border"
            onClick={() => setSelected(img)}
          >
            <img
              src={img.image_url}
              alt={img.caption || "Gallery image"}
              className="w-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {(img.caption || img.tag) && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {img.tag && (
                  <span className="text-xs px-1.5 py-0.5 rounded bg-primary/80 text-primary-foreground font-medium">
                    {img.tag}
                  </span>
                )}
                {img.caption && (
                  <p className="text-xs text-white mt-1 line-clamp-2">{img.caption}</p>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelected(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.image_url}
                alt={selected.caption || ""}
                className="w-full rounded-xl object-contain max-h-[80vh]"
              />
              {(selected.caption || selected.tag) && (
                <div className="mt-3 text-center">
                  {selected.tag && (
                    <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary mb-1">
                      {selected.tag}
                    </span>
                  )}
                  {selected.caption && (
                    <p className="text-sm text-white/80">{selected.caption}</p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StateGallery;
