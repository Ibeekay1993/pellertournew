import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

const AdminPosts = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreatePost = async () => {
    if (!title || !content) {
      toast.warning('Please fill out both title and content.');
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.from('posts').insert([{ title, content }]);

    if (error) {
      toast.error(`Error creating post: ${error.message}`);
    } else {
      toast.success('Post created successfully!');
      setTitle('');
      setContent('');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-bold font-display text-xl mb-4">Create New Post</h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-muted border-border border rounded-lg px-3 py-2"
          />
          <div>
            {/* Rich text editor will go here */}
            <textarea
              placeholder="Post content..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-muted border-border border rounded-lg px-3 py-2 h-48"
            />
          </div>
          <button 
            onClick={handleCreatePost}
            disabled={isSubmitting}
            className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold disabled:opacity-50 transition-opacity"
          >
            {isSubmitting ? 'Creating...' : 'Create Post'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPosts;
