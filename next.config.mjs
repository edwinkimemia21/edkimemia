/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/articles", destination: "/blog", permanent: true },
      { source: "/articles/:slug*", destination: "/blog/:slug*", permanent: true },
      // Daraja callbacks must reach the handler directly — a trailing-slash
      // variant would otherwise 308-redirect the POST away (307 preserves it).
      { source: "/api/mpesa/callback/", destination: "/api/mpesa/callback", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
