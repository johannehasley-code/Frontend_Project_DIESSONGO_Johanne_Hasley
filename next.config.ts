import type { NextConfig } from "next";

const nextConfig = {
  experimental:{
turbo: false,

  },
  
  images: {
    domains: ['images.unsplash.com',
         'ui-avatars.com',
    ], // Autorise les images depuis Unsplash
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', 
        port: '',
        pathname: '/**',
      },
    ],
  },
};

// module.exports = nextConfig;

export default nextConfig;
