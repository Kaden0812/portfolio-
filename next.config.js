/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/pricing", destination: "/", permanent: false },
      { source: "/ai-examples/:path*", destination: "/", permanent: false },
      { source: "/docs/:path*", destination: "/", permanent: false },
      { source: "/auth/:path*", destination: "/", permanent: false },
      { source: "/error", destination: "/", permanent: false },
    ];
  },
};

module.exports = nextConfig;
