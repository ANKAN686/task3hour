import { useState } from "react";
import { ChevronDown, Search, Menu, X } from "lucide-react";

const navLinks = [
  { label: "For Shoppers", hasDropdown: true },
  { label: "For Creators", hasDropdown: true },
  { label: "For Brands", hasDropdown: true },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-background/80 backdrop-blur-md border-b border-border/30">
      <a href="/" className="font-display text-2xl font-bold tracking-tight text-foreground">
        curate
      </a>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link.label}
            className="flex items-center gap-1 text-sm font-body text-foreground/80 hover:text-foreground transition-colors"
          >
            {link.label}
            {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-4">
        <button className="text-sm font-body text-foreground/80 hover:text-foreground transition-colors">
          Log In
        </button>
        <button className="text-sm font-body bg-foreground text-background px-5 py-2 rounded-full hover:bg-foreground/90 transition-colors">
          Sign Up
        </button>
        <button className="w-9 h-9 flex items-center justify-center rounded-full border border-border/50 text-foreground/70 hover:text-foreground transition-colors">
          <Search className="w-4 h-4" />
        </button>
      </div>

      <button
        className="md:hidden text-foreground"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 md:hidden">
          {navLinks.map((link) => (
            <button key={link.label} className="text-left text-foreground/80 font-body text-sm">
              {link.label}
            </button>
          ))}
          <div className="flex gap-3 pt-4 border-t border-border">
            <button className="text-sm font-body text-foreground/80">Log In</button>
            <button className="text-sm font-body bg-foreground text-background px-5 py-2 rounded-full">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
