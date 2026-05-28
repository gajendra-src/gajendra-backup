import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.video-embed" }>;

export function VideoEmbed({ block }: { block: Block }) {
  const aspect = block.aspect_ratio === "4:3" ? "aspect-[4/3]" : block.aspect_ratio === "1:1" ? "aspect-square" : "aspect-video";
  return (
    <section className="py-16 bg-white">
      <Container>
        <div className={`${aspect} rounded-lg overflow-hidden bg-brand-navy flex items-center justify-center text-white`}>
          <div className="text-center">
            <div className="text-4xl mb-2">▶</div>
            <p className="text-sm opacity-80">Wistia video {block.video?.wistia_id ?? ""}</p>
            <p className="text-xs opacity-60 mt-1">(Demo placeholder)</p>
          </div>
        </div>
        {block.caption && (
          <p className="text-sm text-brand-muted text-center mt-3 italic">{block.caption}</p>
        )}
      </Container>
    </section>
  );
}
