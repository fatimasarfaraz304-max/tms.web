/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produces a minimal standalone server output for easy Docker deployment.
  output: 'standalone',
};

export default nextConfig;
