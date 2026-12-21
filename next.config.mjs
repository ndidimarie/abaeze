/** Static export: the site deploys to Vercel as-is, and the same `out/` folder
 *  can be pinned to IPFS for a decentralized copy. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
