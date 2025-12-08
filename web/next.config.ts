import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverComponentsExternalPackages: [
      "pdfkit",
      "fontkit",
      "restructure",
      "unicode-properties",
      "deep-equal",
    ],
  },
};

export default nextConfig;
