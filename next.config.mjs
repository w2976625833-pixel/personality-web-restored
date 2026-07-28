/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/", destination: "/restored/index.html" },
      { source: "/quiz", destination: "/restored/quiz/index.html" },
      { source: "/result", destination: "/restored/result/index.html" },
      { source: "/analysis", destination: "/restored/analysis/index.html" },
      { source: "/history", destination: "/restored/history/index.html" },
      { source: "/me", destination: "/restored/me/index.html" },
      { source: "/gallery", destination: "/restored/gallery/index.html" },
      { source: "/plan", destination: "/restored/plan/index.html" },
      { source: "/404", destination: "/restored/404/index.html" },
      { source: "/personality/:type", destination: "/restored/personality/:type/index.html" },
      { source: "/personality/:path*", destination: "/restored/personality/:path*" },
      { source: "/_next/:path*", destination: "/restored/_next/:path*" },
      { source: "/assets/:path*", destination: "/restored/assets/:path*" },
      { source: "/manifest.webmanifest", destination: "/restored/manifest.webmanifest" },
      { source: "/icon.svg", destination: "/restored/icon.svg" },
      { source: "/sw.js", destination: "/restored/sw.js" }
    ];
  }
};

export default nextConfig;
