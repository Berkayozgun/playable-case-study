import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ['picsum.photos', 'loremflickr.com'], // Faker resimlerinin geldiği domain'ler
  },
};

export default nextConfig;
