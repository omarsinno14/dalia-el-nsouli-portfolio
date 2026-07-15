import { candidate, projects, proofPoints } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { FadeIn, RevealText } from "@/components/animations";
import { ArrowRight } from "lucide-react";

export function Home() {
  const featuredProjects = projects.filter(p => p.featured);

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="max-w-4xl">
          <FadeIn>
            <h2 className="text-primary font-medium text-sm tracking-widest uppercase mb-6">
              {candidate.positioning}
            </h2>
          </FadeIn>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-medium leading-[1.1] mb-8 text-balance text-foreground">
            <RevealText text={candidate.heroStatement} />
          </h1>
          <FadeIn delay={0.3}>
            <div className="flex flex-wrap gap-4 mt-12">
              <Link href="/work">
                <Button size="lg" className="rounded-none">View Projects</Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="rounded-none border-foreground/20">Read My Story</Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Proof Strip */}
      <section className="bg-foreground text-background py-16 px-6 md:px-12 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {proofPoints.map((point, i) => (
            <FadeIn key={point.label} delay={i * 0.1} className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-display font-bold text-primary">{point.value}</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{point.label}</span>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Featured Work */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <FadeIn>
          <div className="flex justify-between items-end mb-16 border-b border-foreground/10 pb-6">
            <h2 className="text-3xl md:text-4xl font-display font-medium">Selected Work</h2>
            <Link href="/work" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 pb-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20">
          {featuredProjects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.1} className="group cursor-pointer">
              <Link href={`/work/${project.slug}`}>
                <div className="relative aspect-[4/3] overflow-hidden bg-muted mb-6">
                  <img 
                    src={project.coverImage.src} 
                    alt={project.coverImage.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{project.category}</span>
                    <span className="text-xs text-muted-foreground">{project.organization}</span>
                  </div>
                  <h3 className="text-2xl font-display font-medium group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-foreground/70">{project.oneLiner}</p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Philosophy snippet */}
      <section className="px-6 md:px-12 py-32 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="text-2xl md:text-4xl font-display font-medium leading-snug text-balance">
              "{candidate.philosophy.split('.')[0]}."
            </p>
            <div className="mt-12">
              <Link href="/about">
                <Button variant="link" className="text-lg">Read more about my approach <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
