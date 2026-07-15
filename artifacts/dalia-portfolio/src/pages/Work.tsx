import { projects, contentPortfolio } from "@/data/portfolio";
import { Link } from "wouter";
import { FadeIn } from "@/components/animations";
import { ArrowRight } from "lucide-react";
import { ImageGallery } from "@/components/Lightbox";
import { VideoGallery } from "@/components/VideoGallery";

export function Work() {
  return (
    <div className="pt-32 pb-20">
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20">
        <FadeIn>
          <h1 className="text-5xl md:text-7xl font-display font-medium mb-6">Selected Work</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A collection of brand identities, campaign strategies, and content systems designed to build connection.
          </p>
        </FadeIn>
      </section>

      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32 space-y-32">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={0.1} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className={`lg:col-span-7 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
              <Link href={`/work/${project.slug}`}>
                <div className="relative aspect-[4/3] overflow-hidden bg-muted group cursor-pointer border border-foreground/5">
                  <img 
                    src={project.coverImage.src} 
                    alt={project.coverImage.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Link>
            </div>
            <div className={`lg:col-span-5 space-y-6 ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-primary uppercase tracking-wider">{project.category}</span>
                <span className="w-1 h-1 rounded-full bg-foreground/30" />
                <span className="text-xs text-muted-foreground">{project.organization}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-medium">
                <Link href={`/work/${project.slug}`} className="hover:text-primary transition-colors">
                  {project.title}
                </Link>
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 bg-secondary text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-6">
                <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-2 font-medium hover:text-primary transition-colors border-b border-foreground hover:border-primary pb-1">
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </FadeIn>
        ))}
      </section>

      <section className="px-6 md:px-12 max-w-7xl mx-auto bg-card border border-card-border p-12 md:p-20">
        <FadeIn>
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-medium mb-4">Content Portfolio</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Smaller pieces, distinct moments, and ongoing systems. Real work that contributes to the larger picture.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {contentPortfolio.map((item, i) => (
              <div key={i} className="space-y-6">
                <div>
                  <h3 className="text-xl font-display font-medium mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
                <div className="space-y-8">
                  {item.galleries.map((group, gi) => (
                    <div key={gi} className="space-y-4">
                      {item.galleries.length > 1 && (
                        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">{group.title}</h4>
                      )}
                      {group.images.length > 0 && (
                        <ImageGallery images={group.images} className="grid grid-cols-3 gap-3" itemClassName="aspect-square" />
                      )}
                      {group.videos && group.videos.length > 0 && (
                        <VideoGallery videos={group.videos} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
