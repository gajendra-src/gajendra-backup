import type { NextConfig } from "next";
import redirectsConfig from "./redirects.json";

type RedirectRule = {
  source: string;
  destination: string;
  permanent: boolean;
  comment?: string;
};

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Local dev
      { protocol: "http",  hostname: "localhost", port: "1337", pathname: "/uploads/**" },
      // Railway-hosted Strapi (any *.up.railway.app subdomain)
      { protocol: "https", hostname: "*.up.railway.app", pathname: "/uploads/**" },
    ],
    // In dev, bypass Next.js 16's image optimizer entirely. It refuses to
    // proxy localhost (treats loopback as a private-IP security risk), which
    // breaks every Strapi-hosted media reference. In prod the optimizer runs
    // normally against the public Strapi origin.
    unoptimized: process.env.NODE_ENV !== "production",
  },
  async redirects() {
    // In-path canonicalizations (no host check needed). Cross-domain rules
    // for the retiring landmarkworldwide.de live in middleware.ts because
    // they need a Host-header check.
    return (redirectsConfig as RedirectRule[]).map(({ source, destination, permanent }) => ({
      source,
      destination,
      permanent,
    }));
  },
};

export default nextConfig;
