import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/admin",
        destination: "/admin/leads",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
