import type { Metadata } from "next";
import "./globals.css";

// Adobe Fonts (Typekit) kit ID for Objektiv MK3.
// Pulled from the live landmarkworldwide.com — same kit, same fonts, same
// licensed weights. Per Typekit terms Landmark's kit covers their own
// rebuilt site.
const ADOBE_FONTS_KIT_ID = "nmt4whr";

export const metadata: Metadata = {
  title: "Landmark Worldwide",
  description: "Personal & Professional Development — 3.5M+ graduates worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning on both <html> and <body>: the cloned
    // landmarkworldwide.com markup (rendered on the English homepage via
    // dangerouslySetInnerHTML) ships inline scripts that mutate body
    // style after load (sets `--offseted-top-margin`, `--banner-height`,
    // `--header-height` custom properties). Those mutations would
    // otherwise produce hydration warnings on every page load.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Adobe Fonts — Objektiv MK3 */}
        <link rel="stylesheet" href={`https://use.typekit.net/${ADOBE_FONTS_KIT_ID}.css`} />
      </head>
      <body
        className="min-h-full flex flex-col bg-white text-brand-ink"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
