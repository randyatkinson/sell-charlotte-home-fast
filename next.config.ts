/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/we-buy-houses-matthews-nc", destination: "/locations/matthews-nc", permanent: true },
      { source: "/we-buy-houses-huntersville-nc", destination: "/locations/huntersville-nc", permanent: true },
      { source: "/we-buy-houses-concord-nc", destination: "/locations/concord-nc", permanent: true },
      { source: "/we-buy-houses-gastonia-nc", destination: "/locations/gastonia-nc", permanent: true },
      { source: "/we-buy-houses-monroe-nc", destination: "/locations/monroe-nc", permanent: true },
    ];
  },
};

module.exports = nextConfig;
