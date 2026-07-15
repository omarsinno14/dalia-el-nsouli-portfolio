/**
 * VideoGallery — renders a grid of inline HTML5 video players with controls.
 * Videos are lazy-loaded (preload="metadata") for fast page load.
 */
export interface GalleryVideo {
  src: string;
  title: string;
  poster?: string;
}

export function VideoGallery({ videos }: { videos: GalleryVideo[] }) {
  if (!videos || videos.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {videos.map((v) => (
        <div key={v.src} className="flex flex-col gap-3">
          <div className="bg-muted overflow-hidden aspect-[9/16] sm:aspect-video w-full">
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
          </div>
          {v.title && (
            <p className="text-sm text-foreground/60 uppercase tracking-wider">{v.title}</p>
          )}
        </div>
      ))}
    </div>
  );
}
