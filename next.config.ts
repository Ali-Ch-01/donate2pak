import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  images: {
    unoptimized: true,
    domains: [
      // add your Supabase storage host here
      'etpnuwomcwnszhrugock.supabase.co'
    ],
  },
};

export default nextConfig;
