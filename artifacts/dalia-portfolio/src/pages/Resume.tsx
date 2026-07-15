import { capabilities, skillsTools, references } from "@/data/portfolio";
import { FadeIn } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function Resume() {
  const toolsByCategory = skillsTools.reduce((acc, tool) => {
    if (!acc[tool.category]) {
      acc[tool.category] = [];
    }
    acc[tool.category].push(tool.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="pt-32 pb-20 bg-secondary/20 min-h-screen">
      <div className="px-6 md:px-12 max-w-5xl mx-auto">
        <FadeIn>
          <h1 className="text-5xl md:text-7xl font-display font-medium mb-6">Capabilities</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mb-20">
            A breakdown of what I do, how I do it, and the tools I use to bring ideas to life.
          </p>
        </FadeIn>

        <div className="space-y-32">
          {/* Core Capabilities */}
          <section>
            <FadeIn>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-12 border-b border-foreground/10 pb-4">Core Focus Areas</h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {capabilities.map((cap, i) => (
                <FadeIn key={i} delay={i * 0.1} className="space-y-4">
                  <h3 className="text-2xl font-display font-medium">{cap.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {cap.description}
                  </p>
                </FadeIn>
              ))}
            </div>
          </section>

          {/* Tools & Platforms */}
          <section>
            <FadeIn>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-12 border-b border-foreground/10 pb-4">Tools & Platforms</h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {Object.entries(toolsByCategory).map(([category, tools], i) => (
                <FadeIn key={category} delay={i * 0.1}>
                  <h3 className="text-lg font-medium mb-6">{category}</h3>
                  <ul className="space-y-3">
                    {tools.map(tool => (
                      <li key={tool} className="text-foreground/70 text-sm flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary" /> {tool}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              ))}
            </div>
          </section>

          {/* Organizations */}
          <section>
            <FadeIn>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-12 border-b border-foreground/10 pb-4">Organizations & Contexts</h2>
            </FadeIn>
            <div className="flex flex-wrap gap-4">
              <span className="px-6 py-3 border border-foreground/10 bg-card text-foreground font-medium">HAWA Initiative</span>
              <span className="px-6 py-3 border border-foreground/10 bg-card text-foreground font-medium">SSUNS</span>
              <span className="px-6 py-3 border border-foreground/10 bg-card text-foreground font-medium">MCMUN</span>
              <span className="px-6 py-3 border border-foreground/10 bg-card text-foreground font-medium">NMUN</span>
              <span className="px-6 py-3 border border-foreground/10 bg-card text-foreground font-medium">McGill University</span>
              <span className="px-6 py-3 border border-foreground/10 bg-card text-foreground font-medium">Enactus</span>
              <span className="px-6 py-3 border border-foreground/10 bg-card text-foreground font-medium">Radiant Girls</span>
            </div>
          </section>
        </div>

        <FadeIn delay={0.4}>
          <div className="mt-32 p-12 bg-card border border-foreground/5 text-center">
            <h2 className="text-2xl font-display font-medium mb-4">Want to see the work?</h2>
            <p className="text-muted-foreground mb-8">See how these capabilities translate into real campaigns.</p>
            <Link href="/work">
              <Button size="lg" className="rounded-none">View Portfolio</Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
