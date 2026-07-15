import { Link } from "wouter";
import { contactLinks } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-5xl font-display font-medium mb-6">Let's build something.</h2>
          <div className="flex gap-4">
            <Link href="/contact" className="inline-flex h-12 items-center justify-center bg-primary text-white px-8 font-medium hover:bg-primary/90 transition-colors">
              Get in Touch
            </Link>
          </div>
        </div>
        <div className="flex flex-col md:items-end justify-between gap-12">
          <div className="flex flex-col md:text-right gap-2">
            <p className="font-medium text-lg">Contact</p>
            {contactLinks.map(link => (
              <span key={link.label} className="text-muted-foreground">
                {link.label}: {link.value}
              </span>
            ))}
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/work" className="hover:text-background transition-colors">Work</Link>
            <Link href="/about" className="hover:text-background transition-colors">About</Link>
            <Link href="/resume" className="hover:text-background transition-colors">Capabilities</Link>
            <span>&copy; {new Date().getFullYear()} Dalia El Nsouli</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
