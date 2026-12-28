const withMDX = require('@next/mdx')()

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The home revalidates on the server, where blog.js lists this directory
  outputFileTracingIncludes: {
    '/': ['./src/content/blog/**/*'],
  },
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      '@radix-ui/react-label',
      '@radix-ui/react-slot',
    ],
  },
  images: {
    // Permitir miniaturas de YouTube para next/image
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'i1.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'i2.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'i3.ytimg.com',
      },
    ],
  },
}

module.exports = withBundleAnalyzer(withMDX(nextConfig))
