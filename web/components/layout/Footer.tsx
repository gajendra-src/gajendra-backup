import { Container } from "@/components/ui/Container";
import type { Locale } from "@/lib/locales";
import type { SiteNavigationEntry } from "@/lib/strapi";

export function Footer({
  locale,
  nav,
}: {
  locale: Locale;
  nav: SiteNavigationEntry | null;
}) {
  if (!nav) return null;
  return (
    <footer className="mt-24 bg-brand-navy text-white">
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="font-serif text-2xl font-semibold tracking-tight mb-2">
              LANDMARK<span className="text-brand-gold">.</span>
            </div>
            <div className="font-serif text-xs uppercase tracking-[0.2em] text-white/60 mb-6">
              Worldwide
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Since 1991. 3.5 million graduates. 90+ countries.
            </p>
            {nav.regional_phone && (
              <p className="text-sm text-white/70 mt-4">
                <span className="text-brand-gold">▸</span> {nav.regional_phone}
              </p>
            )}
          </div>

          {nav.footer_columns?.map((col, i) => (
            <div key={i}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold mb-4">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links?.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href.startsWith("http") ? link.href : `/${locale}${link.href}`}
                      className="text-sm text-white/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <div className="flex items-center gap-6">
            <span>{nav.copyright_text}</span>
            <div className="hidden sm:flex items-center gap-4">
              {nav.footer_legal_links?.map((l, i) => (
                <a key={i} href="#" className="hover:text-white">{l.label}</a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {nav.social_links?.map((s, i) => (
              <a key={i} href={s.external_url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
