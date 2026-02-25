import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { states } from "@/data/states";
import { Upload, Trash2, Image as ImageIcon } from "lucide-react";

interface GalleryImage {
  id: string;
  image_url: string;
  state_slug: string;
}

const AdminGallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  // Upload state
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedState, setSelectedState] = useState<string>(states[0]?.slug || "");

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("gallery_images")
      .select("id, image_url, state_slug")
      .order("created_at", { ascending: false });
    setImages(data || []);
    setLoading(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !selectedState) {
      toast.warning("Please select a file and a state.");
      return;
    }
    setUploading(true);

    const fileExt = selectedFile.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `gallery/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("peller-tour")
      .upload(filePath, selectedFile);

    if (uploadError) {
      toast.error(uploadError.message);
      setUploading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
        .from('peller-tour')
        .getPublicUrl(filePath)

    const { error: dbError } = await supabase
      .from("gallery_images")
      .insert([{ image_url: publicUrl, state_slug: selectedState }]);

    if (dbError) {
      toast.error(dbError.message);
    } else {
      toast.success("Image uploaded successfully!");
      fetchImages(); // Refresh the list
      setSelectedFile(null);
    }
    setUploading(false);
  };

  const handleDelete = async (image: GalleryImage) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this image? This cannot be undone.");
    if (!confirmDelete) return;

    const filePath = `gallery/${image.image_url.split('/').pop()}`;
    
    const { error: storageError } = await supabase.storage.from('peller-tour').remove([filePath])

    if(storageError){
        toast.error(`Storage Error: ${storageError.message}`)
    }

    const { error: dbError } = await supabase
      .from("gallery_images")
      .delete()
      .eq("id", image.id);

    if (dbError) {
      toast.error(dbError.message);
    } else {
      toast.success("Image deleted successfully.");
      fetchImages(); // Refresh list
    }
  }

  return (
    <div className="space-y-8">
      {/* Upload Section */}
      <div className="bg-card border border-border rounded-xl p-6 box-glow">
          <h2 className="font-bold font-display text-xl mb-4">Upload New Image</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input type="file" onChange={handleFileChange} className="col-span-1 md:col-span-1 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"/>
              <select value={selectedState} onChange={e => setSelectedState(e.target.value)} className="col-span-1 md:col-span-1 bg-muted border-border border rounded-lg px-3 py-2">
                  {states.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
              <button onClick={handleUpload} disabled={uploading || !selectedFile} className="col-span-1 md:col-span-1 inline-flex items-center justify-center gap-2 px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold disabled:opacity-50 transition-opacity">
                  {uploading ? "Uploading..." : <><Upload className="w-4 h-4"/> Upload Image</>}
              </button>
          </div>
          {selectedFile && <p className="text-xs mt-3 text-muted-foreground">Selected: {selectedFile.name}</p>}
      </div>

      {/* Gallery Management */}
      <div>
          <h2 className="font-bold font-display text-xl mb-4">Manage Gallery</h2>
          {loading ? <p>Loading images...</p> : (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {images.map(image => (
                      <div key={image.id} className="relative group border border-border rounded-lg overflow-hidden aspect-square">
                         <img src={image.image_url} alt="" className="w-full h-full object-cover"/>
                         <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button onClick={() => handleDelete(image)} className="p-3 rounded-full bg-red-500/80 text-white hover:bg-red-500">
                                  <Trash2 className="w-5 h-5"/>
                              </button>
                         </div>
                         <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-2 py-1 rounded">
                             {states.find(s => s.slug === image.state_slug)?.name.replace(" State", "") || 'N/A'}
                          </div>
                      </div>
                  ))}
              </div>
          )}
          {images.length === 0 && !loading && 
              <div className="text-center border-2 border-dashed border-border rounded-xl p-12">
                  <ImageIcon className="mx-auto w-12 h-12 text-muted-foreground"/>
                  <h3 className="font-bold mt-4">No images in the gallery yet.</h3>
                  <p className="text-sm text-muted-foreground">Use the form above to upload the first one!</p>
              </div>
          }
      </div>
    </div>
  );
};

export default AdminGallery;
