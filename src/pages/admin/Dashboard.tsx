import { Button } from "@/components/ui/button";
import { ArrowRight, GalleryHorizontal, Mail, MessageSquare, PenSquare, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold font-display mb-2">
        Welcome Back, <span className="gradient-text">Admin!</span>
      </h1>
      <p className="text-muted-foreground mb-8">
        Here is a quick overview of your website is activity.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-xl p-6 col-span-1 md:col-span-2 lg:col-span-3">
          <h2 className="font-bold font-display text-xl mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="/admin/posts">
                <Button variant={"outline"} className="w-full h-24 flex flex-col gap-2">
                    <PenSquare className="w-6 h-6"/>
                    <span>Create Post</span>
                </Button>
            </Link>
            <Link to="/admin/gallery">
                <Button variant={"outline"} className="w-full h-24 flex flex-col gap-2">
                    <GalleryHorizontal className="w-6 h-6"/>
                    <span>Manage Gallery</span>
                </Button>
            </Link>
            <Link to="/admin/collaborations">
                <Button variant={"outline"} className="w-full h-24 flex flex-col gap-2">
                    <Mail className="w-6 h-6"/>
                    <span>Review Submissions</span>
                </Button>
            </Link>
            <Link to="/admin/users">
                <Button variant={"outline"} className="w-full h-24 flex flex-col gap-2">
                    <UserPlus className="w-6 h-6"/>
                    <span>Create User</span>
                </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
