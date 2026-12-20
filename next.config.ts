import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes a plain HTML/CSS/JS site to `out/` (Cloudflare Pages, Netlify, GitHub Pages...).
  output: "export",
  images: {
    // The Next.js image optimizer needs a server, so a static export serves the images as they are.
    unoptimized: true,
    qualities: [75, 90],
  },
};

export default nextConfig;
