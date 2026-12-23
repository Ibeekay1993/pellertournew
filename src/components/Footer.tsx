import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link to="/" className="font-display text-xl font-bold mb-3 inline-block gradient-text">PELLER</Link>
          <p className="text-sm text-muted-foreground">The official digital home for Peller’s content, community, projects and partnerships.</p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-foreground mb-3">Explore</h4>
          <div className="flex flex-col gap-2">
            <Link to="/states" className="text-sm text-muted-foreground hover:text-primary">Nigeria Tour</Link>
            <Link to="/brands" className="text-sm text-muted-foreground hover:text-primary">Brands & Partnerships</Link>
            <Link to="/collaborate" className="text-sm text-muted-foreground hover:text-primary">Creator Collaborations</Link>
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-foreground mb-3">Follow Peller</h4>
          <div className="flex flex-col gap-2">
            <a href="https://www.youtube.com/@Peller08" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary">YouTube</a>
            <a href="https://www.tiktok.com/@realpeller" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary">TikTok</a>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Peller. All rights reserved.</div>
    </div>
  </footer>
);

export default Footer;
