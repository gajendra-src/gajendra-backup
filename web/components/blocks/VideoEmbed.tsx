import { Container } from "@/components/ui/Container";
import { ConsentGate } from "@/components/consent/ConsentGate";
import { mediaUrl } from "@/lib/strapi";
import type { Media, PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.video-embed" }>;

const ASPECT_CLASSES: Record<string, string> = {
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "1:1": "aspect-square",
};

// Best-effort vendor label from the iframe URL so the consent placeholder
// shows the right "X requires your consent" copy.
function vendorLabelFromUrl(url: string): string {
  const u = url.toLowerCase();
  if (u.includes("vimeo.com")) return "Vimeo";
  if (u.includes("youtube.com") || u.includes("youtu.be")) return "YouTube";
  if (u.includes("wistia.com") || u.includes("wistia.net")) return "Wistia";
  if (u.includes("raptmedia.com")) return "Rapt Media";
  return "Third-party video";
}

export function VideoEmbed({ block }: { block: Block }) {
  const aspect = ASPECT_CLASSES[block.aspect_ratio] ?? "aspect-video";

  // shared.wistia-video supports three sources (declared as `unknown` on the
  // PageBlock type, so widen the local view explicitly).
  const video = block.video as
    | {
        wistia_id?: string;
        external_url?: string;
        iframe_url?: string;
        title?: string;
        poster_override?: Media;
      }
    | undefined;

  if (!video) return null;

  const posterUrl = mediaUrl(video.poster_override) ?? undefined;

  // iframe URL (Vimeo / YouTube / Wistia public / Rapt) — consent-gated
  if (video.iframe_url) {
    const label = vendorLabelFromUrl(video.iframe_url);
    return (
      <section className="py-16 bg-white">
        <Container>
          <ConsentGate category="embeds" vendorLabel={label}>
            <div className={`${aspect} rounded-lg overflow-hidden bg-brand-navy`}>
              <iframe
                src={video.iframe_url}
                title={video.title ?? `${label} video`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </ConsentGate>
          {block.caption && (
            <p className="text-sm text-brand-muted text-center mt-3 italic">{block.caption}</p>
          )}
        </Container>
      </section>
    );
  }

  // External MP4/WebM — first-party hosting, no consent needed
  if (video.external_url) {
    return (
      <section className="py-16 bg-white">
        <Container>
          <div className={`${aspect} rounded-lg overflow-hidden bg-brand-navy`}>
            <video
              controls
              playsInline
              poster={posterUrl}
              className="w-full h-full object-cover"
              aria-label={video.title ?? "Video"}
            >
              <source src={video.external_url} />
            </video>
          </div>
          {block.caption && (
            <p className="text-sm text-brand-muted text-center mt-3 italic">{block.caption}</p>
          )}
        </Container>
      </section>
    );
  }

  // Wistia hashed ID — Wistia's embed loads from fast.wistia.net (third-party), gate it
  if (video.wistia_id) {
    return (
      <section className="py-16 bg-white">
        <Container>
          <ConsentGate category="embeds" vendorLabel="Wistia">
            <div className={`${aspect} rounded-lg overflow-hidden bg-brand-navy`}>
              <iframe
                src={`https://fast.wistia.net/embed/iframe/${video.wistia_id}`}
                title={video.title ?? "Wistia video"}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </ConsentGate>
          {block.caption && (
            <p className="text-sm text-brand-muted text-center mt-3 italic">{block.caption}</p>
          )}
        </Container>
      </section>
    );
  }

  return null;
}
