import { contactLinks, references } from "@/data/portfolio";
import { FadeIn } from "@/components/animations";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <div className="pt-32 pb-32 min-h-[100dvh] flex flex-col">
      <div className="px-6 md:px-12 max-w-5xl mx-auto w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <div>
            <FadeIn>
              <h1 className="text-5xl md:text-7xl font-display font-medium mb-6">Let's talk.</h1>
              <p className="text-xl text-muted-foreground mb-12">
                Open for new opportunities, collaborations, and conversations about branding and digital marketing.
              </p>
            </FadeIn>

            <div className="space-y-8">
              {contactLinks.map((link, i) => (
                <FadeIn key={link.label} delay={0.1 + (i * 0.1)}>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold uppercase tracking-widest text-primary">{link.label}</span>
                    <a href={link.href} className="text-2xl font-display hover:text-primary transition-colors inline-block w-fit">
                      {link.value}
                    </a>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="bg-secondary/50 p-8 md:p-12 border border-foreground/5 h-fit">
            <FadeIn>
              <h2 className="text-2xl font-display font-medium mb-8">References</h2>
              <div className="space-y-8">
                {references.map((ref, i) => (
                  <div key={i} className="border-l-2 border-primary/20 pl-4 py-1 hover:border-primary transition-colors">
                    <div className="font-medium text-lg">{ref.name}</div>
                    <div className="text-foreground/70 text-sm">{ref.role}</div>
                    <div className="text-muted-foreground text-xs uppercase tracking-wider mt-1">{ref.organization}</div>
                    <div className="mt-2 space-y-1">
                      {ref.email && (
                        <a href={`mailto:${ref.email}`} className="block text-sm text-primary hover:underline">
                          {ref.email}
                        </a>
                      )}
                      {ref.phone && (
                        <a href={`tel:${ref.phone.replace(/\s/g, '')}`} className="block text-sm text-foreground/60 hover:text-foreground transition-colors">
                          {ref.phone}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </div>
  );
}
