import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Unsplash for site photos, imgbb for uploaded images, Google for sign-in avatars
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
}

export default nextConfig
