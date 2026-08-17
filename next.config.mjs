/** @type {import('next').NextConfig} */
const nextConfig = {
  // Local-first — no external image domains needed initially
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Strict mode for catching issues early
  reactStrictMode: true,
  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ]
  },
}

export default nextConfig
