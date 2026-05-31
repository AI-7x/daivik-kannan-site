/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export -> produces an `out/` folder you can drop on
  // Vercel, Netlify, GitHub Pages, Cloudflare Pages, or any static host.
  output: "export",

  // next/image optimisation needs a server; disable it for static export.
  images: { unoptimized: true },

  // Keep the build green even if lint rules trip; type-checking stays on.
  eslint: { ignoreDuringBuilds: true },

  // ── GitHub Pages note ───────────────────────────────────────────────
  // If you deploy to a *project* page (https://user.github.io/REPO/),
  // uncomment and set these to your repo name so assets resolve:
  // basePath: "/REPO",
  // assetPrefix: "/REPO/",
};

export default nextConfig;
