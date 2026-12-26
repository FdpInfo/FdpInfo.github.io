const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
  devIndicators: false,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
