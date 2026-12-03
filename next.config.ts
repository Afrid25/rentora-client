import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Unsplash for site photos, imgbb for equipment images uploaded by owners
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ibb.co" },
    ],
  },
}

export default nextConfig
