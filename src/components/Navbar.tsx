import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Logo />
        <div className="hidden md:flex items-center gap-6">
          <a href="#features" className="text-sm text-muted-foreground hover:text-primary transition-colors">Features</a>
          <a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</a>
          <Link to="/auth">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link to="/auth?mode=signup">
            <Button size="sm" className="glow-green-sm">Get Started</Button>
          </Link>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden glass border-t border-border/50 p-4 space-y-3">
          <a href="#features" className="block text-sm text-muted-foreground" onClick={() => setOpen(false)}>Features</a>
          <a href="#about" className="block text-sm text-muted-foreground" onClick={() => setOpen(false)}>About</a>
          <Link to="/auth" className="block">
            <Button variant="ghost" size="sm" className="w-full">Log in</Button>
          </Link>
          <Link to="/auth?mode=signup" className="block">
            <Button size="sm" className="w-full glow-green-sm">Get Started</Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
