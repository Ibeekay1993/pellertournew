import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { states } from "@/data/states";

interface GalleryImage {
  id: string;
  image_url: string;
  state_slug: string;
}

// Function to shuffle an array
const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex !== 0) {

    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}

const GalleryPreviewCarousel = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      const { data } = await supabase
        .from("gallery_images")
        .select("id, image_url, state_slug")
        .order("created_at", { ascending: false })
        .limit(20);

      if (data) {
        const shuffled = shuffleArray(data);
        setImages(shuffled.slice(0, 4));
      }
      setLoading(false);
    };
    fetchImages();
  }, []);

  const getStateName = (slug: string) => {
    const state = states.find(s => s.slug === slug);
    return state ? state.name.replace(" State", "") : "";
  }

  if (loading) {
    return (
        <section className="pb-12 pt-4">
            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-24 md:h-32 rounded-xl bg-card border border-border animate-pulse"></div>
                    ))}
                </div>
            </div>
        </section>
    )
  }

  if (images.length === 0) {
      return null;
  }

  return (
    <section className="pb-12 pt-4">
        <div className="container">
             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
                {images.map((image, i) => (
                <motion.div
                    key={image.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="group relative h-24 md:h-32 rounded-xl overflow-hidden border border-border"
                >
                    <img
                    src={image.image_url}
                    alt={`Gallery image from ${getStateName(image.state_slug)}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-2 md:p-3">
                    <span className="font-semibold text-white text-xs md:text-sm">
                        {getStateName(image.state_slug)}
                    </span>
                    </div>
                </motion.div>
                ))}
            </motion.div>
      </div>
    </section>
  );
};

export default GalleryPreviewCarousel;
