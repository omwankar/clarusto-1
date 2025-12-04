/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',     // 👈 IMPORTANT for cPanel deployment
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,  // required when exporting
  },
};

export default nextConfig;
