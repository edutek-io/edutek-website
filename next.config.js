/** @type {import('next').NextConfig} */
const apiHost = (process.env.NEXT_PUBLIC_DOMAIN_BASE_HOST || '').replace(/^https?:\/\//, '')

const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  i18n: {
    locales: ["vi", "en"],
    defaultLocale: "vi",
    localeDetection: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['localhost', ...(apiHost ? [apiHost] : [])],
  },
  ...(process.env.NEXT_PUBLIC_BUILD_DIR ? { distDir: process.env.NEXT_PUBLIC_BUILD_DIR } : {}),
}

module.exports = nextConfig
