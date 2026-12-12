/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      // The /widget page is loaded inside an iframe on client websites.
      { source: "/widget", headers: [{ key: "Content-Security-Policy", value: "frame-ancestors *" }] },
      // embed.js is loaded cross-origin by client websites.
      { source: "/embed.js", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] },
    ];
  },
};

export default nextConfig;
