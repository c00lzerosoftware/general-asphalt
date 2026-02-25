/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  basePath: isProd ? '/general-asphalt' : '',
  assetPrefix: isProd ? '/general-asphalt/' : '',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
