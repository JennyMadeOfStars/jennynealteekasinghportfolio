import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Static export: `npm run build` writes the whole site to ./out,
// which Cloudflare serves. The export only applies to production builds,
// so the Keystatic admin (Step 2) still works under `npm run dev`.
const nextConfig: NextConfig = {
  output: isDev ? undefined : "export",
  images: { unoptimized: true }, // next/image has no optimizer on a static host
  // /about/ -> out/about/index.html, cleanest on Cloudflare. Production only,
  // so the Keystatic admin's API calls aren't redirected in dev.
  trailingSlash: !isDev,
  // Files named *.dev.js(x) exist only in `npm run dev` (used for the
  // Keystatic admin in Step 2), so they never reach the static build.
  // This project is JavaScript, so js/jsx must stay in the list.
  pageExtensions: isDev
    ? ["js", "jsx", "ts", "tsx", "dev.js", "dev.jsx", "dev.ts", "dev.tsx"]
    : ["js", "jsx", "ts", "tsx"],
};

export default nextConfig;
