/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['localhost'],
    unoptimized: true
  },
  experimental: {
    appDir: false
  },
  async rewrites() {
    return [
      {
        source: '/zahnkorrektur/:path*',
        destination: '/behandlungen/:path*'
      }
    ]
  }
}

module.exports = nextConfig