// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["project-uts-copy"],
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;