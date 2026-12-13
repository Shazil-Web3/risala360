import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

export default function SEO({
  title,
  description,
  keywords,
  canonicalUrl,
}) {
  const location = useLocation();

  useEffect(() => {
    try {
      const pageTitle = title
        ? title
        : siteConfig.app.name;

      document.title = pageTitle;

      const metaDescription = description || siteConfig.company.description;
      const currentUrl = canonicalUrl || `${siteConfig.company.url}${location.pathname}`;

      const descTag = document.querySelector('meta[name="description"]');
      if (descTag) {
        descTag.setAttribute('content', metaDescription);
      }

      if (keywords) {
        const keywordsTag = document.querySelector('meta[name="keywords"]');
        if (keywordsTag) {
          keywordsTag.setAttribute('content', keywords);
        }
      }

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', pageTitle);

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', metaDescription);

      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', currentUrl);

      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', currentUrl);
      }
    } catch (e) {
      console.error('SEO update error:', e);
    }
  }, [title, description, keywords, canonicalUrl, location.pathname]);

  return null;
}
