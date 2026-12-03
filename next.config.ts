import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["manifold-3d", "@prisma/client", "bcryptjs", "pdfjs-dist", "@napi-rs/canvas"],
  outputFileTracingIncludes: { "/**": ["./node_modules/manifold-3d/**", "./node_modules/pdfjs-dist/**", "./node_modules/@napi-rs/**"] },
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  async headers() {
    // Search Console listed the favicon, fonts and model downloads as
    // "Crawled - currently not indexed" on the tertiaryinfotech.com domain
    // property. noindex moves them out of that report; browsers and the
    // download buttons are unaffected. 2026-12-03.
    const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];
    return [
      { source: "/_next/static/:path*", headers: noindex },
      { source: "/favicon.ico", headers: noindex },
      { source: "/api/models/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
