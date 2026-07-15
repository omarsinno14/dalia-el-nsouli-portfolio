import { Link, useRoute } from "wouter";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHome] = useRoute("/");
  const [isWork] = useRoute("/work");
  const [isAbout] = useRoute("/about");
  const [isResume] = useRoute("/resume");
  const [isContact] = useRoute("/contact");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 inset-x-0 z-50 py-6 px-6 md:px-12 transition-all duration-300",
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-foreground/5 py-4" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="font-display font-bold text-xl tracking-tight text-foreground z-50">
          Dalia El Nsouli.
        </Link>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground">
          <Link href="/work" className={cn("hover:text-primary transition-colors", isWork && "text-primary underline underline-offset-4")}>Work</Link>
          <Link href="/about" className={cn("hover:text-primary transition-colors", isAbout && "text-primary underline underline-offset-4")}>About</Link>
          <Link href="/resume" className={cn("hover:text-primary transition-colors", isResume && "text-primary underline underline-offset-4")}>Capabilities</Link>
          <Link href="/contact" className={cn("hover:text-primary transition-colors", isContact && "text-primary underline underline-offset-4")}>Contact</Link>
        </nav>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <nav className="absolute top-0 left-0 w-full h-screen bg-background flex flex-col items-center justify-center gap-8 text-2xl font-display z-40">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/work" onClick={() => setIsMenuOpen(false)}>Work</Link>
            <Link href="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link href="/resume" onClick={() => setIsMenuOpen(false)}>Capabilities</Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
