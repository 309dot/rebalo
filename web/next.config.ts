import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "pdfkit",
    "fontkit",
    "restructure",
    "unicode-properties",
    "deep-equal",
  ],
};

export default nextConfig;
