import type { NextConfig } from "next";

const nextConfig: NextConfig = {
<<<<<<< HEAD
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
=======
  /* config options here */
>>>>>>> 124c45fbd3def5b22bfc3306f21ce719bfadfe6d
};

export default nextConfig;
