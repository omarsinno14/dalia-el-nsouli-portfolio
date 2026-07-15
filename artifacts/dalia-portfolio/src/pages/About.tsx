import { candidate } from "@/data/portfolio";
import { FadeIn } from "@/components/animations";

// Predefined scatter positions for 13 paintings.
// Each entry: [left%, top%, widthPx, rotateDeg]
// Arranged in 3 loose clusters across a wide canvas.
const SCATTER: [string, string, string, number][] = [
  // Left cluster
  ["0%",    "10%",  "260px",  -2],
  ["4%",    "46%",  "220px",   1],
  ["16%",   "24%",  "200px",  -1],
  // Centre-left
  ["30%",   "4%",   "280px",   2],
  ["28%",   "48%",  "250px",  -3],
  ["38%",   "30%",  "200px",   1],
  // Centre-right
  ["50%",   "8%",   "240px",  -1],
  ["52%",   "44%",  "270px",   2],
  ["60%",   "22%",  "210px",  -2],
  // Right cluster
  ["72%",   "6%",   "255px",   1],
  ["70%",   "46%",  "230px",  -1],
  ["82%",   "26%",  "200px",   3],
  ["76%",   "58%",  "220px",  -2],
];

export function About() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">

      {/* ── Hero: photo + story ──────────────────────────────────────── */}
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

      {/* ── Marketing Philosophy + The Art That I Capture ───────────── */}
      <section className="bg-[#f5f0ea] py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: The Art That I Capture */}
          <FadeIn>
            <div className="space-y-6">
              <div className="aspect-[4/3] bg-muted/60 overflow-hidden border border-foreground/5">
                {/* Upload your two gallery / museum photos and swap these src paths */}
                <div className="w-full h-full flex items-center justify-center text-muted-foreground/40 text-sm italic select-none">
                  Gallery photo — upload to replace
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-medium leading-tight text-foreground/90 uppercase tracking-tight">
                The Art That<br />I Capture
              </h2>
              <div className="aspect-[4/3] bg-muted/60 overflow-hidden border border-foreground/5">
                <div className="w-full h-full flex items-center justify-center text-muted-foreground/40 text-sm italic select-none">
                  Gallery photo — upload to replace
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right: Marketing Philosophy */}
          <FadeIn delay={0.15}>
            <div className="lg:pt-12 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Marketing Philosophy
              </p>
              <p className="text-xl md:text-2xl font-display font-medium leading-snug text-foreground/85">
                "{candidate.philosophy}"
              </p>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* ── Studio Era — scattered moodboard ────────────────────────── */}
      <section className="pt-24 pb-32 px-6 md:px-12 bg-[#f9f6f2]">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-medium mb-6 text-foreground/90">
                The Studio Era
              </h2>
              <p className="text-lg text-foreground/60 leading-relaxed">
                {candidate.paintingNote}
              </p>
            </div>
          </FadeIn>

          {/* Desktop: absolute-positioned scatter */}
          <div
            className="relative hidden lg:block w-full"
            style={{ height: "680px" }}
          >
            {candidate.paintingImages.map((img, i) => {
              const [left, top, width, rotate] = SCATTER[i] ?? ["0%", "0%", "200px", 0];
              return (
                <FadeIn key={i} delay={Math.min(i * 0.06, 0.5)}>
                  <div
                    className="absolute overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 hover:z-10"
                    style={{
                      left,
                      top,
                      width,
                      transform: `rotate(${rotate}deg)`,
                      zIndex: i % 3 === 0 ? 2 : 1,
                    }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover block"
                    />
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* Mobile: 2-column masonry */}
          <div className="lg:hidden columns-2 gap-4 space-y-4">
            {candidate.paintingImages.map((img, i) => (
              <FadeIn key={i} delay={Math.min(i * 0.05, 0.4)}>
                <div className="break-inside-avoid overflow-hidden shadow-sm">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <p className="mt-10 lg:mt-16 text-sm text-foreground/40 italic">
              Selected works, ages 9–17 — where the journey began.
            </p>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}
