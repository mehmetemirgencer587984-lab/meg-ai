/** @type {import('next').NextConfig} */
const nextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true }, basePath: process.env.GITHUB_ACTIONS ? "/meg-ai" : "" };
export default nextConfig;