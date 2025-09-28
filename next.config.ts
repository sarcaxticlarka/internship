import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['@remotion/install-whisper-cpp'],
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals.push('@remotion/install-whisper-cpp');
    }
    return config;
  },
};

export default nextConfig;