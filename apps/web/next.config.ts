import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@crista-home/types'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'cristahome.com.vn', pathname: '/**' },
    ],
  },
};

export default nextConfig;
