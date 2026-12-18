import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Render the same Home component as the browser, without a running web server.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
try {
  const { default: Home } = await vite.ssrLoadModule('/src/pages/Home.tsx');
  const origin = 'https://www.mmikalsen.no';
  for (const lang of ['no', 'en']) {
    const path = lang === 'en' ? '/en/' : '/';
    const file = 'dist' + path + 'index.html';
    const html = await readFile(file, 'utf8');
    const markup = renderToString(createElement(Home, { lang }));
    const profile = {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: origin + path,
      inLanguage: lang,
      mainEntity: {
        '@type': 'Person',
        '@id': origin + '/#markus-mikalsen',
        name: 'Markus Mikalsen',
        url: origin + '/',
        image: origin + '/images/markus.webp',
        sameAs: ['https://www.linkedin.com/in/markus-mikalsen/', 'https://github.com/Headshotsplz'],
        affiliation: [
          { '@type': 'CollegeOrUniversity', name: 'NTNU' },
          { '@type': 'SportsOrganization', name: 'NTNUI Volleyball' },
        ],
      },
    };
    const root = '<div id="root" data-page="home">';
    if (!html.includes(root + '</div>') || !markup.includes('Markus Mikalsen')) {
      throw new Error('Could not prerender ' + file);
    }
    await writeFile(file, html
      .replace(root, () => root + markup)
      .replace('</head>', () => '<script type="application/ld+json">' + JSON.stringify(profile) + '</script>\n</head>'));
  }
} finally {
  await vite.close();
}
