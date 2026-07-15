import { candidate } from "@/data/portfolio";
import { FadeIn } from "@/components/animations";

export function About() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <div className="max-w-sm mx-auto lg:mx-0 overflow-hidden bg-muted relative">
            <img 
              src={candidate.photo.src} 
              alt={candidate.photo.alt}
              className="w-full h-auto object-contain grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </FadeIn>
        
        <div className="space-y-8">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-display font-medium mb-8">My Story</h1>
          </FadeIn>
          
          {candidate.aboutStory.map((paragraph, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                {paragraph}
              </p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-foreground text-background py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-primary font-medium text-sm tracking-widest uppercase mb-8">Marketing Philosophy</h2>
            <p className="text-2xl md:text-4xl font-display font-medium leading-snug text-balance">
              "{candidate.philosophy}"
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pt-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-medium mb-6">The Studio Era</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {candidate.paintingNote}
              </p>
            </div>
          </FadeIn>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {candidate.paintingImages.map((img, i) => (
              <FadeIn key={i} delay={Math.min(i * 0.05, 0.5)}>
                <div className="break-inside-avoid relative group overflow-hidden bg-muted">
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
