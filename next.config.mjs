/** @type {import('next').NextConfig} */
const nextConfig = {
  // Suppress html2pdf.js build warnings (it's client-only)
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [...(config.externals || []), "html2pdf.js"];
    }
    return config;
  },
};

export default nextConfig;
