import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { states } from "@/data/states";
import { ChevronDown } from "lucide-react";

interface GalleryImage {
  id: string;
  image_url: string;
  state_slug: string;
}

const HomePhotoGallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState<string>("all");

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      let query = supabase
        .from("gallery_images")
        .select("id, image_url, state_slug")
        .order("created_at", { ascending: false });

      if (selectedState === "all") {
        query = query.limit(8);
      } else {
        query = query.eq("state_slug", selectedState);
      }

      const { data } = await query;
      setImages(data || []);
      setLoading(false);
    };
    fetchImages();
  }, [selectedState]);

  const getStateName = (slug: string) => {
    const state = states.find(s => s.slug === slug);
    return state ? state.name.replace(" State", "") : "";
  }

  return (
    <section className="pt-8 pb-12">
      <div className="container">
        <div className="flex flex-col items-center sm:flex-row sm:justify-between sm:items-center mb-8">
          <div className="text-center sm:text-left">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-2">
              Photo <span className="gradient-text">Gallery</span>
            </h2>
            <p className="text-muted-foreground">
              {selectedState === "all"
                ? "A glimpse of the journey so far."
                : `Images from ${getStateName(selectedState)}.`}
            </p>
          </div>
          <div className="relative mt-4 sm:mt-0">
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="appearance-none cursor-pointer bg-card border border-border rounded-lg pl-4 pr-10 py-2 font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All States</option>
              {states.map((state) => (
                <option key={state.slug} value={state.slug}>
                  {state.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {loading ? (
          <div className="text-center">
            <p>Loading gallery...</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {images.map((image, i) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-square rounded-xl overflow-hidden border border-border"
              >
                <img
                  src={image.image_url}
                  alt={`Gallery image from ${getStateName(image.state_slug)}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-3">
                  <span className="font-semibold text-white text-sm">
                    {getStateName(image.state_slug)}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
         {images.length === 0 && !loading && (
          <div className="text-center bg-card border border-dashed border-border rounded-xl p-12">
            <p className="text-muted-foreground font-medium">No images found for this state yet.</p>
            <p className="text-sm text-muted-foreground/80">Check back later for updates from the tour!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomePhotoGallery;
