/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/cv", destination: "/cv.pdf", permanent: false }];
  },
};

export default nextConfig;
