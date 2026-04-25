/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: [
          '**/node_modules/**',
          '**/.next/**',
          '**/.git/**',
          '**/.DS_Store',
          '**/*.icloud',
        ],
        aggregateTimeout: 800,
      }
    }
    return config
  },
}

module.exports = nextConfig
