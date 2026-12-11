/** @type {import('next').NextConfig} */
const cvHeaders = [
  { key: "Content-Type", value: "application/pdf" },
  // Same file name whatever variant is current.
  { key: "Content-Disposition", value: 'inline; filename="Lev_Lymarenko_CV.pdf"' },
];

const nextConfig = {
  // /cv serves the current CV directly (no redirect), see scripts/build-cv.sh.
  async rewrites() {
    return [{ source: "/cv", destination: "/cv.pdf" }];
  },
  async headers() {
    return [
      { source: "/cv", headers: cvHeaders },
      { source: "/cv.pdf", headers: cvHeaders },
    ];
  },
};

export default nextConfig;
