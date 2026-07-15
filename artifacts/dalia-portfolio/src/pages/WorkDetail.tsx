import { projects } from "@/data/portfolio";
import { useRoute, Link } from "wouter";
import { FadeIn } from "@/components/animations";
import { ArrowLeft, ExternalLink as ExternalLinkIcon } from "lucide-react";
import { NotFound } from "./NotFound";
import { ImageGallery } from "@/components/Lightbox";
import { VideoGallery } from "@/components/VideoGallery";

export function WorkDetail() {
  const [, params] = useRoute("/work/:slug");
  const project = projects.find(p => p.slug === params?.slug);

  if (!project) {
    return <NotFound />;
  }

  return (
    <article className="pt-32 pb-32">
      <div className="px-6 md:px-12 max-w-4xl mx-auto mb-16">
        <FadeIn>
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-12">
            <ArrowLeft className="w-4 h-4" /> Back to Work
          </Link>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">{project.category}</span>
            <span className="w-1 h-1 rounded-full bg-foreground/30" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">{project.organization}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-medium leading-[1.1] mb-8">
            {project.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/70 leading-relaxed text-balance">
            {project.summary}
          </p>
        </FadeIn>
      </div>

      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-20">
        <FadeIn delay={0.2}>
          <div className="aspect-[21/9] bg-muted w-full overflow-hidden">
            <img 
              src={project.coverImage.src} 
              alt={project.coverImage.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </FadeIn>
      </div>

      <div className="px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4 space-y-12">
          <FadeIn>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-8">
              {project.quickFacts.map((fact, i) => (
                <div key={i} className="border-t border-foreground/10 pt-4">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{fact.label}</div>
                  <div className="font-medium">{fact.value}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
        
        <div className="lg:col-span-8 space-y-16">
          <FadeIn>
            <h2 className="text-2xl font-display font-medium mb-4">Context & Objective</h2>
            <p className="text-lg leading-relaxed text-foreground/80 mb-6">{project.context}</p>
            <p className="text-lg leading-relaxed text-foreground/80">{project.objective}</p>
          </FadeIn>

          <FadeIn>
            <h2 className="text-2xl font-display font-medium mb-4">Approach</h2>
            <p className="text-lg leading-relaxed text-foreground/80">{project.approach}</p>
          </FadeIn>

          <FadeIn>
            <h2 className="text-2xl font-display font-medium mb-4">Execution</h2>
            <p className="text-lg leading-relaxed text-foreground/80 mb-10">{project.execution}</p>

            <div className="space-y-14">
              {project.galleries.map((group, gi) => (
                <div key={gi}>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-5">{group.title}</h3>
                  {group.images.length > 0 && <ImageGallery images={group.images} />}
                  {group.videos && group.videos.length > 0 && (
                    <div className={group.images.length > 0 ? 'mt-6' : ''}>
                      <VideoGallery videos={group.videos} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {project.externalLinks && project.externalLinks.length > 0 && (
              <FadeIn>
                <h2 className="text-2xl font-display font-medium mb-6">Links</h2>
                <div className="space-y-4">
                  {project.externalLinks.map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-5 border border-foreground/10 bg-card hover:border-primary/40 hover:bg-secondary/50 transition-all group"
                    >
                      <ExternalLinkIcon className="w-5 h-5 text-primary mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="font-medium text-foreground group-hover:text-primary transition-colors">{link.label}</div>
                        {link.description && (
                          <div className="text-sm text-muted-foreground mt-1 leading-relaxed">{link.description}</div>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </FadeIn>
            )}
          </FadeIn>

          {project.challenge && (
            <FadeIn>
              <h2 className="text-2xl font-display font-medium mb-4">The Challenge</h2>
              <p className="text-lg leading-relaxed text-foreground/80">{project.challenge}</p>
            </FadeIn>
          )}

          <FadeIn>
            <h2 className="text-2xl font-display font-medium mb-4">Results & Impact</h2>
            <ul className="space-y-4">
              {project.results.map((result, i) => (
                <li key={i} className="flex gap-4 text-lg text-foreground/80">
                  <span className="text-primary font-bold block mt-1">→</span>
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn>
            <div className="bg-secondary p-8 md:p-12">
              <h2 className="text-xl font-display font-medium mb-4">Reflection</h2>
              <p className="text-lg leading-relaxed italic text-foreground/90">"{project.reflection}"</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </article>
  );
}
