export function PersonJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ronydas.dev';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rony Das',
    url: siteUrl,
    jobTitle: 'DevOps & Full-Stack Developer',
    description:
      process.env.MY_SEO_DESCRIPTION ||
      'Rony Das is a full-stack web developer specializing in TypeScript, React, Nextjs, Node, MongoDB, Python, Redis, Docker, Web Socket and real-time scalable web applications.',
    email: process.env.MY_EMAIL || 'ronydas7090@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chittagong',
      addressCountry: 'BD',
    },
    sameAs: [
      process.env.MY_GITHUB,
      process.env.MY_LINKEDIN,
      process.env.MY_FACEBOOK_PROFILE,
      process.env.YOUTUBE_CHANNEL,
    ].filter(Boolean),
    knowsAbout: [
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'MongoDB',
      'PostgreSQL',
      'Python',
      'Redis',
      'Docker',
      'AWS',
      'DevOps',
      'CI/CD',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebSiteJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ronydas.dev';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rony Das - DevOps & Full-Stack Developer',
    url: siteUrl,
    description:
      process.env.MY_SEO_DESCRIPTION ||
      'Rony Das is a full-stack web developer specializing in TypeScript, React, Nextjs, Node, MongoDB, Python, Redis, Docker, Web Socket and real-time scalable web applications.',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
