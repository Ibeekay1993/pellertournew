import { ReactNode, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { LayoutDashboard, ImageIcon, Mail, PenSquare, LogOut, Menu, X } from 'lucide-react';

const AdminLayout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
    toast.info("You have been logged out.");
  };

  const navLinks = [
    { to: "/admin/dashboard", icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard" },
    { to: "/admin/gallery", icon: <ImageIcon className="w-5 h-5" />, label: "Manage Gallery" },
    { to: "/admin/collaborations", icon: <Mail className="w-5 h-5" />, label: "Collaborations" },
    { to: "/admin/posts", icon: <PenSquare className="w-5 h-5" />, label: "Manage Posts" },
  ];

  const handleLinkClick = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <h1 className="text-lg font-bold font-display">
            Admin <span className="gradient-text">Panel</span>
          </h1>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
          {navLinks.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={handleLinkClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`
              }
            >
              {icon}
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-border">
            <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
                <LogOut className="w-5 h-5" />
                Logout
            </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <header className="md:hidden h-16 flex items-center justify-between px-4 border-b border-border bg-card">
          <h1 className="text-lg font-bold font-display">
            Admin <span className="gradient-text">Panel</span>
          </h1>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-foreground">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        {/* Mobile Menu */}
        {isMenuOpen && (
            <nav className="md:hidden bg-card border-b border-border px-4 py-4 space-y-2">
                {navLinks.map(({ to, icon, label }) => (
                    <NavLink
                    key={to}
                    to={to}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                            ? 'bg-primary/10 text-primary'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`
                    }
                    >
                    {icon}
                    {label}
                    </NavLink>
                ))}
                 <div className="px-4 py-4 border-t border-border">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </nav>
        )}

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
