import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/app-mobile', '/associazioni', '/calendar-wizard', '/centri-sportivi', '/contatti', '/cookie-policy', '/creator', '/demo', '/faq', '/funzionalita', '/gestione-fasi', '/organizzatori', '/personalizzazione', '/privacy', '/soluzioni', '/tabelloni-automatici'];
  return paths.map(path => ({ url: `https://www.maconmanager.com${path}` }));
}
