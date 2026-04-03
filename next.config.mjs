/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["@react-three/drei", "@react-three/fiber"]
  }
};

export default nextConfig;
