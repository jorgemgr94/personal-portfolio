import type { NextConfig } from 'next';

// The date the static pages are built with. Read it through useToday().
process.env.NEXT_PUBLIC_BUILD_DATE ??= new Date().toISOString().slice(0, 10);

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons']
  }
};

export default nextConfig;
