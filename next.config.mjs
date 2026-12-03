/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  serverExternalPackages: ["pg"],
  allowedDevOrigins: ["192.168.1.126"],
  async redirects() {
    return [
      {
        source: "/services/plomberie",
        destination: "/services/plomberie-puits-amenagement",
        permanent: true
      },
      {
        source: "/services/puits-et-amenagement",
        destination: "/services/plomberie-puits-amenagement",
        permanent: true
      },
      {
        source: "/services/immobilier",
        destination: "/#services",
        permanent: true
      }
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 80],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 jours
  },
};

export default nextConfig;
