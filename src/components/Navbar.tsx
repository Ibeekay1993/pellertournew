
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/states", label: "States" },
    { href: "/gallery", label: "Gallery" },
    { href: "/collaborate", label: "Collaborate" },
    { href: "/about", label: "About" },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background border-b border-border"
      )}
    >
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              d="M26.9283 10.8856C26.9283 10.3297 26.5414 9.84994 25.9961 9.74394C24.4984 9.46794 23.3333 8.21313 23.3333 6.64913C23.3333 5.15072 24.3794 3.96152 25.7997 3.61992C26.4385 3.46952 26.9283 2.90912 26.9283 2.26192V2.26192C26.9283 1.34272 26.0463 0.627515 25.1377 0.903515C20.4143 2.29872 16.3333 6.37973 14.9381 11.1031C14.7731 11.6483 15.2227 12.1823 15.7997 12.1823H19.8333C20.6295 12.1823 21.3333 12.8861 21.3333 13.6823V13.6823C21.3333 14.7427 20.4731 15.6029 19.4127 15.6029H13.6347C13.2539 15.6029 12.9191 15.7891 12.7235 16.0915C11.5343 18.0679 9.53033 19.4631 7.23313 19.7295C6.67713 19.7951 6.22753 20.2447 6.22753 20.8007V20.8007C6.22753 21.3567 6.61433 21.8367 7.15953 21.9427C8.65713 22.2187 9.82233 23.4735 9.82233 25.0375C9.82233 26.5359 8.77633 27.7251 7.35593 28.0667C6.71713 28.2171 6.22753 28.7775 6.22753 29.4247V29.4247C6.22753 30.3439 7.10953 31.0591 8.01833 30.7831C12.7417 29.3879 16.8223 25.3069 18.2175 20.5835C18.3827 20.0383 17.9331 19.5043 17.3559 19.5043H13.3223C12.5263 19.5043 11.8223 18.8005 11.8223 18.0043V18.0043C11.8223 16.9439 12.6823 16.0837 13.7427 16.0837H19.5207C19.9015 16.0837 20.2363 15.8975 20.4319 15.5951C21.6211 13.6187 23.6251 12.2235 25.9223 11.9571C26.4783 11.8915 26.9283 11.4419 26.9283 10.8856V10.8856Z"
              className="fill-primary"
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 1, pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </svg>
          <span className="font-display font-bold text-lg gradient-text">
            Peller Tour
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-md text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {isMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
          >
            <nav className="flex flex-col items-center gap-4 py-4 border-t border-border">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
