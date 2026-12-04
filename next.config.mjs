/** @type {import('next').NextConfig} */

const repoName = "pangasinan-heritage-showcase";

const nextConfig = {
  output: "export",
  basePath: `/${repoName}`,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;