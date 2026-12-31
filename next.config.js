/** @type {import('next').NextConfig} */
const isStaticExport = process.env.NEXT_EXPORT === '1';

const nextConfig = {
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  reactStrictMode: true,
  images: {
    domains: [],
    ...(isStaticExport ? { unoptimized: true } : {}),
  },
  ...(isStaticExport ? { output: 'export', trailingSlash: true } : {}),
  webpack: (config) => {
    config.externals = config.externals || [];
    return config;
  },
};

module.exports = nextConfig;
