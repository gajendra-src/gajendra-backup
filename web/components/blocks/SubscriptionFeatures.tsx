import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "blocks.subscription-features" }>;

const CURRENCY_SYMBOL: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "C$",
  AUD: "A$",
  NZD: "NZ$",
  INR: "₹",
  SGD: "S$",
  ZAR: "R",
  BRL: "R$",
  HKD: "HK$",
  KES: "KSh",
  TRY: "₺",
  KRW: "₩",
  JPY: "¥",
  THB: "฿",
  MXN: "Mex$",
  DKK: "kr",
  SEK: "kr",
};

const PERIOD_SUFFIX: Record<string, string> = {
  "one-time": "",
  "per-session": "/session",
  "per-month": "/mo",
  "per-year": "/yr",
  package: "",
};

function formatPrice(amount: number, currency: string, period: string, sessionCount?: number) {
  const symbol = CURRENCY_SYMBOL[currency] ?? currency + " ";
  const main = `${symbol}${amount.toLocaleString()}`;
  const suffix = PERIOD_SUFFIX[period] ?? "";
  const sessions = period === "package" && sessionCount ? ` / ${sessionCount} sessions` : "";
  return { main, suffix, sessions };
}

export function SubscriptionFeatures({ block }: { block: Block }) {
  const { main, suffix, sessions } = formatPrice(
    block.pricing.amount,
    block.pricing.currency,
    block.pricing.period,
    block.pricing.package_session_count,
  );

  return (
    <section className="py-20 bg-brand-cream">
      <Container size="narrow">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl text-brand-navy mb-3">{block.heading}</h2>
          {block.intro && (
            <p className="text-brand-muted leading-relaxed mt-3">{block.intro}</p>
          )}
        </div>

        <div className="bg-white border border-brand-stone p-8 md:p-10 max-w-2xl mx-auto">
          <div className="text-center pb-8 border-b border-brand-stone">
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-5xl md:text-6xl font-bold text-brand-navy">{main}</span>
              <span className="text-lg text-brand-muted">{suffix}</span>
            </div>
            {sessions && <div className="text-sm text-brand-muted mt-1">{sessions}</div>}
            {block.pricing.fine_print && (
              <p className="text-xs text-brand-muted mt-3">{block.pricing.fine_print}</p>
            )}
          </div>

          <ul className="py-8 space-y-3">
            {block.features?.map((f) => (
              <li key={f.id} className="flex items-start gap-3">
                <span className="shrink-0 text-brand-gold mt-1">✓</span>
                <span className="text-brand-ink leading-relaxed">{f.text}</span>
              </li>
            ))}
          </ul>

          {block.payment_terms && (
            <p className="text-xs text-brand-muted text-center pb-6">{block.payment_terms}</p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4 border-t border-brand-stone">
            {block.cta && (
              <Button href={block.cta.link.external_url || "#"}>{block.cta.link.label}</Button>
            )}
            {block.secondary_cta && (
              <Button href={block.secondary_cta.link.external_url || "#"} variant="secondary">
                {block.secondary_cta.link.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
