import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { states } from "@/data/states";
import { Check, X } from "lucide-react";

interface Collaboration {
    id: number;
    created_at: string;
    full_name: string;
    creator_name: string;
    state: string;
    city: string;
    category: string;
    tiktok: string;
    instagram: string;
    youtube: string | null;
    phone: string;
    email: string;
    audience_size: string;
    bio: string;
    why_collab: string;
    status: string;
}

const AdminCollaborations = () => {
  const [collaborations, setCollaborations] = useState<Collaboration[]>([]);
  const [loadingCollaborations, setLoadingCollaborations] = useState(true);

  useEffect(() => {
    fetchCollaborations();
  }, []);

  const fetchCollaborations = async () => {
    setLoadingCollaborations(true);
    const { data } = await supabase
        .from('collaborations')
        .select('*')
        .order('created_at', { ascending: false });
    setCollaborations(data || []);
    setLoadingCollaborations(false);
  };

  const handleUpdateStatus = async (id: number, status: 'approved' | 'rejected') => {
    const { error } = await supabase
        .from('collaborations')
        .update({ status })
        .eq('id', id);

    if (error) {
        toast.error(`Error updating status: ${error.message}`);
    } else {
        toast.success(`Collaboration ${status}.`);
        fetchCollaborations(); // Refresh list
    }
  };

  return (
    <div>
        <h2 className="font-bold font-display text-xl mb-4">Manage Collaborations</h2>
        {loadingCollaborations ? <p>Loading submissions...</p> : (
            <div className="space-y-4">
                {collaborations.map(collab => (
                    <div key={collab.id} className="bg-card border border-border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-bold">{collab.creator_name} <span className="text-muted-foreground font-normal">({collab.category})</span></p>
                                <p className="text-sm text-muted-foreground">{collab.full_name} - {collab.email} - {collab.phone}</p>
                                <p className="text-sm text-muted-foreground">{states.find(s => s.slug === collab.state)?.name}, {collab.city}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${collab.status === 'pending' ? 'bg-yellow-400/20 text-yellow-500' : collab.status === 'approved' ? 'bg-green-400/20 text-green-500' : 'bg-red-400/20 text-red-500'}`}>
                                    {collab.status}
                                </span>
                                {collab.status === 'pending' && (
                                    <>
                                        <button onClick={() => handleUpdateStatus(collab.id, 'approved')} className="p-2 rounded-full bg-green-500/80 text-white hover:bg-green-500"><Check className="w-4 h-4"/></button>
                                        <button onClick={() => handleUpdateStatus(collab.id, 'rejected')} className="p-2 rounded-full bg-red-500/80 text-white hover:bg-red-500"><X className="w-4 h-4"/></button>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="mt-4 text-sm space-y-2">
                            <p><strong>Bio:</strong> {collab.bio}</p>
                            <p><strong>Reason:</strong> {collab.why_collab}</p>
                            <p><strong>Audience:</strong> {collab.audience_size}</p>
                            <div className="flex gap-4">
                                <a href={collab.tiktok} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">TikTok</a>
                                <a href={collab.instagram} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Instagram</a>
                                {collab.youtube && <a href={collab.youtube} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">YouTube</a>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}
        {collaborations.length === 0 && !loadingCollaborations && 
            <div className="text-center border-2 border-dashed border-border rounded-xl p-12">
                <h3 className="font-bold mt-4">No collaboration requests yet.</h3>
                <p className="text-sm text-muted-foreground">When users apply to collaborate, their submissions will appear here.</p>
            </div>
        }
    </div>
  );
};

export default AdminCollaborations;
