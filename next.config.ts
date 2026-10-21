import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Phone / tablet se LAN IP pe dev server kholne ke liye (e.g. http://192.168.x.x:3000).
  // Allow nahi karoge to Next dev JS block kar deta hai, aur theme toggle + menu kaam nahi karte.
  allowedDevOrigins: [
    "192.168.*.*",
    "10.*.*.*",
    "172.*.*.*",
    "*.local",
  ],
  images: {
    unoptimized: true,
  },
};
export default nextConfig;
