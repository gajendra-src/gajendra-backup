import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.course-details" }>;

export function CourseDetails({ block }: { block: Block }) {
  return (
    <section className="py-16 bg-brand-cream">
      <Container size="narrow">
        <h2 className="text-3xl text-brand-navy mb-2">{block.heading}</h2>
        <p className="text-lg text-brand-muted mb-8">{block.duration_text}</p>
        {block.daily_schedule && block.daily_schedule.length > 0 && (
          <div className="space-y-4 mb-8">
            {block.daily_schedule.map(day => (
              <div key={day.id} className="flex gap-6 pb-4 border-b border-brand-stone">
                <div className="w-32 font-semibold text-brand-navy">{day.day_label}</div>
                <div className="flex-1">
                  <div className="text-brand-muted">{day.start_time} – {day.end_time}</div>
                  {day.summary && <div className="text-sm mt-1">{day.summary}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
        {block.language_of_instruction && (
          <p className="text-sm text-brand-muted">Language: {block.language_of_instruction}</p>
        )}
      </Container>
    </section>
  );
}
