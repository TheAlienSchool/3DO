/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds plain files into `out`, ready for Bluehost. Security headers live in public/.htaccess.
  output: 'export',
  // /press/index.html rather than /press.html, so Apache serves every address without rewriting
  trailingSlash: true,
  images: { unoptimized: true },
}

module.exports = nextConfig
