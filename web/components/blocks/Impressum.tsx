import { Container } from "@/components/ui/Container";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.impressum" }>;

type RichNode = {
  type: string;
  children: { text?: string }[];
};

// German-locale labels. When the model expands to non-DE German-speaking locales,
// surface a labels map by locale instead of hardcoding.
const L = {
  heading: "Impressum",
  contact: "Kontakt",
  phone: "Telefon",
  email: "E-Mail",
  register: "Handelsregister",
  registerCourt: "Registergericht",
  vatId: "USt-IdNr.",
  directors: "Geschäftsführer",
  responsible: "Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV",
  effective: "Stand",
};

export function Impressum({ block }: { block: Block }) {
  const i = block.impressum;
  if (!i) {
    return (
      <section className="py-12 bg-white">
        <Container size="narrow">
          <p className="text-brand-muted italic">Impressum entry not configured for this locale.</p>
        </Container>
      </section>
    );
  }

  const directors = Array.isArray(i.managing_directors) ? i.managing_directors : [];
  const additional = (i.additional_disclosure as RichNode[]) ?? [];

  return (
    <section className="py-12 bg-white">
      <Container size="narrow">
        <h1 className="text-3xl text-brand-navy mb-8 pb-4 border-b border-brand-stone">
          {block.heading_override ?? L.heading}
        </h1>

        <dl className="space-y-6 text-brand-ink">
          <div>
            <dt className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-2">
              {L.contact}
            </dt>
            <dd className="leading-relaxed">
              <div className="font-bold">{i.legal_entity_name}</div>
              <div>{i.street_address_line_1}</div>
              {i.street_address_line_2 && <div>{i.street_address_line_2}</div>}
              <div>
                {i.postal_code} {i.city}
              </div>
            </dd>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {i.phone && (
              <div>
                <dt className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-1">
                  {L.phone}
                </dt>
                <dd>
                  <a href={`tel:${i.phone}`} className="text-brand-navy hover:text-brand-gold">
                    {i.phone}
                  </a>
                </dd>
              </div>
            )}
            {i.email && (
              <div>
                <dt className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-1">
                  {L.email}
                </dt>
                <dd>
                  <a href={`mailto:${i.email}`} className="text-brand-navy hover:text-brand-gold">
                    {i.email}
                  </a>
                </dd>
              </div>
            )}
          </div>

          {(i.commercial_register_number || i.commercial_register_court) && (
            <div>
              <dt className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-1">
                {L.register}
              </dt>
              <dd>
                {i.commercial_register_number}
                {i.commercial_register_court && (
                  <span className="block text-sm text-brand-muted">
                    {L.registerCourt}: {i.commercial_register_court}
                  </span>
                )}
              </dd>
            </div>
          )}

          {i.vat_id && (
            <div>
              <dt className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-1">
                {L.vatId}
              </dt>
              <dd>{i.vat_id}</dd>
            </div>
          )}

          {directors.length > 0 && (
            <div>
              <dt className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-1">
                {L.directors}
              </dt>
              <dd>
                <ul>
                  {directors.map((d, idx) => (
                    <li key={idx}>
                      {d.name}
                      {d.role && <span className="text-brand-muted"> — {d.role}</span>}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}

          {i.responsible_for_content && (
            <div>
              <dt className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-1">
                {L.responsible}
              </dt>
              <dd className="whitespace-pre-line">{i.responsible_for_content}</dd>
            </div>
          )}
        </dl>

        {additional.length > 0 && (
          <div className="mt-10 prose prose-lg max-w-none">
            {additional.map((p, idx) => (
              <p key={idx} className="text-brand-ink leading-relaxed mb-4">
                {p.children?.map((c) => c.text).join("")}
              </p>
            ))}
          </div>
        )}

        {block.show_effective_date && i.effective_date && (
          <p className="mt-10 text-sm text-brand-muted">
            {L.effective}: {new Date(i.effective_date).toLocaleDateString("de-DE")}
          </p>
        )}
      </Container>
    </section>
  );
}
