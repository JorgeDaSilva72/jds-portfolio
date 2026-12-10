/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Français si c'est la langue préférée du navigateur, anglais sinon.
      {
        source: "/",
        has: [{ type: "header", key: "accept-language", value: "[fF][rR].*" }],
        destination: "/fr",
        permanent: false,
      },
      { source: "/", destination: "/en", permanent: false },
    ];
  },
};

export default nextConfig;
