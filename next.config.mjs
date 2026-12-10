/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
    swcPlugins: [["@lingui/swc-plugin", {}]],
  },
};

export default nextConfig;
