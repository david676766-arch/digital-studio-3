import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  console.warn(
    "\n⚠  NEXT_PUBLIC_SITE_URL is not set — canonical URLs, hreflang, sitemap and social previews will point to http://localhost:3000.\n" +
      "   Set it to your public domain (e.g. https://your-domain.com) before deploying.\n",
  );
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // All photography is stored locally in src/assets/images and optimised by Next.js.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      // English is the primary language
      { source: "/", destination: "/en", permanent: true },
      // URLs from the previous single-language version
      { source: "/work/:slug", destination: "/en/work/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/videos/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
      {
        source: "/og-image.jpg",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
};

export default nextConfig;
