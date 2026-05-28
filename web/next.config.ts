import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Local dev
      { protocol: "http",  hostname: "localhost", port: "1337", pathname: "/uploads/**" },
      // Railway-hosted Strapi (any *.up.railway.app subdomain)
      { protocol: "https", hostname: "*.up.railway.app", pathname: "/uploads/**" },
    ],
  },
};

export default nextConfig;
