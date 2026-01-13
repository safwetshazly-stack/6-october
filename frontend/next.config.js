/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ["localhost", "example.com"],
    formats: ["image/webp", "image/avif"],
    unoptimized: true,
  },
  i18n: {
    locales: ["ar", "en"],
    defaultLocale: "ar",
  },
}

module.exports = nextConfig
