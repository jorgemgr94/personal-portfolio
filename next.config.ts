import type { NextConfig } from 'next';

// Every worker inherits it, so the pages and the browser code share one date.
process.env.NEXT_PUBLIC_BUILD_DATE ??= new Date().toISOString().slice(0, 10);

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons']
  }
};

export default nextConfig;
