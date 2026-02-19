import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold mb-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="gradient-text">Peller Tour</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Exploring Nigeria, one state at a time. Vote, suggest, and collaborate.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/states" className="text-sm text-muted-foreground hover:text-primary transition-colors">All States</Link>
              <Link to="/collaborate" className="text-sm text-muted-foreground hover:text-primary transition-colors">Collaborate</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Follow Peller</h4>
            <div className="flex flex-col gap-2">
              <a href="https://tiktok.com/@paborpeller" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">TikTok</a>
              <a href="https://instagram.com/paborpeller" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">Instagram</a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Peller Nigeria State Tour. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
