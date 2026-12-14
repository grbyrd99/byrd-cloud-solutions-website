import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Emit /safe-start/index.html (not /safe-start.html), which Azure Static
  // Web Apps serves at /safe-start and /safe-start/ without extra rules.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
