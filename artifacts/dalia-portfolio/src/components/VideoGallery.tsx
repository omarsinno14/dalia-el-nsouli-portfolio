/**
 * VideoGallery — renders a grid of inline video players.
 * Supports both local HTML5 video files and Google Drive shared links
 * (auto-converted to /preview embed URLs).
 */
export interface GalleryVideo {
  src: string;
  title: string;
  poster?: string;
}

function driveEmbedUrl(src: string): string {
  // Convert any share/view Drive URL → embeddable /preview URL
  const match = src.match(/\/d\/([^/?#]+)/);
  if (match) return `https://drive.google.com/file/d/${match[1]}/preview`;
  return src;
}

function isDriveUrl(src: string): boolean {
  return src.includes('drive.google.com') || src.includes('docs.google.com');
}

export function VideoGallery({ videos }: { videos: GalleryVideo[] }) {
  if (!videos || videos.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {videos.map((v) => (
        <div key={v.src} className="flex flex-col gap-3">
          <div className="bg-muted overflow-hidden aspect-[9/16] sm:aspect-video w-full">
            {isDriveUrl(v.src) ? (
              <iframe
                src={driveEmbedUrl(v.src)}
                className="w-full h-full border-0"
                allow="autoplay"
                allowFullScreen
                title={v.title}
                loading="lazy"
              />
            ) : (
              <video
                src={v.src}
                poster={v.poster}
                controls
                preload="metadata"
                playsInline
                className="w-full h-full object-contain"
                aria-label={v.title}
              >
                Your browser does not support HTML5 video.
              </video>
            )}
          </div>
          {v.title && (
            <p className="text-sm text-foreground/60 uppercase tracking-wider">{v.title}</p>
          )}
        </div>
      ))}
    </div>
  );
}
