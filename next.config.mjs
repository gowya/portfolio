/** @type {import('next').NextConfig} */
const nextConfig = {
  // Anciennes adresses d'études de cas, déjà en ligne : les liens partagés doivent continuer à fonctionner.
  async redirects() {
    return [
      { source: '/projects/phone-verif', destination: '/projects/refonte-app-lovable', permanent: true },
      { source: '/projects/rsvp-party', destination: '/projects/vivement', permanent: true },
      { source: '/projects/saas-recrutement', destination: '/projects', permanent: true },
      { source: '/projects/campaign-manager', destination: '/projects', permanent: true },
      { source: '/projects/csv-import', destination: '/projects', permanent: true },
      { source: '/projects/ajout-de-lia', destination: '/projects', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'prod-files-secure.s3.us-west-2.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'www.notion.so',
      },
    ],
  },
}

export default nextConfig
