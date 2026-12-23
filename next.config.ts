import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Katakana terkunci: akses paksa dialihkan ke hiragana
  async redirects() {
    return [
      {
        source: "/study/katakana/:path*",
        destination: "/study/hiragana",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
