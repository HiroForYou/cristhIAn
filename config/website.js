const meta = {
  // Metadata
  siteTitle: 'Cristhian Wiki - ML & AI Engineer',
  siteDescription:
    'Cristhian Wiki - ML & AI engineer who takes deep learning models and AI agents to production.',
  siteTitleAlt: 'Cristhian Wiki',
  siteShortName: 'cristhIAn',
  siteUrl: 'https://www.cristhianwiki.com/', // No trailing slash!
};

const social = {
  siteLogo: `src/static/logo.svg`,
  siteBanner: `${meta.siteUrl}/images/social-banner.png`,
  twitter: '@HiroCharlie',
};

const website = {
  ...meta,
  ...social,
  disqusShortName: 'https-hiroforyou-github-io-cristhian',
  googleAnalyticsID: 'UA-194287994-1',
  // Manifest
  themeColor: '#6D83F2',
  backgroundColor: '#6D83F2',
};

module.exports = website;
